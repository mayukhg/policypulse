from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_services():
    """Get all cloud services"""
    return {"message": "Services endpoint"}

@router.get("/{service_id}")
async def get_service(service_id: str):
    """Get a specific service"""
    return {"message": f"Service {service_id} endpoint"} 