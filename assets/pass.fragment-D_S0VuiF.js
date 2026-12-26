import{t}from"./shaderStore-D-XQlhUT.js";var e=`passPixelShader`,n=`varying vec2 vUV;uniform sampler2D textureSampler;
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=texture2D(textureSampler,vUV);}`;t.ShadersStore[e]||(t.ShadersStore[e]=n);var r={name:e,shader:n};export{r as passPixelShader};