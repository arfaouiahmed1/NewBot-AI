"""Train the TF-IDF + logistic regression baseline and write its test metrics."""

import json

import joblib
from sklearn.dummy import DummyClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from threadpoolctl import threadpool_limits

from ml import config, data


def build_search():
    pipeline = make_pipeline(
        TfidfVectorizer(ngram_range=(1, 2), sublinear_tf=True),
        LogisticRegression(class_weight="balanced", max_iter=2000, random_state=config.SEED),
    )
    return GridSearchCV(
        pipeline,
        {"logisticregression__alpha": config.ALPHA_GRID},
        scoring="f1_macro",
        cv=config.CV_FOLDS,
    )


def evaluate(model, x_test, y_test):
    predicted = model.predict(x_test)
    report = classification_report(y_test, predicted, output_dict=True, zero_division=0)
    return {
        "accuracy": accuracy_score(y_test, predicted),
        "macro_f1": report["macro avg"]["f1-score"],
        "per_class": {label: report[label] for label in sorted(data.LABELS)},
        "confusion_matrix": confusion_matrix(y_test, predicted, labels=sorted(data.LABELS)).tolist(),
    }


def markdown(metrics):
    base, model = metrics["majority_class"], metrics["tfidf_logreg"]
    lines = [
        "| Model | Accuracy | Macro F1 |",
        "|---|---|---|",
        f"| Always the most common class | {base['accuracy']:.3f} | {base['macro_f1']:.3f} |",
        f"| TF-IDF + logistic regression | {model['accuracy']:.3f} | {model['macro_f1']:.3f} |",
        "",
        "| Class (TF-IDF model) | Precision | Recall | F1 | Test sentences |",
        "|---|---|---|---|---|",
    ]
    for label, row in model["per_class"].items():
        lines.append(
            f"| {label} | {row['precision']:.3f} | {row['recall']:.3f} "
            f"| {row['f1-score']:.3f} | {int(row['support'])} |"
        )
    lines += ["", f"Training sentences: {metrics['train_size']}. Test sentences: {metrics['test_size']}."]
    return "\n".join(lines) + "\n"


def main():
    x_train, x_test, y_train, y_test = data.split(data.load())
    # On a problem this small, BLAS threads contend and make the search many times slower.
    with threadpool_limits(limits=1):
        search = build_search().fit(x_train, y_train)
    majority = DummyClassifier(strategy="most_frequent").fit(x_train, y_train)

    metrics = {
        "train_size": len(x_train),
        "test_size": len(x_test),
        "best_alpha": search.best_params_["logisticregression__alpha"],
        "majority_class": evaluate(majority, x_test, y_test),
        "tfidf_logreg": evaluate(search.best_estimator_, x_test, y_test),
    }

    config.MODEL_PATH.parent.mkdir(exist_ok=True)
    joblib.dump(search.best_estimator_, config.MODEL_PATH)
    config.REPORTS_DIR.mkdir(exist_ok=True)
    (config.REPORTS_DIR / "metrics.json").write_text(json.dumps(metrics, indent=2) + "\n")
    (config.REPORTS_DIR / "metrics.md").write_text(markdown(metrics))
    print(markdown(metrics))


if __name__ == "__main__":
    main()
