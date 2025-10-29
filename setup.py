"""
Step 0: Setup and Imports
Complete setup for Hyper-Local Yield Prediction with Explainable AI
"""

# First, install required packages if not already installed
import subprocess
import sys

def install_package(package):
    """Install a package using pip"""
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        print(f"✓ Successfully installed {package}")
    except subprocess.CalledProcessError:
        print(f"✗ Failed to install {package}")

# List of required packages
required_packages = [
    "pandas",
    "geopandas", 
    "earthengine-api",
    "geemap",
    "scikit-learn",
    "xgboost",
    "shap",
    "matplotlib"
]

print("Installing required packages...")
for package in required_packages:
    try:
        __import__(package.replace("-", "_"))
        print(f"✓ {package} already installed")
    except ImportError:
        install_package(package)

print("\n" + "="*50)
print("IMPORTING LIBRARIES")
print("="*50)

# Core data manipulation
import pandas as pd
import numpy as np

# Geospatial data handling
import geopandas as gpd
import glob
import os

# Google Earth Engine
import ee
import geemap

# Machine Learning
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error
import xgboost as xgb

# Explainable AI
import shap

# Visualization
import matplotlib.pyplot as plt

print("✓ All libraries imported successfully!")

print("\n" + "="*50)
print("GOOGLE EARTH ENGINE AUTHENTICATION")
print("="*50)

# Google Earth Engine Authentication and Initialization
try:
    # Authenticate with Google Earth Engine
    print("Authenticating with Google Earth Engine...")
    ee.Authenticate()
    print("✓ Authentication successful!")
except Exception as e:
    print(f"Authentication error: {e}")
    print("Please follow the authentication process in your browser.")

try:
    # Initialize Google Earth Engine
    ee.Initialize(project='gen-lang-client-0099369581')
    print("✓ Google Earth Engine initialized successfully!")
except Exception as e:
    print(f"Initialization error: {e}")
    print("Please ensure you have authenticated properly.")

print("\n" + "="*50)
print("SETUP COMPLETE!")
print("="*50)
print("Ready to proceed with Step 1: Consolidate Ground Truth Data")
