from fastapi import APIRouter, HTTPException, Query, UploadFile

from app.core.config import settings
from app.models.schemas import DistributionResponse, FrequencyResponse, UploadResponse
from app.services.excel_parser import get_session_df, parse_excel
from app.services.stats import compute_distribution, compute_frequencies

router = APIRouter(prefix="/api/survey", tags=["survey"])


@router.post("/upload", response_model=UploadResponse)
async def upload_survey(file: UploadFile) -> UploadResponse:
    if not file.filename or not file.filename.lower().endswith((".xlsx", ".xls")):
        raise HTTPException(status_code=400, detail="Only .xlsx/.xls files are supported.")

    content = await file.read()
    if len(content) > settings.max_upload_bytes:
        raise HTTPException(status_code=413, detail="File exceeds 50 MB limit.")

    try:
        session_id, columns = parse_excel(content)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=f"Failed to parse file: {exc}") from exc

    return UploadResponse(session_id=session_id, columns=columns)


@router.get("/frequencies", response_model=FrequencyResponse)
def get_frequencies(
    session_id: str = Query(...),
    column: str = Query(...),
) -> FrequencyResponse:
    try:
        df = get_session_df(session_id)
    except KeyError as exc:
        raise HTTPException(status_code=410, detail=str(exc)) from exc

    try:
        return compute_frequencies(df, column)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.get("/distribution", response_model=DistributionResponse)
def get_distribution(
    session_id: str = Query(...),
    column: str = Query(...),
) -> DistributionResponse:
    try:
        df = get_session_df(session_id)
    except KeyError as exc:
        raise HTTPException(status_code=410, detail=str(exc)) from exc

    try:
        return compute_distribution(df, column)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
