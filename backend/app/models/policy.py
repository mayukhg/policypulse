from sqlalchemy import Column, String, Text, DateTime, Enum, Integer, ForeignKey, Table
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base
import enum

class PolicyType(str, enum.Enum):
    GENERAL = "general"
    SERVICE_SPECIFIC = "service_specific"

class PolicyStatus(str, enum.Enum):
    DRAFT = "draft"
    REVIEW = "review"
    APPROVED = "approved"
    DEPRECATED = "deprecated"

# Association table for policy reviewers
policy_reviewers = Table(
    'policy_reviewers',
    Base.metadata,
    Column('policy_id', String, ForeignKey('policies.id')),
    Column('user_id', String, ForeignKey('users.id'))
)

class Policy(Base):
    __tablename__ = "policies"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    content = Column(Text, nullable=False)
    type = Column(Enum(PolicyType), nullable=False)
    service = Column(String, nullable=True)
    status = Column(Enum(PolicyStatus), default=PolicyStatus.DRAFT)
    version = Column(String, nullable=False)
    cloud_formation_template = Column(Text, nullable=True)
    risk_score = Column(Integer, nullable=True)
    
    # Relationships
    author_id = Column(String, ForeignKey('users.id'))
    author = relationship("User", foreign_keys=[author_id])
    reviewers = relationship("User", secondary=policy_reviewers)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now()) 