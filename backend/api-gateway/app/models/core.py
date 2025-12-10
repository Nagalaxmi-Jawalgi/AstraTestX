from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON, Enum
from sqlalchemy.orm import relationship
import enum
from app.db.base_class import Base

class Project(Base):
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    description = Column(Text, nullable=True)
    owner_id = Column(Integer, ForeignKey("user.id"))

    owner = relationship("User")
    requirements = relationship("Requirement", back_populates="project")
    test_cases = relationship("TestCase", back_populates="project")

class Requirement(Base):
    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("project.id"))
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    status = Column(String, default="PENDING") # PENDING, PROCESSED

    project = relationship("Project", back_populates="requirements")
    test_cases = relationship("TestCase", back_populates="requirement")

class TestCase(Base):
    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("project.id"))
    requirement_id = Column(Integer, ForeignKey("requirement.id"), nullable=True)
    title = Column(String, nullable=False)
    steps = Column(JSON, nullable=False) # List of steps
    expected_result = Column(Text, nullable=True)
    
    project = relationship("Project", back_populates="test_cases")
    requirement = relationship("Requirement", back_populates="test_cases")
