/**
 * Natural Language Explanation Generator for Yield Predictions
 * Generates human-readable explanations based on SHAP values and predictions
 */

import { XAIFeature } from "@/data/mockYieldData";

export interface ExplanationInput {
  district: string;
  state: string;
  year: number;
  predictedYield: number;
  averageYield: number;
  xaiFeatures: XAIFeature[];
}

export function generateYieldExplanation(input: ExplanationInput): string {
  const { district, state, year, predictedYield, averageYield, xaiFeatures } = input;
  
  // Determine yield category based on absolute values
  let category: string;
  let severity: string;
  
  if (predictedYield >= 4.5) {
    category = "high";
    severity = "significantly";
  } else if (predictedYield >= 4.0) {
    category = "medium-high";
    severity = "moderately";
  } else if (predictedYield >= 3.0) {
    category = "medium";
    severity = "slightly below";
  } else {
    category = "low";
    severity = "significantly lower";
  }
  
  // Determine comparison with average
  const yieldDifference = predictedYield - averageYield;
  let comparison: string;
  
  if (yieldDifference > 0.5) {
    comparison = "well above";
  } else if (yieldDifference > 0.2) {
    comparison = "above";
  } else if (yieldDifference > -0.2) {
    comparison = "near";
  } else if (yieldDifference > -0.5) {
    comparison = "below";
  } else {
    comparison = "well below";
  }
  
  const intro = `Based on satellite data analysis, ${district} district in ${state} shows a ${severity} yield prediction of ${predictedYield.toFixed(2)} tonnes per hectare for ${year}, which is ${comparison} the regional average.`;

  // Sort features by absolute SHAP value to get top contributors
  const sortedFeatures = [...xaiFeatures].sort((a, b) => Math.abs(b.shapValue) - Math.abs(a.shapValue));
  const topFeatures = sortedFeatures.slice(0, 5);

  // Analyze top features and create feature-based explanation
  const featureExplanations: string[] = [];
  
  for (const feature of topFeatures) {
    const impact = feature.shapValue;
    const absImpact = Math.abs(impact);
    
    // Determine impact direction
    const impactDirection = impact > 0 ? "increased" : "decreased";
    const impactLevel = absImpact > 0.3 ? "significantly" : absImpact > 0.1 ? "moderately" : "slightly";
    
    // Get feature description
    let featureName = feature.name;
    let explanation = "";
    
    if (featureName.includes("NDVI")) {
      explanation = `NDVI (vegetation health) ${impactDirection} the yield prediction by ${Math.abs(impact).toFixed(3)} tonnes/ha. This indicates ${impact > 0 ? "healthy, productive crops" : "stress or limited vegetation growth"}.`;
    } else if (featureName.includes("EVI")) {
      explanation = `EVI (vegetation vigor) ${impactDirection} the yield prediction by ${Math.abs(impact).toFixed(3)} tonnes/ha. This reflects ${impact > 0 ? "robust plant growth" : "reduced crop vigor"}.`;
    } else if (featureName.includes("ratio")) {
      explanation = `The vegetation index ratio ${impactDirection} the yield by ${Math.abs(impact).toFixed(3)} tonnes/ha, suggesting ${impact > 0 ? "balanced crop development" : "imbalanced growth patterns"}.`;
    } else if (featureName.includes("range")) {
      explanation = `Crop variability (index range) ${impactDirection} the yield by ${Math.abs(impact).toFixed(3)} tonnes/ha, indicating ${impact > 0 ? "consistent crop health" : "inconsistent crop conditions"}.`;
    } else {
      explanation = `${featureName} ${impactDirection} the yield prediction by ${Math.abs(impact).toFixed(3)} tonnes/ha.`;
    }
    
    featureExplanations.push(explanation);
  }

  // Create a natural language summary
  const featureSummary = featureExplanations.slice(0, 3).join(" ");
  
  // Add recommendation
  let recommendation = "";
  if (yieldDifference > 0.3) {
    recommendation = `This district shows excellent yield potential, likely due to favorable conditions and strong crop health indicators.`;
  } else if (yieldDifference < -0.3) {
    recommendation = `Consider investigating local agricultural conditions, weather patterns, and crop management practices that may have affected growth.`;
  } else {
    recommendation = `The yield prediction is close to the regional average, suggesting typical agricultural conditions for this area.`;
  }

  const fullExplanation = `${intro}

Key Factors Affecting This Prediction:

${featureSummary}

Assessment: ${recommendation}`;
  
  return fullExplanation;
}

export function formatFeatureDescription(feature: XAIFeature): string {
  // Convert technical feature names to user-friendly descriptions
  const descriptions: Record<string, string> = {
    'NDVI_mean': 'Average vegetation health',
    'NDVI_max': 'Peak vegetation health',
    'EVI_mean': 'Average crop vigor',
    'EVI_max': 'Peak crop vigor',
    'NDVI_EVI_ratio': 'Vegetation health balance',
    'NDVI_range': 'Vegetation consistency',
    'EVI_range': 'Crop vigor variability',
    'Composite_VI': 'Overall vegetation index',
    'NDVI_vigor': 'Crop health strength',
    'NDVI_stability': 'Growth consistency',
    'EVI_stability': 'Vigor stability',
    'Year_normalized': 'Temporal trends',
    'Image_coverage': 'Satellite data quality',
    'State_encoded': 'Regional characteristics',
    'NDVI_EVI_interaction': 'Combined vegetation effects',
    'Range_interaction': 'Variability interactions'
  };
  
  return descriptions[feature.name] || feature.description || feature.name;
}

