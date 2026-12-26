import{t}from"./shaderStore-D-XQlhUT.js";var e=`sceneUboDeclaration`;t.IncludesShadersStoreWGSL[e]||(t.IncludesShadersStoreWGSL[e]=`struct Scene {viewProjection : mat4x4<f32>,
#ifdef MULTIVIEW
viewProjectionR : mat4x4<f32>,
#endif 
view : mat4x4<f32>,
projection : mat4x4<f32>,
vEyePosition : vec4<f32>,};
#define SCENE_UBO
var<uniform> scene : Scene;
`);var n=`meshUboDeclaration`;t.IncludesShadersStoreWGSL[n]||(t.IncludesShadersStoreWGSL[n]=`struct Mesh {world : mat4x4<f32>,
visibility : f32,};var<uniform> mesh : Mesh;
#define WORLD_UBO
`);