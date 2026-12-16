"""Financial PhraseBank: download once, parse, and split the same way every time."""

import hashlib
import urllib.request
import zipfile

from sklearn.model_selection import train_test_split

from ml import config

ARCHIVE = config.DATA_DIR / "phrasebank.zip"
LABELS = {"negative", "neutral", "positive"}


def download():
    if not ARCHIVE.exists():
        config.DATA_DIR.mkdir(exist_ok=True)
        urllib.request.urlretrieve(config.DATASET_URL, ARCHIVE)
    digest = hashlib.sha256(ARCHIVE.read_bytes()).hexdigest()
    if digest != config.DATASET_SHA256:
        raise SystemExit(f"{ARCHIVE} has sha256 {digest}, expected {config.DATASET_SHA256}")
    return ARCHIVE


def parse(lines):
    """Turn 'sentence@label' lines into unique (sentence, label) pairs.

    Duplicates are dropped so the same sentence cannot sit in both train and test.
    Sentences listed with two different labels are dropped altogether.
    """
    seen = {}
    for line in lines:
        if not line.strip():
            continue
        text, _, label = line.strip().rpartition("@")
        if not text or label not in LABELS:
            raise ValueError(f"not a 'sentence@label' line: {line!r}")
        seen.setdefault(text.strip(), set()).add(label)
    return [(text, labels.pop()) for text, labels in seen.items() if len(labels) == 1]


def load():
    with zipfile.ZipFile(download()) as archive:
        raw = archive.read(config.DATASET_MEMBER).decode("iso-8859-1")
    return parse(raw.splitlines())


def split(pairs):
    """Stratified train/test split: (x_train, x_test, y_train, y_test)."""
    texts, labels = zip(*pairs)
    return train_test_split(
        list(texts),
        list(labels),
        test_size=config.TEST_SIZE,
        random_state=config.SEED,
        stratify=labels,
    )
