from sqlalchemy import Column, String, Text, DateTime, Enum, Integer
from sqlalchemy.sql import func
from app.core.database import Base
import enum

class ThreatSeverity(str, enum.Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class ThreatIntelligence(Base):
    __tablename__ = "threat_intelligence"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    severity = Column(Enum(ThreatSeverity), nullable=False)
    category = Column(String, nullable=False)
    source = Column(String, nullable=False)
    published_at = Column(DateTime(timezone=True), nullable=False)
    affected_services = Column(Text, nullable=True)  # JSON string
    recommendations = Column(Text, nullable=True)  # JSON string
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now()) 