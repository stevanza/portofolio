# Project Images

Each project has its own folder here. To show a photo on a project card,
drop an image named `cover.png` into that project's folder:

```
public/projects/karma-quest/cover.png   ->  shown on the "Karma Quest" card
```

That's it — no code change needed. The card picks it up automatically.

## Notes

- If a folder has no `cover.png`, the card simply renders without an image.
- Recommended size: **1200 x 675 px** (16:9). Cards crop to 16:9.
- Keep files under ~300 KB so the page stays fast.
- Want a different filename or format (e.g. `.jpg`)? Set the `image` field
  explicitly on that project in `components/Projects.tsx`:

  ```ts
  { title: "Karma Quest", image: "/projects/karma-quest/demo.jpg", ... }
  ```

- Extra screenshots can live in the same folder; only `cover.png` is displayed.

## Folder map

| Folder | Project |
| --- | --- |
| `multi-object-player-tracking` | Multi-Object Player Tracking — SoccerNet |
| `speech-emotion-recognition` | Speech Emotion Recognition |
| `face-recognition-casia` | Face Recognition — CASIA Dataset |
| `human-action-recognition` | Human Action Recognition — UCF-101 |
| `fraud-detection-xai` | Fraud Detection with Explainable AI |
| `idx-cicd-pipeline` | DevSecOps CI/CD Pipeline — IDX |
| `ubs-image-retrieval` | UBS Image Retrieval |
| `sentiment-analysis-bank-indonesia` | Sentiment Analysis — Bank Indonesia |
| `sentiment-analysis-amazon` | Sentiment Analysis — Amazon Reviews |
| `crispr-off-target` | Binary Classification — CRISPR Off-Target |
| `my-outfit` | My Outfit |
| `goat-news` | Goat News |
| `chatarsis-empire` | Chatarsis Empire |
| `gian-motors` | Gian Motor's |
| `karma-quest` | Karma Quest |
| `coppa-violation-prediction` | COPPA Violation Prediction |
| `nodewatch` | NodeWatch |
| `fps-game` | FPS Game |
| `run-fikar` | Run Fikar |
| `smartwaste` | SmartWaste (Cohia Detection) |
