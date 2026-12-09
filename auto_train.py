name: 24H Auto-Train & Calibration (go-university)

on:
  schedule:
    - cron: '0 */6 * * *'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  auto-train:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'

      - name: Install dependencies
        run: pip install -r requirements.txt

      - name: Run 24H Auto-Trainer & Anchor Verification
        env:
          SHEET_ID: ${{ secrets.SHEET_ID }}
          SHEET_URL: ${{ secrets.SHEET_URL }}
        run: python auto_train.py

      - name: Commit & Push Calibrated Weights (Triggers Vercel Auto-Deploy)
        run: |
          git config user.name "go-university-trainer[bot]"
          git config user.email "trainer-bot@users.noreply.github.com"
          git add univ_data.csv calibration_params.json ai_lessons.json training_report.md
          if ! git diff --staged --quiet; then
            git commit -m "chore(auto-train): 24H calibration & ai_lessons update"
            git push
          else
            echo "No parameter changes needed in this cycle."
          fi
