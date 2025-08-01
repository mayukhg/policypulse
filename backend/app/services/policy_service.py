from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
from datetime import datetime
from app.models.policy import Policy
from app.schemas.policy import PolicyCreate, PolicyUpdate, PolicyResponse

class PolicyService:
    def __init__(self, db: Session):
        self.db = db

    def get_policies(self, skip: int = 0, limit: int = 100) -> List[Policy]:
        return self.db.query(Policy).offset(skip).limit(limit).all()

    def get_policy(self, policy_id: str) -> Optional[Policy]:
        return self.db.query(Policy).filter(Policy.id == policy_id).first()

    def create_policy(self, policy: PolicyCreate) -> Policy:
        db_policy = Policy(
            id=str(uuid.uuid4()),
            name=policy.name,
            description=policy.description,
            content=policy.content,
            type=policy.type,
            service=policy.service,
            version=policy.version,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )
        self.db.add(db_policy)
        self.db.commit()
        self.db.refresh(db_policy)
        return db_policy

    def update_policy(self, policy_id: str, policy: PolicyUpdate) -> Optional[Policy]:
        db_policy = self.get_policy(policy_id)
        if not db_policy:
            return None
        
        update_data = policy.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_policy, field, value)
        
        db_policy.updated_at = datetime.utcnow()
        self.db.commit()
        self.db.refresh(db_policy)
        return db_policy

    def delete_policy(self, policy_id: str) -> bool:
        db_policy = self.get_policy(policy_id)
        if not db_policy:
            return False
        
        self.db.delete(db_policy)
        self.db.commit()
        return True

    def generate_with_ai(self, policy_id: str) -> dict:
        # Placeholder for AI generation
        return {
            "message": "AI generation feature coming soon",
            "policy_id": policy_id
        }

    def generate_cloudformation(self, policy_id: str) -> dict:
        # Placeholder for CloudFormation generation
        return {
            "message": "CloudFormation generation feature coming soon",
            "policy_id": policy_id
        } 