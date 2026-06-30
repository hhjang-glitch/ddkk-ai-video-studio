# Backend API Contract

정적 GitHub Pages 앱은 API 키를 보관하지 않습니다. 자동 이미지·영상·음성 생성은 별도 백엔드에서 처리하고, 앱은 생성 큐와 원장 데이터를 내보내거나 백엔드로 보냅니다.

## POST /api/generate

Request:

```json
{
  "job_id": "LED-V001",
  "kind": "video",
  "provider": "fal",
  "model": "seedance-2.0",
  "prompt": "청록 조명 아래 첫 안무 포즈...",
  "negative_prompt": "real celebrity likeness, gore, explicit content",
  "references": [
    "drive://DDKK/projects/reset-line/03_storyboard/CHR-HARIN_front.png"
  ],
  "seed": "DDKK-240738",
  "output_path": "drive://DDKK/projects/reset-line/04_assets/video/EP01_S01_v1.mp4",
  "metadata": {
    "episode": "EP01",
    "shot_id": "EP01_S01",
    "duration_seconds": 35,
    "safety_level": "all-ages"
  }
}
```

Response:

```json
{
  "job_id": "LED-V001",
  "status": "complete",
  "provider_job_id": "opaque-provider-id",
  "result_url": "https://provider.example/result.mp4",
  "drive_file_id": "google-drive-file-id",
  "result_path": "drive://DDKK/projects/reset-line/04_assets/video/EP01_S01_v1.mp4",
  "cost_krw": 12000,
  "seed": "DDKK-240738",
  "created_at": "2026-06-30T00:00:00.000Z"
}
```

## Required backend responsibilities

- Provider API keys are stored only as server environment variables.
- Every response must be appended to `ledger.csv` or the project state JSON.
- Failed jobs should keep the same `job_id` and create a retry row with a new version suffix.
- Human approval is required before YouTube public publishing or public comment posting.
