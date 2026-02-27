import io
import uuid
from datetime import datetime, timedelta
from typing import Literal

import pandas as pd

from app.core.config import settings
from app.models.schemas import ColumnInfo

# session_id -> (DataFrame, expires_at)
_session_cache: dict[str, tuple[pd.DataFrame, datetime]] = {}

CATEGORICAL_NUNIQUE_MAX = 10
CATEGORICAL_RATIO_MAX = 0.05


def _detect_column_type(series: pd.Series) -> Literal["numeric", "categorical"]:
    if not pd.api.types.is_numeric_dtype(series):
        return "categorical"
    non_null = series.dropna()
    if len(non_null) == 0:
        return "categorical"
    nunique = non_null.nunique()
    if nunique <= CATEGORICAL_NUNIQUE_MAX:
        return "categorical"
    if nunique / len(non_null) < CATEGORICAL_RATIO_MAX:
        return "categorical"
    return "numeric"


def _evict_expired() -> None:
    now = datetime.utcnow()
    expired = [sid for sid, (_, exp) in _session_cache.items() if exp <= now]
    for sid in expired:
        del _session_cache[sid]


def parse_excel(file_bytes: bytes) -> tuple[str, list[ColumnInfo]]:
    """Parse Excel bytes, cache the DataFrame, return (session_id, columns)."""
    _evict_expired()

    df = pd.read_excel(io.BytesIO(file_bytes), engine="openpyxl")

    session_id = str(uuid.uuid4())
    expires_at = datetime.utcnow() + timedelta(minutes=settings.session_ttl_minutes)
    _session_cache[session_id] = (df, expires_at)

    columns: list[ColumnInfo] = []
    for col in df.columns:
        series = df[col]
        col_type = _detect_column_type(series)
        columns.append(
            ColumnInfo(
                name=str(col),
                type=col_type,
                null_count=int(series.isna().sum()),
                total_count=len(series),
            )
        )

    return session_id, columns


def get_session_df(session_id: str) -> pd.DataFrame:
    """Retrieve cached DataFrame or raise KeyError if missing/expired."""
    _evict_expired()
    if session_id not in _session_cache:
        raise KeyError(f"Session '{session_id}' not found or expired.")
    df, _ = _session_cache[session_id]
    return df
