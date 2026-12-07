# Text to 3D

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#text-to-3d

Text to 3D has no v1 version, and its create requests don't change. Its route already runs on v2, so these changes to its responses and errors apply to your current Text to 3D code:

- The create response is the full task object, with the `Location` and `Retry-After` headers. It still includes `result` with the task ID, so existing code keeps working.
- Read Text to 3D tasks through `/openapi/v2/tasks`, like every other task type. See [Text to 3D reads](text-to-3d.md#text-to-3d-reads).
- Most error responses change to the v2 error object. See [Errors](errors.md).
- A refine or one-call request with both `texture_prompt` and `texture_image_url` returns `400`. To keep your current results, send only `texture_prompt`.

## One-call requests
`mode`, which splits the work into a preview and a refine, is deprecated and stops working on March 15, 2027.

To make a model in one request, omit `mode`. A one-call request returns a textured model unless you send `"should_texture": false`, and needs `texture_model` for the texture. The task has the type `text-to-3d`, and costs the same as a preview plus a refine. One-call requests follow these rules:

- If you also send `mode`, Text to 3D ignores `should_texture` and `texture_model`, and runs the two-step flow.
- `"should_texture": false` creates the mesh only, and costs the same as a preview. With it, Meshy ignores `texture_model` and the other texture parameters.
- Every `ai_model` takes `texture_model` of `meshy-7`, `meshy-n1`, or `meshy-6-lite`. With `meshy-6` or `meshy-6-lite`, `meshy-n1` needs `texture_image_url`. See [Texture models](https://docs.meshy.ai/api/v2/image-to-3d#texture-models).
- `ai_model` can be one of these values:
  - `latest`
  - `meshy-standard-latest`
  - `meshy-7.1`
  - `meshy-6`
  - `meshy-6-lite`
  - A Smart Topology model, such as `meshy-t2`
- `meshy-7` returns `400`, so send `meshy-7.1` instead.
- `geometry_resolution` `2k` and `4k` need `meshy-7.1`, or `latest` when it resolves to Meshy 7.1.
- A one-call request with `ultra_mode` returns `400`, so send `geometry_resolution` instead.
- A one-call request with a parameter Text to 3D doesn't define returns `400` with the code `parameter_unknown`. See [Parameter handling](request-parameters.md#parameter-handling).
- `count` above 1 returns `400`.
- If your refine sent `ai_model`, send its texture model as `texture_model`. For `meshy-7`, `meshy-7.1`, or `latest`, that's `meshy-7`. For `meshy-n1` or `meshy-6-lite`, send the same value. For `meshy-6`, send `meshy-7`, the closest match.
- You can't refine a one-call task. To check the mesh before you texture it, send `"should_texture": false`. Then texture the finished task with [Retexture](https://docs.meshy.ai/api/v2/retexture), using its `id` as `input_task_id`.

Example: a one-call request:

**cURL**

```bash
# One call: omit mode, and name the texture model
curl https://api.meshy.ai/openapi/v2/text-to-3d \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "a monster mask",
    "ai_model": "meshy-7.1",
    "texture_model": "meshy-7",
    "enable_pbr": true,
    "texture_prompt": "weathered bronze with green patina",
    "target_formats": ["glb", "fbx"]
  }'
```

## Text to 3D reads
`GET /openapi/v2/tasks/{id}` returns Text to 3D tasks in the same shape as every other task type. If your code reads them from `/openapi/v2/text-to-3d/{id}`, its list, its stream, or v1 webhooks, these fields change when you move to the task routes. The Text to 3D routes and v1 webhooks also include `input` and `output`, next to the top-level fields.

| Field | Text to 3D routes | Task routes |
| --- | --- | --- |
| `model_urls`, `thumbnail_url`, `texture_urls`, and other results | Top level | Under `output` |
| `prompt`, `mode`, `texture_prompt`, and other request fields | Top level | Under `input`, and only the ones you sent |
| `texture_image_url` | A link to Meshy's copy | `input.texture_image_url`, the URL you sent |
| `started_at`, `finished_at` before they're set | `0` | `null` |
| `preceding_tasks` | Only while the task is queued, never in list items | Always present |
| `consumed_credits` when Meshy couldn't read the charge | Missing | `null` |

`input` holds only the request you sent, so values Meshy filled in, such as `model_type`, are on the Text to 3D routes only. A refine's `input` has a `prompt` only if the refine request sent one, while the Text to 3D routes show its preview's prompt.

## Unchanged behavior
Text to 3D keeps these behaviors:

- `model_type` still works, but you can leave it out. `ai_model` alone picks the model, so `meshy-t2.5` and `meshy-t2` run Smart Topology without it.
- Without `target_formats`, Text to 3D returns GLB, OBJ, FBX, STL, and USDZ. It returns `3mf` only when you request it. It doesn't accept `gltf`, and it has no print size cap.
- Most parameters a model can't use still return `400`. For example, `remove_lighting` on a refine with `meshy-6-lite` returns `remove_lighting is only supported for meshy-6`. Meshy 7, Meshy 7.1, and Smart Topology texturing ignore `remove_lighting` instead.
- Requests with `mode` ignore these parameters, and one-call requests return `400` for them. Remove them from your requests:
  - `negative_prompt`
  - `art_style`
  - `symmetry_mode`
  - `texture_richness`
- Text to 3D responses don't include these fields:
  - `negative_prompt`
  - `art_style`
  - `texture_richness`
  - `video_url`
- Call `https://api.meshy.ai/openapi/v2/text-to-3d`. The path without `/openapi` is deprecated. See the [changelog](https://docs.meshy.ai/api/changelog#sep-2026).
