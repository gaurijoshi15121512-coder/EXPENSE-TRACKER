from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import certifi
import os

# Load environment variables
load_dotenv()

# Get MongoDB connection URL
MONGODB_URL = os.getenv("MONGODB_URL")

# Create MongoDB client
client = MongoClient(
    MONGODB_URL,
    server_api=ServerApi("1"),
    tlsCAFile=certifi.where()
)

# Test MongoDB connection
try:
    client.admin.command("ping")
    print("✅ Connected to MongoDB!")
except Exception as e:
    print("❌ MongoDB Connection Error:", e)

# Database
db = client["expense_tracker"]

# Collections
users_collection = db["users"]
expenses_collection = db["expenses"]
savings_collection = db["savings"]

sessions_collection = db["sessions"]

# One account per email; sessions remove themselves when they expire
try:
    users_collection.create_index("email", unique=True)
    sessions_collection.create_index("expires_at", expireAfterSeconds=0)
except Exception as e:
    print("⚠️ Could not create indexes:", e)
