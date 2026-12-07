# Headers

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#headers

v2 adds the `Location` header, sends `Retry-After` on the create response too, and keeps the rest.

| Header | v1 | v2 |
| --- | --- | --- |
| `Location` | Not sent | `/openapi/v2/tasks/{id}` on a `202` create response, or `/openapi/v2/text-to-3d/{id}` for Text to 3D |
| `Retry-After` | On a `429` for too many requests per second, and on reads of a `PENDING` or `IN_PROGRESS` task | The same, and on the `202` create response as a hint for your first poll |
| `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` | Sent | Sent |

v1 and v2 share the same [rate limits](https://docs.meshy.ai/api/v2/rate-limits#rate-limit-headers). For Text to 3D, `Location` points to the [Text to 3D routes](text-to-3d.md#text-to-3d-reads).
