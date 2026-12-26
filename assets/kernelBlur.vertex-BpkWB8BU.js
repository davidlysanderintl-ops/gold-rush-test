import{t}from"./shaderStore-D-XQlhUT.js";import"./kernelBlurVaryingDeclaration-si5_Hovv.js";var e=`kernelBlurVertex`;t.IncludesShadersStoreWGSL[e]||(t.IncludesShadersStoreWGSL[e]=`vertexOutputs.sampleCoord{X}=vertexOutputs.sampleCenter+uniforms.delta*KERNEL_OFFSET{X};`);var n=`kernelBlurVertexShader`,r=`attribute position: vec2f;uniform delta: vec2f;varying sampleCenter: vec2f;
#include<kernelBlurVaryingDeclaration>[0..varyingCount]
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {const madd: vec2f= vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.sampleCenter=(input.position*madd+madd);
#include<kernelBlurVertex>[0..varyingCount]
vertexOutputs.position= vec4f(input.position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;t.ShadersStoreWGSL[n]||(t.ShadersStoreWGSL[n]=r);var i={name:n,shader:r};export{i as kernelBlurVertexShaderWGSL};