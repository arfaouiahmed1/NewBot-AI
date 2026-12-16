"""LIME explanations for single sentences, and a report on the model's worst mistakes."""

import joblib
from lime.lime_text import LimeTextExplainer

from ml import config, data

WORDS = 6
SAMPLES = 1000
WORST = 8


def load_model():
    # joblib unpickles: only ever load the file that ml.train wrote.
    return joblib.load(config.MODEL_PATH)


def predict(model, text):
    probabilities = model.predict_proba([text])[0]
    return {
        "label": str(model.classes_[probabilities.argmax()]),
        "probabilities": {str(c): float(p) for c, p in zip(model.classes_, probabilities)},
    }


def explain(model, text):
    """Predict one sentence and say which words pushed towards that label."""
    result = predict(model, text)
    best = list(model.classes_).index(result["label"])
    explainer = LimeTextExplainer(class_names=list(model.classes_), random_state=config.SEED)
    explanation = explainer.explain_instance(
        text, model.predict_proba, labels=[best], num_features=WORDS, num_samples=SAMPLES
    )
    words = [{"word": w, "weight": float(v)} for w, v in explanation.as_list(label=best)]
    return {**result, "words": words}


def main():
    model = load_model()
    _, x_test, _, y_test = data.split(data.load())
    wrong = []
    for text, truth, probabilities in zip(x_test, y_test, model.predict_proba(x_test)):
        best = int(probabilities.argmax())
        if model.classes_[best] != truth:
            wrong.append((float(probabilities[best]), text, truth))
    wrong.sort(reverse=True)

    lines = [
        "# Most confident mistakes",
        "",
        f"{len(wrong)} of {len(x_test)} test sentences are wrong. These are the {WORST} the model was surest about.",
        "Word weights come from LIME: positive pushes towards the predicted label, negative away.",
        "Sentences are from Financial PhraseBank (Malo et al., 2014), CC BY-NC-SA 3.0.",
        "",
    ]
    for confidence, text, truth in wrong[:WORST]:
        result = explain(model, text)
        words = ", ".join(f"{w['word']} ({w['weight']:+.2f})" for w in result["words"])
        lines += [
            f"> {text}",
            "",
            f"Labelled **{truth}**, predicted **{result['label']}** ({confidence:.2f}). Words: {words}.",
            "",
        ]
    config.REPORTS_DIR.mkdir(exist_ok=True)
    (config.REPORTS_DIR / "errors.md").write_text("\n".join(lines))
    print(f"wrote {config.REPORTS_DIR / 'errors.md'}")


if __name__ == "__main__":
    main()
