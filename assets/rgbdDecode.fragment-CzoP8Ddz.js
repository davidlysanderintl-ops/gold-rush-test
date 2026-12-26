import{t}from"./shaderStore-D-XQlhUT.js";import"./helperFunctions-DuuE_Dcw.js";var e=`rgbdDecodePixelShader`,n=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}`;t.ShadersStore[e]||(t.ShadersStore[e]=n);var r={name:e,shader:n};export{r as rgbdDecodePixelShader};