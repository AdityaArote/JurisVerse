# Request parameters

Source: https://docs.meshy.ai/api/migrate-to-v2/reference#request-parameters

## Parameter handling
v2 handles request parameters like this:

- A create request with a parameter the endpoint doesn't define returns `400` with the code `parameter_unknown`. This includes a misspelled name, a removed v1 parameter, and a name in the wrong case, such as `enablePbr`. v1 ignores a parameter it doesn't define. So does Text to 3D when the request has `mode`.
- `message` names each unknown parameter. For a removed v1 parameter, it also names the replacement. For a near miss, it names the parameter you probably meant. Some removed parameters changed results on v1, so send the replacement listed for your endpoint.
- A request with both `input_task_id` and `model_url` returns `400` with the code `parameters_conflict`. v1 uses `input_task_id`, so send only that one.
- v2 ignores `remove_lighting` on Image to 3D, Multi-Image to 3D, and Retexture, because the texture models that `texture_model` takes don't use it. It also ignores `image_enhancement` when `ai_model` is `meshy-6-lite`, and on Image to 3D with Smart Topology models. v1 returns `400` for some of these requests.
- With `"should_texture": false`, v2 ignores `texture_model` and the other texture parameters. v1 returns `400` for `"enable_pbr": true` with `"should_texture": false`.

All other validation still applies. For example, a `texture_resolution` the texture model doesn't support returns `400`, and so does a parameter with the wrong type. Sending `"image_url": 123` returns `image_url must be a string`.

## Texture model
On v2, a request that makes a textured model names its texture model in `texture_model`. Meshy doesn't pick one for you:

- Image to 3D, Multi-Image to 3D, and Text to 3D one-call requests need `texture_model` unless `should_texture` is `false`. A textured request without it returns `400` with the code `parameter_missing`.
- Retexture needs `texture_model` in every request. It replaces `ai_model`.

