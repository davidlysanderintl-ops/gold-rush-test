import{t}from"./shaderStore-D-XQlhUT.js";import"./helperFunctions-YUk29L06.js";var e=`rgbdDecodePixelShader`,n=`varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(textureSampler,textureSamplerSampler,input.vUV)),1.0);}`;t.ShadersStoreWGSL[e]||(t.ShadersStoreWGSL[e]=n);var r={name:e,shader:n};export{r as rgbdDecodePixelShaderWGSL};