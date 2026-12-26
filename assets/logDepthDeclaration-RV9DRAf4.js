import{t}from"./shaderStore-D-XQlhUT.js";var e=`mainUVVaryingDeclaration`;t.IncludesShadersStore[e]||(t.IncludesShadersStore[e]=`#ifdef MAINUV{X}
varying vec2 vMainUV{X};
#endif
`);var n=`logDepthDeclaration`;t.IncludesShadersStore[n]||(t.IncludesShadersStore[n]=`#ifdef LOGARITHMICDEPTH
uniform float logarithmicDepthConstant;varying float vFragmentDepth;
#endif
`);