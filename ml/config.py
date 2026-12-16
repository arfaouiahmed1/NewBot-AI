from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
MODEL_PATH = ROOT / "artifacts" / "model.joblib"
REPORTS_DIR = ROOT / "reports"

DATASET_URL = (
    "https://huggingface.co/datasets/takala/financial_phrasebank/resolve/main/"
    "data/FinancialPhraseBank-v1.0.zip"
)
# The 50% agreement file is the full set; stricter files are subsets of it.
DATASET_SHA256 = "0e1a06c4900fdae46091d031068601e3773ba067c7cecb5b0da1dcba5ce989a6"
DATASET_MEMBER = "FinancialPhraseBank-v1.0/Sentences_50Agree.txt"

SEED = 42
TEST_SIZE = 0.2
CV_FOLDS = 5
# Regularisation strength (higher is stronger).
ALPHA_GRID = [10.0, 1.0, 0.1, 0.01, 0.001]
