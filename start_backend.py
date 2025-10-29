#!/usr/bin/env python
"""
Start the Flask backend server for the Yield Prediction API
"""

import os
import sys

# Add backend directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.app import app, load_model, load_training_data

if __name__ == '__main__':
    print("\nStarting Backend Server...")
    print("=" * 50)
    
    # Load model and data
    load_model()
    load_training_data()
    
    print("\nAPI will be available at: http://localhost:5000")
    print("API Documentation: http://localhost:5000")
    print("\nPress Ctrl+C to stop the server")
    print("=" * 50)
    
    app.run(debug=True, port=5000, host='0.0.0.0')

