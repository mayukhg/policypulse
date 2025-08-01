from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def get_threats():
    """Get all threat intelligence"""
    return {"message": "Threats endpoint"}

@router.get("/{threat_id}")
async def get_threat(threat_id: str):
    """Get a specific threat"""
    return {"message": f"Threat {threat_id} endpoint"} 