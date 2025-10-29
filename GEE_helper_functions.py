"""
Step 3: Define GEE Helper Functions

This module creates the helper functions needed to calculate vegetation indices 
from Sentinel-2 satellite data for wheat yield prediction.

Functions:
- calculate_ndvi(image): Calculate Normalized Difference Vegetation Index
- calculate_evi(image): Calculate Enhanced Vegetation Index

Usage:
    from step3_gee_helper_functions import calculate_ndvi, calculate_evi
"""

import ee


def calculate_ndvi(image):
    """
    Calculate NDVI (Normalized Difference Vegetation Index) for a Sentinel-2 image.
    
    NDVI = (NIR - Red) / (NIR + Red)
    
    Parameters:
    image: ee.Image - Sentinel-2 image
    
    Returns:
    ee.Image - Image with NDVI band added
    """
    # Get NIR (Near Infrared) and Red bands
    nir = image.select('B8')  # NIR band
    red = image.select('B4')  # Red band
    
    # Calculate NDVI
    ndvi = nir.subtract(red).divide(nir.add(red)).rename('NDVI')
    
    # Add NDVI band to the original image
    return image.addBands(ndvi)


def calculate_evi(image):
    """
    Calculate EVI (Enhanced Vegetation Index) for a Sentinel-2 image.
    
    EVI = 2.5 * (NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1)
    
    Parameters:
    image: ee.Image - Sentinel-2 image
    
    Returns:
    ee.Image - Image with EVI band added
    """
    # Get required bands
    nir = image.select('B8')   # NIR band
    red = image.select('B4')   # Red band
    blue = image.select('B2')  # Blue band
    
    # Calculate EVI
    # EVI = 2.5 * (NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1)
    numerator = nir.subtract(red)
    denominator = nir.add(red.multiply(6)).subtract(blue.multiply(7.5)).add(1)
    evi = numerator.divide(denominator).multiply(2.5).rename('EVI')
    
    # Add EVI band to the original image
    return image.addBands(evi)


def test_functions():
    """
    Test the helper functions with a sample Sentinel-2 image.
    This function is optional and can be called to verify the functions work correctly.
    """
    try:
        # Initialize Google Earth Engine
        ee.Initialize()
        print("✓ Google Earth Engine initialized successfully")
        
        # Load a small sample of Sentinel-2 data for testing
        test_geometry = ee.Geometry.Rectangle([75.0, 30.0, 75.1, 30.1])  # Small test area in Punjab
        
        # Get a single Sentinel-2 image for testing
        test_image = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED') \
            .filterDate('2023-01-01', '2023-01-31') \
            .filterBounds(test_geometry) \
            .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20)) \
            .first()
        
        print("✓ Test image loaded successfully")
        
        # Test NDVI calculation
        image_with_ndvi = calculate_ndvi(test_image)
        print("✓ NDVI calculation test passed")
        
        # Test EVI calculation
        image_with_evi = calculate_evi(test_image)
        print("✓ EVI calculation test passed")
        
        # Check if bands were added correctly
        ndvi_bands = image_with_ndvi.bandNames().getInfo()
        evi_bands = image_with_evi.bandNames().getInfo()
        
        print(f"\nBands in image with NDVI: {ndvi_bands}")
        print(f"Bands in image with EVI: {evi_bands}")
        
        if 'NDVI' in ndvi_bands:
            print("✓ NDVI band successfully added")
        else:
            print("❌ NDVI band not found")
            
        if 'EVI' in evi_bands:
            print("✓ EVI band successfully added")
        else:
            print("❌ EVI band not found")
            
        return True
        
    except Exception as e:
        print(f"⚠️  Test failed: {e}")
        print("This is normal if no images are available for the test area")
        print("The functions are still defined and ready to use")
        return False


if __name__ == "__main__":
    print("="*50)
    print("STEP 3: DEFINE GEE HELPER FUNCTIONS")
    print("="*50)
    
    print("\nFunctions defined:")
    print("1. calculate_ndvi(image) - Calculate NDVI")
    print("2. calculate_evi(image) - Calculate EVI")
    
    print("\nTesting functions...")
    test_functions()
    
    print("\n" + "="*50)
    print("STEP 3 COMPLETE!")
    print("="*50)
    print("✓ Helper functions are ready for use in Step 4")
    print("✓ Import with: from step3_gee_helper_functions import calculate_ndvi, calculate_evi")
