# Migrate step by step

Source: https://docs.meshy.ai/api/migrate-to-v2#migrate-step-by-step

Before you change any code, **we strongly recommend trying v2 with your API key** to get familiar with it. Create a task with `POST /openapi/v2/<endpoint>`, and read it with `GET /openapi/v2/tasks/{id}`.

Build the v2 calls next to your v1 code, behind one switch that starts on v1. Then test v2 with real tasks, switch all your traffic at once, and switch back if anything looks wrong.

1. Add a switch
1. Add v2 task reads
1. Add v2 create calls
1. Move your webhooks to v2 (webhooks only)
1. Move your API calls to v2

## Add a switch
Add the v2 calls next to your v1 code, and choose between them with one switch, such as a `MESHY_API_VERSION` environment variable set to `v1`. Your app keeps calling v1 until you set the switch to `v2`. Leave Creative Lab calls out of the switch, because they stay on v1.

**Python**

```python
import os

# Which Meshy API version to call. Set MESHY_API_VERSION=v2 to switch.
API_VERSION = os.environ.get("MESHY_API_VERSION", "v1")
```

**JavaScript**

```javascript
// Which Meshy API version to call. Set MESHY_API_VERSION=v2 to switch.
const API_VERSION = process.env.MESHY_API_VERSION ?? 'v1';
```

## Add v2 task reads
For each v1 call that gets, lists, streams, or deletes a task, add a v2 version next to it. This includes Text to 3D reads on `/openapi/v2/text-to-3d/{id}`. The v2 versions use the [v2 task routes](task-reads.md) and read the results from `output`.

The following code has a polling function and an example that uses the switch from [Add a switch](migration-steps.md#add-a-switch) to pick v1 or v2. The polling function works for every task type except Creative Lab.

**Python**

```python
import os
import time
import requests

headers = {"Authorization": f"Bearer {os.environ['MESHY_API_KEY']}"}

# Waits for a task to finish on v2. Works for every task type except Creative Lab.
def wait_for_task(task_id):
    while True:
        # v1: one route per endpoint, such as /openapi/v1/image-to-3d/{task_id}
        response = requests.get(f"https://api.meshy.ai/openapi/v2/tasks/{task_id}", headers=headers)
        response.raise_for_status()
        task = response.json()
        if task["status"] in ("SUCCEEDED", "FAILED", "CANCELED"):
            return task
        time.sleep(int(response.headers.get("Retry-After", 5)))

# Example: read a task's result, with v1 and v2 side by side.
if API_VERSION == "v2":
    task = wait_for_task(task_id)
    if task["status"] == "SUCCEEDED":
        glb_url = task["output"]["model_urls"]["glb"]  # v1: task["model_urls"]["glb"]
    elif task["status"] == "FAILED":
        print(task["task_error"]["message"])
else:
    ...  # your current v1 code
```

**JavaScript**

```javascript
const headers = { Authorization: `Bearer ${process.env.MESHY_API_KEY}` };

// Waits for a task to finish on v2. Works for every task type except Creative Lab.
async function waitForTask(taskId) {
  while (true) {
    // v1: one route per endpoint, such as /openapi/v1/image-to-3d/${taskId}
    const res = await fetch(`https://api.meshy.ai/openapi/v2/tasks/${taskId}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const task = await res.json();
    if (['SUCCEEDED', 'FAILED', 'CANCELED'].includes(task.status)) return task;
    const waitSeconds = Number(res.headers.get('retry-after')) || 5;
    await new Promise((resolve) => setTimeout(resolve, waitSeconds * 1000));
  }
}

// Example: read a task's result, with v1 and v2 side by side.
if (API_VERSION === 'v2') {
  const task = await waitForTask(taskId);
  if (task.status === 'SUCCEEDED') {
    const glbUrl = task.output.model_urls.glb; // v1: task.model_urls.glb
  } else if (task.status === 'FAILED') {
    console.error(task.task_error.message);
  }
} else {
  // your current v1 code
}
```

[Response fields](response-fields.md) lists every field that moved. If you save Meshy responses and read them later, make your code handle both the v1 and v2 shapes.

## Add v2 create calls
For each create call, add a v2 version next to the v1 one. It calls `/openapi/v2/` instead of `/openapi/v1/`, and reads the task ID from `id`. Add v2 versions of your balance, usage, and animation library calls the same way.

In each v2 create call, change the parameters listed for that endpoint in [Request parameters](request-parameters.md). Most requests need a change from at least one of these tabs in [Changes in v2](changes-in-v2.md):

- GLB-only default
- Unknown parameters
- Texture model
- Other breaking changes

For example, this v2 Image to 3D request keeps the 4K textures a v1 request got with `"hd_texture": true`, names the texture model v1 used, and asks for the formats it needs. The comments show what each line replaces.

**Python**

```python
# Example: create an Image to 3D task, with v1 and v2 side by side.
if API_VERSION == "v2":
    response = requests.post(
        "https://api.meshy.ai/openapi/v2/image-to-3d",  # v1: /openapi/v1/image-to-3d
        headers=headers,
        json={
            "image_url": "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
            "should_texture": True,
            "texture_model": "meshy-7",  # v1: picked from ai_model (latest, so Meshy 7)
            "texture_resolution": "4k",  # v1: "hd_texture": True
            "target_formats": ["glb", "fbx"],  # v1 returned five formats by default; on v2, list the ones you need
        },
    )
    response.raise_for_status()
    task_id = response.json()["id"]  # v1: response.json()["result"]
