# Errors

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#errors

An error response is the same object as a failed task's `task_error`, in the form `{"type": "...", "code": "...", "message": "...", "doc_url": ...}`. HTTP status codes don't change, and `message` is still there, but many messages are more specific. For example, a v2 message names a parameter the way you sent it, or says why a download failed or why Meshy can't use a task ID. If your code matches `message` text, branch on `code` instead. See [Request error codes](https://docs.meshy.ai/api/v2/errors#request-error-codes).

Text to 3D errors use this object too. The exception is a request Meshy rejects before it reads the API key, for example because the key is missing or invalid. That response keeps the `{"message": "..."}` body.

| v1 `message` | v2 `code` and `message` |
| --- | --- |
| `Invalid values: TargetPolycount must be 100 or greater` | `parameter_out_of_range`: `target_polycount must be between 100 and 300000` |
| `Invalid values: FPS must be one of [24 25 30 60]` | `parameter_invalid_value`: `post_process.fps must be one of: 24, 25, 30, 60` |
| `Invalid values: InputTaskID is a required field; ModelURL is a required field` | `parameter_missing`: `Provide either input_task_id or model_url` |
| `failed to validate and download the input image, Fail to download image` | `input_download_failed`: `Could not download image_url: the host example.invalid, or a URL it redirects to, could not be found` |
| `Task not found`, for an `input_task_id` | `input_task_not_found`: `input_task_id does not match any of your tasks` |
| `Input task is not succeeded, status is FAILED` | `input_task_not_ready`: `input_task_id names a task that failed; use a task that succeeded` |

These requests worked on v1 and return `400` on v2:

