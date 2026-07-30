# 🌾 AgriOra - Direct Farmer to Customer Marketplace

AgriOra is a platform connecting farmers directly with customers, offering crop management, mandi market prices, interactive farm mapping, and AI advisory services.

## 📄 Full Project Documentation & Features

For a comprehensive feature breakdown, API documentation, and system architecture review, please check out [FEATURES.md](file:///c:/Users/nitej/OneDrive/Desktop/Final_project/Agri_ora/FEATURES.md).

---

## 🚀 Quick Start Guide

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn sqlalchemy pydantic python-multipart
uvicorn main:app --reload
```
The API server will run at `http://127.0.0.1:8000`.

### 2. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
The React frontend application will run at `http://localhost:5173`.