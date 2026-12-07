# Endpoint paths

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#endpoints

Every `/openapi/v1` endpoint that creates a task has a v2 version at the same path under `/openapi/v2/`, and so do Balance, Usage, and Animation Library. For example, `POST /openapi/v1/image-to-3d` becomes `POST /openapi/v2/image-to-3d`.

Creative Lab and the other v1 endpoints have no v2 version, so those calls stay on v1.

Some endpoints need more detail:

- Text to 3D has only a v2 path, `/openapi/v2/text-to-3d`, so its create path doesn't change.
- Reads use one set of routes for every task type except Creative Lab. See [Task reads](task-reads.md).
- Balance and Animation Library return the same bodies as v1.
- Usage, `GET /openapi/v2/usage/tasks`, takes the same parameters and returns the same records and errors as v1, wrapped in `{"data": [...], "has_more": ...}`, except that `endpoint`, `api_key_name` and `api_key_suffix` are `null` where v1 returns an empty string.
