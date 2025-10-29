# Hyper-Local Yield Prediction with Explainable AI

A complete machine learning project for predicting wheat yield using Sentinel-2 satellite data with XAI (Explainable AI) capabilities.

## 🎯 Project Overview

This project predicts wheat yield in Punjab, Haryana, and Himachal Pradesh using:
- **Sentinel-2 satellite imagery** from Google Earth Engine
- **Vegetation Indices** (NDVI, EVI) 
- **XGBoost** machine learning model
- **SHAP** for model interpretability
- **React + TypeScript** frontend with interactive maps
- **Flask** backend API

## 📁 Project Structure

```
├── main_pipeline.ipynb          # Complete ML pipeline (Steps 1-9)
├── GEE_helper_functions.py      # Google Earth Engine helper functions
├── setup.py                      # Dependencies and setup
├── backend/
│   ├── app.py                    # Flask API server
│   ├── requirements.txt          # Python dependencies
│   └── models/                   # Saved models
├── Frontend/                     # React + TypeScript application
│   └── src/
│       ├── services/api.ts       # API integration
│       ├── components/           # UI components
│       └── pages/                # Application pages
└── Visualizations/              # Generated plots
```

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- Google Earth Engine account

### Installation

#### 1. Python Environment

```bash
# Install Python dependencies
pip install -r backend/requirements.txt

# Or use setup script
python setup.py
```

#### 2. Save the Model (Run in Jupyter)

```bash
# Open main_pipeline.ipynb
# Run all cells up to Cell 31 (Step 9)
# This saves the trained model to backend/models/
```

#### 3. Frontend Setup

```bash
cd Frontend
npm install
```

## 🏃 Running the Application

### Step 1: Start the Backend

```bash
# Option 1: Use the startup script
python start_backend.py

# Option 2: Run directly
cd backend
python app.py
```

The backend will start at `http://localhost:5000`

### Step 2: Start the Frontend

```bash
cd Frontend
npm run dev
```

The frontend will start at `http://localhost:5173`

## 📊 Features

### Backend API Endpoints

- `GET /api/predict` - Get yield predictions
  - Query params: `state`, `district`, `year`
- `GET /api/shap` - Get SHAP explanations  
- `GET /api/districts` - List all districts
- `GET /api/years` - List available years
- `GET /api/stats` - Dataset statistics

### Frontend Features

- 📍 **Interactive Map** - Visualize predictions by district
- 🔍 **Filters** - Filter by state, district, and year
- 📊 **Summary Statistics** - Average yield, above/below average
- 🔬 **SHAP Explanations** - Feature importance per district
- 📥 **Export** - Download predictions as CSV

## 📈 Model Performance

- **Test R²**: 0.76
- **CV R²**: 0.72  
- **RMSE**: 0.62 tonnes/hectare
- **Features**: 17 engineered features
- **Best Model**: XGBoost (Tuned)

## 🧪 Testing the API

```bash
# Get all predictions
curl http://localhost:5000/api/predict

# Get predictions for Punjab, 2022
curl http://localhost:5000/api/predict?state=Punjab&year=2022

# Get SHAP explanations
curl "http://localhost:5000/api/shap?district=Ludhiana&state=Punjab&year=2022"

# Get stats
curl http://localhost:5000/api/stats
```

## 📁 Key Files

- `expanded_model_training_data.csv` - Final training dataset (377 records)
- `backend/models/xgboost_model.joblib` - Trained model
- `shap_summary_plot.png` - SHAP feature importance
- `Visualizations/` - All generated plots

## 🎓 Project Workflow

1. **Data Collection** - Consolidate yield data from CSVs
2. **Satellite Data** - Extract NDVI/EVI from Sentinel-2
3. **Feature Engineering** - Create 17 domain-informed features
4. **Model Training** - Train XGBoost with cross-validation
5. **Hyperparameter Tuning** - Optimize model parameters
6. **SHAP Analysis** - Generate explainability plots
7. **Backend API** - Deploy model as REST API
8. **Frontend Integration** - Connect to API and visualize

## 🛠️ Technologies Used

- **ML**: XGBoost, LightGBM, SHAP
- **Satellite**: Google Earth Engine, Sentinel-2
- **Backend**: Flask, Python
- **Frontend**: React, TypeScript, Leaflet, shadcn-ui
- **Data**: Pandas, Geopandas, NumPy

## 📝 License

This project is for research and educational purposes.

## 👤 Author

Built for AUCML Project - Hyper-Local Yield Prediction with Explainable AI