else:
    ...  # your current v1 call
```

**JavaScript**

```javascript
// Example: create an Image to 3D task, with v1 and v2 side by side.
let taskId;
if (API_VERSION === 'v2') {
  const res = await fetch('https://api.meshy.ai/openapi/v2/image-to-3d', { // v1: /openapi/v1/image-to-3d
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_url: 'https://docs.meshy.ai/images/api/quick-start/source-photo.webp',
      should_texture: true,
      texture_model: 'meshy-7', // v1: picked from ai_model (latest, so Meshy 7)
      texture_resolution: '4k', // v1: hd_texture: true
      target_formats: ['glb', 'fbx'], // v1 returned five formats by default; on v2, list the ones you need
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  taskId = (await res.json()).id; // v1: (await res.json()).result
} else {
  // your current v1 call
}
```

## Move your webhooks to v2
If you use webhooks, follow this step. If not, skip to [Move your API calls to v2](migration-steps.md#move-your-api-calls-to-v2).

Your webhook stays on v1 until you switch it at the end of this step. Every delivery names its version in the `Meshy-Webhook-Version` header. Deliveries for tasks created with a team API key go to the team owner's webhooks, so the team owner signs in to test and switch them.

### Update your webhook code

Make the code behind your webhook URL accept both versions by branching on the header:

- `v2`: the body is the v2 task object.
- `v1`: the body is the v1 body you handle today.

**Python**

```python
@app.post("/meshy-webhook")
def meshy_webhook():
    task = request.get_json()
    if request.headers.get("Meshy-Webhook-Version") == "v2":
        handle_v2(task)  # results under task["output"]
    else:
        handle_v1(task)  # your current code
    return "", 200
```

**JavaScript**

```javascript
app.post('/meshy-webhook', (req, res) => {
  const task = req.body;
  if (req.get('Meshy-Webhook-Version') === 'v2') {
    handleV2(task); // results under task.output
  } else {
    handleV1(task); // your current code
  }
  res.sendStatus(200);
});
```

> **Note:** Creative Lab deliveries keep their current body and the `v1` header, even on a v2 webhook.

### Test your v2 webhook code

1. Deploy your updated code. Its v1 branch is the code you run today.
2. On the [Webhooks page](https://www.meshy.ai/developers/webhooks), edit your webhook and set **Payload version** to **v2**. Don't save yet.
3. Under **Test before saving**, pick a task that succeeded and click **Send test**.
4. Check that your server answered without an error and that your code took the v2 branch.

<ImageExample
  title="Send test"
  caption="Set Payload version to v2, pick a task, and click Send test. Open What we sent to see the exact request."
>
  <ImageExampleCard
src="/images/api/migrate-to-v2/webhook-send-test.webp"
alt="The Edit Webhook dialog with Payload version set to v2. Send test delivered a task, and the result shows status 200 and the response body from the server."
label="Result"
aspectRatio="908 / 1488"
  />
  <ImageExampleCard
src="/images/api/migrate-to-v2/webhook-send-test-request.webp"
alt="What we sent, opened under the result, showing the request headers with Meshy-Webhook-Test: true and the start of the v2 task object"
label="What we sent"
aspectRatio="826 / 1016"
  />
</ImageExample>

A test is a real delivery of that task with one extra header, `Meshy-Webhook-Test: true`. When it's there, skip paid follow-up work, such as a Retexture you start after an Image to 3D task.

Send test needs a URL that's reachable from the internet. To test code on your computer, forward a public URL to it as in [Forwarding Webhooks for Local Testing](https://docs.meshy.ai/api/webhooks#forwarding-webhooks-for-local-testing).

### Switch your webhook to v2

When your tests pass, click **Save** with Payload version set to v2. Your webhook then gets v2 deliveries for every task except Creative Lab, while your create calls stay on v1 until you [move your API calls to v2](migration-steps.md#move-your-api-calls-to-v2).

- To switch back, set Payload version to v1.
- Switching doesn't resend past deliveries. Read any you missed with `GET /openapi/v2/tasks/{id}`.

For the payload details, see [Webhook payloads](webhook-payloads.md).

## Move your API calls to v2
When your v2 code passes your tests, and your webhooks are on v2 if you use them, move your traffic:

1. Try v2 with a few real tasks in a test environment. Set the switch to `v2` there, and run each of your flows. Compare the results with what you get on v1, including the files and formats, the fields your code reads, and the model size. These tasks use credits.
2. Set the switch to `v2` in production. Your app then calls v2 for every Meshy API except Creative Lab. To go back, set the switch to `v1`.

   ```bash
   MESHY_API_VERSION=v2
   ```

3. When v2 has run well for a while, remove the v1 code and the switch. Your migration is done.
