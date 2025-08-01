from fastapi import APIRouter
from app.api.v1.endpoints import policies, services, threats, users, ai

api_router = APIRouter()

api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(policies.router, prefix="/policies", tags=["policies"])
api_router.include_router(services.router, prefix="/services", tags=["services"])
api_router.include_router(threats.router, prefix="/threats", tags=["threats"])
api_router.include_router(ai.router, prefix="/ai", tags=["ai"]) 