# Webhook payloads

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#webhook-payloads

Each webhook has a payload version, v1 or v2, that you set on the [Webhooks page](https://www.meshy.ai/developers/webhooks). The version doesn't depend on which API version created the task. Your existing webhooks stay on v1 until you switch them. A webhook you add on the Webhooks page starts on v2 unless you pick v1.

The two versions differ like this:

- A v2 delivery has the header `Meshy-Webhook-Version: v2` and the same task object as `GET /openapi/v2/tasks/{id}`, except `progress`. A delivery sends `progress` as `50` while the task is `IN_PROGRESS`, `100` when it succeeds, and `0` when it fails or is canceled.
- A v1 delivery has the header `Meshy-Webhook-Version: v1` and the v1 body for its task type. Text to 3D deliveries on a v1 webhook also have `input` and `output`, so tell the versions apart by the header, not the body.

Creative Lab is the one exception. Its deliveries keep their current body and the `v1` header, even on a v2 webhook.

v1 and v2 webhooks receive the same tasks, whichever API version created them. Each webhook receives the tasks that run as its Meshy user, and a team API key runs as the team owner. See [Webhooks](https://docs.meshy.ai/api/v2/webhooks).

A test from **Send test** on the Webhooks page has the same body and headers as a real delivery of that task, plus `Meshy-Webhook-Test: true`. Real deliveries never have this header. A test doesn't count as a delivery, and it doesn't change the webhook.

To test a webhook and switch it to v2, see [Move your webhooks to v2](migration-steps.md#move-your-webhooks-to-v2).
