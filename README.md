# NewsBot AI

A news app prototype with one trained model behind it: a sentiment classifier for financial news. It labels a sentence negative, neutral or positive and shows which words moved the prediction.

The feed, summaries, entities, source bias, trends and forecasts in the UI are still sample data.

## Results

| Model | Accuracy | Macro F1 |
|---|---|---|
| Always the most common class | 0.594 | 0.248 |
| TF-IDF + logistic regression | 0.783 | 0.742 |

| Class (TF-IDF model) | Precision | Recall | F1 | Test sentences |
|---|---|---|---|---|
| negative | 0.740 | 0.636 | 0.684 | 121 |
| neutral | 0.826 | 0.856 | 0.840 | 575 |
| positive | 0.705 | 0.695 | 0.700 | 272 |

Training sentences: 3868. Test sentences: 968.

The data is [Financial PhraseBank](https://huggingface.co/datasets/takala/financial_phrasebank) (Malo et al., 2014), the set where at least half of the annotators agreed. Duplicate sentences are removed before an 80/20 stratified split. `python -m ml.train` writes this table to `reports/metrics.md`.

## Where it fails

[`reports/errors.md`](reports/errors.md) lists the mistakes the model was surest about. It reads words rather than meaning: "It is a disappointment to see the plan folded" comes out neutral. Some labels are debatable too: a sentence about cutting 158 jobs is labelled neutral.

It has only seen financial news, so its labels on other topics are not to be trusted.

## Run it

Needs Node and [uv](https://docs.astral.sh/uv/).

```bash
uv venv .venv
uv pip install --python .venv/bin/python -r requirements.txt
.venv/bin/python -m ml.train
.venv/bin/python -m uvicorn api.app:app --env-file .env.local
```

In a second terminal:

```bash
npm ci --ignore-scripts
npm run dev
```

Open http://localhost:3000. The chat assistant needs `GEMINI_API_KEY=<your key>` in `.env.local`, which only the Python server reads. Create the file even if you leave it empty.

The API has no login or rate limit, so keep it on your own machine.

## Checks

```bash
.venv/bin/python -m pytest -q
npx tsc --noEmit
```

CI retrains the model and fails if the table above no longer reproduces. `python -m ml.explain` rewrites the error report.

## Not done

`notebooks/lora_distilbert.ipynb` sets up a DistilBERT LoRA fine-tune to compare with the baseline. It has not been run.

## Data licence

Financial PhraseBank is CC BY-NC-SA 3.0 (non-commercial). It is downloaded on first training and not stored in this repo; `reports/errors.md` quotes a few of its sentences under the same licence.
