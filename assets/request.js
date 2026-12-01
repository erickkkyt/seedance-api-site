export const videoRequest = (
	modelId,
	prompt,
	resolution = "720p",
) => `curl -X POST https://api.beatapi.io/v1/videos/tasks \\
  -H "Authorization: Bearer $SEEDANCE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${modelId}",
    "prompt": "${prompt}",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "${resolution}"
  }'`;
