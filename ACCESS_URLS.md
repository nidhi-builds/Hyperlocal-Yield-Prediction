# 🌐 Access Your Application

## ✅ Currently Running

### Frontend (React App)
**URL**: http://localhost:8083

- Interactive map with yield predictions
- Filter by state, district, and year
- SHAP explanations
- Export functionality

### Backend (Flask API)  
**URL**: http://localhost:5000

- REST API endpoints
- Model predictions
- SHAP feature importance

## 🚀 Quick Access

**Open in your browser**: http://localhost:8083

## 📱 What You'll See

1. **Header** - Application title and export button
2. **Filter Panel** - Select states, districts, and years
3. **Summary Banner** - Statistics overview
4. **Interactive Map** - Click districts for details
5. **Details Panel** - SHAP feature explanations

## 🔄 How to Restart

If you need to restart:

```bash
# Backend (Terminal 1)
python start_backend.py

# Frontend (Terminal 2) 
cd Frontend
npm run dev
```

Frontend will auto-detect available port (currently 8083).


