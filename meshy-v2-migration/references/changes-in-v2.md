# Changes in v2

Source: https://docs.meshy.ai/api/migrate-to-v2#changes-in-v2

Task reads (Breaking):

On v2, you read every task type except Creative Lab through `/openapi/v2/tasks`. Routes such as `GET /openapi/v2/image-to-3d/{id}` don't exist.

v1:

```text
GET    /openapi/v1/image-to-3d/{id}
GET    /openapi/v1/image-to-3d
GET    /openapi/v1/image-to-3d/{id}/stream
DELETE /openapi/v1/image-to-3d/{id}
```

v2:

```text
GET    /openapi/v2/tasks/{id}
GET    /openapi/v2/tasks?type=image-to-3d
GET    /openapi/v2/tasks/{id}/stream
DELETE /openapi/v2/tasks/{id}
```

Results under output (Breaking):

v2 puts the results in `output` and echoes your request in `input`. For example, read `task.output.model_urls.glb` instead of `task.model_urls.glb`.

Results such as these move into `output`:

- `model_urls`
- `texture_urls`
- `thumbnail_url`
- `image_urls`

Fields such as these stay at the top level:

- `status`
- `progress`
- `consumed_credits`
- `task_error`

v1:

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "image-to-3d",
  "status": "SUCCEEDED",
  "model_urls": {
    "glb": "https://assets.meshy.ai/***/model.glb"
  },
  "thumbnail_url": "https://assets.meshy.ai/***/preview.png"
}
```

v2:

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "image-to-3d",
  "status": "SUCCEEDED",
  "input": {
    "image_url": "https://example.com/photo.png"
  },
  "output": {
    "model_urls": {
      "glb": "https://assets.meshy.ai/***/model.glb"
    },
    "thumbnail_url": "https://assets.meshy.ai/***/preview.png"
  }
}
```

Create response (Breaking):

A v2 create call returns the full task object instead of only its ID. Read the task ID from `id`.

Text to 3D already ran on `/openapi/v2/text-to-3d`, so for backward compatibility its create response also keeps `result`, which repeats the task ID. New code should read `id`.

v1:

```json
{
  "result": "018a210d-8ba4-705c-b111-1f1776f7f578"
}
```

