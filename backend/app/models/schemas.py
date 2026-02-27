from typing import Literal
from pydantic import BaseModel


class ColumnInfo(BaseModel):
    name: str
    type: Literal["numeric", "categorical"]
    null_count: int
    total_count: int


class UploadResponse(BaseModel):
    session_id: str
    columns: list[ColumnInfo]


class FrequencyEntry(BaseModel):
    value: str
    count: int
    percent: float


class FrequencyResponse(BaseModel):
    column: str
    entries: list[FrequencyEntry]


class DistributionResponse(BaseModel):
    column: str
    min: float
    p25: float
    median: float
    p75: float
    max: float
    mean: float
    std: float