- `parameter_missing` with `texture_model is required unless should_texture is false. Send texture_model (meshy-7, meshy-n1 or meshy-6-lite), or should_texture: false for an untextured mesh.`: a request for a textured model has no `texture_model`. On Retexture, the message is `texture_model is required. Send meshy-7, meshy-n1 or meshy-6-lite.` See [Texture model](request-parameters.md#texture-model).
- `parameter_unknown`: the request has a parameter the endpoint doesn't define, such as a removed v1 parameter or a misspelled name. `message` names the parameter and what to send instead. See [Parameter handling](request-parameters.md#parameter-handling).
- `parameters_conflict` with `Send either "input_task_id" or "model_url", not both.`: the request has both model inputs. Send only `input_task_id`, the one v1 used.
- `parameters_conflict` with `texture_prompt and texture_image_url are mutually exclusive`: the request has both texture inputs, on Image to 3D, Multi-Image to 3D, Retexture, or a Text to 3D refine or one-call request. Send only one. See [Request parameters](request-parameters.md).
- `parameter_unknown` with `Unknown parameter "<parameter>": it is a v1 parameter. Use /openapi/v2/convert or /openapi/v2/resize instead.`: a Remesh request has a resize parameter or `convert_format_only`. See [Remesh](request-parameters.md#remesh).

Three `404` responses are worth telling apart:

- `route_not_found` with `NoMatchingRoute: Please double check the path and method`: the route doesn't exist on v2, for example `GET /openapi/v2/image-to-3d/{id}`. Use `/openapi/v2/tasks/{id}`.
- `task_not_found` with `Task not found`, or `Task "<id>" not found` on a delete: the task ID doesn't exist, belongs to another account, was deleted, or was removed after its retention period. See [Asset retention](https://docs.meshy.ai/api/v2/asset-retention). Creative Lab task IDs also return this.
- `input_task_not_found` with `input_task_id does not match any of your tasks`, or the same text for `preview_task_id` or `rig_task_id`: a create request names a task that doesn't exist, belongs to another account, or was deleted.

## Request error codes

Every request error has one of these codes. The Status column shows the HTTP status that comes with each code. A few codes come with more than one status, because some endpoints answer the same problem with a different status.

`type` follows the code, not the status. For example, the free-plan refusal is a `402` with the type `permission_denied`.

| `code` | `type` | Status | What it means | What to do |
| --- | --- | --- | --- | --- |
| `request_body_invalid` | `invalid_input` | 400 | The body is empty, isn't valid JSON, or isn't a JSON object. | Send a JSON object. |
| `parameter_missing` | `invalid_input` | 400 | A required parameter is missing, for example `texture_model` on a request for a textured model. Or the request has none of a set of alternatives, for example `input_task_id` or `model_url`. | Add the parameter that `message` names. |
| `parameter_unknown` | `invalid_input` | 400 | The request has a parameter the endpoint doesn't define, for example the misspelled `texure_prompt` or the v1 parameter `hd_texture`. Text to 3D requests with `mode` ignore it instead. | Remove the parameter, or send the one that `message` names. |
| `parameter_invalid_type` | `invalid_input` | 400 | A parameter has the wrong JSON type, for example a string where a number goes. | Send the type the endpoint page lists. |
| `parameter_invalid_value` | `invalid_input` | 400 | A parameter's value isn't one the endpoint accepts, for example an unknown `ai_model`. | Send one of the documented values. |
| `parameter_out_of_range` | `invalid_input` | 400 | A number, length, or count is outside its allowed range. | Send a value within the limits on the endpoint page. |
| `parameters_conflict` | `invalid_input` | 400 | Two parameters can't be used together, or one needs another. For example, `texture_model: "meshy-n1"` can't make PBR maps, so it returns this code with `enable_pbr: true`. | Drop one of them, or add the one it needs. |
| `input_task_not_found` | `invalid_input` | 400, 404 | The task in `input_task_id`, `preview_task_id`, or `rig_task_id` doesn't exist or belongs to another account. | Check the ID. |
| `input_task_not_ready` | `invalid_input` | 400 | The referenced task hasn't succeeded yet. | Wait until it's `SUCCEEDED`, then send the request again. |
| `input_task_expired` | `invalid_input` | 400, 404 | Meshy removed the referenced task's files after the [retention period](https://docs.meshy.ai/api/v2/asset-retention). | Create the input task again. |
| `input_task_unsupported` | `invalid_input` | 400, 403, 404 | The referenced task is a kind this endpoint can't use. | Use a task of a type the endpoint page lists. |
| `input_download_failed` | `invalid_input` | 400 | Meshy couldn't download a URL in the request. | Make the URL publicly readable, or send the file as a data URI. A Meshy download URL stops working at its task's `expires_at`. Send the task's `id` where the endpoint takes an input task, or your own copy of the file. |
| `input_file_invalid` | `invalid_input` | 400, 422 | Meshy received a file but can't use it, for example because the file is empty, corrupt, too large, or in an unsupported format. | Send a file in a format and size the endpoint supports. |
| `metadata_invalid` | `invalid_input` | 400 | The `X-Meshy-Metadata` header is malformed, or has more than 64 pairs or 8,192 bytes. | Fix the header. See [Metadata](https://docs.meshy.ai/api/v2/metadata). |
| `model_not_available` | `invalid_input` | 400 | The `ai_model` is retired or isn't offered on this endpoint. | Use a model the endpoint page lists. |
| `model_not_riggable` | `invalid_input` | 422 | Rigging couldn't find a humanoid body in the model, or can't rig it automatically. | Use a single humanoid character in a T-pose or A-pose, facing the +Z axis. |
| `moderation_blocked` | `invalid_input` | 400, 403 | Content moderation blocked the input. | Change the prompt or images. See [`moderation_blocked`](https://docs.meshy.ai/api/errors#moderation-blocked). |
| `moderation_blocked_nsfw`, `moderation_blocked_ip`, `moderation_blocked_public_figure` | `invalid_input` | 403 | Content moderation blocked the input, and the code names the check. | Change the prompt or images. |
| `moderation_blocked_ip_filtering` | `invalid_input` | 403 | Your organization's IP filtering blocked the input or a task's files. | Change the input, or ask your organization's administrator about its IP whitelist. |
| `request_invalid` | `invalid_input` | 400 | The request is invalid and no more specific code applies. | Read `message`, fix the request, and send it again. |
| `api_key_missing` | `authentication_error` | 401 | The request has no API key. | Send `Authorization: Bearer <your API key>`. See [Authentication](https://docs.meshy.ai/api/authentication). |
| `api_key_invalid` | `authentication_error` | 401, 404 | The API key isn't valid or was revoked. A `404` means the key's account no longer exists, or the API key selected in the API Playground doesn't exist. | Check the key, or create a new one. |
| `insufficient_credits` | `insufficient_credits` | 402 | Your account doesn't have enough credits for the task. | Top up, then send the request again. |
| `credit_limit_reached` | `insufficient_credits` | 402 | A member, workspace, or API key credit limit was reached. | Raise the limit, or wait until it resets. |
| `plan_upgrade_required` | `permission_denied` | 402, 403 | Your plan doesn't include this request, for example creating tasks on the free plan. | Upgrade your plan. |
| `ip_not_authorized` | `permission_denied` | 403 | The request came from an address outside the API key's IP allowlist. `message` names the address. | Add the address to the allowlist, or send the request from an allowed address. |
| `team_access_denied` | `permission_denied` | 403 | Your account isn't a member of the team the request names. | Check the team, or use a key from that team. |
| `access_denied` | `permission_denied` | 403 | You can't make this request, and no more specific code applies. | Read `message`. Contact support if you think it's wrong. |
| `task_not_found` | `not_found` | 404 | The task doesn't exist, belongs to another account, was deleted, or was removed after its retention period. | Check the ID. |
| `route_not_found` | `not_found` | 404 | The path or method doesn't exist on v2, for example `GET /openapi/v2/image-to-3d/{id}`. | Check the path and method on the endpoint page. To read a task, use `GET /openapi/v2/tasks/{id}`. |
| `task_in_progress` | `conflict` | 409 | The task's state doesn't allow the operation, for example deleting an `IN_PROGRESS` task. | Wait for a final status, then try again. |
| `rate_limit_exceeded` | `rate_limited` | 429 | You sent more requests than your rate limit allows. | Wait the number of seconds in `Retry-After`. See [Rate limits](https://docs.meshy.ai/api/v2/rate-limits). |
| `pending_task_limit_reached` | `rate_limited` | 429 | Too many of your tasks are queued or running. | Wait for some to finish. |
| `concurrent_task_limit_reached` | `rate_limited` | 429 | On an unlimited plan with no credits left, you reached the number of tasks that can run without credits. | Wait for a task to finish, or top up. |
| `internal_error` | `server_error` | 500 | Something went wrong on Meshy's side. | Retry with backoff. If it continues, contact support. |
| `service_unavailable` | `service_unavailable` | 503, 502, 504, 422 | The service or one it depends on is temporarily unavailable, for example during maintenance. Rigging returns `422` when its pose estimation service fails. | Retry later. |

### `input_download_failed`
Meshy couldn't download a URL in the request, such as `image_url` or `model_url`. `message` says why, for example the HTTP status the host returned or that the download timed out.

Common causes:

- **The URL has expired.** A signed URL stops working when its signature expires. Meshy's own result URLs stop working at the task's `expires_at`. To use a task's output as input, send the task's `id` where the endpoint takes `input_task_id`. See [Asset retention](https://docs.meshy.ai/api/v2/asset-retention).
- **The URL isn't public.** Meshy downloads it without cookies or credentials. A URL behind a login, or one only your own network can reach, fails.
- **The value isn't an `http(s)` URL.** Send an `http(s)` URL, or a data URI where the endpoint takes one.

To skip the download, send the file as a data URI, such as `data:image/png;base64,...`. Each endpoint page says which parameters take one.

---
