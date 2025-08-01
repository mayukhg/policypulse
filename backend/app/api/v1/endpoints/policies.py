from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.policy import PolicyCreate, PolicyUpdate, PolicyResponse
from app.services.policy_service import PolicyService

router = APIRouter()

@router.get("/", response_model=List[PolicyResponse])
async def get_policies(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all policies with pagination"""
    service = PolicyService(db)
    return service.get_policies(skip=skip, limit=limit)

@router.get("/{policy_id}", response_model=PolicyResponse)
async def get_policy(
    policy_id: str,
    db: Session = Depends(get_db)
):
    """Get a specific policy by ID"""
    service = PolicyService(db)
    policy = service.get_policy(policy_id)
    if not policy:
        raise HTTPException(status_code=404, detail="Policy not found")
    return policy

@router.post("/", response_model=PolicyResponse)
async def create_policy(
    policy: PolicyCreate,
    db: Session = Depends(get_db)
):
    """Create a new policy"""
    service = PolicyService(db)
    return service.create_policy(policy)

@router.put("/{policy_id}", response_model=PolicyResponse)
async def update_policy(
    policy_id: str,
    policy: PolicyUpdate,
    db: Session = Depends(get_db)
):
    """Update an existing policy"""
    service = PolicyService(db)
    updated_policy = service.update_policy(policy_id, policy)
    if not updated_policy:
        raise HTTPException(status_code=404, detail="Policy not found")
    return updated_policy

@router.delete("/{policy_id}")
async def delete_policy(
    policy_id: str,
    db: Session = Depends(get_db)
):
    """Delete a policy"""
    service = PolicyService(db)
    success = service.delete_policy(policy_id)
    if not success:
        raise HTTPException(status_code=404, detail="Policy not found")
    return {"message": "Policy deleted successfully"}

@router.post("/{policy_id}/generate-ai")
async def generate_policy_with_ai(
    policy_id: str,
    db: Session = Depends(get_db)
):
    """Generate policy content using AI"""
    service = PolicyService(db)
    return service.generate_with_ai(policy_id)

@router.post("/{policy_id}/generate-cloudformation")
async def generate_cloudformation(
    policy_id: str,
    db: Session = Depends(get_db)
):
    """Generate CloudFormation template for a policy"""
    service = PolicyService(db)
    return service.generate_cloudformation(policy_id) 