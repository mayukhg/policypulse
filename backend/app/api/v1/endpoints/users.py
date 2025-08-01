from fastapi import APIRouter

router = APIRouter()

@router.get("/me")
async def get_current_user():
    """Get current user information"""
    return {"message": "Current user endpoint"}

@router.get("/")
async def get_users():
    """Get all users"""
    return {"message": "Users endpoint"} 