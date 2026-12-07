# Task reads

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#reading-tasks

On v2, you read every task type through the same four routes, including tasks you created on v1. Creative Lab tasks aren't included. Read them on their v1 routes.

| Operation | v1 | v2 |
| --- | --- | --- |
| Get a task | `GET /openapi/v1/<endpoint>/{id}` | `GET /openapi/v2/tasks/{id}` |
| List tasks | `GET /openapi/v1/<endpoint>` | `GET /openapi/v2/tasks?type=<type>` |
| Stream a task | `GET /openapi/v1/<endpoint>/{id}/stream` | `GET /openapi/v2/tasks/{id}/stream` |
| Delete a task | `DELETE /openapi/v1/<endpoint>/{id}` | `DELETE /openapi/v2/tasks/{id}` |

Per-endpoint read routes, such as `GET /openapi/v2/image-to-3d/{id}`, don't exist on v2. Text to 3D keeps its own routes, which return a different shape. See [Text to 3D reads](text-to-3d.md#text-to-3d-reads).

The four task routes work like this:

- Get: while a task is `PENDING` or `IN_PROGRESS`, the `Retry-After` header says how many seconds to wait before you poll again.
- List: the response is `{"data": [...], "has_more": ...}`, newest first, with no total count. Without `type`, it includes every task type except Creative Lab. The other parameters are:
  - `page_num`: from `1` to `255`
  - `page_size`: `10` by default, and at most `100`. Values from `101` to `255` return at most 100 tasks.
  - `sort_by`: `-created_at` or `+created_at`
- Stream: each `message` event carries the full task object, and the latest state repeats every 10 seconds. The stream closes when the task finishes, or after about 21 minutes even if it hasn't. If it closes before the task finishes, open it again or get the task. An `error` event carries the [error object](https://docs.meshy.ai/api/v2/errors#request-errors) plus `status_code`, as in `{"type": ..., "code": ..., "message": ..., "doc_url": ..., "status_code": ...}`.
- Delete: works as on v1. It returns `200` with an empty body, refunds a `PENDING` task, and returns `409` for an `IN_PROGRESS` task.

Example: list request and response:

```bash
curl "https://api.meshy.ai/openapi/v2/tasks?type=image-to-3d&page_size=2" \
  -H "Authorization: Bearer ${MESHY_API_KEY}"
```

```json
{
  "data": [
    { "id": "018a210d-8ba4-705c-b111-1f1776f7f578", "type": "image-to-3d", "status": "SUCCEEDED" },
    { "id": "018a210d-7a91-7c2e-9b10-5d6e7f8a9b0c", "type": "image-to-3d", "status": "PENDING" }
  ],
  "has_more": true
}
```

Each item in `data` is a full task object, shortened here.
