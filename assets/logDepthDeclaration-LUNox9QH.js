import{t}from"./shaderStore-D-XQlhUT.js";var e=`mainUVVaryingDeclaration`;t.IncludesShadersStoreWGSL[e]||(t.IncludesShadersStoreWGSL[e]=`#ifdef MAINUV{X}
varying vMainUV{X}: vec2f;
#endif
`);var n=`logDepthDeclaration`;t.IncludesShadersStoreWGSL[n]||(t.IncludesShadersStoreWGSL[n]=`#ifdef LOGARITHMICDEPTH
uniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;
#endif
`);