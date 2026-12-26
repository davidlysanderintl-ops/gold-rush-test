import{t}from"./shaderStore-D-XQlhUT.js";var e=`pointCloudVertex`;t.IncludesShadersStore[e]||(t.IncludesShadersStore[e]=`#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
`);