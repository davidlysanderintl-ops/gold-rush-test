import{t}from"./shaderStore-D-XQlhUT.js";import"./helperFunctions-YUk29L06.js";var e=`rgbdEncodePixelShader`,n=`varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSampler,textureSamplerSampler,input.vUV).rgb);}`;t.ShadersStoreWGSL[e]||(t.ShadersStoreWGSL[e]=n);var r={name:e,shader:n};export{r as rgbdEncodePixelShaderWGSL};