v2:

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "image-to-3d",
  "status": "PENDING",
  "progress": 0,
  "output": null
}
```

Lists (Breaking):

A v2 list returns an object instead of an array. Read the tasks from `data`. `has_more` is `true` when there's another page.

v1:

```json
[
  {
    "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
    "status": "SUCCEEDED"
  }
]
```

v2:

```json
{
  "data": [
    {
      "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
      "status": "SUCCEEDED"
    }
  ],
  "has_more": true
}
```

Empty values are null (Breaking):

On v2, a value that doesn't exist yet is `null` instead of `0` or `""`. That includes URLs for results a task didn't produce, so check a URL for `null` before you download it.

v1:

```json
{
  "status": "PENDING",
  "started_at": 0,
  "finished_at": 0,
  "thumbnail_url": ""
}
```

v2:

```json
{
  "status": "PENDING",
  "started_at": null,
  "finished_at": null,
  "task_error": null,
  "output": null
}
```

Error responses (Breaking):

An error response is the same object as a failed task's `task_error`, with a `code` to branch on. HTTP status codes don't change, and `message` is still there, but many messages are more specific. For example, a v2 message names a parameter the way you sent it, or says why a download failed. If your code matches `message` text, branch on `code` instead.

v1:

```json
{
  "message": "Invalid values: FPS must be one of [24 25 30 60]"
}
```

v2:

```json
{
  "type": "invalid_input",
  "code": "parameter_invalid_value",
  "message": "post_process.fps must be one of: 24, 25, 30, 60",
  "doc_url": null
}
```

Unknown parameters (Breaking):

On v2, a create request with a parameter the endpoint doesn't define returns `400` with the code `parameter_unknown`. This includes a misspelled name, a name in the wrong case, and a v1 parameter that v2 removed. v1 ignores a parameter it doesn't define. So does Text to 3D when the request has `mode`.

v1:

```json
{
  "image_url": "https://example.com/photo.png",
  "texure_prompt": "weathered bronze"
}
```

Creates the task. v1 ignores the misspelled name.

v2:

```json
{
  "type": "invalid_input",
  "code": "parameter_unknown",
  "message": "Unknown parameter \"texure_prompt\". Did you mean \"texture_prompt\"?",
  "doc_url": null
}
```

The same request returns `400` and creates no task.

For a removed v1 parameter, `message` names what to send instead, for example `Unknown parameter "hd_texture": it is a v1 parameter. Send "texture_resolution": "4k" instead.`

Remove these v1 parameters from your v2 requests. The table shows what to send instead to keep your v1 results.

| Removed parameter | Endpoints | Send on v2 |
| --- | --- | --- |
| `hd_texture` | Image to 3D, Multi-Image to 3D, Retexture | `"texture_resolution": "4k"` |
| `ultra_mode` | Image to 3D, Multi-Image to 3D, Text to 3D one-call | `"geometry_resolution": "2k"` |
| `is_a_t_pose` | Image to 3D, Multi-Image to 3D | `"pose_mode": "t-pose"`, the closest match |
| `model_type` | Image to 3D | `"ai_model": "meshy-smart-topology-latest"` if v1 sent `"model_type": "smart-topology"` without `ai_model`. Otherwise nothing. |
| `text_style_prompt` | Retexture | `texture_prompt` |
| `image_style_url` | Retexture | `texture_image_url` |
| `enable_original_uv` | Retexture | `"uv_mode": "regenerate"` for the v1 default, `"uv_mode": "preserve"` for `true` |
| `art_style` | Retexture | Nothing. v2 has no art styles. |
| `alpha_thumbnail` | Image to 3D, Multi-Image to 3D, Retexture, Remesh, Repair Printability | Nothing. `thumbnail_url` is already a transparent PNG. |
| `remove_background` | Text to Image, Image to Image | `"background": "opaque"` if v1 left `remove_background` out or set it to `false`. Nothing if v1 sent `remove_background: true`, because v2 removes the background by default. |
| `symmetry_mode` | Image to 3D, Multi-Image to 3D | Nothing. Your results don't change. |
| `surface_mode` | Image to 3D | Nothing. Your results don't change. |
| `name` | Retexture | Nothing. Your results don't change. |
| `texture_image_url` | Rigging | Nothing. Meshy uses the textures embedded in the `model_url` file, or the input task's textures. If your GLB has no textures, embed them in the file. |

Texture model (Breaking):

On v2, a request that makes a textured model names its texture model in `texture_model`. Image to 3D, Multi-Image to 3D, and Text to 3D one-call requests return `400` without it, unless they send `"should_texture": false`. On Retexture, `texture_model` replaces `ai_model`, and every request sends it.

v1:

```json
{
  "image_url": "https://example.com/photo.png",
  "ai_model": "meshy-7.1"
}
```

Meshy picks the texture model for `ai_model`.

v2:

```json
{
  "image_url": "https://example.com/photo.png",
  "ai_model": "meshy-7.1",
  "texture_model": "meshy-7"
}
```

`texture_model` names the texture model.

To keep the textures your v1 requests made, send the texture model that v1 used for your `ai_model`:

| v1 `ai_model` | Send `texture_model` |
| --- | --- |
| `meshy-7.1`, `latest`, `meshy-t2.5`, or `meshy-t2` | `meshy-7` |
| `meshy-6-lite` | `meshy-6-lite` on Image to 3D, and `meshy-7` on Multi-Image to 3D |
| `meshy-6` | `meshy-7`, the closest match |
| Retexture without `ai_model` | `meshy-7` |

If your v1 request already sent `texture_model`, or Retexture's `ai_model` of `meshy-7`, `meshy-n1`, or `meshy-6-lite`, send the same value as `texture_model`. For the texture models each endpoint takes, see [Texture model](request-parameters.md#texture-model) in the reference.

Meshy is retiring the Meshy 6 texture model, so v2 doesn't offer it. We recommend these pairs:

- High fidelity: `"ai_model": "meshy-7.1"` (or `latest`) with `"texture_model": "meshy-7"`
- Low poly: the Smart Topology model `"ai_model": "meshy-t2.5"` with `"texture_model": "meshy-n1"`

To choose a pair for your project, see [Models](https://docs.meshy.ai/api/v2/models#choose-by-project).

Other breaking changes (Breaking):

v1 accepted these requests, and v2 rejects them with `400`. To get the result v1 gave you, change the request as follows.

- Both `texture_prompt` and `texture_image_url` in one request:
  - On Image to 3D, Multi-Image to 3D, or a Text to 3D refine or one-call request, send only `texture_prompt`, the one v1 used.
  - On Retexture, send only `texture_image_url`. v1 used `image_style_url` when you sent both style inputs.
- Both `input_task_id` and `model_url` in one request. Send only `input_task_id`, the one v1 used.
- Remesh:
  - Remove these parameters, even if they're `null` or `false`:
- `resize_height`
- `resize_longest_side`
- `origin_at`
- `auto_size`
- `convert_format_only`
  - To change the size or move the origin of a remeshed model, run a [Resize](https://docs.meshy.ai/api/v2/resize) task on it. For what a resized model keeps, see [Remesh](request-parameters.md#remesh) in the reference.

GLB-only default (Behavior change):

On Image to 3D, Multi-Image to 3D, and Retexture, a v2 request without `target_formats` returns only a GLB file. v1 returned GLB, OBJ, FBX, STL, and USDZ. To keep getting all five, list them in `target_formats`.

v1:

```json
{
  "image_url": "https://example.com/photo.png"
}
```

Returns GLB, OBJ, FBX, STL, and USDZ.

v2:

```json
{
  "image_url": "https://example.com/photo.png",
  "target_formats": ["glb", "obj", "fbx", "stl", "usdz"]
}
```

Returns the formats you list. Without `target_formats`, it returns only GLB.

Model selection (Behavior change):

On v1, Image to 3D picks a model with two fields: `model_type` for the kind of model and `ai_model` for the version. On v2, `ai_model` alone picks the model, and a request with `model_type` returns `400`.

v1:

```json
{
  "image_url": "https://example.com/photo.png",
  "model_type": "smart-topology",
  "ai_model": "meshy-t2"
}
```

Two fields pick Smart Topology.

v2:

```json
{
  "image_url": "https://example.com/photo.png",
  "ai_model": "meshy-t2"
}
```

`ai_model` alone picks the same model.

v2 also adds two `ai_model` values that follow the newest model in a family. The v1 endpoints don't accept them.

| To get | Send `ai_model` | Endpoints |
| --- | --- | --- |
| The newest standard model | `meshy-standard-latest`, which works like `latest` | Image to 3D, Multi-Image to 3D, Text to 3D |
| The newest Smart Topology model | `meshy-smart-topology-latest` | Image to 3D, Text to 3D |

A v1 Image to 3D request with `"model_type": "smart-topology"` and no `ai_model` runs Meshy T2.5. To get the same model on v2, replace `model_type` with `"ai_model": "meshy-smart-topology-latest"`.

> **Note:** Like `latest`, these values move to each new model Meshy releases, so your results can change. For results you can rely on, send a specific model, such as `meshy-6` or `meshy-t2.5`.

Unlike Image to 3D, Text to 3D on v2 still reads `model_type`: `"model_type": "smart-topology"` without `ai_model` runs `meshy-t2.5`. You can leave `model_type` out, because a Smart Topology `ai_model` such as `meshy-t2.5` picks Smart Topology on its own.

Transparent images (Behavior change):

On v2, Text to Image and Image to Image return PNG images with a transparent background by default. Background removal keeps only the main subject, so a generated scene or environment is removed too. To keep the background of a single image, send `"background": "opaque"`. Multi-view images always have a transparent background.

v1:

```json
{
  "ai_model": "nano-banana",
  "prompt": "a brass robot, full body"
}
```

Returns the image with its background.

![A brass robot on a light studio background](https://docs.meshy.ai/images/api/migrate-to-v2/text-to-image-v1.webp)

v2:

```json
{
  "ai_model": "nano-banana",
  "prompt": "a brass robot, full body"
}
```

Returns a transparent PNG.

![A brass robot with a transparent background, shown on a checkerboard](https://docs.meshy.ai/images/api/migrate-to-v2/text-to-image-v2.webp)

The images are two results of the same request.

Model size (Behavior change):

On v2, a model's size depends on where it comes from:

- Image to 3D and Multi-Image to 3D scale their STL and 3MF files down to at most 150 mm on the longest side, keeping the proportions, so they fit most printer beds. Other formats keep the model's size. Tasks that start from a model Meshy generated do the same, for example a Remesh or Convert of an Image to 3D or Text to 3D task.
- Text to 3D files don't change.
- A model you upload with `model_url` keeps its own size in every format.
- A model you resize with `resize_height` or `resize_longest_side` keeps the size you set, in every format. To print a generated model at another size, run Resize, then Convert to `stl` or `3mf`.

Thin-wall check (Behavior change):

v2 Repair Printability and Analyze Printability check for walls too thin to print by default, so the models you print come out sturdier. Your request doesn't change.

Rigging skeleton (Behavior change):

v1's default Rigging files have 24 bones in centimeters, and the GLB has a root scale of `0.01`. v2's `mixamo` and `meshyrig` files without `include_fingers` have 28 bones in meters. The 4 extra bones are tips at the hands and toes, and they carry no skin weight. Deleting them by name leaves 24 bones, and nothing in the mesh or the animation moves.

The following table shows the tip bones of these two skeletons.

| `skeleton_template` | Tip bones |
| --- | --- |
| `mixamo`, the v2 default | `mixamorig:LeftHandMiddle4`, `mixamorig:RightHandMiddle4`, `mixamorig:LeftToe_End`, and `mixamorig:RightToe_End` |
| `meshyrig`, which keeps v1's bone names | `LeftHand_End`, `RightHand_End`, `LeftToe_end`, and `RightToe_end` |

Webhook versions (New):

Each webhook has its own payload version, which you set on the Webhooks page. Switching your API calls to v2 doesn't change it. Every delivery has the header `Meshy-Webhook-Version`, which is `v2` for the v2 task object and `v1` for the v1 body. To switch, see [Move your webhooks to v2](migration-steps.md#move-your-webhooks-to-v2).

v1:

```http
POST /your-webhook HTTP/1.1
Content-Type: application/json
Meshy-Webhook-Version: v1

