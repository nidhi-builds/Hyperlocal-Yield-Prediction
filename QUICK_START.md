# Quick Start Guide

## 🚀 Deploy the Application in 5 Steps

### Step 1: Run the Notebook to Save Model

Open `main_pipeline.ipynb` and run all cells. This will:
- Train the XGBoost model
- Generate SHAP visualizations
- Save model to `backend/models/xgboost_model.joblib` (Cell 31)

### Step 2: Install Backend Dependencies

```bash
pip install flask flask-cors pandas numpy scikit-learn xgboost joblib
```

Or:
```bash
cd backend
pip install -r requirements.txt
```

### Step 3: Start the Backend

```bash
python start_backend.py
```

Backend will start at `http://localhost:5000`

### Step 4: Install Frontend Dependencies

```bash
cd Frontend
npm install
```

### Step 5: Start the Frontend

```bash
npm run dev
```

Frontend will start at `http://localhost:5173`

## ✅ Verify Everything Works

1. **Backend**: Open `http://localhost:5000` - Should show API info
2. **Frontend**: Open `http://localhost:5173` - Should show the map
3. **API Test**: 
   ```bash
   curl http://localhost:5000/api/stats
   ```

## 🎉 You're Done!

The application is now running with:
- Real model predictions from XGBoost
- Interactive map with district markers
- SHAP explanations for each prediction
- Export functionality for data

## 📊 Expected Results

- **Dataset**: 377 district-year combinations
- **States**: Punjab, Haryana, Himachal Pradesh
- **Years**: 2015-2022
- **Model Performance**: R² = 0.72


