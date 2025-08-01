from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from enum import Enum

class PolicyType(str, Enum):
    GENERAL = "general"
    SERVICE_SPECIFIC = "service_specific"

class PolicyStatus(str, Enum):
    DRAFT = "draft"
    REVIEW = "review"
    APPROVED = "approved"
    DEPRECATED = "deprecated"

class UserBase(BaseModel):
    id: str
    name: str
    email: str

class PolicyBase(BaseModel):
    name: str
    description: Optional[str] = None
    content: str
    type: PolicyType
    service: Optional[str] = None
    version: str

class PolicyCreate(PolicyBase):
    pass

class PolicyUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    content: Optional[str] = None
    type: Optional[PolicyType] = None
    service: Optional[str] = None
    status: Optional[PolicyStatus] = None
    version: Optional[str] = None
    cloud_formation_template: Optional[str] = None
    risk_score: Optional[int] = None

class PolicyResponse(PolicyBase):
    id: str
    status: PolicyStatus
    author: UserBase
    reviewers: List[UserBase]
    cloud_formation_template: Optional[str] = None
    risk_score: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True 