import{t}from"./shaderStore-D-XQlhUT.js";var e=`fogVertexDeclaration`;t.IncludesShadersStoreWGSL[e]||(t.IncludesShadersStoreWGSL[e]=`#ifdef FOG
varying vFogDistance: vec3f;
#endif
`);var n=`fogVertex`;t.IncludesShadersStoreWGSL[n]||(t.IncludesShadersStoreWGSL[n]=`#ifdef FOG
#ifdef SCENE_UBO
vertexOutputs.vFogDistance=(scene.view*worldPos).xyz;
#else
vertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;
#endif
#endif
`);var r=`vertexColorMixing`;t.IncludesShadersStoreWGSL[r]||(t.IncludesShadersStoreWGSL[r]=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vertexOutputs.vColor=vec4f(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vertexOutputs.vColor*=vertexInputs.color;
#else
vertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*vertexInputs.color.rgb,vertexOutputs.vColor.a);
#endif
#endif
#ifdef INSTANCESCOLOR
vertexOutputs.vColor*=vertexInputs.instanceColor;
#endif
#endif
`);