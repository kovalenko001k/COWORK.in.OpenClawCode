"""
Configuration settings for NUMEN OpenCode Backend
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings"""

    # Application
    APP_NAME: str = "NUMEN OpenCode"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://numen.ua",
        "https://numen.com.ua",
    ]

    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/numen"

    # Authentication
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    # OAuth Providers
    GOOGLE_CLIENT_ID: str = ""
    GOOGLE_CLIENT_SECRET: str = ""
    APPLE_CLIENT_ID: str = ""
    APPLE_CLIENT_SECRET: str = ""

    # AI / Anthropic
    ANTHROPIC_API_KEY: str = ""
    ANTHROPIC_MODEL: str = "claude-sonnet-4-20250514"

    # Payment
    STRIPE_SECRET_KEY: str = ""
    LIQPAY_PUBLIC_KEY: str = ""
    LIQPAY_PRIVATE_KEY: str = ""

    # Geocoding (OpenStreetMap Nominatim - free)
    NOMINATIM_API_URL: str = "https://nominatim.openstreetmap.org/search"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