{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "status": "SUCCEEDED",
  "model_urls": {
    "glb": "https://assets.meshy.ai/***/model.glb"
  }
}
```

v2:

```http
POST /your-webhook HTTP/1.1
Content-Type: application/json
Meshy-Webhook-Version: v2

{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "image-to-3d",
  "status": "SUCCEEDED",
  "output": {
    "model_urls": {
      "glb": "https://assets.meshy.ai/***/model.glb"
    }
  }
}
```

Text to 3D (New):

Text to 3D already runs on `/openapi/v2/text-to-3d`, so its create requests don't change, and its create response still has `result`. A refine that sends both `texture_prompt` and `texture_image_url` returns `400`.

Move your Text to 3D reads to the task routes with your other reads, and read the results from `output`. A webhook set to v2 also delivers Text to 3D tasks in this shape. On the task routes, `input` holds only the parameters you sent, so a refine task has no `prompt` unless the refine request sent one.

Text to 3D in one call (New):

Text to 3D already runs on v2, so both flows work. We recommend one call: omit `mode` and send `texture_model` to create the mesh and the texture in one task. The two-step preview and refine flow is deprecated and keeps working for existing integrations.

**Two steps (deprecated)**

```text
POST /openapi/v2/text-to-3d
{"mode": "preview",
 "prompt": "a monster mask"}

POST /openapi/v2/text-to-3d
{"mode": "refine",
 "preview_task_id": "<preview id>"}
```

**One call (recommended)**

```text
POST /openapi/v2/text-to-3d
{"prompt": "a monster mask",
 "texture_model": "meshy-7"}
```
