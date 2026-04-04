"""
API v1 Router
"""

from fastapi import APIRouter

from app.api.v1.endpoints import (
    auth,
    natal_chart,
    numerology,
    tarot,
    ai_chat,
)

api_router = APIRouter()

# Include routers
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(natal_chart.router, prefix="/astrology", tags=["Astrology"])
api_router.include_router(numerology.router, prefix="/numerology", tags=["Numerology"])
api_router.include_router(tarot.router, prefix="/tarot", tags=["Tarot"])
api_router.include_router(ai_chat.router, prefix="/ai", tags=["AI Chat"])
