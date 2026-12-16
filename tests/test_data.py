import pytest

from ml import data


def test_parse_reads_sentence_and_label():
    assert data.parse(["Profit rose @ 5 % .@positive", ""]) == [("Profit rose @ 5 % .", "positive")]


def test_parse_drops_duplicates_and_conflicting_labels():
    lines = ["a@neutral", "a@neutral", "b@neutral", "b@positive"]
    assert data.parse(lines) == [("a", "neutral")]


@pytest.mark.parametrize("line", ["no label", "text@happy", "@neutral"])
def test_parse_rejects_malformed_lines(line):
    with pytest.raises(ValueError):
        data.parse([line])


def test_split_is_repeatable_and_disjoint():
    pairs = [(f"sentence {i}", ["negative", "neutral", "positive"][i % 3]) for i in range(30)]
    first, second = data.split(pairs), data.split(pairs)
    assert first == second
    assert not set(first[0]) & set(first[1])
