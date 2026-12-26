import{t}from"./shaderStore-D-XQlhUT.js";import"./helperFunctions-DuuE_Dcw.js";var e=`rgbdEncodePixelShader`,n=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}`;t.ShadersStore[e]||(t.ShadersStore[e]=n);var r={name:e,shader:n};export{r as rgbdEncodePixelShader};