Text to 3D requests with `mode` ignore `texture_model`. For the texture models that each `ai_model` takes on each endpoint, and the options each texture model supports, see [Texture models](https://docs.meshy.ai/api/v2/image-to-3d#texture-models).

To keep the textures your v1 requests made, send the texture model that v1 used. The following table shows it for each v1 request.

| v1 request | Send on v2 |
| --- | --- |
| `ai_model` of `meshy-7.1`, `latest`, `meshy-t2.5`, or `meshy-t2`, without `texture_model` | `"texture_model": "meshy-7"` |
| `"ai_model": "meshy-6-lite"` without `texture_model` (Image to 3D) | `"texture_model": "meshy-6-lite"` |
| `"ai_model": "meshy-6-lite"` without `texture_model` (Multi-Image to 3D) | `"texture_model": "meshy-7"`. Multi-Image to 3D takes `meshy-7` or `meshy-n1`. |
| `"ai_model": "meshy-6"` without `texture_model`, or `"texture_model": "meshy-6"` | `"texture_model": "meshy-7"`, the closest match. v2 has no Meshy 6 texture model. |
| `texture_model` of `meshy-7`, `meshy-n1`, or `meshy-6-lite` | The same `texture_model` |
| Retexture without `ai_model`, or with `latest` or `meshy-standard-latest` | `"texture_model": "meshy-7"` |
| Retexture with `ai_model` of `meshy-7`, `meshy-n1`, or `meshy-6-lite` | `texture_model` with the same value |
| Retexture with `"ai_model": "meshy-6"` | `"texture_model": "meshy-7"`, the closest match |

The texture model doesn't change the price. A textured task costs the mesh plus the texture at its resolution, as on v1.

## Image to 3D and Multi-Image to 3D
To get the same results as on v1, change these parts of your request. Rows marked Image to 3D apply to that endpoint only.

| v1 request | On v2 | Send on v2 |
| --- | --- | --- |
| `target_formats` omitted | Returns GLB only | `"target_formats": ["glb", "obj", "fbx", "stl", "usdz"]`, or the formats you use |
| `texture_model` omitted on a textured request | `400` | The texture model v1 used. See [Texture model](request-parameters.md#texture-model). |
| `"hd_texture": true` | `400` | `"texture_resolution": "4k"` |
| `"is_a_t_pose": true` | `400` | `"pose_mode": "t-pose"` |
| `"ultra_mode": true` | `400` | `"geometry_resolution": "2k"` |
| `texture_prompt` with `texture_image_url` | `400` | `texture_prompt` only |
| `"model_type": "smart-topology"` without `ai_model` (Image to 3D) | `400` | `"ai_model": "meshy-smart-topology-latest"` |
| `"model_type": "smart-topology"` with `ai_model` (Image to 3D) | `400` | Nothing. Your results don't change. |
| `symmetry_mode` | `400` | Nothing. Your results don't change. |
| `surface_mode` (Image to 3D) | `400` | Nothing. Your results don't change. |
| `alpha_thumbnail` | `400` | Nothing. `thumbnail_url` is already a PNG with a transparent background. |

A few details about these replacements:

- `"texture_resolution": "4k"` needs a texture model that makes 4K textures, as `"hd_texture": true` does on v1. On v2, that's `"texture_model": "meshy-7"`, with any `ai_model`.
- `is_a_t_pose` asked for a T-pose. `"pose_mode": "t-pose"` also asks for one, but with a different image model and prompt, so the mesh can differ from the v1 result.
- When you sent both texture inputs, v1 used `texture_prompt` and ignored `texture_image_url`.
- On Image to 3D, `ai_model` alone selects the model. A v1 `"model_type": "smart-topology"` request without `ai_model` runs Meshy T2.5. On v2, `meshy-smart-topology-latest` runs it too. It follows the newest Smart Topology model, so its results can change. For results that stay the same, send `meshy-t2.5`.
- Both endpoints accept `"ai_model": "meshy-standard-latest"`, which works like `latest`. `latest` follows the standard model Meshy points it to on v1 and v2, so its results can change. For results that stay the same, send a specific model, such as `meshy-6`.
- STL and 3MF files follow the [model size](request-parameters.md#model-size) rules.

Example: the same Image to 3D request on v1 and v2:

**v1**

```bash
# v1: Smart Topology through model_type, 4K textures through hd_texture, all formats by default
curl https://api.meshy.ai/openapi/v1/image-to-3d \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "image_url": "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
    "model_type": "smart-topology",
    "ai_model": "meshy-t2",
    "should_texture": true,
    "hd_texture": true,
    "symmetry_mode": "auto"
  }'
```

**v2**

```bash
# v2: ai_model alone picks the model, texture_model names the texture model v1 used,
# texture_resolution replaces hd_texture, symmetry_mode is dropped,
# and target_formats keeps the v1 formats
curl https://api.meshy.ai/openapi/v2/image-to-3d \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "image_url": "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
    "ai_model": "meshy-t2",
    "should_texture": true,
    "texture_model": "meshy-7",
    "texture_resolution": "4k",
    "target_formats": ["glb", "obj", "fbx", "stl", "usdz"]
  }'
```

Example: the same Multi-Image to 3D request on v1 and v2:

**v1**

```bash
# v1: texture_prompt wins over texture_image_url, 4K through hd_texture
curl https://api.meshy.ai/openapi/v1/multi-image-to-3d \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "image_urls": [
      "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
      "https://docs.meshy.ai/images/api/quick-start/source-photo.webp"
    ],
    "ai_model": "meshy-7.1",
    "should_texture": true,
    "hd_texture": true,
    "texture_prompt": "weathered bronze",
    "texture_image_url": "https://docs.meshy.ai/images/api/quick-start/source-photo.webp"
  }'
```

**v2**

```bash
# v2: name the texture model v1 used, send only the texture input v1 used,
# and list the formats you need
curl https://api.meshy.ai/openapi/v2/multi-image-to-3d \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "image_urls": [
      "https://docs.meshy.ai/images/api/quick-start/source-photo.webp",
      "https://docs.meshy.ai/images/api/quick-start/source-photo.webp"
    ],
    "ai_model": "meshy-7.1",
    "should_texture": true,
    "texture_model": "meshy-7",
    "texture_resolution": "4k",
    "texture_prompt": "weathered bronze",
    "target_formats": ["glb", "obj", "fbx", "stl", "usdz"]
  }'
```

## Retexture
To get the same results as on v1, change these parts of your request.

| v1 request | On v2 | Send on v2 |
| --- | --- | --- |
| `text_style_prompt`, `image_style_url` | `400` | `texture_prompt`, `texture_image_url` |
| `ai_model` | Renamed | `texture_model`. See [Texture model](request-parameters.md#texture-model). |
| `ai_model` omitted | `400` | `"texture_model": "meshy-7"` |
| `enable_original_uv` omitted | Keeps usable UVs | `"uv_mode": "regenerate"` |
| `"enable_original_uv": false` | `400` | `"uv_mode": "regenerate"` |
| `"enable_original_uv": true` | `400` | `"uv_mode": "preserve"` |
| `target_formats` omitted | Returns GLB only | The formats you use |
| `"hd_texture": true` | `400` | `"texture_resolution": "4k"` |
| `text_style_prompt` with `image_style_url` | `400` | `texture_image_url` only |
| `art_style` | `400` | Nothing. v2 has no art styles. With `cartoon`, v1 skipped Meshy's prompt rewrite, which v2 can apply to a short prompt. |
| `name` | `400` | Nothing. Your results don't change. |
| `alpha_thumbnail` | `400` | Nothing. `thumbnail_url` is already a PNG with a transparent background. |

These replacements need more detail:

- `uv_mode` decides the UVs. A model with no UVs gets new ones with every value. The values work like this:
  - `auto`, the default, keeps the model's UVs if the box around all its UV coordinates covers at least 5% of the UV square. Otherwise, it generates new ones.
  - `regenerate` always generates new ones, like v1.
  - `preserve` keeps them. A model whose UV box covers less than 5% fails with `model_insufficient_uv`.
- With `input_task_id`, keeping the UVs also keeps the mesh's size and position. With new UVs, or a `model_url` upload, Meshy re-centers the mesh and keeps its size. See [Model size](request-parameters.md#model-size).
- When you sent both texture inputs, v1 used `image_style_url` and ignored `text_style_prompt`.
- STL and 3MF files follow the [model size](request-parameters.md#model-size) rules.

Example: the same Retexture request on v1 and v2:

**v1**

```bash
# v1: style prompt name, default UV behavior regenerates UVs
curl https://api.meshy.ai/openapi/v1/retexture \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model_url": "https://cdn.meshy.ai/model/example_model_2.glb",
    "text_style_prompt": "weathered bronze with green patina",
    "ai_model": "meshy-7",
    "enable_pbr": true,
    "hd_texture": true
  }'
```

**v2**

```bash
# v2: texture_prompt, texture_model replaces ai_model, uv_mode regenerate to match
# the v1 default, explicit formats
curl https://api.meshy.ai/openapi/v2/retexture \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model_url": "https://cdn.meshy.ai/model/example_model_2.glb",
    "texture_prompt": "weathered bronze with green patina",
    "texture_model": "meshy-7",
    "enable_pbr": true,
    "texture_resolution": "4k",
    "uv_mode": "regenerate",
    "target_formats": ["glb", "obj", "fbx", "stl", "usdz"]
  }'
```

## Remesh
v2 Remesh changes topology and polycount, and returns the formats you list in `target_formats`, as v1 Remesh does. Without `target_formats`, it returns GLB. Quad topology stays quad in OBJ and FBX files. Remesh accepts these parameters:

- `input_task_id` or `model_url`
- `topology`
- `target_polycount`
- `decimation_mode`
- `target_formats`

Remesh doesn't take `alpha_thumbnail`, because `thumbnail_url` is already a PNG with a transparent background. A request with it returns `400`.

The result keeps the model's size, including the size of a `model_url` upload. A `model_url` upload comes back as one centered mesh, so it doesn't keep its position. Remesh drops rigs, animations, and morph targets. STL and 3MF files follow the [model size](request-parameters.md#model-size) rules, so their size can differ from v1 Remesh files.

Remove these parameters from the request:

- `resize_height`
- `resize_longest_side`
- `origin_at`
- `auto_size`
- `convert_format_only`

If any of them is present, even as `null` or `false`, the request returns `400`.

To get a v1 result that used these parameters, run a chain of tasks. Pass each task's `id` as the next task's `input_task_id`, and wait for each task to succeed before you create the next one:

- For Remesh with a new size, run Remesh, then Resize, then Convert if you need other formats.
- For Remesh with `origin_at` and no size, run the same chain and send only `origin_at` to Resize.
- For `"convert_format_only": true`, run one Convert task. v1 didn't remesh in this mode either.

Like a v1 Remesh with a new size, the chain keeps quad topology in OBJ, FBX, and Blend files. A textured OBJ comes with its `mtl` file.

Resize sets the size with `resize_height`, `resize_longest_side`, or `auto_size`, and puts the origin at the bottom unless you send `origin_at`, as v1 Remesh did when it resized. Sent alone, `origin_at` moves only the origin and keeps the size, as on v1.

Resize and Convert tasks have no `thumbnail_url`. If you read the thumbnail from your v1 Remesh result, read it from the Remesh task. When you ran only Convert, read it from the input task. Their `texture_urls` lists the input task's texture maps.

Meshy charges each task separately. A Remesh with formats costs 5 credits on v1 and v2. A v1 Remesh with formats and a resize or an origin move cost 5 credits. The v2 chain costs 7: Remesh 5, Resize 1, and Convert 1. A `convert_format_only` request becomes one Convert task for 1 credit instead of 5.

Example: a v1 Remesh request as a v2 chain:

**v1**

```bash
# v1: remesh, resize, and convert in one task
curl https://api.meshy.ai/openapi/v1/remesh \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "input_task_id": "018a210d-8ba4-705c-b111-1f1776f7f578",
    "topology": "triangle",
    "target_polycount": 10000,
    "resize_height": 1.8,
    "origin_at": "bottom",
    "target_formats": ["glb", "fbx"]
  }'
```

**v2**

```bash
# v2: three tasks. 1) Remesh
curl https://api.meshy.ai/openapi/v2/remesh \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "input_task_id": "018a210d-8ba4-705c-b111-1f1776f7f578",
    "topology": "triangle",
    "target_polycount": 10000
  }'

# 2) Resize the remeshed model (use the Remesh task ID)
curl https://api.meshy.ai/openapi/v2/resize \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "input_task_id": "<remesh task ID>",
    "resize_height": 1.8,
    "origin_at": "bottom"
  }'

# 3) Convert to the formats you need (use the Resize task ID)
curl https://api.meshy.ai/openapi/v2/convert \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "input_task_id": "<resize task ID>",
    "target_formats": ["glb", "fbx"]
  }'
```

## Convert and Resize
The requests work as on v1, and Convert still requires `target_formats`. v2 Resize also takes `origin_at` without a size: it moves only the origin and keeps the size. Tasks that take a v2 Resize task as `input_task_id` use the resized model, including an OBJ, FBX, or STL file resized from `model_url`. On v2, Convert keeps the size of a `model_url` upload in every format, and its STL and 3MF files follow the [model size](request-parameters.md#model-size) rules.

## Model size
<span id="print-size" />

On v2, a model's size depends on where it comes from:

- Image to 3D and Multi-Image to 3D scale their STL and 3MF files down to at most 150 mm on the longest side, keeping the proportions. Other formats keep the model's size. Tasks that start from a model Meshy generated do the same, for example a Remesh or Convert of an Image to 3D or Text to 3D task, and so does a model scaled with `auto_size`.
- Text to 3D, Resize, Repair Printability, and Relief don't apply the cap to their own files.
- A model you upload with `model_url` keeps its own size in every format on Convert, Remesh, Retexture, and Multi-Color Print.
- A model you resize with `resize_height` or `resize_longest_side` keeps the size you set, in every format.

To print a generated model at another size, run Resize, then Convert to `stl` or `3mf`.

An upload comes back as one centered mesh without rigs or animations. Remesh also drops morph targets. If Meshy can't read an upload's size, it returns the model at a standard size, with STL and 3MF files at most 150 mm.

A scaled-down STL file, and every 3MF file, has its origin at the bottom. Auto Split always applies the cap.

## Text to Image and Image to Image
Replace `remove_background` with `background`. A request with `remove_background` returns `400`. By default, v2 returns PNG images with a transparent background, for single and multi-view images. Background removal keeps only the main subject, so a generated scene or environment is removed too. If background removal fails, the task still succeeds with the original image. To keep the background of a single image, send `"background": "opaque"`. Multi-view images always have a transparent background, and `"background": "opaque"` with `generate_multi_view: true` returns `400`. Credits don't change.

Example: the same Text to Image request on v1 and v2:

**v1**

```bash
# v1: background removal is opt-in
curl https://api.meshy.ai/openapi/v1/text-to-image \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "ai_model": "nano-banana",
    "prompt": "a brass robot, full body",
    "remove_background": true
  }'
```

**v2**

```bash
# v2: the background is transparent by default
curl https://api.meshy.ai/openapi/v2/text-to-image \
  -X POST \
  -H "Authorization: Bearer ${MESHY_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "ai_model": "nano-banana",
    "prompt": "a brass robot, full body"
  }'
```

## Other endpoints
These endpoints keep their v1 requests, except for the removed parameters listed after this list. Their responses change to the v2 task object:

- UV Unwrap
- Model Edit
- Rigging
- Rigging Check
- Animation
- Text to Motion
- Multi-Color Print
- Repair Printability
- Analyze Printability
- Auto Split
- Relief

Some of them have extra details:

- For Rigging, Rigging Check, Animation, and Text to Motion, the fields v1 nested under `result` move to `output`. See [Response fields](response-fields.md).
- Rigging defaults `skeleton_template` to `mixamo`, and some models return `422`. See [Rigging](https://docs.meshy.ai/api/v2/rigging#create-a-rigging-task). For the bones and units, see Rigging skeleton in [Changes in v2](changes-in-v2.md).
- Rigging's `height_meters` has no default on v2, and defaults to `1.7` for a biped rig on v1. To keep the v1 size, send `"height_meters": 1.7`.
- Rigging and Animation name each animation clip as a download from the Meshy web app does: `Walking` and `Running` for the basic animations, and the animation's `key` for a library animation, such as `Big_Wave_Hello`. A Text to Motion clip takes its task's `id`, such as `_018a210d_1c22_7e0f_9d3a_4a5b6c7d8e9f`. On v1, it's named `retarget_clip`. See [Animation](https://docs.meshy.ai/api/v2/animation#create-an-animation-task).
- Rigging doesn't take `texture_image_url`, and a request with it returns `400`. Meshy uses the textures embedded in the `model_url` file, or the input task's textures. To rig a textured character from a `model_url`, embed its textures in the GLB.
- Repair Printability doesn't take `alpha_thumbnail`, because `thumbnail_url` is already a PNG with a transparent background. A request with it returns `400`.
- Multi-Color Print keeps the size of a `model_url` upload, and its 3MF file follows the [model size](request-parameters.md#model-size) rules.
- Relief's `target_formats` defaults to `["glb"]` on v2, and to `["glb", "stl"]` on v1. To keep the STL file, send `"target_formats": ["glb", "stl"]`.
- Analyze Printability is still free. If Meshy already analyzed the `input_task_id` model at the same printer type and print size, the create response can already be `SUCCEEDED` with `output.printability` filled in. Check `status` before you poll.
- Repair Printability and Analyze Printability check wall thickness by default, for an FDM print 150 mm tall. To judge the walls at your own print, send `printer_type` and a size. For the default size of each file format, see [Repair Printability](https://docs.meshy.ai/api/v2/repair-printability#create-a-repair-printability-task).

Example: a Rigging result on v1 and v2:

**v1**

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "rig",
  "status": "SUCCEEDED",
  "result": {
    "rigged_character_fbx_url": "https://assets.meshy.ai/***/output/Character_output.fbx?Expires=***",
    "rigged_character_glb_url": "https://assets.meshy.ai/***/output/Character_output.glb?Expires=***",
    "basic_animations": {
      "walking_glb_url": "https://assets.meshy.ai/***/output/Animation_Walking_withSkin.glb?Expires=***",
      "running_glb_url": "https://assets.meshy.ai/***/output/Animation_Running_withSkin.glb?Expires=***"
    }
  }
}
```

**v2**

```json
{
  "id": "018a210d-8ba4-705c-b111-1f1776f7f578",
  "type": "rig",
  "status": "SUCCEEDED",
  "output": {
    "rigged_character_glb_url": "https://assets.meshy.ai/***/output/Character_output.glb?Expires=***",
    "rigged_character_fbx_url": "https://assets.meshy.ai/***/output/Character_output.fbx?Expires=***",
    "basic_animations": {
      "walking_glb_url": "https://assets.meshy.ai/***/output/Animation_Walking_withSkin.glb?Expires=***",
      "running_glb_url": "https://assets.meshy.ai/***/output/Animation_Running_withSkin.glb?Expires=***"
    }
  }
}
```

Both examples are shortened to the fields that change.
