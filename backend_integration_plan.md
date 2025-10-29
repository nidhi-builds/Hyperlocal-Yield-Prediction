# Backend-Frontend Integration Plan

## Overview
Connect the React frontend to a Python Flask backend to serve real model predictions and SHAP explanations.

## Frontend Analysis Summary

### Current Frontend Structure:
- **Framework**: React + TypeScript + Vite
- **UI Library**: shadcn-ui + Tailwind CSS
- **Map**: Leaflet (react-leaflet)
- **Components**:
  - `FilterPanel`: State/District/Year filters
  - `MapView`: Interactive Leaflet map with markers
  - `SummaryBanner`: Statistics display
  - `DistrictDetailPanel`: District-specific details with SHAP
  - `ExportButton`: Data export functionality

### Current Data Flow:
- Uses **mock data** from `mockYieldData.ts`
- Data structure: `YieldData` with district, state, year, predictedYield, coordinates, xaiFeatures
- Needs real predictions from trained XGBoost model

## Backend Architecture Required

### API Endpoints Needed:
1. **GET /api/predict** - Get yield predictions
   - Query params: state, district, year (optional filters)
   - Returns: List of yield predictions with metadata

2. **GET /api/shap** - Get SHAP explanations for a district
   - Query params: district, state, year
   - Returns: SHAP feature importance values

3. **GET /api/districts** - Get available districts
   - Returns: List of all districts with states

4. **GET /api/years** - Get available years
   - Returns: List of available prediction years

### Backend Structure:
```
backend/
├── app.py                 # Flask application
├── models/
│   ├── xgboost_model.py  # Model loading and prediction
│   └── shap_explainer.py # SHAP explanations
├── data/
│   └── final_complete_dataset_engineered.csv  # Training data
├── utils/
│   └── data_loader.py    # Load predictions for districts
└── requirements.txt
```

## Implementation Steps:

### Step 1: Create Backend Structure
- Create Flask API with CORS support
- Load trained model and SHAP explanations
- Implement prediction endpoint

### Step 2: Convert Model to Production Format
- Save trained XGBoost model as .joblib or .pkl
- Pre-compute SHAP values for all district-year combinations
- Store in efficient format (Parquet/CSV)

### Step 3: Create API Endpoints
- Implement REST API with Flask
- Add CORS headers for frontend access
- Add error handling and logging

### Step 4: Update Frontend to Use Real API
- Create API service layer
- Replace mock data with API calls
- Add loading states and error handling

### Step 5: Test Integration
- Test all endpoints
- Verify SHAP explanations display correctly
- Test map interactions


