# Expense Tracker

Backend (needs `.env` with MONGODB_URL, as before):

    cd BACKEND
    python3 -m venv venv && source venv/bin/activate
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8001

Frontend (second terminal):

    cd FRONTEND
    npm install
    npm run dev
