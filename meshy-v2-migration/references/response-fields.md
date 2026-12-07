# Response fields

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#response-fields

Use this table to update code that reads a task. Fields that aren't listed keep their names and values. The exception is the values Meshy chose that v1 returned next to your request. See [Task input](task-object.md#task-input).

| v1 field | v2 field | Change |
| --- | --- | --- |
| `model_urls.<format>` | `output.model_urls.<format>` | Moved |
| `model_url` | `output.model_urls.glb` | Moved |
| `thumbnail_url` | `output.thumbnail_url` | Moved, and `null` instead of `""` |
| `thumbnail_urls` | `output.thumbnail_urls` | Moved, and present on the [task types](task-object.md#task-types) that list it |
| `alpha_thumbnail_url` | `output.alpha_thumbnail_url` on Text to 3D tasks | Moved on Text to 3D. Removed on other task types, where `thumbnail_url` is already a PNG with a transparent background. |
| `texture_urls` | `output.texture_urls` | Moved, and `[]` instead of `null` |
| `image_urls` | `output.image_urls` | Moved |
| `printability`, `part_count`, `print_repair_report` | The same names under `output` | Moved. `part_count` and `print_repair_report` are always present, and `null` when not set, where v1 left them out. |
| `printability._version` | None | Removed |
| `result.<field>` (Rigging, Animation, Text to Motion) | `output.<field>` | Moved, and `null` instead of `""` |
| `result.<field>` (Rigging Check) | `output.<field>` | Moved. `output` is `null` until the task succeeds, where v1 left `result` out. |
| Request parameters, such as `prompt` and `ai_model` | `input.<parameter>` | Moved, and only if you sent them |
| `text_style_prompt`, `image_style_url` (Retexture) | `input.texture_prompt`, `input.texture_image_url` | Renamed. `texture_image_url` is the URL you sent, while v1 returned a link to Meshy's copy. |
| `art_style`, `object_prompt`, `style_prompt`, `negative_prompt` | None | Removed, with no replacement |
| `started_at`, `finished_at`, `expires_at` | The same names | `null` until set, instead of `0`. `expires_at` has more `null` cases, see [The task object](task-object.md). |
| `preceding_tasks` | `preceding_tasks` | Always present |

Three differences depend on the task:

- `alpha_thumbnail_url` and `thumbnail_urls` are `null` unless you requested them. A texture map that wasn't produced is `null` instead of missing.
- Convert, Resize, and Multi-Color Print tasks have no `thumbnail_url` on v2, where v1 sent `""`. Only Text to 3D tasks have `alpha_thumbnail_url`. UV Unwrap, Repair Printability, and Multi-Color Print tasks have no `texture_urls`.
- Tasks created on v1 keep v1 parameter names in `input`, for example `text_style_prompt`.
