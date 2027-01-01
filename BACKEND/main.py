import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.user_routes import router as user_router
from routes.expense_routes import router as expense_router
from routes.income_routes import router as income_router
from routes.goal_routes import router as goal_router

from routes.savings_routes import router as savings_router

app = FastAPI()

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    # Set ALLOWED_ORIGINS in .env when you deploy (comma separated)
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:5174").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(user_router)
app.include_router(expense_router)
app.include_router(income_router)
app.include_router(goal_router)

@app.get("/")
def home():
    return {
        "message": "Expense Tracker API is running!"
    }
app.include_router(savings_router)
