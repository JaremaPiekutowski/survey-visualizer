from pydantic import BaseModel


class Settings(BaseModel):
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    max_upload_bytes: int = 50 * 1024 * 1024  # 50 MB
    session_ttl_minutes: int = 30


settings = Settings()
