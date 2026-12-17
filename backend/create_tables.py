
from app.db.database import Base, engine
from app.models.student import Student

Base.metadata.create_all(bind=engine)

print("ORVANTA database tables created successfully!")
