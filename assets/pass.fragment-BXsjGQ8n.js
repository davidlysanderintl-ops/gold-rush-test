import{t}from"./shaderStore-D-XQlhUT.js";var e=`passPixelShader`,n=`varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}`;t.ShadersStoreWGSL[e]||(t.ShadersStoreWGSL[e]=n);var r={name:e,shader:n};export{r as passPixelShaderWGSL};