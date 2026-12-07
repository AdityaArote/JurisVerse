# The task object

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#task-object

You get the same task object from all of these:

- The create response
- `GET /openapi/v2/tasks/{id}`
- Each list item
- Each stream event
- Each v2 webhook delivery

Apart from two top-level fields described after the following table, only `input` and `output` depend on the task type. A webhook delivery sends `progress` differently. See [Webhook payloads](webhook-payloads.md).

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Task ID. A task you created on v1 keeps its ID on v2. |
| `type` | string | Task type. See [Task types](task-object.md#task-types). |
| `status` | string | `PENDING`, `IN_PROGRESS`, `SUCCEEDED`, `FAILED`, or `CANCELED`. |
| `progress` | integer | 0 to 100. `100` after the task succeeds. |
| `created_at` | integer | Creation time in Unix milliseconds. |
| `started_at`, `finished_at` | integer or null | Start and finish times. |
| `expires_at` | integer or null | When the links in `output` expire. |
| `preceding_tasks` | integer | Queue position while `PENDING`. `1` means next. |
| `consumed_credits` | integer or null | Credits charged, net of refunds. |
| `task_error` | object or null | Why the task failed. |
| `input` | object or null | The request you sent. See [input](task-object.md#task-input). |
| `output` | object or null | The results. `null` until the task succeeds. |

Every field in this table is always present. A value that doesn't exist yet is `null`, never `0` or `""`. Arrays are never `null`, except `dimensions_mm` in an `intended_print` object, so `texture_urls` is `[]` when there are no textures.

Meshy can add fields at any time, so ignore fields you don't use.

Six fields have extra rules:

- `expires_at` is 3 days after `finished_at`. It's `null` until the task succeeds, and always `null` for Text to 3D tasks and Enterprise accounts. v1 also set it on failed tasks. For Text to 3D tasks on other accounts, `null` doesn't mean Meshy keeps the files. Meshy still deletes them 3 days after the task finishes. Download what you need within those 3 days. See [Asset retention](https://docs.meshy.ai/api/v2/asset-retention).
- `preceding_tasks` is `0` after the task leaves the queue, and always `0` in list results.
- `consumed_credits` is `0` for failed tasks. It's `null` only when Meshy couldn't read the charge for that response. In that case, read the task again. List items never have `null`.
- `task_error` is `null` unless the task failed. On a failed task, `task_error` has every field of the [error object](errors.md), and `type` is never `null`, so branch on `type`. `code` and `doc_url` are `null` for errors that have no public code, for example all `service_unavailable` errors, most `server_error` errors, and some `invalid_input` errors. See the [error reference](https://docs.meshy.ai/api/v2/errors).
- `prompt_ignored` appears on some Auto Split tasks. This happens when an Auto Split request sets `mode` to `by_parts` or `by_color` and Meshy can't read any part names from its `prompt`. The task splits along the parts Meshy identifies in the model's reference image instead, in the mode you chose. The task then has a top-level `"prompt_ignored": true`, starting with the create response. On v1, it appeared from the first read. If the model has no reference image, or Meshy finds fewer than two parts in it, the request returns `400` instead.
- `intended_print` appears on every Repair Printability task you create on v2, because v2 checks wall thickness by default. On v1, it appeared only when the request named a printer type or a print size. It's at the top level, as on v1, not under `output`. On v2, it's there starting with the create response, and on v1 from the first read. Its `dimensions_mm` is `null` until Meshy measures the model, and it stays `null` if the input isn't a GLB or Meshy couldn't measure it. Every v2 analysis has the same object in `output.printability.intended_print`.

Example: a succeeded Image to 3D task:

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "image-to-3d",
  "status": "SUCCEEDED",
  "progress": 100,
  "created_at": 1790640079880,
  "started_at": 1790640079892,
  "finished_at": 1790640153381,
  "expires_at": 1790899353381,
  "preceding_tasks": 0,
  "consumed_credits": 30,
  "task_error": null,
  "input": {
    "image_url": "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
    "should_texture": true,
    "target_formats": ["glb", "fbx"]
  },
  "output": {
    "model_urls": {
      "fbx": "https://assets.meshy.ai/***/output/model.fbx?Expires=***",
      "glb": "https://assets.meshy.ai/***/output/model.glb?Expires=***"
    },
    "thumbnail_url": "https://assets.meshy.ai/***/output/preview.png?Expires=***",
    "thumbnail_urls": null,
    "texture_urls": [
      {
        "base_color": "https://assets.meshy.ai/***/output/texture_0.png?Expires=***",
        "metallic": null,
        "roughness": null,
        "normal": null,
        "metallic_roughness": null,
        "emission": null
      }
    ]
  }
}
```

Example: task_error on a failed task:

```json
{
  "task_error": {
    "type": "timeout",
    "code": "timeout",
    "message": "Your request took too long to process. Please retry. If this persists, try simplifying your input.",
    "doc_url": "https://docs.meshy.ai/en/api/v2/errors#timeout"
  }
}
```

An internal error has `null` for `code` and `doc_url`, for example `{"type": "server_error", "code": null, "message": "Generation failed due to resource constraints. Please retry. If this persists, try simplifying your input.", "doc_url": null}`. v1 left out those two fields.

## Task input
`input` echoes the create request you sent, limited to the parameters the endpoint accepts. Use it for debugging, not as a request to replay. If your code needs the request later, keep your own copy. `input` differs from your request in these ways:

- `input` has only the parameters the endpoint defines. See [Parameter handling](request-parameters.md#parameter-handling).
- v2 doesn't fill in defaults or the values Meshy chose. If you omitted `target_formats`, `input` doesn't include it, although v2 used `["glb"]`. v1 tasks also returned some values Meshy chose, such as the `remove_lighting`, `hd_texture`, and `texture_resolution` it used. v2 has no field for them.
- A parameter in `input` can still have been ignored, for example one the chosen model can't use.
- v2 replaces a data URI with a link to Meshy's stored copy, or with `data:<type>;base64,[omitted ~<size>]` when there's no copy. It removes the query string from signed URLs, and the user name and password from any URL.
- Tasks created on v1 show v1 parameter names.
- `input` is `null` when Meshy has no saved copy of the request. This can happen for a moment right after the create call, and on tasks created before June 2026. The create response always includes `input`.

## Task types
The `type` field and the `type` list filter use these values. The filter `type=text-to-3d` matches all three Text to 3D types.

| `type` | Endpoint | `output` fields |
| --- | --- | --- |
| `image-to-3d`, `multi-image-to-3d` | Image to 3D, Multi-Image to 3D | `model_urls`, `thumbnail_url`, `thumbnail_urls`, `texture_urls` |
| `text-to-3d-preview`, `text-to-3d-refine`, `text-to-3d` | Text to 3D | `model_urls`, `thumbnail_url`, `alpha_thumbnail_url`, `texture_urls` |
| `retexture`, `remesh` | Retexture, Remesh | `model_urls`, `thumbnail_url`, `texture_urls` |
| `convert`, `resize` | Convert, Resize | `model_urls`, `texture_urls` |
| `uv-unwrap` | UV Unwrap | `model_urls`, `thumbnail_url` |
| `model-edit` | Model Edit | `model_urls`, `thumbnail_url` |
| `rig` | Rigging | `rigged_character_glb_url`, `rigged_character_fbx_url`, `basic_animations` |
| `rig-check` | Rigging Check | `riggable`, `animation_type`, `animatable`, `reasons` |
| `animate` | Animation | `animation_glb_url`, `animation_fbx_url`, `processed_usdz_url`, `processed_armature_fbx_url`, `processed_animation_fps_fbx_url` |
| `text-to-motion` | Text to Motion | `motion_url`, `motion_format`, `duration_ms`, `mode` |
| `text-to-image`, `image-to-image` | Text to Image, Image to Image | `image_urls` |
| `print-multi-color` | Multi-Color Print | `model_urls`, with a `3mf` key |
| `print-repair` | Repair Printability | `model_urls`, `thumbnail_url`, `print_repair_report` |
| `print-split` | Auto Split | `model_urls`, `thumbnail_url`, `part_count` |
| `relief` | Relief | `model_urls`, `texture_urls`, `depth_map_url`, `thumbnail_url` |
| `print-analyze` | Analyze Printability | `printability` |

The `output` fields follow these rules:

- `model_urls` has one key for each format the task produced, such as `glb`, `obj`, or `blend`. A textured `obj` comes with an `mtl`.
- On Image to 3D and Multi-Image to 3D tasks sent with `save_pre_remeshed_model`, `model_urls` can also have `pre_remeshed_glb`, the model before remeshing, when the model was remeshed. It isn't a format, so skip it if your code reads the keys as formats.
- Each `texture_urls` item always has these maps, with `null` for a map that wasn't produced:
  - `base_color`
  - `metallic`
  - `roughness`
  - `normal`
  - `metallic_roughness`
  - `emission`
- `thumbnail_urls` is `null` unless you requested `multi_view_thumbnails`. With it, `thumbnail_urls` has these previews:
  - `front`
  - `right`
  - `back`
  - `left`
- `alpha_thumbnail_url` is on Text to 3D tasks only, and is `null` unless you requested `alpha_thumbnail`.
- `printability` has the same fields as on v1, except `_version`, which v2 drops. `metrics` and `evaluated_at` are always present, and `null` until Meshy computes them.
