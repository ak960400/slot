    /* 새 괴물 재질 (tools/frost_mobs.py 로 만든 모델). 꼭짓점 색의 네 번째 값: 1 천·뼈·돌, .66 긁힌 쇠, .3 얼음 */
    var mobMat = (m, rim, key) => (m.onBeforeCompile = n => {
        n.uniforms.tN = {value: Ol}; n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvB=position;");
        n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vB;uniform sampler2D tN;float mIce,mMet,mG;").replace("#include <color_fragment>", `#include <color_fragment>
	  {float ty=1.;
	#ifdef USE_COLOR_ALPHA
	  ty=vColor.a;
	#endif
	  mIce=step(ty,.45);mMet=step(.45,ty)*step(ty,.85);
	  float a=texture2D(tN,vB.xy*1.3).r,b=texture2D(tN,vB.zy*1.3+.3).r,c=texture2D(tN,vB.xy*4.1+vB.z*2.3).r;mG=smoothstep(.36,.64,(a+b)*.3+c*.4);
	  float sc=smoothstep(.62,.72,texture2D(tN,vec2(vB.x*9.+vB.z*5.,vB.y*1.7)).r);
	  vec3 q=diffuseColor.rgb;
	  vec3 cl=q*(.6+.75*mG),me=mix(q*(.42+.75*mG),vec3(.16,.085,.045)*(.6+mG),smoothstep(.55,.2,mG)*.45*smoothstep(-.01,.03,q.r-q.b))+sc*.07,ic=q*(.75+.4*mG);
	  diffuseColor.rgb=mix(mix(cl,me,mMet),ic,mIce);}`).replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(mix(.92,.42+.3*(1.-mG),mMet),.16,mIce);").replace("#include <metalnessmap_fragment>", "float metalnessFactor=mMet*.35;").replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
	  {vec2 e=vec2(.02,0.),u=vB.xy*2.6+vB.z*1.9,w=vB.xy*7.+vB.z*5.;float h=texture2D(tN,u).r+.4*texture2D(tN,w).r;vec2 g=vec2(texture2D(tN,u+e).r+.4*texture2D(tN,w+e).r,texture2D(tN,u+e.yx).r+.4*texture2D(tN,w+e.yx).r)-h;normal=normalize(normal-vec3(g,0.)*mix(2.6,.8,mIce));}`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
	  {float up=inverseTransformDirection(normal,viewMatrix).y;float s=smoothstep(.6,.95,up+(mG-.5)*.7)*(1.-mIce)*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.6,.7),s*FROST);
	  float d=saturate(dot(normalize(vViewPosition),normal)),f=pow(1.-d,2.6);totalEmissiveRadiance+=vec3(${rim})*f*(.35+.65*saturate(.5-normal.x*.7+normal.y*.3))*(1.-mIce)*.6;
	  totalEmissiveRadiance+=mIce*diffuseColor.rgb*(.16+.75*pow(1.-d,1.7));}`.replace("FROST", /^c/.test(key) ? "1." : "0."))
    }, m.customProgramCacheKey = () => "mob" + key, m);
    /* v1 v2 v3 메쉬는 하나만 남긴다: 같은 몹도 모습이 조금씩 다르게 */
    var mobPick = (o, i) => { let V = []; o.traverse(m => { m.isMesh && /^v\d(_\d+)?$/.test(m.name) && V.push(m) }); V.forEach((m, j) => { j !== i % V.length && m.removeFromParent() }) };
