from ml import config


def test_readme_shows_the_generated_metrics_table():
    table = (config.REPORTS_DIR / "metrics.md").read_text()
    assert table in (config.ROOT / "README.md").read_text()
