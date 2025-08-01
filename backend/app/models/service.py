from sqlalchemy import Column, String, Text, DateTime, Enum, Integer
from sqlalchemy.sql import func
from app.core.database import Base
import enum

class ServiceStatus(str, enum.Enum):
    APPROVED = "approved"
    PENDING = "pending"
    DEPRECATED = "deprecated"

class CloudService(Base):
    __tablename__ = "cloud_services"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False, unique=True)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    status = Column(Enum(ServiceStatus), default=ServiceStatus.PENDING)
    usage_count = Column(Integer, default=0)
    risk_score = Column(Integer, nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now()) 