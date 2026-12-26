import{t}from"./shaderStore-D-XQlhUT.js";var e=`fogVertexDeclaration`;t.IncludesShadersStore[e]||(t.IncludesShadersStore[e]=`#ifdef FOG
varying vec3 vFogDistance;
#endif
`);var n=`fogVertex`;t.IncludesShadersStore[n]||(t.IncludesShadersStore[n]=`#ifdef FOG
vFogDistance=(view*worldPos).xyz;
#endif
`);var r=`vertexColorMixing`;t.IncludesShadersStore[r]||(t.IncludesShadersStore[r]=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vColor=vec4(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vColor*=colorUpdated;
#else
vColor.rgb*=colorUpdated.rgb;
#endif
#endif
#ifdef INSTANCESCOLOR
vColor*=instanceColor;
#endif
#endif
`);