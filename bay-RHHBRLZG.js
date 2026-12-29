import{a as E_}from"./ride-chunk-HFA7E64G.js";function Vm(){let s=new Map,e=(o,l)=>Math.floor(o/100)*1e3+Math.floor(l/100);function t(o,l,c,h,f,u,d){let p=(h+f)/2+8,g={token:o,x:l,z:c,c:Math.cos(u),s:Math.sin(u),w:h/2+6,d:f/2+6,top:d};for(let m=Math.floor((l-p)/100);m<=Math.floor((l+p)/100);m++)for(let x=Math.floor((c-p)/100);x<=Math.floor((c+p)/100);x++){let M=m*1e3+x;s.has(M)||s.set(M,[]),s.get(M).push(g),o.add(M)}}function n(o){let l=new Set;for(let[c,h,f,u,d,p]of o)t(l,c,h,f,u,d/100,p+(p>18?7:1));return l}function i(o){for(let l of o){let c=s.get(l).filter(h=>h.token!==o);c.length?s.set(l,c):s.delete(l)}}function r(o,l,c){let h=new Set;for(let[f,u,d,p,g,m,x,M]of o)u+g/2>10&&t(h,f,d,p,m,-M,u+g/2);for(let f of l)for(let u of f)t(h,u.x,u.z,27,27,0,u.y+5);for(let f=0;f<c.length;f+=3){let u=c[f];t(h,u.x,u.z,14,14,0,u.y+6)}}function a(o,l){let c=2;if(Math.abs(o)<55&&Math.abs(l)<55&&(c=Math.max(24,333-Math.max(0,Math.hypot(o,l)-10)*5.5)),o>1160&&o<2130){let f=.931*(o-902)+.365*(l-2177),u=.931*(l-2177)-.365*(o-902);f>=345&&f<=1240&&Math.abs(u)<31&&(c=Math.max(c,68),Math.abs(f-545)<15||Math.abs(f-1115)<15?c=131:Math.abs(u)>10&&(c=Math.max(c,Math.min(130,74+56*((f-830)/285)**2))))}let h=s.get(e(o,l));if(h)for(let f of h){if(f.top<=c)continue;let u=o-f.x,d=l-f.z;Math.abs(u*f.c+d*f.s)<f.w&&Math.abs(d*f.c-u*f.s)<f.d&&(c=f.top)}return c}return{add:n,remove:i,ground:a,landmarks:r}}var md=[[-100,1650,1],[60,1730,7],[275,1830,16],[430,1890,25],[560,1940,33],[740,2028,42],[850,2100,47],[970,2180,54],[1118,2263,59],[1174,2284,61],[1233,2307,61],[2047,2626,61],[2075,2637,61],[2110,2638,60],[2200,2643,58],[2316,2624,54],[2500,2545,45],[2670,2501,36],[2890,2570,25],[3070,2690,14],[3310,2850,1]],Hm=[];for(let s=1;s<md.length;s++){let[e,t,n]=md[s-1],[i,r,a]=md[s],o=Math.ceil(Math.hypot(i-e,r-t)/6);for(let l=0;l<=o;l++)Hm.push([e+(i-e)*l/o,t+(r-t)*l/o,n+(a-n)*l/o])}function Wm(s,e,t,n,i,r){let a=(t+n)/2+28;if(s<-100-a||s>3310+a||e<1650-a||e>2850+a)return!1;let o=Math.cos(i/100),l=Math.sin(i/100);for(let[c,h,f]of Hm){if(Math.abs(s-c)>a||Math.abs(e-h)>a||r+8<f)continue;let u=c>1220&&c<2070?17:16;if(Math.abs((c-s)*o+(h-e)*l)<t/2+u&&Math.abs((h-e)*o-(c-s)*l)<n/2+u)return!0}return!1}async function Xm(s,e){let[t,n]=s,i=await fetch("./maps/"+t,{signal:e});if(!i.ok)throw Error("map "+i.status);let r=await i.blob();if(r.size!==n)throw Error("incomplete map");let a=await new Response(r.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e.throwIfAborted(),a}async function qm(s){for(let e=0;e<3;e++){let t=new AbortController,n=setTimeout(()=>t.abort(),15e3);try{return await Xm(s,t.signal)}catch(i){if(e===2)throw i;await new Promise(r=>setTimeout(r,450*(e+1)))}finally{clearTimeout(n)}}}function Ym(s,e,t,n=Xm){let i=new Map,r=new Map,a={loaded:0,removed:0,aborted:0,bytes:0,peak:0},o=[],l=new Set,c=null,h=!1,f=0,u=!1;function d(y,C,T,_,w){let O=Math.hypot(T,_)||1;if(T/=O,_/=O,c&&c.train===w&&Math.abs(y-c.x)+Math.abs(C-c.z)<85&&T*c.dx+_*c.dz>.95)return;u=!1,c={x:y,z:C,dx:T,dz:_,train:w};let I=w?3800:5250,G=w?260:720;o=[];for(let Y=Math.floor(y/1700)-5;Y<=Math.floor(y/1700)+5;Y++)for(let H=Math.floor(C/1700)-5;H<=Math.floor(C/1700)+5;H++){let $=Y+"_"+H;if(!s[$])continue;let ie=(Y+.5)*1700-y,ue=(H+.5)*1700-C,te=Math.hypot(ie,ue),pe=(ie*T+ue*_)/(te||1);te<I+780+G*Math.max(0,pe)&&o.push({id:$,priority:te*(1-.46*pe)})}o.sort((Y,H)=>Y.priority-H.priority),l=new Set(o.map(Y=>Y.id));for(let[Y,H]of i){if(l.has(Y))continue;let[$,ie]=Y.split("_").map(Number);if(!(H.done&&Math.hypot(($+.5)*1700-y,(ie+.5)*1700-C)<I+1450)){i.delete(Y),H.pending&&(H.controller.abort(),a.aborted++);for(let ue of H.live)t(ue);a.removed++}}for(let Y of r.keys())l.has(Y)||r.delete(Y)}function p(y){let C=new AbortController,T={controller:C,pending:!0,live:[],done:!1};i.set(y,T),f++;let _=setTimeout(()=>C.abort(),12e3);n(s[y],C.signal).then(w=>{if(T===i.get(y)){if(!Array.isArray(w)||!w.length)throw Error("empty tile");T.rows=w.sort((O,I)=>g(I)-g(O)),r.delete(y),a.loaded++,a.bytes+=s[y][1]}}).catch(()=>{if(T!==i.get(y))return;i.delete(y);let w=(r.get(y)?.n||0)+1;r.set(y,{n:w,next:performance.now()+Math.min(3e4,700*2**Math.min(w-1,6))})}).finally(()=>{clearTimeout(_),f--,T.pending=!1})}function g(y){return((y.i+.5)*850-c.x)**2+((y.j+.5)*850-c.z)**2}function m(){if(u)return!1;let y=performance.now();h=!1;for(let{id:C}of o){let T=i.get(C);T?T.rows?.length&&performance.now()-y<2.3&&(T.live.push(e(T.rows.pop())),T.rows.length||(T.done=!0,T.rows=null),h=!0):f<4&&!(r.get(C)?.next>y)&&p(C)}return!f&&!r.size&&(u=o.every(C=>i.get(C.id)?.done)),a.peak=Math.max(a.peak,i.size),h}function x(){for(let y of r.values())y.next=0}function M(){let y=o.reduce((C,T)=>C+(i.get(T.id)?.done?1:0),0);return{...a,active:i.size,failed:r.size,pending:f,ready:y,total:o.length}}function b(y,C){let T=Math.floor(y/1700)+"_"+Math.floor(C/1700);return!s[T]||!!i.get(T)?.done}return{update:d,pump:m,retry:x,state:M,nearby:b,get ready(){return u},get failed(){return r.size>0}}}var gd={tiles:{"-2_-2":["-2_-2-8d72db6d3775.bin",9591],"-1_-2":["-1_-2-b45db5c615da.bin",46819],"-2_-1":["-2_-1-46f1c804057a.bin",14071],"-1_-1":["-1_-1-a7b67a841b15.bin",80262],"-2_0":["-2_0-c5aafe6d789e.bin",14318],"-1_0":["-1_0-50af085988b8.bin",86983],"-2_1":["-2_1-dea1e081f358.bin",12534],"-1_1":["-1_1-f76a9f0bb315.bin",71148],"-2_2":["-2_2-d4bd2b1bf202.bin",13258],"-1_2":["-1_2-4dd238704ce8.bin",69066],"-2_3":["-2_3-fb1fb906b7c9.bin",11439],"-1_3":["-1_3-7ca1d68f19f8.bin",77200],"-2_4":["-2_4-6ebc4d992113.bin",14004],"-1_4":["-1_4-1f96e0281262.bin",60219],"-2_5":["-2_5-191cb212eb1f.bin",11430],"-1_5":["-1_5-14242d4105be.bin",68418],"-2_6":["-2_6-75813939d61c.bin",12961],"-1_6":["-1_6-af95f291ca84.bin",66259],"-2_7":["-2_7-a8d260a67acd.bin",7040],"-1_7":["-1_7-6b36d2594799.bin",45911],"-2_8":["-2_8-db855b9acf96.bin",10274],"-1_8":["-1_8-899c1b0f2cc9.bin",59008],"-1_9":["-1_9-dd012448cfd3.bin",13271],"-2_9":["-2_9-fb6020aca171.bin",3604],"0_-2":["0_-2-16d2ffa3530f.bin",33539],"0_-1":["0_-1-b52337f0b8f9.bin",84593],"0_2":["0_2-ac3bd94bd365.bin",29429],"0_3":["0_3-b6b77841bef1.bin",41845],"0_4":["0_4-843264a5699d.bin",39381],"0_5":["0_5-b1453483d06f.bin",28544],"0_6":["0_6-d75fd4793103.bin",23832],"0_7":["0_7-cf42448d5676.bin",31437],"0_8":["0_8-8634b8f12652.bin",37147],"0_9":["0_9-7e6de82db104.bin",16385],"1_-2":["1_-2-e1713099743c.bin",58242],"1_-1":["1_-1-988cf48ab87c.bin",74044],"1_2":["1_2-8254eb975a8a.bin",39405],"1_3":["1_3-1d927891634b.bin",605],"1_4":["1_4-a68d7b65245e.bin",12035],"1_5":["1_5-b64173b7b89f.bin",19133],"1_6":["1_6-f8b8bab775d7.bin",8786],"1_7":["1_7-07aa2eb3a884.bin",11849],"1_8":["1_8-76cd157616f2.bin",30938],"1_9":["1_9-5b55beb80373.bin",13331],"1_0":["1_0-9362890fac53.bin",16485],"1_1":["1_1-c8db828e0172.bin",17087],"2_-2":["2_-2-98548cbd0927.bin",49854],"2_-1":["2_-1-71e6a4206670.bin",56154],"2_0":["2_0-09074e5919e0.bin",36725],"2_1":["2_1-77a8d433fff8.bin",42176],"2_2":["2_2-032b68a69ed2.bin",13709],"2_3":["2_3-63486caa0a9c.bin",11216],"2_5":["2_5-5daaed90d85d.bin",3496],"2_6":["2_6-d103c6f4d131.bin",7088],"2_7":["2_7-99e2e6a5f58a.bin",16438],"2_8":["2_8-dd4cf80a56c9.bin",7408],"2_9":["2_9-3d182f43b64c.bin",13700],"2_4":["2_4-405016467ab7.bin",4332],"3_-2":["3_-2-a239ae64c092.bin",41377],"3_-1":["3_-1-f8efe33e15a6.bin",46289],"3_0":["3_0-b1513e8e99e5.bin",48603],"3_1":["3_1-64e570ced659.bin",7782],"3_3":["3_3-c97109f690e5.bin",21987],"3_4":["3_4-c11ca575cfbb.bin",14395],"4_-2":["4_-2-b0d1b929bda4.bin",55853],"4_-1":["4_-1-3b83db7ac0bf.bin",46649],"4_0":["4_0-768457efc8ee.bin",37437],"4_1":["4_1-2af27bbc291d.bin",21338],"4_7":["4_7-cfac4ccdd031.bin",1247],"4_2":["4_2-ba6ce24a33d3.bin",26795],"5_-2":["5_-2-1204664b78e0.bin",40013],"5_-1":["5_-1-e1995f660135.bin",50031],"5_0":["5_0-3dc0bb6c5b10.bin",38676],"5_1":["5_1-4c9b2dadc17f.bin",11872],"6_-2":["6_-2-f6aad49f53f2.bin",51749],"6_-1":["6_-1-93f1aa0ee982.bin",62473],"6_0":["6_0-e069dc2457fa.bin",57677],"6_1":["6_1-ec729155f19d.bin",18020],"3_2":["3_2-1c55d0233bb8.bin",315],"3_7":["3_7-7aaf68d0493d.bin",2871],"3_8":["3_8-68951ec1b6c1.bin",2442],"3_9":["3_9-a952967b390d.bin",102],"4_3":["4_3-552d70757d46.bin",2697],"4_4":["4_4-7b36b50120eb.bin",8609],"3_5":["3_5-f63a6d9838b7.bin",99],"5_2":["5_2-168eeef24d88.bin",328]},core:["bay-9a0d9d8aa8b8.bin",336044]};var nh={};E_(nh,{ACESFilmicToneMapping:()=>Rf,AddEquation:()=>lr,AddOperation:()=>Fp,AdditiveAnimationBlendMode:()=>kf,AdditiveBlending:()=>Mf,AgXToneMapping:()=>Pf,AlphaFormat:()=>Bf,AlwaysCompare:()=>Hf,AlwaysDepth:()=>Ir,AlwaysStencilFunc:()=>Hp,AmbientLight:()=>Ql,AnimationAction:()=>hc,AnimationClip:()=>rr,AnimationLoader:()=>Lu,AnimationMixer:()=>Xu,AnimationObjectGroup:()=>Wu,AnimationUtils:()=>Pu,ArcCurve:()=>wl,ArrayCamera:()=>ac,ArrowHelper:()=>pf,AttachedBindMode:()=>fu,Audio:()=>lc,AudioAnalyser:()=>Hu,AudioContext:()=>vo,AudioListener:()=>Gu,AudioLoader:()=>zu,AxesHelper:()=>mf,BackSide:()=>On,BasicDepthPacking:()=>Gp,BasicShadowMap:()=>gg,BatchedMesh:()=>_l,BezierInterpolant:()=>Jl,Bone:()=>Ja,BooleanKeyframeTrack:()=>vs,Box2:()=>uc,Box3:()=>Ln,Box3Helper:()=>ff,BoxGeometry:()=>ui,BoxHelper:()=>uf,BufferAttribute:()=>kt,BufferGeometry:()=>vt,BufferGeometryLoader:()=>rc,ByteType:()=>Nf,Cache:()=>$i,Camera:()=>$r,CameraHelper:()=>hf,CanvasTexture:()=>Ei,CapsuleGeometry:()=>Sl,CatmullRomCurve3:()=>Bs,CineonToneMapping:()=>Cf,CircleGeometry:()=>Vr,ClampToEdgeWrapping:()=>ei,Clock:()=>Ku,Color:()=>$e,ColorKeyframeTrack:()=>po,ColorManagement:()=>Ht,Compatibility:()=>ix,CompressedArrayTexture:()=>Eu,CompressedCubeTexture:()=>Cu,CompressedTexture:()=>Gr,CompressedTextureLoader:()=>Du,ConeGeometry:()=>eo,ConstantAlphaFactor:()=>Dp,ConstantColorFactor:()=>Pp,Controls:()=>xf,CubeCamera:()=>Qr,CubeDepthTexture:()=>ja,CubeReflectionMapping:()=>Oi,CubeRefractionMapping:()=>Ms,CubeTexture:()=>tr,CubeTextureLoader:()=>Nu,CubicBezierCurve:()=>to,CubicBezierCurve3:()=>Al,CubicInterpolant:()=>Yl,CullFaceBack:()=>yf,CullFaceFront:()=>mp,CullFaceFrontBack:()=>mg,CullFaceNone:()=>pp,Curve:()=>fi,CurvePath:()=>Cl,CustomBlending:()=>xp,CustomToneMapping:()=>If,CylinderGeometry:()=>xs,Cylindrical:()=>Qu,Data3DTexture:()=>Ur,DataArrayTexture:()=>Nr,DataTexture:()=>Un,DataTextureLoader:()=>Uu,DataUtils:()=>_f,DecrementStencilOp:()=>Ug,DecrementWrapStencilOp:()=>Og,DefaultLoadingManager:()=>nm,DepthFormat:()=>Ki,DepthStencilFormat:()=>is,DepthTexture:()=>gs,DetachedBindMode:()=>Op,DirectionalLight:()=>jr,DirectionalLightHelper:()=>cf,DiscreteInterpolant:()=>Zl,DodecahedronGeometry:()=>bl,DoubleSide:()=>Jn,DstAlphaFactor:()=>Ap,DstColorFactor:()=>Cp,DynamicCopyUsage:()=>Kg,DynamicDrawUsage:()=>Io,DynamicReadUsage:()=>Zg,EdgesGeometry:()=>Tl,EllipseCurve:()=>Hr,EqualCompare:()=>qp,EqualDepth:()=>ol,EqualStencilFunc:()=>Gg,EquirectangularReflectionMapping:()=>na,EquirectangularRefractionMapping:()=>ia,Euler:()=>Ni,EventDispatcher:()=>hi,ExternalTexture:()=>Qa,ExtrudeGeometry:()=>Xr,FileLoader:()=>Fi,Float16BufferAttribute:()=>Su,Float32BufferAttribute:()=>Ye,FloatType:()=>Gn,Fog:()=>dl,FogExp2:()=>Br,FramebufferTexture:()=>Au,FrontSide:()=>ts,Frustum:()=>ms,FrustumArray:()=>$a,GLBufferAttribute:()=>Ju,GLSL1:()=>Qg,GLSL3:()=>Wf,GreaterCompare:()=>Yp,GreaterDepth:()=>cl,GreaterEqualCompare:()=>Vf,GreaterEqualDepth:()=>ll,GreaterEqualStencilFunc:()=>Xg,GreaterStencilFunc:()=>Hg,GridHelper:()=>of,Group:()=>kn,HTMLTexture:()=>Ru,HalfFloatType:()=>zi,HemisphereLight:()=>Zr,HemisphereLightHelper:()=>af,IcosahedronGeometry:()=>ir,ImageBitmapLoader:()=>Bu,ImageLoader:()=>ar,ImageUtils:()=>fl,IncrementStencilOp:()=>Ng,IncrementWrapStencilOp:()=>Fg,InstancedBufferAttribute:()=>Ui,InstancedBufferGeometry:()=>ic,InstancedInterleavedBuffer:()=>sc,InstancedMesh:()=>yn,Int16BufferAttribute:()=>yu,Int32BufferAttribute:()=>Mu,Int8BufferAttribute:()=>xu,IntType:()=>pc,InterleavedBuffer:()=>kr,InterleavedBufferAttribute:()=>er,Interpolant:()=>zs,InterpolateBezier:()=>du,InterpolateDiscrete:()=>za,InterpolateLinear:()=>ul,InterpolateSmooth:()=>tl,InterpolationSamplingMode:()=>nx,InterpolationSamplingType:()=>tx,InvertStencilOp:()=>Bg,KeepStencilOp:()=>nl,KeyframeTrack:()=>ni,LOD:()=>ml,LatheGeometry:()=>Ll,Layers:()=>Fr,LessCompare:()=>Xp,LessDepth:()=>Pr,LessEqualCompare:()=>Gf,LessEqualDepth:()=>Lr,LessEqualStencilFunc:()=>Vg,LessStencilFunc:()=>kg,Light:()=>es,LightProbe:()=>tc,LightShadow:()=>Jr,Line:()=>ji,Line3:()=>tf,LineBasicMaterial:()=>Fn,LineCurve:()=>no,LineCurve3:()=>El,LineDashedMaterial:()=>ql,LineLoop:()=>vl,LineSegments:()=>Ai,LinearFilter:()=>rn,LinearInterpolant:()=>fo,LinearMipMapLinearFilter:()=>Mg,LinearMipMapNearestFilter:()=>yg,LinearMipmapLinearFilter:()=>Bi,LinearMipmapNearestFilter:()=>Df,LinearSRGBColorSpace:()=>Ga,LinearToneMapping:()=>Af,LinearTransfer:()=>Va,Loader:()=>Vn,LoaderUtils:()=>_o,LoadingManager:()=>go,LoopOnce:()=>Bp,LoopPingPong:()=>kp,LoopRepeat:()=>zp,MOUSE:()=>dg,Material:()=>In,MaterialBlending:()=>xg,MaterialLoader:()=>nc,MathUtils:()=>ur,Matrix2:()=>ef,Matrix3:()=>Et,Matrix4:()=>ut,MaxEquation:()=>Mp,Mesh:()=>Kt,MeshBasicMaterial:()=>Zn,MeshDepthMaterial:()=>ho,MeshDistanceMaterial:()=>uo,MeshLambertMaterial:()=>Mn,MeshMatcapMaterial:()=>Xl,MeshNormalMaterial:()=>Wl,MeshPhongMaterial:()=>Vl,MeshPhysicalMaterial:()=>Gl,MeshStandardMaterial:()=>co,MeshToonMaterial:()=>Hl,MinEquation:()=>yp,MirroredRepeatWrapping:()=>Ba,MixOperation:()=>Up,MultiplyBlending:()=>bf,MultiplyOperation:()=>Mo,NearestFilter:()=>an,NearestMipMapLinearFilter:()=>vg,NearestMipMapNearestFilter:()=>_g,NearestMipmapLinearFilter:()=>dc,NearestMipmapNearestFilter:()=>So,NeutralToneMapping:()=>Lf,NeverCompare:()=>Wp,NeverDepth:()=>al,NeverStencilFunc:()=>zg,NoBlending:()=>or,NoColorSpace:()=>bs,NoNormalPacking:()=>Rg,NoToneMapping:()=>ns,NormalAnimationBlendMode:()=>Jc,NormalBlending:()=>ta,NormalGAPacking:()=>Pg,NormalRGPacking:()=>Ig,NotEqualCompare:()=>Zp,NotEqualDepth:()=>hl,NotEqualStencilFunc:()=>Wg,NumberKeyframeTrack:()=>qr,Object3D:()=>Jt,ObjectLoader:()=>Ou,ObjectSpaceNormalMap:()=>Vp,OctahedronGeometry:()=>oo,OneFactor:()=>bp,OneMinusConstantAlphaFactor:()=>Np,OneMinusConstantColorFactor:()=>Lp,OneMinusDstAlphaFactor:()=>Ep,OneMinusDstColorFactor:()=>Rp,OneMinusSrcAlphaFactor:()=>wf,OneMinusSrcColorFactor:()=>wp,OrthographicCamera:()=>Kr,PCFShadowMap:()=>yo,PCFSoftShadowMap:()=>gp,PMREMGenerator:()=>eh,Path:()=>nr,PerspectiveCamera:()=>An,Plane:()=>Li,PlaneGeometry:()=>Qi,PlaneHelper:()=>df,PointLight:()=>jl,PointLightHelper:()=>rf,Points:()=>yl,PointsMaterial:()=>Ka,PolarGridHelper:()=>lf,PolyhedronGeometry:()=>Os,PositionalAudio:()=>Vu,PropertyBinding:()=>en,PropertyMixer:()=>cc,QuadraticBezierCurve:()=>io,QuadraticBezierCurve3:()=>so,Quaternion:()=>En,QuaternionKeyframeTrack:()=>Yr,QuaternionLinearInterpolant:()=>$l,R11_EAC_Format:()=>Ac,RED_GREEN_RGTC2_Format:()=>Ro,RED_RGTC1_Format:()=>qc,REVISION:()=>dp,RG11_EAC_Format:()=>Co,RGBADepthPacking:()=>Ag,RGBAFormat:()=>ti,RGBAIntegerFormat:()=>_c,RGBA_ASTC_10x10_Format:()=>kc,RGBA_ASTC_10x5_Format:()=>Oc,RGBA_ASTC_10x6_Format:()=>Bc,RGBA_ASTC_10x8_Format:()=>zc,RGBA_ASTC_12x10_Format:()=>Gc,RGBA_ASTC_12x12_Format:()=>Vc,RGBA_ASTC_4x4_Format:()=>Rc,RGBA_ASTC_5x4_Format:()=>Ic,RGBA_ASTC_5x5_Format:()=>Pc,RGBA_ASTC_6x5_Format:()=>Lc,RGBA_ASTC_6x6_Format:()=>Dc,RGBA_ASTC_8x5_Format:()=>Nc,RGBA_ASTC_8x6_Format:()=>Uc,RGBA_ASTC_8x8_Format:()=>Fc,RGBA_BPTC_Format:()=>Hc,RGBA_ETC2_EAC_Format:()=>wc,RGBA_PVRTC_2BPPV1_Format:()=>Sc,RGBA_PVRTC_4BPPV1_Format:()=>Mc,RGBA_S3TC_DXT1_Format:()=>wo,RGBA_S3TC_DXT3_Format:()=>Ao,RGBA_S3TC_DXT5_Format:()=>Eo,RGBDepthPacking:()=>Eg,RGBFormat:()=>zf,RGBIntegerFormat:()=>Sg,RGB_BPTC_SIGNED_Format:()=>Wc,RGB_BPTC_UNSIGNED_Format:()=>Xc,RGB_ETC1_Format:()=>bc,RGB_ETC2_Format:()=>Tc,RGB_PVRTC_2BPPV1_Format:()=>yc,RGB_PVRTC_4BPPV1_Format:()=>vc,RGB_S3TC_DXT1_Format:()=>To,RGDepthPacking:()=>Cg,RGFormat:()=>ks,RGIntegerFormat:()=>xc,RawShaderMaterial:()=>lo,Ray:()=>Fs,Raycaster:()=>$u,RectAreaLight:()=>ec,RedFormat:()=>hr,RedIntegerFormat:()=>bo,ReinhardToneMapping:()=>Ef,RenderObjectRefreshType:()=>sx,RenderTarget:()=>Xa,RenderTarget3D:()=>qu,RepeatWrapping:()=>ps,ReplaceStencilOp:()=>Dg,ReverseSubtractEquation:()=>vp,RingGeometry:()=>Dl,SIGNED_R11_EAC_Format:()=>Ec,SIGNED_RED_GREEN_RGTC2_Format:()=>Zc,SIGNED_RED_RGTC1_Format:()=>Yc,SIGNED_RG11_EAC_Format:()=>Cc,SRGBColorSpace:()=>hn,SRGBTransfer:()=>$t,Scene:()=>zr,ShaderChunk:()=>Dt,ShaderLib:()=>ss,ShaderMaterial:()=>di,ShadowMaterial:()=>kl,Shape:()=>_s,ShapeGeometry:()=>Nl,ShapePath:()=>gf,ShapeUtils:()=>Di,ShortType:()=>Uf,Skeleton:()=>xl,SkeletonHelper:()=>sf,SkinnedMesh:()=>gl,Source:()=>pu,Sphere:()=>Rn,SphereGeometry:()=>sr,Spherical:()=>ju,SphericalHarmonics3:()=>xo,SplineCurve:()=>ro,SpotLight:()=>Kl,SpotLightHelper:()=>nf,Sprite:()=>pl,SpriteMaterial:()=>Za,SrcAlphaFactor:()=>Tf,SrcAlphaSaturateFactor:()=>Ip,SrcColorFactor:()=>Tp,StaticCopyUsage:()=>$g,StaticDrawUsage:()=>$c,StaticReadUsage:()=>Yg,StereoCamera:()=>ku,StreamCopyUsage:()=>jg,StreamDrawUsage:()=>qg,StreamReadUsage:()=>Jg,StringKeyframeTrack:()=>ys,SubtractEquation:()=>_p,SubtractiveBlending:()=>Sf,TOUCH:()=>pg,TangentSpaceNormalMap:()=>Ss,TetrahedronGeometry:()=>Ul,Texture:()=>vn,TextureLoader:()=>Fu,TextureSource:()=>wi,TextureUtils:()=>vf,Timer:()=>oc,TimestampQuery:()=>ex,TorusGeometry:()=>Fl,TorusKnotGeometry:()=>Ol,Triangle:()=>Qs,TriangleFanDrawMode:()=>wg,TriangleStripDrawMode:()=>Tg,TrianglesDrawMode:()=>bg,TubeGeometry:()=>Bl,UVMapping:()=>fc,Uint16BufferAttribute:()=>qa,Uint32BufferAttribute:()=>Ya,Uint8BufferAttribute:()=>_u,Uint8ClampedBufferAttribute:()=>vu,Uniform:()=>Yu,UniformsGroup:()=>Zu,UniformsLib:()=>Ke,UniformsUtils:()=>tm,UnsignedByteType:()=>ii,UnsignedInt101111Type:()=>Of,UnsignedInt248Type:()=>cr,UnsignedInt5999Type:()=>Ff,UnsignedIntType:()=>Ci,UnsignedShort4444Type:()=>mc,UnsignedShort5551Type:()=>gc,UnsignedShortType:()=>sa,VSMShadowMap:()=>ea,Vector2:()=>_e,Vector3:()=>U,Vector4:()=>Yt,VectorKeyframeTrack:()=>mo,VideoFrameTexture:()=>wu,VideoTexture:()=>Ml,WebGL3DRenderTarget:()=>gu,WebGLArrayRenderTarget:()=>mu,WebGLCoordinateSystem:()=>ci,WebGLCubeRenderTarget:()=>Lo,WebGLRenderTarget:()=>Yn,WebGLRenderer:()=>th,WebGLUtils:()=>Qx,WebGPUCoordinateSystem:()=>Ks,WebXRController:()=>Or,WireframeGeometry:()=>zl,WrapAroundEnding:()=>ka,ZeroCurvatureEnding:()=>Js,ZeroFactor:()=>Sp,ZeroSlopeEnding:()=>$s,ZeroStencilOp:()=>Lg,createCanvasElement:()=>Jp,error:()=>ct,getConsoleFunction:()=>lx,log:()=>Wa,setConsoleFunction:()=>ox,warn:()=>qe,warnOnce:()=>zn});var dp="188",dg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pp=0,yf=1,mp=2,mg=3,gg=0,yo=1,gp=2,ea=3,ts=0,On=1,Jn=2,or=0,ta=1,Mf=2,Sf=3,bf=4,xp=5,xg=6,lr=100,_p=101,vp=102,yp=103,Mp=104,Sp=200,bp=201,Tp=202,wp=203,Tf=204,wf=205,Ap=206,Ep=207,Cp=208,Rp=209,Ip=210,Pp=211,Lp=212,Dp=213,Np=214,al=0,Ir=1,Pr=2,Lr=3,ol=4,ll=5,cl=6,hl=7,Mo=0,Up=1,Fp=2,ns=0,Af=1,Ef=2,Cf=3,Rf=4,If=5,Pf=6,Lf=7,fu="attached",Op="detached",fc=300,Oi=301,Ms=302,na=303,ia=304,ps=1e3,ei=1001,Ba=1002,an=1003,So=1004,_g=1004,dc=1005,vg=1005,rn=1006,Df=1007,yg=1007,Bi=1008,Mg=1008,ii=1009,Nf=1010,Uf=1011,sa=1012,pc=1013,Ci=1014,Gn=1015,zi=1016,mc=1017,gc=1018,cr=1020,Ff=35902,Of=35899,Bf=1021,zf=1022,ti=1023,Ki=1026,is=1027,hr=1028,bo=1029,ks=1030,xc=1031,Sg=1032,_c=1033,To=33776,wo=33777,Ao=33778,Eo=33779,vc=35840,yc=35841,Mc=35842,Sc=35843,bc=36196,Tc=37492,wc=37496,Ac=37488,Ec=37489,Co=37490,Cc=37491,Rc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,Bc=37817,zc=37818,kc=37819,Gc=37820,Vc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Ro=36285,Zc=36286,Bp=2200,zp=2201,kp=2202,za=2300,ul=2301,tl=2302,du=2303,Js=2400,$s=2401,ka=2402,Jc=2500,kf=2501,bg=0,Tg=1,wg=2,Gp=3200,Ag=3201,Eg=3202,Cg=3203,Ss=0,Vp=1,bs="",hn="srgb",Ga="srgb-linear",Va="linear",$t="srgb",Rg="",Ig="rg",Pg="ga",Lg=0,nl=7680,Dg=7681,Ng=7682,Ug=7683,Fg=34055,Og=34056,Bg=5386,zg=512,kg=513,Gg=514,Vg=515,Hg=516,Wg=517,Xg=518,Hp=519,Wp=512,Xp=513,qp=514,Gf=515,Yp=516,Zp=517,Vf=518,Hf=519,$c=35044,Io=35048,qg=35040,Yg=35045,Zg=35049,Jg=35041,$g=35046,Kg=35050,jg=35042,Qg="100",Wf="300 es",ci=2e3,Ks=2001,ex={COMPUTE:"compute",RENDER:"render"},tx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},nx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ix={TEXTURE_COMPARE:"depthTextureCompare"},sx={NONE:0,SHARED:1,FULL:2};function R_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zm(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function Jm(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var rx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rx.Float16Array=Float16Array);function Ua(s,e){return new rx[s](e)}function ax(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ha(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jp(){let s=Ha("canvas");return s.style.display="block",s}var $m={},js=null;function ox(s){js=s}function lx(){return js}function Wa(...s){let e="THREE."+s.shift();js?js("log",e,...s):console.log(e,...s)}function cx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qe(...s){s=cx(s);let e="THREE."+s.shift();if(js)js("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ct(...s){s=cx(s);let e="THREE."+s.shift();if(js)js("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function zn(...s){let e=s.join(" ");e in $m||($m[e]=!0,qe(...s))}function hx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ux={[al]:al,[Pr]:cl,[ol]:ol,[Lr]:ll,[Ir]:Ir,[cl]:Pr,[hl]:hl,[ll]:Lr},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Km=1234567,Rr=Math.PI/180,Dr=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function bt(s,e,t){return Math.max(e,Math.min(t,s))}function $p(s,e){return(s%e+e)%e}function I_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function P_(s,e,t){return s!==e?(t-s)/(e-s):0}function il(s,e,t){return(1-t)*s+t*e}function L_(s,e,t,n){return il(s,e,1-Math.exp(-t*n))}function D_(s,e=1){return e-Math.abs($p(s,e*2)-e)}function N_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function U_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function F_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function O_(s,e){return s+Math.random()*(e-s)}function B_(s){return s*(.5-Math.random())}function z_(s){s!==void 0&&(Km=s);let e=Km+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k_(s){return s*Rr}function G_(s){return s*Dr}function V_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function H_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Kc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function W_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function jp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ur={DEG2RAD:Rr,RAD2DEG:Dr,generateUUID:ki,clamp:bt,euclideanModulo:$p,mapLinear:I_,inverseLerp:P_,lerp:il,damp:L_,pingpong:D_,smoothstep:N_,smootherstep:U_,randInt:F_,randFloat:O_,randFloatSpread:B_,seededRandom:z_,degToRad:k_,radToDeg:G_,isPowerOfTwo:V_,ceilPowerOfTwo:H_,floorPowerOfTwo:Kc,setQuaternionFromProperEuler:W_,normalize:jp,denormalize:Kp},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b,l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+g*o}else{l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+g*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xd.copy(this).projectOnVector(e),this.sub(xd)}reflect(e){return this.sub(xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xd=new U,jm=new En,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=i[0],m=i[3],x=i[6],M=i[1],b=i[4],y=i[7],C=i[2],T=i[5],_=i[8];return r[0]=a*g+o*M+l*C,r[3]=a*m+o*b+l*T,r[6]=a*x+o*y+l*_,r[1]=c*g+h*M+f*C,r[4]=c*m+h*b+f*T,r[7]=c*x+h*y+f*_,r[2]=u*g+d*M+p*C,r[5]=u*m+d*b+p*T,r[8]=u*x+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_d.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_d.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_d=new Et,Qm=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X_(){let s={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(i.r=Oa(i.r),i.g=Oa(i.g),i.b=Oa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bs?Va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ga]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var Ht=X_();function Us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ma,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ma===void 0&&(ma=Ha("canvas")),ma.width=e.width,ma.height=e.height;let i=ma.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ma}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Us(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Us(t[n]/255)*255):t[n]=Us(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q_=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(vd(i[a].image)):r.push(vd(i[a]))}else r=vd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function vd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var pu=class extends wi{constructor(e=null){zn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},Y_=0,yd=new U,vn=class s extends hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=rn,a=Bi,o=ti,l=ii,c=s.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=ki(),this.name="",this.source=new wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yd).x}get height(){return this.source.getSize(yd).y}get depth(){return this.source.getSize(yd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=fc;vn.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=bt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,C=(x+1)/2,T=(h+u)/4,_=(f+g)/4,w=(p+m)/4;return b>y&&b>C?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=_/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=_/r,i=w/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-g)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mu=class extends Yn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Nr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ur=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gu=class extends Yn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ur(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ut=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m)}set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u+g*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u-g*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z_,e,J_)}lookAt(e,t,n){let i=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ws.crossVectors(n,bi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ws.crossVectors(n,bi)),Ws.normalize(),_h.crossVectors(bi,Ws),i[0]=Ws.x,i[4]=_h.x,i[8]=bi.x,i[1]=Ws.y,i[5]=_h.y,i[9]=bi.y,i[2]=Ws.z,i[6]=_h.z,i[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],M=n[3],b=n[7],y=n[11],C=n[15],T=i[0],_=i[4],w=i[8],O=i[12],I=i[1],G=i[5],Y=i[9],H=i[13],$=i[2],ie=i[6],ue=i[10],te=i[14],pe=i[3],he=i[7],Q=i[11],Pe=i[15];return r[0]=a*T+o*I+l*$+c*pe,r[4]=a*_+o*G+l*ie+c*he,r[8]=a*w+o*Y+l*ue+c*Q,r[12]=a*O+o*H+l*te+c*Pe,r[1]=h*T+f*I+u*$+d*pe,r[5]=h*_+f*G+u*ie+d*he,r[9]=h*w+f*Y+u*ue+d*Q,r[13]=h*O+f*H+u*te+d*Pe,r[2]=p*T+g*I+m*$+x*pe,r[6]=p*_+g*G+m*ie+x*he,r[10]=p*w+g*Y+m*ue+x*Q,r[14]=p*O+g*H+m*te+x*Pe,r[3]=M*T+b*I+y*$+C*pe,r[7]=M*_+b*G+y*ie+C*he,r[11]=M*w+b*Y+y*ue+C*Q,r[15]=M*O+b*H+y*te+C*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15],M=l*d-c*u,b=o*d-c*f,y=o*u-l*f,C=a*d-c*h,T=a*u-l*h,_=a*f-o*h;return t*(g*M-m*b+x*y)-n*(p*M-m*C+x*T)+i*(p*b-g*C+x*_)-r*(p*y-g*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],M=t*o-n*a,b=t*l-i*a,y=t*c-r*a,C=n*l-i*o,T=n*c-r*o,_=i*c-r*l,w=h*g-f*p,O=h*m-u*p,I=h*x-d*p,G=f*m-u*g,Y=f*x-d*g,H=u*x-d*m,$=M*H-b*Y+y*G+C*I-T*O+_*w;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/$;return e[0]=(o*H-l*Y+c*G)*ie,e[1]=(i*Y-n*H-r*G)*ie,e[2]=(g*_-m*T+x*C)*ie,e[3]=(u*T-f*_-d*C)*ie,e[4]=(l*I-a*H-c*O)*ie,e[5]=(t*H-i*I+r*O)*ie,e[6]=(m*y-p*_-x*b)*ie,e[7]=(h*_-u*y+d*b)*ie,e[8]=(a*Y-o*I+c*w)*ie,e[9]=(n*I-t*Y-r*w)*ie,e[10]=(p*T-g*y+x*M)*ie,e[11]=(f*y-h*T-d*M)*ie,e[12]=(o*O-a*G-l*w)*ie,e[13]=(t*G-n*O+i*w)*ie,e[14]=(g*b-p*C-m*M)*ie,e[15]=(h*C-f*b+u*M)*ie,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,g=a*h,m=a*f,x=o*f,M=l*c,b=l*h,y=l*f,C=n.x,T=n.y,_=n.z;return i[0]=(1-(g+x))*C,i[1]=(d+y)*C,i[2]=(p-b)*C,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(u+x))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(p+b)*_,i[9]=(m-M)*_,i[10]=(1-(u+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ga.set(i[0],i[1],i[2]).length(),o=ga.set(i[4],i[5],i[6]).length(),l=ga.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,f=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ci,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===ci)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ks)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ci,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===ci)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ks)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ga=new U,Xi=new ut,Z_=new U(0,0,0),J_=new U(1,1,1),Ws=new U,_h=new U,bi=new U,t0=new ut,n0=new En,Ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$_=0,i0=new U,xa=new En,Cs=new ut,vh=new U,Vo=new U,K_=new U,j_=new En,s0=new U(1,0,0),r0=new U(0,1,0),a0=new U(0,0,1),o0={type:"added"},Q_={type:"removed"},_a={type:"childadded",child:null},Md={type:"childremoved",child:null},Sd=!0,bd=!0,Jt=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Ni,n=new En,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Et}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Sd,this.matrixWorldAutoUpdate=bd,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vh.copy(e):vh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Vo,vh,this.up):Cs.lookAt(vh,Vo,this.up),this.quaternion.setFromRotationMatrix(Cs),i&&(Cs.extractRotation(i.matrixWorld),xa.setFromRotationMatrix(Cs),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(o0),_a.child=e,this.dispatchEvent(_a),_a.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q_),Md.child=e,this.dispatchEvent(Md),Md.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(o0),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,K_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,j_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bd=e}};Jt.DEFAULT_UP=new U(0,1,0);var kn=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Td(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ht.workingColorSpace){if(e=$p(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Td(a,r,e+1/3),this.g=Td(a,r,e),this.b=Td(a,r,e-1/3)}return Ht.colorSpaceToWorking(this,i),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=fx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ht.workingToColorSpace(Xn.copy(this),e),Math.round(bt(Xn.r*255,0,255))*65536+Math.round(bt(Xn.g*255,0,255))*256+Math.round(bt(Xn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,i=Xn.g,r=Xn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=hn){Ht.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,i=Xn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(_r),qi.s===0&&(qi.h=_r.h),_r.s===0&&(_r.h=qi.h);let n=il(qi.h,_r.h,t),i=il(qi.s,_r.s,t),r=il(qi.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new $e;$e.NAMES=fx;var Br=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},dl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=new U,Rs=new U,wd=new U,Is=new U,va=new U,ya=new U,l0=new U,Ad=new U,Ed=new U,Cd=new U,Rd=new Yt,Id=new Yt,Pd=new Yt,Qs=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yi.subVectors(e,t),i.cross(Yi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yi.subVectors(i,t),Rs.subVectors(n,t),wd.subVectors(e,t);let a=Yi.dot(Yi),o=Yi.dot(Rs),l=Yi.dot(wd),c=Rs.dot(Rs),h=Rs.dot(wd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(a,Is.y),l.addScaledVector(o,Is.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Rd.setScalar(0),Id.setScalar(0),Pd.setScalar(0),Rd.fromBufferAttribute(e,t),Id.fromBufferAttribute(e,n),Pd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Rd,r.x),a.addScaledVector(Id,r.y),a.addScaledVector(Pd,r.z),a}static isFrontFacing(e,t,n,i){return Yi.subVectors(n,t),Rs.subVectors(e,t),Yi.cross(Rs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Yi.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;va.subVectors(i,n),ya.subVectors(r,n),Ad.subVectors(e,n);let l=va.dot(Ad),c=ya.dot(Ad);if(l<=0&&c<=0)return t.copy(n);Ed.subVectors(e,i);let h=va.dot(Ed),f=ya.dot(Ed);if(h>=0&&f<=h)return t.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(va,a);Cd.subVectors(e,r);let d=va.dot(Cd),p=ya.dot(Cd);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ya,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return l0.subVectors(r,i),o=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(l0,o);let x=1/(m+g+u);return a=g*x,o=u*x,t.copy(n).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yh.copy(n.boundingBox)),yh.applyMatrix4(e.matrixWorld),this.union(yh)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),Mh.subVectors(this.max,Ho),Ma.subVectors(e.a,Ho),Sa.subVectors(e.b,Ho),ba.subVectors(e.c,Ho),!Ld(t1,Ma,Sa,ba,Mh)))return!1;Xs.subVectors(Sa,Ma),qs.subVectors(ba,Sa),vr.subVectors(Ma,ba);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-vr.z,vr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,vr.z,0,-vr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-vr.y,vr.x,0];return Ld(t,Ma,Sa,ba,Mh)?(Sh.crossVectors(Xs,qs),t=[Sh.x,Sh.y,Sh.z],Ld(t,Ma,Sa,ba,Mh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new U,new U,new U,new U,new U,new U,new U,new U],Zi=new U,yh=new Ln,Ma=new U,Sa=new U,ba=new U,Xs=new U,qs=new U,vr=new U,Ho=new U,Mh=new U,Sh=new U,yr=new U,t1=[1,0,0,0,1,0,0,0,1];function Ld(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){yr.fromArray(s,r);let o=i.x*Math.abs(yr.x)+i.y*Math.abs(yr.y)+i.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Cn=new U,bh=new _e,n1=0,kt=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Xf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bh.fromBufferAttribute(this,t),bh.applyMatrix3(e),this.setXY(t,bh.x,bh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.array)}},xu=class extends kt{constructor(e,t,n){super(new Int8Array(e),t,n)}},_u=class extends kt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},vu=class extends kt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},yu=class extends kt{constructor(e,t,n){super(new Int16Array(e),t,n)}},qa=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Mu=class extends kt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ya=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Su=class extends kt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(zn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Ye=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},i1=new Ln,Wo=new U,Dd=new U,Rn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Dd)),this.expandByPoint(Wo.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s1=0,Pi=new ut,Nd=new Jt,Ta=new U,Ti=new Ln,Xo=new Ln,hs=new U,Th=new U,wh=new U,vt=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R_(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,n){return Pi.makeTranslation(e,t,n),this.applyMatrix4(Pi),this}scale(e,t,n){return Pi.makeScale(e,t,n),this.applyMatrix4(Pi),this}lookAt(e){return Nd.lookAt(e),Nd.updateMatrix(),this.applyMatrix4(Nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Th.addVectors(this.boundingBox.min,Ti.min),wh.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Th),this.boundingBox.expandByPoint(wh)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xo.setFromBufferAttribute(o),this.morphTargetsRelative?(Th.addVectors(Ti.min,Xo.min),wh.addVectors(Ti.max,Xo.max),Ti.expandByPoint(Th),Ti.expandByPoint(wh)):(Ti.expandByPoint(Xo.min),Ti.expandByPoint(Xo.max))}Ti.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)hs.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(hs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hs.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(e,c),hs.add(Ta)),i=Math.max(i,n.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new U,l[O]=new U;let h=new U,f=new U,u=new U,d=new _e,p=new _e,g=new _e,m=new U,x=new U;function M(O,I,G){c[O]=c[I]=c[G]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,G),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,G),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let Y=1/(p.x*g.y-g.x*p.y);isFinite(Y)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(Y),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(Y),o[O].add(m),o[I].add(m),o[G].add(m),l[O].add(x),l[I].add(x),l[G].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let O=0,I=b.length;O<I;++O){let G=b[O],Y=G.start,H=G.count;for(let $=Y,ie=Math.min(e.count,Y+H);$<ie;$+=3)M(e.getX($+0),e.getX($+1),e.getX($+2))}let y=new U,C=new U,T=new U,_=new U;function w(O){T.fromBufferAttribute(i,O),_.copy(T);let I=o[O];y.copy(I),y.sub(T.multiplyScalar(T.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),C.crossVectors(_,I);let Y=C.dot(l[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,Y)}for(let O=0,I=n.count;O<I;++O)c[O]&&w(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hs.fromBufferAttribute(e,t),hs.normalize(),e.setXYZ(t,hs.x,hs.y,hs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new kt(u,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function c0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ki()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Qn=new U,er=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Xf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.data.array)}},Ud=new U,r1=new U,a1=new Et,Li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ud.subVectors(n,t).cross(r1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ud),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a1.getNormalMatrix(e),i=this.coplanarPoint(Ud).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o1=0,In=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ta,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=wf,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Za=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wa,qo=new U,Aa=new U,Ea=new U,Ca=new _e,Yo=new _e,dx=new ut,Ah=new U,Zo=new U,Eh=new U,h0=new _e,Fd=new _e,u0=new _e,pl=class extends Jt{constructor(e=new Za){if(super(),this.isSprite=!0,this.type="Sprite",wa===void 0){wa=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kr(t,5);wa.setIndex([0,1,2,0,2,3]),wa.setAttribute("position",new er(n,3,0,!1)),wa.setAttribute("uv",new er(n,2,3,!1))}this.geometry=wa,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),dx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ea.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Ch(Ah.set(-.5,-.5,0),Ea,a,Aa,i,r),Ch(Zo.set(.5,-.5,0),Ea,a,Aa,i,r),Ch(Eh.set(.5,.5,0),Ea,a,Aa,i,r),h0.set(0,0),Fd.set(1,0),u0.set(1,1);let o=e.ray.intersectTriangle(Ah,Zo,Eh,!1,qo);if(o===null&&(Ch(Zo.set(-.5,.5,0),Ea,a,Aa,i,r),Fd.set(0,1),o=e.ray.intersectTriangle(Ah,Eh,Zo,!1,qo),o===null))return;let l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:Qs.getInterpolation(qo,Ah,Zo,Eh,h0,Fd,u0,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ch(s,e,t,n,i,r){Ca.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Yo.x=r*Ca.x-i*Ca.y,Yo.y=i*Ca.x+r*Ca.y):Yo.copy(Ca),s.copy(e),s.x+=Yo.x,s.y+=Yo.y,s.applyMatrix4(dx)}var Rh=new U,f0=new U,ml=class extends Jt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Rh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Rh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Rh.setFromMatrixPosition(e.matrixWorld),f0.setFromMatrixPosition(this.matrixWorld);let n=Rh.distanceTo(f0)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Ls=new U,Od=new U,Ih=new U,Ph=new U,Fs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Od.copy(e).add(t).multiplyScalar(.5),Ih.copy(t).sub(e).normalize(),Ph.copy(this.origin).sub(Od);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ih),o=Ph.dot(this.direction),l=-Ph.dot(Ih),c=Ph.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Od).addScaledVector(Ih,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ls.subVectors(e.center,this.origin);let n=Ls.dot(this.direction),i=Ls.dot(Ls)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,M=n.y-a.y,b=n.z-a.z,y=Math.abs(l),C=Math.abs(c),T=Math.abs(h),_,w,O,I,G,Y,H,$,ie,ue,te,pe;if(y>=C&&y>=T?(O=l,Y=f,ie=p,pe=x,l>=0?(_=c,w=h,I=u,G=d,H=g,$=m,ue=M,te=b):(_=h,w=c,I=d,G=u,H=m,$=g,ue=b,te=M)):C>=T?(O=c,Y=u,ie=g,pe=M,c>=0?(_=h,w=l,I=d,G=f,H=m,$=p,ue=b,te=x):(_=l,w=h,I=f,G=d,H=p,$=m,ue=x,te=b)):(O=h,Y=d,ie=m,pe=b,h>=0?(_=l,w=c,I=f,G=u,H=p,$=g,ue=x,te=M):(_=c,w=l,I=u,G=f,H=g,$=p,ue=M,te=x)),O===0)return null;let he=_/O,Q=w/O,Pe=1/O,je=I-he*Y,Tt=G-Q*Y,de=H-he*ie,Xe=$-Q*ie,st=ue-he*pe,ft=te-Q*pe,We=st*Xe-ft*de,mt=je*ft-Tt*st,Vt=de*Tt-Xe*je;if(i){if(We<0||mt<0||Vt<0)return null}else if((We<0||mt<0||Vt<0)&&(We>0||mt>0||Vt>0))return null;let gt=We+mt+Vt;if(gt===0)return null;let Pt=Pe*(We*Y+mt*ie+Vt*pe);return(gt>0?Pt<0:Pt>0)?null:this.at(Pt/gt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=new ut,Mr=new Fs,Lh=new Rn,p0=new U,Dh=new U,Nh=new U,Uh=new U,m0=new U,g0=new U,x0=new U,Fh=new _e,Oh=new _e,Bh=new _e,Bd=new Yt,zh=new Yt,_0=new U,kh=new U,Kt=class extends Jt{constructor(e=new vt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){zh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Bd.fromBufferAttribute(a[c],t),o?zh.addScaledVector(Bd,f):zh.addScaledVector(Bd.sub(n),f))}n.add(zh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lh.copy(n.boundingSphere),Lh.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(Lh.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Lh,p0)===null||Mr.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(d0.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(d0),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,C=b;y<C;y+=3){let T=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);i=Gh(this,x,e,n,c,h,f,T,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);i=Gh(this,a,e,n,c,h,f,M,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,C=b;y<C;y+=3){let T=y,_=y+1,w=y+2;i=Gh(this,x,e,n,c,h,f,T,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let M=m,b=m+1,y=m+2;i=Gh(this,a,e,n,c,h,f,M,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function l1(s,e,t,n,i,r,a,o){let l;if(e.side===On?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ts,o),l===null)return null;kh.copy(o),kh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(kh);return c<t.near||c>t.far?null:{distance:c,point:kh.clone(),object:s}}function Gh(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Dh),s.getVertexAttribute("position",l,Nh),s.getVertexAttribute("position",c,Uh);let h=l1(s,e,t,n,Dh,Nh,Uh,_0);if(h){let f=new U;Qs.getBarycoord(_0,Dh,Nh,Uh,f),i&&(s.getVertexAttribute("uv",o,Fh),s.getVertexAttribute("uv",l,Oh),s.getVertexAttribute("uv",c,Bh),h.uv=new _e().addScaledVector(Fh,f.x).addScaledVector(Oh,f.y).addScaledVector(Bh,f.z)),r&&(s.getVertexAttribute("uv1",o,Fh),s.getVertexAttribute("uv1",l,Oh),s.getVertexAttribute("uv1",c,Bh),h.uv1=new _e().addScaledVector(Fh,f.x).addScaledVector(Oh,f.y).addScaledVector(Bh,f.z)),a&&(s.getVertexAttribute("normal",o,m0),s.getVertexAttribute("normal",l,g0),s.getVertexAttribute("normal",c,x0),h.normal=new U().addScaledVector(m0,f.x).addScaledVector(g0,f.y).addScaledVector(x0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Qs.getNormal(Dh,Nh,Uh,u.normal),h.face=u,h.barycoord=f}return h}var Jo=new Yt,v0=new Yt,y0=new Yt,M0=new Yt,$o=new Yt,Vh=new U,zd=new Rn,S0=new ut,kd=new Fs,gl=class extends Kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vh),this.boundingBox.expandByPoint(Vh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vh),this.boundingSphere.expandByPoint(Vh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zd.copy(this.boundingSphere),zd.applyMatrix4(i),e.ray.intersectsSphere(zd)!==!1&&(S0.copy(i).invert(),kd.copy(e.ray).applyMatrix4(S0),!(this.boundingBox!==null&&kd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($o.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$o),n.x=$o.x,n.y=$o.y,n.z=$o.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;v0.fromBufferAttribute(i.attributes.skinIndex,e),y0.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Jo.copy(t),t.set(0,0,0,0)):(Jo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Jo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=y0.getComponent(r);if(a!==0){let o=v0.getComponent(r);M0.copy(Jo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(M0,a)}}return t.isVector4&&(t.w=Jo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ja=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Un=class extends vn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=an,h=an,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new ut,c1=new ut,xl=class s{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:c1;b0.multiplyMatrices(o,t[r]),b0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Un(t,e,e,ti,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new Ja),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ui=class extends kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new ut,T0=new ut,Hh=[],w0=new Ln,h1=new ut,Ko=new Kt,jo=new Rn,yn=class extends Kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),w0.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(w0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),jo.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ra),T0.multiplyMatrices(n,Ra),Ko.matrixWorld=T0,Ko.raycast(e,Hh);for(let a=0,o=Hh.length;a<o;a++){let l=Hh[a];l.instanceId=r,l.object=this,t.push(l)}Hh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Un(new Float32Array(i*this.count),i,this.count,hr,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sr=new Rn,u1=new _e(.5,.5),Wh=new U,ms=class{constructor(e=new Li,t=new Li,n=new Li,i=new Li,r=new Li,a=new Li){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],M=r[12],b=r[13],y=r[14],C=r[15];if(i[0].setComponents(c-a,d-h,x-p,C-M).normalize(),i[1].setComponents(c+a,d+h,x+p,C+M).normalize(),i[2].setComponents(c+o,d+f,x+g,C+b).normalize(),i[3].setComponents(c-o,d-f,x-g,C-b).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,d-u,x-m,C-y).normalize();else if(i[4].setComponents(c-l,d-u,x-m,C-y).normalize(),t===ci)i[5].setComponents(c+l,d+u,x+m,C+y).normalize();else if(t===Ks)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=u1.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wh.x=i.normal.x>0?e.max.x:e.min.x,Wh.y=i.normal.y>0?e.max.y:e.min.y,Wh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},A0=new ut,$a=class s{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];A0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ms),n[i].setFromProjectionMatrix(A0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function f1(s,e){return s-e}function d1(s,e){return s.z-e.z}function p1(s,e){return e.z-s.z}var tp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},li=new ut,m1=new $e(1,1,1),g1=new ms,x1=new $a,Xh=new Ln,us=new Rn,Gd=new U,E0=new U,C0=new U,_1=new U,Vd=new tp,qn=new Kt,qh=[];function v1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function fs(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var _l=class extends Kt{constructor(e,t,n=t*2,i){super(new vt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Un(t,e,e,bo,Ci)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Un(t,e,e,ti,Gn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Un(t,e,e,ti,Gn);n.colorSpace=Ht.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new kt(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new kt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingBoxAt(r,Xh).applyMatrix4(li),e.union(Xh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingSphereAt(r,us).applyMatrix4(li),e.union(us)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Jm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;li.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(m1.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Jm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);v1(f,u,l);let d=f.itemSize;for(let p=f.count,g=c;p<g;p++){let m=l+p;for(let x=0;x<d;x++)u.setComponent(m,x,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,Zm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Zm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,g=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+g;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:g,itemSize:m}=p;g.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Ln,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Gd.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Rn;this.getBoundingBoxAt(e,Xh),Xh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Gd.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Gd))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(f1);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);fs(this._multiDrawCounts,i),fs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);fs(this._mergedDrawCounts,a),fs(this._mergedDrawStarts,o),fs(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),fs(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),fs(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),fs(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new vt,this._initializeGeometry(r));let a=this.geometry;r.index&&fs(r.index.array,a.index.array);for(let o in r.attributes)fs(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(r),e.ray.intersectsSphere(us)!==!1){qn.material=this.material,qn.geometry.index=a.index,qn.geometry.attributes=a.attributes,qn.geometry.boundingBox===null&&(qn.geometry.boundingBox=new Ln),qn.geometry.boundingSphere===null&&(qn.geometry.boundingSphere=new Rn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];qn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,qn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,qn.geometry.boundingBox),this.getBoundingSphereAt(c,qn.geometry.boundingSphere),qn.raycast(e,qh);for(let f=0,u=qh.length;f<u;f++){let d=qh[f];d.object=this,d.batchId=o,t.push(d)}qh.length=0}qn.material=null,qn.geometry.index=null,qn.geometry.attributes={},qn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,g=this._geometryInfo,m=this.perObjectFrustumCulled,x=r.image.data,M=e.isArrayCamera?x1:g1;m&&(e.isArrayCamera?M.setFromArrayCamera(e):(li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(li,e.coordinateSystem,e.reversedDepth)));let b=0,y=0;if(this.sortObjects){li.copy(this.matrixWorld).invert(),E0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(li),C0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(li);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){let O=c[_].geometryIndex;this.getMatrixAt(_,li),this.getBoundingSphereAt(O,us).applyMatrix4(li);let I=!1;if(m&&(I=!M.intersectsSphere(us)),!I){let G=g[O],Y=_1.subVectors(us.center,E0).dot(C0);Vd.push(G.start,G.count,Y,_)}}let C=Vd.list,T=this.customSort;T===null?C.sort(n.transparent?p1:d1):T.call(this,C,e);for(let _=0,w=C.length;_<w;_++){let O=C[_],I=O.start*o*l,G=O.count*l;i==="merged"?y>0&&u[y-1]===I&&d[y-1]===G?p[y-1]++:(u[y]=I,d[y]=G,p[y]=1,y++):(h[b]=I,f[b]=G),x[b]=O.index,b++}Vd.reset()}else for(let C=0,T=c.length;C<T;C++)if(c[C].visible&&c[C].active){let _=c[C].geometryIndex,w=!1;if(m&&(this.getMatrixAt(C,li),this.getBoundingSphereAt(_,us).applyMatrix4(li),w=!M.intersectsSphere(us)),!w){let O=g[_],I=O.start*o*l,G=O.count*l;i==="merged"?y>0&&u[y-1]===I&&d[y-1]===G?p[y-1]++:(u[y]=I,d[y]=G,p[y]=1,y++):(h[b]=I,f[b]=G),x[b]=C,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Fn=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bu=new U,Tu=new U,R0=new ut,Qo=new Fs,Yh=new Rn,Hd=new U,I0=new U,ji=class extends Jt{constructor(e=new vt,t=new Fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)bu.fromBufferAttribute(t,i-1),Tu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=bu.distanceTo(Tu);e.setAttribute("lineDistance",new Ye(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yh.copy(n.boundingSphere),Yh.applyMatrix4(i),Yh.radius+=r,e.ray.intersectsSphere(Yh)===!1)return;R0.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(R0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=h.getX(g),M=h.getX(g+1),b=Zh(this,e,Qo,l,x,M,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=Zh(this,e,Qo,l,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=Zh(this,e,Qo,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Zh(this,e,Qo,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(bu.fromBufferAttribute(o,i),Tu.fromBufferAttribute(o,r),t.distanceSqToSegment(bu,Tu,Hd,I0)>n)return;Hd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Hd);if(!(c<e.near||c>e.far))return{distance:c,point:I0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var P0=new U,L0=new U,Ai=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)P0.fromBufferAttribute(t,i),L0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+P0.distanceTo(L0);e.setAttribute("lineDistance",new Ye(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vl=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},D0=new ut,np=new Fs,Jh=new Rn,$h=new U,yl=class extends Jt{constructor(e=new vt,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jh.copy(n.boundingSphere),Jh.applyMatrix4(i),Jh.radius+=r,e.ray.intersectsSphere(Jh)===!1)return;D0.copy(i).invert(),np.copy(e.ray).applyMatrix4(D0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let m=c.getX(p);$h.fromBufferAttribute(f,m),N0($h,m,l,i,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)$h.fromBufferAttribute(f,p),N0($h,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function N0(s,e,t,n,i,r,a){let o=np.distanceSqToPoint(s);if(o<t){let l=new U;np.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ml=class extends vn{constructor(e,t,n,i,r=rn,a=rn,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},wu=class extends Ml{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Au=class extends vn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=an,this.minFilter=an,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this}},Gr=class extends vn{constructor(e=[],t,n,i,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Eu=class extends Gr{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=ei,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cu=class extends Gr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Oi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},tr=class extends vn{constructor(e=[],t=Oi,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ei=class extends vn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ru=class extends vn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},gs=class extends vn{constructor(e,t,n=Ci,i,r,a,o=an,l=an,c,h=Ki,f=1){if(h!==Ki&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends gs{constructor(e,t=Ci,n=Oi,i,r,a=an,o=an,l,c=Ki){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class s extends vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function p(g,m,x,M,b,y,C,T,_,w,O){let I=y/_,G=C/w,Y=y/2,H=C/2,$=T/2,ie=_+1,ue=w+1,te=0,pe=0,he=new U;for(let Q=0;Q<ue;Q++){let Pe=Q*G-H;for(let je=0;je<ie;je++){let Tt=je*I-Y;he[g]=Tt*M,he[m]=Pe*b,he[x]=$,c.push(he.x,he.y,he.z),he[g]=0,he[m]=0,he[x]=T>0?1:-1,h.push(he.x,he.y,he.z),f.push(je/_),f.push(1-Q/w),te+=1}}for(let Q=0;Q<w;Q++)for(let Pe=0;Pe<_;Pe++){let je=u+Pe+ie*Q,Tt=u+Pe+ie*(Q+1),de=u+(Pe+1)+ie*(Q+1),Xe=u+(Pe+1)+ie*Q;l.push(je,Tt,Xe),l.push(Tt,de,Xe),pe+=6}o.addGroup(d,pe,O),d+=pe,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Sl=class s extends vt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,g=i+1,m=new U,x=new U;for(let M=0;M<=p;M++){let b=0,y=0,C=0,T=0;if(M<=n){let O=M/n,I=O*Math.PI/2;y=-h-e*Math.cos(I),C=e*Math.sin(I),T=-e*Math.cos(I),b=O*f}else if(M<=n+r){let O=(M-n)/r;y=-h+O*t,C=e,T=0,b=f+O*u}else{let O=(M-n-r)/n,I=O*Math.PI/2;y=h+e*Math.sin(I),C=e*Math.cos(I),T=e*Math.sin(I),b=f+u+O*f}let _=Math.max(0,Math.min(1,b/d)),w=0;M===0?w=-.5/i:M===p&&(w=.5/i);for(let O=0;O<=i;O++){let I=O/i,G=I*Math.PI*2,Y=Math.sin(G),H=Math.cos(G);x.x=-C*H,x.y=y,x.z=C*Y,o.push(x.x,x.y,x.z),m.set(-C*H,T,C*Y),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+w,_)}if(M>0){let O=(M-1)*g;for(let I=0;I<i;I++){let G=O+I,Y=O+I+1,H=M*g+I,$=M*g+I+1;a.push(G,Y,H),a.push(Y,$,H)}}}this.setIndex(a),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Vr=class s extends vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xs=class s extends vt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],m=n/2,x=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(d,2));function M(){let y=new U,C=new U,T=0,_=(t-e)/n;for(let w=0;w<=r;w++){let O=[],I=w/r,G=I*(t-e)+e;for(let Y=0;Y<=i;Y++){let H=Y/i,$=H*l+o,ie=Math.sin($),ue=Math.cos($);C.x=G*ie,C.y=-I*n+m,C.z=G*ue,f.push(C.x,C.y,C.z),y.set(ie,_,ue).normalize(),u.push(y.x,y.y,y.z),d.push(H,1-I),O.push(p++)}g.push(O)}for(let w=0;w<i;w++)for(let O=0;O<r;O++){let I=g[O][w],G=g[O+1][w],Y=g[O+1][w+1],H=g[O][w+1];(e>0||O!==0)&&(h.push(I,G,H),T+=3),(t>0||O!==r-1)&&(h.push(G,Y,H),T+=3)}c.addGroup(x,T,0),x+=T}function b(y){let C=p,T=new _e,_=new U,w=0,O=y===!0?e:t,I=y===!0?1:-1;for(let Y=1;Y<=i;Y++)f.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),p++;let G=p;for(let Y=0;Y<=i;Y++){let $=Y/i*l+o,ie=Math.cos($),ue=Math.sin($);_.x=O*ue,_.y=m*I,_.z=O*ie,f.push(_.x,_.y,_.z),u.push(0,I,0),T.x=ie*.5+.5,T.y=ue*.5*I+.5,d.push(T.x,T.y),p++}for(let Y=0;Y<i;Y++){let H=C+Y,$=G+Y;y===!0?h.push($,$+1,H):h.push($+1,$,H),w+=3}c.addGroup(x,w,y===!0?1:2),x+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class s extends xs{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class s extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new U,y=new U,C=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],y),d(t[T+2],C),l(b,y,C,M)}function l(M,b,y,C){let T=C+1,_=[];for(let w=0;w<=T;w++){_[w]=[];let O=M.clone().lerp(y,w/T),I=b.clone().lerp(y,w/T),G=T-w;for(let Y=0;Y<=G;Y++)Y===0&&w===T?_[w][Y]=O:_[w][Y]=O.clone().lerp(I,Y/G)}for(let w=0;w<T;w++)for(let O=0;O<2*(T-w)-1;O++){let I=Math.floor(O/2);O%2===0?(u(_[w][I+1]),u(_[w+1][I]),u(_[w][I])):(u(_[w][I+1]),u(_[w+1][I+1]),u(_[w+1][I]))}}function c(M){let b=new U;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new U;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=m(M)/2/Math.PI+.5,C=x(M)/Math.PI+.5;a.push(y,1-C)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],C=a[M+4],T=Math.max(b,y,C),_=Math.min(b,y,C);T>.9&&_<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,b){let y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let M=new U,b=new U,y=new U,C=new U,T=new _e,_=new _e,w=new _e;for(let O=0,I=0;O<r.length;O+=9,I+=6){M.set(r[O+0],r[O+1],r[O+2]),b.set(r[O+3],r[O+4],r[O+5]),y.set(r[O+6],r[O+7],r[O+8]),T.set(a[I+0],a[I+1]),_.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),C.copy(M).add(b).add(y).divideScalar(3);let G=m(C);g(T,I+0,M,G),g(_,I+2,b,G),g(w,I+4,y,G)}}function g(M,b,y,C){C<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},bl=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Kh=new U,jh=new U,Wd=new U,Qh=new Qs,Tl=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Rr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:x}=Qh;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Qh.getNormal(Wd),f[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let b=(M+1)%3,y=f[M],C=f[b],T=Qh[h[M]],_=Qh[h[b]],w=`${y}_${C}`,O=`${C}_${y}`,I=u.get(O);I?(Wd.dot(I.normal)<=r&&(d.push(T.x,T.y,T.z),d.push(_.x,_.y,_.z)),u.set(O,null)):u.has(w)||u.set(w,{index0:c[M],index1:c[b],normal:Wd.clone()})}}for(let p of u.values())if(p){let{index0:g,index1:m}=p;Kh.fromBufferAttribute(o,g),jh.fromBufferAttribute(o,m),d.push(Kh.x,Kh.y,Kh.z),d.push(jh.x,jh.y,jh.z)}this.setAttribute("position",new Ye(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new _e:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new ut;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(bt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(bt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends fi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Hr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qp(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var U0=new U,F0=new U,Xd=new Qp,qd=new Qp,Yd=new Qp,Bs=class extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(F0.subVectors(i[0],i[1]).add(i[0]),c=F0);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(U0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=U0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Xd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,m),qd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,m),Yd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),qd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Yd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Xd.calc(l),qd.calc(l),Yd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function O0(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function y1(s,e){let t=1-s;return t*t*e}function M1(s,e){return 2*(1-s)*s*e}function S1(s,e){return s*s*e}function sl(s,e,t,n){return y1(s,e)+M1(s,t)+S1(s,n)}function b1(s,e){let t=1-s;return t*t*t*e}function T1(s,e){let t=1-s;return 3*t*t*s*e}function w1(s,e){return 3*(1-s)*s*s*e}function A1(s,e){return s*s*s*e}function rl(s,e,t,n,i){return b1(s,e)+T1(s,t)+w1(s,n)+A1(s,i)}var to=class extends fi{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,i.x,r.x,a.x,o.x),rl(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends fi{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rl(e,i.x,r.x,a.x,o.x),rl(e,i.y,r.y,a.y,o.y),rl(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends fi{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends fi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends fi{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sl(e,i.x,r.x,a.x),sl(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends fi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sl(e,i.x,r.x,a.x),sl(e,i.y,r.y,a.y),sl(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(O0(o,l.x,c.x,h.x,f.x),O0(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Bs,CubicBezierCurve:to,CubicBezierCurve3:Al,EllipseCurve:Hr,LineCurve:no,LineCurve3:El,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Cl=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Iu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},nr=class extends Cl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new io(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new to(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Hr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_s=class extends nr{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new nr().fromJSON(i))}return this}};function E1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=px(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=L1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Rl(r,a,t,o,l,c,0),a}function px(s,e,t,n,i){let r;if(i===H1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=B0(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=B0(a/n|0,s[a],s[a+1],r);return r&&ao(r,r.next)&&(Pl(r),r=r.next),r}function Wr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ao(t,t.next)||pn(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rl(s,e,t,n,i,r,a){if(!s)return;!a&&r&&O1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?R1(s,n,i,r):C1(s)){e.push(l.i,s.i,c.i),Pl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=I1(Wr(s),e),Rl(s,e,t,n,i,r,2)):a===2&&P1(s,e,t,n,i,r):Rl(Wr(s),e,t,n,i,r,1);break}}}function C1(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&el(i,o,r,l,a,c,p.x,p.y)&&pn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function R1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(pn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),g=Math.max(o,l,c),m=Math.max(h,f,u),x=ip(d,p,e,t,n),M=ip(g,m,e,t,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=x&&y&&y.z<=M;){if(b.x>=d&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&el(o,h,l,f,c,u,b.x,b.y)&&pn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&el(o,h,l,f,c,u,y.x,y.y)&&pn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&el(o,h,l,f,c,u,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&el(o,h,l,f,c,u,y.x,y.y)&&pn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function I1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ao(n,i)&&gx(n,t,t.next,i)&&Il(n,i)&&Il(i,n)&&(e.push(n.i,t.i,i.i),Pl(t),Pl(t.next),t=s=i),t=t.next}while(t!==s);return Wr(t)}function P1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&k1(a,o)){let l=xx(a,o);a=Wr(a,a.next),l=Wr(l,l.next),Rl(a,e,t,n,i,r,0),Rl(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function L1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=px(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(z1(c))}i.sort(D1);for(let r=0;r<i.length;r++)t=N1(i[r],t);return t}function D1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function N1(s,e){let t=U1(s,e);if(!t)return e;let n=xx(t,s);return Wr(n,n.next),Wr(t,t.next)}function U1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(ao(s,t))return t;do{if(ao(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mx(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Il(t,s)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&F1(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function F1(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function O1(s,e,t,n){let i=s;do i.z===0&&(i.z=ip(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,B1(i)}function B1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function ip(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function z1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function mx(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function el(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&mx(s,e,t,n,i,r,a,o)}function k1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!G1(s,e)&&(Il(s,e)&&Il(e,s)&&V1(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||ao(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ao(s,e){return s.x===e.x&&s.y===e.y}function gx(s,e,t,n){let i=tu(pn(s,e,t)),r=tu(pn(s,e,n)),a=tu(pn(t,n,s)),o=tu(pn(t,n,e));return!!(i!==r&&a!==o||i===0&&eu(s,t,e)||r===0&&eu(s,n,e)||a===0&&eu(t,s,n)||o===0&&eu(t,e,n))}function eu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function tu(s){return s>0?1:s<0?-1:0}function G1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&gx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Il(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function V1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function xx(s,e){let t=sp(s.i,s.x,s.y),n=sp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function B0(s,e,t,n){let i=sp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var rp=class{static triangulate(e,t,n=2){return E1(e,t,n)}},Di=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];z0(e),k0(n,e);let a=e.length;t.forEach(z0);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,k0(n,t[l]);let o=rp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function z0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function k0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Xr=class s extends vt{constructor(e=new _s([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ye(i,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:W1,b,y=!1,C,T,_,w;if(x){b=x.getSpacedPoints(h),y=!0,u=!1;let ge=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(h,ge),T=new U,_=new U,w=new U}u||(m=0,d=0,p=0,g=0);let O=o.extractPoints(c),I=O.shape,G=O.holes;!Di.isClockWise(I)&&(I=I.reverse());for(let ge=0,Te=G.length;ge<Te;ge++){let Ce=G[ge];Di.isClockWise(Ce)&&(G[ge]=Ce.reverse())}function H(ge){let Ce=10000000000000001e-36,Qe=ge[0];for(let Ge=1;Ge<=ge.length;Ge++){let At=Ge%ge.length,lt=ge[At],Nt=lt.x-Qe.x,xt=lt.y-Qe.y,Ct=Nt*Nt+xt*xt,W=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(Qe.x),Math.abs(Qe.y)),ln=Ce*W*W;if(Ct<=ln){ge.splice(At,1),Ge--;continue}Qe=lt}}H(I),G.forEach(H);let $=G.length,ie=I;for(let ge=0;ge<$;ge++){let Te=G[ge];I=I.concat(Te)}function ue(ge,Te,Ce){return Te||ct("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(Te,Ce)}let te=I.length;function pe(ge,Te,Ce){let Qe,Ge,At,lt=ge.x-Te.x,Nt=ge.y-Te.y,xt=Ce.x-ge.x,Ct=Ce.y-ge.y,W=lt*lt+Nt*Nt,ln=lt*Ct-Nt*xt;if(Math.abs(ln)>Number.EPSILON){let Ut=Math.sqrt(W),wt=Math.sqrt(xt*xt+Ct*Ct),be=Te.x-Nt/Ut,on=Te.y+lt/Ut,rt=Ce.x-Ct/wt,dt=Ce.y+xt/wt,L=((rt-be)*Ct-(dt-on)*xt)/(lt*Ct-Nt*xt);Qe=be+lt*L-ge.x,Ge=on+Nt*L-ge.y;let A=Qe*Qe+Ge*Ge;if(A<=2)return new _e(Qe,Ge);At=Math.sqrt(A/2)}else{let Ut=!1;lt>Number.EPSILON?xt>Number.EPSILON&&(Ut=!0):lt<-Number.EPSILON?xt<-Number.EPSILON&&(Ut=!0):Math.sign(Nt)===Math.sign(Ct)&&(Ut=!0),Ut?(Qe=-Nt,Ge=lt,At=Math.sqrt(W)):(Qe=lt,Ge=Nt,At=Math.sqrt(W/2))}return new _e(Qe/At,Ge/At)}let he=[];for(let ge=0,Te=ie.length,Ce=Te-1,Qe=ge+1;ge<Te;ge++,Ce++,Qe++)Ce===Te&&(Ce=0),Qe===Te&&(Qe=0),he[ge]=pe(ie[ge],ie[Ce],ie[Qe]);let Q=[],Pe,je=he.concat();for(let ge=0,Te=$;ge<Te;ge++){let Ce=G[ge];Pe=[];for(let Qe=0,Ge=Ce.length,At=Ge-1,lt=Qe+1;Qe<Ge;Qe++,At++,lt++)At===Ge&&(At=0),lt===Ge&&(lt=0),Pe[Qe]=pe(Ce[Qe],Ce[At],Ce[lt]);Q.push(Pe),je=je.concat(Pe)}let Tt;if(m===0)Tt=Di.triangulateShape(ie,G);else{let ge=[],Te=[];for(let Ce=0;Ce<m;Ce++){let Qe=Ce/m,Ge=d*Math.cos(Qe*Math.PI/2),At=p*Math.sin(Qe*Math.PI/2)+g;for(let lt=0,Nt=ie.length;lt<Nt;lt++){let xt=ue(ie[lt],he[lt],At);mt(xt.x,xt.y,-Ge),Qe===0&&ge.push(xt)}for(let lt=0,Nt=$;lt<Nt;lt++){let xt=G[lt];Pe=Q[lt];let Ct=[];for(let W=0,ln=xt.length;W<ln;W++){let Ut=ue(xt[W],Pe[W],At);mt(Ut.x,Ut.y,-Ge),Qe===0&&Ct.push(Ut)}Qe===0&&Te.push(Ct)}}Tt=Di.triangulateShape(ge,Te)}let de=Tt.length,Xe=p+g;for(let ge=0;ge<te;ge++){let Te=u?ue(I[ge],je[ge],Xe):I[ge];y?(_.copy(C.normals[0]).multiplyScalar(Te.x),T.copy(C.binormals[0]).multiplyScalar(Te.y),w.copy(b[0]).add(_).add(T),mt(w.x,w.y,w.z)):mt(Te.x,Te.y,0)}for(let ge=1;ge<=h;ge++)for(let Te=0;Te<te;Te++){let Ce=u?ue(I[Te],je[Te],Xe):I[Te];y?(_.copy(C.normals[ge]).multiplyScalar(Ce.x),T.copy(C.binormals[ge]).multiplyScalar(Ce.y),w.copy(b[ge]).add(_).add(T),mt(w.x,w.y,w.z)):mt(Ce.x,Ce.y,f/h*ge)}for(let ge=m-1;ge>=0;ge--){let Te=ge/m,Ce=d*Math.cos(Te*Math.PI/2),Qe=p*Math.sin(Te*Math.PI/2)+g;for(let Ge=0,At=ie.length;Ge<At;Ge++){let lt=ue(ie[Ge],he[Ge],Qe);mt(lt.x,lt.y,f+Ce)}for(let Ge=0,At=G.length;Ge<At;Ge++){let lt=G[Ge];Pe=Q[Ge];for(let Nt=0,xt=lt.length;Nt<xt;Nt++){let Ct=ue(lt[Nt],Pe[Nt],Qe);y?mt(Ct.x,Ct.y+b[h-1].y,b[h-1].x+Ce):mt(Ct.x,Ct.y,f+Ce)}}}st(),ft();function st(){let ge=i.length/3;if(u){let Te=0,Ce=te*Te;for(let Qe=0;Qe<de;Qe++){let Ge=Tt[Qe];Vt(Ge[2]+Ce,Ge[1]+Ce,Ge[0]+Ce)}Te=h+m*2,Ce=te*Te;for(let Qe=0;Qe<de;Qe++){let Ge=Tt[Qe];Vt(Ge[0]+Ce,Ge[1]+Ce,Ge[2]+Ce)}}else{for(let Te=0;Te<de;Te++){let Ce=Tt[Te];Vt(Ce[2],Ce[1],Ce[0])}for(let Te=0;Te<de;Te++){let Ce=Tt[Te];Vt(Ce[0]+te*h,Ce[1]+te*h,Ce[2]+te*h)}}n.addGroup(ge,i.length/3-ge,0)}function ft(){let ge=i.length/3,Te=0;We(ie,Te),Te+=ie.length;for(let Ce=0,Qe=G.length;Ce<Qe;Ce++){let Ge=G[Ce];We(Ge,Te),Te+=Ge.length}n.addGroup(ge,i.length/3-ge,1)}function We(ge,Te){let Ce=ge.length;for(;--Ce>=0;){let Qe=Ce,Ge=Ce-1;Ge<0&&(Ge=ge.length-1);for(let At=0,lt=h+m*2;At<lt;At++){let Nt=te*At,xt=te*(At+1),Ct=Te+Qe+Nt,W=Te+Ge+Nt,ln=Te+Ge+xt,Ut=Te+Qe+xt;gt(Ct,W,ln,Ut)}}}function mt(ge,Te,Ce){l.push(ge),l.push(Te),l.push(Ce)}function Vt(ge,Te,Ce){Pt(ge),Pt(Te),Pt(Ce);let Qe=i.length/3,Ge=M.generateTopUV(n,i,Qe-3,Qe-2,Qe-1);_t(Ge[0]),_t(Ge[1]),_t(Ge[2])}function gt(ge,Te,Ce,Qe){Pt(ge),Pt(Te),Pt(Qe),Pt(Te),Pt(Ce),Pt(Qe);let Ge=i.length/3,At=M.generateSideWallUV(n,i,Ge-6,Ge-3,Ge-2,Ge-1);_t(At[0]),_t(At[1]),_t(At[3]),_t(At[1]),_t(At[2]),_t(At[3])}function Pt(ge){i.push(l[ge*3+0]),i.push(l[ge*3+1]),i.push(l[ge*3+2])}function _t(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return X1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Iu[i.type]().fromJSON(i)),new s(n,e.options)}},W1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new _e(r,a),new _e(o,l),new _e(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-f),new _e(u,1-p),new _e(g,1-x)]:[new _e(o,1-l),new _e(h,1-f),new _e(d,1-p),new _e(m,1-x)]}};function X1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ir=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ll=class s extends vt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=bt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new U,u=new _e,d=new U,p=new U,g=new U,m=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let M=0;M<=t;M++){let b=n+M*h*i,y=Math.sin(b),C=Math.cos(b);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*y,f.y=e[T].y,f.z=e[T].x*C,a.push(f.x,f.y,f.z),u.x=M/t,u.y=T/(e.length-1),o.push(u.x,u.y);let _=l[3*T+0]*y,w=l[3*T+1],O=l[3*T+0]*C;c.push(_,w,O)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let y=b+M*e.length,C=y,T=y+e.length,_=y+e.length+1,w=y+1;r.push(C,T,w),r.push(_,w,T)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},oo=class s extends Os{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qi=class s extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let M=x*u-a;for(let b=0;b<c;b++){let y=b*f-r;p.push(y,-M,0),g.push(0,0,1),m.push(b/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let b=M+c*x,y=M+c*(x+1),C=M+1+c*(x+1),T=M+1+c*x;d.push(b,y,T),d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Dl=class s extends vt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/i,d=new U,p=new _e;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let M=x+m,b=M,y=M+n+1,C=M+n+2,T=M+1;o.push(b,y,T),o.push(y,C,T)}}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class s extends vt{constructor(e=new _s([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(i,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2));function c(h){let f=i.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let M=p[m];Di.isClockWise(M)===!0&&(p[m]=M.reverse())}let g=Di.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let M=p[m];d=d.concat(M)}for(let m=0,x=d.length;m<x;m++){let M=d[m];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,x=g.length;m<x;m++){let M=g[m],b=M[0]+f,y=M[1]+f,C=M[2]+f;n.push(b,y,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return q1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function q1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var sr=class s extends vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let M=[],b=x/n,y=a+b*o,C=e*Math.cos(y),T=Math.sqrt(e*e-C*C),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let O=w/t,I=i+O*r;f.x=-T*Math.cos(I),f.y=C,f.z=T*Math.sin(I),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(O+_,1-b),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let b=h[x][M+1],y=h[x][M],C=h[x+1][M],T=h[x+1][M+1];(x!==0||a>0)&&d.push(b,y,T),(x!==n-1||l<Math.PI)&&d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ul=class s extends Os{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fl=class s extends vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new U,d=new U,p=new U;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let M=x/i*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(x/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,M=(i+1)*(g-1)+m-1,b=(i+1)*(g-1)+m,y=(i+1)*g+m;l.push(x,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ol=class s extends vt{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new U,u=new U,d=new U,p=new U,g=new U,m=new U,x=new U;for(let b=0;b<=n;++b){let y=b/n*r*Math.PI*2;M(y,r,a,e,d),M(y+.01,r,a,e,p),m.subVectors(p,d),x.addVectors(p,d),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let C=0;C<=i;++C){let T=C/i*Math.PI*2,_=-t*Math.cos(T),w=t*Math.sin(T);f.x=d.x+(_*x.x+w*g.x),f.y=d.y+(_*x.y+w*g.y),f.z=d.z+(_*x.z+w*g.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(b/n),h.push(C/i)}}for(let b=1;b<=n;b++)for(let y=1;y<=i;y++){let C=(i+1)*(b-1)+(y-1),T=(i+1)*b+(y-1),_=(i+1)*b+y,w=(i+1)*(b-1)+y;o.push(C,T,w),o.push(T,_,w)}this.setIndex(o),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2));function M(b,y,C,T,_){let w=Math.cos(b),O=Math.sin(b),I=C/y*b,G=Math.cos(I);_.x=T*(2+G)*.5*w,_.y=T*(2+G)*O*.5,_.z=T*Math.sin(I)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Bl=class s extends vt{constructor(e=new so(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new _e,h=new U,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(d,2));function g(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),x()}function m(b){h=e.getPointAt(b/t,h);let y=a.normals[b],C=a.binormals[b];for(let T=0;T<=i;T++){let _=T/i*Math.PI*2,w=Math.sin(_),O=-Math.cos(_);l.x=O*y.x+w*C.x,l.y=O*y.y+w*C.y,l.z=O*y.z+w*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=t;b++)for(let y=1;y<=i;y++){let C=(i+1)*(b-1)+(y-1),T=(i+1)*b+(y-1),_=(i+1)*b+y,w=(i+1)*(b-1)+y;p.push(C,T,w),p.push(T,_,w)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=i;y++)c.x=b/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Iu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zl=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new U,r=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,g=Math.min(o.count,u+d);p<g;p+=3)for(let m=0;m<3;m++){let x=o.getX(p+m),M=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,x),r.fromBufferAttribute(a,M),G0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),G0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function G0(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var V0=Object.freeze({__proto__:null,BoxGeometry:ui,CapsuleGeometry:Sl,CircleGeometry:Vr,ConeGeometry:eo,CylinderGeometry:xs,DodecahedronGeometry:bl,EdgesGeometry:Tl,ExtrudeGeometry:Xr,IcosahedronGeometry:ir,LatheGeometry:Ll,OctahedronGeometry:oo,PlaneGeometry:Qi,PolyhedronGeometry:Os,RingGeometry:Dl,ShapeGeometry:Nl,SphereGeometry:sr,TetrahedronGeometry:Ul,TorusGeometry:Fl,TorusKnotGeometry:Ol,TubeGeometry:Bl,WireframeGeometry:zl}),kl=class extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ra(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(H0(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(H0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $n(s){let e={};for(let t=0;t<s.length;t++){let n=ra(s[t]);for(let i in n)e[i]=n[i]}return e}function H0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Y1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function em(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var tm={clone:ra,merge:$n},Z1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=Y1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(i.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},co=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gl=class extends co{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vl=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends In{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wl=class extends In{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Mn=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ho=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xl=class extends In{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},ql=class extends Fn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ji(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function _x(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ap(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function vx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function $1(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){f.push(c.times[d]);for(let g=0;g<h;++g)u.push(c.values[d*h+g])}}f.length!==0&&(c.times=Ji(f,c.times.constructor),c.values=Ji(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function K1(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(x){return x.name===o.name&&x.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,g;if(r<=o.times[0]){let x=h,M=f-h;g=o.values.slice(x,M)}else if(r>=o.times[p]){let x=p*f+h,M=x+f-h;g=o.values.slice(x,M)}else{let x=o.createInterpolant();x.evaluate(r),g=x.resultBuffer.slice()}l==="quaternion"&&new En().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let x=0;x<m;++x)if(l==="quaternion")for(let M=0;M<d;M+=4){let b=x*d+M;En.multiplyQuaternionsFlat(c.values,b,g,0,c.values,b)}else{let M=x*d+u,b=d-u*2;for(let y=0;y<b;++y)c.values[M+y]-=g[y]}}return s.blendMode=kf,s}var Pu=class{static convertArray(e,t){return Ji(e,t)}static isTypedArray(e){return ax(e)}static hasTangents(e){return Fa(e)}static getKeyframeOrder(e){return _x(e)}static sortedArray(e,t,n){return ap(e,t,n)}static flattenJSON(e,t,n,i){vx(e,t,n,i)}static subclip(e,t,n,i,r=30){return $1(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return K1(e,t,n,i)}},zs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends zs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Js,endingEnd:Js}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $s:r=e,o=2*t-n;break;case ka:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $s:a=e,l=2*n-t;break;case ka:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-u*m+2*u*g-u*p,M=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*g+.5*p,y=d*m-d*g;for(let C=0;C!==o;++C)r[C]=x*a[h+C]+M*a[c+C]+b*a[l+C]+y*a[f+C];return r}},fo=class extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Zl=class extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends zs{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=d*u+p*2,M=f[x],b=f[x+1],y=e*u+p*2,C=h[y],T=h[y+1],_=Q1(n,t,M,C,i);r[p]=yx(_,g,b,T,m)}return r}};function yx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function j1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Q1(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=yx(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=j1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(W0(this.settings.inTangents,e),W0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(X0(this.settings.inTangents,e),X0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&ax(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function W0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function X0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=ul;var vs=class extends ni{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=za;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};po.prototype.ValueTypeName="color";var qr=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};qr.prototype.ValueTypeName="number";var $l=class extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ni{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=za;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};mo.prototype.ValueTypeName="vector";var rr=class{constructor(e="",t=-1,n=[],i=Jc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ni.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=_x(l);l=ap(l,1,h),c=ap(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ev(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qr;case"vector":case"vector2":case"vector3":case"vector4":return mo;case"color":return po;case"quaternion":return Yr;case"bool":case"boolean":return vs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function tv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ev(s.type);if(s.times===void 0){let n=[],i=[];vx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Fa(s.settings)&&(t.settings={inTangents:Ji(s.settings.inTangents,Float32Array),outTangents:Ji(s.settings.outTangents,Float32Array)}),t}var $i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(q0(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!q0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function q0(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var go=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new go,Vn=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds={},op=class extends Error{constructor(e,t){super(e),this.response=t}},Fi=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ds[e]!==void 0){Ds[e].push({onLoad:t,onProgress:n,onError:i});return}Ds[e]=[],Ds[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ds[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,g=0,m=new ReadableStream({start(x){M();function M(){f.read().then(({done:b,value:y})=>{if(b)x.close();else{g+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let T=0,_=h.length;T<_;T++){let w=h[T];w.onProgress&&w.onProgress(C)}x.enqueue(y),M()}},b=>{x.error(b)})}}});return new Response(m)}else throw new op(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{$i.add(`file:${e}`,c);let h=Ds[e];delete Ds[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ds[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Lu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Fi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):ct(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=rr.parse(e[n]);t.push(i)}return t}},Du=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Gr,l=new Fi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=rn),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let g=0;g<u.mipmapCount;g++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+g]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=rn),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Ia=new WeakMap,ar=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ia.get(a);f===void 0&&(f=[],Ia.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=Ha("img");function l(){h(),t&&t(this);let f=Ia.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ia.delete(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),$i.remove(`image:${e}`);let u=Ia.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ia.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Nu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new tr;r.colorSpace=hn;let a=new ar(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Uu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Un,o=new Fi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ct(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new Un;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ei,e.wrapT=t.wrapT!==void 0?t.wrapT:ei,e.magFilter=t.magFilter!==void 0?t.magFilter:rn,e.minFilter=t.minFilter!==void 0?t.minFilter:rn,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Bi),t.mipmapCount===1&&(e.minFilter=rn),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Fu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new vn,a=new ar(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},es=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zd=new ut,Y0=new U,Z0=new U,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(Y0),Z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Z0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nu=new U,iu=new En,ds=new U,$r=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nu,iu,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nu,iu,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,ds.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ys=new U,J0=new _e,$0=new _e,An=class extends $r{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,J0,$0),t.subVectors($0,J0)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lp=class extends Jr{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Kl=class extends es{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cp=class extends Jr{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},jl=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Kr=class extends $r{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hp=class extends Jr{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ql=class extends es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ec=class extends es{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},xo=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},tc=class extends es{constructor(e=new xo,t=1){super(void 0,t),zn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},K0={},nc=class s extends Vn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Fi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):ct(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:kl,SpriteMaterial:Za,RawShaderMaterial:lo,ShaderMaterial:di,PointsMaterial:Ka,MeshPhysicalMaterial:Gl,MeshStandardMaterial:co,MeshPhongMaterial:Vl,MeshToonMaterial:Hl,MeshNormalMaterial:Wl,MeshLambertMaterial:Mn,MeshDepthMaterial:ho,MeshDistanceMaterial:uo,MeshBasicMaterial:Zn,MeshMatcapMaterial:Xl,LineDashedMaterial:ql,LineBasicMaterial:Fn,Material:In,...K0}[e],i;return n===void 0?(zn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new In):i=new n,i}static registerMaterial(e,t){K0[e]=t}},_o=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ic=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sc=class extends kr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},rc=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Fi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):ct(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],x=r(d,m.buffer),M=Ua(m.type,x),b;return m.isInstancedInterleavedBuffer?b=new sc(M,m.stride,m.meshPerAttribute):b=new kr(M,m.stride),b.uuid=m.uuid,m.usage!==void 0&&b.setUsage(m.usage),t[p]=b,b}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],x=new Uint32Array(m).buffer;return n[p]=x,x}let a=e.isInstancedBufferGeometry?new ic:new vt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=Ua(o.type,o.array);a.setIndex(new kt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],g;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);g=new er(m,p.itemSize,p.offset,p.normalized)}else{let m=Ua(p.type,p.array);p.isInstancedBufferAttribute?g=new Ui(m,p.itemSize,p.normalized,p.meshPerAttribute):g=new kt(m,p.itemSize,p.normalized)}p.name!==void 0&&(g.name=p.name),p.usage!==void 0&&g.setUsage(p.usage),p.gpuType!==void 0&&(g.gpuType=p.gpuType),a.setAttribute(d,g)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],g=[];for(let m=0,x=p.length;m<x;m++){let M=p[m],b;if(M.isInterleavedBufferAttribute){let y=i(e.data,M.data);b=new er(y,M.itemSize,M.offset,M.normalized)}else{let y=Ua(M.type,M.array);b=new kt(y,M.itemSize,M.normalized)}M.name!==void 0&&(b.name=M.name),M.usage!==void 0&&b.setUsage(M.usage),M.gpuType!==void 0&&(b.gpuType=M.gpuType),g.push(b)}a.morphAttributes[d]=g}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let g=f[d],m=g.count===null?1/0:g.count;a.addGroup(g.start,m,g.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Rn().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Jd={},Ou=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?_o.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Fi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),ct("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),ct("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?_o.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Fi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Jd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new _s().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new xl().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new rc;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in V0?o=V0[l.type].fromJSON(l,t):l.type in Jd?o=Jd[l.type].fromJSON(l,t):qe(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new nc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=rr.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ua(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new go(t);r=new ar(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o(m);x!==null&&(x instanceof HTMLImageElement?d.push(x):d.push(new Un(x.data,x.width,x.height)))}i[f.uuid]=new wi(d)}else{let d=o(f.url);i[f.uuid]=new wi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Ua(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new ar(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Un(p.data,p.width,p.height)))}n[l.uuid]=new wi(h)}else{let h=await r(l.url);n[l.uuid]=new wi(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(qe("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&qe('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&qe("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new tr,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Un:h=new vn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,nv)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],j0),h.wrapT=n(o.wrap[1],j0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Q0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Q0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(u){return t[u]===void 0&&qe("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let m=u[p];n[m]===void 0&&qe("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&qe("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&qe("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(e.type){case"Scene":a=new zr,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new $e(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new dl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Br(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new An(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Kr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Ql(e.color,e.intensity);break;case"DirectionalLight":a=new jr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new jl(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ec(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Kl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new Zr(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new xo().fromArray(e.sh);a=new tc(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new gl(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new Kt(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,g=e.instanceColor;a=new yn(h,f,d),a.instanceMatrix=new Ui(new Float32Array(p.array),16),g!==void 0&&(a.instanceColor=new Ui(new Float32Array(g.array),g.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new _l(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let x=null,M=null;return m.boundingBox!==void 0&&(x=new Ln().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(M=new Rn().fromJSON(m.boundingSphere)),{...m,boundingBox:x,boundingSphere:M}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,x)=>m-x),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,x)=>m-x),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Rn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Ln().fromJSON(e.boundingBox));break;case"LOD":a=new ml;break;case"Line":a=new ji(o(e.geometry),l(e.material));break;case"LineLoop":a=new vl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Ai(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new yl(o(e.geometry),l(e.material));break;case"Sprite":a=new pl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new kn;break;case"Bone":a=new Ja;break;default:a=new Jt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new U().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],g=a.getObjectByProperty("uuid",p.object);g!==void 0&&a.addLevel(g,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?qe("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new Jt}})}},nv={UVMapping:fc,CubeReflectionMapping:Oi,CubeRefractionMapping:Ms,EquirectangularReflectionMapping:na,EquirectangularRefractionMapping:ia},j0={RepeatWrapping:ps,ClampToEdgeWrapping:ei,MirroredRepeatWrapping:Ba},Q0={NearestFilter:an,NearestMipmapNearestFilter:So,NearestMipmapLinearFilter:dc,LinearFilter:rn,LinearMipmapNearestFilter:Df,LinearMipmapLinearFilter:Bi},$d=new WeakMap,Bu=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{$d.has(a)===!0?(i&&i($d.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),$d.set(l,c),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},su,vo=class{static getContext(){return su===void 0&&(su=new(window.AudioContext||window.webkitAudioContext)),su}static setContext(e){su=e}},zu=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Fi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=vo.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):ct(l),r.manager.itemError(e)}}},eg=new ut,tg=new ut,br=new ut,ku=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new An,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new An,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,br.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Rr*t.fov*.5)/t.zoom,o,l;tg.elements[12]=-i,eg.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,br.elements[0]=2*t.near/(l-o),br.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(br),o=-a*t.aspect-r,l=a*t.aspect-r,br.elements[0]=2*t.near/(l-o),br.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(br)}this.cameraL.matrix.copy(e.matrixWorld).multiply(tg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(eg),this.cameraR.matrixWorldNeedsUpdate=!0}},Pa=-90,La=1,Qr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new An(Pa,La,e,t);i.layers=this.layers,this.add(i);let r=new An(Pa,La,e,t);r.layers=this.layers,this.add(r);let a=new An(Pa,La,e,t);a.layers=this.layers,this.add(a);let o=new An(Pa,La,e,t);o.layers=this.layers,this.add(o);let l=new An(Pa,La,e,t);l.layers=this.layers,this.add(l);let c=new An(Pa,La,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ac=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},oc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=iv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function iv(){this._document.hidden===!1&&this.reset()}var Tr=new U,Kd=new En,sv=new U,wr=new U,Ar=new U,Gu=class extends Jt{constructor(){super(),this.type="AudioListener",this.context=vo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new oc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Tr,Kd,sv),wr.set(0,0,-1).applyQuaternion(Kd),Ar.set(0,1,0).applyQuaternion(Kd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Tr.x,n),t.positionY.linearRampToValueAtTime(Tr.y,n),t.positionZ.linearRampToValueAtTime(Tr.z,n),t.forwardX.linearRampToValueAtTime(wr.x,n),t.forwardY.linearRampToValueAtTime(wr.y,n),t.forwardZ.linearRampToValueAtTime(wr.z,n),t.upX.linearRampToValueAtTime(Ar.x,n),t.upY.linearRampToValueAtTime(Ar.y,n),t.upZ.linearRampToValueAtTime(Ar.z,n)}else t.setPosition(Tr.x,Tr.y,Tr.z),t.setOrientation(wr.x,wr.y,wr.z,Ar.x,Ar.y,Ar.z)}},lc=class extends Jt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){qe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){qe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){qe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){qe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){qe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(qe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){qe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(qe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Er=new U,ng=new En,rv=new U,Cr=new U,Vu=class extends lc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Er,ng,rv),Cr.set(0,0,1).applyQuaternion(ng);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Er.x,n),t.positionY.linearRampToValueAtTime(Er.y,n),t.positionZ.linearRampToValueAtTime(Er.z,n),t.orientationX.linearRampToValueAtTime(Cr.x,n),t.orientationY.linearRampToValueAtTime(Cr.y,n),t.orientationZ.linearRampToValueAtTime(Cr.z,n)}else t.setPosition(Er.x,Er.y,Er.z),t.setOrientation(Cr.x,Cr.y,Cr.z)}},Hu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){En.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;En.multiplyQuaternionsFlat(e,a,e,t,e,n),En.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},im="\\[\\]\\.:\\/",av=new RegExp("["+im+"]","g"),sm="[^"+im+"]",ov="[^"+im.replace("\\.","")+"]",lv=/((?:WC+[\/:])*)/.source.replace("WC",sm),cv=/(WCOD+)?/.source.replace("WCOD",ov),hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sm),uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sm),fv=new RegExp("^"+lv+cv+hv+uv+"$"),dv=["material","materials","bones","map"],ru=["__proto__","constructor","prototype"],up=class{constructor(e,t,n){let i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(av,"")}static parseTrackName(e){let t=fv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ru.includes(n)||ru.includes(t.objectIndex)||ru.includes(i)||ru.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=up;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ki(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let g=0,m=a;g!==m;++g)r[g].push(new en(u,n[g],i[g]))}else if(p<c){o=e[p];let g=--c,m=e[g];t[m.uuid]=p,e[p]=m,t[d]=g,e[g]=u;for(let x=0,M=a;x!==M;++x){let b=r[x],y=b[g],C=b[p];b[p]=y,C===void 0&&(C=new en(u,n[x],i[x])),b[g]=C}}else e[p]!==o&&ct("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=i;d!==p;++d){let g=n[d],m=g[f],x=g[h];g[h]=m,g[f]=x}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,d=e[u],p=--a,g=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[g.uuid]=u),e[u]=g,e.pop();for(let m=0,x=i;m!==x;++m){let M=n[m],b=M[u],y=M[p];M[f]=b,M[u]=y,M.pop()}}else{let u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,g=i;p!==g;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new en(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},hc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Js,endingEnd:Js};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case kf:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Jc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===kp;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Bp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=$s,i.endingEnd=$s):(e?i.endingStart=this.zeroSlopeAtStart?$s:Js:i.endingStart=ka,t?i.endingEnd=this.zeroSlopeAtEnd?$s:Js:i.endingEnd=ka),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},pv=new Float32Array(1),Xu=class extends hi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let g=t&&t._propertyBindings[f].binding.parsedPath;p=new cc(en.create(n,d,g),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new fo(new Float32Array(2),new Float32Array(2),1,pv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?rr.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Jc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new hc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?rr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},qu=class extends Xa{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Ur(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Yu=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},mv=0,Zu=class extends hi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:mv++}),this.name="",this.usage=$c,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Ju=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},ig=new ut,$u=class{constructor(e,t,n=0,i=1/0){this.ray=new Fs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,t=!0,n=[]){return fp(e,this,n,t),n.sort(sg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fp(e[i],this,n,t);return n.sort(sg),n}};function sg(s,e){return s.distance-e.distance}function fp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fp(r[a],e,t,!0)}}var Ku=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ju=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=bt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Qu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},ef=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},rg=new _e,uc=class{constructor(e=new _e(1/0,1/0),t=new _e(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ag=new U,au=new U,Da=new U,Na=new U,jd=new U,gv=new U,xv=new U,tf=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ag.subVectors(e,this.start),au.subVectors(this.end,this.start);let n=au.dot(au);if(n===0)return 0;let r=au.dot(ag)/n;return t&&(r=bt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=gv,n=xv){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Da.subVectors(c,o),Na.subVectors(h,l),jd.subVectors(o,l);let f=Da.dot(Da),u=Na.dot(Na),d=Na.dot(jd);if(f<=i&&u<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=i)r=0,a=d/u,a=bt(a,0,1);else{let p=Da.dot(jd);if(u<=i)a=0,r=bt(-p/f,0,1);else{let g=Da.dot(Na),m=f*u-g*g;m!==0?r=bt((g*d-p*u)/m,0,1):r=0,a=(g*r+d)/u,a<0?(a=0,r=bt(-p/f,0,1)):a>1&&(a=1,r=bt((g-p)/f,0,1))}}return t.copy(o).addScaledVector(Da,r),n.copy(l).addScaledVector(Na,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},og=new U,nf=class extends Jt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new vt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ye(i,3));let r=new Fn({fog:!1,toneMapped:!1});this.cone=new Ai(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),og.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(og),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Zs=new U,ou=new ut,Qd=new ut,sf=class extends Ai{constructor(e){let t=Mx(e),n=new vt,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ye(i,3)),n.setAttribute("color",new Ye(r,3));let a=new Fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new $e(255),l=new $e(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Qd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(ou.multiplyMatrices(Qd,o.matrixWorld),Zs.setFromMatrixPosition(ou),i.setXYZ(a,Zs.x,Zs.y,Zs.z),ou.multiplyMatrices(Qd,o.parent.matrixWorld),Zs.setFromMatrixPosition(ou),i.setXYZ(a+1,Zs.x,Zs.y,Zs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Mx(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Mx(s.children[t]));return e}var rf=class extends Kt{constructor(e,t,n){let i=new sr(t,4,2),r=new Zn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},_v=new U,lg=new $e,cg=new $e,af=class extends Jt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new oo(t);i.rotateY(Math.PI*.5),this.material=new Zn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new kt(a,3)),this.add(new Kt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");lg.copy(this.light.color),cg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?lg:cg;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(_v.setFromMatrixPosition(this.light.matrixWorld).negate())}},of=class extends Ai{constructor(e=10,t=10,n=4473924,i=8947848){n=new $e(n),i=new $e(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let g=u===r?n:i;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}let h=new vt;h.setAttribute("position",new Ye(l,3)),h.setAttribute("color",new Ye(c,3));let f=new Fn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},lf=class extends Ai{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new $e(r),a=new $e(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let g=f&1?r:a;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=e-e/n*f;for(let p=0;p<i;p++){let g=p/i*(Math.PI*2),m=Math.sin(g)*d,x=Math.cos(g)*d;o.push(m,0,x),l.push(u.r,u.g,u.b),g=(p+1)/i*(Math.PI*2),m=Math.sin(g)*d,x=Math.cos(g)*d,o.push(m,0,x),l.push(u.r,u.g,u.b)}}let c=new vt;c.setAttribute("position",new Ye(o,3)),c.setAttribute("color",new Ye(l,3));let h=new Fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},hg=new U,lu=new U,ug=new U,cf=class extends Jt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new vt;i.setAttribute("position",new Ye([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Fn({fog:!1,toneMapped:!1});this.lightPlane=new ji(i,r),this.add(this.lightPlane),i=new vt,i.setAttribute("position",new Ye([0,0,0,0,0,1],3)),this.targetLine=new ji(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),hg.setFromMatrixPosition(this.light.matrixWorld),lu.setFromMatrixPosition(this.light.target.matrixWorld),ug.subVectors(lu,hg),this.lightPlane.lookAt(lu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(lu),this.targetLine.scale.z=ug.length()}},cu=new U,_n=new $r,hf=class extends Ai{constructor(e){let t=new vt,n=new Fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,g){l(p),l(g)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Ye(i,3)),t.setAttribute("color",new Ye(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new $e(16755200),h=new $e(16711680),f=new $e(43775),u=new $e(16777215),d=new $e(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(_n.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ci)r=-1,a=1;else if(this.camera.coordinateSystem===Ks)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);wn("c",t,e,_n,0,0,r),wn("t",t,e,_n,0,0,a),wn("n1",t,e,_n,-n,-i,r),wn("n2",t,e,_n,n,-i,r),wn("n3",t,e,_n,-n,i,r),wn("n4",t,e,_n,n,i,r),wn("f1",t,e,_n,-n,-i,a),wn("f2",t,e,_n,n,-i,a),wn("f3",t,e,_n,-n,i,a),wn("f4",t,e,_n,n,i,a),wn("u1",t,e,_n,n*.7,i*1.1,r),wn("u2",t,e,_n,-n*.7,i*1.1,r),wn("u3",t,e,_n,0,i*2,r),wn("cf1",t,e,_n,-n,0,a),wn("cf2",t,e,_n,n,0,a),wn("cf3",t,e,_n,0,-i,a),wn("cf4",t,e,_n,0,i,a),wn("cn1",t,e,_n,-n,0,r),wn("cn2",t,e,_n,n,0,r),wn("cn3",t,e,_n,0,-i,r),wn("cn4",t,e,_n,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function wn(s,e,t,n,i,r,a){cu.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],cu.x,cu.y,cu.z)}}var hu=new Ln,uf=class extends Ai{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new vt;r.setIndex(new kt(n,1)),r.setAttribute("position",new kt(i,3)),super(r,new Fn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&hu.setFromObject(this.object),hu.isEmpty())return;let e=hu.min,t=hu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ff=class extends Ai{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new vt;r.setIndex(new kt(n,1)),r.setAttribute("position",new Ye(i,3)),super(r,new Fn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},df=class extends ji{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new vt;a.setAttribute("position",new Ye(r,3)),a.computeBoundingSphere(),super(a,new Fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new vt;l.setAttribute("position",new Ye(o,3)),l.computeBoundingSphere(),this.add(new Kt(l,new Zn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},fg=new U,uu,ep,pf=class extends Jt{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",uu===void 0&&(uu=new vt,uu.setAttribute("position",new Ye([0,0,0,0,1,0],3)),ep=new eo(.5,1,5,1),ep.translate(0,-.5,0)),this.position.copy(t),this.line=new ji(uu,new Fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Kt(ep,new Zn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{fg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(fg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},mf=class extends Ai{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new vt;i.setAttribute("position",new Ye(t,3)),i.setAttribute("color",new Ye(n,3));let r=new Fn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new $e,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},gf=class{constructor(){this.type="ShapePath",this.color=new $e,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new nr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],g=c[d];p.y>l.y!=g.y>l.y&&l.x<(g.x-p.x)*(l.y-p.y)/(g.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new _e);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let g=l[p],m=l[(p+1)%d];if(g.y>f!=m.y>f){let x=g.x+(f-g.y)*(m.x-g.x)/(m.y-g.y);u.push(x)}}return u.length>1&&(u.sort((p,g)=>p-g),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(qe('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Di.area(c);if(h===0)continue;let f=new uc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new _s;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new nr;h.curves=l.subPath.curves,c.holes.push(h)}return a}},xf=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ns=vv();function vv(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function yv(s){Math.abs(s)>65504&&qe("DataUtils.toHalfFloat(): Value out of range."),s=bt(s,-65504,65504),Ns.floatView[0]=s;let e=Ns.uint32View[0],t=e>>23&511;return Ns.baseTable[t]+((e&8388607)>>Ns.shiftTable[t])}function Mv(s){let e=s>>10;return Ns.uint32View[0]=Ns.mantissaTable[Ns.offsetTable[e]+(s&1023)]+Ns.exponentTable[e],Ns.floatView[0]}var _f=class{static toHalfFloat(e){return yv(e)}static fromHalfFloat(e){return Mv(e)}};function Sv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function bv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Tv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function qf(s,e,t,n){let i=wv(n);switch(t){case Bf:return s*e;case hr:return s*e/i.components*i.byteLength;case bo:return s*e/i.components*i.byteLength;case ks:return s*e*2/i.components*i.byteLength;case xc:return s*e*2/i.components*i.byteLength;case zf:return s*e*3/i.components*i.byteLength;case ti:return s*e*4/i.components*i.byteLength;case _c:return s*e*4/i.components*i.byteLength;case To:case wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:case Sc:return Math.max(s,16)*Math.max(e,8)/4;case vc:case Mc:return Math.max(s,8)*Math.max(e,8)/2;case bc:case Tc:case Ac:case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wc:case Co:case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case qc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ro:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wv(s){switch(s){case ii:case Nf:return{byteLength:1,components:1};case sa:case Uf:case zi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ci:case pc:case Gn:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var vf=class{static contain(e,t){return Sv(e,t)}static cover(e,t){return bv(e,t)}static fill(e){return Tv(e)}static getByteLength(e,t,n,i){return qf(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hx(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Av(s){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let g=u[d],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$v=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,my=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_y=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,My=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ty=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,DM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,NM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,UM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,XM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,YM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ZM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$M=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,KM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dt={alphahash_fragment:Ev,alphahash_pars_fragment:Cv,alphamap_fragment:Rv,alphamap_pars_fragment:Iv,alphatest_fragment:Pv,alphatest_pars_fragment:Lv,aomap_fragment:Dv,aomap_pars_fragment:Nv,batching_pars_vertex:Uv,batching_vertex:Fv,begin_vertex:Ov,beginnormal_vertex:Bv,bsdfs:zv,iridescence_fragment:kv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Vv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Wv,clipping_planes_vertex:Xv,color_fragment:qv,color_pars_fragment:Yv,color_pars_vertex:Zv,color_vertex:Jv,common:$v,defaultnormal_vertex:Kv,displacementmap_pars_vertex:jv,displacementmap_vertex:Qv,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:sy,envmap_common_pars_fragment:ry,envmap_pars_fragment:ay,envmap_pars_vertex:oy,envmap_physical_pars_fragment:_y,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:hy,fog_fragment:uy,fog_pars_fragment:fy,gradientmap_pars_fragment:dy,lightmap_pars_fragment:py,lights_lambert_fragment:my,lights_lambert_pars_fragment:gy,lights_pars_begin:xy,lights_toon_fragment:vy,lights_toon_pars_fragment:yy,lights_phong_fragment:My,lights_phong_pars_fragment:Sy,lights_physical_fragment:by,lights_physical_pars_fragment:Ty,lights_fragment_begin:wy,lights_fragment_maps:Ay,lights_fragment_end:Ey,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Iy,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Ly,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Fy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:By,morphinstance_vertex:zy,morphcolor_vertex:ky,morphnormal_vertex:Gy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Hy,normal_fragment_begin:Wy,normal_fragment_maps:Xy,normal_pars_fragment:qy,normal_pars_vertex:Yy,normal_vertex:Zy,normalmap_pars_fragment:Jy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Ky,clearcoat_pars_fragment:jy,iridescence_pars_fragment:Qy,opaque_fragment:eM,packing:tM,premultiplied_alpha_fragment:nM,project_vertex:iM,dithering_fragment:sM,dithering_pars_fragment:rM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:oM,shadowmap_pars_fragment:lM,shadowmap_pars_vertex:cM,shadowmap_vertex:hM,shadowmask_pars_fragment:uM,skinbase_vertex:fM,skinning_pars_vertex:dM,skinning_vertex:pM,skinnormal_vertex:mM,specularmap_fragment:gM,specularmap_pars_fragment:xM,tonemapping_fragment:_M,tonemapping_pars_fragment:vM,transmission_fragment:yM,transmission_pars_fragment:MM,uv_pars_fragment:SM,uv_pars_vertex:bM,uv_vertex:TM,worldpos_vertex:wM,background_vert:AM,background_frag:EM,backgroundCube_vert:CM,backgroundCube_frag:RM,cube_vert:IM,cube_frag:PM,depth_vert:LM,depth_frag:DM,distance_vert:NM,distance_frag:UM,equirect_vert:FM,equirect_frag:OM,linedashed_vert:BM,linedashed_frag:zM,meshbasic_vert:kM,meshbasic_frag:GM,meshlambert_vert:VM,meshlambert_frag:HM,meshmatcap_vert:WM,meshmatcap_frag:XM,meshnormal_vert:qM,meshnormal_frag:YM,meshphong_vert:ZM,meshphong_frag:JM,meshphysical_vert:$M,meshphysical_frag:KM,meshtoon_vert:jM,meshtoon_frag:QM,points_vert:eS,points_frag:tS,shadow_vert:nS,shadow_frag:iS,sprite_vert:sS,sprite_frag:rS},Lo=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ui(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:or});r.uniforms.tEquirect.value=t;let a=new Kt(i,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=rn),new Qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Jf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Kt(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=bx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $f(s,e,t){return new Lo(s,{minFilter:Bi,generateMipmaps:e,type:zi,colorSpace:Ga,depthBuffer:t})}function Do(s,e,t){return new di({name:s,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:On,blending:or,depthTest:!1,depthWrite:!1})}function Sx(s){return Do(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bx(s){return Do(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var aS=256,Tx=256,oS=512,om=class{constructor(e){this._cubeMapGenerator=new Jf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Kc(6/r),16),aS),o=Math.min(2*a,Tx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$f(a,!1,!1),n.texture.minFilter=rn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lS());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Oi||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Kc(i),Tx),oS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$f(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lS(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ke={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ss={basic:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:$n([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:$n([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new $e(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:$n([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:$n([Ke.points,Ke.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:$n([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:$n([Ke.common,Ke.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:$n([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:$n([Ke.sprite,Ke.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:$n([Ke.common,Ke.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:$n([Ke.lights,Ke.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};ss.physical={uniforms:$n([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var Yf={r:0,b:0,g:0},cS=new ut,Wx=new Et;Wx.set(-1,0,0,0,1,0,0,0,1);function hS(s,e,t,n,i,r){let a=new $e(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function g(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Oi||_===Ms||_===na||_===ia)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(C):T=e.get(T)}return T}function m(C){let T=C.background,_=d.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(C,_));let w=C.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==w){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new om(s)),_.renderTarget=p.fromTexture(T,w,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function x(C){let T=!1,_=g(C);_===null?b(a,o):_&&_.isColor&&(b(_,1),T=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(C,T){let _=g(T);_&&_.isCubeTexture?(c===void 0&&(c=new Kt(new ui(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ra(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cS.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wx),c.material.toneMapped=Ht.getTransfer(_.colorSpace)!==$t,(h!==_||f!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Kt(new Qi(2,2),new di({name:"BackgroundMaterial",uniforms:ra(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(_.colorSpace)!==$t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function b(C,T){C.getRGB(Yf,em(s)),t.buffers.color.setClear(Yf.r,Yf.g,Yf.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,b(a,o)},render:x,addToRenderList:M,dispose:y}}function uS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(G,Y,H,$,ie){let ue=!1,te=f(G,$,H,Y);r!==te&&(r=te,c(r.object)),ue=d(G,$,H,ie),ue&&p(G,$,H,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,y(G,Y,H,$),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return s.createVertexArray()}function c(G){return s.bindVertexArray(G)}function h(G){return s.deleteVertexArray(G)}function f(G,Y,H,$){let ie=$.wireframe===!0,ue=n[Y.id];ue===void 0&&(ue={},n[Y.id]=ue);let te=G.isInstancedMesh===!0?G.id:0,pe=ue[te];pe===void 0&&(pe={},ue[te]=pe);let he=pe[H.id];he===void 0&&(he={},pe[H.id]=he);let Q=he[ie];return Q===void 0&&(Q=u(l()),he[ie]=Q),Q}function u(G){let Y=[],H=[],$=[];for(let ie=0;ie<t;ie++)Y[ie]=0,H[ie]=0,$[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:H,attributeDivisors:$,object:G,attributes:{},index:null}}function d(G,Y,H,$){let ie=r.attributes,ue=Y.attributes,te=0,pe=H.getAttributes();for(let he in pe)if(pe[he].location>=0){let Pe=ie[he],je=ue[he];if(je===void 0&&(he==="instanceMatrix"&&G.instanceMatrix&&(je=G.instanceMatrix),he==="instanceColor"&&G.instanceColor&&(je=G.instanceColor)),Pe===void 0||Pe.attribute!==je||je&&Pe.data!==je.data)return!0;te++}return r.attributesNum!==te||r.index!==$}function p(G,Y,H,$){let ie={},ue=Y.attributes,te=0,pe=H.getAttributes();for(let he in pe)if(pe[he].location>=0){let Pe=ue[he];Pe===void 0&&(he==="instanceMatrix"&&G.instanceMatrix&&(Pe=G.instanceMatrix),he==="instanceColor"&&G.instanceColor&&(Pe=G.instanceColor));let je={};je.attribute=Pe,Pe&&Pe.data&&(je.data=Pe.data),ie[he]=je,te++}r.attributes=ie,r.attributesNum=te,r.index=$}function g(){let G=r.newAttributes;for(let Y=0,H=G.length;Y<H;Y++)G[Y]=0}function m(G){x(G,0)}function x(G,Y){let H=r.newAttributes,$=r.enabledAttributes,ie=r.attributeDivisors;H[G]=1,$[G]===0&&(s.enableVertexAttribArray(G),$[G]=1),ie[G]!==Y&&(s.vertexAttribDivisor(G,Y),ie[G]=Y)}function M(){let G=r.newAttributes,Y=r.enabledAttributes;for(let H=0,$=Y.length;H<$;H++)Y[H]!==G[H]&&(s.disableVertexAttribArray(H),Y[H]=0)}function b(G,Y,H,$,ie,ue,te){te===!0?s.vertexAttribIPointer(G,Y,H,ie,ue):s.vertexAttribPointer(G,Y,H,$,ie,ue)}function y(G,Y,H,$){g();let ie=$.attributes,ue=H.getAttributes(),te=Y.defaultAttributeValues;for(let pe in ue){let he=ue[pe];if(he.location>=0){let Q=ie[pe];if(Q===void 0&&(pe==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),pe==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),Q!==void 0){let Pe=Q.normalized,je=Q.itemSize,Tt=e.get(Q);if(Tt===void 0)continue;let de=Tt.buffer,Xe=Tt.type,st=Tt.bytesPerElement,ft=Xe===s.INT||Xe===s.UNSIGNED_INT||Q.gpuType===pc;if(Q.isInterleavedBufferAttribute){let We=Q.data,mt=We.isInterleavedBuffer===!0?We.stride:We.itemSize,Vt=Q.offset;if(We.isInstancedInterleavedBuffer||We.isInstancedBufferAttribute){for(let gt=0;gt<he.locationSize;gt++)x(he.location+gt,We.meshPerAttribute);G.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let gt=0;gt<he.locationSize;gt++)m(he.location+gt);s.bindBuffer(s.ARRAY_BUFFER,de);for(let gt=0;gt<he.locationSize;gt++)b(he.location+gt,je/he.locationSize,Xe,Pe,mt*st,(Vt+je/he.locationSize*gt)*st,ft)}else{if(Q.isInstancedBufferAttribute){for(let We=0;We<he.locationSize;We++)x(he.location+We,Q.meshPerAttribute);G.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let We=0;We<he.locationSize;We++)m(he.location+We);s.bindBuffer(s.ARRAY_BUFFER,de);for(let We=0;We<he.locationSize;We++)b(he.location+We,je/he.locationSize,Xe,Pe,je*st,je/he.locationSize*We*st,ft)}}else if(te!==void 0){let Pe=te[pe];if(Pe!==void 0)switch(Pe.length){case 2:s.vertexAttrib2fv(he.location,Pe);break;case 3:s.vertexAttrib3fv(he.location,Pe);break;case 4:s.vertexAttrib4fv(he.location,Pe);break;default:s.vertexAttrib1fv(he.location,Pe)}}}}M()}function C(){O();for(let G in n){let Y=n[G];for(let H in Y){let $=Y[H];for(let ie in $){let ue=$[ie];for(let te in ue)h(ue[te].object),delete ue[te];delete $[ie]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let Y=n[G.id];for(let H in Y){let $=Y[H];for(let ie in $){let ue=$[ie];for(let te in ue)h(ue[te].object),delete ue[te];delete $[ie]}}delete n[G.id]}function _(G){for(let Y in n){let H=n[Y];for(let $ in H){let ie=H[$];if(ie[G.id]===void 0)continue;let ue=ie[G.id];for(let te in ue)h(ue[te].object),delete ue[te];delete ie[G.id]}}}function w(G){for(let Y in n){let H=n[Y],$=G.isInstancedMesh===!0?G.id:0,ie=H[$];if(ie!==void 0){for(let ue in ie){let te=ie[ue];for(let pe in te)h(te[pe].object),delete te[pe];delete ie[ue]}delete H[$],Object.keys(H).length===0&&delete n[Y]}}}function O(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function fS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==ti&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Gn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:C,samples:T}}function pS(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Li,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,x=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,y=x.clippingState||null;l.value=y,y=h(p,u,b,d);for(let C=0;C!==b;++C)y[C]=t[C];x.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,y=d;b!==g;++b,y+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var wx=256,mS=3,gS=20,Xx=256,qx=16,xS=3,_S=new U,vS=new $e,eh=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=_S}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(vS));let m=new Qr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wx,Kc(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===Ms?this._setSize(e.image.length===0?wx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-mS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yS(),this._integrationMaterial=MS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qx);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function yS(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MS(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SS(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===na||d===ia)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Lo(p.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===na||d===ia,g=d===Oi||d===Ms;if(p||g){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new eh(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||g&&M&&l(M)?(n===null&&(n=new eh(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===na?u.mapping=Oi:d===ia&&(u.mapping=Ms),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function TS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&zn("WebGLRenderer: "+n+" extension not supported."),i}}}function wS(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=g!==null?g.count:m.count-1,b=m.count>=65535?Ya:qa,y=new b(Math.ceil(M/3)*6,1),C=y.array;if(g!==null){let _=g.array;x=g.version;for(let w=0,O=0;w<M;w+=3){let I=_[w+0],G=_[w+1],Y=_[w+2];C[O++]=I,C[O++]=G,C[O++]=G,C[O++]=Y,C[O++]=Y,C[O++]=I}}else{x=m.version;for(let _=0,w=0;_<M;_+=3){let O=_+0,I=_+1,G=_+2;C[w++]=O,C[w++]=I,C[w++]=I,C[w++]=G,C[w++]=G,C[w++]=O}}y.version=x;let T=r.get(p);T&&e.remove(T),r.set(p,y)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function AS(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let g=0;for(let m=0;m<d;m++)g+=u[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ES(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function CS(s,e,t){let n=new WeakMap,i=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*C*4*f),_=new Nr(T,y,C,f);_.type=Gn,_.needsUpdate=!0;let w=b*4;for(let I=0;I<f;I++){let G=m[I],Y=x[I],H=M[I],$=y*C*4*I;for(let ie=0;ie<G.count;ie++){let ue=ie*w;d===!0&&(i.fromBufferAttribute(G,ie),T[$+ue+0]=i.x,T[$+ue+1]=i.y,T[$+ue+2]=i.z,T[$+ue+3]=0),p===!0&&(i.fromBufferAttribute(Y,ie),T[$+ue+4]=i.x,T[$+ue+5]=i.y,T[$+ue+6]=i.z,T[$+ue+7]=0),g===!0&&(i.fromBufferAttribute(H,ie),T[$+ue+8]=i.x,T[$+ue+9]=i.y,T[$+ue+10]=i.z,T[$+ue+11]=H.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new _e(y,C)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function RS(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var IS={[Af]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[Rf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function PS(s,e,t,n,i,r){let a=new Yn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Kt(h,f),d=new Kr(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,M=null,b=[],y=!1,C=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let w=0;w<b.length;w++){let O=b[w];O.setSize&&O.setSize(T,_)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let _=a.width,w=a.height;b.length>0&&o===null&&(o=new Yn(_,w,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(_,w,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let O=i===!0&&b.some(I=>I.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new gs(_,w),r===!0&&(c.format=is,c.type=cr)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let I=0;I<b.length;I++){let G=b[I];G.setSize&&G.setSize(_,w),O&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===ns&&b.length===0)return!1;if(M=_,_!==null){let w=_.width,O=_.height;(a.width!==w||a.height!==O)&&this.setSize(w,O)}return y===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=ns,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=x,m=!0;let _=performance.now(),w=(_-C)/1e3;C=_;let O=a,I=o;for(let G=0;G<b.length;G++){let Y=b[G];Y.enabled!==!1&&(Y.render(T,I,O,w),Y.needsSwap!==!1&&(O=I,I=I===o?l:o))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,f.defines={},Ht.getTransfer(p)===$t&&(f.defines.SRGB_TRANSFER="");let G=IS[g];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(M),T.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Yx=new vn,Zx=new gs(1,1),Jx=new ja(1),$x=new Nr,Kx=new Ur,jx=new tr,Ax=[],Ex=[],Cx=new Float32Array(16),Rx=new Float32Array(9),Ix=new Float32Array(4);function No(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ax[i];if(r===void 0&&(r=new Float32Array(i),Ax[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Kf(s,e){let t=Ex[e];t===void 0&&(t=new Int32Array(e),Ex[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function LS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function DS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2fv(this.addr,e),Nn(t,e)}}function NS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;s.uniform3fv(this.addr,e),Nn(t,e)}}function US(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4fv(this.addr,e),Nn(t,e)}}function FS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Ix.set(n),s.uniformMatrix2fv(this.addr,!1,Ix),Nn(t,n)}}function OS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Rx.set(n),s.uniformMatrix3fv(this.addr,!1,Rx),Nn(t,n)}}function BS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Cx.set(n),s.uniformMatrix4fv(this.addr,!1,Cx),Nn(t,n)}}function zS(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function kS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2iv(this.addr,e),Nn(t,e)}}function GS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3iv(this.addr,e),Nn(t,e)}}function VS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4iv(this.addr,e),Nn(t,e)}}function HS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function WS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2uiv(this.addr,e),Nn(t,e)}}function XS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3uiv(this.addr,e),Nn(t,e)}}function qS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4uiv(this.addr,e),Nn(t,e)}}function jf(s){return s.version===0&&(s.compareFunction=Hf,s.needsUpdate=!0),s}function YS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jf(Zx):r=Yx,t.setTexture2D(e||r,i)}function ZS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kx,i)}function JS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jf(Jx):r=jx,t.setTextureCube(e||r,i)}function $S(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$x,i)}function KS(s){switch(s){case 5126:return LS;case 35664:return DS;case 35665:return NS;case 35666:return US;case 35674:return FS;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return zS;case 35667:case 35671:return kS;case 35668:case 35672:return GS;case 35669:case 35673:return VS;case 5125:return HS;case 36294:return WS;case 36295:return XS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return YS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return $S}}function jS(s,e){s.uniform1fv(this.addr,e)}function QS(s,e){let t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function eb(s,e){let t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function tb(s,e){let t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function nb(s,e){let t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ib(s,e){let t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function sb(s,e){let t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function rb(s,e){s.uniform1iv(this.addr,e)}function ab(s,e){s.uniform2iv(this.addr,e)}function ob(s,e){s.uniform3iv(this.addr,e)}function lb(s,e){s.uniform4iv(this.addr,e)}function cb(s,e){s.uniform1uiv(this.addr,e)}function hb(s,e){s.uniform2uiv(this.addr,e)}function ub(s,e){s.uniform3uiv(this.addr,e)}function fb(s,e){s.uniform4uiv(this.addr,e)}function db(s,e,t){let n=this.cache,i=e.length,r=Kf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=jf(Zx):a=Yx;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function pb(s,e,t){let n=this.cache,i=e.length,r=Kf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Kx,r[a])}function mb(s,e,t){let n=this.cache,i=e.length,r=Kf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=jf(Jx):a=jx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function gb(s,e,t){let n=this.cache,i=e.length,r=Kf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Nn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||$x,r[a])}function xb(s){switch(s){case 5126:return jS;case 35664:return QS;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}var lm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=KS(t.type)}},cm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xb(t.type)}},hm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},rm=/(\w+)(\])?(\[|\.)?/g;function Px(s,e){s.seq.push(e),s.map[e.id]=e}function _b(s,e,t){let n=s.name,i=n.length;for(rm.lastIndex=0;;){let r=rm.exec(n),a=rm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Px(t,c===void 0?new lm(o,s,e):new cm(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new hm(o),Px(t,f)),t=f}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_b(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Lx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var vb=37297,yb=0;function Mb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dx=new Et;function Sb(s){Ht._getMatrix(Dx,Ht.workingColorSpace,s);let e=`mat3( ${Dx.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Nx(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mb(s.getShaderSource(e),o)}else return r}function bb(s,e){let t=Sb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tb={[Af]:"Linear",[Ef]:"Reinhard",[Cf]:"Cineon",[Rf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[If]:"Custom"};function wb(s,e){let t=Tb[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zf=new U;function Ab(){Ht.getLuminanceCoefficients(Zf);let s=Zf.x.toFixed(4),e=Zf.y.toFixed(4),t=Zf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qc).join(`
`)}function Cb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qc(s){return s!==""}function Ux(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function um(s){return s.replace(Ib,Pb)}function Pb(s,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return um(t)}var Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ox(s){return s.replace(Lb,Db)}function Db(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bx(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Nb={[yo]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function Ub(s){return Nb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fb={[Ms]:"ENVMAP_MODE_REFRACTION"};function Ob(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bb={[Mo]:"ENVMAP_BLENDING_MULTIPLY",[Up]:"ENVMAP_BLENDING_MIX",[Fp]:"ENVMAP_BLENDING_ADD"};function zb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bb[s.combine]||"ENVMAP_BLENDING_NONE"}function kb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ub(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ob(t),f=zb(t),u=Eb(t),d=Cb(r),p=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qc).join(`
`),m.length>0&&(m+=`
`)):(g=[Bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qc).join(`
`),m=[Bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Dt.tonemapping_pars_fragment:"",t.toneMapping!==ns?wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Ab(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qc).join(`
`)),a=um(a),a=Ux(a,t),a=Fx(a,t),o=um(o),o=Ux(o,t),o=Fx(o,t),a=Ox(a),o=Ox(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+g+a,b=x+m+o,y=Lx(i,i.VERTEX_SHADER,M),C=Lx(i,i.FRAGMENT_SHADER,b);i.attachShader(p,y),i.attachShader(p,C),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(I){if(s.debug.checkShaderErrors){let G=i.getProgramInfoLog(p)||"",Y=i.getShaderInfoLog(y)||"",H=i.getShaderInfoLog(C)||"",$=G.trim(),ie=Y.trim(),ue=H.trim(),te=!0,pe=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,C);else{let he=Nx(i,y,"vertex"),Q=Nx(i,C,"fragment");ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+he+`
`+Q)}else $!==""?qe("WebGLProgram: Program Info Log:",$):(ie===""||ue==="")&&(pe=!1);pe&&(I.diagnostics={runnable:te,programLog:$,vertexShader:{log:ie,prefix:g},fragmentShader:{log:ue,prefix:m}})}i.deleteShader(y),i.deleteShader(C),_=new Po(i,p),w=Rb(i,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(p,vb)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=C,this}var Gb=0,fm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dm(e),t.set(e,n)),n}},dm=class{constructor(e){this.id=Gb++,this.code=e,this.usedTimes=0}};function Vb(s){return s===ks||s===Co||s===Ro}function Hb(s,e,t,n,i,r){let a=new Fr,o=new fm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,O,I,G,Y){let H=I.fog,$=G.geometry,ie=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,te=e.get(_.envMap||ie,ue),pe=u[_.type],he=n.precision;_.precision!==null&&(he=n.getMaxPrecision(_.precision),he!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",he,"instead."));let Q=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=Q!==void 0?Q.length:0,je=0;$.morphAttributes.position!==void 0&&(je=1),$.morphAttributes.normal!==void 0&&(je=2),$.morphAttributes.color!==void 0&&(je=3);let Tt,de,Xe,st;if(pe){let He=ss[pe];Tt=He.vertexShader,de=He.fragmentShader}else{Tt=_.vertexShader,de=_.fragmentShader;let He=o.getVertexShaderStage(_),Rt=o.getFragmentShaderStage(_);o.update(_,He,Rt),Xe=He.id,st=Rt.id}let ft=s.getRenderTarget(),We=s.state.buffers.depth.getReversed(),mt=G.isInstancedMesh===!0,Vt=G.isBatchedMesh===!0,gt=!!_.map,Pt=!!_.matcap,_t=!!te,ge=_t&&te.isPMREMTexture===!0,Te=!!_.aoMap,Ce=!!_.lightMap,Qe=!!_.bumpMap&&_.wireframe===!1,Ge=!!_.normalMap,At=!!_.displacementMap,lt=!!_.emissiveMap,Nt=!!_.metalnessMap,xt=!!_.roughnessMap,Ct=_.anisotropy>0,W=_.clearcoat>0,ln=_.diffuseRoughness>0,Ut=_.dispersion>0,wt=_.retroreflectivity>0,be=_.iridescence>0,on=_.sheen>0,rt=_.transmission>0,dt=Ct&&!!_.anisotropyMap,L=W&&!!_.clearcoatMap,A=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,ye=ln&&!!_.diffuseRoughnessMap,me=be&&!!_.iridescenceMap,Ie=be&&!!_.iridescenceThicknessMap,Ne=on&&!!_.sheenColorMap,J=on&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Ue=!!_.specularColorMap,tt=!!_.specularIntensityMap,B=rt&&!!_.transmissionMap,fe=rt&&!!_.thicknessMap,ve=!!_.gradientMap,Re=!!_.alphaMap,Ve=_.alphaTest>0,Fe=!!_.alphaHash,yt=!!_.extensions,Se=ns;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Lt=ge?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,nt={shaderID:pe,shaderType:_.type,shaderName:_.name,vertexShader:Tt,fragmentShader:de,defines:_.defines,customVertexShaderID:Xe,customFragmentShaderID:st,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:he,batching:Vt,batchingColor:Vt&&G._colorsTexture!==null,instancing:mt,instancingColor:mt&&G.instanceColor!==null,instancingMorph:mt&&G.morphTexture!==null,outputColorSpace:ft===null?s.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:gt,matcap:Pt,envMap:_t,envMapMode:_t&&te.mapping,envMapPMREM:ge,envMapMaxLod:ge?Lt.length-1:null,envMapSize:ge?Lt[0].width:null,aoMap:Te,lightMap:Ce,bumpMap:Qe,normalMap:Ge,displacementMap:At,emissiveMap:lt,normalMapObjectSpace:Ge&&_.normalMapType===Vp,normalMapTangentSpace:Ge&&_.normalMapType===Ss,packedNormalMap:Ge&&_.normalMapType===Ss&&Vb(_.normalMap.format),metalnessMap:Nt,roughnessMap:xt,anisotropy:Ct,anisotropyMap:dt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:ln,diffuseRoughnessMap:ye,dispersion:Ut,retroreflection:wt,iridescence:be,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:on,sheenColorMap:Ne,sheenRoughnessMap:J,specularMap:ce,specularColorMap:Ue,specularIntensityMap:tt,transmission:rt,transmissionMap:B,thicknessMap:fe,gradientMap:ve,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ve,alphaHash:Fe,combine:_.combine,mapUv:gt&&d(_.map.channel),aoMapUv:Te&&d(_.aoMap.channel),lightMapUv:Ce&&d(_.lightMap.channel),bumpMapUv:Qe&&d(_.bumpMap.channel),normalMapUv:Ge&&d(_.normalMap.channel),displacementMapUv:At&&d(_.displacementMap.channel),emissiveMapUv:lt&&d(_.emissiveMap.channel),metalnessMapUv:Nt&&d(_.metalnessMap.channel),roughnessMapUv:xt&&d(_.roughnessMap.channel),anisotropyMapUv:dt&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:ce&&d(_.specularMap.channel),specularColorMapUv:Ue&&d(_.specularColorMap.channel),specularIntensityMapUv:tt&&d(_.specularIntensityMap.channel),transmissionMapUv:B&&d(_.transmissionMap.channel),thicknessMapUv:fe&&d(_.thicknessMap.channel),alphaMapUv:Re&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ge||Ct),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(gt||Re),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&Ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:We,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:je,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:gt&&_.map.isVideoTexture===!0&&Ht.getTransfer(_.map.colorSpace)===$t,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(_.emissiveMap.colorSpace)===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function g(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)w.push(O),w.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(m(w,_),x(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=u[_.type],O;if(w){let I=ss[w];O=tm.clone(I.uniforms)}else O=_.uniforms;return O}function b(_,w){let O=h.get(w);return O!==void 0?++O.usedTimes:(O=new kb(s,w,_,i),c.push(O),h.set(w,O)),O}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:M,acquireProgram:b,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:T}}function Wb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Xb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function zx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,g,m,x){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},s[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=g,M.renderOrder=u.renderOrder,M.z=m,M.group=x),e++,M}function l(u,d,p,g,m,x,M){M.reversedDepth===!0&&(m=-m);let b=o(u,d,p,g,m,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(u,d,p,g,m,x){let M=o(u,d,p,g,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Xb),n.length>1&&n.sort(d||zx),i.length>1&&i.sort(d||zx)}function f(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function qb(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new kx,s.set(n,[a])):i>=r.length?(a=new kx,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Yb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function Zb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Jb=0;function $b(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Kb(s){let e=new Yb,t=Zb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new ut,a=new ut;function o(c){let h=0,f=0,u=0,d=0,p=0,g=0,m=0,x=0,M=0,b=0,y=0,C=0,T=0,_=0,w=0,O=0;c.sort($b);for(let G=0,Y=c.length;G<Y;G++){let H=c[G],$=H.color,ie=H.intensity,ue=H.distance,te=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===ks?te=H.shadow.map.texture:te=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=$.r*ie,f+=$.g*ie,u+=$.b*ie;else if(H.isSunLight){let pe=e.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let he=H.shadow,Q=t.get(H);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize.copy(he.mapSize).multiply(he.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=te;let Pe=he.getViewportCount();for(let je=0;je<Pe;je++)n.sunShadowMatrix[g+je]=he.getMatrix(je),n.sunShadowCascade[g+je]=he._cascadeData[je];g+=Pe,p++}n.sun[d]=pe,d++}else if(H.isDirectionalLight){let pe=e.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let he=H.shadow,Q=t.get(H);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=H.shadow.matrix,C++}n.directional[m]=pe,m++}else if(H.isSpotLight){let pe=e.get(H);pe.position.setFromMatrixPosition(H.matrixWorld),pe.color.copy($).multiplyScalar(ie),pe.distance=ue,pe.coneCos=Math.cos(H.angle),pe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),pe.decay=H.decay,n.spot[M]=pe;let he=H.shadow;if(H.map&&(n.spotLightMap[w]=H.map,w++,he.updateMatrices(H),H.castShadow&&O++),n.spotLightMatrix[M]=he.matrix,H.castShadow){let Q=t.get(H);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=te,_++}M++}else if(H.isRectAreaLight){let pe=e.get(H);pe.color.copy($).multiplyScalar(ie),pe.halfWidth.set(H.width*.5,0,0),pe.halfHeight.set(0,H.height*.5,0),n.rectArea[b]=pe,b++}else if(H.isPointLight){let pe=e.get(H);if(pe.color.copy(H.color).multiplyScalar(H.intensity),pe.distance=H.distance,pe.decay=H.decay,H.castShadow){let he=H.shadow,Q=t.get(H);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,Q.shadowCameraNear=he.camera.near,Q.shadowCameraFar=he.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=H.shadow.matrix,T++}n.point[x]=pe,x++}else if(H.isHemisphereLight){let pe=e.get(H);pe.skyColor.copy(H.color).multiplyScalar(ie),pe.groundColor.copy(H.groundColor).multiplyScalar(ie),n.hemi[y]=pe,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==M||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-O,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=O,I.sunLength=d,I.directionalLength=m,I.pointLength=x,I.spotLength=M,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=w,n.version=Jb++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),u++}else if(y.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let C=n.rectArea[g];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Gx(s){let e=new Kb(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Gx(s),e.set(i,[o])):r>=a.length?(o=new Gx(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],n2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Vx=new ut,jc=new U,am=new U;function i2(s,e,t){let n=new ms,i=new _e,r=new _e,a=new Yt,o=new ho,l=new uo,c={},h=t.maxTextureSize,f={[ts]:On,[On]:ts,[Jn]:Jn},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Qb,fragmentShader:e2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let x=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===gp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let O=s.getRenderTarget(),I=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(or),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let H=x!==this.type;H&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ie=>ie.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ie=T.length;$<ie;$++){let ue=T[$],te=ue.shadow;if(te===void 0){qe("WebGLShadowMap:",ue,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;i.copy(te.mapSize);let pe=te.getFrameExtents();i.multiply(pe),r.copy(te.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/pe.x),i.x=r.x*pe.x,te.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/pe.y),i.y=r.y*pe.y,te.mapSize.y=r.y));let he=s.state.buffers.depth.getReversed();if(te.camera._reversedDepth=he,te.map===null||H===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===ea){if(ue.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new Yn(i.x,i.y,{format:ks,type:zi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),te.map.texture.name=ue.name+".shadowMap",te.map.depthTexture=new gs(i.x,i.y,Gn),te.map.depthTexture.name=ue.name+".shadowMapDepth",te.map.depthTexture.format=Ki,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=an,te.map.depthTexture.magFilter=an}else ue.isPointLight?(te.map=new Lo(i.x),te.map.depthTexture=new ja(i.x,Ci)):(te.map=new Yn(i.x,i.y),te.map.depthTexture=new gs(i.x,i.y,Ci)),te.map.depthTexture.name=ue.name+".shadowMap",te.map.depthTexture.format=Ki,this.type===yo?(te.map.depthTexture.compareFunction=he?Vf:Gf,te.map.depthTexture.minFilter=rn,te.map.depthTexture.magFilter=rn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=an,te.map.depthTexture.magFilter=an);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==i.x||te.map.height!==i.y)&&te.map.setSize(i.x,i.y);let Q=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();ue.isPointLight!==!0&&te.updateMatrices(ue,w);let Pe=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:w.layers;for(let je=0;je<Q;je++){let Tt=te.getCamera(je);if(ue.isPointLight){let de=te.camera,Xe=te.matrix,st=ue.distance||de.far;st!==de.far&&(de.far=st,de.updateProjectionMatrix()),jc.setFromMatrixPosition(ue.matrixWorld),de.position.copy(jc),am.copy(de.position),am.add(t2[je]),de.up.copy(n2[je]),de.lookAt(am),de.updateMatrixWorld(),Xe.makeTranslation(-jc.x,-jc.y,-jc.z),Vx.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Vx,de.coordinateSystem,de.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)s.setRenderTarget(te.map,je),s.clear();else{je===0&&(s.setRenderTarget(te.map),s.clear());let de=te.getViewport(je);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),Y.viewport(a)}n=te.getFrustum(je),y(_,w,Tt,ue,Pe,this.type)}te.isPointLightShadow!==!0&&this.type===ea&&M(te,w),te.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(O,I,G)};function M(T,_){let w=e.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yn(i.x,i.y,{format:ks,type:zi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,d,g,null)}function b(T,_,w,O){let I=null,G=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)I=G;else if(I=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=I.uuid,H=_.uuid,$=c[Y];$===void 0&&($={},c[Y]=$);let ie=$[H];ie===void 0&&(ie=I.clone(),$[H]=ie,_.addEventListener("dispose",C)),I=ie}if(I.visible=_.visible,I.wireframe=_.wireframe,O===ea?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Y=s.properties.get(I);Y.light=w}return I}function y(T,_,w,O,I,G){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===ea)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let $=e.update(T),ie=T.material;if(Array.isArray(ie)){let ue=$.groups;for(let te=0,pe=ue.length;te<pe;te++){let he=ue[te],Q=ie[he.materialIndex];if(Q&&Q.visible){let Pe=b(T,Q,O,G);T.onBeforeShadow(s,T,_,w,$,Pe,he),s.renderBufferDirect(w,null,$,Pe,T,he),T.onAfterShadow(s,T,_,w,$,Pe,he)}}}else if(ie.visible){let ue=b(T,ie,O,G);T.onBeforeShadow(s,T,_,w,$,ue,null),s.renderBufferDirect(w,null,$,ue,T,null),T.onAfterShadow(s,T,_,w,$,ue,null)}}let H=T.children;for(let $=0,ie=H.length;$<ie;$++)y(H[$],_,w,O,I,G)}function C(T){T.target.removeEventListener("dispose",C);for(let w in c){let O=c[w],I=T.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function s2(s,e){function t(){let B=!1,fe=new Yt,ve=null,Re=new Yt(0,0,0,0);return{setMask:function(Ve){ve!==Ve&&!B&&(s.colorMask(Ve,Ve,Ve,Ve),ve=Ve)},setLocked:function(Ve){B=Ve},setClear:function(Ve,Fe,yt,Se,Lt){Lt===!0&&(Ve*=Se,Fe*=Se,yt*=Se),fe.set(Ve,Fe,yt,Se),Re.equals(fe)===!1&&(s.clearColor(Ve,Fe,yt,Se),Re.copy(fe))},reset:function(){B=!1,ve=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,ve=null,Re=null,Ve=null;return{setReversed:function(Fe){if(fe!==Fe){let yt=e.get("EXT_clip_control");Fe?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),fe=Fe;let Se=Ve;Ve=null,this.setClear(Se)}},getReversed:function(){return fe},setTest:function(Fe){Fe?We(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(Fe){ve!==Fe&&!B&&(s.depthMask(Fe),ve=Fe)},setFunc:function(Fe){if(fe&&(Fe=ux[Fe]),Re!==Fe){switch(Fe){case al:s.depthFunc(s.NEVER);break;case Ir:s.depthFunc(s.ALWAYS);break;case Pr:s.depthFunc(s.LESS);break;case Lr:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case ll:s.depthFunc(s.GEQUAL);break;case cl:s.depthFunc(s.GREATER);break;case hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Re=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Ve!==Fe&&(Ve=Fe,fe&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){B=!1,ve=null,Re=null,Ve=null,fe=!1}}}function i(){let B=!1,fe=null,ve=null,Re=null,Ve=null,Fe=null,yt=null,Se=null,Lt=null;return{setTest:function(nt){B||(nt?We(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(nt){fe!==nt&&!B&&(s.stencilMask(nt),fe=nt)},setFunc:function(nt,He,Rt){(ve!==nt||Re!==He||Ve!==Rt)&&(s.stencilFunc(nt,He,Rt),ve=nt,Re=He,Ve=Rt)},setOp:function(nt,He,Rt){(Fe!==nt||yt!==He||Se!==Rt)&&(s.stencilOp(nt,He,Rt),Fe=nt,yt=He,Se=Rt)},setLocked:function(nt){B=nt},setClear:function(nt){Lt!==nt&&(s.clearStencil(nt),Lt=nt)},reset:function(){B=!1,fe=null,ve=null,Re=null,Ve=null,Fe=null,yt=null,Se=null,Lt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,m=!1,x=null,M=null,b=null,y=null,C=null,T=null,_=null,w=new $e(0,0,0),O=0,I=!1,G=null,Y=null,H=null,$=null,ie=null,ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,pe=0,he=s.getParameter(s.VERSION);he.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(he)[1]),te=pe>=1):he.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),te=pe>=2);let Q=null,Pe={},je=s.getParameter(s.SCISSOR_BOX),Tt=s.getParameter(s.VIEWPORT),de=new Yt().fromArray(je),Xe=new Yt().fromArray(Tt);function st(B,fe,ve,Re){let Ve=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(B,Fe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<ve;yt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Ve):s.texImage2D(fe+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ve);return Fe}let ft={};ft[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),We(s.DEPTH_TEST),a.setFunc(Lr),Ge(!1),At(yf),We(s.CULL_FACE),Ce(or);function We(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function mt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Vt(B,fe){return B===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===fe&&u[s.READ_FRAMEBUFFER]===fe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,fe),u[s.DRAW_FRAMEBUFFER]=fe,u[s.READ_FRAMEBUFFER]=fe,!0):u[B]===fe?!1:(s.bindFramebuffer(B,fe),u[B]=fe,!0)}function gt(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),u[B]||null}function Pt(B,fe){let ve=p,Re=!1;if(B){ve=d.get(fe),ve===void 0&&(ve=[],d.set(fe,ve));let Ve=B.textures;if(ve.length!==Ve.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,yt=Ve.length;Fe<yt;Fe++)ve[Fe]=s.COLOR_ATTACHMENT0+Fe;ve.length=Ve.length,Re=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Re=!0);Re&&s.drawBuffers(ve)}function _t(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let ge={[lr]:s.FUNC_ADD,[_p]:s.FUNC_SUBTRACT,[vp]:s.FUNC_REVERSE_SUBTRACT};ge[yp]=s.MIN,ge[Mp]=s.MAX;let Te={[Sp]:s.ZERO,[bp]:s.ONE,[Tp]:s.SRC_COLOR,[Tf]:s.SRC_ALPHA,[Ip]:s.SRC_ALPHA_SATURATE,[Cp]:s.DST_COLOR,[Ap]:s.DST_ALPHA,[wp]:s.ONE_MINUS_SRC_COLOR,[wf]:s.ONE_MINUS_SRC_ALPHA,[Rp]:s.ONE_MINUS_DST_COLOR,[Ep]:s.ONE_MINUS_DST_ALPHA,[Pp]:s.CONSTANT_COLOR,[Lp]:s.ONE_MINUS_CONSTANT_COLOR,[Dp]:s.CONSTANT_ALPHA,[Np]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(B,fe,ve,Re,Ve,Fe,yt,Se,Lt,nt){if(B===or){m===!0&&(mt(s.BLEND),m=!1);return}if(m===!1&&(We(s.BLEND),m=!0),B!==xp){if(B!==x||nt!==I){if((M!==lr||C!==lr)&&(s.blendEquation(s.FUNC_ADD),M=lr,C=lr),nt)switch(B){case ta:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mf:s.blendFunc(s.ONE,s.ONE);break;case Sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ct("WebGLState: Invalid blending: ",B);break}else switch(B){case ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sf:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",B);break}b=null,y=null,T=null,_=null,w.set(0,0,0),O=0,x=B,I=nt}return}Ve=Ve||fe,Fe=Fe||ve,yt=yt||Re,(fe!==M||Ve!==C)&&(s.blendEquationSeparate(ge[fe],ge[Ve]),M=fe,C=Ve),(ve!==b||Re!==y||Fe!==T||yt!==_)&&(s.blendFuncSeparate(Te[ve],Te[Re],Te[Fe],Te[yt]),b=ve,y=Re,T=Fe,_=yt),(Se.equals(w)===!1||Lt!==O)&&(s.blendColor(Se.r,Se.g,Se.b,Lt),w.copy(Se),O=Lt),x=B,I=!1}function Qe(B,fe){B.side===Jn?mt(s.CULL_FACE):We(s.CULL_FACE);let ve=B.side===On;fe&&(ve=!ve),Ge(ve),B.blending===ta&&B.transparent===!1?Ce(or):Ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?We(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(B){G!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),G=B)}function At(B){B!==pp?(We(s.CULL_FACE),B!==Y&&(B===yf?s.cullFace(s.BACK):B===mp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),Y=B}function lt(B){B!==H&&(te&&s.lineWidth(B),H=B)}function Nt(B,fe,ve){B?(We(s.POLYGON_OFFSET_FILL),($!==fe||ie!==ve)&&($=fe,ie=ve,a.getReversed()&&(fe=-fe,ve=-ve),s.polygonOffset(fe,ve))):mt(s.POLYGON_OFFSET_FILL)}function xt(B){B?We(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function Ct(B){B===void 0&&(B=s.TEXTURE0+ue-1),Q!==B&&(s.activeTexture(B),Q=B)}function W(B,fe,ve){ve===void 0&&(Q===null?ve=s.TEXTURE0+ue-1:ve=Q);let Re=Pe[ve];Re===void 0&&(Re={type:void 0,texture:void 0},Pe[ve]=Re),(Re.type!==B||Re.texture!==fe)&&(Q!==ve&&(s.activeTexture(ve),Q=ve),s.bindTexture(B,fe||ft[B]),Re.type=B,Re.texture=fe)}function ln(){let B=Pe[Q];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ut(){try{s.compressedTexImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function wt(){try{s.compressedTexImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function be(){try{s.texSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function on(){try{s.texSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function L(){try{s.texStorage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function A(){try{s.texStorage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function ye(){try{s.texImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function me(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function Ie(B,fe){f[B]!==fe&&(s.pixelStorei(B,fe),f[B]=fe)}function Ne(B){de.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),de.copy(B))}function J(B){Xe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Xe.copy(B))}function ce(B,fe){let ve=c.get(fe);ve===void 0&&(ve=new WeakMap,c.set(fe,ve));let Re=ve.get(B);Re===void 0&&(Re=s.getUniformBlockIndex(fe,B.name),s.uniformBlockBinding(fe,Re,Re),ve.set(B,Re))}function Ue(B,fe,ve){let Ve=c.get(fe).get(B);l[Ve]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ve,ve),l[Ve]=ve)}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,Pe={},u={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,M=null,b=null,y=null,C=null,T=null,_=null,w=new $e(0,0,0),O=0,I=!1,G=null,Y=null,H=null,$=null,ie=null,de.set(0,0,s.canvas.width,s.canvas.height),Xe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:We,disable:mt,bindFramebuffer:Vt,getBoundFramebuffer:gt,drawBuffers:Pt,useProgram:_t,setBlending:Ce,setMaterial:Qe,setFlipSided:Ge,setCullFace:At,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:xt,activeTexture:Ct,bindTexture:W,unbindTexture:ln,compressedTexImage2D:Ut,compressedTexImage3D:wt,texImage2D:K,texImage3D:ye,pixelStorei:Ie,getParameter:me,updateUBOMapping:ce,uniformBlockBinding:Ue,texStorage2D:L,texStorage3D:A,texSubImage2D:be,texSubImage3D:on,compressedTexSubImage2D:rt,compressedTexSubImage3D:dt,scissor:Ne,viewport:J,reset:tt}}function r2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):Ha("canvas")}function M(L,A,K){let ye=1,me=dt(L);if((me.width>K||me.height>K)&&(ye=K/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ie=Math.floor(ye*me.width),Ne=Math.floor(ye*me.height);u===void 0&&(u=x(Ie,Ne));let J=A?x(Ie,Ne):u;return J.width=Ie,J.height=Ne,J.getContext("2d").drawImage(L,0,0,Ie,Ne),qe("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+Ne+")."),J}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function b(L){return L.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){s.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(L,A,K,ye,me,Ie=!1){if(L!==null){if(s[L]!==void 0)return s[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ne;ye&&(Ne=e.get("EXT_texture_norm16"),Ne||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===s.RED&&(K===s.FLOAT&&(J=s.R32F),K===s.HALF_FLOAT&&(J=s.R16F),K===s.UNSIGNED_BYTE&&(J=s.R8),K===s.UNSIGNED_SHORT&&Ne&&(J=Ne.R16_EXT),K===s.SHORT&&Ne&&(J=Ne.R16_SNORM_EXT)),A===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(J=s.R8UI),K===s.UNSIGNED_SHORT&&(J=s.R16UI),K===s.UNSIGNED_INT&&(J=s.R32UI),K===s.BYTE&&(J=s.R8I),K===s.SHORT&&(J=s.R16I),K===s.INT&&(J=s.R32I)),A===s.RG&&(K===s.FLOAT&&(J=s.RG32F),K===s.HALF_FLOAT&&(J=s.RG16F),K===s.UNSIGNED_BYTE&&(J=s.RG8),K===s.UNSIGNED_SHORT&&Ne&&(J=Ne.RG16_EXT),K===s.SHORT&&Ne&&(J=Ne.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(J=s.RG8UI),K===s.UNSIGNED_SHORT&&(J=s.RG16UI),K===s.UNSIGNED_INT&&(J=s.RG32UI),K===s.BYTE&&(J=s.RG8I),K===s.SHORT&&(J=s.RG16I),K===s.INT&&(J=s.RG32I)),A===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(J=s.RGB8UI),K===s.UNSIGNED_SHORT&&(J=s.RGB16UI),K===s.UNSIGNED_INT&&(J=s.RGB32UI),K===s.BYTE&&(J=s.RGB8I),K===s.SHORT&&(J=s.RGB16I),K===s.INT&&(J=s.RGB32I)),A===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),K===s.UNSIGNED_INT&&(J=s.RGBA32UI),K===s.BYTE&&(J=s.RGBA8I),K===s.SHORT&&(J=s.RGBA16I),K===s.INT&&(J=s.RGBA32I)),A===s.RGB&&(K===s.UNSIGNED_SHORT&&Ne&&(J=Ne.RGB16_EXT),K===s.SHORT&&Ne&&(J=Ne.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),A===s.RGBA){let ce=Ie?Va:Ht.getTransfer(me);K===s.FLOAT&&(J=s.RGBA32F),K===s.HALF_FLOAT&&(J=s.RGBA16F),K===s.UNSIGNED_BYTE&&(J=ce===$t?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ne&&(J=Ne.RGBA16_EXT),K===s.SHORT&&Ne&&(J=Ne.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(L,A){let K;return L?A===null||A===Ci||A===cr?K=s.DEPTH24_STENCIL8:A===Gn?K=s.DEPTH32F_STENCIL8:A===sa&&(K=s.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ci||A===cr?K=s.DEPTH_COMPONENT24:A===Gn?K=s.DEPTH_COMPONENT32F:A===sa&&(K=s.DEPTH_COMPONENT16),K}function w(L,A){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==an&&L.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function O(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),g.register(L,A,A)}function I(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function G(L){H(L.target)}function Y(L){$(L.target)}function H(L){L.removeEventListener("dispose",G),I(L),ue(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function $(L){L.removeEventListener("dispose",Y),I(L),pe(L)}function ie(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?$(A):H(A))}p.clear(),f.clear()}function ue(L){let A=n.get(L);if(A.__webglInit===void 0)return;let K=L.source,ye=d.get(K);if(ye){let me=ye[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&te(L),Object.keys(ye).length===0&&d.delete(K)}n.remove(L)}function te(L){let A=n.get(L);s.deleteTexture(A.__webglTexture);let K=L.source,ye=d.get(K);delete ye[A.__cacheKey],a.memory.textures--}function pe(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&H(K),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let Ie=0;Ie<A.__webglFramebuffer[me].length;Ie++)s.deleteFramebuffer(A.__webglFramebuffer[me][Ie]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ye=L.textures;for(let me=0,Ie=ye.length;me<Ie;me++){let Ne=n.get(ye[me]);Ne.__webglTexture&&(s.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(ye[me])}n.remove(L)}let he=0;function Q(){he=0}function Pe(){return he}function je(L){he=L}function Tt(){let L=he;return L>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),he+=1,L}function de(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Xe(L,A){let K=n.get(L);if(L.isVideoTexture&&on(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ye=L.image;if(ye===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(K,L,A);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+A)}function st(L,A){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ce(K,L,A);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+A)}function ft(L,A){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ce(K,L,A);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+A)}function We(L,A){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Qe(K,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+A)}let mt={[ps]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},Vt={[an]:s.NEAREST,[So]:s.NEAREST_MIPMAP_NEAREST,[dc]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Df]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},gt={[Wp]:s.NEVER,[Hf]:s.ALWAYS,[Xp]:s.LESS,[Gf]:s.LEQUAL,[qp]:s.EQUAL,[Vf]:s.GEQUAL,[Yp]:s.GREATER,[Zp]:s.NOTEQUAL};function Pt(L,A){let K=A.magFilter,ye=A.minFilter;if(A.type===Gn&&A.format!==Ki&&A.format!==is&&e.has("OES_texture_float_linear")===!1&&((K!==an||ye!==an&&ye!==So)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=an,ye=ye!==an&&ye!==rn&&A.mipmaps.length>0?So:an),s.texParameteri(L,s.TEXTURE_WRAP_S,mt[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,mt[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,mt[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Vt[K]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Vt[ye]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,gt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==dc&&A.minFilter!==Bi||A.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _t(L,A){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",G),O(A));let ye=A.source,me=d.get(ye);me===void 0&&(me={},d.set(ye,me));let Ie=de(A);if(Ie!==L.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),me[Ie].usedTimes++;let Ne=me[L.__cacheKey];Ne!==void 0&&(me[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&te(A)),L.__cacheKey=Ie,L.__webglTexture=me[Ie].texture}return K}function ge(L,A,K){return Math.floor(Math.floor(L/K)/A)}function Te(L,A,K,ye){let Ie=L.updateRanges;if(Ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,K,ye,A.data);else{Ie.sort((tt,B)=>tt.start-B.start);let Ne=0;for(let tt=1;tt<Ie.length;tt++){let B=Ie[Ne],fe=Ie[tt],ve=B.start+B.count,Re=ge(fe.start,A.width,4),Ve=ge(B.start,A.width,4);fe.start<=ve+1&&Re===Ve&&ge(fe.start+fe.count-1,A.width,4)===Re?B.count=Math.max(B.count,fe.start+fe.count-B.start):(++Ne,Ie[Ne]=fe)}Ie.length=Ne+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),ce=t.getParameter(s.UNPACK_SKIP_PIXELS),Ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let tt=0,B=Ie.length;tt<B;tt++){let fe=Ie[tt],ve=Math.floor(fe.start/4),Re=Math.ceil(fe.count/4),Ve=ve%A.width,Fe=Math.floor(ve/A.width),yt=Re,Se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Ve,Fe,yt,Se,K,ye,A.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function Ce(L,A,K){let ye=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=s.TEXTURE_3D);let me=_t(L,A),Ie=A.source;t.bindTexture(ye,L.__webglTexture,s.TEXTURE0+K);let Ne=n.get(Ie);if(Ie.version!==Ne.__version||me===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Se=Ht.getPrimaries(Ht.workingColorSpace),Lt=A.colorSpace===bs?null:Ht.getPrimaries(A.colorSpace),nt=A.colorSpace===bs||Se===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ce=M(A.image,!1,i.maxTextureSize);ce=rt(A,ce);let Ue=r.convert(A.format,A.colorSpace),tt=r.convert(A.type),B=T(A.internalFormat,Ue,tt,A.normalized,A.colorSpace,A.isVideoTexture);Pt(ye,A);let fe,ve=A.mipmaps,Re=A.isVideoTexture!==!0,Ve=Ne.__version===void 0||me===!0,Fe=Ie.dataReady,yt=w(A,ce);if(A.isDepthTexture)B=_(A.format===is,A.type),Ve&&(Re?t.texStorage2D(s.TEXTURE_2D,1,B,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,B,ce.width,ce.height,0,Ue,tt,null));else if(A.isDataTexture)if(ve.length>0){Re&&Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,ve[0].width,ve[0].height);for(let Se=0,Lt=ve.length;Se<Lt;Se++)fe=ve[Se],Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ue,tt,fe.data):t.texImage2D(s.TEXTURE_2D,Se,B,fe.width,fe.height,0,Ue,tt,fe.data);A.generateMipmaps=!1}else Re?(Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,ce.width,ce.height),Fe&&Te(A,ce,Ue,tt)):t.texImage2D(s.TEXTURE_2D,0,B,ce.width,ce.height,0,Ue,tt,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Re&&Ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,yt,B,ve[0].width,ve[0].height,ce.depth);for(let Se=0,Lt=ve.length;Se<Lt;Se++)if(fe=ve[Se],A.format!==ti)if(Ue!==null)if(Re){if(Fe)if(A.layerUpdates.size>0){let nt=qf(fe.width,fe.height,A.format,A.type);for(let He of A.layerUpdates){let Rt=fe.data.subarray(He*nt/fe.data.BYTES_PER_ELEMENT,(He+1)*nt/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,He,fe.width,fe.height,1,Ue,Rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,ce.depth,Ue,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,B,fe.width,fe.height,ce.depth,0,fe.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,ce.depth,Ue,tt,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,B,fe.width,fe.height,ce.depth,0,Ue,tt,fe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Re&&Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,ve[0].width,ve[0].height);for(let Se=0,Lt=ve.length;Se<Lt;Se++)fe=ve[Se],A.format!==ti?Ue!==null?Re?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ue,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,B,fe.width,fe.height,0,fe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ue,tt,fe.data):t.texImage2D(s.TEXTURE_2D,Se,B,fe.width,fe.height,0,Ue,tt,fe.data)}else if(A.isDataArrayTexture)if(Re){if(Ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,yt,B,ce.width,ce.height,ce.depth),Fe)if(A.layerUpdates.size>0){let Se=qf(ce.width,ce.height,A.format,A.type);for(let Lt of A.layerUpdates){let nt=ce.data.subarray(Lt*Se/ce.data.BYTES_PER_ELEMENT,(Lt+1)*Se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Lt,ce.width,ce.height,1,Ue,tt,nt)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ue,tt,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ce.width,ce.height,ce.depth,0,Ue,tt,ce.data);else if(A.isData3DTexture)Re?(Ve&&t.texStorage3D(s.TEXTURE_3D,yt,B,ce.width,ce.height,ce.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ue,tt,ce.data)):t.texImage3D(s.TEXTURE_3D,0,B,ce.width,ce.height,ce.depth,0,Ue,tt,ce.data);else if(A.isFramebufferTexture){if(Ve)if(Re)t.texStorage2D(s.TEXTURE_2D,yt,B,ce.width,ce.height);else{let Se=ce.width,Lt=ce.height;for(let nt=0;nt<yt;nt++)t.texImage2D(s.TEXTURE_2D,nt,B,Se,Lt,0,Ue,tt,null),Se>>=1,Lt>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Se=s.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==Se){Se.appendChild(ce),f.add(A),Se.onpaint=Rt=>{let un=Rt.changedElements;for(let si of f)un.includes(si.image)&&(si.needsUpdate=!0)},Se.requestPaint();return}let Lt;try{Lt=Se.getElementImageDefaultSize(ce)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;Se.requestPaint();return}let nt=Math.ceil(Lt.width),He=Math.ceil(Lt.height);if(nt===0||He===0)return;(Ve||L.__width!==nt||L.__height!==He)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,nt,He,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=nt,L.__height=He),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ce,{width:nt,height:He}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Re&&Ve){let Se=dt(ve[0]);t.texStorage2D(s.TEXTURE_2D,yt,B,Se.width,Se.height)}for(let Se=0,Lt=ve.length;Se<Lt;Se++)fe=ve[Se],Re?Fe&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ue,tt,fe):t.texImage2D(s.TEXTURE_2D,Se,B,Ue,tt,fe);A.generateMipmaps=!1}else if(Re){if(Ve){let Se=dt(ce);t.texStorage2D(s.TEXTURE_2D,yt,B,Se.width,Se.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,tt,ce)}else t.texImage2D(s.TEXTURE_2D,0,B,Ue,tt,ce);b(A)&&A.mipmapsAutoUpdate===!0&&y(ye),Ne.__version=Ie.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Qe(L,A,K){if(A.image.length!==6)return;let ye=_t(L,A),me=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+K);let Ie=n.get(me);if(me.version!==Ie.__version||ye===!0){t.activeTexture(s.TEXTURE0+K);let Ne=Ht.getPrimaries(Ht.workingColorSpace),J=A.colorSpace===bs?null:Ht.getPrimaries(A.colorSpace),ce=A.colorSpace===bs||Ne===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ue=A.isCompressedTexture||A.image[0].isCompressedTexture,tt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let He=0;He<6;He++)!Ue&&!tt?B[He]=M(A.image[He],!0,i.maxCubemapSize):B[He]=tt?A.image[He].image:A.image[He],B[He]=rt(A,B[He]);let fe=B[0],ve=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),Ve=T(A.internalFormat,ve,Re,A.normalized,A.colorSpace),Fe=A.isVideoTexture!==!0,yt=Ie.__version===void 0||ye===!0,Se=me.dataReady,Lt=w(A,fe);Pt(s.TEXTURE_CUBE_MAP,A);let nt;if(A.isDepthTexture){if(Ve=_(A.format===is,A.type),yt)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ve,fe.width,fe.height);else for(let He=0;He<6;He++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,fe.width,fe.height,0,ve,Re,null)}else if(Ue){Fe&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,Ve,fe.width,fe.height);for(let He=0;He<6;He++){nt=B[He].mipmaps;for(let Rt=0;Rt<nt.length;Rt++){let un=nt[Rt];A.format!==ti?ve!==null?Fe?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt,0,0,un.width,un.height,ve,un.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt,Ve,un.width,un.height,0,un.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt,0,0,un.width,un.height,ve,Re,un.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt,Ve,un.width,un.height,0,ve,Re,un.data)}}}else{if(nt=A.mipmaps,Fe&&yt){nt.length>0&&Lt++;let He=dt(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,Ve,He.width,He.height)}for(let He=0;He<6;He++)if(tt){Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,B[He].width,B[He].height,ve,Re,B[He].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,B[He].width,B[He].height,0,ve,Re,B[He].data);for(let Rt=0;Rt<nt.length;Rt++){let si=nt[Rt].image[He].image;Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt+1,0,0,si.width,si.height,ve,Re,si.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt+1,Ve,si.width,si.height,0,ve,Re,si.data)}}else{Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,ve,Re,B[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,ve,Re,B[He]);for(let Rt=0;Rt<nt.length;Rt++){let un=nt[Rt];Fe?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt+1,0,0,ve,Re,un.image[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Rt+1,Ve,ve,Re,un.image[He])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ie.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ge(L,A,K,ye,me,Ie){let Ne=r.convert(K.format,K.colorSpace),J=r.convert(K.type),ce=T(K.internalFormat,Ne,J,K.normalized,K.colorSpace),Ue=n.get(A),tt=n.get(K);if(tt.__renderTarget=A,!Ue.__hasExternalTextures){let B=Math.max(1,A.width>>Ie),fe=Math.max(1,A.height>>Ie);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,Ie,ce,B,fe,A.depth,0,Ne,J,null):t.texImage2D(me,Ie,ce,B,fe,0,Ne,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,me,tt.__webglTexture,0,wt(A)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,me,tt.__webglTexture,Ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function At(L,A,K){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){let ye=A.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,Ie=_(A.stencilBuffer,me),Ne=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(A),Ie,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(A),Ie,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,L)}else{let ye=A.textures;for(let me=0;me<ye.length;me++){let Ie=ye[me],Ne=r.convert(Ie.format,Ie.colorSpace),J=r.convert(Ie.type),ce=T(Ie.internalFormat,Ne,J,Ie.normalized,Ie.colorSpace);be(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt(A),ce,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt(A),ce,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ce,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(L,A,K){let ye=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(A.depthTexture);me.__renderTarget=A;let Ie=ye?A.depthTexture.image[0]:A.depthTexture.image;(!me.__webglTexture||Ie.width!==A.width||Ie.height!==A.height)&&(Ie.width=A.width,Ie.height=A.height,A.depthTexture.needsUpdate=!0),ye?We(A.depthTexture,0):Xe(A.depthTexture,0);let Ne=me.__webglTexture,J=wt(A),ce=ye?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Ue=A.depthTexture.format===is?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ki)be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,ce,Ne,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,ce,Ne,0);else if(A.depthTexture.format===is)be(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ue,ce,Ne,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,Ue,ce,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(L){let A=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ye=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ye}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)lt(A.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?lt(A.__webglFramebuffer[0],L,0):lt(A.__webglFramebuffer,L,0);else if(K){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=s.createRenderbuffer(),At(A.__webglDepthbuffer[ye],L,!1);else{let me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ie)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),At(A.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(L,A,K){let ye=n.get(L);A!==void 0&&Ge(ye.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Nt(L)}function Ct(L){let A=L.texture,K=n.get(L),ye=n.get(A);L.addEventListener("dispose",Y),O(L);let me=L.textures,Ie=L.isWebGLCubeRenderTarget===!0,Ne=me.length>1;if(Ne||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=A.version,a.memory.textures++),Ie){K.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){K.__webglFramebuffer[J]=[];for(let ce=0;ce<A.mipmaps.length;ce++)K.__webglFramebuffer[J][ce]=s.createFramebuffer()}else K.__webglFramebuffer[J]=s.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)K.__webglFramebuffer[J]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let J=0,ce=me.length;J<ce;J++){let Ue=n.get(me[J]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&be(L)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let J=0;J<me.length;J++){let ce=me[J];K.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[J]);let Ue=r.convert(ce.format,ce.colorSpace),tt=r.convert(ce.type),B=T(ce.internalFormat,Ue,tt,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),fe=wt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,B,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,K.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),At(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Ge(K.__webglFramebuffer[J][ce],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce);else Ge(K.__webglFramebuffer[J],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(A)?y(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let J=0,ce=me.length;J<ce;J++){let Ue=me[J],tt=n.get(Ue),B=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,tt.__webglTexture),Pt(B,Ue),Ge(K.__webglFramebuffer,L,Ue,s.COLOR_ATTACHMENT0+J,B,0),b(Ue)&&y(B)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ye.__webglTexture),Pt(J,A),A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)Ge(K.__webglFramebuffer[ce],L,A,s.COLOR_ATTACHMENT0,J,ce);else Ge(K.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,J,0);b(A)?y(J):A.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Nt(L)}function W(L){let A=L.textures;for(let K=0,ye=A.length;K<ye;K++){let me=A[K];if(b(me)&&me.mipmapsAutoUpdate===!0){let Ie=C(L),Ne=n.get(me).__webglTexture;t.bindTexture(Ie,Ne),y(Ie),t.unbindTexture()}}}let ln=[];function Ut(L){if(L.samples>0){if(be(L)===!1){let A=L.textures,K=L.width,ye=L.height,me=s.COLOR_BUFFER_BIT,Ie=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(L),J=A.length>1;if(J)for(let Ue=0;Ue<A.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ue]);let tt=n.get(A[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,K,ye,0,0,K,ye,me,s.NEAREST),l===!0&&(ln.length=0,ln.push(s.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ln.push(Ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let Ue=0;Ue<A.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ue]);let tt=n.get(A[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,tt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function wt(L){return Math.min(i.maxSamples,L.samples)}function be(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function on(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function rt(L,A){let K=L.colorSpace,ye=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Ga&&K!==bs&&(Ht.getTransfer(K)===$t?(ye!==ti||me!==ii)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),A}function dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Q,this.getTextureUnits=Pe,this.setTextureUnits=je,this.setTexture2D=Xe,this.setTexture2DArray=st,this.setTexture3D=ft,this.setTextureCube=We,this.rebindTextures=xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=be,this.dispose=ie}function Qx(s,e){function t(n,i=bs){let r,a=Ht.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nf)return s.BYTE;if(n===Uf)return s.SHORT;if(n===sa)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===Ci)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===zi)return s.HALF_FLOAT;if(n===Bf)return s.ALPHA;if(n===zf)return s.RGB;if(n===ti)return s.RGBA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===is)return s.DEPTH_STENCIL;if(n===hr)return s.RED;if(n===bo)return s.RED_INTEGER;if(n===ks)return s.RG;if(n===xc)return s.RG_INTEGER;if(n===_c)return s.RGBA_INTEGER;if(n===To||n===wo||n===Ao||n===Eo)if(a===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===yc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Co||n===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Tc)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Ro||n===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mm=class extends hi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new pm,x={},M=t.getContextAttributes(),b=null,y=null,C=[],T=[],_=new _e,w=null,O=null,I=new An;I.viewport=new Yt;let G=new An;G.viewport=new Yt;let Y=[I,G],H=new ac,$=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Xe=C[de];return Xe===void 0&&(Xe=new Or,C[de]=Xe),Xe.getTargetRaySpace()},this.getControllerGrip=function(de){let Xe=C[de];return Xe===void 0&&(Xe=new Or,C[de]=Xe),Xe.getGripSpace()},this.getHand=function(de){let Xe=C[de];return Xe===void 0&&(Xe=new Or,C[de]=Xe),Xe.getHandSpace()};function ue(de){let Xe=T.indexOf(de.inputSource);if(Xe===-1)return;let st=C[Xe];st!==void 0&&(st.update(de.inputSource,de.frame,c||a),st.dispatchEvent({type:de.type,data:de.inputSource}))}function te(){i.removeEventListener("select",ue),i.removeEventListener("selectstart",ue),i.removeEventListener("selectend",ue),i.removeEventListener("squeeze",ue),i.removeEventListener("squeezestart",ue),i.removeEventListener("squeezeend",ue),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",pe);for(let de=0;de<C.length;de++){let Xe=T[de];Xe!==null&&(T[de]=null,C[de].disconnect(Xe))}$=null,ie=null,m.reset();for(let de in x)delete x[de];if(e.setRenderTarget(b),d=null,u=null,f=null,i=null,y=null,Tt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),O!==null){let de=O.camera;de.fov=O.fov,de.zoom=O.zoom,de.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",ue),i.addEventListener("selectstart",ue),i.addEventListener("selectend",ue),i.addEventListener("squeeze",ue),i.addEventListener("squeezestart",ue),i.addEventListener("squeezeend",ue),i.addEventListener("end",te),i.addEventListener("inputsourceschange",pe),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ft=null,We=null;M.depth&&(We=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,st=M.stencil?is:Ki,ft=M.stencil?cr:Ci);let mt={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Yn(u.textureWidth,u.textureHeight,{format:ti,type:ii,depthTexture:new gs(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let st={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,st),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pe(de){for(let Xe=0;Xe<de.removed.length;Xe++){let st=de.removed[Xe],ft=T.indexOf(st);ft>=0&&(T[ft]=null,C[ft].disconnect(st))}for(let Xe=0;Xe<de.added.length;Xe++){let st=de.added[Xe],ft=T.indexOf(st);if(ft===-1){for(let mt=0;mt<C.length;mt++)if(mt>=T.length){T.push(st),ft=mt;break}else if(T[mt]===null){T[mt]=st,ft=mt;break}if(ft===-1)break}let We=C[ft];We&&We.connect(st)}}function he(de,Xe){Xe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Xe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let Xe=de.near,st=de.far;m.texture!==null&&(m.depthNear>0&&(Xe=m.depthNear),m.depthFar>0&&(st=m.depthFar)),H.near=G.near=I.near=Xe,H.far=G.far=I.far=st,($!==H.near||ie!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),$=H.near,ie=H.far),H.layers.mask=de.layers.mask|6,I.layers.mask=H.layers.mask&-5,G.layers.mask=H.layers.mask&-3;let ft=de.parent,We=H.cameras;he(H,ft);for(let mt=0;mt<We.length;mt++)he(We[mt],ft);H.projectionMatrix.copy(I.projectionMatrix),H.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&de.isPerspectiveCamera&&(O={camera:de,fov:de.fov,zoom:de.zoom}),Q(de,H,ft)};function Q(de,Xe,st){st===null?de.matrix.copy(Xe.matrixWorld):(de.matrix.copy(st.matrixWorld),de.matrix.invert(),de.matrix.multiply(Xe.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Xe.projectionMatrix),de.projectionMatrixInverse.copy(Xe.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Dr*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(de){l=de,u!==null&&(u.fixedFoveation=de),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(de){return x[de]};let Pe=null;function je(de,Xe){if(h=Xe.getViewerPose(c||a),p=Xe,h!==null){let st=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ft=!1;st.length!==H.cameras.length&&(H.cameras.length=0,ft=!0);for(let gt=0;gt<st.length;gt++){let Pt=st[gt],_t=null;if(d!==null)_t=d.getViewport(Pt);else{let Te=f.getViewSubImage(u,Pt);_t=Te.viewport,gt===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let ge=Y[gt];ge===void 0&&(ge=new An,ge.layers.enable(gt),ge.viewport=new Yt,Y[gt]=ge),ge.matrix.fromArray(Pt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Pt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(_t.x,_t.y,_t.width,_t.height),gt===0&&(H.matrix.copy(ge.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ft===!0&&H.cameras.push(ge)}let We=i.enabledFeatures;if(We&&We.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let gt=f.getDepthInformation(st[0]);gt&&gt.isValid&&gt.texture&&m.init(gt,i.renderState)}if(We&&We.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let gt=0;gt<st.length;gt++){let Pt=st[gt].camera;if(Pt){let _t=x[Pt];_t||(_t=new Qa,x[Pt]=_t);let ge=f.getCameraImage(Pt);_t.sourceTexture=ge}}}}for(let st=0;st<C.length;st++){let ft=T[st],We=C[st];ft!==null&&We!==void 0&&We.update(ft,Xe,c||a)}Pe&&Pe(de,Xe),Xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xe}),p=null}let Tt=new Hx;Tt.setAnimationLoop(je),this.setAnimationLoop=function(de){Pe=de},this.dispose=function(){}}},l2=new ut,e_=new Et;e_.set(-1,0,0,0,1,0,0,0,1);function c2(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,em(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,M,b,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,M,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===On&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===On&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=e.get(x),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(e_),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let M=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h2(s,e,t,n){let i={},r={};function a(M,b){let y=b.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,b){let y=i[M.id];y===void 0&&(p(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(M,C);let T=e.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let b=s.createBuffer(),y=M.__size,C=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,C),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(M){let b=i[M.id],y=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,_=y.length;T<_;T++){let w=y[T];if(Array.isArray(w))for(let O=0,I=w.length;O<I;O++)h(w[O],T,O,C);else h(w,T,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,b,y,C){if(u(M,b,y,C)===!0){let T=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let O=0;O<_.length;O++){let I=_[O],G=g(I,!0);f(I,M.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,M.__data)}}function f(M,b,y){typeof M=="number"||typeof M=="boolean"?b[y]=M:M.isMatrix3?(b[y]=M.elements[0],b[y+1]=M.elements[1],b[y+2]=M.elements[2],b[y+3]=0,b[y+4]=M.elements[3],b[y+5]=M.elements[4],b[y+6]=M.elements[5],b[y+7]=0,b[y+8]=M.elements[6],b[y+9]=M.elements[7],b[y+10]=M.elements[8],b[y+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-y),y):M.toArray(b,y)}function u(M,b,y,C){let T=M.value,_=b+"_"+y;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);let w=C[_],O=!1;for(let I=0;I<T.length;I++)d(T[I],w,I)===!0&&(O=!0);return O}return d(T,C,_)}function d(M,b,y){if(b[y]===void 0)return typeof M=="number"||typeof M=="boolean"?b[y]=M:ArrayBuffer.isView(M)?b[y]=M.slice():b[y]=M.clone(),!0;{let C=b[y];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let b=M.uniforms,y=0,C=16;for(let _=0,w=b.length;_<w;_++){let O=Array.isArray(b[_])?b[_]:[b[_]];for(let I=0,G=O.length;I<G;I++){let Y=O[I],H=Array.isArray(Y.value)?Y.value:[Y.value],$=Array.isArray(b[_])||Array.isArray(Y.value),ie=y;for(let te=0,pe=H.length;te<pe;te++){let he=H[te],Q=g(he,$),Pe=y%C,je=Pe%Q.boundary,Tt=Pe+je;y+=je,Tt!==0&&C-Tt<Q.storage&&(y+=C-Tt),te===0&&(ie=y),y+=Q.storage}let ue=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ue((y-ie)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=ie}}let T=y%C;return T>0&&(y+=C-T),M.__size=y,M.__cache={},this}function g(M,b){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let b=M.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:x}}var u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function f2(){return Ts===null&&(Ts=new Un(u2,16,16,ks,zi),Ts.name="DFG_LUT",Ts.minFilter=rn,Ts.magFilter=rn,Ts.wrapS=ei,Ts.wrapT=ei,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var th=class{constructor(e={}){let{canvas:t=Jp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=d,m=new Set([_c,xc,bo]),x=new Set([ii,Ci,sa,cr,mc,gc]),M=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,_=[],w=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,G=!1,Y=null,H=null,$=null,ie=null;this._outputColorSpace=hn;let ue=0,te=0,pe=null,he=-1,Q=null,Pe=new Yt,je=new Yt,Tt=null,de=new $e(0),Xe=0,st=t.width,ft=t.height,We=1,mt=null,Vt=null,gt=new Yt(0,0,st,ft),Pt=new Yt(0,0,st,ft),_t=!1,ge=new ms,Te=new $a,Ce=!1,Qe=!1,Ge=new ut,At=new U,lt=new Yt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ct(){return pe===null?We:1}let W=n;function ln(E,X){return t.getContext(E,X)}let Ut,wt,be,on,rt,dt,L,A,K,ye,me,Ie,Ne,J,ce,Ue,tt,B,fe,ve,Re,Ve,Fe;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",He,!1),W===null){let X="webgl2";if(W=ln(X,E),W===null)throw ln(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(E){throw t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),ct("WebGLRenderer: "+E.message),E}function yt(){Ut=new TS(W),Ut.init(),Re=new Qx(W,Ut),wt=new dS(W,Ut,e,Re),be=new s2(W,Ut),wt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),H=W.createFramebuffer(),$=W.createFramebuffer(),ie=W.createFramebuffer(),on=new ES(W),rt=new Wb,dt=new r2(W,Ut,be,rt,wt,Re,on),L=new bS(I),A=new Av(W),Ve=new uS(W,A),K=new wS(W,A,on,Ve),ye=new RS(W,K,A,Ve,on),B=new CS(W,wt,dt),ce=new pS(rt),me=new Hb(I,L,Ut,wt,Ve,ce),Ie=new c2(I,rt),Ne=new qb,J=new jb(Ut),tt=new hS(I,L,be,ye,p,l),Ue=new i2(I,ye,wt),Fe=new h2(W,on,wt,be),fe=new fS(W,Ut,on),ve=new AS(W,Ut,on),on.programs=me.programs,I.capabilities=wt,I.extensions=Ut,I.properties=rt,I.renderLists=Ne,I.shadowMap=Ue,I.state=be,I.info=on}g!==ii&&(O=new PS(g,t.width,t.height,o,i,r));let Se=new mm(I,W);this.xr=Se,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=Ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(E){E===void 0||E===We||(We=E,this.setSize(st,ft,!1))},this.getSize=function(E){return E.set(st,ft)},this.setSize=function(E,X,ae=!0){if(Se.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,ft=X,t.width=Math.floor(E*We),t.height=Math.floor(X*We),ae===!0&&(t.style.width=E+"px",t.style.height=X+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(st*We,ft*We).floor()},this.setDrawingBufferSize=function(E,X,ae){st=E,ft=X,We=ae,t.width=Math.floor(E*ae),t.height=Math.floor(X*ae),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(g===ii){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Pe)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,X,ae,j){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,X,ae,j),be.viewport(Pe.copy(gt).multiplyScalar(Ct()).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,X,ae,j){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,X,ae,j),be.scissor(je.copy(Pt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(E){be.setScissorTest(_t=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){Vt=E},this.getClearColor=function(E){return E.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,ae=!0){let j=0;if(E){let ne=!1;if(pe!==null){let Be=pe.texture.format;ne=m.has(Be)}if(ne){let Be=pe.texture.type,et=x.has(Be),ze=tt.getClearColor(),Ze=tt.getClearAlpha(),ht=ze.r,Mt=ze.g,Ot=ze.b;et?(M[0]=ht,M[1]=Mt,M[2]=Ot,M[3]=Ze,W.clearBufferuiv(W.COLOR,0,M)):(b[0]=ht,b[1]=Mt,b[2]=Ot,b[3]=Ze,W.clearBufferiv(W.COLOR,0,b))}else j|=W.COLOR_BUFFER_BIT}X&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),Y=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),O!==null&&O.dispose(),tt.dispose(),Ne.dispose(),J.dispose(),dt.dispose(),rt.dispose(),L.dispose(),ye.dispose(),K.dispose(),Ve.dispose(),Fe.dispose(),me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",mi),Se.removeEventListener("sessionend",Gi),ri.stop()};function Lt(E){E.preventDefault(),Wa("WebGLRenderer: Context Lost."),G=!0}function nt(){Wa("WebGLRenderer: Context Restored."),G=!1;let E=on.autoReset,X=Ue.enabled,ae=Ue.autoUpdate,j=Ue.needsUpdate,ne=Ue.type;yt(),on.autoReset=E,Ue.enabled=X,Ue.autoUpdate=ae,Ue.needsUpdate=j,Ue.type=ne}function He(E){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Rt(E){let X=E.target;X.removeEventListener("dispose",Rt),un(X)}function un(E){si(E),rt.remove(E)}function si(E){let X=rt.get(E).programs;X!==void 0&&(X.forEach(function(ae){me.releaseProgram(ae)}),(E.isShaderMaterial||E.isNodeMaterial)&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,ae,j,ne,Be){X===null&&(X=Nt);let et=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,ze=hh(E,X,ae,j,ne);be.setMaterial(j,et);let Ze=ae.index,ht=1;if(j.wireframe===!0){if(Ze=K.getWireframeAttribute(ae),Ze===void 0)return;ht=2}let Mt=ae.drawRange,Ot=ae.attributes.position,at=Mt.start*ht,Bt=(Mt.start+Mt.count)*ht;Be!==null&&(at=Math.max(at,Be.start*ht),Bt=Math.min(Bt,(Be.start+Be.count)*ht)),Ze!==null?(at=Math.max(at,0),Bt=Math.min(Bt,Ze.count)):Ot!=null&&(at=Math.max(at,0),Bt=Math.min(Bt,Ot.count));let cn=Bt-at;if(cn<0||cn===1/0)return;Ve.setup(ne,j,ze,ae,Ze);let nn,tn=fe;if(Ze!==null&&(nn=A.get(Ze),tn=ve,tn.setIndex(nn)),ne.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*Ct()),tn.setMode(W.LINES)):tn.setMode(W.TRIANGLES);else if(ne.isLine){let sn=j.linewidth;sn===void 0&&(sn=1),be.setLineWidth(sn*Ct()),ne.isLineSegments?tn.setMode(W.LINES):ne.isLineLoop?tn.setMode(W.LINE_LOOP):tn.setMode(W.LINE_STRIP)}else ne.isPoints?tn.setMode(W.POINTS):ne.isSprite&&tn.setMode(W.TRIANGLES);if(ne.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))tn.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let sn=ne._multiDrawStarts,it=ne._multiDrawCounts,Pn=ne._multiDrawCount,Xt=Ze?A.get(Ze).bytesPerElement:1,fn=rt.get(j).currentProgram.getUniforms();for(let dn=0;dn<Pn;dn++)fn.setValue(W,"_gl_DrawID",dn),tn.render(sn[dn]/Xt,it[dn])}else if(ne.isInstancedMesh)tn.renderInstances(at,cn,ne.count);else if(ae.isInstancedBufferGeometry){let sn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,it=Math.min(ae.instanceCount,sn);tn.renderInstances(at,cn,it)}else tn.render(at,cn)};function pi(E,X,ae,j){Y!==null&&E.isNodeMaterial&&Y.setObject(j,E),Ce===!0&&ce.setState(E,ae,!1),E.transparent===!0&&E.side===Jn&&E.forceSinglePass===!1?(E.side=On,E.needsUpdate=!0,dr(E,X,j),E.side=ts,E.needsUpdate=!0,dr(E,X,j),E.side=Jn):dr(E,X,j)}this.compile=function(E,X,ae=null){ae===null&&(ae=E),Y!==null&&Y.renderStart(E,X,ae),T=J.get(ae),T.init(X),w.push(T),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(X.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),E!==ae&&E.traverseVisible(function(ne){ne.isLight&&ne.layers.test(X.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),T.setupLights(),Y!==null&&Y.updateLights(T.state.lightsArray),Qe=this.localClippingEnabled,Ce=ce.init(this.clippingPlanes,Qe),Ce===!0&&ce.setGlobalState(this.clippingPlanes,X),Y!==null&&Ue.render(T.state.shadowsArray,ae,X);let j=new Set;return E.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Be=ne.material;if(Be)if(Array.isArray(Be))for(let et=0;et<Be.length;et++){let ze=Be[et];pi(ze,ae,X,ne),j.add(ze)}else pi(Be,ae,X,ne),j.add(Be)}),T=w.pop(),Y!==null&&Y.renderEnd(),j},this.compileAsync=function(E,X,ae=null){let j=this.compile(E,X,ae);return new Promise(ne=>{function Be(){if(j.forEach(function(et){let Ze=rt.get(et).currentProgram;(Ze===void 0||Ze.isReady())&&j.delete(et)}),j.size===0){ne(E);return}setTimeout(Be,10)}Ut.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Bn=null;function Gs(E){Bn&&Bn(E)}function mi(){ri.stop()}function Gi(){ri.start()}let ri=new Hx;ri.setAnimationLoop(Gs),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){Bn=E,Se.setAnimationLoop(E),E===null?ri.stop():ri.start()},Se.addEventListener("sessionstart",mi),Se.addEventListener("sessionend",Gi),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Y!==null&&Y.renderStart(E,X);let ae=Se.enabled===!0&&Se.isPresenting===!0,j=O!==null&&(pe===null||ae)&&O.begin(I,pe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(X),X=Se.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,X,pe),T=J.get(E,w.length),T.init(X),T.state.textureUnits=dt.getTextureUnits(),w.push(T),Ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Te.setFromArrayCamera(X):ge.setFromProjectionMatrix(Ge,ci,X.reversedDepth),Qe=this.localClippingEnabled,Ce=ce.init(this.clippingPlanes,Qe),C=Ne.get(E,_.length),C.init(),_.push(C),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let et=I.xr.getDepthSensingMesh();et!==null&&bn(et,X,-1/0,I.sortObjects)}bn(E,X,0,I.sortObjects),C.finish(),Y!==null&&Y.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(mt,Vt),xt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,xt&&tt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&ce.beginShadows();let ne=T.state.shadowsArray;if(Ue.render(ne,E,X),Ce===!0&&ce.endShadows(),(j&&O.hasRenderPass())===!1){let et=C.opaque,ze=C.transmissive;if(T.setupLights(),X.isArrayCamera){let Ze=X.cameras;if(ze.length>0)for(let ht=0,Mt=Ze.length;ht<Mt;ht++){let Ot=Ze[ht];xi(et,ze,E,Ot)}xt&&tt.render(E);for(let ht=0,Mt=Ze.length;ht<Mt;ht++){let Ot=Ze[ht];gi(C,E,Ot,Ot.viewport)}}else ze.length>0&&xi(et,ze,E,X),xt&&tt.render(E),gi(C,E,X)}pe!==null&&te===0&&(dt.updateMultisampleRenderTarget(pe),dt.updateRenderTargetMipmap(pe)),j&&O.end(I),E.isScene===!0&&E.onAfterRender(I,E,X),Ve.resetDefaultState(),he=-1,Q=null,w.pop(),w.length>0?(T=w[w.length-1],dt.setTextureUnits(T.state.textureUnits),Ce===!0&&ce.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,Y!==null&&Y.renderEnd()};function bn(E,X,ae,j){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let et=X.isArrayCamera?Te:ge;if(!E.frustumCulled||E.intersectsFrustum(et)){j&&lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ge);let ze=ye.update(E),Ze=E.material;Ze.visible&&C.push(E,ze,Ze,ae,lt.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let et=X.isArrayCamera?Te:ge;if(!E.frustumCulled||E.intersectsFrustum(et)){let ze=ye.update(E),Ze=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),lt.copy(E.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),lt.copy(ze.boundingSphere.center)),lt.applyMatrix4(E.matrixWorld).applyMatrix4(Ge)),Array.isArray(Ze)){let ht=ze.groups;for(let Mt=0,Ot=ht.length;Mt<Ot;Mt++){let at=ht[Mt],Bt=Ze[at.materialIndex];Bt&&Bt.visible&&C.push(E,ze,Bt,ae,lt.z,at,X)}}else Ze.visible&&C.push(E,ze,Ze,ae,lt.z,null,X)}}}let Be=E.children;for(let et=0,ze=Be.length;et<ze;et++)bn(Be[et],X,ae,j)}function gi(E,X,ae,j){let{opaque:ne,transmissive:Be,transparent:et}=E;T.setupLightsView(ae),Ce===!0&&ce.setGlobalState(I.clippingPlanes,ae),j&&be.viewport(Pe.copy(j)),ne.length>0&&fr(ne,X,ae),Be.length>0&&fr(Be,X,ae),et.length>0&&fr(et,X,ae),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function xi(E,X,ae,j){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let at=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Yn(1,1,{generateMipmaps:!0,type:at?zi:ii,minFilter:Bi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let Be=T.state.transmissionRenderTarget[j.id],et=j.viewport||Pe;Be.setSize(et.z*I.transmissionResolutionScale,et.w*I.transmissionResolutionScale);let ze=I.getRenderTarget(),Ze=I.getActiveCubeFace(),ht=I.getActiveMipmapLevel();I.setRenderTarget(Be),I.getClearColor(de),Xe=I.getClearAlpha(),Xe<1&&I.setClearColor(16777215,.5),I.clear(),xt&&tt.render(ae);let Mt=I.toneMapping;I.toneMapping=ns;let Ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),Ce===!0&&ce.setGlobalState(I.clippingPlanes,j),fr(E,ae,j),dt.updateMultisampleRenderTarget(Be),dt.updateRenderTargetMipmap(Be),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Bt=0,cn=X.length;Bt<cn;Bt++){let nn=X[Bt],{object:tn,geometry:sn,material:it,group:Pn}=nn;if(it.side===Jn&&tn.layers.test(j.layers)){let Xt=it.side;it.side=On,it.needsUpdate=!0,as(tn,ae,j,sn,it,Pn),it.side=Xt,it.needsUpdate=!0,at=!0}}at===!0&&(dt.updateMultisampleRenderTarget(Be),dt.updateRenderTargetMipmap(Be))}I.setRenderTarget(ze,Ze,ht),I.setClearColor(de,Xe),Ot!==void 0&&(j.viewport=Ot),I.toneMapping=Mt}function fr(E,X,ae){let j=X.isScene===!0?X.overrideMaterial:null;for(let ne=0,Be=E.length;ne<Be;ne++){let et=E[ne],{object:ze,geometry:Ze,group:ht}=et,Mt=et.material;Mt.allowOverride===!0&&j!==null&&(Mt=j),ze.layers.test(ae.layers)&&as(ze,X,ae,Ze,Mt,ht)}}function as(E,X,ae,j,ne,Be){Y!==null&&ne.isNodeMaterial&&Y.setObject(E,ne),E.onBeforeRender(I,X,ae,j,ne,Be),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ne.onBeforeRender(I,X,ae,j,E,Be),ne.transparent===!0&&ne.side===Jn&&ne.forceSinglePass===!1?(ne.side=On,ne.needsUpdate=!0,I.renderBufferDirect(ae,X,j,ne,E,Be),ne.side=ts,ne.needsUpdate=!0,I.renderBufferDirect(ae,X,j,ne,E,Be),ne.side=Jn):I.renderBufferDirect(ae,X,j,ne,E,Be),E.onAfterRender(I,X,ae,j,ne,Be)}function Vs(E){let X=0;for(let ae of E)ae.texture!==null&&X++;return X}function dr(E,X,ae){X.isScene!==!0&&(X=Nt);let j=rt.get(E),ne=T.state.lights,Be=T.state.shadowsArray,et=ne.state.version,ze=me.getParameters(E,ne.state,Be,X,ae,T.state.lightProbeGridArray),Ze=me.getProgramCacheKey(ze),ht=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let Mt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=L.get(E.envMap||j.environment,Mt),j.envMapRotation=j.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,ht===void 0&&(E.addEventListener("dispose",Rt),ht=new Map,j.programs=ht,j.programVariants=new Map);let Ot=ht.get(Ze);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===et)return os(E,ze),Ot}else ze.uniforms=me.getUniforms(E),Y!==null&&E.isNodeMaterial&&Y.build(E,ae,ze),E.onBeforeCompile(ze,I),Ot=me.acquireProgram(ze,Ze),ht.set(Ze,Ot),j.uniforms=ze.uniforms;let at=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(at.clippingPlanes=ce.uniform),os(E,ze),j.needsLights=fh(E),j.lightsStateVersion=et,j.needsLights&&(at.ambientLightColor.value=ne.state.ambient,at.sunLights.value=ne.state.sun,at.sunLightShadows.value=ne.state.sunShadow,at.directionalLights.value=ne.state.directional,at.directionalLightShadows.value=ne.state.directionalShadow,at.spotLights.value=ne.state.spot,at.spotLightShadows.value=ne.state.spotShadow,at.rectAreaLights.value=ne.state.rectArea,at.ltc_1.value=ne.state.rectAreaLTC1,at.ltc_2.value=ne.state.rectAreaLTC2,at.pointLights.value=ne.state.point,at.pointLightShadows.value=ne.state.pointShadow,at.hemisphereLights.value=ne.state.hemi,at.sunShadowMatrix.value=ne.state.sunShadowMatrix,at.sunShadowCascade.value=ne.state.sunShadowCascade,at.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,at.spotLightMatrix.value=ne.state.spotLightMatrix,at.spotLightMap.value=ne.state.spotLightMap,at.pointShadowMatrix.value=ne.state.pointShadowMatrix),j.numLightProbeGrids=Vs(T.state.lightProbeGridArray),j.currentProgram=Ot,j.uniformsList=null,Ot}function Hs(E,X,ae,j,ne){let Be=rt.get(E),et=Be.currentProgram.id+","+j+","+ne,ze=Be.programVariants.get(et);return ze===void 0?(ze=dr(E,X,ae),Be.programVariants.set(et,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=j,Be.toneMapping=ne),ze}function Kn(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Po.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function os(E,X){let ae=rt.get(E);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function hh(E,X,ae,j,ne){X.isScene!==!0&&(X=Nt),dt.resetTextureUnits();let Be=X.fog,et=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,ze=pe===null?I.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ht.workingColorSpace,Ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ht=L.get(j.envMap||et,Ze),Mt=j.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ot=!!ae.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),at=!!ae.morphAttributes.position,Bt=!!ae.morphAttributes.normal,cn=!!ae.morphAttributes.color,nn=ns;j.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(nn=I.toneMapping);let tn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,sn=tn!==void 0?tn.length:0,it=rt.get(j),Pn=T.state.lights;if(Ce===!0&&(Qe===!0||E!==Q)){let jt=E===Q&&j.id===he;ce.setState(j,E,jt)}let Xt=!1,fn=!1;j.version===it.__version?it.needsLights&&it.lightsStateVersion!==Pn.state.version||ne.isBatchedMesh&&it.batching===!1||!ne.isBatchedMesh&&it.batching===!0||ne.isBatchedMesh&&it.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&it.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&it.instancing===!1||!ne.isInstancedMesh&&it.instancing===!0||ne.isSkinnedMesh&&it.skinning===!1||!ne.isSkinnedMesh&&it.skinning===!0||ne.isInstancedMesh&&it.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&it.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&it.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&it.instancingMorph===!1&&ne.morphTexture!==null||it.envMap!==ht||j.fog===!0&&it.fog!==Be||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ce.numPlanes||it.numIntersection!==ce.numIntersection)||it.vertexAlphas!==Mt||it.vertexTangents!==Ot||it.morphTargets!==at||it.morphNormals!==Bt||it.morphColors!==cn||it.morphTargetsCount!==sn||it.numLightProbeGrids!==Vs(T.state.lightProbeGridArray)?Xt=!0:(it.outputColorSpace!==ze||it.toneMapping!==nn)&&(fn=!0):(Xt=!0,it.__version=j.version);let dn=it.currentProgram;(Xt===!0||fn===!0)&&(dn=fn===!0?Hs(j,X,ne,ze,nn):dr(j,X,ne),Y&&j.isNodeMaterial&&Y.onUpdateProgram(j,dn,it));let ls=!1,_i=!1,cs=!1,Ft=dn.getUniforms(),Tn=it.uniforms;if(be.useProgram(dn.program)&&(ls=!0,_i=!0,cs=!0),j.id!==he&&(he=j.id,_i=!0),ls||Q!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ft.setValue(W,"projectionMatrix",E.projectionMatrix),Ft.setValue(W,"viewMatrix",E.matrixWorldInverse);let gn=Ft.map.cameraPosition;gn!==void 0&&gn.setValue(W,At.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&Ft.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,_i=!0,cs=!0)}if(it.needsLights&&(Pn.state.sunShadowMap.length>0&&Ft.setValue(W,"sunShadowMap",Pn.state.sunShadowMap,dt),Pn.state.directionalShadowMap.length>0&&Ft.setValue(W,"directionalShadowMap",Pn.state.directionalShadowMap,dt),Pn.state.spotShadowMap.length>0&&Ft.setValue(W,"spotShadowMap",Pn.state.spotShadowMap,dt),Pn.state.pointShadowMap.length>0&&Ft.setValue(W,"pointShadowMap",Pn.state.pointShadowMap,dt)),ne.isSkinnedMesh){Ft.setOptional(W,ne,"bindMatrix"),Ft.setOptional(W,ne,"bindMatrixInverse");let jt=ne.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ft.setValue(W,"boneTexture",jt.boneTexture,dt))}ne.isBatchedMesh&&(Ft.setOptional(W,ne,"batchingTexture"),Ft.setValue(W,"batchingTexture",ne._matricesTexture,dt),Ft.setOptional(W,ne,"batchingIdTexture"),Ft.setValue(W,"batchingIdTexture",ne._indirectTexture,dt),Ft.setOptional(W,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Ft.setValue(W,"batchingColorTexture",ne._colorsTexture,dt));let ai=ae.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&B.update(ne,ae,dn),(_i||it.receiveShadow!==ne.receiveShadow)&&(it.receiveShadow=ne.receiveShadow,Ft.setValue(W,"receiveShadow",ne.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(Tn.envMapIntensity.value=X.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=f2()),_i){if(Ft.setValue(W,"toneMappingExposure",I.toneMappingExposure),it.needsLights&&uh(Tn,cs),Be&&j.fog===!0&&Ie.refreshFogUniforms(Tn,Be),Ie.refreshMaterialUniforms(Tn,j,We,ft,T.state.transmissionRenderTarget[E.id]),it.needsLights&&it.numLightProbeGrids>0){let jt=y,gn=0;for(let vi of T.state.lightProbeGridArray)vi.texture!==null&&(jt.textures[gn]=vi.texture,jt.min[gn]=vi.boundingBox.min,jt.max[gn]=vi.boundingBox.max,jt.resolution[gn]=vi.resolution,jt.intensity[gn]=vi.intensity,gn++);for(let vi in jt)jt[vi].length=gn;Tn.probesSH.value=jt.textures,Tn.probesMin.value=jt.min,Tn.probesMax.value=jt.max,Tn.probesResolution.value=jt.resolution,Tn.probesIntensity.value=jt.intensity}Po.upload(W,Kn(it),Tn,dt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Po.upload(W,Kn(it),Tn,dt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(W,"center",ne.center),Ft.setValue(W,"modelViewMatrix",ne.modelViewMatrix),Ft.setValue(W,"normalMatrix",ne.normalMatrix),Ft.setValue(W,"modelMatrix",ne.matrixWorld),j.uniformsGroups!==void 0){let jt=j.uniformsGroups;for(let gn=0,vi=jt.length;gn<vi;gn++){let ca=jt[gn];Fe.update(ca,dn),Fe.bind(ca,dn)}}return dn}function uh(E,X){E.ambientLightColor.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function fh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(E,X,ae){let j=rt.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),rt.get(E.texture).__webglTexture=X,rt.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ae,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let ae=rt.get(E);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,ae=0){pe=E,ue=X,te=ae;let j=null,ne=!1,Be=!1;if(E){let ze=rt.get(E);if(ze.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(W.FRAMEBUFFER,ze.__webglFramebuffer),Pe.copy(E.viewport),je.copy(E.scissor),Tt=E.scissorTest,be.viewport(Pe),be.scissor(je),be.setScissorTest(Tt),he=-1;return}else if(ze.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(ze.__hasExternalTextures)dt.rebindTextures(E,rt.get(E.texture).__webglTexture,rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Mt=E.depthTexture;if(ze.__boundDepthTexture!==Mt){if(Mt!==null&&rt.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}let Ze=E.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Be=!0);let ht=rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ht[X])?j=ht[X][ae]:j=ht[X],ne=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?j=rt.get(E).__webglMultisampledFramebuffer:Array.isArray(ht)?j=ht[ae]:j=ht,Pe.copy(E.viewport),je.copy(E.scissor),Tt=E.scissorTest}else Pe.copy(gt).multiplyScalar(We).round(),je.copy(Pt).multiplyScalar(We).round(),Tt=_t;if(ae!==0&&(j=H),be.bindFramebuffer(W.FRAMEBUFFER,j)&&be.drawBuffers(E,j),be.viewport(Pe),be.scissor(je),be.setScissorTest(Tt),ne){let ze=rt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,ze.__webglTexture,ae)}else if(Be){let ze=X;for(let Ze=0;Ze<E.textures.length;Ze++){let ht=rt.get(E.textures[Ze]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ze,ht.__webglTexture,ae,ze)}}else if(E!==null&&ae!==0){let ze=rt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ze.__webglTexture,ae)}he=-1};function pr(E){let X=rt.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=wt.textureFormatReadable(E.format),X.__typeReadable=wt.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,ae,j,ne,Be,et,ze=0){if(!(E&&E.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze){let ht=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Ze);try{let Mt=E.textures[ze],Ot=Mt.format,at=Mt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let Bt=pr(Mt);if(Bt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-j&&ae>=0&&ae<=E.height-ne&&W.readPixels(X,ae,j,ne,Re.convert(Ot),Re.convert(at),Be)}finally{be.bindFramebuffer(W.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(E,X,ae,j,ne,Be,et,ze=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze)if(X>=0&&X<=E.width-j&&ae>=0&&ae<=E.height-ne){let ht=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Ze);let Mt=E.textures[ze],Ot=Mt.format,at=Mt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let Bt=pr(Mt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,cn),W.bufferData(W.PIXEL_PACK_BUFFER,Be.byteLength,W.STREAM_READ),W.readPixels(X,ae,j,ne,Re.convert(Ot),Re.convert(at),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(W.READ_FRAMEBUFFER,ht);let nn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await hx(W,nn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,cn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Be),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(cn),W.deleteSync(nn),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,ae=0){let j=Math.pow(2,-ae),ne=Math.floor(E.image.width*j),Be=Math.floor(E.image.height*j),et=X!==null?X.x:0,ze=X!==null?X.y:0;dt.setTexture2D(E,0),be.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,et,ze,ne,Be),be.unbindTexture()},this.copyTextureToTexture=function(E,X,ae=null,j=null,ne=0,Be=0){let et,ze,Ze,ht,Mt,Ot,at,Bt,cn,nn=E.isCompressedTexture?E.mipmaps[Be]:E.image;if(ae!==null)et=ae.max.x-ae.min.x,ze=ae.max.y-ae.min.y,Ze=ae.isBox3?ae.max.z-ae.min.z:1,ht=ae.min.x,Mt=ae.min.y,Ot=ae.isBox3?ae.min.z:0;else{let Ft=Math.pow(2,-ne);et=Math.floor(E.width*Ft),ze=Math.floor(E.height*Ft),E.isDataArrayTexture?Ze=nn.depth:E.isData3DTexture?Ze=Math.floor(nn.depth*Ft):Ze=1,ht=0,Mt=0,Ot=0}j!==null?(at=j.x,Bt=j.y,cn=j.z):(at=0,Bt=0,cn=0);let tn=Re.convert(X.format),sn=Re.convert(X.type),it;X.isData3DTexture?(dt.setTexture3D(X,0),it=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(dt.setTexture2DArray(X,0),it=W.TEXTURE_2D_ARRAY):(dt.setTexture2D(X,0),it=W.TEXTURE_2D),be.activeTexture(W.TEXTURE0),be.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),be.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),be.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Pn=be.getParameter(W.UNPACK_ROW_LENGTH),Xt=be.getParameter(W.UNPACK_IMAGE_HEIGHT),fn=be.getParameter(W.UNPACK_SKIP_PIXELS),dn=be.getParameter(W.UNPACK_SKIP_ROWS),ls=be.getParameter(W.UNPACK_SKIP_IMAGES);be.pixelStorei(W.UNPACK_ROW_LENGTH,nn.width),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,nn.height),be.pixelStorei(W.UNPACK_SKIP_PIXELS,ht),be.pixelStorei(W.UNPACK_SKIP_ROWS,Mt),be.pixelStorei(W.UNPACK_SKIP_IMAGES,Ot);let _i=E.isDataArrayTexture||E.isData3DTexture,cs=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Ft=rt.get(E),Tn=rt.get(X),ai=rt.get(Ft.__renderTarget),jt=rt.get(Tn.__renderTarget);be.bindFramebuffer(W.READ_FRAMEBUFFER,ai.__webglFramebuffer),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let gn=0;gn<Ze;gn++)_i&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rt.get(E).__webglTexture,ne,Ot+gn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rt.get(X).__webglTexture,Be,cn+gn)),W.blitFramebuffer(ht,Mt,ht+et,Mt+ze,at,Bt,at+et,Bt+ze,W.DEPTH_BUFFER_BIT,W.NEAREST);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ne!==0||E.isRenderTargetTexture||rt.has(E)){let Ft=rt.get(E),Tn=rt.get(X);be.bindFramebuffer(W.READ_FRAMEBUFFER,$),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,ie);for(let ai=0;ai<Ze;ai++)_i?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ft.__webglTexture,ne,Ot+ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ft.__webglTexture,ne),cs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Tn.__webglTexture,Be,cn+ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Tn.__webglTexture,Be),ne!==0?W.blitFramebuffer(ht,Mt,ht+et,Mt+ze,at,Bt,at+et,Bt+ze,W.COLOR_BUFFER_BIT,W.NEAREST):cs?W.copyTexSubImage3D(it,Be,at,Bt,cn+ai,ht,Mt,et,ze):W.copyTexSubImage2D(it,Be,at,Bt,ht,Mt,et,ze);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else cs?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(it,Be,at,Bt,cn,et,ze,Ze,tn,sn,nn.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(it,Be,at,Bt,cn,nn.width,nn.height,Ze,tn,nn.data):W.texSubImage3D(it,Be,at,Bt,cn,et,ze,Ze,tn,sn,nn):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Be,at,Bt,et,ze,tn,sn,nn.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Be,at,Bt,nn.width,nn.height,tn,nn.data):W.texSubImage2D(W.TEXTURE_2D,Be,at,Bt,et,ze,tn,sn,nn);be.pixelStorei(W.UNPACK_ROW_LENGTH,Pn),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xt),be.pixelStorei(W.UNPACK_SKIP_PIXELS,fn),be.pixelStorei(W.UNPACK_SKIP_ROWS,dn),be.pixelStorei(W.UNPACK_SKIP_IMAGES,ls),Be===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(it),be.unbindTexture()},this.initRenderTarget=function(E){rt.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){ue=0,te=0,pe=null,be.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};function aa(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new Ei(n);return i.colorSpace=hn,i.anisotropy=4,i}function t_(s,e,t){return aa(256,256,(n,i,r)=>{let a=t?11:8,o=t?6:2;n.fillStyle=s?"#556365":"#97988e",n.fillRect(0,0,i,r);for(let c=0;c<a;c++)for(let h=0;h<o;h++){let f=(s?98:e?182:203)+(h*7+c*3)%13;n.fillStyle="rgb("+[f+(e?-8:8),f+(e?5:1),f+(e?6:-13)].join(",")+")",n.fillRect(h*i/o+1,c*r/a+1,i/o-2,r/a-2),n.fillStyle="rgba(255,255,255,.24)",n.fillRect(h*i/o+1,c*r/a+1,i/o-2,1)}let l=705;for(let c=0;c<4e3;c++)l=l*1664525+1013904223>>>0,n.fillStyle=c%2?"#ffffff13":"#282c3012",n.fillRect(l%256,(l>>>12)%256,1.6,1);if(t){let c=n.createLinearGradient(0,0,0,r);c.addColorStop(0,"#fff7d845"),c.addColorStop(.13,"#fff6e10b"),c.addColorStop(.27,"#28334a41"),c.addColorStop(.68,"#25314a67"),c.addColorStop(.85,"#2737494c"),c.addColorStop(1,"#17233499"),n.fillStyle=c,n.fillRect(0,0,i,r)}})}function gm(s,e,t){return aa(1024,256,(n,i,r)=>{let a=e?"#007e80":"#c45d2e",o=e?"01":"02",l=(c,h,f,u,d,p=600)=>{n.fillStyle=d,n.font=p+" "+u+"px system-ui",n.fillText(c,h,f)};if(t==="exit"){n.fillStyle="#232c31",n.fillRect(0,0,i,r),n.fillStyle="#ffcf4d",n.fillRect(16,22,310,209),l("\u2191  \u51FA\u53E3",40,154,82,"#1d2426"),l(e?"\u3075\u982D\u65B9\u9762":"\u6D77\u5CB8\u901A\u308A\u65B9\u9762",365,128,70,"#fff"),l(e?"Pier  /  Exit B":"Kaigan-dori  /  Exit A",371,200,38,"#d9e2e3");return}n.fillStyle="#f6f5ec",n.fillRect(0,0,i,r),n.fillStyle=a,n.fillRect(0,184,i,14),n.strokeStyle=a,n.lineWidth=13,n.beginPath(),n.arc(102,98,66,0,Math.PI*2),n.stroke(),n.textAlign="center",l(o,102,120,59,"#233642"),n.textAlign="left",l(s,211,113,86,"#27363a"),l(e?"Shibaura-futo":"Kaigan-dori",216,166,39,"#4e5857"),l(e?"\u6E7E\u5CB8\u7DDA":"\u2190  \u829D\u6D66\u3075\u982D",26,239,32,"#384740"),n.textAlign="right",l(e?"\u6D77\u5CB8\u901A\u308A  \u2192":"\u7D42\u70B9",998,239,32,"#384740")})}function n_(){return aa(256,128,(s,e,t)=>{s.fillStyle="#777c79",s.fillRect(0,0,e,t);for(let n=0;n<4;n++){s.fillStyle=n%2?"#a6aba4":"#9da49e",s.fillRect(n*64+2,2,60,t-4);for(let i=0;i<8;i++)s.fillStyle="#7b827b",s.fillRect(n*64+7+i*7,12,2,103)}})}function i_(s){return aa(768,224,(e,t,n)=>{e.fillStyle="#25343a",e.fillRect(0,0,t,n),e.fillStyle="#f1f2e6",e.font="bold 30px system-ui",e.fillText("1  \u306E\u308A\u3070\u3000\u3000\u5217\u8ECA\u6848\u5185",22,39),e.fillStyle="#0d191a",e.fillRect(9,56,750,158);let i=s?["\u6D77\u5CB8\u901A\u308A","\u7D42\u70B9"]:["\u7D42\u70B9","\u3054\u4E57\u8ECA\u3042\u308A\u304C\u3068\u3046"];for(let r=0;r<2;r++){let a=111+r*74;e.fillStyle=r?"#b7c7ac":"#89dca8",e.font="bold 36px system-ui",e.fillText(r?"\u3054\u6848\u5185":"\u884C\u3000\u5148",28,a),e.fillStyle="#ffd577",e.fillText(i[r],203,a)}e.fillStyle="#dae3dc",e.font="25px system-ui",e.fillText("\u6E7E\u5CB8\u7DDA",622,111)})}function s_(){return aa(64,64,(s,e,t)=>{s.fillStyle="#c89f45",s.fillRect(0,0,e,t),s.fillStyle="#e7bc48",s.fillRect(1,1,62,62);for(let n=8;n<64;n+=16)for(let i=8;i<64;i+=16)s.fillStyle="#b78835",s.beginPath(),s.arc(n+1,i+1,4,0,Math.PI*2),s.fill(),s.fillStyle="#faD566",s.beginPath(),s.arc(n,i,3.5,0,Math.PI*2),s.fill()})}function r_(){return aa(128,64,s=>{s.scale(64,32),s.translate(1,1);let e=s.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,"rgba(32,34,33,.55)"),e.addColorStop(.65,"rgba(28,32,32,.27)"),e.addColorStop(1,"rgba(25,29,28,0)"),s.fillStyle=e,s.fillRect(-1,-1,2,2)})}function a_(){return aa(320,512,s=>{s.fillStyle="#e7edef",s.fillRect(0,0,320,512),s.fillStyle="#185b70",s.fillRect(9,9,302,49),s.fillStyle="#fff",s.font="bold 25px system-ui",s.fillText("DRINK STAND",23,43),s.fillStyle="#26434c",s.fillRect(12,68,244,283);let e=["#a5cfa1","#80c3e0","#eea264","#d1c598","#cc7771","#83b1a3"];for(let t=0;t<3;t++)for(let n=0;n<6;n++){let i=21+n*39,r=84+t*92;s.fillStyle="#cbd8cd",s.fillRect(i+7,r,12,7),s.fillStyle=e[(n+t*2)%6],s.fillRect(i+3,r+7,22,42),s.fillStyle="#fff4cd",s.fillRect(i+3,r+27,22,9),s.fillStyle="#c4d4d5",s.fillRect(i-2,r+51,38,5),s.fillStyle="#9fe1e4",s.fillRect(i+4,r+58,21,5)}s.fillStyle="#2d434a",s.fillRect(264,202,43,91),s.fillStyle="#a7e6db",s.fillRect(270,212,31,19),s.fillStyle="#6c797a",s.fillRect(29,395,210,61),s.fillStyle="#273334",s.fillRect(38,402,192,43)})}function d2(s){s.deleteAttribute("uv");let e=["position","normal"],t=e.map(l=>s.getAttribute(l)),n=t[0].count;if(n>65535||s.index)return;let i=t.map(l=>new Uint32Array(l.array.buffer,l.array.byteOffset,l.array.length)),r=new Map,a=[],o=new Uint16Array(n);for(let l=0;l<n;l++){let c=l*3,[h,f]=i,u=[h[c],h[c+1],h[c+2],f[c],f[c+1],f[c+2]].join(","),d=r.get(u);d===void 0&&(d=a.length,r.set(u,d),a.push(l)),o[l]=d}a.length*24+o.byteLength>=n*24||(t.forEach((l,c)=>{let h=l.itemSize,f=new Float32Array(a.length*h);a.forEach((u,d)=>{for(let p=0;p<h;p++)f[d*h+p]=l.array[u*h+p]}),s.setAttribute(e[c],new kt(f,h))}),s.setIndex(new kt(o,1)))}var rs=new _s;rs.moveTo(-.27,.01);rs.quadraticCurveTo(-.32,.1,-.23,.11);rs.quadraticCurveTo(.01,.065,.15,.09);rs.quadraticCurveTo(.2,.09,.205,.18);rs.lineTo(.275,.64);rs.quadraticCurveTo(.29,.71,.34,.68);rs.lineTo(.267,.15);rs.quadraticCurveTo(.25,.032,.16,.025);rs.lineTo(-.24,-.01);rs.closePath();var ih=new Xr(rs,{depth:.49,bevelEnabled:!0,bevelSegments:1,bevelSize:.021,bevelThickness:.024,curveSegments:4});ih.translate(0,0,-.245);ih.rotateY(Math.PI/2);d2(ih);var m2=["#96aeb4","#d2cabc","#d5cabb","#baafa4","#d8cec0","#a6b2bb"],g2=["#688998","#8da7b0","#607989","#a3b5bb","#748f9b","#b2bfc0"],xm;function x2(s){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");function n(a,o,l,c,h){t.fillStyle=a,t.fillRect(o,l,c,h)}let i=[[0,5,14],[2,8,13],[2,4,9,12],[6,13],[1,8,10],[3,5,12],[]];for(let a=0;a<8;a++){t.save(),t.translate(a%4*128,Math.floor(a/4)*128),n(m2[a]||"#afb7b8",0,0,128,128);for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=l*32,h=o*32;if(a===7){n("#a4aeb0",c,h,32,1),n("#bdc3c1",c,h,1,32);continue}if(a===4){n("#c3cccc",c,h,32,32);for(let C=0;C<32;C+=4)n("#abb6b9",c+C,h,1,32);n("#83969e",c,h,32,3),n("#466779",c,h+5,32,7);for(let C=0;C<32;C+=8)n("#a6bdc1",c+C,h+5,1,7);n("#e2e3db",c,h+13,32,1),n("#9dadae",c,h+30,32,2);continue}let f=(o*11+l*7+a+o*l)%17,u=[1,2,4,5,3,1,1][a],d=[1,5,3,5,2,2,1][a],p=32-2*u,g=[28,17,24,19,25,26,29][a],m=c+u,x=h+d,M=a===0||a===5,b=i[a].includes(o*4+l);n("#495862",m,x,p,g);let y=t.createLinearGradient(0,x,0,x+g);if(y.addColorStop(0,b?"#e49b58":M?"#7494ac":"#536b77"),y.addColorStop(.32,b?"#ffe0a1":M?"#adc8d5":g2[f%6]),y.addColorStop(1,b?"#cf9160":M?"#3a596e":"#3c545e"),t.fillStyle=y,t.fillRect(m+1,x+1,p-2,g-2),n("#172e424a",m+1,x+1,p-2,2),n("#ffffff49",m+1,x+g-1,p-1,1),f%4===1&&!b){let C=4+f%7;n("#d7cab6",m+1,x+1,p-2,C);for(let T=2;T<C;T+=2)n("#8c827b80",m+1,x+T,p-2,1)}if(b?(n("#fff6cb",m+3,x+4,p-7,1),n("#7a4b3977",m+2,x+g-6,6,5),n("#66463c99",m+p-8,x+g-9,4,8)):M&&(n("#2c425633",m+1,x+g-9,9,8),n("#21374733",m+10,x+g-6,8,5)),!M&&a!==6&&f%4!==1&&f%3!==0){let C=2+f%5,T=2+f*3%5;for(let[_,w]of[[m+1,C],[m+p-1-T,T]]){n(b?"#b17a52ba":"#d6d5cb99",_,x+1,w,g-2);for(let O=1;O<w;O+=2)n("#382e3844",_+O,x+2,1,g-3)}}if(n("#192c404d",m+1,x+1,2,g-2),n("#1d2b393f",m+1,x+1,p-2,1),n("#f7f6dc4a",m+p-2,x+2,1,g-3),n(M?"#486374":"#798384",c+15,x+1,1,g-2),n("#e5e9dc9e",c+16,x+1,1,g-2),a===2)n("#546470",c,h+19,32,11),n("#93adb3",c+1,h+20,30,8),n("#e6e7d9",c,h+18,32,2),n("#707f85",c+15,h+20,1,8),n("#d8d1bc",c,h+29,32,3),(o+l*3)%5===0&&(n("#8e7859",c+2,h+15,9,4),n("#62805b",c+3,h+12,7,4));else if(a===6)if(n("#2a4755",c+1,h+7,31,2),n("#ffe8b6",c+3,h+4,26,1),(l+o)%4===0)n("#38464b",c+3,h+9,26,21),n("#7f9b9d",c+5,h+10,22,19),n("#3f535b",c+15,h+9,2,21),n("#dce3dd",c+12,h+17,1,5),n("#dce3dd",c+19,h+17,1,5);else{n("#304654",c+1,h+24,30,6),n("#d0ad80",c+1,h+23,30,1);for(let C=0;C<3;C++){let T=3+(C*3+f)%7;n(["#e7c595","#869990","#cf9878"][(f+C)%3],c+3+C*9,h+23-T,6,T)}}else M?(n("#cad7da",c,h,2,32),n("#496578",c,h+28,32,4),n("#a6bcc9",c,h+28,32,1)):(n("#f1e7d9",m-1,x+g,p+2,1),n("#71695e66",m-1,x+g+1,p+2,2),n("#968f8190",c,h+31,32,1))}if(a===7){n("#959e9d",0,0,128,128),n("#d6d7cf",2,2,124,124),n("#b7bab3",4,4,120,120);for(let o=19;o<123;o+=19)n("#adb1ac",o,5,1,117);n("#8a9390",10,11,33,22),n("#d2d2c5",9,9,31,19),n("#737e82",42,18,49,2),n("#737e82",89,19,2,63),n("#e3e4dc",42,17,48,1),n("#e3e4dc",88,19,1,61);for(let o of[76,90]){n("#9a9f9a",o+2,82,12,24),n("#d0d1c9",o,80,12,24);for(let l=83;l<102;l+=3)n("#9ca6a4",o+2,l,8,1)}}t.restore()}let r=new s.CanvasTexture(e);return r.colorSpace=s.SRGBColorSpace,r}function o_(s){if(xm)return xm;let e=new s.MeshStandardMaterial({map:x2(s),roughness:.79}),t={value:0},n,i=null;return e.onBeforeRender=(r,a)=>{(!n||n.parent!==a)&&(n=a.children.find(l=>l.isDirectionalLight));let o=n?.color;if(o&&o.r-o.b>.5){let l=performance.now();i??=l,t.value=Math.min(1,(l-i)/14e3)}else i=null,t.value=o&&o.b>o.r?1:0},e.onBeforeCompile=r=>{r.uniforms.urbanEvening=t,r.vertexShader=`attribute vec4 urbanTile;
varying vec3 urbanUv; varying vec3 faceInfo;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      bool roof = abs(normal.y) > 0.5;
      float width = abs(normal.x) > 0.5 ? length(instanceMatrix[2].xyz) : length(instanceMatrix[0].xyz);
      float bays = max(1.0, floor(width / (urbanTile.x==4.0?6.0:2.85) + 0.5));
      faceInfo=vec3(uv.x*bays,uv.y,urbanTile.w*4.+urbanTile.z);
      vec2 frontage = uv * vec2(bays, urbanTile.y) * 0.25 + urbanTile.zw;
      if (urbanTile.x == 7.0) frontage = vec2(0.43, 0.52);
      urbanUv = vec3(roof ? uv * 0.99 + 0.005 : frontage, roof ? 7.0 : urbanTile.x);
    `),r.fragmentShader=`uniform float urbanEvening; varying vec3 urbanUv; varying vec3 faceInfo;
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      vec2 tile = vec2(mod(urbanUv.z, 4.0), 1.0-floor(urbanUv.z/4.0));
      vec2 atlasSize = vec2(4.0, 2.0);
      // Keep the footprint inside the facade tile at smaller mip levels.
      vec2 dx=dFdx(urbanUv.xy), dy=dFdy(urbanUv.xy);
      float widthPx=max(length(dx),length(dy));
      float spread=1.0+0.48*smoothstep(0.024,0.13,widthPx);
      float edge=clamp(0.60*max(0.0,widthPx-0.018)*spread,0.004,0.085);
      vec2 coord=urbanUv.xy;
      // Offset each block of four floors by whole window bays, without changing mip gradients.
      if(urbanUv.z<4.0){
        vec2 block=floor(coord);
        vec3 q=fract(vec3(block.xyx+faceInfo.z)*vec3(.1031,.1137,.0973));
        q+=dot(q,q.yzx+19.19);
        vec2 r=fract((q.xx+q.yz)*q.zy);
        coord+=floor(4.*r)*.25;
      }
      // Replace a whole illuminated pane by an unlit one at the same scale.
      vec2 id=floor(urbanUv.xy*4.);
      float randomPane=fract(dot(id,vec2(.31871,.73211))+faceInfo.z*.855+id.x*id.y*.013);
      if(urbanUv.z<4.&&randomPane<.31){
        vec2 src=fract(coord*4.);
        vec2 off=vec2(1.,0.);
        if(urbanUv.z==2.)off=vec2(3.,1.);
        coord=(off+src)*.25;
      }
      vec2 withinTile = clamp(fract(coord), edge, 1.0-edge);
      vec3 paint = textureGrad(map, (tile+withinTile)/atlasSize,
        dx*spread/atlasSize, dy*spread/atlasSize).rgb;
      if(urbanUv.z<4.){
        paint*=.9+.2*randomPane;
      }
      if(urbanUv.z==0.0){
        vec3 ray=normalize(vViewPosition);
        float gradient=smoothstep(.08,.99,faceInfo.y);
        float lit=smoothstep(.09,.34,paint.r-paint.b);
        float reflection=1.-smoothstep(0.,.36,abs(ray.y+.09));
        vec3 tint=mix(vec3(.55,.71,.85),vec3(1.32,1.48,1.6),gradient);
        tint+=vec3(.86,.40,.14)*reflection;
        paint=mix(paint*tint,paint,lit);
        // Group windows with metal spandrels and full height vertical mullions.
        float bay=fract((faceInfo.x+.03)/5.);
        float aa=max(.001,abs(dx.x)*.8+abs(dy.x)*.8);
        float rib=(1.-smoothstep(.006,.006+aa,min(bay,1.-bay)))*min(1.,.018/aa);
        paint=mix(paint,vec3(.46,.53,.57),rib*.85);
        if(faceInfo.z>=2.)paint*=vec3(.87,1.06,1.02);
      }
      if(urbanUv.z<5.){
        float depth=smoothstep(0.,.42,faceInfo.y);
        paint*=.69+.35*depth;
      }
      if(urbanUv.z==1.||urbanUv.z==2.){
        paint*=.79+.32*faceInfo.y;
      }
      // Attenuate the lower wall and the shopfront beneath the projecting fascia.
      if(urbanUv.z<6.5){
        float foot=smoothstep(0.,urbanUv.z>5.5?.32:.09,faceInfo.y);
        paint*=.67+.33*foot;
        if(urbanUv.z>5.5) paint*=1.-.23*smoothstep(.72,1.,faceInfo.y);
      }
      float lamp=1.;
      if(urbanUv.z<5.5 && widthPx<.095){
        float nearPane=1.-smoothstep(.042,.095,widthPx);
        float room=randomPane;
        // Stagger a subset of warm rooms, with some already lit during the day.
        lamp=1.-nearPane*smoothstep(.22,.32,room)*(1.-smoothstep(room-.15,room,urbanEvening));
        vec3 eye=normalize(vViewPosition);
        float facing=abs(dot(eye,vNormal));
        float glint=1.-smoothstep(.0,.30,abs(facing-.47));
        float blue=smoothstep(.012,.12,paint.b-paint.r);
        float warm=smoothstep(.12,.30,paint.r-paint.b);
        paint=mix(paint,vec3(.41,.62,.81)*paint.g,(1.-lamp)*warm);
        paint+=vec3(.075,.10,.13)*(glint*nearPane*blue);
      }
      diffuseColor.rgb *= paint;
    `),r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance += paint * (lamp * 0.28 * smoothstep(0.12, 0.27, paint.r-paint.b));
    `)},xm=e,e}var _2=[["#e2eff8","#e4f3ec","#bcd5e2","#eae5db"],["#f0e6d6","#d8e4ec","#ede8e3","#e7cbb2"],["#faf1df","#ead0bc","#e1e6ea","#d5c4b3"],["#f9e7cf","#cfb2a3","#d7e2db","#f1efe2"],["#dce9ea","#ebeadf","#d2e0f0","#d7d5c9"]],_m=(s,e)=>_2[s][e>>>5&3];function vm(s,e){let{w:t,h:n,d:i,kind:r,near:a,seed:o}=s,l=_m(r,o);if(!a){e(0,0,0,t,n,i,r,l);return}let c=Math.min(n*.34,r===0?5.2:3.9),h=r===0&&o%3!==0,f=h?n*.82:n,u=h?t*.85:t,d=h?i*.85:i;if(e(0,0,0,t*.958,c,i*.958,r===4?4:6,l),e(0,c,0,t,f-c,i,r,l),h&&e(0,f,0,u,n-f,d,r,l),e(0,n,0,u,.34,d,7,r===0?"#587481":r===4?"#557887":"#d2c9b8"),r===3||r===4){let g=["#277374","#a25743","#485675","#c28c56"][o%4];e(0,c-.31,0,t*1.012,.39,i*1.012,7,g)}if(r===2){let g=t>i;e(g?-t*.31:0,c,g?0:-i*.31,g?Math.min(3,t*.18):t*1.012,n-c+.85,g?i*1.012:Math.min(3,i*.18),7,"#b2aaa0")}if(r===0){let g=Math.max(1,Math.round((f-c)/3.85)),m=o%2?"#b1c6d1":"#647c8a";for(let x=3+o%3;x<g;x+=4)e(0,c+(f-c)*x/g-.19,0,t+.34,.37,i+.34,7,m);h&&(e(0,f,.457*i,t*.83,.63,.048*i,7,"#57774c"),e(.458*t,f,0,.048*t,.61,i*.86,7,"#6e8753"));for(let x of[-1,1])e(x*u*.441,n+.34,0,.4,1.17,d*.875,7,"#8297a0");o%2&&(e(.18*u,n+.34,0,.25,6,.25,7,"#bec6c7"),e(.18*u,n+6.34,0,.34,.54,.34,7,"#ff5c31"))}if(r===2||r===1){let g=Math.max(1,Math.round((n-c)/(r===2?3.25:3.85)));for(let m=r===2?1:3;m<g;m+=r===2?1:3)e(0,c+(n-c)*m/g-.15,0,t+.52,.22,i+.52,7,r===2?"#ede8db":"#97a1a6");if(r===1&&o%2===0)for(let m of[-1,1])e(m*t*.435,c,0,.52,n-c+.68,i+.31,7,"#ddd3c5")}if(r!==4&&t>10&&i>9){for(let g of[-1,1])e(0,n+.34,g*(d-.27)/2,u,.44,.235,7,"#cccbc1");o%4===0&&e(u*.21,n+.36,-d*.25,u*.32,.52,d*.23,7,"#648457")}if(r===4&&t>25&&i>18)for(let g of[-1,1])e(0,n+.34,g*i*.25,t*.76,.34,i*.115,7,"#758796");if(r!==4&&t>14&&i>10&&o%3===1)for(let g=0;g<3;g++)e(u*.21,n+.91+g*.6,d*.15,u*(.35-g*.075),.59,d*(.23-g*.05),7,"#638282");else if(o%3===2&&t>11&&i>9){for(let g of[-1,1])e(g*u*.21,n+.47,-d*.15,.34,Math.min(4,n*.16),.34,7,"#849fa3");e(0,n+.45+Math.min(4,n*.16),-d*.15,u*.54,.36,d*.32,7,"#4d777e")}r!==4&&e(-u*.19,n+.34,-d*.14,u*.29,Math.min(3.5,n*.09),d*.27,7,"#c3c8c5"),n>24&&t>9&&i>9&&e(u*.17,n+.34,d*.19,Math.min(4,u*.22),1.16,Math.min(3,d*.25),7,"#8d999f")}var ah=new Set,ym=[],Mm=!1,f_=0,Em=0;function Cm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length;ah.size&&ah.clear(),f_=Em=0;let r=d_(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(n&&(r=T2(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}for(l_(r,a,o,l,c);ym.length;)l_(ym.pop(),a,o,l,c);return a}function d_(s,e,t,n,i){let r=null,a=O2(s,e,t,n);if(f_+=i?Math.abs(a):-Math.abs(a),i===a>0)for(let o=e;o<t;o+=n)r=u_(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=u_(o/n|0,s[o],s[o+1],r);return r&&oh(r,r.next)&&(ch(r),r=r.next),r}function la(s,e=s){let t=e===s,n=s,i;do i=!1,n!==n.next&&(ah.size===0||!ah.has(n))&&(oh(n,n.next)||mn(n.prev,n,n.next)===0)?((t||n===e)&&(e=n.prev),Mm=!0,ch(n),n=n.prev,i=!0):(t||n!==e)&&(n=n.next,i=!t);while(i||n!==e);return e}function l_(s,e,t,n,i){i&&P2(s,t,n,i);let r=s,a=!1,o=i?v2(s):!1,l=0;for(;s.prev!==s.next;){let c=s.prev,h=s.next,f=mn(c,s,h);if(f<0&&(o||(i?M2(s,t,n,i):y2(s)))){e.push(c.i,s.i,h.i),l-=f,ch(s),s=h,r=h;continue}if(o=!1,s=h,s===r){if(Mm=!1,s=la(s),Mm){r=s;continue}if(!a){s=S2(s,e),r=s,a=!0;continue}b2(s);break}}Em+=l}function v2(s){let e=s;do{if(mn(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==s);return!0}function y2(s){let e=s.prev,t=s,n=s.next,i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&!(i===p.x&&o===p.y)&&nd(i,o,r,l,a,c,p.x,p.y)&&mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M2(s,e,t,n){let i=s.prev,r=s,a=s.next,o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),g=Math.max(o,l,c),m=Math.max(h,f,u),x=wm(d,p,e,t,n),M=wm(g,m,e,t,n),b=s.prevZ;for(;b&&b.z>=x;){if(b.x>=d&&b.x<=g&&b.y>=p&&b.y<=m&&b!==a&&!(o===b.x&&h===b.y)&&nd(o,h,l,f,c,u,b.x,b.y)&&mn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let y=s.nextZ;for(;y&&y.z<=M;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==a&&!(o===y.x&&h===y.y)&&nd(o,h,l,f,c,u,y.x,y.y)&&mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function S2(s,e){let t=s,n=!1;do{let i=t.prev,r=t.next.next;g_(i,t,t.next,r,!1)&&lh(i,r)&&lh(r,i)&&(e.push(i.i,t.i,r.i),Em+=Math.abs(mn(i,t,r)),ch(t),ch(t.next),t=s=r,n=!0),t=t.next}while(t!==s);return n?la(t):t}function b2(s){let e=s;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&N2(e,t)){let n=x_(e,t);e=la(e,e.next),n=la(n,n.next),ym.push(n,e);return}t=t.next}e=e.next}while(e!==s)}var Sm=!1;function T2(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=d_(s,o,l,n,!1);c===c.next&&ah.add(c),i.push(D2(c))}i.sort(w2),E2(s.length/n,e.length),m_(t,t),Sm=!0;for(let r=0;r<i.length;r++)t=A2(i[r],t);return Sm=!1,la(t)}function w2(s,e){return s.x-e.x||s.y-e.y||(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)}function A2(s,e){let t=R2(s,e);if(!t)return e;let n=x_(t,s),i=n.next;m_(t,i.next),la(n.prev,n);let r=t.prev;return mn(r,t,s)===0&&(r.x-t.x)*(s.x-t.x)+(r.y-t.y)*(s.y-t.y)<0?t:la(t,t.next)}var p_=16,Sn=new Float64Array(0),td=0,bm=[],Tm=[];function E2(s,e){let t=Math.ceil((s+2*e)/p_)+e+2;Sn.length<t*4&&(Sn=new Float64Array(t*4)),td=0}function m_(s,e){let t=s;do{let n=td++;bm[n]=t;let i=t.x,r=t.y,a=t.x,o=t.y,l=0;do{let h=t.next;t.z=n,h.x<i&&(i=h.x),h.x>a&&(a=h.x),h.y<r&&(r=h.y),h.y>o&&(o=h.y),t=h}while(++l<p_&&t!==e);Tm[n]=t;let c=n*4;Sn[c]=i,Sn[c+1]=r,Sn[c+2]=a,Sn[c+3]=o}while(t!==e)}function C2(s,e){let t=s.z*4;e.x<Sn[t]&&(Sn[t]=e.x),e.y<Sn[t+1]&&(Sn[t+1]=e.y),e.x>Sn[t+2]&&(Sn[t+2]=e.x),e.y>Sn[t+3]&&(Sn[t+3]=e.y)}function c_(s){let e=Tm[s];for(;e.prev.next!==e;)e=e.next;return Tm[s]=e,e}function h_(s){let e=bm[s];for(;e.prev.next!==e;)e=e.next;return bm[s]=e,e}function R2(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(oh(s,t))return t;for(let u=0,d=0;u<td;u++,d+=4){if(i<Sn[d+1]||i>Sn[d+3]||Sn[d]>n||Sn[d+2]<=r)continue;let p=c_(u);t=h_(u);do{if(oh(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let g=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==p)}if(!a)return null;let o=a.x,l=a.y,c=Math.min(i,l),h=Math.max(i,l),f=1/0;for(let u=0,d=0;u<td;u++,d+=4){if(Sn[d+2]<o||Sn[d]>n||Sn[d+3]<c||Sn[d+1]>h)continue;let p=c_(u);t=h_(u);do{if(n>=t.x&&t.x>=o&&n!==t.x&&nd(i<l?n:r,i,o,l,i<l?r:n,i,t.x,t.y)){let g=Math.abs(i-t.y)/(n-t.x);(lh(t,s)||t.y===i&&t.next.y===i&&t.next.x>n)&&(g<f||g===f&&(t.x>a.x||t.x===a.x&&I2(a,t)))&&(a=t,f=g)}t=t.next}while(t!==p)}return a}function I2(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}var Ri=[],Uo=[],oa=new Uint32Array(0),sh=new Uint32Array(0),rh=new Uint32Array(256);function P2(s,e,t,n){let i=s,r=0;do i.z=wm(i.x,i.y,e,t,n),Ri[r++]=i,i=i.next;while(i!==s);L2(r);let a=null;for(let o=0;o<r;o++){let l=Ri[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,Ri.fill(null,0,r),Uo.fill(null,0,r)}function L2(s){if(s<=32){for(let e=1;e<s;e++){let t=Ri[e],n=t.z,i=e-1;for(;i>=0&&Ri[i].z>n;)Ri[i+1]=Ri[i],i--;Ri[i+1]=t}return}oa.length<s&&(oa=new Uint32Array(s),sh=new Uint32Array(s),Uo=new Array(s));for(let e=0;e<s;e++)oa[e]=Ri[e].z;Qf(s,Ri,oa,Uo,sh,0),Qf(s,Uo,sh,Ri,oa,8),Qf(s,Ri,oa,Uo,sh,16),Qf(s,Uo,sh,Ri,oa,24)}function Qf(s,e,t,n,i,r){rh.fill(0);for(let o=0;o<s;o++)rh[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){let l=rh[o];rh[o]=a,a+=l}for(let o=0;o<s;o++){let l=t[o],c=rh[l>>>r&255]++;n[c]=e[o],i[c]=l}}function wm(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function D2(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function nd(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function N2(s,e){let t=oh(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0;return s.next.i!==e.i&&(t||lh(s,e)&&lh(e,s)&&(mn(s.prev,s,e.prev)!==0||mn(s,e.prev,e)!==0))&&!U2(s,e)&&(t||F2(s,e))}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function oh(s,e){return s.x===e.x&&s.y===e.y}function g_(s,e,t,n,i=!0){let r=mn(s,e,t),a=mn(s,e,n),o=mn(t,n,s),l=mn(t,n,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:i?!!(r===0&&ed(s,t,e)||a===0&&ed(s,n,e)||o===0&&ed(t,s,n)||l===0&&ed(t,e,n)):!1}function ed(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function U2(s,e){let t=Math.min(s.x,e.x),n=Math.max(s.x,e.x),i=Math.min(s.y,e.y),r=Math.max(s.y,e.y),a=s;do{let o=a.next;if(a.x>n&&o.x>n||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<i&&o.y<i){a=o;continue}if(a.i!==s.i&&o.i!==s.i&&a.i!==e.i&&o.i!==e.i&&g_(a,o,s,e))return!0;a=o}while(a!==s);return!1}function lh(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function F2(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do{let a=t.next;t.y>r!=a.y>r&&i<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(n=!n),t=a}while(t!==s);return n}function x_(s,e){let t=Am(s.i,s.x,s.y),n=Am(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function u_(s,e,t,n){let i=Am(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ch(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ),Sm&&C2(s.prev,s.next)}function Am(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function O2(s,e,t,n){let i=s[e+1],r=0;for(let a=e,o=t-n;a<t;a+=n)r+=(s[o]-s[a])*(s[a+1]-i+(s[o+1]-i)),o=a;return r}var Wt=s=>document.getElementById(s);try{await B2()}catch(s){Wt("splash").hidden=!1,Wt("note").textContent="\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",Wt("retry").hidden=!1,Wt("retry").onclick=()=>location.reload(),console.error(s)}async function B2(){let s=await qm(gd.core);Wt("note").textContent="\u7DDA\u8DEF\u3068\u8857\u3092\u6E96\u5099\u4E2D\u2026",await new Promise(requestAnimationFrame);let e=new th({antialias:!0}),t=new zr,n=new An(60,1,.28,11e3);document.body.append(e.domElement);let i=[[2050,2625],[1815,2533],[1551,2430],[1254,2314],[1167,2280],[1090,2254],[1049,2243],[1008,2234],[975,2233],[948,2238],[925,2245],[905,2257],[884,2273],[868,2292],[854,2320],[846,2358],[849,2401],[865,2440],[886,2465],[906,2482],[928,2494],[949,2501],[973,2504],[998,2502],[1018,2498],[1038,2490],[1060,2478],[1087,2451],[1106,2417],[1118,2370],[1118,2284],[1119,2131],[1116,1883],[1115,1719],[1113,1508],[1119,1439],[1137,1346],[1167,1244],[1205,1137],[1268,955],[1335,757],[1370,684],[1408,630],[1510,480]],r=new Bs(i.map(([v,S])=>new U(v,0,S)));r.arcLengthDivisions=4800;let a=r.getLength();function o(v){let S=r.getPointAt(Math.max(0,Math.min(1,v/a)));return S.y=54-34*ur.smoothstep(v,650,1950),S}let l=Array.from({length:Math.floor(a/4)},(v,S)=>o(S*4));function c(v,S,D,P,R){if(v<680||v>1700||S<550||S>2650)return!1;let N=Math.cos(R/100),F=Math.sin(R/100);return l.some(k=>Math.abs((k.x-v)*N+(k.z-S)*F)<D/2+6&&Math.abs((k.z-S)*N-(k.x-v)*F)<P/2+6)}let h=1,f=0,u=0;function d(){e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(135e4/innerWidth/innerHeight))*h),e.setSize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.fov=Qt&&n.aspect<1?70:60,n.updateProjectionMatrix(),jn()}let p=v=>(t.add(v),v),g=(...v)=>new U(...v),m=v=>new $e(v),x=p(new jr(16764827,2.65)),M=p(new Zr(16774896,8549014,1.47));x.position.set(-2,3,-6),t.fog=new Br(16302234,39e-5);let b=1707,y=new Un(Uint8Array.from({length:256*256},()=>(b=b*16807%2147483647)%256),256,256,hr);y.wrapS=y.wrapT=ps,y.generateMipmaps=!0,y.magFilter=rn,y.minFilter=Bi,y.needsUpdate=!0;let C={value:y},T=p(new Kt(new sr(9e3,48,24),new di({side:On,depthWrite:!1,uniforms:{grain:C,day:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float day;uniform sampler2D grain;
float n(vec2 p){return texture2D(grain,p/256.).r;}
void main(){vec3 p=normalize(v);float h=max(p.y,0.);float d=length(p-normalize(vec3(-.08,.105+day*.38,-1.)));
vec3 c=mix(mix(vec3(1.,.68,.43),vec3(.81,.91,1.),day),mix(vec3(.064,.21,.42),vec3(.06,.38,.86),day),1.-exp(-3.6*h));
c+=vec3(1.,.51,.17)*exp(-6.*d)+vec3(1.,.86,.65)*(1.-smoothstep(.021,.023,d));
vec2 st=p.xz*vec2(3.,5.)/(max(p.y,.0)+.082);
float mist=n(st)*.52+n(st*2.1)*.27+n(st*4.3)*.14+n(st*8.6)*.07;
float veil=smoothstep(.45,.72,mist)*smoothstep(0.,.13,h);
c=mix(c,mix(vec3(.64,.38,.34),vec3(1.,.99,.95),day)+vec3(.56,.38,.21)*exp(-3.*d),veil*.52);
c+=vec3(.48,.14,.042)*exp(-11.*d);
c=mix(c,mix(vec3(.939,.527,.323),vec3(.708,.823,.93),day),smoothstep(.0,.09,-p.y));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));function _(v,S){return p(new Kt(v,new Mn({color:S,side:Jn})))}function w(v,S,D,P,R,N,F){let k=_(new ui(P,R,N),F);return k.position.set(v,S,D),k}let O=new Set;function I(v,S){let D=new vt;return D.setAttribute("position",new Ye(v,3)),D.computeVertexNormals(),_(D,S)}let G=w(-3500,-2,2500,3e4,3,27114,6782548);G.material.onBeforeCompile=v=>{v.uniforms.grain=C,v.fragmentShader=`uniform sampler2D grain;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 land=vViewPosition.xz;
vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
diffuseColor.rgb*=.56+.54*texture2D(grain,world.xz*.00008).r+.36*texture2D(grain,world.xz*.00072).r;`)},G.renderOrder=-3;let Y=[];function H(v,S,D,P){Y.push(v,0,S,v,0,P,D,0,S,D,0,S,v,0,P,D,0,P)}H(-18500,16057,24500,29e3),H(11500,-11e3,24500,16057);for(let v of s.waterarea)for(let S of Cm(v))Y.push(v[S*2],0,v[S*2+1]);let $=I(Y,2649479);$.renderOrder=-2,$.material.depthFunc=Ir;let ie={value:0};$.material.onBeforeCompile=v=>{v.uniforms.tide=ie,v.vertexShader=`varying vec3 ocean;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ocean=position;`),v.uniforms.grain=C,v.uniforms.sunDay=T.material.uniforms.day,v.fragmentShader=`uniform sampler2D grain; uniform float tide,sunDay; varying vec3 ocean;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
vec3 eye=normalize(ocean-cameraPosition);
vec2 uv=ocean.xz*vec2(.00025,.0013);
float rip=texture2D(grain,uv).r*.5+texture2D(grain,uv*2.9+vec2(.00019,.00061)*tide).r*.31+texture2D(grain,uv*6.7+vec2(-.0005,.0013)*tide).r*.19;
float large=texture2D(grain,ocean.xz*.000038).r;
vec3 ray=normalize(vec3(-.08,.105+sunDay*.38,-1.));
float along=dot(normalize(eye.xz),normalize(ray.xz));
float gloss=pow(max(along,0.),75.)*exp(-3.*abs(eye.y+ray.y));
float glint=smoothstep(.54,.76,rip+large*.06);
float fresnel=pow(1.+eye.y,2.);
outgoingLight=mix(vec3(.009,.086,.119),vec3(.27,.48,.58),.06+.58*fresnel+.21*large+.31*(rip-.5));
outgoingLight+=gloss*mix(vec3(1.,.49,.19),vec3(.95,.96,1.),sunDay)*(.34+glint*2.6);
#include <opaque_fragment>`)};let ue=new Map;function te(v,S,D,P=!1){let R=v.length/8,N=new Int16Array(R*12),F=D===5592164,k=P||F?new Int8Array(R*4):null,ee=R*4>65535?new Uint32Array(R*6):new Uint16Array(R*6),V=P?1:D===5001312?2:2.2,re=32;for(let z=0;z<v.length;z+=2)for(;Math.max(Math.abs(v[z]-S.x),Math.abs(v[z+1]-S.z))*re>32766;)re/=2;for(let z=0;z<R;z++){let q=z*4;for(let Z=0;Z<4;Z++){let se=q+Z;N[3*se]=Math.round((v[2*se]-S.x)*re),N[3*se+2]=Math.round((v[2*se+1]-S.z)*re),k&&(k[se]=Z%2?-127:127)}ee.set([q,q+1,q+2,q+2,q+1,q+3],z*6)}let oe=new vt;if(oe.setAttribute("position",new kt(N,3)),k&&oe.setAttribute("roadSide",new kt(k,1,!0)),F){let z=new Uint8Array(R*4);for(let q=0;q<R;q++)z[q*4+2]=z[q*4+3]=255;oe.setAttribute("along",new kt(z,1,!0))}if(oe.setIndex(new kt(ee,1)),!ue.has(D)){let z=new Mn({color:D,side:Jn});P&&(z.onBeforeCompile=Z=>{Z.vertexShader=`attribute float roadSide; varying float across;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
across=roadSide;`),Z.fragmentShader=`varying float across;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float d=abs(across), fw=max(.008,fwidth(across));
    float curb=smoothstep(.78-fw,.78+fw,d);
    float stripe=1.-smoothstep(.012,.012+fw,abs(d-.665));
    float centre=1.-smoothstep(.012,.012+fw,d);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.408,.36),curb*.87);
    diffuseColor.rgb+=vec3(.54,.53,.48)*(stripe+.47*centre)*min(1.,.027/fw)*(1.-smoothstep(100.,410.,vViewPosition.z));`)}),F&&(z.transparent=!0,z.opacity=.48,z.depthFunc=Pr,z.forceSinglePass=!0,z.onBeforeCompile=Z=>{Z.vertexShader=`attribute float roadSide,along; varying vec2 shadeUv;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shadeUv=vec2(roadSide,along);`),Z.fragmentShader=`varying vec2 shadeUv;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     diffuseColor.a*=(1.-smoothstep(.42,1.,abs(shadeUv.x)))*(1.-smoothstep(.18,1.,shadeUv.y));`)});let q=z.onBeforeCompile;z.onBeforeCompile=Z=>{q(Z),Z.vertexShader=Z.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,"+(F?"-1.":"1.")+",0.);")},z.customProgramCacheKey=()=>String(D),ue.set(D,z)}let le=p(new Kt(oe,ue.get(D)));return le.position.set(S.x,V,S.z),le.scale.setScalar(1/re),le}let pe=[];function he(v){let S=[];for(let D=0;D<v.length;D+=4){let P=v[D],R=v[D+1],N=v[D+2],F=v[D+3];if(P>920&&P<2140&&R>2280&&Math.abs(R-2480-(P-1675)*.392)<40||P>=2030&&P<2480&&Math.abs(R-(2640-Math.max(0,P-2250)*.42))<37)continue;let k=Math.hypot(N-P,F-R),ee=(F-R)/k*4,V=(P-N)/k*4;S.push(P+ee,R+V,P-ee,R-V,N+ee,F+V,N-ee,F-V)}return S}let Q=new Jt,Pe=new ui,je=new Mn;je.onBeforeCompile=v=>{v.uniforms.cityAtlas={value:uh.map},v.vertexShader=`varying vec3 cityUV; varying float fadeTop;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float code=floor(instanceColor.r*255.+.5);
 float kind=mod(code,8.);
 float width=length(abs(normal.x)>.5?instanceMatrix[2].xyz:instanceMatrix[0].xyz);
 float height=length(instanceMatrix[1].xyz);
 vec2 repeats=max(vec2(1.),floor(vec2(width/(kind==4.?6.:2.85),height/(kind==4.?6.:kind==2.?3.25:3.85))+.5));
 vec2 offset=vec2(mod(floor(code/8.),4.),floor(code/32.));
 cityUV=abs(normal.y)>.5?vec3(uv*.91+.045,7.):vec3((uv*repeats+offset)*.25,kind);
 fadeTop=uv.y;
 vColor.rgb=vec3(instanceColor.g,instanceColor.b,kind==0.?1.:instanceColor.b*.94);
 `),v.fragmentShader=`uniform sampler2D cityAtlas; varying vec3 cityUV; varying float fadeTop;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 dx=dFdx(cityUV.xy),dy=dFdy(cityUV.xy);
 vec2 cell=vec2(mod(cityUV.z,4.),1.-floor(cityUV.z*.25));
 float footprint=max(length(dx),length(dy));
 vec2 coord=cityUV.xy;
 if(cityUV.z<4.){
   vec2 block=floor(coord);
   coord+=.25*floor(4.*fract(vec2(.443,.711)*block.x+vec2(.718,.257)*block.y));
 }
 vec2 f=fract(coord);
 float edge=clamp(footprint*.63,.006,.09);
 vec2 scale=vec2(.25,.5);
 vec3 pane=textureGrad(cityAtlas,(cell+clamp(f,edge,1.-edge))*scale,dx*scale,dy*scale).rgb;
 if(cityUV.z==7.)diffuseColor.rgb*=.56+pane*.88;
 else {
   vec3 wall=mix(pane,vec3(.51,.54,.55),smoothstep(.18,.7,footprint));
   diffuseColor.rgb*=wall*(.81+.54*fadeTop);
 }
 `)};let Tt=new ui,de=Tt.index.array;Tt.setIndex([...de.slice(0,18),...de.slice(24)]);let Xe=new Mn,st=[13418929,10135988,14275008,10921379,11510684,12894908],ft=Vm();function We(v){let S={x:v.i*850+425,z:v.j*850+425},D=he(v.road),P=he(v.railway),R=[],N=[],F=[],k=v.buildings;for(let ee=0;ee<k.length;ee+=7){let V=k[ee],re=k[ee+1],oe=k[ee+2],le=k[ee+3],z=k[ee+4];!c(V,re,oe,le,z)&&!Wm(V,re,oe,le,z,k[ee+5]/4)&&Math.hypot(V-1440,re-1950)>40+(oe+le)/2&&R.push([V,re,oe,le,z,k[ee+5]/4,k[ee+6]])}if(D.length&&N.push(te(D,S,7699072,!0)),P.length&&N.push(te(P,S,5001312)),R.length){let ee={},V=[],re=p(new yn(Tt,je,R.length)),oe=[];N.push(re),re.instanceColor=new Ui(new Uint8Array(R.length*3),3,!0);let le=new $e;if(R.forEach(([z,q,Z,se,we,Ae,xe],Me)=>{let ke=(Math.imul(z,73856093)^Math.imul(q,19349663)^Math.imul(Z,83492791))>>>0,De;if(z>100&&z<2300&&q>100&&q<3300&&(De={x:z,z:q,w:Z,h:Ae,d:se,rotation:-we/100,kind:xe,seed:ke,blocks:re,i:Me,roofLink:ee,roof:-1},pe.push(De)),xe!==4&&Z>24&&se>22&&Ae>18){let It=function(Je,St,Zt,qt,Hn,ws,gr){V.push([z+Z*Je*pt+se*St*Gt,Ae+Zt,q+se*St*pt-Z*Je*Gt,qt*Z,ws,Hn*se,gr,Le])},Le=-we/100;De&&(De.roof=V.length);let Oe=ke%5,pt=Math.cos(Le),Gt=Math.sin(Le);if(Oe===0&&(It(-.24,-.19,.85,.24,.28,1.8,6914681),It(.16,.12,1,.34,.51,2.1,4351353)),Oe===1&&(It(0,0,1.7,.62,.26,3.5,12105896),It(0,0,4.04,.24,.22,1.3,16050390)),Oe===2&&(It(.15,.11,2,.34,.56,4.1,9082783),It(-.16,-.1,1.22,.27,.18,2.6,12106683)),Oe===3&&(It(.21,-.04,.62,.37,.69,1.4,6719066),It(-.21,.1,2.56,.23,.29,5.28,13092285)),Oe===4)for(let Je of[-1,1])It(Je*.18,.04,1.1,.22,.43,2.34,7703447)}Q.position.set(z,Ae/2,q),Q.scale.set(Z,Ae,se),Q.rotation.y=-we/100,Q.updateMatrix(),re.setMatrixAt(Me,Q.matrix),le.set(_m(xe,ke)),re.instanceColor.setXYZ(Me,(xe+8*(ke&15))/255,le.r,le.g);let ot=Math.min(Z,se)*.52,Ee=Ae*1.7;oe.push(z-ot,q,z+ot,q,z+Ee*.33-ot,q+Ee,z+Ee*.33+ot,q+Ee)}),N.push(te(oe,S,5592164)),V.length){let z=p(new yn(Pe,Xe,V.length));ee.mesh=z,V.forEach(([q,Z,se,we,Ae,xe,Me,ke],De)=>{Q.position.set(q,Z,se),Q.scale.set(we,Ae,xe),Q.rotation.y=ke,Q.updateMatrix(),z.setMatrixAt(De,Q.matrix),z.setColorAt(De,m(Me))}),F.push({x:S.x,z:S.z,objects:[z],roof:!0})}}F.push({x:S.x,z:S.z,objects:N}),F.obstacles=ft.add(R);for(let ee of F)O.add(ee);return F}function mt(v){ft.remove(v.obstacles);for(let S of v){O.delete(S);for(let D of S.objects)t.remove(D),D.isInstancedMesh?D.dispose():D.geometry.dispose()}}for(let v of s.bins)We(v);s.bins=null;let Vt=Ym(gd.tiles,We,mt),gt=new U,Pt=[];function _t(v,S,D,P,R,N,F,k=0){Pt.push([v,S,D,P,R,N,F,k])}function ge(v,S,D,P){let R=Math.hypot(D-v,P-S),N=(D-v)/R,F=(P-S)/R;function k(ee,V,re,oe,le,z,q){_t(v+ee*N-V*F,re,S+ee*F+V*N,oe,le,z,q,-Math.atan2(F,N))}return[k,R]}let Te=16775132;for(let[v,S,D,P,R]of[[5403,13210,3721,10308,1],[3642,13564,2139,10964,-1],[1434,12184,2867,10131,1],[5252,14968,6941,13120,0]]){let[N,F]=ge(v,S,D,P);R||(N(F/2,0,3,F+250,10,410,8752003),N(F/2,0,8,F+175,1,250,7372900));let k=R?5:10;N(F/2,0,k,F+90,2.16,84,4014923);for(let V of[-35,35])N(F/2,V,k+1.1,F,.035,2,Te);for(let V=190;V<F-115;V+=60)N(V,0,k+1.1,29,.035,3,Te);for(let V of[1,-1]){for(let re=-27;re<=27;re+=6)N(V>0?36:F-36,re,k+1.1,38,.035,3,Te);for(let re of[-18,18])N(V>0?310:F-310,re,k+1.1,53,.035,10,Te)}for(let V of[-1,1]){for(let re=0;re<6;re++)N(460+re*152,20*V,k+1.1,39,.035,4,Te);for(let re=60;re<F;re+=60)N(re,40*V,k+1.27,1.45,.38,1.45,16770722);N(F/2,V*46,k-2,F+110,1,7,7567224)}if(v==5403){["111001111001111","101101111001001","110101110101101"].forEach((re,oe)=>{for(let le=0;le<15;le++)re[le]=="1"&&N(149-Math.floor(le/3)*7,(oe-1)*16+(le%3-1)*4,k+1.1,7.02,.035,4.02,Te)});for(let re=0;re<22;re++)N(-65-re*28,0,8,3,2,re%5==0?34:9,16767368),N(-65-re*28,0,4,2,7,2,7434612);for(let re=0;re<14;re++)N(-5,re*5-32,6.23,1.05,.3,1.5,5439429)}let ee=R?-R:-1;N(F/2,150*ee,k-1,F,1,38,7435380),N(F/2,150*ee,k+.2,F,.5,2,15184705);for(let V=100;V<F;V+=380)N(V,91*ee,k-1,33,1,153,7829882)}for(let v=0;v<7;v++){let[S]=ge(5080,13100,3400,10200);S(230+v*355,-370,3.5,31,1,470,8750211),S(230+v*355,-370,4.5,2,.5,470,16037465)}for(let[v,S,D]of[[3540,12300,-1],[4040,12040,1],[2570,13025,-1]]){let[P]=ge(v,S,v-500,S-866);P(0,0,4,870,1,350,10527388),P(0,0,22,650,37,100,15262670),P(0,0,33,648,9,105,3690855);for(let R=-304;R<=304;R+=19)P(R,0,42,5,3,102,Te);P(0,0,43,600,3,20,7443358);for(let R=-270;R<=270;R+=90){P(R,74*D,14,11,10,66,14011830),P(R,129*D,11,8,9,65,Te),P(R,103*D,11,6,7,10,Te);for(let N of[-1,1]){for(let F=0;F<6;F++)P(R+N*(5+F*4.6),(130+F*2.4)*D,11+F*.48,5,2,14-F*1.55,Te);P(R+N*11,125*D,9,5,5,10,4678538)}P(R,135*D,6,60,1,13,5790561),P(R,157*D,14,24,3,8,Te),P(R,157*D,19,4,14,12,1857927)}}_t(3670,52,12170,20,104,20,14538956),_t(3670,104,12170,39,16,39,3427936),_t(3670,114,12170,42,4,42,Te);let Ce=[],Qe=new Map;for(let v of s.road)for(let S=2;S<v.length;S+=2){let D=v[S-2],P=v[S-1],R=v[S]-D,N=v[S+1]-P;if(P<1490||P>2420||D>1450||!(R*R+N*N))continue;let F=[D,P,R,N,1/(R*R+N*N)];for(let k=Math.floor((Math.min(D,D+R)-7)/64);k<=Math.floor((Math.max(D,D+R)+7)/64);k++)for(let ee=Math.floor((Math.min(P,P+N)-7)/64);ee<=Math.floor((Math.max(P,P+N)+7)/64);ee++){let V=k*1e3+ee;Qe.has(V)||Qe.set(V,[]),Qe.get(V).push(F)}}function Ge(v){if(v.x>1195||v.z>2290)return!0;for(let[S,D,P,R,N]of Qe.get(Math.floor(v.x/64)*1e3+Math.floor(v.z/64))||[]){let F=v.x-S,k=v.z-D,ee=Math.max(0,Math.min(1,(F*P+k*R)*N));if((F-ee*P)**2+(k-ee*R)**2<38)return!1}return!0}let At=[],lt=1546/Math.hypot(1546,606),Nt=606/Math.hypot(1546,606),xt=(v,S,D)=>g(902+lt*v-Nt*S,D,2177+Nt*v+lt*S),Ct=16315881,W=12240846,ln=8491940,Ut=4740197;function wt(v,S,D,P,R,N=!1){let F=S.clone().sub(v),k=F.length(),ee=v.clone().lerp(S,.5),V=new En;if(N)V.setFromUnitVectors(g(0,1,0),F.normalize());else{let re=g(F.z,0,-F.x);re.lengthSq()<1e-6&&re.set(-Nt,0,lt),re.normalize(),F.normalize(),V.setFromRotationMatrix(new ut().makeBasis(re,F.clone().cross(re),F))}At.push({p:ee,rot:V,scale:N?g(D,k+.12,D):g(D,P,k+.06),c:R,round:N})}let be=(v,S,D,P,R,N,F)=>wt(xt(v,D,P),xt(S,D,P),R,N,F),on=(v,S,D,P,R,N,F)=>wt(xt(v,D,S),xt(v,P,S),R,N,F),rt=355,dt=1230;be(rt,dt,0,52,32,2,ln),be(rt,dt,0,61.35,33,1.7,Ut),be(rt,dt,0,62.56,1,.84,W);for(let v of[-1,1]){be(rt,dt,16.4*v,62.65,.6,1.5,Ct),be(rt,dt,v*10,53.2,9,.35,Ut),be(rt,dt,v*15.7,54,.5,2.2,Ct),be(rt,dt,v*15,62.27,.28,.1,Te);for(let S=rt;S<dt-8;S+=16)be(S,S+7,v*8,62.28,.27,.08,Te);for(let S of[51.8,61.6])be(rt,dt,v*16,S,1.3,1.6,Ct);for(let S=0;S<70;S++){let D=rt+S*12.5;wt(xt(D,16*v,S%2?52:61.6),xt(D+12.5,16*v,S%2?61.6:52),.78,.78,W),S%2===0&&wt(xt(D,16*v,52),xt(D,16*v,61.6),.85,.85,Ct)}}for(let v of[545,1115]){be(v-15,v+15,0,2,57,7,9148059),be(v-12,v+12,0,7,54,4,W),on(v,46,-21,21,9,8,Ct),on(v,122.8,-19,19,6.8,6.4,Ct);for(let S of[-1,1])wt(xt(v,22*S,7),xt(v,19*S,62),9,7.6,Ct),wt(xt(v,19*S,61),xt(v,17*S,126),6.8,5.4,Ct),be(v-3.8,v+3.8,S*17,126,6,1.6,W),be(v-1,v+1,S*17,127.25,1.2,1.2,15944240)}for(let v of[431,1229]){for(let S of[-1,1])be(v-11,v+11,S*15,28,10,56,13817300),be(v-9,v+9,S*17,60,6.2,13,Ct);on(v,49,-18,18,21,5,W),be(v-15,v+15,0,2,45,6,ln)}for(let v of[-1,1])for(let[S,D,P]of[[431,545,10],[545,1115,50],[1115,1229,10]]){let R=N=>xt(N,17*v,N<=545?65+61*((N-431)/114)**1.25:N>=1115?65+61*((1229-N)/114)**1.25:70+56*((N-830)/285)**2);for(let N=0;N<P;N++){let F=S+(D-S)*N/P,k=S+(D-S)*(N+1)/P,ee=(F+k)/2;wt(R(F),R(ee),1.35,1.35,Ct,!0),wt(R(ee),R(k),1.35,1.35,Ct,!0),N&&wt(R(F),xt(F,v*16.4,62),.37,.37,W,!0)}}for(let v of[!0,!1]){let N=function(F,k=0,ee=0){let V=F/R,re=P.getPointAt(V),oe=P.getTangentAt(V);return re.add(g(-oe.z*k,ee,oe.x*k))},S=v?rt:dt,D=v?[xt(S,0,61.35),xt(292,0,61.35),g(1118,59,2263),g(970,54,2180),g(850,47,2100),g(740,42,2028),g(560,33,1940),g(430,25,1890),g(275,16,1830),g(60,7,1730),g(-100,1,1650)]:[xt(S,0,61.35),xt(1260,0,61.35),g(2110,60,2638),g(2200,58,2643),g(2316,54,2624),g(2500,45,2545),g(2670,36,2501),g(2890,25,2570),g(3070,14,2690),g(3310,1,2850)],P=new Bs(D),R=Math.ceil(P.getLength()/10);Ce[v?0:1]=Array.from({length:R+1},(F,k)=>N(k,0,k===0?.85:1.1));for(let F=0;F<R;F++){if(wt(N(F),N(F+1),22,2.2,Ut),F<13){let k=32-F*.55;wt(N(F,0,-9.35),N(F+1,0,-9.35),k,2,ln);for(let ee of[-1,1])wt(N(F,ee*(k/2-.5),-9),N(F+1,ee*(k/2-.775),-9),1.2,1.8,Ct),wt(N(F,ee*(k/2-.5),-9),N(F+1,ee*10,-1),1,1,W)}for(let k of[-1,1])wt(N(F,k*10.7,1),N(F+1,k*10.7,1),.72,2.1,Ct),wt(N(F,k*9,-1.5),N(F+1,k*9,-1.5),2,1.6,ln);if(wt(N(F,0,1.45),N(F+1,0,1.45),.8,1,W),F%6===0&&N(F).y>6){let k=null;for(let ee of[0,1,-1,2,-2]){let V=F+ee;if(!(V<0||V>=R||k))for(let re of[8.5,12,16,21]){let oe=[N(V,-re,-3),N(V,re,-3)];if(oe.every(le=>Ge(le)&&!l.some(z=>z.y<le.y+3&&Math.hypot(z.x-le.x,z.z-le.z)<9))){k=oe;break}}}if(k){wt(...k,4,2.7,W);for(let ee of k)wt(ee,g(ee.x,-1,ee.z),3.5,3.5,12567489,!0)}else for(let ee of[0,7,-7,14,-14,20,-20]){let V=N(F,ee,-3);if(!(!Ge(V)||l.some(re=>re.y<V.y+3&&Math.hypot(re.x-V.x,re.z-V.z)<9))){wt(N(F,Math.min(-10,ee-2),-3),N(F,Math.max(10,ee+2),-3),4,3.1,W),wt(V,g(V.x,-1,V.z),4.3,4.3,12567489,!0);break}}}}}Qe.clear();for(let v of[!0,!1]){let S=At.filter(P=>P.round===v),D=p(new yn(v?new xs(.5,.5,1,8):Pe,new Mn,S.length));S.forEach(({p:P,scale:R,rot:N,c:F},k)=>{D.setMatrixAt(k,new ut().compose(P,N,R)),D.setColorAt(k,m(F))})}for(let[v,S]of[[3990,8600],[2700,6650],[2450,5250],[3500,9250],[1830,4180],[4810,10040],[5910,11180]]){let[D]=ge(v,S,v-30,S-100);D(0,0,6,125,12,27,8798006),D(0,0,13,126,4,29,2637397),D(-42,0,24,21,21,22,Te);for(let P=0;P<5;P++)for(let R=-2;R<=2;R++)D(P*16-15,R*4.6,19,15,8+(P+R+3)%3*2,4,[12408115,3699347,12556633,14540238][(P+R+4)%4]);D(-42,0,32,24,3,24,4018784),D(-42,0,38,2,14,2,Te);for(let P=0;P<20;P++)for(let R of[-1,1])D(-66-P*6,R*(12+P*1.4),.45,8,.35,2+P*.32,8630709)}for(let[v,S]of[[1610,7060],[1490,6340],[1620,6810]]){let[D]=ge(v,S,v-400,S-880);for(let P=-5;P<=5;P++)for(let R=-4;R<=4;R++)D(P*16,R*10,5,15,8+(P*R+25)%3*3,8,[11947573,4547959,12499871,4684160][(P+R+12)%4])}function L(v,S,D,P,R){_t(v,.85,S,D,2.3,P,6842727,R),_t(v,2.12,S,D+.7,.35,P+.7,11511704,R)}L(2334,4575,151,61,-.98),L(2519,4517,129,61,.59),L(2441,4503,238,18,.59),_t(8506,1.25,2502,104,.6,104,7108734);for(let v=0;v<2;v++){let S=8477+v*39;_t(S,6.5,2466,36,11,21,15067625),_t(S,12.2,2466,37,.8,22,5268860),_t(S,10.7,2476.6,35,1.1,.25,2651265);for(let D=-2;D<=2;D++)_t(S+D*6.1,5.8,2476.6,5.94,8.2,.3,8887212)}_t(8466,10,2487,7,18,7,15067357),_t(8466,18.7,2487,10,3.9,10,3363431),_t(8466,20.8,2487,11,.5,11,14604221),_t(8466,21.5,2487,.6,.9,.6,14825497),_t(8473,6,2510,.16,10,.16,15327444);for(let v=0;v<5;v++)_t(8473+v*.55,10.9-v*.09,2510,.56,.75-v*.08,.75-v*.08,v%2?16775660:15424300);ft.landmarks(Pt,Ce,l);let A=p(new yn(Pe,new Mn,Pt.length));Pt.forEach(([v,S,D,P,R,N,F,k],ee)=>{Q.position.set(v,S,D),Q.scale.set(P,R,N),Q.rotation.y=k,Q.updateMatrix(),A.setMatrixAt(ee,Q.matrix),A.setColorAt(ee,m(F))});let K=14763808,ye=16774366,me=[];function Ie(v,S,D,P){let R=S.clone().sub(v),N=new En,F=R.length();N.setFromUnitVectors(g(0,1,0),R.normalize()),me.push([new ut().compose(v.clone().lerp(S,.5),N,g(D,F,D)),P])}let Ne=[[0,45],[40,29],[76,20],[105,14],[145,10],[180,8],[210,6],[250,4]];for(let v=1;v<Ne.length;v++){let[S,D]=Ne[v-1],[P,R]=Ne[v],N=v==3||v==6?ye:K;for(let F of[-1,1])for(let k of[-1,1]){let ee=g(F*D,S,k*D),V=g(F*R,P,k*R);Ie(ee,V,2,N),Ie(ee,g(-F*R,P,k*R),.95,N),Ie(ee,g(F*R,P,-k*R),.95,N),Ie(V,g(-F*R,P,k*R),1,N)}}for(let[v,S]of[[147,40],[250,19]])w(0,v,0,S,13,S,ye),w(0,v,0,S+1,7,S+1,4280423);for(let v=0;v<8;v++)Ie(g(0,253+v*10,0),g(0,263+v*10,0),4-v*.43,v%2?K:ye);for(let v=1;v<Ne.length;v++){let[S,D]=Ne[v-1],[P,R]=Ne[v],N=(S+P)/2,F=(D+R)/2;for(let k of[-1,1])Ie(g(k*F,N,-F),g(k*F,N,F),.8,K),Ie(g(-F,N,k*F),g(F,N,k*F),.8,K)}for(let v of[138,156,243,257])w(0,v,0,v<200?42:20,2,v<200?42:20,K);{let v=p(new yn(new xs(1,1,1,6),new Mn,me.length));me.forEach(([S,D],P)=>{v.setMatrixAt(P,S),v.setColorAt(P,m(D))}),me.length=0,w(0,1,0,107,3.3,107,12367528),w(0,10.4,0,63,16,63,14538431),w(0,15,0,64,3.7,64,4546931),w(0,19,0,66,1.6,66,16049870);for(let S of[-1,1])for(let D of[-1,1])w(44*S,4,44*D,13,5,13,8617847)}function J(v,S=0,D=0){let P=o(v),R=o(v+1).sub(o(v-1)).normalize();return P.add(g(-R.z*S,D,R.x*S))}let ce=[2280,3210],Ue=["\u829D\u6D66\u3075\u982D","\u6D77\u5CB8\u901A\u308A"],tt=[];function B(v,S,D,P,R){let N=S.clone().sub(v),F=v.clone().lerp(S,.5);tt.push([F,N,D,P,R])}for(let v=0;v<a-3;v+=3){let D=function(P,R,N,F,k){(S===3||v%6===0)&&B(J(v,P,R),J(v+S,P,R),N,F,k)},S=v>=1860&&v<3276&&![2208,2304,3138,3234].includes(v-v%6)?6:3;if(v%30===0&&!ce.some(P=>v>P-78&&v<P+35))for(let P of[-1,1]){let R=P*4.64;B(J(v,R,1.1),J(v,R,4.3),.095,.1,5400176),B(J(v,R,4.3),J(v,R-P*.59,4.44),.096,.096,5400176),B(J(v,R-P*.54,4.39),J(v,R-P*.84,4.39),.3,.105,16773307)}D(0,-1.16,9.8,2,8948103),D(0,-.14,9.25,.16,5067095);for(let P of[-1,1])ce.some(R=>v>=R-69&&v<R+27)||(D(P*4.62,.45,.34,1.28,12105388),D(P*4.62,1.17,.18,.14,4018528)),D(P*4.25,.12,.14,.15,16764263),v%15===0&&!ce.some(R=>v>=R-69&&v<R+27)&&(B(J(v,P*4.6,1),J(v,P*4.6,1.51),.12,.12,5268332),B(J(v,P*4.58,1.49),J(v+.48,P*4.58,1.49),.2,.17,16760656));if(v%36===0&&v>930&&Math.abs(v-1080)>12){let P=J(v,0,-2);l.some(R=>R.y<P.y-6&&Math.hypot(R.x-P.x,R.z-P.z)<9)||B(P,g(P.x,0,P.z),2,2,10067100)}}let fe=p(new kn),ve=[],Re=new Qi,Ve=g(0,1,0);function Fe(v,S=1,D=1){return v.wrapS=v.wrapT=ps,v.repeat.set(S,D),new Zn({map:v})}let yt=Fe(s_(),9),Se=Fe(a_()),Lt=Fe(n_(),2,5),nt=Fe(r_());nt.transparent=!0,nt.depthWrite=!1;for(let[v,S]of ce.entries()){let D=new kn,P=new Map,R=v?15958850:48551;ve.push(D),fe.add(D);let N=Fe(t_(!1,!v,!0)),F=Fe(gm(Ue[v],!v,"name")),k=Fe(gm(Ue[v],!v,"exit")),ee=Fe(i_(!v)),V=new Mn({color:R,emissive:R,emissiveIntensity:.23});for(let re of[-1,1]){let oe=function(z,q,Z,se,we,Ae,xe){B(J(z-se/2,re*q,Z),J(z+se/2,re*q,Z),we,Ae,xe)},le=function(z,q,Z,se,we,Ae,xe="side"){let Me=o(q+1).sub(o(q-1)).normalize(),ke=g(-Me.z,0,Me.x),De=xe==="floor"?Ve:xe==="roof"?g(0,-1,0):xe==="back"?Me:xe==="front"?Me.clone().negate():ke.clone().multiplyScalar(-re),ot=Math.abs(De.y)>.5?Me:g(0,0,0).crossVectors(Ve,De);z===N&&re<0&&(ot=ot.clone().negate());let Ee=new ut().makeBasis(ot,g(0,0,0).crossVectors(De,ot),De).scale(g(we,Ae,1)).setPosition(J(q,re*Z,se));P.has(z)||P.set(z,[]),P.get(z).push(Ee)};for(let z=S-67.5;z<S+27;z+=3){let q=(Z,se,we,Ae,xe)=>oe(z,Z,se,3,we,Ae,xe);q(6.5,.14,5.4,1.6,11909818),q(3.82,.75,.08,.21,R),q(8.99,1.55,.16,1.21,7900825),q(8.99,2.19,.18,.085,13949661),q(6.25,5.95,6.25,.25,4546933),q(3.23,5.75,.15,.35,R),le(N,z,6.5,.96,3.004,5.4,"floor"),le(yt,z,4.33,.983,3.004,.36,"floor"),le(Lt,z,6.25,5.79,3.005,6.15,"roof");for(let Z of[4.45,8.1])oe(z,Z,5.62,2.82,.31,.14,5726827),oe(z,Z,5.53,2.7,.21,.06,16774872)}for(let z=S-69;z<=S+27;z+=12)z>S-69&&z<S+27&&le(nt,z,7.35,.968,1.72,1.35,"floor"),oe(z,7.35,3.31,.36,.36,4.82,15265255),oe(z,7.35,1.36,.4,.4,.8,6649218),oe(z,7.35,3.15,.39,.39,.35,R),oe(z,6.25,5.38,.24,6.12,.22,11845828);for(let z=S-63;z<S+27;z+=24){oe(z,8.62,3.04,4.75,.14,1.29,3228753),le(F,z,8.53,3.04,4.62,1.16);for(let q of[-1,1])oe(z+q*2,8.62,2.24,.085,.09,.51,3622228);le(nt,z,7.38,.977,3.6,1.36,"floor");for(let q=0;q<4;q++){let Z=z-.96+q*.64;le(V,Z,7.38,1.41,1,1),oe(Z,7.38,1.36,.5,.46,.08,4741209),oe(Z-.305,7.38,1.68,.044,.37,.055,5662313),oe(Z-.305,7.5,1.56,.044,.048,.23,5662313)}oe(z,7.38,1.28,2.55,.12,.12,4412760);for(let q of[-1,1])oe(z+q*.8,7.38,1.13,.12,.12,.35,4608595);oe(z+3.65,8.21,2.07,1.24,.87,2.2,13095121),le(nt,z+3.65,8.1,.97,2.37,1.76,"floor"),le(Se,z+3.65,7.755,2.07,1.2,2.08)}for(let[z,q]of[[S-66,F],[S-48,re<0?ee:k],[S-31,k],[S-18,F],[S+9,re<0?ee:k],[S+24,F]]){let Z=q===ee?3.16:3.6;oe(z,5.45,4.43,.15,Z+.09,1.03,2307141),le(q,z-.13,5.45,4.43,Z,q===ee?.94:.9,"front"),le(q,z+.13,5.45,4.43,Z,q===ee?.94:.9,"back");for(let se of[-1,1])oe(z,5.45+se*1.25,5.35,.05,.05,.87,3425873)}}for(let[re,oe]of P){let le=new yn(re===V?ih:Re,re,oe.length);oe.forEach((z,q)=>le.setMatrixAt(q,z)),D.add(le)}}let He=p(new kn),Rt=new Map,un=new Mn;un.onBeforeCompile=v=>{v.vertexShader=`varying vec3 concrete;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float span=length(instanceMatrix[2].xyz);
 float height=length(instanceMatrix[1].xyz);
 concrete=vec3(position.y+.5,(position.z+.5)*(span>4.5?2.:1.),abs(height-1.28)<.015&&abs(normal.x)>.9?1.:0.);`),v.fragmentShader=`varying vec3 concrete;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(concrete.z>.5){
  float fw=clamp(fwidth(concrete.y),.001,.25);
  float joint=1.-smoothstep(.002,.003+fw,abs(fract(concrete.y+.5)-.5));
  float shade=.68+.34*smoothstep(.11,.96,concrete.x);
  diffuseColor.rgb*=shade*(1.-joint*.4*min(.006/fw,1.));
 }`)};let si;{let oe=function(q){re.push(q)},v=document.createElement("canvas");v.width=v.height=512;let S=v.getContext("2d"),D=1818,P=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296,R=(q,Z,se,we,Ae)=>{S.fillStyle=Ae,S.fillRect(q,Z,se,we)},N=S.createImageData(512,512);for(let q=0;q<512;q++)for(let Z=0;Z<512;Z++){let se=4*(512*q+Z),we=85+36*P()-14*Math.cos(q*.06)*Math.sin(Z*.085);N.data.set([we,we*.957,we*.917,255],se)}S.putImageData(N,0,0);for(let q=0;q<15100;q++){let Z=448*P(),se=512*P(),we=1+6*P(),Ae=1+5*P();R(Z,se+2,we,Ae,"#332b2955"),R(Z,se,we,Ae,["#8b8278","#534f4c","#696764","#817b76","#4a4947","#a19a91"][Math.floor(P()*6)])}for(let q=64;q<512;q+=128){R(41,q-23,371,54,"#211d1d95"),R(43,q-21,362,45,"#524c46"),R(43,q-21,362,36,"#b4aba0"),R(43,q-21,362,3,"#dfd8c9"),R(43,q+12,362,3,"#837b73"),R(157,q-16,134,28,"#a09a8f");for(let Z of[115,333]){R(Z-31,q-22,62,43,"#524339"),R(Z-27,q-19,54,34,"#736053");for(let se of[-1,1]){let we=Z+se*19;R(we-6,q-11,12,24,"#362e29"),R(we-6,q-10,10,20,"#9b7656"),R(we-5,q-9,9,3,"#ecbb8d"),R(we-3,q-4,6,7,"#353635"),R(we-3,q-4,6,3,"#b4af9e")}}}for(let q of[115,333]){let Z=S.createLinearGradient(q-55,0,q+55,0);Z.addColorStop(0,"#9d4e2300"),Z.addColorStop(.5,"#863a17a1"),Z.addColorStop(1,"#9d4e2300"),R(q-55,0,110,512,Z);let se=S.createLinearGradient(q-30,0,q+38,0);se.addColorStop(0,"#24191400"),se.addColorStop(.5,"#201411cf"),se.addColorStop(1,"#2b1b1200"),R(q-30,0,68,512,se)}let F=S.createLinearGradient(163,0,285,0);F.addColorStop(0,"#26232300"),F.addColorStop(.5,"#20191766"),F.addColorStop(1,"#26232300"),R(163,0,122,512,F);for(let q=0;q<12e3;q++)R(P()*448,P()*512,1.6,1.5,P()<.5?"#ffffff33":"#15131644");R(450,0,62,512,"white"),R(454,0,32,512,"#898789"),R(456,0,2,512,"#d5cdc0"),R(483,0,3,512,"#494749");for(let q=0;q<512;q+=128)R(454,q,32,4,"#403d3c"),R(455,q+4,30,2,"#e0dace"),R(467,q+13,7,5,"#3d4143");let k=new Ei(v);k.colorSpace=hn,k.wrapT=ps,k.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy());let ee=new Zn({map:k,vertexColors:!0});ee.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    if(uv.x>490.)vColor.rgb=mix(vColor.rgb,vec3(.193,.173,.163),smoothstep(26.,99.,-mvPosition.z)*.93);`)};let V=new kn,re=[];for(let q of[-1,1]){let Z=q*2.15;oe([[-1.57,-.055,8880765,3],[-1.39,.012,16777215,29],[1.39,.012,16777215,419],[1.57,-.055,8880765,445]].map(([se,we,Ae,xe])=>[Z+se,we,Ae,xe]));for(let se of[-1,1]){let we=Z+.78*se;oe([[-.098,.013,4732722],[-.092,.043,8937033],[-.024,.052,7099201],[-.024,.14,5717814],[-.048,.18,11640208],[-.034,.19,14802905],[.034,.19,13224652],[.048,.18,10983560],[.024,.14,6241073],[.024,.052,7753532],[.092,.043,8545877],[.098,.013,4272684]].map(([Ae,xe,Me])=>[we+Ae,xe,Me]))}}for(let q of[-3.88,0,3.88]){let Z=q===0?.3:.142;oe([[q-Z,-.055,4802889],[q-Z,.113,7894645],[q-Z,.12,16777215,455],[q+Z,.12,16777215,485],[q+Z,.113,7697002],[q+Z,-.055,5065030]])}let le=re.flat(),z=le.length;for(let q=0;q<a-3;q+=216){let Z=Math.min(q+216,a-3),se=o((q+Z)/2);se.multiplyScalar(256).round().multiplyScalar(1/256);let we=[q];for(let Oe=q;Oe<Z;){let pt=1.5,Gt=o(Oe);for(let It of[18,9,4.5,3]){if(Oe+It>Z)continue;let Je=o(Oe+It);if([.5,.25,.75].every(St=>o(Oe+It*St).distanceToSquared(Gt.clone().lerp(Je,St))<225e-6)){pt=It;break}}Oe=Math.min(Oe+pt,Z),we.push(Oe)}let Ae=we.length*z,xe=new Int16Array(Ae*3),Me=new Uint16Array(Ae*2),ke=new Uint8Array(Ae*3),De=[],ot=le.map(Oe=>m(Oe[2]).toArray().map(pt=>Math.round(255*pt)));we.forEach((Oe,pt)=>{let Gt=o(Oe+1).sub(o(Oe-1)).normalize(),It=o(Oe).sub(se);if(le.forEach(([Je,St,Zt,qt=504],Hn)=>{let ws=pt*z+Hn;xe.set([Math.round(256*(It.x-Je*Gt.z)),Math.round(256*(It.y+St)),Math.round(256*(It.z+Je*Gt.x))],ws*3),Me.set([qt,Math.round((Oe-q)*512/3)],ws*2);let gr=1-.09*(1+Math.cos(Oe*.17+Je*.31)),ko=qt===504&&St===.19?1:gr;for(let da=0;da<3;da++)ke[ws*3+da]=Math.round(ot[Hn][da]*ko)}),pt){let Je=(pt-1)*z;for(let St of re){for(let Zt=0;Zt<St.length-1;Zt++){let qt=Je+Zt;De.push(qt,qt+1,qt+z,qt+z,qt+1,qt+z+1)}Je+=St.length}}});let Ee=new vt;Ee.setAttribute("position",new kt(xe,3)),Ee.setAttribute("uv",new kt(Me,2)),Ee.setAttribute("color",new kt(ke,3,!0)),Ee.setIndex(De);let Le=new Kt(Ee,ee);Le.position.copy(se),Le.scale.setScalar(1/256),V.add(Le)}k.repeat.set(1/512,1/512),He.parent.add(V),si=V}{let D=function(V,re,oe,le){S.fillStyle=le,S.beginPath(),S.arc(V,re,oe,0,Math.PI*2),S.fill()},F=function(V,re,oe,le,z,q,Z=!1){let se=J(V,re-le/2,oe),we=J(V,re+le/2,oe);Z&&([se,we]=[we,se]);let Ae=q/4+.004,xe=Ae+.242;for(let[Me,ke,De]of[[se,Ae,0],[we,xe,0],[se,Ae,1],[we,xe,0],[we,xe,1],[se,Ae,1]])R.push(Me.x,Me.y+z*De,Me.z),N.push(ke,De*.99+.005)},v=document.createElement("canvas");v.width=512,v.height=256;let S=v.getContext("2d");S.fillStyle="#16232a",S.fillRect(0,0,128,256);for(let V of[49,128,207])D(64,V,37,"#435056"),D(64,V,33,"#090f16"),D(64,V,27,V===49?"#1cd79c":"#223037"),V===49&&(S.shadowColor="#41ffad",S.shadowBlur=20,D(64,V,23,"#61ffc9"),D(64,V,16,"#cdfff2"),S.shadowBlur=0);for(let V of[1,2,3]){let re=V*128;if(S.fillStyle="#28343e",S.fillRect(re,0,128,256),S.fillStyle=V===3?"#ffb449":"#faf5df",S.fillRect(re+6,6,116,244),S.fillStyle="#172332",V===3)for(let oe of[24,138])S.beginPath(),S.moveTo(re+15,oe),S.lineTo(re+45,oe),S.lineTo(re+112,oe+49),S.lineTo(re+45,oe+98),S.lineTo(re+15,oe+98),S.lineTo(re+78,oe+49),S.fill();else S.font="bold 86px system-ui",S.textAlign="center",S.fillText(V===1?"4":"2",re+64,99),S.font="bold 49px system-ui",S.fillText("\u4E21",re+64,162),S.fillStyle="#137477",S.fillRect(re+6,182,116,52)}let P=new Ei(v);P.colorSpace=hn,P.anisotropy=2;let R=[],N=[];for(let V of[1452,1791,2142,2346,2682,3072]){B(J(V,-4.11,.03),J(V,-4.11,2.83),.134,.134,4938594),B(J(V,-4.11,-.06),J(V,-4.11,.51),.37,.35,10132369),B(J(V+.08,-4.11,3.5),J(V+.34,-4.11,3.5),.72,1.36,2503740),F(V-.026,-4.11,2.84,.66,1.32,0);for(let oe of[4.04,3.63,3.22])B(J(V-.23,-4.11,oe),J(V,-4.11,oe),.49,.045,2634039);B(J(V,-4.11,1.38),J(V,-4.11,1.96),.25,.24,16763996)}for(let V of ce)B(J(V+6,-3.72,-.06),J(V+6,-3.72,1.64),.076,.076,5200224),F(V+5.93,-3.72,1.63,.38,.71,1);for(let V=1245;V<1530;V+=30){let re=o(V),oe=o(V+8).sub(re).normalize(),le=re.clone().sub(o(V-8)).normalize(),z=oe.x*-le.z+oe.z*le.x>0,q=z?-4.39:4.39;Math.abs(oe.dot(le))>.99993||(B(J(V,q,.98),J(V,q,1.86),.07,.09,4477539),F(V-.1,q,1.26,.41,.75,3,!z))}let k=new vt;k.setAttribute("position",new Ye(R,3)),k.setAttribute("uv",new Ye(N,2));let ee=new Kt(k,new Zn({map:P,side:Jn}));fe.add(ee)}for(let v of tt){let S=Math.floor(v[0].z/260)+":"+Math.floor(v[0].x/420);Rt.has(S)||Rt.set(S,[]),Rt.get(S).push(v)}for(let v of Rt.values()){v.sort((D,P)=>P[2]-D[2]);let S=new yn(Pe,un,v.length);S.userData={p:v[v.length>>1][0],all:v.length,far:v.filter(D=>D[2]>=.34).length,mid:v.filter(D=>D[2]>=.13).length},He.add(S),v.forEach(([D,P,R,N,F],k)=>{Q.position.copy(D),Q.scale.set(R,N,P.length()+.04),Q.lookAt(D.clone().add(P)),Q.updateMatrix(),S.setMatrixAt(k,Q.matrix),S.setColorAt(k,m(F))})}Rt.clear(),tt.length=0;let pi,Bn,Gs,mi,Gi,ri,bn=!1,gi={},xi=null,fr=0,as=0,Vs=new Bs([[5790,300,13940],[4770,420,12100],[3900,510,10300],[3120,530,8740],[2200,425,6400],[1960,330,4900],[1870,260,3080],[1650,290,2110],[910,370,1100],[340,445,760],[55,400,140]].map(v=>g(...v)));Vs.arcLengthDivisions=1200;let dr=Vs.getLength(),Hs=0,Kn=!0,os=!1;function hh(v){let S=Vs.getPointAt(v),D=Vs.getTangentAt(v),P=Vs.getTangentAt(Math.min(1,v+.035));pi=S.x,Gs=S.y,Bn=S.z,mi=Math.atan2(D.x,-D.z),Gi=Math.max(-.17,Math.min(.17,(Math.atan2(P.x,-P.z)-mi)*.55));let R=ur.smoothstep(v,.875,.975);mi+=R*(Math.atan2(-pi,Bn)-mi),Gi*=1-R,ri=-.045+.09*Math.sin(v*Math.PI)-.39*ur.smoothstep(v,.955,1)}let uh=o_(nh);function fh(v){let S=new ui,D=new Ui(new Float32Array(v*4),4);S.setAttribute("urbanTile",D);let P=p(new yn(S,uh,v));return P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Io),D.setUsage(Io),P}let pr=new Map;for(let v of pe){let S=Math.floor(v.x/300)*100+Math.floor(v.z/300);pr.has(S)||pr.set(S,[]),pr.get(S).push(v)}function E(v,S,D){for(let P=Math.floor((v.x-S)/300);P<=Math.floor((v.x+S)/300);P++)for(let R=Math.floor((v.z-S)/300);R<=Math.floor((v.z+S)/300);R++){let N=pr.get(P*100+R);if(N)for(let F of N){let k=(F.x-v.x)**2+(F.z-v.z)**2;k<=S*S&&D(F,k)}}}let X=1,ae=1;for(let v=1180;v<3260;v+=40){let S=0,D=0;E(o(v),630,(P,R)=>{if(D++,R<32400){if(!P.cost){let N=0;vm({...P,near:!0},()=>N++),P.cost=N}S+=P.cost}}),X=Math.max(X,S),ae=Math.max(ae,D)}let j=fh(X),ne=fh(ae),Be=new ut().makeScale(0,0,0),et=new $e,ze=[],Ze=-1e3,ht=0,Mt=0;function Ot(v,S){if(v.hidden!==S&&(v.hidden=S,v.saved||(v.saved=new ut,v.blocks.getMatrixAt(v.i,v.saved),v.roof>=0&&(v.tops=[0,1].map(D=>{let P=new ut;return v.roofLink.mesh.getMatrixAt(v.roof+D,P),P}))),v.blocks.setMatrixAt(v.i,S?Be:v.saved),v.blocks.instanceMatrix.addUpdateRange(v.i*16,16),v.blocks.instanceMatrix.needsUpdate=!0,v.roof>=0)){let D=v.roofLink.mesh;for(let P of[0,1])D.setMatrixAt(v.roof+P,S?Be:v.tops[P]);D.instanceMatrix.addUpdateRange(v.roof*16,32),D.instanceMatrix.needsUpdate=!0}}function at(){if(zt&&Math.abs(xn-Ze)<10||!zt&&Ze===-1e3)return;Ze=zt?xn:-1e3;let v=[];if(zt){let D=o(xn);E(D,600,(P,R)=>{P.r=R,v.push(P)}),v.sort((P,R)=>P.r-R.r)}let S=new Set(v);for(let D of ze)S.has(D)||Ot(D,!1);j.count=ne.count=ht=0;for(let D of v){if(D.x===1164&&D.z===1905){Ot(D,!0);continue}D.near=D.r<22500&&ht<80,D.near&&ht++;let P=D.near?j:ne;if(P.count+(D.near?D.cost:1)>P.instanceMatrix.count){Ot(D,!1);continue}Ot(D,!0);let R=D.rotation,N=Math.cos(R),F=Math.sin(R);vm(D,(k,ee,V,re,oe,le,z,q)=>{let Z=P.count++;Q.position.set(D.x+k*N+V*F,ee+oe/2,D.z+V*N-k*F),Q.rotation.set(0,R,0),Q.scale.set(re,oe,le),Q.updateMatrix(),P.setMatrixAt(Z,Q.matrix),P.setColorAt(Z,et.set(q)),P.geometry.attributes.urbanTile.setXYZW(Z,z,z===6?1:Math.max(1,Math.round(oe/(z===2?3.25:z===4?6:3.85))),(D.seed&3)/4,(D.seed>>>2&3)/4)})}for(let D of[j,ne])if(D.count)for(let P of[D.instanceMatrix,D.instanceColor,D.geometry.attributes.urbanTile])P.clearUpdateRanges(),P.addUpdateRange(0,D.count*P.itemSize),P.needsUpdate=!0;ze=v,Mt=Math.max(Mt,ht)}function Bt(v,S){let D=document.createElement("canvas");D.width=1024,D.height=512;let P=D.getContext("2d");function R(Z,se,we,Ae,xe,Me=0){P.fillStyle=xe,P.beginPath(),P.roundRect(Z,se,we,Ae,Me),P.fill()}function N(Z,se,we){let Ae=P.createLinearGradient(0,Z,0,Z+se);return we.forEach((xe,Me)=>Ae.addColorStop(Me/(we.length-1),xe)),Ae}function F(Z,se,we,Ae,xe){P.textAlign="center",P.font="bold "+Ae+"px system-ui",P.fillStyle=xe,P.fillText(we,Z,se)}let k=N(59,132,["#132633","#284351","#547581","#283e49","#1b3240"]);R(0,0,1024,256,N(0,256,["#74828d","#e6eced","#a1acb6","#f9faf8","#8b98a1"])),R(0,19,1024,10,v),R(0,43,1024,125,"#21313a"),R(0,172,1024,22,v),R(0,196,1024,5,"#345766");for(let Z=0;Z<4;Z++){let se=3+255*Z;for(let we=0;we<2;we++){let Ae=se+we*73;R(Ae+2,47,71,114,"#101e2b",7),R(Ae+5,52,65,106,k,6),R(Ae+8,58,59,4,"#f4e5b4b0"),R(Ae+6,135,62,17,"#235463"),R(Ae+14,64,2,73,"#ccd8da88"),R(Ae+55,64,2,73,"#ccd8da99"),P.fillStyle="#d6edff21",P.beginPath(),P.moveTo(Ae+8,121),P.lineTo(Ae+57,53),P.lineTo(Ae+67,53),P.lineTo(Ae+67,75),P.lineTo(Ae+8,142),P.fill()}R(se+150,30,103,216,"#475563",5);for(let we=0;we<2;we++){let Ae=se+153+we*50;R(Ae,33,47,210,"#ccd4d5",3),R(Ae+4,53,38,94,"#192734",6),R(Ae+7,56,32,88,k,4),R(Ae,172,47,22,v),R(Ae,196,47,5,"#345766"),R(Ae+4,232,39,4,"#82909b")}R(se+193,23,16,6,"#e6784e"),Z===1&&(R(se+33,7,106,31,"#16212b",3),F(se+85,29,S?"\u829D\u6D66\u3075\u982D":"\u6D77\u5CB8\u901A\u308A",18,"#ffd991")),Z===2&&F(se+71,224,"BAY   LINE",15,"#305260")}for(let Z=0;Z<2;Z++){let se=Z*260;R(se,256,260,256,"#dbe4e5"),R(se,260,260,189,"#122836",18),R(se+9,297,242,110,N(297,110,["#13242f","#2e5363","#6a8590","#223948"]),14),R(se+122,298,7,107,"#15242a"),R(se+13,392,234,12,"#192831"),R(se+48,265,165,29,"#0b141b",5),F(se+130,287,S?"\u829D\u6D66\u3075\u982D":"\u6D77\u5CB8\u901A\u308A",21,"#ffe298"),F(se+25,285,"07",15,"#fdfaf0"),R(se,416,260,19,v),R(se,440,260,5,"#305971");for(let we of[0,1])R(se+9+we*195,451,47,23,"#344854",7),R(se+14+we*195,455,37,11,Z?"#ff5246":"#fffac6",4),P.strokeStyle="#182b35",P.lineWidth=3,P.beginPath(),P.moveTo(se+22+we*127,403),P.lineTo(se+85+we*127,366),P.stroke();F(se+130,470,"BAY  LINE",18,"#305260"),R(se,486,260,26,"#5c707c")}R(520,256,504,256,"#a8b1b8");for(let Z=0;Z<15;Z++)R(525+Z*33,256,3,256,"#818e9b");let ee=new Ei(D);ee.colorSpace=hn,ee.anisotropy=4;let V=new ui(2.78,2.92,11.51),re=V.attributes.uv;for(let Z=0;Z<24;Z++){let se=Z>>2,we=re.getX(Z),Ae=re.getY(Z);se<2?re.setXY(Z,.003+.994*we,.505+.49*Ae):se<4?re.setXY(Z,.52+.47*we,.012+.47*Ae):re.setXY(Z,((se===4?!S:S)?0:260)/1024+.003+we*.247,.006+Ae*.488)}let oe=new Mn({map:ee,emissiveMap:ee,emissive:16777215,emissiveIntensity:.29}),le=[];function z(...Z){le.push(Z)}z(0,.58,0,2,.48,10.9,1977143);for(let Z of[-3.6,3.6]){z(0,.27,Z,2.39,.48,2.4,1451573),z(0,3.46,Z*.78,1.91,.34,3.24,8688542);for(let se=-3;se<=3;se++)z(0,3.65,Z*.78+se*.35,1.55,.064,.15,5597557)}for(let Z of[-1,1])z(0,3.41,5.48*Z,2.44,.2,.48,14870762);let q=new yn(Pe,new Mn,le.length);return le.forEach(([Z,se,we,Ae,xe,Me,ke],De)=>{Q.rotation.set(0,0,0),Q.scale.set(Ae,xe,Me),Q.position.set(Z,se,we),Q.updateMatrix(),q.setMatrixAt(De,Q.matrix),q.setColorAt(De,et.set(ke))}),Array.from({length:4},()=>{let Z=p(new kn),se=new Kt(V,oe);return se.position.y=1.86,Z.add(se,q.clone()),Z})}let cn=Bt("#00aeae",!1),nn=Bt("#f07736",!0);function tn(){for(let v=0;v<4;v++)for(let S of[!0,!1]){let D=(S?cn:nn)[v],P=S?-2.15:2.15,R=S?xn-5.9-v*12:4010-xn+v*12;D.visible=R>10&&R<a-10&&(!zt||Hi!==0||!S),D.visible&&(D.position.copy(J(R,P,.16)),D.lookAt(D.position.clone().add(J(R+3.6,P,.16).sub(J(R-3.6,P,.16)))))}}let sn,it=[],Pn=[],Xt=[];{let D=function(z){S.beginPath(),S.moveTo(z[0],z[1]);for(let q=2;q<z.length;q+=2)S.lineTo(z[q],z[q+1])},re=function(z,q,Z){if(z-Z<641||z+Z>1598||q-Z<481||q+Z>2428)return!1;for(let se=-Z;se<=Z;se+=2)for(let we=-Z;we<=Z;we+=2)if(N[F(z+we,q+se)+3])return!1;return!0},v=document.createElement("canvas");v.width=960,v.height=1950;let S=v.getContext("2d",{willReadFrequently:!0});S.translate(-640,-480),S.fillStyle="#ff0000";for(let z of s.waterarea)D(z),S.fill();let P=S.getImageData(0,0,960,1950).data;sn=(z,q)=>z>=640&&q>=480&&z<1600&&q<2430&&P[F(z,q)]>80,S.lineWidth=11,S.lineCap="round",S.strokeStyle="#00ff00";for(let z of[...s.road,...s.railway])z[0]<300||z[0]>1910||z[1]<100||z[1]>2700||(D(z),S.stroke());S.strokeStyle="#0000ff",S.lineWidth=24,S.beginPath();for(let z=1100;z<a;z+=4){let q=o(z);S.lineTo(q.x,q.z)}S.stroke();let R=()=>S.getImageData(0,0,960,1950).data,N=R(),F=(z,q)=>((Math.floor(q)-480)*960+Math.floor(z)-640)*4,k=(z,q,Z,se,we,Ae)=>{S.save(),S.translate(z,q),S.rotate(-we),S.fillStyle=Ae,S.fillRect(-Z/2,-se/2,Z,se),S.restore()};for(let z of pe)k(z.x,z.z,z.w+3,z.d+3,z.rotation,"#0000ff");N=R();let ee=811,V=()=>(ee=ee*16807%2147483647)/2147483647;for(let z=620;z<2260;z+=12)for(let q=800;q<1510;q+=12){if(!re(q,z,6)||sn(q,z)||V()<.51)continue;let Z=V(),se=3+V()*6.2;for(let we=0;we<(Z>.74?2:1);we++){let Ae=q+(V()-.5)*6,xe=z+(V()-.5)*6,Me=1.45+V()*1.34;Pn.push([g(Ae,se,xe),Me,Me*(1.02+V()*.66),Me,[5865797,7772227,3694411,7704667,3892820][Math.floor(5*V())],Z*5]),it.push([g(Ae,se/2-.3,xe),.31,se+.54,.31,5392443])}}let oe=new Set;for(let z of s.road)if(!(z[0]<780||z[0]>1490||z[1]<560||z[1]>2190))for(let q=2;q<z.length;q+=2){let Z=z[q-2],se=z[q-1],we=z[q]-Z,Ae=z[q+1]-se,xe=Math.hypot(we,Ae);if(xe<3||se>2130||se<590)continue;let Me=Math.atan2(we,Ae),ke=we/xe,De=Ae/xe,ot=[Z,se,we,Ae].join();if(oe.has(ot))continue;oe.add(ot);let Ee=-1;for(let Le=0;Le<=xe+2;Le+=2){let Oe=Le<xe&&sn(Z+Le*ke,se+Le*De);if(Oe&&Ee===-1&&(Ee=Le),!Oe&&Ee>=0){let pt=Math.min(Le,xe),Gt=(Ee+pt)/2,It=Z+ke*Gt,Je=se+De*Gt;if(pt-Ee>=4){it.push([g(It,.27,Je),8.06,1.28,pt-Ee+.12,7634305,Me]);for(let St of[-1,1]){let Zt=It+De*St*3.92,qt=Je-ke*St*3.92;it.push([g(Zt,1.48,qt),.23,.97,pt-Ee+.06,10992318,Me],[g(Zt,2.07,qt),.25,.14,pt-Ee+.06,5203568,Me])}}Ee=-1}}}let le=[];for(let z of s.road)if(!(z[0]<775||z[0]>1530||z[1]<570||z[1]>2280))for(let q=2;q<z.length;q+=2){let Z=z[q-2],se=z[q-1],we=z[q]-Z,Ae=z[q+1]-se,xe=Math.hypot(we,Ae);if(Z>=1351&&Z<=1353&&se>=1624&&se<=1883||Z===1345&&se===731||Z===1267&&se===955||xe<45||se>2090||se<590||Z>920&&Z<2140&&se>2280&&Math.abs(se-2480-(Z-1675)*.392)<40)continue;let Me=Math.atan2(we,Ae),ke=we/xe,De=Ae/xe;for(let ot=9;ot<xe-7;ot+=34+V()*49){let Ee=V()<.5?-1:1,Le=Z+ot*ke+Ee*De*1.65,Oe=se+ot*De-Ee*ke*1.65;if(Le<650||Le>1585||Oe<510||Oe>2405||N[F(Le,Oe)+1]<250||le.some(([Gt,It])=>(Gt-Le)**2+(It-Oe)**2<27))continue;le.push([Le,Oe]);let pt=[15001838,2573405,12863538,16758863,4613746,16777195][Math.floor(V()*6)];Math.abs(Le-1352)<5&&Oe>1624&&Oe<2141||Math.abs(Le-1267+(Oe-955)*.348)<4.2&&Oe>731&&Oe<1091||Xt.push([g(Le,1.03,Oe),pt,Me+(Ee<0?Math.PI:0)])}}}{let D=function(N){S.beginPath(),S.moveTo(N[0],N[1]);for(let F=2;F<N.length;F+=2)S.lineTo(N[F],N[F+1])},v=document.createElement("canvas");v.width=768,v.height=1536;let S=v.getContext("2d");S.scale(.75,.75),S.translate(-640,-480),S.fillStyle="#829263",S.fillRect(640,480,1024,2048),S.strokeStyle="#c8bfaf",S.lineWidth=10;for(let N of s.waterarea)D(N),S.stroke();S.strokeStyle="#b9b6a8",S.lineWidth=13;for(let N of s.road)N[0]>530&&N[0]<1850&&N[1]>360&&N[1]<2640&&(D(N),S.stroke());S.beginPath();for(let N=1100;N<a;N+=6){let F=o(N);S.lineTo(F.x,F.z)}S.lineWidth=22,S.strokeStyle="#555952",S.stroke();for(let{x:N,z:F,w:k,d:ee,rotation:V,seed:re}of pe)N<500||N>1800||F<380||F>2660||(S.save(),S.translate(N,F),S.rotate(-V),S.fillStyle=["#bcbcb3","#ada797","#a7a698","#c3bfb2"][re%4],S.fillRect(-k/2-6,-ee/2-6,k+12,ee+12),S.fillStyle="#8c8e89",S.fillRect(-k/2-2,-ee/2-2,k+4,ee+4),S.fillStyle="#646d73",S.fillRect(-k/2-1,-ee/2-1,k+2,ee+2),S.restore());S.globalAlpha=.46,S.fillStyle="#26382e";for(let[N,F]of Pn)S.beginPath(),S.ellipse(N.x+1,N.z+F,F*1.16,F*2.41,-.36,0,Math.PI*2),S.fill();let P=new Ei(v);P.colorSpace=hn,P.flipY=!1;let R=G.material.onBeforeCompile;G.material.onBeforeCompile=N=>{R(N),N.uniforms.plan={value:P},N.fragmentShader=`uniform sampler2D plan;
`+N.fragmentShader.replace("diffuseColor.rgb*=.56",`vec2 city=(world.xz-vec2(640.,480.))/vec2(1024.,2048.);
    vec2 edge=smoothstep(vec2(0.),vec2(.088),min(city,1.-city));
    diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(plan,city).rgb,edge.x*edge.y);
    diffuseColor.rgb*=.56`)}}let fn=p(new kn);function dn(v,S){let D=new yn(v,new Mn,S.length);for(let[P,[R,N,F,k,ee,V]]of S.entries())Q.position.copy(R),Q.scale.set(N,F,k),Q.rotation.set(0,V||0,0),Q.updateMatrix(),D.setMatrixAt(P,Q.matrix),D.setColorAt(P,et.set(ee));fn.add(D)}let ls=new Map;for(let{x:v,z:S,w:D,d:P,rotation:R}of pe){let N=Math.hypot(D+8,P+8)/2;if(v+N<940||v-N>1550||S-N>2060)continue;let F={x:v,z:S,w:D/2+4,d:P/2+4,c:Math.cos(R),k:Math.sin(R)};for(let k=Math.floor((v-N)/64);k<=Math.floor((v+N)/64);k++)for(let ee=Math.floor((S-N)/64);ee<=Math.floor((S+N)/64);ee++){let V=k*1024+ee;ls.has(V)||ls.set(V,[]),ls.get(V).push(F)}}let _i=[],cs=[];for(let v=1990;v<=3380;v+=9){let S=o(v+1).sub(o(v-1)),D=Math.atan2(S.x,S.z);for(let P of[-1,1]){let R=J(v,12*P),N=v*2.52+P*4.3;if(sn(R.x,R.z)||sn(R.x+3,R.z)||sn(R.x-3,R.z)||sn(R.x,R.z+4)||sn(R.x,R.z-4)||ls.get(Math.floor(R.x/64)*1024+Math.floor(R.z/64))?.some(V=>{let re=R.x-V.x,oe=R.z-V.z;return Math.abs(re*V.c-oe*V.k)<V.w&&Math.abs(re*V.k+oe*V.c)<V.d}))continue;let k=11.65+2.8*Math.sin(N),ee=3.05+.55*Math.cos(N*.3);cs.push([g(R.x,0,R.z),1,1,1,16777215,D+(P<0?Math.PI:0)]),_i.push([g(R.x,k,R.z),ee,ee*1.25,ee*.91,[7507280,6259795,9282904,5405013,8098651][v%5],D+N])}}ls.clear();let Ft=new ir(1,0);Ft.deleteAttribute("uv");let Tn=Ft.attributes.position,ai=Ft.attributes.normal;for(let v=0;v<Tn.count;v++){let S=g(0,0,0).fromBufferAttribute(ai,v).lerp(g(0,0,0).fromBufferAttribute(Tn,v),.74).normalize();ai.setXYZ(v,S.x,S.y,S.z)}let jt=[];for(let v=0;v<Ft.attributes.position.count;v++){let S=Ft.attributes.position.getY(v);jt.push(.88+.32*S,.91+.22*S,.86+.09*S)}let gn=[],vi=[],ca=[];function Fo(v,S,D,P,R,N,F,k){let ee=v.attributes;for(let V=0;V<ee.position.count;V++){let re=g().fromBufferAttribute(ee.position,V),oe=g().fromBufferAttribute(ee.normal,V);gn.push(re.x*R+S,re.y*N+D,re.z*F+P),vi.push(oe.x,oe.y,oe.z);let le=V*3;v===Ft?ca.push(jt[le]*k,jt[le+1]*k,jt[le+2]*k):ca.push(...et.set(k).toArray())}}function Rm(v){let S=new vt;for(let[D,P]of[["position",gn],["normal",vi],["color",ca]])S.setAttribute(D,new Ye(P,3)),P.length=0;dn(S,v),fn.children.at(-1).material.vertexColors=!0}Fo(Ft,0,0,0,1,1,1,1),Fo(Ft,.36,-.46,.27,.96,.79,.91,.55),Rm(_i),Im(fn.children.at(-1));let id=new Qi().rotateX(-Math.PI/2).toNonIndexed();Fo(new xs(.18,.27,1,5,1,!0).toNonIndexed(),0,5.25,0,1,10.5,1,6837571),Fo(id,3,1.32,0,6,1,9.2,13158073),Fo(id,0,1.44,0,1.9,1,9,6386759),Rm(cs);let sd=new ir(1,0),rd=sd.attributes.normal,__=sd.attributes.position;for(let v=0;v<rd.count;v++){let S=g().fromBufferAttribute(rd,v).lerp(g().fromBufferAttribute(__,v),.68).normalize();rd.setXYZ(v,S.x,S.y,S.z)}let Oo=new Map;for(let v of it){let S=Math.floor(v[0].z/480);Oo.has(S)||Oo.set(S,[]),Oo.get(S).push(v)}for(let v of Oo.values())dn(Pe,v);Oo.clear(),dn(sd,Pn);function Im(v){v.material.onBeforeCompile=S=>{S.uniforms.breezeTime=ie,S.vertexShader=`uniform float breezeTime;
`+S.vertexShader.replace("#include <project_vertex>",Dt.project_vertex.replace("mvPosition = modelViewMatrix",`
     vec2 root=instanceMatrix[3].xz;
     vec2 eye=root-cameraPosition.xz;
     float gust=sin(breezeTime*1.57+dot(root,vec2(.096,.052)));
     float bend=max(0.,position.y+.8);
     mvPosition.xz+=vec2(.031,.017)*gust*bend*bend*(1.-smoothstep(1600.,19600.,dot(eye,eye)));
     mvPosition = modelViewMatrix`))}}Im(fn.children.at(-1));let z2=(()=>{let D=new Uint8Array(2097152);D.fill(255);for(let F of s.road)for(let k=2;k<F.length;k+=2){let ee=F[k-2]-640,V=F[k-1]-480,re=F[k]-640,oe=F[k+1]-480;if(Math.min(ee,re)>1031||Math.max(ee,re)<-7||Math.min(V,oe)>2055||Math.max(V,oe)<-7||ee+640>920&&ee+640<2140&&V+480>2280&&Math.abs(V+480-2480-(ee+640-1675)*.392)<40)continue;let le=re-ee,z=oe-V,q=le*le+z*z;if(q)for(let Z=Math.max(0,Math.min(V,oe)-6);Z<Math.min(2048,Math.max(V,oe)+7);Z++){let se=Math.max(0,Math.min(ee,re)-6),we=Math.min(1024,Math.max(ee,re)+7);if(Math.abs(z)>Math.abs(le)){let Ae=ee+(Z-V)*le/z;se=Math.max(se,Math.floor(Ae-9)),we=Math.min(we,Math.ceil(Ae+10))}for(let Ae=se;Ae<we;Ae++){let xe=Math.max(0,Math.min(1,((Ae-ee)*le+(Z-V)*z)/q)),Me=(Ae-ee-le*xe)**2+(Z-V-z*xe)**2;Me<39&&(D[Z*1024+Ae]=Math.min(D[Z*1024+Ae],Math.round(40*Math.sqrt(Me))))}}}let P=new Un(D,1024,2048,hr);P.minFilter=P.magFilter=rn,P.needsUpdate=!0;let R=new Mn({color:6844279});R.onBeforeCompile=F=>{F.uniforms.streetField={value:P},F.vertexShader=`varying vec2 laneCoord;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
laneCoord=uv;`),F.fragmentShader=`uniform sampler2D streetField; varying vec2 laneCoord;
`+F.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 at=vec2(laneCoord.x,1.-laneCoord.y)*vec2(1000.,1810.)+vec2(12.5,16.5);
   float d=texture2D(streetField,at/vec2(1024.,2048.)).r*6.375;
   float aa=clamp(fwidth(d)*.52,.035,.48);
   if(d>4.28)discard;
   float curb=smoothstep(3.4-aa,3.4+aa,d);
   float marking=1.-smoothstep(.055,.055+aa,abs(d-2.93));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.41,.408,.385),curb);
   diffuseColor.rgb+=vec3(.58,.56,.48)*marking*min(1.,.085/aa);
  `)};let N=new Kt(new Qi(1e3,1810),R);return N.rotation.x=-Math.PI/2,N.position.set(1152,1.018,1401),fn.add(N),P})();function v_(){let P=document.createElement("canvas");P.width=512,P.height=512;let R=P.getContext("2d"),N=["BAY  WHARF","\u829D \u6D66 \u3075 \u982D","PORT  INN","\u6D77 \u5CB8 \u901A \u308A","BAY  MARKET","\u829D\u6D66\u66F8\u5E97","SORA  HALL","CAFE   07"],F=[1394260,11425842,3561590,12144960,2650478,3360865,1659507,9455670];for(let xe=0;xe<8;xe++){R.fillStyle="#"+F[xe].toString(16).padStart(6,"0"),R.fillRect(0,xe*64,512,64),R.font="bold 45px system-ui",R.textAlign="center",R.fillStyle="#fff3cf",R.fillText(N[xe],256,49+xe*64);for(let Me of[0,1])R.fillRect(20+Me*436,29+xe*64,36,5),R.fillRect(31+Me*436,20+xe*64,14,4)}let k=new Ei(P);k.colorSpace=hn,k.anisotropy=4;let ee=[],V=[],re=[];function oe(xe,Me,ke,De){let ot=1-(De+1)/8+.003,Ee=1-De/8-.003;for(let[Le,Oe]of[[xe,Me],[Me,xe]])ee.push(Le.x,Le.y,Le.z,Oe.x,Oe.y,Oe.z,Le.x,Le.y+ke,Le.z,Oe.x,Oe.y,Oe.z,Oe.x,Oe.y+ke,Oe.z,Le.x,Le.y+ke,Le.z),V.push(0,ot,1,ot,0,Ee,1,ot,1,Ee,0,Ee)}function le(xe,Me,ke,De,ot){let Ee=xe.clone().lerp(Me,.5);Q.position.copy(Ee),Q.lookAt(Me),Q.scale.set(ke,De,xe.distanceTo(Me)),Q.updateMatrix(),re.push([Q.matrix.clone(),ot])}for(let xe of pe){let Gt=function(It,Je,St){return g(xe.x+It*Oe+Je*pt,St,xe.z-It*pt+Je*Oe)};if(xe.z<565||xe.z>2210||xe.x<860||xe.x>1530)continue;let{w:Me,d:ke,h:De,rotation:ot,kind:Ee,seed:Le}=xe,Oe=Math.cos(ot),pt=Math.sin(ot);if(!(xe.x===1164&&xe.z===1905)){if(De>8&&Me>9&&ke>8&&xe.x>975&&xe.x<1400){let It=Le%3===0?16375712:12106936,Je=ke/2+.35;for(let St of[-1,1]){let Zt=Gt(-Math.min(4,Me*.3),Je*St,3.2),qt=Gt(Math.min(4,Me*.3),Je*St,3.2);le(Zt,qt,1.47,.33,Le%2?2389620:10901561);for(let Hn of[-1.5,1.5])le(Gt(Hn,Je*St,0),Gt(Hn,Je*St,3.1),.22,.26,It)}}if(De>19&&Me>15&&ke>10&&Le%4===1){let It=xe.z>1530?1:-1,Je=Math.min(Me*.8,18),St=Gt(-Je*.5,It*ke*.4,De+2.1),Zt=Gt(Je*.5,It*ke*.4,De+2.1);for(let qt of[-1,1])le(Gt(Je*.37*qt,It*ke*.4,De),Gt(Je*.37*qt,It*ke*.4,De+2.2),.22,.2,3295068);oe(It>0?St:Zt,It>0?Zt:St,Je/8,[0,2,4,5,6,7][(Le>>>4)%6])}if(!(De<15||Me<16||ke<10||!(xe.x>960&&xe.x<1400))&&Ee===0&&De>=51){let It=xe.z>1915||xe.z<1100,Je=Le%3?De*.82:De;for(let St of[-1,1])for(let Zt of[-1,1]){let qt=Gt(St*Me*.497,Zt*ke*.497,3.9);le(qt,Gt(St*Me*.497,Zt*ke*.497,Je+.44),1.05,1.05,It?11632992:7574954)}for(let St of[-1,1]){let Zt=St*(ke/2+.23);for(let qt=0;qt<4;qt++){let Hn=Me*(-.36+.24*qt);le(Gt(Hn,Zt,3.9),Gt(Hn,Zt,Je),.42,.42,It?15262159:3295068)}if(Me>30&&Je>38)for(let qt=5;qt<Je-15;qt+=15)for(let Hn of[-1,1])le(Gt(Me*.116*Hn,Zt,qt),Gt(0,Zt,qt+15),.46,.46,15262159)}}}}for(let[xe,Me]of ce.entries()){let ke=xe?12017212:1474179;for(let De of[-1,1]){let ot=(Ee,Le,Oe)=>J(Me+Ee,De*Le,Oe);for(let Ee=-69;Ee<=27;Ee+=6)le(ot(Ee,9.1,-2),ot(Ee,9.1,6.1),.32,.32,15262159),le(ot(Ee,9.05,3.6),ot(Ee,7.45,5.8),.2,.24,ke),Ee<27&&(le(ot(Ee,9.1,5.39),ot(Ee+6,9.1,5.39),.16,.63,ke),le(ot(Ee,9.1,-.76),ot(Ee+6,9.1,-.76),.26,1.37,3295068));for(let Ee of[-68,25]){let Le=ot(Ee-1.45,3.1,6.21),Oe=ot(Ee-1.45,9.05,6.21);le(Le,Oe,.26,.16,3295068),oe(De>0?Oe:Le,De>0?Le:Oe,.85,xe?3:1)}}for(let De of[-68,-45,-21,3,25])for(let ot of[-1,1]){if(xe){let pt=J(Me+De,ot*8.85,6.08),Gt=J(Me+De,ot*5.2,7.55),It=J(Me+De,0,6.7);le(pt,Gt,.31,.25,ke),le(Gt,It,.31,.25,ke),le(pt,It,.18,.17,15262159),le(Gt,J(Me+De,ot*5.2,6.34),.19,.16,15262159),De<25&&le(Gt,J(Me+De+(De===-68?23:De===3?22:24),ot*5.2,7.55),.26,.2,ke);continue}let Ee=J(Me+De,ot*8.85,6.08),Le=J(Me+De,ot*3.5,8.11),Oe=J(Me+De,0,8.36);le(Ee,Le,.25,.24,15262159),le(Le,Oe,.25,.24,15262159),le(Ee,J(Me+De,0,6.65),.19,.19,ke);for(let pt of[2,4,6])le(J(Me+De,ot*pt,6.65-pt*.063),J(Me+De,ot*pt,pt<=3?8.19:8.1-(pt-3.5)*.38),.115,.12,15262159)}}function z(xe,Me,ke,De,ot,Ee,Le,Oe=0){Q.position.set(xe,Me,ke),Q.scale.set(De,ot,Ee),Q.rotation.set(0,Oe,0),Q.updateMatrix(),re.push([Q.matrix.clone(),Le])}function q(){let ke=14195540,De=10044718,ot=2384485;function Ee(Je,St,Zt,qt,Hn,ws,gr){z(1164+Je,St,1937+Zt,qt,Hn,ws,gr)}Ee(0,10.75,-32,12.6,21.5,78,De),Ee(0,10.75,6.97,13.5,21.5,1.2,De),Ee(0,3.5,7.75,6.3,7,1.2,3295068);for(let Je of[-4.9,0,4.9]){for(let St of[10.5,16.2])Ee(Je,St,7.69,2.7,4,.26,3295068),Ee(Je,St,7.87,.19,4,.17,ke);Ee(Je,4,7.98,.4,8,.4,15262159)}Ee(0,7.4,8.12,13.8,.61,2,15262159),Ee(0,1,9.4,8,.6,3.5,10918535),Ee(0,.44,9.7,9,.58,4.5,11906201);for(let Je=-66;Je<6;Je+=6){Ee(-6.36,10,Je,.48,20,.5,14727570);for(let St of[4,10,16])Ee(-6.42,St,Je+2.75,.39,3.9,3.1,3295068),Ee(-6.65,St,Je+2.75,.18,3.5,.16,ke),Ee(-6.66,St-2,Je+2.75,.48,.34,3.6,15262159)}for(let Je of[1,7,19,21])Ee(0,Je,-32,13.7,.74,78,15262159);for(let Je of[-1,1]){let St=g(1164+6.9*Je,21.5,1905),Zt=g(1164,25,1905);le(St,Zt,78,.6,ot)}Ee(0,25,0,13.6,21,14,De);for(let Je of[-1,1])for(let St of[-1,1])Ee(Je*6.6,26,St*6.9,1.1,21,1.14,16043168);for(let Je of[22,25,36,37])Ee(0,Je,0,15.4,.67,15.4,15262159);let Le=document.createElement("canvas");Le.width=Le.height=256;let Oe=Le.getContext("2d");Oe.fillStyle="#fff2c9",Oe.fillRect(0,0,256,256),Oe.translate(128,128),Oe.strokeStyle="#273741",Oe.lineWidth=12,Oe.beginPath(),Oe.arc(0,0,119,0,Math.PI*2),Oe.stroke();for(let Je=0;Je<60;Je++)Oe.fillStyle="#263d50",Oe.fillRect(Je%5?-1:-4,-109,Je%5?2:8,Je%5?8:21),Oe.rotate(Math.PI/30);Oe.rotate(-Math.PI/3),Oe.fillRect(-6,-69,12,80),Oe.rotate(2.1),Oe.fillRect(-4,-94,8,105);let pt=new Ei(Le);pt.colorSpace=hn;let Gt=new Vr(4.52,48),It=new Zn({map:pt});for(let Je=0;Je<4;Je++){let St=Je*Math.PI/2,Zt=new Kt(Gt,It);Zt.position.set(1164+7.24*Math.sin(St),30.5,1937+7.24*Math.cos(St)),Zt.rotation.y=St,fn.add(Zt)}for(let Je=0;Je<8;Je++)Ee(0,37.8+Je*.65,0,15-Je*1.32,.75,15-Je*1.32,ot);Ee(0,44,0,4.6,3.25,4.6,ke);for(let Je of[-1,1])for(let St of[-1,1])Ee(Je*2.24,44,St*2.24,.38,3.6,.38,3295068);Ee(0,45.85,0,5.6,.56,5.6,ot),Ee(0,47.1,0,2,2,2,ot),Ee(0,50,0,.27,5,.27,ke)}if(q(),pe.find(xe=>xe.x===1320&&xe.z===996&&xe.h>50)){let xe=(Me,ke,De)=>g(1320+Me*Math.cos(1.84)-De*Math.sin(1.84),ke,996+Me*Math.sin(1.84)+De*Math.cos(1.84));for(let Me of[-1,1]){for(let ke=0;ke<2;ke++){let De=ke?29:0,ot=ke?19:28;for(let Ee=0;Ee<12;Ee++){let Le=function(pt){return xe(De-28+28*pt,70+ot*Math.sin(pt*Math.PI)*.7,Me*9.2)};le(Le(Ee/12),Le((Ee+1)/12),.54,.67,15262159);let Oe=Le(Ee/12);Ee>0&&le(xe(De-28+28*Ee/12,70,Me*9.2),Oe,.29,.28,8434622),Ee%3===0&&le(Oe,xe(De-28+28*Ee/12,Oe.y,0),.4,.45,3295068)}}for(let ke of[-31,0,31])le(xe(ke,5,Me*13.8),xe(ke*.81,72,Me*11.65),.85,.89,13559786)}}function se(){let xe=(Me,ke,De)=>g(1176+Me*.56-De*.828,ke,956+Me*.828+De*.56);for(let Me of[-1,1]){for(let ke of[-1,1])le(xe(ke*7,16,Me*5),xe(0,33,Me*2.3),.92,1.1,1276298);le(xe(-7,16,Me*5),xe(7,16,Me*5),1.26,1,15262159);for(let ke=0;ke<36;ke++){let De=ke*Math.PI/18,ot=(ke+1)*Math.PI/18,Ee=Le=>xe(15.5*Math.cos(Le),33+15.5*Math.sin(Le),Me*1.7);if(le(Ee(De),Ee(ot),.25,.26,15262159),ke%2===0&&(le(xe(0,33,Me*1.7),Ee(De),.115,.12,15381618),Me>0)){let Le=xe(15.5*Math.cos(De),33+15.5*Math.sin(De),0);z(Le.x,Le.y-1,Le.z,2.12,1.86,2.12,[14375734,16760403,3249313][ke/2%3]),z(Le.x,Le.y-.75,Le.z,2.16,.85,2.16,3295068)}}}le(xe(0,33,-3),xe(0,33,3),2.4,2.4,12870712)}se();let we=new yn(Pe,new Mn,re.length);re.forEach(([xe,Me],ke)=>{we.setMatrixAt(ke,xe),we.setColorAt(ke,et.set(Me))}),fn.add(we);let Ae=new vt;Ae.setAttribute("position",new Ye(ee,3)),Ae.setAttribute("uv",new Ye(V,2)),fn.add(new Kt(Ae,new Zn({map:k,side:ts})))}v_();let Pm=[];for(let v=6;v<a-6;v+=12){let S=o(v),D=o(v+5).sub(o(v-5));Pm.push([S.add(g(0,-1,0)),10,2,12.4,7370881,Math.atan2(D.x,D.z)])}let Lm=p(new kn);dn(Pe,Pm),Lm.add(fn.children.at(-1));let dh=1190,zt=!0,xn=dh,yi=0,Mi=0,Ii=!1,Vi=!0,Hi=0,Wi=0,ph=0,ad=0,od=0,Bo=!1;function Dm(){xn=dh,yi=0,Mi=0,Ii=!1,Vi=!0,Hi=0,Wi=0}function mh(){Hs=0,hh(0),Kn=!0,os=!1}let Nm={car:()=>import("./ride-car-YOERGUJC.js"),air:()=>import("./ride-air-DHML5Y7B.js"),heli:()=>import("./ride-heli-AJKGU4JX.js")},ld=new Map,ha=new Map,mr=new Set,Qt=null,Si="rail",cd=0;function ua(){gi={},ha.clear(),mr.clear(),xi=null;for(let v of document.querySelectorAll(".pressed"))v.classList.remove("pressed")}function fa(){ua(),bn=!1,Qt?.pause()}function gh(v,S){if(zt){ud(v);return}if(Qt){let D=Qt.info();if(D.done)return;D.auto&&Qt.action("mode"),Qt.info().running||Qt.toggle()}else M_(v);ha.set(S,v),gi[v]=1,mr.add(v)}function hd(v,S=!1){let D=ha.get(v);ha.delete(v),D&&![...ha.values()].includes(D)&&(S&&mr.delete(D),mr.has(D)||(gi[D]=0))}function y_(){let v=Si;for(let D of document.querySelectorAll("nav button")){let P=D.id===(v==="tour"?"air":v);D.classList.toggle("selected",P),D.setAttribute("aria-pressed",String(P))}Wt("extra").hidden=!Qt,Wt("tour").hidden=v!=="air"&&v!=="tour",Wt("tour").textContent=v==="air"?"\u30BF\u30EF\u30FC\u904A\u89A7":"\u96E2\u7740\u9678\u3078",document.body.dataset.ride=v;let S={rail:[[["down","\u6E1B\u901F"],["free","\u60F0\u884C"]],[["up","\u52A0\u901F"]]],car:[[["left","\u2190"],["right","\u2192"]],[["minus","\u6E1B\u901F"],["plus","\u52A0\u901F"]]],air:[[["left","\u5DE6\u65CB\u56DE"],["right","\u53F3\u65CB\u56DE"],["minus","\u63A8\u529B\u2212"],["plus","\u63A8\u529B\uFF0B"]],[["up","\u4E0A\u6607"],["down","\u4E0B\u964D"]]],heli:[[["left","\u5DE6\u65CB\u56DE"],["right","\u53F3\u65CB\u56DE"],["strafeL","\u5DE6\u3078"],["strafeR","\u53F3\u3078"]],[["up","\u524D\u9032"],["plus","\u4E0A\u6607"],["down","\u5F8C\u9000"],["minus","\u4E0B\u964D"]]],tour:[[["Left","\u2190"],["Right","\u2192"]],[["Up","\u4E0A\u6607"],["Down","\u4E0B\u964D"]]]}[v];for(let D=0;D<2;D++){let P=Wt(D?"rightKeys":"leftKeys");P.replaceChildren();for(let[R,N]of S[D]){let F=document.createElement("button");F.textContent=N,F.dataset.k=R,zt?F.onclick=()=>ud(R):(F.onpointerdown=k=>{k.button===0&&(F.setPointerCapture(k.pointerId),F.classList.add("pressed"),gh(R,k.pointerId))},F.onpointerup=F.onpointercancel=F.onlostpointercapture=k=>{hd(k.pointerId,k.type!=="pointerup"),F.classList.remove("pressed")},F.onclick=k=>{if(!k.detail&&!k.pointerType){let ee=Symbol();gh(R,ee),setTimeout(()=>hd(ee),250)}}),P.append(F)}}}async function xh(v){["rail","tour","car","air","heli"].includes(v)||(v="rail");let S=++cd;fa(),Wt("notice").hidden=!0;let D=null;if(Nm[v]){if(!ld.has(v)){Wt("notice").textContent="\u4E57\u308A\u7269\u3092\u6E96\u5099\u4E2D\u2026",Wt("notice").hidden=!1,Wt("notice").onclick=null;try{let{createRide:P}=await Nm[v]();if(S!==cd)return;ld.set(v,P({T:nh,scene:t,ramps:Ce,ground:ft.ground,ready:Vt.nearby}))}catch(P){if(S!==cd)return;console.error(P),Wt("notice").textContent="\u8AAD\u307F\u8FBC\u307F\u5931\u6557\u30FB\u518D\u8A66\u884C",Wt("notice").onclick=()=>xh(v),jn();return}}D=ld.get(v)}fa(),Qt?.show(!1),Qt=D,Si=v,zt=v==="rail",Qt?.show(!0),Wt("notice").hidden=!0,y_(),d()}function ud(v){if(!(Ii&&Mi===1)){if(Ii){if(v!=="up")return;Um()}Vi=!1,Wi=v==="up"?1:v==="down"?-1:0,bn=!0,jn()}}function M_(v){Kn=os=!1,bn=!0,gi[v]=1}function Um(){Hi=0,Ii=!1,Mi++,Wi=1}function Fm(){if(ua(),Qt){Qt.toggle(),jn();return}zt&&yi===0&&!Vi&&Wi===0&&(Wi=1),zt&&Ii&&(Mi===1?Dm():Um()),!zt&&os&&mh(),bn=!bn,jn()}let fd=new Map,Om=new Mn({vertexColors:!0});Om.onBeforeCompile=v=>{v.uniforms.cityTime=ie,v.vertexShader=`uniform float cityTime;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float phase=instanceMatrix[3].z*.74+instanceMatrix[3].x;
 float sway=sin(cityTime*1.27+phase);
 float turn=.54*sin(cityTime*.87+phase)*smoothstep(.36,.95,sway)*smoothstep(1.35,1.54,position.y);
 transformed.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*position.xz;
 transformed.z+=.018*sway*smoothstep(.35,1.65,position.y);
 transformed.y+=.006*sin(cityTime*2.12+phase)*smoothstep(.91,1.45,position.y);`)};for(let[v,S]of ce.entries()){let D=new Map,P=[],R=[2376282,13933141,5663094,8734282,4286299,14272165,4548488];for(let N of[-1,1]){let F=v?[-61,-52,-50.8,-36,-27,-15,-7,-5.8,6,21]:[-64,-54,-43,-41.8,-34,-17,-11.5,-2,6,14,20];for(let[k,ee]of F.entries()){let Le=function(pt,Gt,It,Je,St,Zt,qt,Hn,ws=0,gr=0,ko=6){let da=m(pt);function Go(oi,As){let Es=(oi+.5)*2*Math.PI/ko,xr=As?Zt:St,pa=Gt+Math.cos(Es)*xr+ws*As,A_=Je+Math.sin(Es)*xr*Hn+gr*As;return g(pa,It+As*qt,A_)}function pd(oi,As,Es){let xr=As.clone().sub(oi).cross(Es.clone().sub(oi)).normalize();for(let pa of[oi,As,Es])Ae.push(...pa.toArray()),Me.push(...xr.toArray()),xe.push(...da.toArray())}for(let oi=0;oi<ko;oi++){let As=Go(oi,0),Es=Go(oi,1),xr=Go(oi+1,0),pa=Go(oi+1,1);pd(As,Es,xr),pd(xr,Es,pa),oi>0&&oi<ko-1&&pd(Go(0,1),pa,Es)}},V=k+v*17+N*5+16,re=S+ee+(N===1?2:0),oe=N*(4.98+1.67*(V*7%11)/11),le=J(re,oe,.974),z=J(re+Math.sin(V*2.85)*1.22,0,1).sub(le),q=Math.atan2(z.x,z.z)+Math.sin(V*2)*.45,Z=.91+.033*(V%6),se=V%5;ee===-17&&(se=0);let we=new ut().makeRotationY(q).scale(g(Z,Z,Z)).setPosition(le);if(D.has(se)||D.set(se,[]),D.get(se).push(we),P.push([re,Math.abs(oe)]),fd.has(se))continue;let Ae=[],xe=[],Me=[];V=se+3;let ke=R[V%7],De=[15186328,15844772,13277297][V%3],ot=V%3===2?4993580:2434352,Ee=[3225931,5789793,2966106][V%3];for(let pt of[-1,1]){let Gt=.059*pt;Le(2895413,pt*.112,0,Gt+.044,.087,.077,.102,1.65),Le(Ee,pt*.112,.081,Gt,.076,.112,.79,1.04,-pt*.018,-Gt),Le(ke,pt*.237,1.065,0,.069,.081,.338,1,-pt*.043),pt===1&&V%3===0?(Le(ke,.24,1.02,.042,.071,.059,.15,.99,-.122,.21),Le(De,.12,1.15,.248,.052,.049,.1,.83),Le(2041652,.116,1.196,.275,.066,.066,.147,.26,0,.02,4)):(Le(ke,pt*.25,.86,.062,.056,.069,.229,1,-pt*.014,-.065),Le(De,pt*.25,.79,.068,.046,.052,.103,.88))}V%4===0&&Le(Ee,0,.49,0,.253,.177,.44,.74),Le(ke,0,.778,0,.216,.239,.6,.68),Le(ke,0,1.378,0,.239,.132,.076,.68),Le(De,0,1.444,0,.071,.069,.11,1),Le(De,0,1.5,.023,.095,.138,.194,1.06);for(let pt of[-1,1])Le(3681833,pt*.047,1.604,.141,.012,.012,.022,.66,0,0,4);Le(ot,0,1.663,.005,.149,.095,.098,1.12),Le(ot,0,V%4===0?1.37:1.545,-.083,.11,.134,V%4===0?.31:.14,.64),V%3===0&&Le(4667699,0,.946,-.197,.19,.165,.41,.56),V%3===1&&(Le(6833463,.298,.436,.065,.144,.133,.31,1.48,0,0,4),Le(4666407,.28,.737,.065,.024,.022,.106,1));let Oe=new vt;Oe.setAttribute("position",new Ye(Ae,3)),Oe.setAttribute("normal",new kt(Int8Array.from(Me,pt=>Math.round(pt*127)),3,!0)),Oe.setAttribute("color",new kt(Uint8Array.from(xe,pt=>Math.round(pt*255)),3,!0)),fd.set(se,Oe)}for(let[k,ee]of P.splice(0)){let V=o(k+1).sub(o(k-1)).normalize(),re=g(0,1,0),oe=new ut().makeBasis(V,re.clone().cross(V),re).scale(g(1.32,.95,1)).setPosition(J(k,N*ee,.967)),le=ve[v].children.find(z=>z.material===nt);le&&(le.userData.more??=[]).push(oe)}}for(let[N,F]of D){let k=new yn(fd.get(N),Om,F.length);F.forEach((ee,V)=>k.setMatrixAt(V,ee)),ve[v].add(k)}for(let N of[...ve[v].children])if(N.userData.more){let F=new yn(Re,nt,N.count+N.userData.more.length);F.instanceMatrix.array.set(N.instanceMatrix.array),N.userData.more.forEach((k,ee)=>F.setMatrixAt(ee+N.count,k)),ve[v].remove(N),ve[v].add(F)}}{let v=new Map,S=[];for(let R of s.road)for(let N=2;N<R.length;N+=2)for(let F of[N-2,N]){let k=R[F],ee=R[F+1];if(k<985||k>1440||ee<605||ee>2200)continue;let V=R[N*2-2-F]-k,re=R[N*2-1-F]-ee,oe=Math.hypot(V,re);if(oe<13)continue;let le=k*1e4+ee;v.has(le)||v.set(le,{x:k,z:ee,arms:[]});let z=v.get(le).arms;z.some(q=>q.u*V+q.v*re>oe*.84)||z.push({u:V/oe,v:re/oe})}let D=[];for(let{x:R,z:N,arms:F}of v.values())if(!(F.length<3||F.length>4||sn(R,N)||D.some(([k,ee])=>Math.hypot(R-k,N-ee)<30))&&!F.some(k=>F.some(ee=>k!==ee&&k.u*ee.u+k.v*ee.v>.47))){D.push([R,N]);for(let{u:k,v:ee}of F){let V=(oe,le,z)=>g(R+k*oe+le*ee,z,N+ee*oe-le*k);if(sn(R+k*8,N+ee*8))continue;let re=Math.atan2(k,ee);for(let oe=-3;oe<=3;oe++)S.push([V(7,oe*.82,1.045),.43,.02,2.85,14737359,re]);S.push([V(9.5,1.5,1.045),2.83,.02,.28,15723483,re]),S.push([V(5,4.25,3.72),.17,5.6,.17,5529963,re],[V(5,3,6.35),2.6,.13,.16,5792618,re],[V(5,1.77,6.11),1.57,.61,.34,2569536,re]),S.push([V(5,Math.abs(k)>.7?1.3:2.22,6.1),.31,.28,.38,Math.abs(k)>.7?3726498:16737614,re])}}if(S.length){let R=S.filter(F=>F[2]<.05),N=S.filter(F=>F[2]>=.05);dn(id,R),dn(Pe,N)}let P=new yn(Re,nt,_i.length);_i.forEach(([R,N],F)=>{let k=new ut().makeRotationX(-Math.PI/2).scale(g(N*3.4,N*4,1)).setPosition(R.x+.55,1.46,R.z+1.45);P.setMatrixAt(F,k)}),fn.add(P)}let Bm=[],zm=(()=>{let v=[],S=[],D=[];function P(oe,le,z,q,Z){let se=v.length/3;for(let we of[oe,le,z,q])v.push(...we),S.push(...m(Z).toArray());D.push(se,se+1,se+2,se,se+2,se+3)}let R=(oe,le,z,q)=>[[-oe,le,q],[-oe,le,z],[oe,le,z],[oe,le,q]],N=R(.89,.16,2.22,-2.23),F=R(.943,.83,2.18,-2.22),k=R(.884,.86,1.73,-1.84),ee=R(.709,1.46,.87,-1.32);for(let[oe,le,z]of[[N,F,16777215],[F,k,15987699],[k,ee,5796483]])for(let q=0;q<4;q++){let Z=(q+1)%4;P(oe[q],oe[Z],le[Z],le[q],z)}P(...ee,16777215);for(let oe of[-1,1]){for(let le of[-1.42,1.45]){let z=oe*.95;for(let q=0;q<4;q++){let Z=se=>[z,.327+.322*Math.sin(se*.785398),le+.322*Math.cos(se*.785398)];P([z,.327,le],Z(q*2),Z(q*2+1),Z(q*2+2),2369077)}}for(let le of[-1,1]){let z=le*2.24;P([oe*.38,.49,z],[oe*.85,.49,z],[oe*.85,.694,z],[oe*.38,.694,z],le>0?16775123:14762804)}}let V=new vt;V.setAttribute("position",new Ye(v,3)),V.setAttribute("color",new Ye(S,3)),V.setIndex(D),V.computeVertexNormals();let re=new Mn({side:Jn,vertexColors:!0});return re.onBeforeCompile=oe=>{oe.vertexShader=oe.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  if(color.b<.97||color.r<.97) vColor.rgb=color;`)},[V,re]})();{let v=new Map;for(let S of Xt){let D=Math.floor(S[0].z/330);v.has(D)||v.set(D,[]),v.get(D).push(S)}for(let[S,D]of v){let P=new yn(...zm,D.length);D.forEach(([R,N,F],k)=>{P.setMatrixAt(k,new ut().makeRotationY(F).setPosition(R)),P.setColorAt(k,m(N))}),Bm.push([S*330+165,P]),fn.add(P)}}function dd(v,S,D,P,R){return(()=>{let N=[0];for(let oe=1;oe<v.length;oe++)N.push(N[oe-1]+v[oe].distanceTo(v[oe-1]));let F=N.at(-1),k=new yn(...zm,S),ee=[15199464,2320757,9517099,13809038,3491671,15790579];for(let oe=0;oe<S;oe++)k.setColorAt(oe,m(ee[oe%6]));k.instanceMatrix.setUsage(Io),k.frustumCulled=!1,R.add(k);let V=g(),re=-1;return oe=>{if(k.visible=R===fn?zt:Si!=="car"&&(zt?xn<2850:n.position.z<7e3),!(!k.visible||oe===re)){re=oe;for(let le=0;le<S;le++){let z=le%2?1:-1,q=(F+(Math.floor(le/2)+.18*Math.sin(le*4.7)+.5)*2*F/S+z*oe*(z>0?P:P*.9)%F)%F,Z=0,se=N.length-1;for(;se-Z>1;){let Me=se+Z>>1;N[Me]<=q?Z=Me:se=Me}let we=v[Z],Ae=v[se],xe=Math.atan2(Ae.x-we.x,Ae.z-we.z);V.lerpVectors(we,Ae,(q-N[Z])/(N[se]-N[Z])),V.x+=z*D*Math.cos(xe),V.z-=z*D*Math.sin(xe),Q.rotation.set(0,xe+(z<0?Math.PI:0),0),Q.position.copy(V),Q.scale.set(1,le%5===0?1.18:1,le%5===0?1.1:1),Q.updateMatrix(),k.setMatrixAt(le,Q.matrix)}k.instanceMatrix.needsUpdate=!0}}})()}let S_=dd([...Ce[0].slice().reverse(),...Ce[1]],54,5.8,17,t),b_=dd([g(1351,1.03,1624),g(1353,1.03,1883),g(1354,1.03,2141)],12,1.55,8,fn),T_=dd([g(1345,1.03,731),g(1267,1.03,955),g(1220,1.03,1091)],10,1.55,9,fn),zo=0;function jn(v=!0){if(at(),tn(),Lm.visible=!zt,fn.visible=zt,He.visible=zt,si.visible=zt,fe.visible=zt,ve.forEach((N,F)=>N.visible=zt&&Math.abs(ce[F]-xn)<330),t.fog.density=zt?as?49e-5:55e-5:307e-6,zt){let N=ce.reduce((k,ee)=>Math.max(k,1-ur.smoothstep(Math.abs(xn-ee-40),60,123)),0),F=Hi?J(xn-61,3.25,8.2+5.4*N):J(xn,-2.15,2.65);n.position.copy(F),n.lookAt(Hi?J(xn-29,-1.25,1.44):J(xn+10,-2.15,1.96)),Hi===2&&(n.position.copy(J(xn-25,-5.35,2.5)),n.lookAt(J(xn-16,-5.42-2.33*ur.smoothstep(n.aspect,.55,1.3),2.8)))}else Qt?Qt.draw(n):(n.position.set(pi,Gs,Bn),n.rotation.set(-.26+ri,-mi,-Gi,"YXZ"));let S=Si==="air"||Si==="tour"||Si==="heli"&&n.position.y>90?1.75:.28;if(n.near!==S&&(n.near=S,n.updateProjectionMatrix()),T.position.copy(n.position),n.getWorldDirection(gt),Vt.update(n.position.x,n.position.z,gt.x,gt.z,zt||Si==="car"),v&&Vt.pump(),zt)for(let[N,F]of Bm)F.visible=Math.abs(n.position.z-N)<700;if(ie.value=zo,S_(zo),b_(zo),T_(zo),zt)for(let N of He.children){let{p:F,all:k,far:ee,mid:V}=N.userData,re=F.distanceToSquared(n.position);N.count=re>700**2?ee:re>436**2?V:k}for(let N of O){let F=(N.x-n.position.x)**2+(N.z-n.position.z)**2<(N.roof?3e3:zt||Si==="car"?3800:5250)**2;for(let k of N.objects){let ee=(N.x-n.position.x)**2+(N.z-n.position.z)**2;k.visible=F&&(k.isInstancedMesh||ee<(zt?2150:3950)**2)}}let D=ce[Mi]-xn,P=zt?Vi:Kn;function R(N,F){let k=Wt(N);k.textContent!==F&&(k.textContent=F)}if(Qt){let N=Qt.info();R("tag",{car:"11\u3000/\u3000DAIBA",air:"AIR\u3000/\u3000HANEDA",heli:"HELI\u3000/\u3000TOKYO BAY"}[Si]),R("name",N.title),R("status",N.status),Wt("fill").style.width=100*N.progress+"%",R("meter",Bo?od+" fps \u30FB \u5730\u56F3 "+Vt.state().ready:Math.round(N.speed)+" km/h"),R("view",N.view),R("extra",N.extra),R("mode",N.auto?"\u81EA\u52D5":"\u624B\u52D5"),Wt("mode").classList.toggle("selected",N.auto),R("play",N.running?"\u4E00\u6642\u505C\u6B62":N.play),R("help",N.running?"":N.help)}else{R("tag",zt?"BAY LINE\u30000"+(Mi+1):"AIR\u3000 /\u3000 HANEDA"),R("name",zt?(Ii?"\u5230\u7740\u3000":"\u6B21\u306F\u3000")+Ue[Mi]:Bn>1e4?"\u7FBD\u7530\u7A7A\u6E2F":Bn>3800?"\u6771\u4EAC\u6E7E":Bn>1950?"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8":"\u6771\u4EAC\u30BF\u30EF\u30FC"),R("status",zt?Ii?Mi?"\u7D42\u70B9":"\u505C\u8ECA\u4E2D":Math.ceil(D)+" m\u3000"+(Vi?"\u81EA\u52D5\u904B\u8EE2":Wi>0?"\u52A0\u901F":Wi<0?"\u30D6\u30EC\u30FC\u30AD":"\u60F0\u884C"):(Kn?"\u81EA\u52D5\u98DB\u884C":"\u624B\u52D5\u64CD\u7E26")+"\u3000\u9AD8\u5EA6 "+Math.round(Gs)+" m"),Wt("fill").style.width=100*(zt?(xn-dh)/(ce[1]-dh):Kn?Hs:Math.max(0,1-Math.hypot(pi,Bn)/15100))+"%";let N=Bo?Vt.state():null;R("meter",Bo?od+" fps \u30FB \u5730\u56F3 "+N.ready+"/"+N.total:Math.round(zt?yi*3.6:bn?Kn?324:180:0)+" km/h"),R("view",zt?Ii&&Hi!==2?"\u30DB\u30FC\u30E0":Hi?"\u524D\u9762":"\u8ECA\u5916":"\u30BF\u30EF\u30FC\u3078"),R("mode",P?"\u81EA\u52D5":"\u624B\u52D5"),Wt("mode").classList.toggle("selected",P),R("play",bn?"\u4E00\u6642\u505C\u6B62":zt?Ii&&Mi?"\u3082\u3046\u4E00\u5EA6":yi?"\u518D\u958B":"\u51FA\u767A":os?"\u3082\u3046\u4E00\u5EA6":"\u98DB\u884C\u958B\u59CB"),R("help",bn?"":zt?Ii?Mi?"\u7D42\u70B9\u306B\u5230\u7740\u3057\u307E\u3057\u305F":"\u51FA\u767A\u3067\u6B21\u306E\u99C5\u3078":Vi?"\u81EA\u52D5\u3067\u99C5\u307E\u3067\u8D70\u884C\u3000\uFF5C\u3000\u52A0\u901F\u30FB\u6E1B\u901F\u3067\u624B\u52D5\u3078":"\u52A0\u901F\u30FB\u60F0\u884C\u30FB\u6E1B\u901F\u3067\u901F\u5EA6\u3092\u8ABF\u7BC0":Kn?"\u7FBD\u7530\u304B\u3089\u6771\u4EAC\u30BF\u30EF\u30FC\u3078\u3000\uFF5C\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u64CD\u7E26":"\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u64CD\u7E26")}Wt("mode").setAttribute("aria-pressed",String(Wt("mode").classList.contains("selected"))),Wt("rescue").hidden===Vt.failed&&(Wt("rescue").hidden=!Vt.failed),e.render(t,n)}Wt("play").onclick=Fm;for(let v of document.querySelectorAll("nav button"))v.onclick=()=>{(v.id!==Si||!Wt("notice").hidden)&&xh(v.id)};Wt("tour").onclick=()=>xh(Si==="tour"?"air":"tour"),Wt("extra").onclick=()=>{fa(),Qt.action("extra"),jn()},Wt("reset").onclick=()=>{fa(),Qt?Qt.reset():zt?Dm():mh(),jn()},Wt("mode").onclick=()=>{ua(),Qt?Qt.action("mode"):zt?(Vi=!Vi,Wi=Vi||yi?0:1):Kn?Kn=!1:(mh(),bn=!1),jn()},Wt("view").onclick=()=>{Qt?Qt.action("view"):zt?Hi=Ii?Hi===2?0:2:1-Hi:(ua(),Kn=os=!1,pi=340,Bn=760,Gs=445,mi=-.31,Gi=ri=0,bn=!1),jn()},Wt("light").onclick=()=>{as=1-as,Wt("light").textContent=as?"\u5915\u65B9":"\u663C\u9593",t.fog.color.set(as?14412535:16302234),x.color.set(as?16777215:16764827),T.material.uniforms.day.value=as,jn()},onkeydown=v=>{if(v.repeat||v.ctrlKey||v.metaKey||v.altKey)return;if(v.code==="Space"){v.preventDefault(),Fm();return}if(v.key==="d"){Bo=!Bo,jn();return}let S={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"plus",KeyS:"minus",KeyQ:"strafeL",KeyE:"strafeR"}[v.code];if(S)if(v.preventDefault(),zt)v.key.startsWith("Arrow")&&ud(S==="up"||S==="down"?S:"free");else if(Qt){if(S.startsWith("strafe")&&Si!=="heli")return;gh(Si==="car"?S==="up"?"plus":S==="down"?"minus":S:S,v.code)}else v.key.startsWith("Arrow")&&gh(v.key.slice(5),v.code)},onkeyup=v=>hd(v.code),onblur=()=>{fa(),jn()},document.addEventListener("visibilitychange",()=>{document.hidden&&(fa(),jn())}),e.domElement.onpointerdown=v=>{zt||Qt||(Kn=os=!1,e.domElement.setPointerCapture(v.pointerId),xi=[v.clientX,v.clientY,0,0],bn=!0)},e.domElement.onpointermove=v=>{xi&&(xi[2]=(v.clientX-xi[0])/80,xi[3]=(xi[1]-v.clientY)/80)},e.domElement.onlostpointercapture=()=>xi=null;let km=v=>Math.min(1,Math.max(-1,v));function w_(v){if(zo+=v,Qt){let S=Math.max(1,Math.ceil(v*60));for(let D=0;D<S;D++)Qt.step(v/S,gi);return}if(zt){let S=ce[Mi]-xn,D=Math.min(xn<1750?14:21,Math.sqrt(2*1.36*S));yi=Math.max(0,Math.min(23,yi+(Vi?Math.max(-1.65*v,Math.min(1.25*v,D-yi)):(Wi>0?1.25:Wi<0?-1.65:-.055)*v))),yi=Math.min(yi,Math.sqrt(2*1.75*S)),xn+=v*yi,ce[Mi]-xn<.08?(yi=0,xn=ce[Mi],bn=!1,Ii=!0):!Vi&&!yi&&(bn=!1,Wi=1);return}if(Kn){Hs=Math.min(1,Hs+90*v/dr),hh(Hs),Hs>=1&&(os=!0,bn=!1);return}Gi+=(km((gi.Right||0)-(gi.Left||0)+(xi?.[2]||0))*.5-Gi)*v*4,ri+=(km((gi.Up||0)-(gi.Down||0)+(xi?.[3]||0))*.32-ri)*v*4,mi+=Gi*v*1.1,Gs=Math.max(215,Math.min(950,Gs+ri*65*v)),pi+=50*Math.sin(mi)*v,Bn-=50*Math.cos(mi)*v,(pi<-1500||pi>10300||Bn<-2400||Bn>15600)&&(mi+=Math.PI,Gi=0,pi=Math.min(10299,Math.max(-1499,pi)),Bn=Math.min(15599,Math.max(-2399,Bn)),bn=!1)}function Gm(v){requestAnimationFrame(Gm);let S=Math.min(.1,(v-fr)/1e3);if(fr=v,!bn&&!Qt?.info().running){if(Vt.ready)return;Vt.pump()?jn(!1):Wt("rescue").hidden===Vt.failed&&(Wt("rescue").hidden=!Vt.failed);return}if(ph+=S,ad++,ph>=1&&(od=Math.round(ad/ph),ph=ad=0),w_(S),mr.size){for(let D of mr)[...ha.values()].includes(D)||(gi[D]=0);mr.clear()}document.hidden||!bn&&!Qt?.info().running?(ua(),f=u=0):S>.029?(f+=S,u=0):(f=Math.max(0,f-S*.32),u=S<.021?u+S:0),f>1.3&&h>.75?(h=Math.max(.75,h-.125),f=0,d()):u>20&&h<1?(h+=.125,u=0,d()):jn()}s.road=s.railway=s.waterarea=null,Wt("rescue").onclick=()=>Vt.retry(),window.addEventListener("online",Vt.retry),mh(),await xh(new URLSearchParams(location.search).get("mode")),onresize=()=>{ua(),d()},Wt("splash").hidden=!0,requestAnimationFrame(Gm)}

/*
three
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

earcut
ISC License

Copyright (c) 2026, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
*/
