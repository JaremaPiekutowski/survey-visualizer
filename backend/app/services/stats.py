import pandas as pd

from app.models.schemas import DistributionResponse, FrequencyEntry, FrequencyResponse


def compute_frequencies(df: pd.DataFrame, column: str) -> FrequencyResponse:
    if column not in df.columns:
        raise ValueError(f"Column '{column}' not found.")

    series = df[column].dropna().astype(str)
    counts = series.value_counts(sort=True)
    total = counts.sum()

    entries = [
        FrequencyEntry(
            value=str(val),
            count=int(cnt),
            percent=round(cnt / total * 100, 2) if total > 0 else 0.0,
        )
        for val, cnt in counts.items()
    ]

    return FrequencyResponse(column=column, entries=entries)


def compute_distribution(df: pd.DataFrame, column: str) -> DistributionResponse:
    if column not in df.columns:
        raise ValueError(f"Column '{column}' not found.")

    series = df[column].dropna()
    if not pd.api.types.is_numeric_dtype(series):
        raise ValueError(f"Column '{column}' is not numeric.")

    desc = series.describe(percentiles=[0.25, 0.5, 0.75])

    return DistributionResponse(
        column=column,
        min=float(desc["min"]),
        p25=float(desc["25%"]),
        median=float(desc["50%"]),
        p75=float(desc["75%"]),
        max=float(desc["max"]),
        mean=float(desc["mean"]),
        std=float(desc["std"]),
    )
