var h_=Object.defineProperty;var u_=(s,e)=>{for(var t in e)h_(s,t,{get:e[t],enumerable:!0})};async function Im(s,e){let[t,n]=s,i=await fetch("./maps/"+t,{signal:e});if(!i.ok)throw Error("map "+i.status);let r=await i.blob();if(r.size!==n)throw Error("incomplete map");let a=await new Response(r.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e.throwIfAborted(),a}async function Pm(s){for(let e=0;e<3;e++){let t=new AbortController,n=setTimeout(()=>t.abort(),15e3);try{return await Im(s,t.signal)}catch(i){if(e===2)throw i;await new Promise(r=>setTimeout(r,450*(e+1)))}finally{clearTimeout(n)}}}function Lm(s,e,t,n=Im){let i=new Map,r=new Map,a={loaded:0,removed:0,aborted:0,bytes:0,peak:0},o=[],l=new Set,c=null,h=!1,f=0,u=!1;function d(S,M,R,w,_){let T=Math.hypot(R,w)||1;if(R/=T,w/=T,c&&c.train===_&&Math.abs(S-c.x)+Math.abs(M-c.z)<85&&R*c.dx+w*c.dz>.95)return;u=!1,c={x:S,z:M,dx:R,dz:w,train:_};let F=_?3800:5250,I=_?260:720;o=[];for(let z=Math.floor(S/1700)-5;z<=Math.floor(S/1700)+5;z++)for(let Z=Math.floor(M/1700)-5;Z<=Math.floor(M/1700)+5;Z++){let X=z+"_"+Z;if(!s[X])continue;let $=(z+.5)*1700-S,te=(Z+.5)*1700-M,ce=Math.hypot($,te),Q=($*R+te*w)/(ce||1);ce<F+780+I*Math.max(0,Q)&&o.push({id:X,priority:ce*(1-.46*Q)})}o.sort((z,Z)=>z.priority-Z.priority),l=new Set(o.map(z=>z.id));for(let[z,Z]of i){if(l.has(z))continue;let[X,$]=z.split("_").map(Number);if(!(Z.done&&Math.hypot((X+.5)*1700-S,($+.5)*1700-M)<F+1450)){i.delete(z),Z.pending&&(Z.controller.abort(),a.aborted++);for(let te of Z.live)t(te);a.removed++}}for(let z of r.keys())l.has(z)||r.delete(z)}function p(S){let M=new AbortController,R={controller:M,pending:!0,live:[],done:!1};i.set(S,R),f++;let w=setTimeout(()=>M.abort(),12e3);n(s[S],M.signal).then(_=>{if(R===i.get(S)){if(!Array.isArray(_)||!_.length)throw Error("empty tile");R.rows=_.sort((T,F)=>g(F)-g(T)),r.delete(S),a.loaded++,a.bytes+=s[S][1]}}).catch(()=>{if(R!==i.get(S))return;i.delete(S);let _=(r.get(S)?.n||0)+1;r.set(S,{n:_,next:performance.now()+Math.min(3e4,700*2**Math.min(_-1,6))})}).finally(()=>{clearTimeout(w),f--,R.pending=!1})}function g(S){return((S.i+.5)*850-c.x)**2+((S.j+.5)*850-c.z)**2}function m(){if(u)return!1;let S=performance.now();h=!1;for(let{id:M}of o){let R=i.get(M);R?R.rows?.length&&performance.now()-S<2.3&&(R.live.push(e(R.rows.pop())),R.rows.length||(R.done=!0,R.rows=null),h=!0):f<4&&!(r.get(M)?.next>S)&&p(M)}return!f&&!r.size&&(u=o.every(M=>i.get(M.id)?.done)),a.peak=Math.max(a.peak,i.size),h}function x(){for(let S of r.values())S.next=0}function y(){let S=o.reduce((M,R)=>M+(i.get(R.id)?.done?1:0),0);return{...a,active:i.size,failed:r.size,pending:f,ready:S,total:o.length}}return{update:d,pump:m,retry:x,state:y,get ready(){return u},get failed(){return r.size>0}}}var nd={tiles:{"-2_-2":["-2_-2-8d72db6d3775.bin",9591],"-1_-2":["-1_-2-b45db5c615da.bin",46819],"-2_-1":["-2_-1-46f1c804057a.bin",14071],"-1_-1":["-1_-1-a7b67a841b15.bin",80262],"-2_0":["-2_0-c5aafe6d789e.bin",14318],"-1_0":["-1_0-50af085988b8.bin",86983],"-2_1":["-2_1-dea1e081f358.bin",12534],"-1_1":["-1_1-f76a9f0bb315.bin",71148],"-2_2":["-2_2-d4bd2b1bf202.bin",13258],"-1_2":["-1_2-4dd238704ce8.bin",69066],"-2_3":["-2_3-fb1fb906b7c9.bin",11439],"-1_3":["-1_3-7ca1d68f19f8.bin",77200],"-2_4":["-2_4-6ebc4d992113.bin",14004],"-1_4":["-1_4-1f96e0281262.bin",60219],"-2_5":["-2_5-191cb212eb1f.bin",11430],"-1_5":["-1_5-14242d4105be.bin",68418],"-2_6":["-2_6-75813939d61c.bin",12961],"-1_6":["-1_6-af95f291ca84.bin",66259],"-2_7":["-2_7-a8d260a67acd.bin",7040],"-1_7":["-1_7-6b36d2594799.bin",45911],"-2_8":["-2_8-db855b9acf96.bin",10274],"-1_8":["-1_8-899c1b0f2cc9.bin",59008],"-1_9":["-1_9-dd012448cfd3.bin",13271],"-2_9":["-2_9-fb6020aca171.bin",3604],"0_-2":["0_-2-16d2ffa3530f.bin",33539],"0_-1":["0_-1-b52337f0b8f9.bin",84593],"0_2":["0_2-ac3bd94bd365.bin",29429],"0_3":["0_3-b6b77841bef1.bin",41845],"0_4":["0_4-843264a5699d.bin",39381],"0_5":["0_5-b1453483d06f.bin",28544],"0_6":["0_6-d75fd4793103.bin",23832],"0_7":["0_7-cf42448d5676.bin",31437],"0_8":["0_8-8634b8f12652.bin",37147],"0_9":["0_9-7e6de82db104.bin",16385],"1_-2":["1_-2-e1713099743c.bin",58242],"1_-1":["1_-1-988cf48ab87c.bin",74044],"1_2":["1_2-8254eb975a8a.bin",39405],"1_3":["1_3-1d927891634b.bin",605],"1_4":["1_4-a68d7b65245e.bin",12035],"1_5":["1_5-b64173b7b89f.bin",19133],"1_6":["1_6-f8b8bab775d7.bin",8786],"1_7":["1_7-07aa2eb3a884.bin",11849],"1_8":["1_8-76cd157616f2.bin",30938],"1_9":["1_9-5b55beb80373.bin",13331],"1_0":["1_0-9362890fac53.bin",16485],"1_1":["1_1-c8db828e0172.bin",17087],"2_-2":["2_-2-98548cbd0927.bin",49854],"2_-1":["2_-1-71e6a4206670.bin",56154],"2_0":["2_0-09074e5919e0.bin",36725],"2_1":["2_1-77a8d433fff8.bin",42176],"2_2":["2_2-032b68a69ed2.bin",13709],"2_3":["2_3-63486caa0a9c.bin",11216],"2_5":["2_5-5daaed90d85d.bin",3496],"2_6":["2_6-d103c6f4d131.bin",7088],"2_7":["2_7-99e2e6a5f58a.bin",16438],"2_8":["2_8-dd4cf80a56c9.bin",7408],"2_9":["2_9-3d182f43b64c.bin",13700],"2_4":["2_4-405016467ab7.bin",4332],"3_-2":["3_-2-a239ae64c092.bin",41377],"3_-1":["3_-1-f8efe33e15a6.bin",46289],"3_0":["3_0-b1513e8e99e5.bin",48603],"3_1":["3_1-64e570ced659.bin",7782],"3_3":["3_3-c97109f690e5.bin",21987],"3_4":["3_4-c11ca575cfbb.bin",14395],"4_-2":["4_-2-5c299db8f783.bin",36027],"4_-1":["4_-1-01c737e039b1.bin",30791],"4_0":["4_0-9087219c38e6.bin",27025],"4_1":["4_1-569746cde9b7.bin",8447],"4_7":["4_7-cfac4ccdd031.bin",1247],"4_2":["4_2-47542e1eaf32.bin",7538],"3_2":["3_2-1c55d0233bb8.bin",315],"3_7":["3_7-7aaf68d0493d.bin",2871],"3_8":["3_8-68951ec1b6c1.bin",2442],"3_9":["3_9-a952967b390d.bin",102],"4_3":["4_3-50b0cf0dadec.bin",2539],"4_4":["4_4-7b36b50120eb.bin",8609],"3_5":["3_5-f63a6d9838b7.bin",99]},core:["bay-218fdd025ae3.bin",306820]};var Hf={};u_(Hf,{ACESFilmicToneMapping:()=>vf,AddEquation:()=>ir,AddOperation:()=>Sp,AdditiveAnimationBlendMode:()=>If,AdditiveBlending:()=>uf,AgXToneMapping:()=>Mf,AlphaFormat:()=>Rf,AlwaysCompare:()=>Df,AlwaysDepth:()=>jo,AlwaysStencilFunc:()=>Cp,AmbientLight:()=>Xl,AnimationAction:()=>nc,AnimationClip:()=>er,AnimationLoader:()=>Su,AnimationMixer:()=>Uu,AnimationObjectGroup:()=>Nu,AnimationUtils:()=>Mu,ArcCurve:()=>xl,ArrayCamera:()=>jl,ArrowHelper:()=>sf,AttachedBindMode:()=>nu,Audio:()=>ec,AudioAnalyser:()=>Du,AudioContext:()=>oo,AudioListener:()=>Pu,AudioLoader:()=>Cu,AxesHelper:()=>rf,BackSide:()=>Fn,BasicDepthPacking:()=>Ep,BasicShadowMap:()=>tg,BatchedMesh:()=>hl,BezierInterpolant:()=>Gl,Bone:()=>Ba,BooleanKeyframeTrack:()=>ds,Box2:()=>ic,Box3:()=>Pn,Box3Helper:()=>tf,BoxGeometry:()=>ui,BoxHelper:()=>ef,BufferAttribute:()=>Ft,BufferGeometry:()=>_t,BufferGeometryLoader:()=>Kl,ByteType:()=>Tf,Cache:()=>Hi,Camera:()=>Gr,CameraHelper:()=>Qu,CanvasTexture:()=>Mi,CapsuleGeometry:()=>pl,CatmullRomCurve3:()=>Fs,CineonToneMapping:()=>_f,CircleGeometry:()=>Dr,ClampToEdgeWrapping:()=>ti,Clock:()=>Gu,Color:()=>Ke,ColorKeyframeTrack:()=>no,ColorManagement:()=>Gt,Compatibility:()=>Vg,CompressedArrayTexture:()=>xu,CompressedCubeTexture:()=>_u,CompressedTexture:()=>Lr,CompressedTextureLoader:()=>bu,ConeGeometry:()=>Ha,ConstantAlphaFactor:()=>vp,ConstantColorFactor:()=>xp,Controls:()=>of,CubeCamera:()=>Wr,CubeDepthTexture:()=>Ga,CubeReflectionMapping:()=>Pi,CubeRefractionMapping:()=>ms,CubeTexture:()=>$s,CubeTextureLoader:()=>Tu,CubicBezierCurve:()=>Wa,CubicBezierCurve3:()=>_l,CubicInterpolant:()=>zl,CullFaceBack:()=>hf,CullFaceFront:()=>tp,CullFaceFrontBack:()=>eg,CullFaceNone:()=>ep,Curve:()=>fi,CurvePath:()=>yl,CustomBlending:()=>ip,CustomToneMapping:()=>yf,CylinderGeometry:()=>us,Cylindrical:()=>Hu,Data3DTexture:()=>Ar,DataArrayTexture:()=>wr,DataTexture:()=>Nn,DataTextureLoader:()=>wu,DataUtils:()=>lf,DecrementStencilOp:()=>yg,DecrementWrapStencilOp:()=>Sg,DefaultLoadingManager:()=>Vp,DepthFormat:()=>Wi,DepthStencilFormat:()=>$i,DepthTexture:()=>hs,DetachedBindMode:()=>bp,DirectionalLight:()=>Hr,DirectionalLightHelper:()=>ju,DiscreteInterpolant:()=>kl,DodecahedronGeometry:()=>ml,DoubleSide:()=>Kn,DstAlphaFactor:()=>fp,DstColorFactor:()=>pp,DynamicCopyUsage:()=>Fg,DynamicDrawUsage:()=>vo,DynamicReadUsage:()=>Dg,EdgesGeometry:()=>gl,EllipseCurve:()=>Nr,EqualCompare:()=>Lp,EqualDepth:()=>Qo,EqualStencilFunc:()=>Ag,EquirectangularReflectionMapping:()=>Yr,EquirectangularRefractionMapping:()=>Zr,Euler:()=>Ri,EventDispatcher:()=>hi,ExternalTexture:()=>Va,ExtrudeGeometry:()=>Fr,FileLoader:()=>Ii,Float16BufferAttribute:()=>fu,Float32BufferAttribute:()=>Xe,FloatType:()=>Vn,Fog:()=>rl,FogExp2:()=>Cr,FramebufferTexture:()=>gu,FrontSide:()=>Zi,Frustum:()=>cs,FrustumArray:()=>za,GLBufferAttribute:()=>zu,GLSL1:()=>Bg,GLSL3:()=>Nf,GreaterCompare:()=>Dp,GreaterDepth:()=>tl,GreaterEqualCompare:()=>Lf,GreaterEqualDepth:()=>el,GreaterEqualStencilFunc:()=>Ig,GreaterStencilFunc:()=>Rg,GridHelper:()=>$u,Group:()=>Gn,HTMLTexture:()=>vu,HalfFloatType:()=>Di,HemisphereLight:()=>zr,HemisphereLightHelper:()=>Ju,IcosahedronGeometry:()=>js,ImageBitmapLoader:()=>Ru,ImageLoader:()=>tr,ImageUtils:()=>sl,IncrementStencilOp:()=>vg,IncrementWrapStencilOp:()=>Mg,InstancedBufferAttribute:()=>Ci,InstancedBufferGeometry:()=>Jl,InstancedInterleavedBuffer:()=>$l,InstancedMesh:()=>vn,Int16BufferAttribute:()=>hu,Int32BufferAttribute:()=>uu,Int8BufferAttribute:()=>ou,IntType:()=>ac,InterleavedBuffer:()=>Pr,InterleavedBufferAttribute:()=>Js,Interpolant:()=>Os,InterpolateBezier:()=>iu,InterpolateDiscrete:()=>Ra,InterpolateLinear:()=>il,InterpolateSmooth:()=>qo,InterpolationSamplingMode:()=>Gg,InterpolationSamplingType:()=>kg,InvertStencilOp:()=>bg,KeepStencilOp:()=>Yo,KeyframeTrack:()=>ii,LOD:()=>ol,LatheGeometry:()=>Tl,Layers:()=>Er,LessCompare:()=>Pp,LessDepth:()=>Sr,LessEqualCompare:()=>Pf,LessEqualDepth:()=>br,LessEqualStencilFunc:()=>Eg,LessStencilFunc:()=>wg,Light:()=>Yi,LightProbe:()=>Yl,LightShadow:()=>kr,Line:()=>Xi,Line3:()=>Xu,LineBasicMaterial:()=>Un,LineCurve:()=>Xa,LineCurve3:()=>vl,LineDashedMaterial:()=>Bl,LineLoop:()=>ul,LineSegments:()=>yi,LinearFilter:()=>an,LinearInterpolant:()=>to,LinearMipMapLinearFilter:()=>ag,LinearMipMapNearestFilter:()=>rg,LinearMipmapLinearFilter:()=>Li,LinearMipmapNearestFilter:()=>bf,LinearSRGBColorSpace:()=>Ia,LinearToneMapping:()=>gf,LinearTransfer:()=>Pa,Loader:()=>Hn,LoaderUtils:()=>ao,LoadingManager:()=>so,LoopOnce:()=>Tp,LoopPingPong:()=>Ap,LoopRepeat:()=>wp,MOUSE:()=>j0,Material:()=>In,MaterialBlending:()=>ng,MaterialLoader:()=>Zl,MathUtils:()=>ar,Matrix2:()=>Wu,Matrix3:()=>Rt,Matrix4:()=>ht,MaxEquation:()=>op,Mesh:()=>tn,MeshBasicMaterial:()=>$n,MeshDepthMaterial:()=>Qa,MeshDistanceMaterial:()=>eo,MeshLambertMaterial:()=>yn,MeshMatcapMaterial:()=>Ol,MeshNormalMaterial:()=>Fl,MeshPhongMaterial:()=>Nl,MeshPhysicalMaterial:()=>Dl,MeshStandardMaterial:()=>ja,MeshToonMaterial:()=>Ul,MinEquation:()=>ap,MirroredRepeatWrapping:()=>Ea,MixOperation:()=>Mp,MultiplyBlending:()=>df,MultiplyOperation:()=>co,NearestFilter:()=>on,NearestMipMapLinearFilter:()=>sg,NearestMipMapNearestFilter:()=>ig,NearestMipmapLinearFilter:()=>rc,NearestMipmapNearestFilter:()=>ho,NeutralToneMapping:()=>Sf,NeverCompare:()=>Ip,NeverDepth:()=>Ko,NeverStencilFunc:()=>Tg,NoBlending:()=>nr,NoColorSpace:()=>xs,NoNormalPacking:()=>pg,NoToneMapping:()=>Ji,NormalAnimationBlendMode:()=>Gc,NormalBlending:()=>qr,NormalGAPacking:()=>gg,NormalRGPacking:()=>mg,NotEqualCompare:()=>Np,NotEqualDepth:()=>nl,NotEqualStencilFunc:()=>Cg,NumberKeyframeTrack:()=>Or,Object3D:()=>$t,ObjectLoader:()=>Eu,ObjectSpaceNormalMap:()=>Rp,OctahedronGeometry:()=>$a,OneFactor:()=>cp,OneMinusConstantAlphaFactor:()=>yp,OneMinusConstantColorFactor:()=>_p,OneMinusDstAlphaFactor:()=>dp,OneMinusDstColorFactor:()=>mp,OneMinusSrcAlphaFactor:()=>mf,OneMinusSrcColorFactor:()=>up,OrthographicCamera:()=>Vr,PCFShadowMap:()=>lo,PCFSoftShadowMap:()=>np,PMREMGenerator:()=>qc,Path:()=>Ks,PerspectiveCamera:()=>wn,Plane:()=>Ai,PlaneGeometry:()=>qi,PlaneHelper:()=>nf,PointLight:()=>Wl,PointLightHelper:()=>Zu,Points:()=>fl,PointsMaterial:()=>ka,PolarGridHelper:()=>Ku,PolyhedronGeometry:()=>Us,PositionalAudio:()=>Lu,PropertyBinding:()=>nn,PropertyMixer:()=>tc,QuadraticBezierCurve:()=>qa,QuadraticBezierCurve3:()=>Ya,Quaternion:()=>An,QuaternionKeyframeTrack:()=>Br,QuaternionLinearInterpolant:()=>Vl,R11_EAC_Format:()=>_c,RED_GREEN_RGTC2_Format:()=>_o,RED_RGTC1_Format:()=>Bc,REVISION:()=>Qd,RG11_EAC_Format:()=>xo,RGBADepthPacking:()=>ug,RGBAFormat:()=>ni,RGBAIntegerFormat:()=>hc,RGBA_ASTC_10x10_Format:()=>Lc,RGBA_ASTC_10x5_Format:()=>Cc,RGBA_ASTC_10x6_Format:()=>Ic,RGBA_ASTC_10x8_Format:()=>Pc,RGBA_ASTC_12x10_Format:()=>Dc,RGBA_ASTC_12x12_Format:()=>Nc,RGBA_ASTC_4x4_Format:()=>Mc,RGBA_ASTC_5x4_Format:()=>Sc,RGBA_ASTC_5x5_Format:()=>bc,RGBA_ASTC_6x5_Format:()=>Tc,RGBA_ASTC_6x6_Format:()=>wc,RGBA_ASTC_8x5_Format:()=>Ac,RGBA_ASTC_8x6_Format:()=>Ec,RGBA_ASTC_8x8_Format:()=>Rc,RGBA_BPTC_Format:()=>Uc,RGBA_ETC2_EAC_Format:()=>xc,RGBA_PVRTC_2BPPV1_Format:()=>pc,RGBA_PVRTC_4BPPV1_Format:()=>dc,RGBA_S3TC_DXT1_Format:()=>po,RGBA_S3TC_DXT3_Format:()=>mo,RGBA_S3TC_DXT5_Format:()=>go,RGBDepthPacking:()=>fg,RGBFormat:()=>Cf,RGBIntegerFormat:()=>og,RGB_BPTC_SIGNED_Format:()=>Fc,RGB_BPTC_UNSIGNED_Format:()=>Oc,RGB_ETC1_Format:()=>mc,RGB_ETC2_Format:()=>gc,RGB_PVRTC_2BPPV1_Format:()=>fc,RGB_PVRTC_4BPPV1_Format:()=>uc,RGB_S3TC_DXT1_Format:()=>fo,RGDepthPacking:()=>dg,RGFormat:()=>Bs,RGIntegerFormat:()=>cc,RawShaderMaterial:()=>Ka,Ray:()=>Ns,Raycaster:()=>ku,RectAreaLight:()=>ql,RedFormat:()=>rr,RedIntegerFormat:()=>uo,ReinhardToneMapping:()=>xf,RenderObjectRefreshType:()=>Hg,RenderTarget:()=>Na,RenderTarget3D:()=>Fu,RepeatWrapping:()=>ls,ReplaceStencilOp:()=>_g,ReverseSubtractEquation:()=>rp,RingGeometry:()=>wl,SIGNED_R11_EAC_Format:()=>vc,SIGNED_RED_GREEN_RGTC2_Format:()=>kc,SIGNED_RED_RGTC1_Format:()=>zc,SIGNED_RG11_EAC_Format:()=>yc,SRGBColorSpace:()=>un,SRGBTransfer:()=>en,Scene:()=>Ir,ShaderChunk:()=>Nt,ShaderLib:()=>Ki,ShaderMaterial:()=>di,ShadowMaterial:()=>Ll,Shape:()=>fs,ShapeGeometry:()=>Al,ShapePath:()=>af,ShapeUtils:()=>Ei,ShortType:()=>wf,Skeleton:()=>cl,SkeletonHelper:()=>Yu,SkinnedMesh:()=>ll,Source:()=>su,Sphere:()=>Cn,SphereGeometry:()=>Qs,Spherical:()=>Vu,SphericalHarmonics3:()=>ro,SplineCurve:()=>Za,SpotLight:()=>Hl,SpotLightHelper:()=>qu,Sprite:()=>al,SpriteMaterial:()=>Oa,SrcAlphaFactor:()=>pf,SrcAlphaSaturateFactor:()=>gp,SrcColorFactor:()=>hp,StaticCopyUsage:()=>Ug,StaticDrawUsage:()=>Vc,StaticReadUsage:()=>Lg,StereoCamera:()=>Iu,StreamCopyUsage:()=>Og,StreamDrawUsage:()=>Pg,StreamReadUsage:()=>Ng,StringKeyframeTrack:()=>ps,SubtractEquation:()=>sp,SubtractiveBlending:()=>ff,TOUCH:()=>Q0,TangentSpaceNormalMap:()=>gs,TetrahedronGeometry:()=>El,Texture:()=>_n,TextureLoader:()=>Au,TextureSource:()=>vi,TextureUtils:()=>cf,Timer:()=>Ql,TimestampQuery:()=>zg,TorusGeometry:()=>Rl,TorusKnotGeometry:()=>Cl,Triangle:()=>Zs,TriangleFanDrawMode:()=>hg,TriangleStripDrawMode:()=>cg,TrianglesDrawMode:()=>lg,TubeGeometry:()=>Il,UVMapping:()=>sc,Uint16BufferAttribute:()=>Ua,Uint32BufferAttribute:()=>Fa,Uint8BufferAttribute:()=>lu,Uint8ClampedBufferAttribute:()=>cu,Uniform:()=>Ou,UniformsGroup:()=>Bu,UniformsLib:()=>je,UniformsUtils:()=>Gp,UnsignedByteType:()=>si,UnsignedInt101111Type:()=>Ef,UnsignedInt248Type:()=>sr,UnsignedInt5999Type:()=>Af,UnsignedIntType:()=>Si,UnsignedShort4444Type:()=>oc,UnsignedShort5551Type:()=>lc,UnsignedShortType:()=>Jr,VSMShadowMap:()=>Xr,Vector2:()=>ye,Vector3:()=>D,Vector4:()=>Yt,VectorKeyframeTrack:()=>io,VideoFrameTexture:()=>mu,VideoTexture:()=>dl,WebGL3DRenderTarget:()=>au,WebGLArrayRenderTarget:()=>ru,WebGLCoordinateSystem:()=>ci,WebGLCubeRenderTarget:()=>Mo,WebGLRenderTarget:()=>Jn,WebGLRenderer:()=>Yc,WebGLUtils:()=>Bx,WebGPUCoordinateSystem:()=>qs,WebXRController:()=>Rr,WireframeGeometry:()=>Pl,WrapAroundEnding:()=>Ca,ZeroCurvatureEnding:()=>Ws,ZeroFactor:()=>lp,ZeroSlopeEnding:()=>Xs,ZeroStencilOp:()=>xg,createCanvasElement:()=>Up,error:()=>lt,getConsoleFunction:()=>Yg,log:()=>Da,setConsoleFunction:()=>qg,warn:()=>We,warnOnce:()=>kn});var Qd="188",j0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Q0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ep=0,hf=1,tp=2,eg=3,tg=0,lo=1,np=2,Xr=3,Zi=0,Fn=1,Kn=2,nr=0,qr=1,uf=2,ff=3,df=4,ip=5,ng=6,ir=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,hp=202,up=203,pf=204,mf=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,_p=212,vp=213,yp=214,Ko=0,jo=1,Sr=2,br=3,Qo=4,el=5,tl=6,nl=7,co=0,Mp=1,Sp=2,Ji=0,gf=1,xf=2,_f=3,vf=4,yf=5,Mf=6,Sf=7,nu="attached",bp="detached",sc=300,Pi=301,ms=302,Yr=303,Zr=304,ls=1e3,ti=1001,Ea=1002,on=1003,ho=1004,ig=1004,rc=1005,sg=1005,an=1006,bf=1007,rg=1007,Li=1008,ag=1008,si=1009,Tf=1010,wf=1011,Jr=1012,ac=1013,Si=1014,Vn=1015,Di=1016,oc=1017,lc=1018,sr=1020,Af=35902,Ef=35899,Rf=1021,Cf=1022,ni=1023,Wi=1026,$i=1027,rr=1028,uo=1029,Bs=1030,cc=1031,og=1032,hc=1033,fo=33776,po=33777,mo=33778,go=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,vc=37489,xo=37490,yc=37491,Mc=37808,Sc=37809,bc=37810,Tc=37811,wc=37812,Ac=37813,Ec=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,_o=36285,kc=36286,Tp=2200,wp=2201,Ap=2202,Ra=2300,il=2301,qo=2302,iu=2303,Ws=2400,Xs=2401,Ca=2402,Gc=2500,If=2501,lg=0,cg=1,hg=2,Ep=3200,ug=3201,fg=3202,dg=3203,gs=0,Rp=1,xs="",un="srgb",Ia="srgb-linear",Pa="linear",en="srgb",pg="",mg="rg",gg="ga",xg=0,Yo=7680,_g=7681,vg=7682,yg=7683,Mg=34055,Sg=34056,bg=5386,Tg=512,wg=513,Ag=514,Eg=515,Rg=516,Cg=517,Ig=518,Cp=519,Ip=512,Pp=513,Lp=514,Pf=515,Dp=516,Np=517,Lf=518,Df=519,Vc=35044,vo=35048,Pg=35040,Lg=35045,Dg=35049,Ng=35041,Ug=35046,Fg=35050,Og=35042,Bg="100",Nf="300 es",ci=2e3,qs=2001,zg={COMPUTE:"compute",RENDER:"render"},kg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Gg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Vg={TEXTURE_COMPARE:"depthTextureCompare"},Hg={NONE:0,SHARED:1,FULL:2};function d_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dm(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function Nm(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var Wg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wg.Float16Array=Float16Array);function Ta(s,e){return new Wg[s](e)}function Xg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function La(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Up(){let s=La("canvas");return s.style.display="block",s}var Um={},Ys=null;function qg(s){Ys=s}function Yg(){return Ys}function Da(...s){let e="THREE."+s.shift();Ys?Ys("log",e,...s):console.log(e,...s)}function Zg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=Zg(s);let e="THREE."+s.shift();if(Ys)Ys("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function lt(...s){s=Zg(s);let e="THREE."+s.shift();if(Ys)Ys("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function kn(...s){let e=s.join(" ");e in Um||(Um[e]=!0,We(...s))}function Jg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $g={[Ko]:Ko,[Sr]:tl,[Qo]:Qo,[br]:el,[jo]:jo,[tl]:Sr,[nl]:nl,[el]:br},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fm=1234567,Mr=Math.PI/180,Tr=180/Math.PI;function Ni(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function Fp(s,e){return(s%e+e)%e}function p_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function m_(s,e,t){return s!==e?(t-s)/(e-s):0}function Zo(s,e,t){return(1-t)*s+t*e}function g_(s,e,t,n){return Zo(s,e,1-Math.exp(-t*n))}function x_(s,e=1){return e-Math.abs(Fp(s,e*2)-e)}function __(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function v_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function y_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function M_(s,e){return s+Math.random()*(e-s)}function S_(s){return s*(.5-Math.random())}function b_(s){s!==void 0&&(Fm=s);let e=Fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T_(s){return s*Mr}function w_(s){return s*Tr}function A_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function E_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Hc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function R_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Uf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Bp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ar={DEG2RAD:Mr,RAD2DEG:Tr,generateUUID:Ni,clamp:Tt,euclideanModulo:Fp,mapLinear:p_,inverseLerp:m_,lerp:Zo,damp:g_,pingpong:x_,smoothstep:__,smootherstep:v_,randInt:y_,randFloat:M_,randFloatSpread:S_,seededRandom:b_,degToRad:T_,radToDeg:w_,isPowerOfTwo:A_,ceilPowerOfTwo:E_,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:R_,normalize:Bp,denormalize:Op},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,o=Math.sin(o*y)/S,l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+g*o}else{l=l*x+u*o,c=c*x+d*o,h=h*x+p*o,f=f*x+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},id=new D,Om=new An,Rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=i[0],m=i[3],x=i[6],y=i[1],S=i[4],M=i[7],R=i[2],w=i[5],_=i[8];return r[0]=a*g+o*y+l*R,r[3]=a*m+o*S+l*w,r[6]=a*x+o*M+l*_,r[1]=c*g+h*y+f*R,r[4]=c*m+h*S+f*w,r[7]=c*x+h*M+f*_,r[2]=u*g+d*y+p*R,r[5]=u*m+d*S+p*w,r[8]=u*x+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sd.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sd.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sd=new Rt,Bm=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zm=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C_(){let s={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(i.r=Aa(i.r),i.g=Aa(i.g),i.b=Aa(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?Pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ia]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:en,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var Gt=C_();function Ds(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sa,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=La("canvas")),sa.width=e.width,sa.height=e.height;let i=sa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ds(t[n]/255)*255):t[n]=Ds(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I_=0,vi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(rd(i[a].image)):r.push(rd(i[a]))}else r=rd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var su=class extends vi{constructor(e=null){kn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},P_=0,ad=new D,_n=class s extends hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ti,i=ti,r=an,a=Li,o=ni,l=si,c=s.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ni(),this.name="",this.source=new vi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ad).x}get height(){return this.source.getSize(ad).y}get depth(){return this.source.getSize(ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=sc;_n.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,R=(x+1)/2,w=(h+u)/4,_=(f+g)/4,T=(p+m)/4;return S>M&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=_/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=T/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=_/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new vi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ru=class extends Jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new wr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ar=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},au=class extends Jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ar(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ht=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m)}set(e,t,n,i,r,a,o,l,c,h,f,u,d,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u+g*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;t[0]=u-g*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+g,t[1]=l*f,t[5]=g*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+g,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L_,e,D_)}lookAt(e,t,n){let i=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),zs.crossVectors(n,xi),zs.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),zs.crossVectors(n,xi)),zs.normalize(),lh.crossVectors(xi,zs),i[0]=zs.x,i[4]=lh.x,i[8]=xi.x,i[1]=zs.y,i[5]=lh.y,i[9]=xi.y,i[2]=zs.z,i[6]=lh.z,i[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],y=n[3],S=n[7],M=n[11],R=n[15],w=i[0],_=i[4],T=i[8],F=i[12],I=i[1],z=i[5],Z=i[9],X=i[13],$=i[2],te=i[6],ce=i[10],Q=i[14],_e=i[3],J=i[7],me=i[11],Be=i[15];return r[0]=a*w+o*I+l*$+c*_e,r[4]=a*_+o*z+l*te+c*J,r[8]=a*T+o*Z+l*ce+c*me,r[12]=a*F+o*X+l*Q+c*Be,r[1]=h*w+f*I+u*$+d*_e,r[5]=h*_+f*z+u*te+d*J,r[9]=h*T+f*Z+u*ce+d*me,r[13]=h*F+f*X+u*Q+d*Be,r[2]=p*w+g*I+m*$+x*_e,r[6]=p*_+g*z+m*te+x*J,r[10]=p*T+g*Z+m*ce+x*me,r[14]=p*F+g*X+m*Q+x*Be,r[3]=y*w+S*I+M*$+R*_e,r[7]=y*_+S*z+M*te+R*J,r[11]=y*T+S*Z+M*ce+R*me,r[15]=y*F+S*X+M*Q+R*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],m=e[11],x=e[15],y=l*d-c*u,S=o*d-c*f,M=o*u-l*f,R=a*d-c*h,w=a*u-l*h,_=a*f-o*h;return t*(g*y-m*S+x*M)-n*(p*y-m*R+x*w)+i*(p*S-g*R+x*_)-r*(p*M-g*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],m=e[14],x=e[15],y=t*o-n*a,S=t*l-i*a,M=t*c-r*a,R=n*l-i*o,w=n*c-r*o,_=i*c-r*l,T=h*g-f*p,F=h*m-u*p,I=h*x-d*p,z=f*m-u*g,Z=f*x-d*g,X=u*x-d*m,$=y*X-S*Z+M*z+R*I-w*F+_*T;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/$;return e[0]=(o*X-l*Z+c*z)*te,e[1]=(i*Z-n*X-r*z)*te,e[2]=(g*_-m*w+x*R)*te,e[3]=(u*w-f*_-d*R)*te,e[4]=(l*I-a*X-c*F)*te,e[5]=(t*X-i*I+r*F)*te,e[6]=(m*M-p*_-x*S)*te,e[7]=(h*_-u*M+d*S)*te,e[8]=(a*Z-o*I+c*T)*te,e[9]=(n*I-t*Z-r*T)*te,e[10]=(p*w-g*M+x*y)*te,e[11]=(f*M-h*w-d*y)*te,e[12]=(o*F-a*z-l*T)*te,e[13]=(t*z-n*F+i*T)*te,e[14]=(g*S-p*R-m*y)*te,e[15]=(h*R-f*S+u*y)*te,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,g=a*h,m=a*f,x=o*f,y=l*c,S=l*h,M=l*f,R=n.x,w=n.y,_=n.z;return i[0]=(1-(g+x))*R,i[1]=(d+M)*R,i[2]=(p-S)*R,i[3]=0,i[4]=(d-M)*w,i[5]=(1-(u+x))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(p+S)*_,i[9]=(m-y)*_,i[10]=(1-(u+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(i[0],i[1],i[2]).length(),o=ra.set(i[4],i[5],i[6]).length(),l=ra.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,h=1/o,f=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,t.setFromRotationMatrix(Bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ci,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===ci)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ci,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===ci)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===qs)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new D,Bi=new ht,L_=new D(0,0,0),D_=new D(1,1,1),zs=new D,lh=new D,xi=new D,km=new ht,Gm=new An,Ri=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N_=0,Vm=new D,aa=new An,As=new ht,ch=new D,Do=new D,U_=new D,F_=new An,Hm=new D(1,0,0),Wm=new D(0,1,0),Xm=new D(0,0,1),qm={type:"added"},O_={type:"removed"},oa={type:"childadded",child:null},od={type:"childremoved",child:null},ld=!0,cd=!0,$t=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new Ri,n=new An,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Rt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=ld,this.matrixWorldAutoUpdate=cd,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Hm,e)}rotateY(e){return this.rotateOnAxis(Wm,e)}rotateZ(e){return this.rotateOnAxis(Xm,e)}translateOnAxis(e,t){return Vm.copy(e).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hm,e)}translateY(e){return this.translateOnAxis(Wm,e)}translateZ(e){return this.translateOnAxis(Xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ch.copy(e):ch.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Do,ch,this.up):As.lookAt(ch,Do,this.up),this.quaternion.setFromRotationMatrix(As),i&&(As.extractRotation(i.matrixWorld),aa.setFromRotationMatrix(As),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qm),oa.child=e,this.dispatchEvent(oa),oa.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O_),od.child=e,this.dispatchEvent(od),od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qm),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,U_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,F_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd=e}};$t.DEFAULT_UP=new D(0,1,0);var Gn=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},B_={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function hd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Gt.workingColorSpace){if(e=Fp(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hd(a,r,e+1/3),this.g=hd(a,r,e),this.b=hd(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Kg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Gt.workingToColorSpace(Yn.copy(this),e),Math.round(Tt(Yn.r*255,0,255))*65536+Math.round(Tt(Yn.g*255,0,255))*256+Math.round(Tt(Yn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,i=Yn.g,r=Yn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=un){Gt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,i=Yn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(hr),zi.s===0&&(zi.h=hr.h),hr.s===0&&(hr.h=zi.h);let n=Zo(zi.h,hr.h,t),i=Zo(zi.s,hr.s,t),r=Zo(zi.l,hr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ke;Ke.NAMES=Kg;var Cr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},rl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new D,Es=new D,ud=new D,Rs=new D,la=new D,ca=new D,Ym=new D,fd=new D,dd=new D,pd=new D,md=new Yt,gd=new Yt,xd=new Yt,Zs=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ki.subVectors(e,t),i.cross(ki);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ki.subVectors(i,t),Es.subVectors(n,t),ud.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(Es),l=ki.dot(ud),c=Es.dot(Es),h=Es.dot(ud),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(a,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return md.setScalar(0),gd.setScalar(0),xd.setScalar(0),md.fromBufferAttribute(e,t),gd.fromBufferAttribute(e,n),xd.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(md,r.x),a.addScaledVector(gd,r.y),a.addScaledVector(xd,r.z),a}static isFrontFacing(e,t,n,i){return ki.subVectors(n,t),Es.subVectors(e,t),ki.cross(Es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),ki.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;la.subVectors(i,n),ca.subVectors(r,n),fd.subVectors(e,n);let l=la.dot(fd),c=ca.dot(fd);if(l<=0&&c<=0)return t.copy(n);dd.subVectors(e,i);let h=la.dot(dd),f=ca.dot(dd);if(h>=0&&f<=h)return t.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(la,a);pd.subVectors(e,r);let d=la.dot(pd),p=ca.dot(pd);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ym.subVectors(r,i),o=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(Ym,o);let x=1/(m+g+u);return a=g*x,o=u*x,t.copy(n).addScaledVector(la,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hh.copy(n.boundingBox)),hh.applyMatrix4(e.matrixWorld),this.union(hh)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(No),uh.subVectors(this.max,No),ha.subVectors(e.a,No),ua.subVectors(e.b,No),fa.subVectors(e.c,No),!_d(z_,ha,ua,fa,uh)))return!1;ks.subVectors(ua,ha),Gs.subVectors(fa,ua),ur.subVectors(ha,fa);let t=[0,-ks.z,ks.y,0,-Gs.z,Gs.y,0,-ur.z,ur.y,ks.z,0,-ks.x,Gs.z,0,-Gs.x,ur.z,0,-ur.x,-ks.y,ks.x,0,-Gs.y,Gs.x,0,-ur.y,ur.x,0];return _d(t,ha,ua,fa,uh)?(fh.crossVectors(ks,Gs),t=[fh.x,fh.y,fh.z],_d(t,ha,ua,fa,uh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new D,new D,new D,new D,new D,new D,new D,new D],Gi=new D,hh=new Pn,ha=new D,ua=new D,fa=new D,ks=new D,Gs=new D,ur=new D,No=new D,uh=new D,fh=new D,fr=new D,z_=[1,0,0,0,1,0,0,0,1];function _d(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fr.fromArray(s,r);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rn=new D,dh=new ye,k_=0,Ft=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?Uf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dh.fromBufferAttribute(this,t),dh.applyMatrix3(e),this.setXY(t,dh.x,dh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.array)}},ou=class extends Ft{constructor(e,t,n){super(new Int8Array(e),t,n)}},lu=class extends Ft{constructor(e,t,n){super(new Uint8Array(e),t,n)}},cu=class extends Ft{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},hu=class extends Ft{constructor(e,t,n){super(new Int16Array(e),t,n)}},Ua=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uu=class extends Ft{constructor(e,t,n){super(new Int32Array(e),t,n)}},Fa=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fu=class extends Ft{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(kn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Xe=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},G_=new Pn,Uo=new D,vd=new D,Cn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):G_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(vd)),this.expandByPoint(Uo.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},V_=0,wi=new ht,yd=new $t,da=new D,_i=new Pn,Fo=new Pn,ss=new D,ph=new D,mh=new D,_t=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d_(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(ph.addVectors(this.boundingBox.min,_i.min),mh.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(ph),this.boundingBox.expandByPoint(mh)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(ph.addVectors(_i.min,Fo.min),mh.addVectors(_i.max,Fo.max),_i.expandByPoint(ph),_i.expandByPoint(mh)):(_i.expandByPoint(Fo.min),_i.expandByPoint(Fo.max))}_i.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ss.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ss));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ss.fromBufferAttribute(o,c),l&&(da.fromBufferAttribute(e,c),ss.add(da)),i=Math.max(i,n.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new D,l[F]=new D;let h=new D,f=new D,u=new D,d=new ye,p=new ye,g=new ye,m=new D,x=new D;function y(F,I,z){c[F]=c[I]=c[z]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,z),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,z),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let Z=1/(p.x*g.y-g.x*p.y);isFinite(Z)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(Z),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(Z),o[F].add(m),o[I].add(m),o[z].add(m),l[F].add(x),l[I].add(x),l[z].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,I=S.length;F<I;++F){let z=S[F],Z=z.start,X=z.count;for(let $=Z,te=Math.min(e.count,Z+X);$<te;$+=3)y(e.getX($+0),e.getX($+1),e.getX($+2))}let M=new D,R=new D,w=new D,_=new D;function T(F){w.fromBufferAttribute(i,F),_.copy(w);let I=o[F];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,I);let Z=R.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,Z)}for(let F=0,I=n.count;F<I;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ss.fromBufferAttribute(e,t),ss.normalize(),e.setXYZ(t,ss.x,ss.y,ss.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new Ft(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zm(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ni()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ei=new D,Js=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Uf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.data.array)}},Md=new D,H_=new D,W_=new Rt,Ai=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Md.subVectors(n,t).cross(H_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Md),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W_.getNormalMatrix(e),i=this.coplanarPoint(Md).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},X_=0,In=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=qr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oa=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,Oo=new D,ma=new D,ga=new D,xa=new ye,Bo=new ye,jg=new ht,gh=new D,zo=new D,xh=new D,Jm=new ye,Sd=new ye,$m=new ye,al=class extends $t{constructor(e=new Oa){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(t,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new Js(n,3,0,!1)),pa.setAttribute("uv",new Js(n,2,3,!1))}this.geometry=pa,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),jg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;_h(gh.set(-.5,-.5,0),ga,a,ma,i,r),_h(zo.set(.5,-.5,0),ga,a,ma,i,r),_h(xh.set(.5,.5,0),ga,a,ma,i,r),Jm.set(0,0),Sd.set(1,0),$m.set(1,1);let o=e.ray.intersectTriangle(gh,zo,xh,!1,Oo);if(o===null&&(_h(zo.set(-.5,.5,0),ga,a,ma,i,r),Sd.set(0,1),o=e.ray.intersectTriangle(gh,xh,zo,!1,Oo),o===null))return;let l=e.ray.origin.distanceTo(Oo);l<e.near||l>e.far||t.push({distance:l,point:Oo.clone(),uv:Zs.getInterpolation(Oo,gh,zo,xh,Jm,Sd,$m,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _h(s,e,t,n,i,r){xa.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Bo.x=r*xa.x-i*xa.y,Bo.y=i*xa.x+r*xa.y):Bo.copy(xa),s.copy(e),s.x+=Bo.x,s.y+=Bo.y,s.applyMatrix4(jg)}var vh=new D,Km=new D,ol=class extends $t{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){vh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(vh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){vh.setFromMatrixPosition(e.matrixWorld),Km.setFromMatrixPosition(this.matrixWorld);let n=vh.distanceTo(Km)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Is=new D,bd=new D,yh=new D,Mh=new D,Ns=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bd.copy(e).add(t).multiplyScalar(.5),yh.copy(t).sub(e).normalize(),Mh.copy(this.origin).sub(bd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yh),o=Mh.dot(this.direction),l=-Mh.dot(yh),c=Mh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(bd).addScaledVector(yh,u),d}intersectSphere(e,t){if(e.radius<0)return null;Is.subVectors(e.center,this.origin);let n=Is.dot(this.direction),i=Is.dot(Is)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(h),_,T,F,I,z,Z,X,$,te,ce,Q,_e;if(M>=R&&M>=w?(F=l,Z=f,te=p,_e=x,l>=0?(_=c,T=h,I=u,z=d,X=g,$=m,ce=y,Q=S):(_=h,T=c,I=d,z=u,X=m,$=g,ce=S,Q=y)):R>=w?(F=c,Z=u,te=g,_e=y,c>=0?(_=h,T=l,I=d,z=f,X=m,$=p,ce=S,Q=x):(_=l,T=h,I=f,z=d,X=p,$=m,ce=x,Q=S)):(F=h,Z=d,te=m,_e=S,h>=0?(_=l,T=c,I=f,z=u,X=p,$=g,ce=x,Q=y):(_=c,T=l,I=u,z=f,X=g,$=p,ce=y,Q=x)),F===0)return null;let J=_/F,me=T/F,Be=1/F,Qe=I-J*Z,wt=z-me*Z,de=X-J*te,qe=$-me*te,tt=ce-J*_e,pt=Q-me*_e,De=tt*qe-pt*de,ft=Qe*pt-wt*tt,sn=de*wt-qe*Qe;if(i){if(De<0||ft<0||sn<0)return null}else if((De<0||ft<0||sn<0)&&(De>0||ft>0||sn>0))return null;let ut=De+ft+sn;if(ut===0)return null;let It=Be*(De*Z+ft*te+sn*_e);return(ut>0?It<0:It>0)?null:this.at(It/ut,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jm=new ht,dr=new Ns,Sh=new Cn,Qm=new D,bh=new D,Th=new D,wh=new D,e0=new D,t0=new D,n0=new D,Ah=new ye,Eh=new ye,Rh=new ye,Td=new Yt,Ch=new Yt,i0=new D,Ih=new D,tn=class extends $t{constructor(e=new _t,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ch.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Td.fromBufferAttribute(a[c],t),o?Ch.addScaledVector(Td,f):Ch.addScaledVector(Td.sub(n),f))}n.add(Ch)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sh.copy(n.boundingSphere),Sh.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(Sh.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Sh,Qm)===null||dr.origin.distanceToSquared(Qm)>(e.far-e.near)**2))&&(jm.copy(r).invert(),dr.copy(e.ray).applyMatrix4(jm),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,R=S;M<R;M+=3){let w=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);i=Ph(this,x,e,n,c,h,f,w,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=Ph(this,a,e,n,c,h,f,y,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,R=S;M<R;M+=3){let w=M,_=M+1,T=M+2;i=Ph(this,x,e,n,c,h,f,w,_,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let y=m,S=m+1,M=m+2;i=Ph(this,a,e,n,c,h,f,y,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function q_(s,e,t,n,i,r,a,o){let l;if(e.side===Fn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Zi,o),l===null)return null;Ih.copy(o),Ih.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ih);return c<t.near||c>t.far?null:{distance:c,point:Ih.clone(),object:s}}function Ph(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,bh),s.getVertexAttribute("position",l,Th),s.getVertexAttribute("position",c,wh);let h=q_(s,e,t,n,bh,Th,wh,i0);if(h){let f=new D;Zs.getBarycoord(i0,bh,Th,wh,f),i&&(s.getVertexAttribute("uv",o,Ah),s.getVertexAttribute("uv",l,Eh),s.getVertexAttribute("uv",c,Rh),h.uv=new ye().addScaledVector(Ah,f.x).addScaledVector(Eh,f.y).addScaledVector(Rh,f.z)),r&&(s.getVertexAttribute("uv1",o,Ah),s.getVertexAttribute("uv1",l,Eh),s.getVertexAttribute("uv1",c,Rh),h.uv1=new ye().addScaledVector(Ah,f.x).addScaledVector(Eh,f.y).addScaledVector(Rh,f.z)),a&&(s.getVertexAttribute("normal",o,e0),s.getVertexAttribute("normal",l,t0),s.getVertexAttribute("normal",c,n0),h.normal=new D().addScaledVector(e0,f.x).addScaledVector(t0,f.y).addScaledVector(n0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Zs.getNormal(bh,Th,wh,u.normal),h.face=u,h.barycoord=f}return h}var ko=new Yt,s0=new Yt,r0=new Yt,a0=new Yt,Go=new Yt,Lh=new D,wd=new Cn,o0=new ht,Ad=new Ns,ll=class extends tn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lh),this.boundingBox.expandByPoint(Lh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Lh),this.boundingSphere.expandByPoint(Lh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wd.copy(this.boundingSphere),wd.applyMatrix4(i),e.ray.intersectsSphere(wd)!==!1&&(o0.copy(i).invert(),Ad.copy(e.ray).applyMatrix4(o0),!(this.boundingBox!==null&&Ad.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ad)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Go.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Go),n.x=Go.x,n.y=Go.y,n.z=Go.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;s0.fromBufferAttribute(i.attributes.skinIndex,e),r0.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ko.copy(t),t.set(0,0,0,0)):(ko.set(t.x,t.y,t.z,1),t.set(0,0,0)),ko.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=r0.getComponent(r);if(a!==0){let o=s0.getComponent(r);a0.copy(ko).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(a0,a)}}return t.isVector4&&(t.w=ko.w),t.applyMatrix4(this.bindMatrixInverse)}},Ba=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nn=class extends _n{constructor(e=null,t=1,n=1,i,r,a,o,l,c=on,h=on,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},l0=new ht,Y_=new ht,cl=class s{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Y_;l0.multiplyMatrices(o,t[r]),l0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nn(t,e,e,ni,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Ba),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ci=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_a=new ht,c0=new ht,Dh=[],h0=new Pn,Z_=new ht,Vo=new tn,Ho=new Cn,vn=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Z_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),h0.copy(e.boundingBox).applyMatrix4(_a),this.boundingBox.union(h0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),Ho.copy(e.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_a),c0.multiplyMatrices(n,_a),Vo.matrixWorld=c0,Vo.raycast(e,Dh);for(let a=0,o=Dh.length;a<o;a++){let l=Dh[a];l.instanceId=r,l.object=this,t.push(l)}Dh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(i*this.count),i,this.count,rr,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new Cn,J_=new ye(.5,.5),Nh=new D,cs=class{constructor(e=new Ai,t=new Ai,n=new Ai,i=new Ai,r=new Ai,a=new Ai){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],y=r[12],S=r[13],M=r[14],R=r[15];if(i[0].setComponents(c-a,d-h,x-p,R-y).normalize(),i[1].setComponents(c+a,d+h,x+p,R+y).normalize(),i[2].setComponents(c+o,d+f,x+g,R+S).normalize(),i[3].setComponents(c-o,d-f,x-g,R-S).normalize(),n)i[4].setComponents(l,u,m,M).normalize(),i[5].setComponents(c-l,d-u,x-m,R-M).normalize();else if(i[4].setComponents(c-l,d-u,x-m,R-M).normalize(),t===ci)i[5].setComponents(c+l,d+u,x+m,R+M).normalize();else if(t===qs)i[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=J_.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Nh.x=i.normal.x>0?e.max.x:e.min.x,Nh.y=i.normal.y>0?e.max.y:e.min.y,Nh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},u0=new ht,za=class s{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];u0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new cs),n[i].setFromProjectionMatrix(u0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new cs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function $_(s,e){return s-e}function K_(s,e){return s.z-e.z}function j_(s,e){return e.z-s.z}var Gd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},li=new ht,Q_=new Ke(1,1,1),ev=new cs,tv=new za,Uh=new Pn,rs=new Cn,Ed=new D,f0=new D,d0=new D,nv=new D,Rd=new Gd,Zn=new tn,Fh=[];function iv(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function as(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var hl=class extends tn{constructor(e,t,n=t*2,i){super(new _t,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Nn(t,e,e,uo,Si)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Nn(t,e,e,ni,Vn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Nn(t,e,e,ni,Vn);n.colorSpace=Gt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new Ft(h,l,c);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ft(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingBoxAt(r,Uh).applyMatrix4(li),e.union(Uh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingSphereAt(r,rs).applyMatrix4(li),e.union(rs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Nm(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;li.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Q_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Nm(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);iv(f,u,l);let d=f.itemSize;for(let p=f.count,g=c;p<g;p++){let m=l+p;for(let x=0;x<d;x++)u.setComponent(m,x,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)r.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,Dm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Dm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,g=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+g;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:g,itemSize:m}=p;g.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Pn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ed.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Cn;this.getBoundingBoxAt(e,Uh),Uh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),Ed.fromBufferAttribute(o,f),l=Math.max(l,r.center.distanceToSquared(Ed))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort($_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);as(this._multiDrawCounts,i),as(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);as(this._mergedDrawCounts,a),as(this._mergedDrawStarts,o),as(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),as(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),as(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),as(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new _t,this._initializeGeometry(r));let a=this.geometry;r.index&&as(r.index.array,a.index.array);for(let o in r.attributes)as(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(r),e.ray.intersectsSphere(rs)!==!1){Zn.material=this.material,Zn.geometry.index=a.index,Zn.geometry.attributes=a.attributes,Zn.geometry.boundingBox===null&&(Zn.geometry.boundingBox=new Pn),Zn.geometry.boundingSphere===null&&(Zn.geometry.boundingSphere=new Cn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Zn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Zn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Zn.geometry.boundingBox),this.getBoundingSphereAt(c,Zn.geometry.boundingSphere),Zn.raycast(e,Fh);for(let f=0,u=Fh.length;f<u;f++){let d=Fh[f];d.object=this,d.batchId=o,t.push(d)}Fh.length=0}Zn.material=null,Zn.geometry.index=null,Zn.geometry.attributes={},Zn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,g=this._geometryInfo,m=this.perObjectFrustumCulled,x=r.image.data,y=e.isArrayCamera?tv:ev;m&&(e.isArrayCamera?y.setFromArrayCamera(e):(li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(li,e.coordinateSystem,e.reversedDepth)));let S=0,M=0;if(this.sortObjects){li.copy(this.matrixWorld).invert(),f0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(li),d0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(li);for(let _=0,T=c.length;_<T;_++)if(c[_].visible&&c[_].active){let F=c[_].geometryIndex;this.getMatrixAt(_,li),this.getBoundingSphereAt(F,rs).applyMatrix4(li);let I=!1;if(m&&(I=!y.intersectsSphere(rs)),!I){let z=g[F],Z=nv.subVectors(rs.center,f0).dot(d0);Rd.push(z.start,z.count,Z,_)}}let R=Rd.list,w=this.customSort;w===null?R.sort(n.transparent?j_:K_):w.call(this,R,e);for(let _=0,T=R.length;_<T;_++){let F=R[_],I=F.start*o*l,z=F.count*l;i==="merged"?M>0&&u[M-1]===I&&d[M-1]===z?p[M-1]++:(u[M]=I,d[M]=z,p[M]=1,M++):(h[S]=I,f[S]=z),x[S]=F.index,S++}Rd.reset()}else for(let R=0,w=c.length;R<w;R++)if(c[R].visible&&c[R].active){let _=c[R].geometryIndex,T=!1;if(m&&(this.getMatrixAt(R,li),this.getBoundingSphereAt(_,rs).applyMatrix4(li),T=!y.intersectsSphere(rs)),!T){let F=g[_],I=F.start*o*l,z=F.count*l;i==="merged"?M>0&&u[M-1]===I&&d[M-1]===z?p[M-1]++:(u[M]=I,d[M]=z,p[M]=1,M++):(h[S]=I,f[S]=z),x[S]=R,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},Un=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},du=new D,pu=new D,p0=new ht,Wo=new Ns,Oh=new Cn,Cd=new D,m0=new D,Xi=class extends $t{constructor(e=new _t,t=new Un){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)du.fromBufferAttribute(t,i-1),pu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=du.distanceTo(pu);e.setAttribute("lineDistance",new Xe(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oh.copy(n.boundingSphere),Oh.applyMatrix4(i),Oh.radius+=r,e.ray.intersectsSphere(Oh)===!1)return;p0.copy(i).invert(),Wo.copy(e.ray).applyMatrix4(p0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=h.getX(g),y=h.getX(g+1),S=Bh(this,e,Wo,l,x,y,g);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),x=Bh(this,e,Wo,l,g,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let x=Bh(this,e,Wo,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Bh(this,e,Wo,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(du.fromBufferAttribute(o,i),pu.fromBufferAttribute(o,r),t.distanceSqToSegment(du,pu,Cd,m0)>n)return;Cd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Cd);if(!(c<e.near||c>e.far))return{distance:c,point:m0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var g0=new D,x0=new D,yi=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)g0.fromBufferAttribute(t,i),x0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+g0.distanceTo(x0);e.setAttribute("lineDistance",new Xe(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ka=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_0=new ht,Vd=new Ns,zh=new Cn,kh=new D,fl=class extends $t{constructor(e=new _t,t=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(i),zh.radius+=r,e.ray.intersectsSphere(zh)===!1)return;_0.copy(i).invert(),Vd.copy(e.ray).applyMatrix4(_0);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let m=c.getX(p);kh.fromBufferAttribute(f,m),v0(kh,m,l,i,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)kh.fromBufferAttribute(f,p),v0(kh,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function v0(s,e,t,n,i,r,a){let o=Vd.distanceSqToPoint(s);if(o<t){let l=new D;Vd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var dl=class extends _n{constructor(e,t,n,i,r=an,a=an,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},mu=class extends dl{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},gu=class extends _n{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=on,this.minFilter=on,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new vi(Object.assign({},e.image)),this}},Lr=class extends _n{constructor(e=[],t,n,i,r,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},xu=class extends Lr{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=ti,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends Lr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Pi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},$s=class extends _n{constructor(e=[],t=Pi,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends _n{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends _n{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},hs=class extends _n{constructor(e,t,n=Si,i,r,a,o=on,l=on,c,h=Wi,f=1){if(h!==Wi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ga=class extends hs{constructor(e,t=Si,n=Pi,i,r,a=on,o=on,l,c=Wi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class s extends _t{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function p(g,m,x,y,S,M,R,w,_,T,F){let I=M/_,z=R/T,Z=M/2,X=R/2,$=w/2,te=_+1,ce=T+1,Q=0,_e=0,J=new D;for(let me=0;me<ce;me++){let Be=me*z-X;for(let Qe=0;Qe<te;Qe++){let wt=Qe*I-Z;J[g]=wt*y,J[m]=Be*S,J[x]=$,c.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[x]=w>0?1:-1,h.push(J.x,J.y,J.z),f.push(Qe/_),f.push(1-me/T),Q+=1}}for(let me=0;me<T;me++)for(let Be=0;Be<_;Be++){let Qe=u+Be+te*me,wt=u+Be+te*(me+1),de=u+(Be+1)+te*(me+1),qe=u+(Be+1)+te*me;l.push(Qe,wt,qe),l.push(wt,de,qe),_e+=6}o.addGroup(d,_e,F),d+=_e,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pl=class s extends _t{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,g=i+1,m=new D,x=new D;for(let y=0;y<=p;y++){let S=0,M=0,R=0,w=0;if(y<=n){let F=y/n,I=F*Math.PI/2;M=-h-e*Math.cos(I),R=e*Math.sin(I),w=-e*Math.cos(I),S=F*f}else if(y<=n+r){let F=(y-n)/r;M=-h+F*t,R=e,w=0,S=f+F*u}else{let F=(y-n-r)/n,I=F*Math.PI/2;M=h+e*Math.sin(I),R=e*Math.cos(I),w=e*Math.sin(I),S=f+u+F*f}let _=Math.max(0,Math.min(1,S/d)),T=0;y===0?T=-.5/i:y===p&&(T=.5/i);for(let F=0;F<=i;F++){let I=F/i,z=I*Math.PI*2,Z=Math.sin(z),X=Math.cos(z);x.x=-R*X,x.y=M,x.z=R*Z,o.push(x.x,x.y,x.z),m.set(-R*X,w,R*Z),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+T,_)}if(y>0){let F=(y-1)*g;for(let I=0;I<i;I++){let z=F+I,Z=F+I+1,X=y*g+I,$=y*g+I+1;a.push(z,Z,X),a.push(Z,$,X)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Dr=class s extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},us=class s extends _t{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],m=n/2,x=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function y(){let M=new D,R=new D,w=0,_=(t-e)/n;for(let T=0;T<=r;T++){let F=[],I=T/r,z=I*(t-e)+e;for(let Z=0;Z<=i;Z++){let X=Z/i,$=X*l+o,te=Math.sin($),ce=Math.cos($);R.x=z*te,R.y=-I*n+m,R.z=z*ce,f.push(R.x,R.y,R.z),M.set(te,_,ce).normalize(),u.push(M.x,M.y,M.z),d.push(X,1-I),F.push(p++)}g.push(F)}for(let T=0;T<i;T++)for(let F=0;F<r;F++){let I=g[F][T],z=g[F+1][T],Z=g[F+1][T+1],X=g[F][T+1];(e>0||F!==0)&&(h.push(I,z,X),w+=3),(t>0||F!==r-1)&&(h.push(z,Z,X),w+=3)}c.addGroup(x,w,0),x+=w}function S(M){let R=p,w=new ye,_=new D,T=0,F=M===!0?e:t,I=M===!0?1:-1;for(let Z=1;Z<=i;Z++)f.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),p++;let z=p;for(let Z=0;Z<=i;Z++){let $=Z/i*l+o,te=Math.cos($),ce=Math.sin($);_.x=F*ce,_.y=m*I,_.z=F*te,f.push(_.x,_.y,_.z),u.push(0,I,0),w.x=te*.5+.5,w.y=ce*.5*I+.5,d.push(w.x,w.y),p++}for(let Z=0;Z<i;Z++){let X=R+Z,$=z+Z;M===!0?h.push($,$+1,X):h.push($+1,$,X),T+=3}c.addGroup(x,T,M===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class s extends us{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class s extends _t{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new D,M=new D,R=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],S),d(t[w+1],M),d(t[w+2],R),l(S,M,R,y)}function l(y,S,M,R){let w=R+1,_=[];for(let T=0;T<=w;T++){_[T]=[];let F=y.clone().lerp(M,T/w),I=S.clone().lerp(M,T/w),z=w-T;for(let Z=0;Z<=z;Z++)Z===0&&T===w?_[T][Z]=F:_[T][Z]=F.clone().lerp(I,Z/z)}for(let T=0;T<w;T++)for(let F=0;F<2*(w-T)-1;F++){let I=Math.floor(F/2);F%2===0?(u(_[T][I+1]),u(_[T+1][I]),u(_[T][I])):(u(_[T][I+1]),u(_[T+1][I+1]),u(_[T+1][I]))}}function c(y){let S=new D;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,R=x(y)/Math.PI+.5;a.push(M,1-R)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],R=a[y+4],w=Math.max(S,M,R),_=Math.min(S,M,R);w>.9&&_<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let y=new D,S=new D,M=new D,R=new D,w=new ye,_=new ye,T=new ye;for(let F=0,I=0;F<r.length;F+=9,I+=6){y.set(r[F+0],r[F+1],r[F+2]),S.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),w.set(a[I+0],a[I+1]),_.set(a[I+2],a[I+3]),T.set(a[I+4],a[I+5]),R.copy(y).add(S).add(M).divideScalar(3);let z=m(R);g(w,I+0,y,z),g(_,I+2,S,z),g(T,I+4,M,z)}}function g(y,S,M,R){R<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},ml=class s extends Us{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Gh=new D,Vh=new D,Id=new D,Hh=new Zs,gl=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Mr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:x}=Hh;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),Hh.getNormal(Id),f[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let S=(y+1)%3,M=f[y],R=f[S],w=Hh[h[y]],_=Hh[h[S]],T=`${M}_${R}`,F=`${R}_${M}`,I=u.get(F);I?(Id.dot(I.normal)<=r&&(d.push(w.x,w.y,w.z),d.push(_.x,_.y,_.z)),u.set(F,null)):u.has(T)||u.set(T,{index0:c[y],index1:c[S],normal:Id.clone()})}}for(let p of u.values())if(p){let{index0:g,index1:m}=p;Gh.fromBufferAttribute(o,g),Vh.fromBufferAttribute(o,m),d.push(Gh.x,Gh.y,Gh.z),d.push(Vh.x,Vh.y,Vh.z)}this.setAttribute("position",new Xe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ye:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new ht;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Tt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends fi{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Nr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zp(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var y0=new D,M0=new D,Pd=new zp,Ld=new zp,Dd=new zp,Fs=class extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(M0.subVectors(i[0],i[1]).add(i[0]),c=M0);let f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(y0.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=y0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Pd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,m),Ld.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,m),Dd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Pd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ld.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Dd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Pd.calc(l),Ld.calc(l),Dd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S0(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function sv(s,e){let t=1-s;return t*t*e}function rv(s,e){return 2*(1-s)*s*e}function av(s,e){return s*s*e}function Jo(s,e,t,n){return sv(s,e)+rv(s,t)+av(s,n)}function ov(s,e){let t=1-s;return t*t*t*e}function lv(s,e){let t=1-s;return 3*t*t*s*e}function cv(s,e){return 3*(1-s)*s*s*e}function hv(s,e){return s*s*s*e}function $o(s,e,t,n,i){return ov(s,e)+lv(s,t)+cv(s,n)+hv(s,i)}var Wa=class extends fi{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,i.x,r.x,a.x,o.x),$o(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends fi{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($o(e,i.x,r.x,a.x,o.x),$o(e,i.y,r.y,a.y,o.y),$o(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends fi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends fi{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,i.x,r.x,a.x),Jo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends fi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Jo(e,i.x,r.x,a.x),Jo(e,i.y,r.y,a.y),Jo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(S0(o,l.x,c.x,h.x,f.x),S0(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:Fs,CubicBezierCurve:Wa,CubicBezierCurve3:_l,EllipseCurve:Nr,LineCurve:Xa,LineCurve3:vl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ya,SplineCurve:Za}),yl=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new yu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ks=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new qa(this.currentPoint.clone(),new ye(e,t),new ye(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Wa(this.currentPoint.clone(),new ye(e,t),new ye(n,i),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Nr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class extends Ks{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ks().fromJSON(i))}return this}};function uv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Qg(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gv(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ml(r,a,t,o,l,c,0),a}function Qg(s,e,t,n,i){let r;if(i===Ev(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=b0(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=b0(a/n|0,s[a],s[a+1],r);return r&&Ja(r,r.next)&&(bl(r),r=r.next),r}function Ur(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ja(t,t.next)||pn(t.prev,t,t.next)===0)){if(bl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ml(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Mv(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?dv(s,n,i,r):fv(s)){e.push(l.i,s.i,c.i),bl(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=pv(Ur(s),e),Ml(s,e,t,n,i,r,2)):a===2&&mv(s,e,t,n,i,r):Ml(Ur(s),e,t,n,i,r,1);break}}}function fv(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Xo(i,o,r,l,a,c,p.x,p.y)&&pn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dv(s,e,t,n){let i=s.prev,r=s,a=s.next;if(pn(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),g=Math.max(o,l,c),m=Math.max(h,f,u),x=Hd(d,p,e,t,n),y=Hd(g,m,e,t,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&Xo(o,h,l,f,c,u,S.x,S.y)&&pn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Xo(o,h,l,f,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&Xo(o,h,l,f,c,u,S.x,S.y)&&pn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Xo(o,h,l,f,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ja(n,i)&&tx(n,t,t.next,i)&&Sl(n,i)&&Sl(i,n)&&(e.push(n.i,t.i,i.i),bl(t),bl(t.next),t=s=i),t=t.next}while(t!==s);return Ur(t)}function mv(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tv(a,o)){let l=nx(a,o);a=Ur(a,a.next),l=Ur(l,l.next),Ml(a,e,t,n,i,r,0),Ml(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gv(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=Qg(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(bv(c))}i.sort(xv);for(let r=0;r<i.length;r++)t=_v(i[r],t);return t}function xv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function _v(s,e){let t=vv(s,e);if(!t)return e;let n=nx(t,s);return Ur(n,n.next),Ur(t,t.next)}function vv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ja(s,t))return t;do{if(Ja(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ex(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Sl(t,s)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&yv(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function yv(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function Mv(s,e,t,n){let i=s;do i.z===0&&(i.z=Hd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Sv(i)}function Sv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Hd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function bv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ex(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Xo(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&ex(s,e,t,n,i,r,a,o)}function Tv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!wv(s,e)&&(Sl(s,e)&&Sl(e,s)&&Av(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Ja(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ja(s,e){return s.x===e.x&&s.y===e.y}function tx(s,e,t,n){let i=Xh(pn(s,e,t)),r=Xh(pn(s,e,n)),a=Xh(pn(t,n,s)),o=Xh(pn(t,n,e));return!!(i!==r&&a!==o||i===0&&Wh(s,t,e)||r===0&&Wh(s,n,e)||a===0&&Wh(t,s,n)||o===0&&Wh(t,e,n))}function Wh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xh(s){return s>0?1:s<0?-1:0}function wv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&tx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Sl(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function Av(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function nx(s,e){let t=Wd(s.i,s.x,s.y),n=Wd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function b0(s,e,t,n){let i=Wd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function bl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ev(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Xd=class{static triangulate(e,t,n=2){return uv(e,t,n)}},Ei=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];T0(e),w0(n,e);let a=e.length;t.forEach(T0);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,w0(n,t[l]);let o=Xd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function T0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function w0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Fr=class s extends _t{constructor(e=new fs([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Rv,S,M=!1,R,w,_,T;if(x){S=x.getSpacedPoints(h),M=!0,u=!1;let xe=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,xe),w=new D,_=new D,T=new D}u||(m=0,d=0,p=0,g=0);let F=o.extractPoints(c),I=F.shape,z=F.holes;!Ei.isClockWise(I)&&(I=I.reverse());for(let xe=0,Ne=z.length;xe<Ne;xe++){let Pe=z[xe];Ei.isClockWise(Pe)&&(z[xe]=Pe.reverse())}function X(xe){let Pe=10000000000000001e-36,et=xe[0];for(let ze=1;ze<=xe.length;ze++){let At=ze%xe.length,Ze=xe[At],xt=Ze.x-et.x,Et=Ze.y-et.y,Vt=xt*xt+Et*Et,W=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(et.x),Math.abs(et.y)),Ut=Pe*W*W;if(Vt<=Ut){xe.splice(At,1),ze--;continue}et=Ze}}X(I),z.forEach(X);let $=z.length,te=I;for(let xe=0;xe<$;xe++){let Ne=z[xe];I=I.concat(Ne)}function ce(xe,Ne,Pe){return Ne||lt("ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(Ne,Pe)}let Q=I.length;function _e(xe,Ne,Pe){let et,ze,At,Ze=xe.x-Ne.x,xt=xe.y-Ne.y,Et=Pe.x-xe.x,Vt=Pe.y-xe.y,W=Ze*Ze+xt*xt,Ut=Ze*Vt-xt*Et;if(Math.abs(Ut)>Number.EPSILON){let mt=Math.sqrt(W),Kt=Math.sqrt(Et*Et+Vt*Vt),Ce=Ne.x-xt/mt,qt=Ne.y+Ze/mt,gt=Pe.x-Vt/Kt,Mt=Pe.y+Et/Kt,P=((gt-Ce)*Vt-(Mt-qt)*Et)/(Ze*Vt-xt*Et);et=Ce+Ze*P-xe.x,ze=qt+xt*P-xe.y;let A=et*et+ze*ze;if(A<=2)return new ye(et,ze);At=Math.sqrt(A/2)}else{let mt=!1;Ze>Number.EPSILON?Et>Number.EPSILON&&(mt=!0):Ze<-Number.EPSILON?Et<-Number.EPSILON&&(mt=!0):Math.sign(xt)===Math.sign(Vt)&&(mt=!0),mt?(et=-xt,ze=Ze,At=Math.sqrt(W)):(et=Ze,ze=xt,At=Math.sqrt(W/2))}return new ye(et/At,ze/At)}let J=[];for(let xe=0,Ne=te.length,Pe=Ne-1,et=xe+1;xe<Ne;xe++,Pe++,et++)Pe===Ne&&(Pe=0),et===Ne&&(et=0),J[xe]=_e(te[xe],te[Pe],te[et]);let me=[],Be,Qe=J.concat();for(let xe=0,Ne=$;xe<Ne;xe++){let Pe=z[xe];Be=[];for(let et=0,ze=Pe.length,At=ze-1,Ze=et+1;et<ze;et++,At++,Ze++)At===ze&&(At=0),Ze===ze&&(Ze=0),Be[et]=_e(Pe[et],Pe[At],Pe[Ze]);me.push(Be),Qe=Qe.concat(Be)}let wt;if(m===0)wt=Ei.triangulateShape(te,z);else{let xe=[],Ne=[];for(let Pe=0;Pe<m;Pe++){let et=Pe/m,ze=d*Math.cos(et*Math.PI/2),At=p*Math.sin(et*Math.PI/2)+g;for(let Ze=0,xt=te.length;Ze<xt;Ze++){let Et=ce(te[Ze],J[Ze],At);ft(Et.x,Et.y,-ze),et===0&&xe.push(Et)}for(let Ze=0,xt=$;Ze<xt;Ze++){let Et=z[Ze];Be=me[Ze];let Vt=[];for(let W=0,Ut=Et.length;W<Ut;W++){let mt=ce(Et[W],Be[W],At);ft(mt.x,mt.y,-ze),et===0&&Vt.push(mt)}et===0&&Ne.push(Vt)}}wt=Ei.triangulateShape(xe,Ne)}let de=wt.length,qe=p+g;for(let xe=0;xe<Q;xe++){let Ne=u?ce(I[xe],Qe[xe],qe):I[xe];M?(_.copy(R.normals[0]).multiplyScalar(Ne.x),w.copy(R.binormals[0]).multiplyScalar(Ne.y),T.copy(S[0]).add(_).add(w),ft(T.x,T.y,T.z)):ft(Ne.x,Ne.y,0)}for(let xe=1;xe<=h;xe++)for(let Ne=0;Ne<Q;Ne++){let Pe=u?ce(I[Ne],Qe[Ne],qe):I[Ne];M?(_.copy(R.normals[xe]).multiplyScalar(Pe.x),w.copy(R.binormals[xe]).multiplyScalar(Pe.y),T.copy(S[xe]).add(_).add(w),ft(T.x,T.y,T.z)):ft(Pe.x,Pe.y,f/h*xe)}for(let xe=m-1;xe>=0;xe--){let Ne=xe/m,Pe=d*Math.cos(Ne*Math.PI/2),et=p*Math.sin(Ne*Math.PI/2)+g;for(let ze=0,At=te.length;ze<At;ze++){let Ze=ce(te[ze],J[ze],et);ft(Ze.x,Ze.y,f+Pe)}for(let ze=0,At=z.length;ze<At;ze++){let Ze=z[ze];Be=me[ze];for(let xt=0,Et=Ze.length;xt<Et;xt++){let Vt=ce(Ze[xt],Be[xt],et);M?ft(Vt.x,Vt.y+S[h-1].y,S[h-1].x+Pe):ft(Vt.x,Vt.y,f+Pe)}}}tt(),pt();function tt(){let xe=i.length/3;if(u){let Ne=0,Pe=Q*Ne;for(let et=0;et<de;et++){let ze=wt[et];sn(ze[2]+Pe,ze[1]+Pe,ze[0]+Pe)}Ne=h+m*2,Pe=Q*Ne;for(let et=0;et<de;et++){let ze=wt[et];sn(ze[0]+Pe,ze[1]+Pe,ze[2]+Pe)}}else{for(let Ne=0;Ne<de;Ne++){let Pe=wt[Ne];sn(Pe[2],Pe[1],Pe[0])}for(let Ne=0;Ne<de;Ne++){let Pe=wt[Ne];sn(Pe[0]+Q*h,Pe[1]+Q*h,Pe[2]+Q*h)}}n.addGroup(xe,i.length/3-xe,0)}function pt(){let xe=i.length/3,Ne=0;De(te,Ne),Ne+=te.length;for(let Pe=0,et=z.length;Pe<et;Pe++){let ze=z[Pe];De(ze,Ne),Ne+=ze.length}n.addGroup(xe,i.length/3-xe,1)}function De(xe,Ne){let Pe=xe.length;for(;--Pe>=0;){let et=Pe,ze=Pe-1;ze<0&&(ze=xe.length-1);for(let At=0,Ze=h+m*2;At<Ze;At++){let xt=Q*At,Et=Q*(At+1),Vt=Ne+et+xt,W=Ne+ze+xt,Ut=Ne+ze+Et,mt=Ne+et+Et;ut(Vt,W,Ut,mt)}}}function ft(xe,Ne,Pe){l.push(xe),l.push(Ne),l.push(Pe)}function sn(xe,Ne,Pe){It(xe),It(Ne),It(Pe);let et=i.length/3,ze=y.generateTopUV(n,i,et-3,et-2,et-1);vt(ze[0]),vt(ze[1]),vt(ze[2])}function ut(xe,Ne,Pe,et){It(xe),It(Ne),It(et),It(Ne),It(Pe),It(et);let ze=i.length/3,At=y.generateSideWallUV(n,i,ze-6,ze-3,ze-2,ze-1);vt(At[0]),vt(At[1]),vt(At[3]),vt(At[1]),vt(At[2]),vt(At[3])}function It(xe){i.push(l[xe*3+0]),i.push(l[xe*3+1]),i.push(l[xe*3+2])}function vt(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new yu[i.type]().fromJSON(i)),new s(n,e.options)}},Rv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ye(r,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-f),new ye(u,1-p),new ye(g,1-x)]:[new ye(o,1-l),new ye(h,1-f),new ye(d,1-p),new ye(m,1-x)]}};function Cv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var js=class s extends Us{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tl=class s extends _t{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Tt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new D,u=new ye,d=new D,p=new D,g=new D,m=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-m,d.z=x*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let y=0;y<=t;y++){let S=n+y*h*i,M=Math.sin(S),R=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*M,f.y=e[w].y,f.z=e[w].x*R,a.push(f.x,f.y,f.z),u.x=y/t,u.y=w/(e.length-1),o.push(u.x,u.y);let _=l[3*w+0]*M,T=l[3*w+1],F=l[3*w+0]*R;c.push(_,T,F)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,R=M,w=M+e.length,_=M+e.length+1,T=M+1;r.push(R,w,T),r.push(_,T,w)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class s extends Us{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},qi=class s extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let y=x*u-a;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-y,0),g.push(0,0,1),m.push(S/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let S=y+c*x,M=y+c*(x+1),R=y+1+c*(x+1),w=y+1+c*x;d.push(S,M,w),d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},wl=class s extends _t{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/i,d=new D,p=new ye;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let y=x+m,S=y,M=y+n+1,R=y+n+2,w=y+1;o.push(S,M,w),o.push(M,R,w)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Al=class s extends _t{constructor(e=new fs([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function c(h){let f=i.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Ei.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let y=p[m];Ei.isClockWise(y)===!0&&(p[m]=y.reverse())}let g=Ei.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let y=p[m];d=d.concat(y)}for(let m=0,x=d.length;m<x;m++){let y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,x=g.length;m<x;m++){let y=g[m],S=y[0]+f,M=y[1]+f,R=y[2]+f;n.push(S,M,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Iv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Iv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Qs=class s extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=a+S*o,R=e*Math.cos(M),w=Math.sqrt(e*e-R*R),_=0;x===0&&a===0?_=.5/t:x===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let F=T/t,I=i+F*r;f.x=-w*Math.cos(I),f.y=R,f.z=w*Math.sin(I),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(F+_,1-S),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let S=h[x][y+1],M=h[x][y],R=h[x+1][y],w=h[x+1][y+1];(x!==0||a>0)&&d.push(S,M,w),(x!==n-1||l<Math.PI)&&d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(g,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},El=class s extends Us{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Rl=class s extends _t{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new D,d=new D,p=new D;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let y=x/i*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(x/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,y=(i+1)*(g-1)+m-1,S=(i+1)*(g-1)+m,M=(i+1)*g+m;l.push(x,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Cl=class s extends _t{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new D,u=new D,d=new D,p=new D,g=new D,m=new D,x=new D;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;y(M,r,a,e,d),y(M+.01,r,a,e,p),m.subVectors(p,d),x.addVectors(p,d),g.crossVectors(m,x),x.crossVectors(g,m),g.normalize(),x.normalize();for(let R=0;R<=i;++R){let w=R/i*Math.PI*2,_=-t*Math.cos(w),T=t*Math.sin(w);f.x=d.x+(_*x.x+T*g.x),f.y=d.y+(_*x.y+T*g.y),f.z=d.z+(_*x.z+T*g.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(S/n),h.push(R/i)}}for(let S=1;S<=n;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),w=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;o.push(R,w,T),o.push(w,_,T)}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2));function y(S,M,R,w,_){let T=Math.cos(S),F=Math.sin(S),I=R/M*S,z=Math.cos(I);_.x=w*(2+z)*.5*T,_.y=w*(2+z)*F*.5,_.z=w*Math.sin(I)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Il=class s extends _t{constructor(e=new Ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ye,h=new D,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function g(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),y(),x()}function m(S){h=e.getPointAt(S/t,h);let M=a.normals[S],R=a.binormals[S];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,T=Math.sin(_),F=-Math.cos(_);l.x=F*M.x+T*R.x,l.y=F*M.y+T*R.y,l.z=F*M.z+T*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=t;S++)for(let M=1;M<=i;M++){let R=(i+1)*(S-1)+(M-1),w=(i+1)*S+(M-1),_=(i+1)*S+M,T=(i+1)*(S-1)+M;p.push(R,w,T),p.push(w,_,T)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=i;M++)c.x=S/t,c.y=M/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Pl=class extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,r=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,g=Math.min(o.count,u+d);p<g;p+=3)for(let m=0;m<3;m++){let x=o.getX(p+m),y=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,x),r.fromBufferAttribute(a,y),A0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),A0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function A0(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var E0=Object.freeze({__proto__:null,BoxGeometry:ui,CapsuleGeometry:pl,CircleGeometry:Dr,ConeGeometry:Ha,CylinderGeometry:us,DodecahedronGeometry:ml,EdgesGeometry:gl,ExtrudeGeometry:Fr,IcosahedronGeometry:js,LatheGeometry:Tl,OctahedronGeometry:$a,PlaneGeometry:qi,PolyhedronGeometry:Us,RingGeometry:wl,ShapeGeometry:Al,SphereGeometry:Qs,TetrahedronGeometry:El,TorusGeometry:Rl,TorusKnotGeometry:Cl,TubeGeometry:Il,WireframeGeometry:Pl}),Ll=class extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function $r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(R0(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(R0(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function jn(s){let e={};for(let t=0;t<s.length;t++){let n=$r(s[t]);for(let i in n)e[i]=n[i]}return e}function R0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Pv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function kp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var Gp={clone:$r,merge:jn},Lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lv,this.fragmentShader=Dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ja=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dl=class extends ja{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Nl=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ul=class extends In{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fl=class extends In{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},yn=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qa=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ol=class extends In{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ke(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends Un{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Vi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ix(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function qd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function sx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function Nv(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){f.push(c.times[d]);for(let g=0;g<h;++g)u.push(c.values[d*h+g])}}f.length!==0&&(c.times=Vi(f,c.times.constructor),c.values=Vi(u,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Uv(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(x){return x.name===o.name&&x.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,g;if(r<=o.times[0]){let x=h,y=f-h;g=o.values.slice(x,y)}else if(r>=o.times[p]){let x=p*f+h,y=x+f-h;g=o.values.slice(x,y)}else{let x=o.createInterpolant();x.evaluate(r),g=x.resultBuffer.slice()}l==="quaternion"&&new An().fromArray(g).normalize().conjugate().toArray(g);let m=c.times.length;for(let x=0;x<m;++x)if(l==="quaternion")for(let y=0;y<d;y+=4){let S=x*d+y;An.multiplyQuaternionsFlat(c.values,S,g,0,c.values,S)}else{let y=x*d+u,S=d-u*2;for(let M=0;M<S;++M)c.values[y+M]-=g[M]}}return s.blendMode=If,s}var Mu=class{static convertArray(e,t){return Vi(e,t)}static isTypedArray(e){return Xg(e)}static hasTangents(e){return wa(e)}static getKeyframeOrder(e){return ix(e)}static sortedArray(e,t,n){return qd(e,t,n)}static flattenJSON(e,t,n,i){sx(e,t,n,i)}static subclip(e,t,n,i,r=30){return Nv(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Uv(e,t,n,i)}},Os=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xs:r=e,o=2*t-n;break;case Ca:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:a=e,l=2*n-t;break;case Ca:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-u*m+2*u*g-u*p,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*g+.5*p,M=d*m-d*g;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+y*a[c+R]+S*a[l+R]+M*a[f+R];return r}},to=class extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},kl=class extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Os{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=d*u+p*2,y=f[x],S=f[x+1],M=e*u+p*2,R=h[M],w=h[M+1],_=Ov(n,t,y,R,i);r[p]=rx(_,g,S,w,m)}return r}};function rx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Fv(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Ov(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=rx(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Fv(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wa(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wa(this.settings)&&(C0(this.settings.inTangents,e),C0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wa(this.settings)&&(I0(this.settings.inTangents,e),I0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Xg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function C0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function I0(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=il;var ds=class extends ii{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ra;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};no.prototype.ValueTypeName="color";var Or=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};Or.prototype.ValueTypeName="number";var Vl=class extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ii{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ra;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}};io.prototype.ValueTypeName="vector";var er=class{constructor(e="",t=-1,n=[],i=Gc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(zv(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ii.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=ix(l);l=qd(l,1,h),c=qd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Or(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Bv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return io;case"color":return no;case"quaternion":return Br;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function zv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bv(s.type);if(s.times===void 0){let n=[],i=[];sx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wa(s.settings)&&(t.settings={inTangents:Vi(s.settings.inTangents,Float32Array),outTangents:Vi(s.settings.outTangents,Float32Array)}),t}var Hi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(P0(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!P0(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function P0(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vp=new so,Hn=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps={},Yd=class extends Error{constructor(e,t){super(e),this.response=t}},Ii=class extends Hn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ps[e]!==void 0){Ps[e].push({onLoad:t,onProgress:n,onError:i});return}Ps[e]=[],Ps[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ps[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,g=0,m=new ReadableStream({start(x){y();function y(){f.read().then(({done:S,value:M})=>{if(S)x.close();else{g+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let w=0,_=h.length;w<_;w++){let T=h[w];T.onProgress&&T.onProgress(R)}x.enqueue(M),y()}},S=>{x.error(S)})}}});return new Response(m)}else throw new Yd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Hi.add(`file:${e}`,c);let h=Ps[e];delete Ps[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ps[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ps[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Su=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Ii(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):lt(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=er.parse(e[n]);t.push(i)}return t}},bu=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Lr,l=new Ii(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let d=r.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=an),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let g=0;g<u.mipmapCount;g++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+g]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=an),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},va=new WeakMap,tr=class extends Hn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=va.get(a);f===void 0&&(f=[],va.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=La("img");function l(){h(),t&&t(this);let f=va.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}va.delete(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),Hi.remove(`image:${e}`);let u=va.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}va.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Tu=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=new $s;r.colorSpace=un;let a=new tr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},wu=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Nn,o=new Ii(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):lt(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new Nn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ti,e.wrapT=t.wrapT!==void 0?t.wrapT:ti,e.magFilter=t.magFilter!==void 0?t.magFilter:an,e.minFilter=t.minFilter!==void 0?t.minFilter:an,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Li),t.mipmapCount===1&&(e.minFilter=an),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Au=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=new _n,a=new tr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Yi=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zr=class extends Yi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nd=new ht,L0=new D,D0=new D,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;L0.setFromMatrixPosition(e.matrixWorld),t.position.copy(L0),D0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(D0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qh=new D,Yh=new An,os=new D,Gr=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qh,Yh,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qh,Yh,os.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qh,Yh,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qh,Yh,os.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Vs=new D,N0=new ye,U0=new ye,wn=class extends Gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,N0,U0),t.subVectors(U0,N0)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zd=class extends kr{constructor(){super(new wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Hl=class extends Yi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jd=class extends kr{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Wl=class extends Yi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends Gr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$d=class extends kr{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Yi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new $d}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xl=class extends Yi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ql=class extends Yi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ro=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Yl=class extends Yi{constructor(e=new ro,t=1){super(void 0,t),kn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},F0={},Zl=class s extends Hn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Ii(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):lt(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Ll,SpriteMaterial:Oa,RawShaderMaterial:Ka,ShaderMaterial:di,PointsMaterial:ka,MeshPhysicalMaterial:Dl,MeshStandardMaterial:ja,MeshPhongMaterial:Nl,MeshToonMaterial:Ul,MeshNormalMaterial:Fl,MeshLambertMaterial:yn,MeshDepthMaterial:Qa,MeshDistanceMaterial:eo,MeshBasicMaterial:$n,MeshMatcapMaterial:Ol,LineDashedMaterial:Bl,LineBasicMaterial:Un,Material:In,...F0}[e],i;return n===void 0?(kn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new In):i=new n,i}static registerMaterial(e,t){F0[e]=t}},ao=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jl=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},$l=class extends Pr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Kl=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Ii(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):lt(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],x=r(d,m.buffer),y=Ta(m.type,x),S;return m.isInstancedInterleavedBuffer?S=new $l(y,m.stride,m.meshPerAttribute):S=new Pr(y,m.stride),S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),t[p]=S,S}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],x=new Uint32Array(m).buffer;return n[p]=x,x}let a=e.isInstancedBufferGeometry?new Jl:new _t;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=Ta(o.type,o.array);a.setIndex(new Ft(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],g;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);g=new Js(m,p.itemSize,p.offset,p.normalized)}else{let m=Ta(p.type,p.array);p.isInstancedBufferAttribute?g=new Ci(m,p.itemSize,p.normalized,p.meshPerAttribute):g=new Ft(m,p.itemSize,p.normalized)}p.name!==void 0&&(g.name=p.name),p.usage!==void 0&&g.setUsage(p.usage),p.gpuType!==void 0&&(g.gpuType=p.gpuType),a.setAttribute(d,g)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],g=[];for(let m=0,x=p.length;m<x;m++){let y=p[m],S;if(y.isInterleavedBufferAttribute){let M=i(e.data,y.data);S=new Js(M,y.itemSize,y.offset,y.normalized)}else{let M=Ta(y.type,y.array);S=new Ft(M,y.itemSize,y.normalized)}y.name!==void 0&&(S.name=y.name),y.usage!==void 0&&S.setUsage(y.usage),y.gpuType!==void 0&&(S.gpuType=y.gpuType),g.push(S)}a.morphAttributes[d]=g}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let g=f[d],m=g.count===null?1/0:g.count;a.addGroup(g.start,m,g.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Cn().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Ud={},Eu=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Ii(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),lt("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),lt("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ao.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Ii(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Ud[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new fs().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new cl().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Kl;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in E0?o=E0[l.type].fromJSON(l,t):l.type in Ud?o=Ud[l.type].fromJSON(l,t):We(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Zl;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=er.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ta(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new so(t);r=new tr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let m=u[p],x=o(m);x!==null&&(x instanceof HTMLImageElement?d.push(x):d.push(new Nn(x.data,x.width,x.height)))}i[f.uuid]=new vi(d)}else{let d=o(f.url);i[f.uuid]=new vi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Ta(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new tr(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Nn(p.data,p.width,p.height)))}n[l.uuid]=new vi(h)}else{let h=await r(l.url);n[l.uuid]=new vi(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(We("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&We('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&We("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new $s,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Nn:h=new _n,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,kv)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],O0),h.wrapT=n(o.wrap[1],O0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,B0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,B0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(u){return t[u]===void 0&&We("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let m=u[p];n[m]===void 0&&We("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&We("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&We("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(e.type){case"Scene":a=new Ir,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Ke(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new rl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Cr(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new wn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Vr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Xl(e.color,e.intensity);break;case"DirectionalLight":a=new Hr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Wl(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ql(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Hl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new zr(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new ro().fromArray(e.sh);a=new Yl(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new ll(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new tn(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,g=e.instanceColor;a=new vn(h,f,d),a.instanceMatrix=new Ci(new Float32Array(p.array),16),g!==void 0&&(a.instanceColor=new Ci(new Float32Array(g.array),g.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new hl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let x=null,y=null;return m.boundingBox!==void 0&&(x=new Pn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new Cn().fromJSON(m.boundingSphere)),{...m,boundingBox:x,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,x)=>m-x),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,x)=>m-x),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Cn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Pn().fromJSON(e.boundingBox));break;case"LOD":a=new ol;break;case"Line":a=new Xi(o(e.geometry),l(e.material));break;case"LineLoop":a=new ul(o(e.geometry),l(e.material));break;case"LineSegments":a=new yi(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new fl(o(e.geometry),l(e.material));break;case"Sprite":a=new al(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Gn;break;case"Bone":a=new Ba;break;default:a=new $t}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new D().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],g=a.getObjectByProperty("uuid",p.object);g!==void 0&&a.addLevel(g,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?We("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new $t}})}},kv={UVMapping:sc,CubeReflectionMapping:Pi,CubeRefractionMapping:ms,EquirectangularReflectionMapping:Yr,EquirectangularRefractionMapping:Zr},O0={RepeatWrapping:ls,ClampToEdgeWrapping:ti,MirroredRepeatWrapping:Ea},B0={NearestFilter:on,NearestMipmapNearestFilter:ho,NearestMipmapLinearFilter:rc,LinearFilter:an,LinearMipmapNearestFilter:bf,LinearMipmapLinearFilter:Li},Fd=new WeakMap,Ru=class extends Hn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Fd.has(a)===!0?(i&&i(Fd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Fd.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zh,oo=class{static getContext(){return Zh===void 0&&(Zh=new(window.AudioContext||window.webkitAudioContext)),Zh}static setContext(e){Zh=e}},Cu=class extends Hn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Ii(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=oo.getContext(),f=e+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(f)}).catch(function(u){o(u),r.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):lt(l),r.manager.itemError(e)}}},z0=new ht,k0=new ht,mr=new ht,Iu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new wn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new wn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,mr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Mr*t.fov*.5)/t.zoom,o,l;k0.elements[12]=-i,z0.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,mr.elements[0]=2*t.near/(l-o),mr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(mr),o=-a*t.aspect-r,l=a*t.aspect-r,mr.elements[0]=2*t.near/(l-o),mr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(mr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(k0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(z0),this.cameraR.matrixWorldNeedsUpdate=!0}},ya=-90,Ma=1,Wr=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wn(ya,Ma,e,t);i.layers=this.layers,this.add(i);let r=new wn(ya,Ma,e,t);r.layers=this.layers,this.add(r);let a=new wn(ya,Ma,e,t);a.layers=this.layers,this.add(a);let o=new wn(ya,Ma,e,t);o.layers=this.layers,this.add(o);let l=new wn(ya,Ma,e,t);l.layers=this.layers,this.add(l);let c=new wn(ya,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},jl=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ql=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gv(){this._document.hidden===!1&&this.reset()}var gr=new D,Od=new An,Vv=new D,xr=new D,_r=new D,Pu=class extends $t{constructor(){super(),this.type="AudioListener",this.context=oo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ql}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(gr,Od,Vv),xr.set(0,0,-1).applyQuaternion(Od),_r.set(0,1,0).applyQuaternion(Od),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(gr.x,n),t.positionY.linearRampToValueAtTime(gr.y,n),t.positionZ.linearRampToValueAtTime(gr.z,n),t.forwardX.linearRampToValueAtTime(xr.x,n),t.forwardY.linearRampToValueAtTime(xr.y,n),t.forwardZ.linearRampToValueAtTime(xr.z,n),t.upX.linearRampToValueAtTime(_r.x,n),t.upY.linearRampToValueAtTime(_r.y,n),t.upZ.linearRampToValueAtTime(_r.z,n)}else t.setPosition(gr.x,gr.y,gr.z),t.setOrientation(xr.x,xr.y,xr.z,_r.x,_r.y,_r.z)}},ec=class extends $t{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){We("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(We("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(We("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},vr=new D,G0=new An,Hv=new D,yr=new D,Lu=class extends ec{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(vr,G0,Hv),yr.set(0,0,1).applyQuaternion(G0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(vr.x,n),t.positionY.linearRampToValueAtTime(vr.y,n),t.positionZ.linearRampToValueAtTime(vr.z,n),t.orientationX.linearRampToValueAtTime(yr.x,n),t.orientationY.linearRampToValueAtTime(yr.y,n),t.orientationZ.linearRampToValueAtTime(yr.z,n)}else t.setPosition(vr.x,vr.y,vr.z),t.setOrientation(yr.x,yr.y,yr.z)}},Du=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},tc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){An.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;An.multiplyQuaternionsFlat(e,a,e,t,e,n),An.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Hp="\\[\\]\\.:\\/",Wv=new RegExp("["+Hp+"]","g"),Wp="[^"+Hp+"]",Xv="[^"+Hp.replace("\\.","")+"]",qv=/((?:WC+[\/:])*)/.source.replace("WC",Wp),Yv=/(WCOD+)?/.source.replace("WCOD",Xv),Zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wp),Jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wp),$v=new RegExp("^"+qv+Yv+Zv+Jv+"$"),Kv=["material","materials","bones","map"],Jh=["__proto__","constructor","prototype"],Kd=class{constructor(e,t,n){let i=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(e){let t=$v.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jh.includes(n)||Jh.includes(t.objectIndex)||Jh.includes(i)||Jh.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Kd;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ni(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let g=0,m=a;g!==m;++g)r[g].push(new nn(u,n[g],i[g]))}else if(p<c){o=e[p];let g=--c,m=e[g];t[m.uuid]=p,e[p]=m,t[d]=g,e[g]=u;for(let x=0,y=a;x!==y;++x){let S=r[x],M=S[g],R=S[p];S[p]=M,R===void 0&&(R=new nn(u,n[x],i[x])),S[g]=R}}else e[p]!==o&&lt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let f=r++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=i;d!==p;++d){let g=n[d],m=g[f],x=g[h];g[h]=m,g[f]=x}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<r){let u=--r,d=e[u],p=--a,g=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[g.uuid]=u),e[u]=g,e.pop();for(let m=0,x=i;m!==x;++m){let y=n[m],S=y[u],M=y[p];y[f]=S,y[u]=M,y.pop()}}else{let u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,g=i;p!==g;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new nn(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},nc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=wp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case If:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Gc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Ap;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Tp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=Xs,i.endingEnd=Xs):(e?i.endingStart=this.zeroSlopeAtStart?Xs:Ws:i.endingStart=Ca,t?i.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:i.endingEnd=Ca),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},jv=new Float32Array(1),Uu=class extends hi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=i[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let g=t&&t._propertyBindings[f].binding.parsedPath;p=new tc(nn.create(n,d,g),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new to(new Float32Array(2),new Float32Array(2),1,jv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?er.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new nc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?er.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Fu=class extends Na{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Ar(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Ou=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Qv=0,Bu=class extends hi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Qv++}),this.name="",this.usage=Vc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},zu=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},V0=new ht,ku=class{constructor(e,t,n=0,i=1/0){this.ray=new Ns(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return V0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(V0),this}intersectObject(e,t=!0,n=[]){return jd(e,this,n,t),n.sort(H0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)jd(e[i],this,n,t);return n.sort(H0),n}};function H0(s,e){return s.distance-e.distance}function jd(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)jd(r[a],e,t,!0)}}var Gu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Vu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Wu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},W0=new ye,ic=class{constructor(e=new ye(1/0,1/0),t=new ye(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=W0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,W0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},X0=new D,$h=new D,Sa=new D,ba=new D,Bd=new D,e1=new D,t1=new D,Xu=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){X0.subVectors(e,this.start),$h.subVectors(this.end,this.start);let n=$h.dot($h);if(n===0)return 0;let r=$h.dot(X0)/n;return t&&(r=Tt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=e1,n=t1){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Sa.subVectors(c,o),ba.subVectors(h,l),Bd.subVectors(o,l);let f=Sa.dot(Sa),u=ba.dot(ba),d=ba.dot(Bd);if(f<=i&&u<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=i)r=0,a=d/u,a=Tt(a,0,1);else{let p=Sa.dot(Bd);if(u<=i)a=0,r=Tt(-p/f,0,1);else{let g=Sa.dot(ba),m=f*u-g*g;m!==0?r=Tt((g*d-p*u)/m,0,1):r=0,a=(g*r+d)/u,a<0?(a=0,r=Tt(-p/f,0,1)):a>1&&(a=1,r=Tt((g-p)/f,0,1))}}return t.copy(o).addScaledVector(Sa,r),n.copy(l).addScaledVector(ba,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},q0=new D,qu=class extends $t{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new _t,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Xe(i,3));let r=new Un({fog:!1,toneMapped:!1});this.cone=new yi(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),q0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(q0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Hs=new D,Kh=new ht,zd=new ht,Yu=class extends yi{constructor(e){let t=ax(e),n=new _t,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Xe(i,3)),n.setAttribute("color",new Xe(r,3));let a=new Un({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Ke(255),l=new Ke(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");zd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Kh.multiplyMatrices(zd,o.matrixWorld),Hs.setFromMatrixPosition(Kh),i.setXYZ(a,Hs.x,Hs.y,Hs.z),Kh.multiplyMatrices(zd,o.parent.matrixWorld),Hs.setFromMatrixPosition(Kh),i.setXYZ(a+1,Hs.x,Hs.y,Hs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ax(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...ax(s.children[t]));return e}var Zu=class extends tn{constructor(e,t,n){let i=new Qs(t,4,2),r=new $n({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},n1=new D,Y0=new Ke,Z0=new Ke,Ju=class extends $t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new $a(t);i.rotateY(Math.PI*.5),this.material=new $n({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Ft(a,3)),this.add(new tn(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Y0.copy(this.light.color),Z0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Y0:Z0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(n1.setFromMatrixPosition(this.light.matrixWorld).negate())}},$u=class extends yi{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ke(n),i=new Ke(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let g=u===r?n:i;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}let h=new _t;h.setAttribute("position",new Xe(l,3)),h.setAttribute("color",new Xe(c,3));let f=new Un({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ku=class extends yi{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new Ke(r),a=new Ke(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let g=f&1?r:a;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let f=0;f<n;f++){let u=f&1?r:a,d=e-e/n*f;for(let p=0;p<i;p++){let g=p/i*(Math.PI*2),m=Math.sin(g)*d,x=Math.cos(g)*d;o.push(m,0,x),l.push(u.r,u.g,u.b),g=(p+1)/i*(Math.PI*2),m=Math.sin(g)*d,x=Math.cos(g)*d,o.push(m,0,x),l.push(u.r,u.g,u.b)}}let c=new _t;c.setAttribute("position",new Xe(o,3)),c.setAttribute("color",new Xe(l,3));let h=new Un({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},J0=new D,jh=new D,$0=new D,ju=class extends $t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new _t;i.setAttribute("position",new Xe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Un({fog:!1,toneMapped:!1});this.lightPlane=new Xi(i,r),this.add(this.lightPlane),i=new _t,i.setAttribute("position",new Xe([0,0,0,0,0,1],3)),this.targetLine=new Xi(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),J0.setFromMatrixPosition(this.light.matrixWorld),jh.setFromMatrixPosition(this.light.target.matrixWorld),$0.subVectors(jh,J0),this.lightPlane.lookAt(jh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(jh),this.targetLine.scale.z=$0.length()}},Qh=new D,xn=new Gr,Qu=class extends yi{constructor(e){let t=new _t,n=new Un({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,g){l(p),l(g)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Xe(i,3)),t.setAttribute("color",new Xe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Ke(16755200),h=new Ke(16711680),f=new Ke(43775),u=new Ke(16777215),d=new Ke(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(xn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===ci)r=-1,a=1;else if(this.camera.coordinateSystem===qs)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Tn("c",t,e,xn,0,0,r),Tn("t",t,e,xn,0,0,a),Tn("n1",t,e,xn,-n,-i,r),Tn("n2",t,e,xn,n,-i,r),Tn("n3",t,e,xn,-n,i,r),Tn("n4",t,e,xn,n,i,r),Tn("f1",t,e,xn,-n,-i,a),Tn("f2",t,e,xn,n,-i,a),Tn("f3",t,e,xn,-n,i,a),Tn("f4",t,e,xn,n,i,a),Tn("u1",t,e,xn,n*.7,i*1.1,r),Tn("u2",t,e,xn,-n*.7,i*1.1,r),Tn("u3",t,e,xn,0,i*2,r),Tn("cf1",t,e,xn,-n,0,a),Tn("cf2",t,e,xn,n,0,a),Tn("cf3",t,e,xn,0,-i,a),Tn("cf4",t,e,xn,0,i,a),Tn("cn1",t,e,xn,-n,0,r),Tn("cn2",t,e,xn,n,0,r),Tn("cn3",t,e,xn,0,-i,r),Tn("cn4",t,e,xn,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Tn(s,e,t,n,i,r,a){Qh.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Qh.x,Qh.y,Qh.z)}}var eu=new Pn,ef=class extends yi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new _t;r.setIndex(new Ft(n,1)),r.setAttribute("position",new Ft(i,3)),super(r,new Un({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&eu.setFromObject(this.object),eu.isEmpty())return;let e=eu.min,t=eu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},tf=class extends yi{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new _t;r.setIndex(new Ft(n,1)),r.setAttribute("position",new Xe(i,3)),super(r,new Un({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},nf=class extends Xi{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new _t;a.setAttribute("position",new Xe(r,3)),a.computeBoundingSphere(),super(a,new Un({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new _t;l.setAttribute("position",new Xe(o,3)),l.computeBoundingSphere(),this.add(new tn(l,new $n({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},K0=new D,tu,kd,sf=class extends $t{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",tu===void 0&&(tu=new _t,tu.setAttribute("position",new Xe([0,0,0,0,1,0],3)),kd=new Ha(.5,1,5,1),kd.translate(0,-.5,0)),this.position.copy(t),this.line=new Xi(tu,new Un({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tn(kd,new $n({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{K0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(K0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},rf=class extends yi{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new _t;i.setAttribute("position",new Xe(t,3)),i.setAttribute("color",new Xe(n,3));let r=new Un({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Ke,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},af=class{constructor(){this.type="ShapePath",this.color=new Ke,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Ks,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],g=c[d];p.y>l.y!=g.y>l.y&&l.x<(g.x-p.x)*(l.y-p.y)/(g.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ye);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let g=l[p],m=l[(p+1)%d];if(g.y>f!=m.y>f){let x=g.x+(f-g.y)*(m.x-g.x)/(m.y-g.y);u.push(x)}}return u.length>1&&(u.sort((p,g)=>p-g),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(We('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ei.area(c);if(h===0)continue;let f=new ic;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new fs;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Ks;h.curves=l.subPath.curves,c.holes.push(h)}return a}},of=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ls=i1();function i1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function s1(s){Math.abs(s)>65504&&We("DataUtils.toHalfFloat(): Value out of range."),s=Tt(s,-65504,65504),Ls.floatView[0]=s;let e=Ls.uint32View[0],t=e>>23&511;return Ls.baseTable[t]+((e&8388607)>>Ls.shiftTable[t])}function r1(s){let e=s>>10;return Ls.uint32View[0]=Ls.mantissaTable[Ls.offsetTable[e]+(s&1023)]+Ls.exponentTable[e],Ls.floatView[0]}var lf=class{static toHalfFloat(e){return s1(e)}static fromHalfFloat(e){return r1(e)}};function a1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function o1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function l1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Ff(s,e,t,n){let i=c1(n);switch(t){case Rf:return s*e;case rr:return s*e/i.components*i.byteLength;case uo:return s*e/i.components*i.byteLength;case Bs:return s*e*2/i.components*i.byteLength;case cc:return s*e*2/i.components*i.byteLength;case Cf:return s*e*3/i.components*i.byteLength;case ni:return s*e*4/i.components*i.byteLength;case hc:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:case pc:return Math.max(s,16)*Math.max(e,8)/4;case uc:case dc:return Math.max(s,8)*Math.max(e,8)/2;case mc:case gc:case _c:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xc:case xo:case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _o:case kc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c1(s){switch(s){case si:case Tf:return{byteLength:1,components:1};case Jr:case wf:case Di:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Si:case ac:case Vn:return{byteLength:4,components:1};case Af:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var cf=class{static contain(e,t){return a1(e,t)}static cover(e,t){return o1(e,t)}static fill(e){return l1(e)}static getByteLength(e,t,n,i){return Ff(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rx(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function h1(s){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let g=u[d],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,_1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,U1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ny=`#ifdef USE_ANISOTROPY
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
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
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
#endif`,ly=`uniform sampler2D dfgLUT;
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
}`,cy=`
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,My=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,eM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#ifdef USE_TRANSMISSION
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uM=`uniform sampler2D t2D;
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
}`,fM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dM=`uniform float backgroundBlurriness;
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`#include <common>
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
}`,xM=`#if DEPTH_PACKING == 3200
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
}`,_M=`#define DISTANCE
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
}`,vM=`#define DISTANCE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`uniform float scale;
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
}`,bM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,wM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,EM=`#define LAMBERT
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
}`,RM=`#define MATCAP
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
}`,CM=`#define MATCAP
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
}`,IM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,LM=`#define PHONG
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
}`,DM=`#define PHONG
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
}`,NM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,OM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,zM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,GM=`uniform vec3 color;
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
}`,VM=`uniform float rotation;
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
}`,HM=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:u1,alphahash_pars_fragment:f1,alphamap_fragment:d1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:g1,aomap_fragment:x1,aomap_pars_fragment:_1,batching_pars_vertex:v1,batching_vertex:y1,begin_vertex:M1,beginnormal_vertex:S1,bsdfs:b1,iridescence_fragment:T1,bumpmap_pars_fragment:w1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:E1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:C1,color_fragment:I1,color_pars_fragment:P1,color_pars_vertex:L1,color_vertex:D1,common:N1,defaultnormal_vertex:U1,displacementmap_pars_vertex:F1,displacementmap_vertex:O1,emissivemap_fragment:B1,emissivemap_pars_fragment:z1,colorspace_fragment:k1,colorspace_pars_fragment:G1,envmap_fragment:V1,envmap_common_pars_fragment:H1,envmap_pars_fragment:W1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:ny,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:Z1,fog_fragment:J1,fog_pars_fragment:$1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:j1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:ey,lights_pars_begin:ty,lights_toon_fragment:iy,lights_toon_pars_fragment:sy,lights_phong_fragment:ry,lights_phong_pars_fragment:ay,lights_physical_fragment:oy,lights_physical_pars_fragment:ly,lights_fragment_begin:cy,lights_fragment_maps:hy,lights_fragment_end:uy,lightprobes_pars_fragment:fy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:_y,map_particle_fragment:vy,map_particle_pars_fragment:yy,metalnessmap_fragment:My,metalnessmap_pars_fragment:Sy,morphinstance_vertex:by,morphcolor_vertex:Ty,morphnormal_vertex:wy,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Ry,normal_fragment_maps:Cy,normal_pars_fragment:Iy,normal_pars_vertex:Py,normal_vertex:Ly,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:Oy,opaque_fragment:By,packing:zy,premultiplied_alpha_fragment:ky,project_vertex:Gy,dithering_fragment:Vy,dithering_pars_fragment:Hy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Zy,shadowmask_pars_fragment:Jy,skinbase_vertex:$y,skinning_pars_vertex:Ky,skinning_vertex:jy,skinnormal_vertex:Qy,specularmap_fragment:eM,specularmap_pars_fragment:tM,tonemapping_fragment:nM,tonemapping_pars_fragment:iM,transmission_fragment:sM,transmission_pars_fragment:rM,uv_pars_fragment:aM,uv_pars_vertex:oM,uv_vertex:lM,worldpos_vertex:cM,background_vert:hM,background_frag:uM,backgroundCube_vert:fM,backgroundCube_frag:dM,cube_vert:pM,cube_frag:mM,depth_vert:gM,depth_frag:xM,distance_vert:_M,distance_frag:vM,equirect_vert:yM,equirect_frag:MM,linedashed_vert:SM,linedashed_frag:bM,meshbasic_vert:TM,meshbasic_frag:wM,meshlambert_vert:AM,meshlambert_frag:EM,meshmatcap_vert:RM,meshmatcap_frag:CM,meshnormal_vert:IM,meshnormal_frag:PM,meshphong_vert:LM,meshphong_frag:DM,meshphysical_vert:NM,meshphysical_frag:UM,meshtoon_vert:FM,meshtoon_frag:OM,points_vert:BM,points_frag:zM,shadow_vert:kM,shadow_frag:GM,sprite_vert:VM,sprite_frag:HM},Mo=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $s(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:nr});r.uniforms.tEquirect.value=t;let a=new tn(i,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=an),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},zf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new tn(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Pi||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=lx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ox(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ox(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kf(s,e,t){return new Mo(s,{minFilter:Li,generateMipmaps:e,type:Di,colorSpace:Ia,depthBuffer:t})}function So(s,e,t){return new di({name:s,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:Fn,blending:nr,depthTest:!1,depthWrite:!1})}function ox(s){return So(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lx(s){return So(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var WM=256,cx=256,XM=512,Yp=class{constructor(e){this._cubeMapGenerator=new zf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Hc(6/r),16),WM),o=Math.min(2*a,cx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kf(a,!1,!1),n.texture.minFilter=an);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Pi||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hc(i),cx),XM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qM(){return So("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ki={basic:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:jn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:jn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:jn([je.points,je.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:jn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:jn([je.common,je.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:jn([je.sprite,je.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:jn([je.common,je.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:jn([je.lights,je.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ki.physical={uniforms:jn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Of={r:0,b:0,g:0},YM=new ht,Cx=new Rt;Cx.set(-1,0,0,0,1,0,0,0,1);function ZM(s,e,t,n,i,r){let a=new Ke(0),o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function g(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Pi||_===ms||_===Yr||_===Zr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=e.get(w)}return w}function m(R){let w=R.background,_=d.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==T){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Yp(s)),_.renderTarget=p.fromTexture(w,T,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function x(R){let w=!1,_=g(R);_===null?S(a,o):_&&_.isColor&&(S(_,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(R,w){let _=g(w);_&&_.isCubeTexture?(c===void 0&&(c=new tn(new ui(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:$r(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cx),c.material.toneMapped=Gt.getTransfer(_.colorSpace)!==en,(h!==_||f!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tn(new qi(2,2),new di({name:"BackgroundMaterial",uniforms:$r(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,w){R.getRGB(Of,kp(s)),t.buffers.color.setClear(Of.r,Of.g,Of.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:x,addToRenderList:y,dispose:M}}function JM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(z,Z,X,$,te){let ce=!1,Q=f(z,$,X,Z);r!==Q&&(r=Q,c(r.object)),ce=d(z,$,X,te),ce&&p(z,$,X,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,M(z,Z,X,$),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function h(z){return s.deleteVertexArray(z)}function f(z,Z,X,$){let te=$.wireframe===!0,ce=n[Z.id];ce===void 0&&(ce={},n[Z.id]=ce);let Q=z.isInstancedMesh===!0?z.id:0,_e=ce[Q];_e===void 0&&(_e={},ce[Q]=_e);let J=_e[X.id];J===void 0&&(J={},_e[X.id]=J);let me=J[te];return me===void 0&&(me=u(l()),J[te]=me),me}function u(z){let Z=[],X=[],$=[];for(let te=0;te<t;te++)Z[te]=0,X[te]=0,$[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:X,attributeDivisors:$,object:z,attributes:{},index:null}}function d(z,Z,X,$){let te=r.attributes,ce=Z.attributes,Q=0,_e=X.getAttributes();for(let J in _e)if(_e[J].location>=0){let Be=te[J],Qe=ce[J];if(Qe===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Qe=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Qe=z.instanceColor)),Be===void 0||Be.attribute!==Qe||Qe&&Be.data!==Qe.data)return!0;Q++}return r.attributesNum!==Q||r.index!==$}function p(z,Z,X,$){let te={},ce=Z.attributes,Q=0,_e=X.getAttributes();for(let J in _e)if(_e[J].location>=0){let Be=ce[J];Be===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Be=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Be=z.instanceColor));let Qe={};Qe.attribute=Be,Be&&Be.data&&(Qe.data=Be.data),te[J]=Qe,Q++}r.attributes=te,r.attributesNum=Q,r.index=$}function g(){let z=r.newAttributes;for(let Z=0,X=z.length;Z<X;Z++)z[Z]=0}function m(z){x(z,0)}function x(z,Z){let X=r.newAttributes,$=r.enabledAttributes,te=r.attributeDivisors;X[z]=1,$[z]===0&&(s.enableVertexAttribArray(z),$[z]=1),te[z]!==Z&&(s.vertexAttribDivisor(z,Z),te[z]=Z)}function y(){let z=r.newAttributes,Z=r.enabledAttributes;for(let X=0,$=Z.length;X<$;X++)Z[X]!==z[X]&&(s.disableVertexAttribArray(X),Z[X]=0)}function S(z,Z,X,$,te,ce,Q){Q===!0?s.vertexAttribIPointer(z,Z,X,te,ce):s.vertexAttribPointer(z,Z,X,$,te,ce)}function M(z,Z,X,$){g();let te=$.attributes,ce=X.getAttributes(),Q=Z.defaultAttributeValues;for(let _e in ce){let J=ce[_e];if(J.location>=0){let me=te[_e];if(me===void 0&&(_e==="instanceMatrix"&&z.instanceMatrix&&(me=z.instanceMatrix),_e==="instanceColor"&&z.instanceColor&&(me=z.instanceColor)),me!==void 0){let Be=me.normalized,Qe=me.itemSize,wt=e.get(me);if(wt===void 0)continue;let de=wt.buffer,qe=wt.type,tt=wt.bytesPerElement,pt=qe===s.INT||qe===s.UNSIGNED_INT||me.gpuType===ac;if(me.isInterleavedBufferAttribute){let De=me.data,ft=De.isInterleavedBuffer===!0?De.stride:De.itemSize,sn=me.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let ut=0;ut<J.locationSize;ut++)x(J.location+ut,De.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ut=0;ut<J.locationSize;ut++)m(J.location+ut);s.bindBuffer(s.ARRAY_BUFFER,de);for(let ut=0;ut<J.locationSize;ut++)S(J.location+ut,Qe/J.locationSize,qe,Be,ft*tt,(sn+Qe/J.locationSize*ut)*tt,pt)}else{if(me.isInstancedBufferAttribute){for(let De=0;De<J.locationSize;De++)x(J.location+De,me.meshPerAttribute);z.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<J.locationSize;De++)m(J.location+De);s.bindBuffer(s.ARRAY_BUFFER,de);for(let De=0;De<J.locationSize;De++)S(J.location+De,Qe/J.locationSize,qe,Be,Qe*tt,Qe/J.locationSize*De*tt,pt)}}else if(Q!==void 0){let Be=Q[_e];if(Be!==void 0)switch(Be.length){case 2:s.vertexAttrib2fv(J.location,Be);break;case 3:s.vertexAttrib3fv(J.location,Be);break;case 4:s.vertexAttrib4fv(J.location,Be);break;default:s.vertexAttrib1fv(J.location,Be)}}}}y()}function R(){F();for(let z in n){let Z=n[z];for(let X in Z){let $=Z[X];for(let te in $){let ce=$[te];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete $[te]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let Z=n[z.id];for(let X in Z){let $=Z[X];for(let te in $){let ce=$[te];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete $[te]}}delete n[z.id]}function _(z){for(let Z in n){let X=n[Z];for(let $ in X){let te=X[$];if(te[z.id]===void 0)continue;let ce=te[z.id];for(let Q in ce)h(ce[Q].object),delete ce[Q];delete te[z.id]}}}function T(z){for(let Z in n){let X=n[Z],$=z.isInstancedMesh===!0?z.id:0,te=X[$];if(te!==void 0){for(let ce in te){let Q=te[ce];for(let _e in Q)h(Q[_e].object),delete Q[_e];delete te[ce]}delete X[$],Object.keys(X).length===0&&delete n[Z]}}}function F(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function $M(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function KM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==ni&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Vn&&!T&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:w}}function jM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Ai,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,x=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,M=x.clippingState||null;l.value=M,M=h(p,u,S,d);for(let R=0;R!==S;++R)M[R]=t[R];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==g;++S,M+=4)a.copy(f[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var hx=256,QM=3,eS=20,Ix=256,Px=16,tS=3,nS=new D,iS=new Ke,qc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=nS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(iS));let m=new Wr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hx,Hc(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===ms?this._setSize(e.image.length===0?hx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kf(e,!1,!1),n=Math.log2(e)-QM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sS(),this._integrationMaterial=rS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Px);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-tS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ix*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function sS(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ix}u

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
	`)}function rS(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Px}},`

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
	`)}function aS(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eS}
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
	`)}function oS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Yr||d===Zr)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Mo(p.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Yr||d===Zr,g=d===Pi||d===ms;if(p||g){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new qc(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new qc(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Yr?u.mapping=Pi:d===Zr&&(u.mapping=ms),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function lS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function cS(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,S=m.count>=65535?Fa:Ua,M=new S(Math.ceil(y/3)*6,1),R=M.array;if(g!==null){let _=g.array;x=g.version;for(let T=0,F=0;T<y;T+=3){let I=_[T+0],z=_[T+1],Z=_[T+2];R[F++]=I,R[F++]=z,R[F++]=z,R[F++]=Z,R[F++]=Z,R[F++]=I}}else{x=m.version;for(let _=0,T=0;_<y;_+=3){let F=_+0,I=_+1,z=_+2;R[T++]=F,R[T++]=I,R[T++]=I,R[T++]=z,R[T++]=z,R[T++]=F}}M.version=x;let w=r.get(p);w&&e.remove(w),r.set(p,M)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function hS(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let g=0;for(let m=0;m<d;m++)g+=u[m];t.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fS(s,e,t){let n=new WeakMap,i=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*R*4*f),_=new wr(w,M,R,f);_.type=Vn,_.needsUpdate=!0;let T=S*4;for(let I=0;I<f;I++){let z=m[I],Z=x[I],X=y[I],$=M*R*4*I;for(let te=0;te<z.count;te++){let ce=te*T;d===!0&&(i.fromBufferAttribute(z,te),w[$+ce+0]=i.x,w[$+ce+1]=i.y,w[$+ce+2]=i.z,w[$+ce+3]=0),p===!0&&(i.fromBufferAttribute(Z,te),w[$+ce+4]=i.x,w[$+ce+5]=i.y,w[$+ce+6]=i.z,w[$+ce+7]=0),g===!0&&(i.fromBufferAttribute(X,te),w[$+ce+8]=i.x,w[$+ce+9]=i.y,w[$+ce+10]=i.z,w[$+ce+11]=X.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new ye(M,R)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dS(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var pS={[gf]:"LINEAR_TONE_MAPPING",[xf]:"REINHARD_TONE_MAPPING",[_f]:"CINEON_TONE_MAPPING",[vf]:"ACES_FILMIC_TONE_MAPPING",[Mf]:"AGX_TONE_MAPPING",[Sf]:"NEUTRAL_TONE_MAPPING",[yf]:"CUSTOM_TONE_MAPPING"};function mS(s,e,t,n,i,r){let a=new Jn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tn(h,f),d=new Vr(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,S=[],M=!1,R=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let T=0;T<S.length;T++){let F=S[T];F.setSize&&F.setSize(w,_)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,T=a.height;S.length>0&&o===null&&(o=new Jn(_,T,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(_,T,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let F=i===!0&&S.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new hs(_,T),r===!0&&(c.format=$i,c.type=sr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<S.length;I++){let z=S[I];z.setSize&&z.setSize(_,T),F&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Ji&&S.length===0)return!1;if(y=_,_!==null){let T=_.width,F=_.height;(a.width!==T||a.height!==F)&&this.setSize(T,F)}return M===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=x,m=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let F=a,I=o;for(let z=0;z<S.length;z++){let Z=S[z];Z.enabled!==!1&&(Z.render(w,I,F,T),Z.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(p!==w.outputColorSpace||g!==w.toneMapping){p=w.outputColorSpace,g=w.toneMapping,f.defines={},Gt.getTransfer(p)===en&&(f.defines.SRGB_TRANSFER="");let z=pS[g];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(y),w.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Lx=new _n,Dx=new hs(1,1),Nx=new Ga(1),Ux=new wr,Fx=new Ar,Ox=new $s,ux=[],fx=[],dx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function bo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ux[i];if(r===void 0&&(r=new Float32Array(i),ux[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Gf(s,e){let t=fx[e];t===void 0&&(t=new Int32Array(e),fx[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function gS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2fv(this.addr,e),Dn(t,e)}}function _S(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;s.uniform3fv(this.addr,e),Dn(t,e)}}function vS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4fv(this.addr,e),Dn(t,e)}}function yS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;mx.set(n),s.uniformMatrix2fv(this.addr,!1,mx),Dn(t,n)}}function MS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;px.set(n),s.uniformMatrix3fv(this.addr,!1,px),Dn(t,n)}}function SS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;dx.set(n),s.uniformMatrix4fv(this.addr,!1,dx),Dn(t,n)}}function bS(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function TS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2iv(this.addr,e),Dn(t,e)}}function wS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3iv(this.addr,e),Dn(t,e)}}function AS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4iv(this.addr,e),Dn(t,e)}}function ES(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function RS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;s.uniform2uiv(this.addr,e),Dn(t,e)}}function CS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;s.uniform3uiv(this.addr,e),Dn(t,e)}}function IS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;s.uniform4uiv(this.addr,e),Dn(t,e)}}function Vf(s){return s.version===0&&(s.compareFunction=Df,s.needsUpdate=!0),s}function PS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vf(Dx):r=Lx,t.setTexture2D(e||r,i)}function LS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fx,i)}function DS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vf(Nx):r=Ox,t.setTextureCube(e||r,i)}function NS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ux,i)}function US(s){switch(s){case 5126:return gS;case 35664:return xS;case 35665:return _S;case 35666:return vS;case 35674:return yS;case 35675:return MS;case 35676:return SS;case 5124:case 35670:return bS;case 35667:case 35671:return TS;case 35668:case 35672:return wS;case 35669:case 35673:return AS;case 5125:return ES;case 36294:return RS;case 36295:return CS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return DS;case 36289:case 36303:case 36311:case 36292:return NS}}function FS(s,e){s.uniform1fv(this.addr,e)}function OS(s,e){let t=bo(e,this.size,2);s.uniform2fv(this.addr,t)}function BS(s,e){let t=bo(e,this.size,3);s.uniform3fv(this.addr,t)}function zS(s,e){let t=bo(e,this.size,4);s.uniform4fv(this.addr,t)}function kS(s,e){let t=bo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function GS(s,e){let t=bo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function VS(s,e){let t=bo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function HS(s,e){s.uniform1iv(this.addr,e)}function WS(s,e){s.uniform2iv(this.addr,e)}function XS(s,e){s.uniform3iv(this.addr,e)}function qS(s,e){s.uniform4iv(this.addr,e)}function YS(s,e){s.uniform1uiv(this.addr,e)}function ZS(s,e){s.uniform2uiv(this.addr,e)}function JS(s,e){s.uniform3uiv(this.addr,e)}function $S(s,e){s.uniform4uiv(this.addr,e)}function KS(s,e,t){let n=this.cache,i=e.length,r=Gf(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vf(Dx):a=Lx;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function jS(s,e,t){let n=this.cache,i=e.length,r=Gf(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Fx,r[a])}function QS(s,e,t){let n=this.cache,i=e.length,r=Gf(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vf(Nx):a=Ox;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function eb(s,e,t){let n=this.cache,i=e.length,r=Gf(t,i);Ln(n,r)||(s.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ux,r[a])}function tb(s){switch(s){case 5126:return FS;case 35664:return OS;case 35665:return BS;case 35666:return zS;case 35674:return kS;case 35675:return GS;case 35676:return VS;case 5124:case 35670:return HS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return YS;case 36294:return ZS;case 36295:return JS;case 36296:return $S;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return jS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return eb}}var Zp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=US(t.type)}},Jp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tb(t.type)}},$p=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Xp=/(\w+)(\])?(\[|\.)?/g;function gx(s,e){s.seq.push(e),s.map[e.id]=e}function nb(s,e,t){let n=s.name,i=n.length;for(Xp.lastIndex=0;;){let r=Xp.exec(n),a=Xp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){gx(t,c===void 0?new Zp(o,s,e):new Jp(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new $p(o),gx(t,f)),t=f}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nb(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var ib=37297,sb=0;function rb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _x=new Rt;function ab(s){Gt._getMatrix(_x,Gt.workingColorSpace,s);let e=`mat3( ${_x.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(s)){case Pa:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vx(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rb(s.getShaderSource(e),o)}else return r}function ob(s,e){let t=ab(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lb={[gf]:"Linear",[xf]:"Reinhard",[_f]:"Cineon",[vf]:"ACESFilmic",[Mf]:"AgX",[Sf]:"Neutral",[yf]:"Custom"};function cb(s,e){let t=lb[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bf=new D;function hb(){Gt.getLuminanceCoefficients(Bf);let s=Bf.x.toFixed(4),e=Bf.y.toFixed(4),t=Bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function fb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function db(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xc(s){return s!==""}function yx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kp(s){return s.replace(pb,mb)}function mb(s,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kp(t)}var gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sx(s){return s.replace(gb,xb)}function xb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bx(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var _b={[lo]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function vb(s){return _b[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yb={[ms]:"ENVMAP_MODE_REFRACTION"};function Mb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[co]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function bb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[s.combine]||"ENVMAP_BLENDING_NONE"}function Tb(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=vb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mb(t),f=bb(t),u=ub(t),d=fb(r),p=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xc).join(`
`),m.length>0&&(m+=`
`)):(g=[bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),m=[bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Nt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xc).join(`
`)),a=Kp(a),a=yx(a,t),a=Mx(a,t),o=Kp(o),o=yx(o,t),o=Mx(o,t),a=Sx(a),o=Sx(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+a,S=x+m+o,M=xx(i,i.VERTEX_SHADER,y),R=xx(i,i.FRAGMENT_SHADER,S);i.attachShader(p,M),i.attachShader(p,R),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(p)||"",Z=i.getShaderInfoLog(M)||"",X=i.getShaderInfoLog(R)||"",$=z.trim(),te=Z.trim(),ce=X.trim(),Q=!0,_e=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,R);else{let J=vx(i,M,"vertex"),me=vx(i,R,"fragment");lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+J+`
`+me)}else $!==""?We("WebGLProgram: Program Info Log:",$):(te===""||ce==="")&&(_e=!1);_e&&(I.diagnostics={runnable:Q,programLog:$,vertexShader:{log:te,prefix:g},fragmentShader:{log:ce,prefix:m}})}i.deleteShader(M),i.deleteShader(R),_=new yo(i,p),T=db(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(p,ib)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var wb=0,jp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qp(e),t.set(e,n)),n}},Qp=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Ab(s){return s===Bs||s===xo||s===_o}function Eb(s,e,t,n,i,r){let a=new Er,o=new jp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,F,I,z,Z){let X=I.fog,$=z.geometry,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,ce=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||te,ce),_e=u[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Be=me!==void 0?me.length:0,Qe=0;$.morphAttributes.position!==void 0&&(Qe=1),$.morphAttributes.normal!==void 0&&(Qe=2),$.morphAttributes.color!==void 0&&(Qe=3);let wt,de,qe,tt;if(_e){let He=Ki[_e];wt=He.vertexShader,de=He.fragmentShader}else{wt=_.vertexShader,de=_.fragmentShader;let He=o.getVertexShaderStage(_),Dt=o.getFragmentShaderStage(_);o.update(_,He,Dt),qe=He.id,tt=Dt.id}let pt=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),ft=z.isInstancedMesh===!0,sn=z.isBatchedMesh===!0,ut=!!_.map,It=!!_.matcap,vt=!!Q,xe=vt&&Q.isPMREMTexture===!0,Ne=!!_.aoMap,Pe=!!_.lightMap,et=!!_.bumpMap&&_.wireframe===!1,ze=!!_.normalMap,At=!!_.displacementMap,Ze=!!_.emissiveMap,xt=!!_.metalnessMap,Et=!!_.roughnessMap,Vt=_.anisotropy>0,W=_.clearcoat>0,Ut=_.diffuseRoughness>0,mt=_.dispersion>0,Kt=_.retroreflectivity>0,Ce=_.iridescence>0,qt=_.sheen>0,gt=_.transmission>0,Mt=Vt&&!!_.anisotropyMap,P=W&&!!_.clearcoatMap,A=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,Me=Ut&&!!_.diffuseRoughnessMap,pe=Ce&&!!_.iridescenceMap,ae=Ce&&!!_.iridescenceThicknessMap,Ie=qt&&!!_.sheenColorMap,ue=qt&&!!_.sheenRoughnessMap,fe=!!_.specularMap,we=!!_.specularColorMap,nt=!!_.specularIntensityMap,B=gt&&!!_.transmissionMap,he=gt&&!!_.thicknessMap,Se=!!_.gradientMap,Ee=!!_.alphaMap,Ve=_.alphaTest>0,Ye=!!_.alphaHash,yt=!!_.extensions,ve=Ji;_.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ve=s.toneMapping);let Ct=xe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,rt={shaderID:_e,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:de,defines:_.defines,customVertexShaderID:qe,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:sn,batchingColor:sn&&z._colorsTexture!==null,instancing:ft,instancingColor:ft&&z.instanceColor!==null,instancingMorph:ft&&z.morphTexture!==null,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ut,matcap:It,envMap:vt,envMapMode:vt&&Q.mapping,envMapPMREM:xe,envMapMaxLod:xe?Ct.length-1:null,envMapSize:xe?Ct[0].width:null,aoMap:Ne,lightMap:Pe,bumpMap:et,normalMap:ze,displacementMap:At,emissiveMap:Ze,normalMapObjectSpace:ze&&_.normalMapType===Rp,normalMapTangentSpace:ze&&_.normalMapType===gs,packedNormalMap:ze&&_.normalMapType===gs&&Ab(_.normalMap.format),metalnessMap:xt,roughnessMap:Et,anisotropy:Vt,anisotropyMap:Mt,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Ut,diffuseRoughnessMap:Me,dispersion:mt,retroreflection:Kt,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:ae,sheen:qt,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:we,specularIntensityMap:nt,transmission:gt,transmissionMap:B,thicknessMap:he,gradientMap:Se,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ve,alphaHash:Ye,combine:_.combine,mapUv:ut&&d(_.map.channel),aoMapUv:Ne&&d(_.aoMap.channel),lightMapUv:Pe&&d(_.lightMap.channel),bumpMapUv:et&&d(_.bumpMap.channel),normalMapUv:ze&&d(_.normalMap.channel),displacementMapUv:At&&d(_.displacementMap.channel),emissiveMapUv:Ze&&d(_.emissiveMap.channel),metalnessMapUv:xt&&d(_.metalnessMap.channel),roughnessMapUv:Et&&d(_.roughnessMap.channel),anisotropyMapUv:Mt&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(_.sheenRoughnessMap.channel),specularMapUv:fe&&d(_.specularMap.channel),specularColorMapUv:we&&d(_.specularColorMap.channel),specularIntensityMapUv:nt&&d(_.specularIntensityMap.channel),transmissionMapUv:B&&d(_.transmissionMap.channel),thicknessMapUv:he&&d(_.thicknessMap.channel),alphaMapUv:Ee&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ze||Vt),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(ut||Ee),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&ze===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Qe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(He=>He.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ut&&_.map.isVideoTexture===!0&&Gt.getTransfer(_.map.colorSpace)===en,decodeVideoTextureEmissive:Ze&&_.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(_.emissiveMap.colorSpace)===en,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kn,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||sn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function g(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(T,_),x(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function x(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let T=u[_.type],F;if(T){let I=Ki[T];F=Gp.clone(I.uniforms)}else F=_.uniforms;return F}function S(_,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new Tb(s,T,_,i),c.push(F),h.set(T,F)),F}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function Rb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Cb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Tx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,g,m,x){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},s[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=x),e++,y}function l(u,d,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let S=o(u,d,p,g,m,x);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(u,d,p,g,m,x){let y=o(u,d,p,g,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||Cb),n.length>1&&n.sort(d||Tx),i.length>1&&i.sort(d||Tx)}function f(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Ib(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new wx,s.set(n,[a])):i>=r.length?(a=new wx,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Pb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ke};break;case"SpotLight":t={position:new D,direction:new D,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Lb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Db=0;function Nb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ub(s){let e=new Pb,t=Lb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new ht,a=new ht;function o(c){let h=0,f=0,u=0,d=0,p=0,g=0,m=0,x=0,y=0,S=0,M=0,R=0,w=0,_=0,T=0,F=0;c.sort(Nb);for(let z=0,Z=c.length;z<Z;z++){let X=c[z],$=X.color,te=X.intensity,ce=X.distance,Q=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===Bs?Q=X.shadow.map.texture:Q=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)h+=$.r*te,f+=$.g*te,u+=$.b*te;else if(X.isSunLight){let _e=e.get(X);if(_e.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let J=X.shadow,me=t.get(X);me.shadowIntensity=J.intensity,me.shadowBias=J.bias,me.shadowNormalBias=J.normalBias,me.shadowRadius=J.radius,me.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=me,n.sunShadowMap[p]=Q;let Be=J.getViewportCount();for(let Qe=0;Qe<Be;Qe++)n.sunShadowMatrix[g+Qe]=J.getMatrix(Qe),n.sunShadowCascade[g+Qe]=J._cascadeData[Qe];g+=Be,p++}n.sun[d]=_e,d++}else if(X.isDirectionalLight){let _e=e.get(X);if(_e.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let J=X.shadow,me=t.get(X);me.shadowIntensity=J.intensity,me.shadowBias=J.bias,me.shadowNormalBias=J.normalBias,me.shadowRadius=J.radius,me.shadowMapSize=J.mapSize,n.directionalShadow[m]=me,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=X.shadow.matrix,R++}n.directional[m]=_e,m++}else if(X.isSpotLight){let _e=e.get(X);_e.position.setFromMatrixPosition(X.matrixWorld),_e.color.copy($).multiplyScalar(te),_e.distance=ce,_e.coneCos=Math.cos(X.angle),_e.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),_e.decay=X.decay,n.spot[y]=_e;let J=X.shadow;if(X.map&&(n.spotLightMap[T]=X.map,T++,J.updateMatrices(X),X.castShadow&&F++),n.spotLightMatrix[y]=J.matrix,X.castShadow){let me=t.get(X);me.shadowIntensity=J.intensity,me.shadowBias=J.bias,me.shadowNormalBias=J.normalBias,me.shadowRadius=J.radius,me.shadowMapSize=J.mapSize,n.spotShadow[y]=me,n.spotShadowMap[y]=Q,_++}y++}else if(X.isRectAreaLight){let _e=e.get(X);_e.color.copy($).multiplyScalar(te),_e.halfWidth.set(X.width*.5,0,0),_e.halfHeight.set(0,X.height*.5,0),n.rectArea[S]=_e,S++}else if(X.isPointLight){let _e=e.get(X);if(_e.color.copy(X.color).multiplyScalar(X.intensity),_e.distance=X.distance,_e.decay=X.decay,X.castShadow){let J=X.shadow,me=t.get(X);me.shadowIntensity=J.intensity,me.shadowBias=J.bias,me.shadowNormalBias=J.normalBias,me.shadowRadius=J.radius,me.shadowMapSize=J.mapSize,me.shadowCameraNear=J.camera.near,me.shadowCameraFar=J.camera.far,n.pointShadow[x]=me,n.pointShadowMap[x]=Q,n.pointShadowMatrix[x]=X.shadow.matrix,w++}n.point[x]=_e,x++}else if(X.isHemisphereLight){let _e=e.get(X);_e.skyColor.copy(X.color).multiplyScalar(te),_e.groundColor.copy(X.groundColor).multiplyScalar(te),n.hemi[M]=_e,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==y||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==R||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,I.sunLength=d,I.directionalLength=m,I.pointLength=x,I.spotLength=y,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=R,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=T,n.version=Db++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),u++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let R=n.rectArea[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Ax(s){let e=new Ub(s),t=[],n=[],i=[];function r(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ax(s),e.set(i,[o])):r>=a.length?(o=new Ax(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,zb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],kb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ex=new ht,Wc=new D,qp=new D;function Gb(s,e,t){let n=new cs,i=new ye,r=new ye,a=new Yt,o=new Qa,l=new eo,c={},h=t.maxTextureSize,f={[Zi]:Fn,[Fn]:Zi,[Kn]:Kn},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Ob,fragmentShader:Bb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let x=this.type;this.render=function(w,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===np&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let F=s.getRenderTarget(),I=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(nr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let X=x!==this.type;X&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(te=>te.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,te=w.length;$<te;$++){let ce=w[$],Q=ce.shadow;if(Q===void 0){We("WebGLShadowMap:",ce,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let _e=Q.getFrameExtents();i.multiply(_e),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_e.x),i.x=r.x*_e.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_e.y),i.y=r.y*_e.y,Q.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=J,Q.map===null||X===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Xr){if(ce.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Jn(i.x,i.y,{format:Bs,type:Di,minFilter:an,magFilter:an,generateMipmaps:!1}),Q.map.texture.name=ce.name+".shadowMap",Q.map.depthTexture=new hs(i.x,i.y,Vn),Q.map.depthTexture.name=ce.name+".shadowMapDepth",Q.map.depthTexture.format=Wi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=on,Q.map.depthTexture.magFilter=on}else ce.isPointLight?(Q.map=new Mo(i.x),Q.map.depthTexture=new Ga(i.x,Si)):(Q.map=new Jn(i.x,i.y),Q.map.depthTexture=new hs(i.x,i.y,Si)),Q.map.depthTexture.name=ce.name+".shadowMap",Q.map.depthTexture.format=Wi,this.type===lo?(Q.map.depthTexture.compareFunction=J?Lf:Pf,Q.map.depthTexture.minFilter=an,Q.map.depthTexture.magFilter=an):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=on,Q.map.depthTexture.magFilter=on);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);let me=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ce.isPointLight!==!0&&Q.updateMatrices(ce,T);let Be=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let Qe=0;Qe<me;Qe++){let wt=Q.getCamera(Qe);if(ce.isPointLight){let de=Q.camera,qe=Q.matrix,tt=ce.distance||de.far;tt!==de.far&&(de.far=tt,de.updateProjectionMatrix()),Wc.setFromMatrixPosition(ce.matrixWorld),de.position.copy(Wc),qp.copy(de.position),qp.add(zb[Qe]),de.up.copy(kb[Qe]),de.lookAt(qp),de.updateMatrixWorld(),qe.makeTranslation(-Wc.x,-Wc.y,-Wc.z),Ex.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Ex,de.coordinateSystem,de.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,Qe),s.clear();else{Qe===0&&(s.setRenderTarget(Q.map),s.clear());let de=Q.getViewport(Qe);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),Z.viewport(a)}n=Q.getFrustum(Qe),M(_,T,wt,ce,Be,this.type)}Q.isPointLightShadow!==!0&&this.type===Xr&&y(Q,T),Q.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(F,I,z)};function y(w,_){let T=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jn(i.x,i.y,{format:Bs,type:Di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,T,u,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,T,d,g,null)}function S(w,_,T,F){let I=null,z=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)I=z;else if(I=T.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Z=I.uuid,X=_.uuid,$=c[Z];$===void 0&&($={},c[Z]=$);let te=$[X];te===void 0&&(te=I.clone(),$[X]=te,_.addEventListener("dispose",R)),I=te}if(I.visible=_.visible,I.wireframe=_.wireframe,F===Xr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Z=s.properties.get(I);Z.light=T}return I}function M(w,_,T,F,I,z){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let $=e.update(w),te=w.material;if(Array.isArray(te)){let ce=$.groups;for(let Q=0,_e=ce.length;Q<_e;Q++){let J=ce[Q],me=te[J.materialIndex];if(me&&me.visible){let Be=S(w,me,F,z);w.onBeforeShadow(s,w,_,T,$,Be,J),s.renderBufferDirect(T,null,$,Be,w,J),w.onAfterShadow(s,w,_,T,$,Be,J)}}}else if(te.visible){let ce=S(w,te,F,z);w.onBeforeShadow(s,w,_,T,$,ce,null),s.renderBufferDirect(T,null,$,ce,w,null),w.onAfterShadow(s,w,_,T,$,ce,null)}}let X=w.children;for(let $=0,te=X.length;$<te;$++)M(X[$],_,T,F,I,z)}function R(w){w.target.removeEventListener("dispose",R);for(let T in c){let F=c[T],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Vb(s,e){function t(){let B=!1,he=new Yt,Se=null,Ee=new Yt(0,0,0,0);return{setMask:function(Ve){Se!==Ve&&!B&&(s.colorMask(Ve,Ve,Ve,Ve),Se=Ve)},setLocked:function(Ve){B=Ve},setClear:function(Ve,Ye,yt,ve,Ct){Ct===!0&&(Ve*=ve,Ye*=ve,yt*=ve),he.set(Ve,Ye,yt,ve),Ee.equals(he)===!1&&(s.clearColor(Ve,Ye,yt,ve),Ee.copy(he))},reset:function(){B=!1,Se=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,Se=null,Ee=null,Ve=null;return{setReversed:function(Ye){if(he!==Ye){let yt=e.get("EXT_clip_control");Ye?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),he=Ye;let ve=Ve;Ve=null,this.setClear(ve)}},getReversed:function(){return he},setTest:function(Ye){Ye?De(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(Ye){Se!==Ye&&!B&&(s.depthMask(Ye),Se=Ye)},setFunc:function(Ye){if(he&&(Ye=$g[Ye]),Ee!==Ye){switch(Ye){case Ko:s.depthFunc(s.NEVER);break;case jo:s.depthFunc(s.ALWAYS);break;case Sr:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case tl:s.depthFunc(s.GREATER);break;case nl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Ye}},setLocked:function(Ye){B=Ye},setClear:function(Ye){Ve!==Ye&&(Ve=Ye,he&&(Ye=1-Ye),s.clearDepth(Ye))},reset:function(){B=!1,Se=null,Ee=null,Ve=null,he=!1}}}function i(){let B=!1,he=null,Se=null,Ee=null,Ve=null,Ye=null,yt=null,ve=null,Ct=null;return{setTest:function(rt){B||(rt?De(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(rt){he!==rt&&!B&&(s.stencilMask(rt),he=rt)},setFunc:function(rt,He,Dt){(Se!==rt||Ee!==He||Ve!==Dt)&&(s.stencilFunc(rt,He,Dt),Se=rt,Ee=He,Ve=Dt)},setOp:function(rt,He,Dt){(Ye!==rt||yt!==He||ve!==Dt)&&(s.stencilOp(rt,He,Dt),Ye=rt,yt=He,ve=Dt)},setLocked:function(rt){B=rt},setClear:function(rt){Ct!==rt&&(s.clearStencil(rt),Ct=rt)},reset:function(){B=!1,he=null,Se=null,Ee=null,Ve=null,Ye=null,yt=null,ve=null,Ct=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,S=null,M=null,R=null,w=null,_=null,T=new Ke(0,0,0),F=0,I=!1,z=null,Z=null,X=null,$=null,te=null,ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,_e=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=_e>=1):J.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=_e>=2);let me=null,Be={},Qe=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),de=new Yt().fromArray(Qe),qe=new Yt().fromArray(wt);function tt(B,he,Se,Ee){let Ve=new Uint8Array(4),Ye=s.createTexture();s.bindTexture(B,Ye),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<Se;yt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Ve):s.texImage2D(he+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ve);return Ye}let pt={};pt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(s.DEPTH_TEST),a.setFunc(br),ze(!1),At(hf),De(s.CULL_FACE),Pe(nr);function De(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ft(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function sn(B,he){return B===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===he&&u[s.READ_FRAMEBUFFER]===he?!1:(s.bindFramebuffer(s.FRAMEBUFFER,he),u[s.DRAW_FRAMEBUFFER]=he,u[s.READ_FRAMEBUFFER]=he,!0):u[B]===he?!1:(s.bindFramebuffer(B,he),u[B]=he,!0)}function ut(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),u[B]||null}function It(B,he){let Se=p,Ee=!1;if(B){Se=d.get(he),Se===void 0&&(Se=[],d.set(he,Se));let Ve=B.textures;if(Se.length!==Ve.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let Ye=0,yt=Ve.length;Ye<yt;Ye++)Se[Ye]=s.COLOR_ATTACHMENT0+Ye;Se.length=Ve.length,Ee=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(Se)}function vt(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let xe={[ir]:s.FUNC_ADD,[sp]:s.FUNC_SUBTRACT,[rp]:s.FUNC_REVERSE_SUBTRACT};xe[ap]=s.MIN,xe[op]=s.MAX;let Ne={[lp]:s.ZERO,[cp]:s.ONE,[hp]:s.SRC_COLOR,[pf]:s.SRC_ALPHA,[gp]:s.SRC_ALPHA_SATURATE,[pp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[up]:s.ONE_MINUS_SRC_COLOR,[mf]:s.ONE_MINUS_SRC_ALPHA,[mp]:s.ONE_MINUS_DST_COLOR,[dp]:s.ONE_MINUS_DST_ALPHA,[xp]:s.CONSTANT_COLOR,[_p]:s.ONE_MINUS_CONSTANT_COLOR,[vp]:s.CONSTANT_ALPHA,[yp]:s.ONE_MINUS_CONSTANT_ALPHA};function Pe(B,he,Se,Ee,Ve,Ye,yt,ve,Ct,rt){if(B===nr){m===!0&&(ft(s.BLEND),m=!1);return}if(m===!1&&(De(s.BLEND),m=!0),B!==ip){if(B!==x||rt!==I){if((y!==ir||R!==ir)&&(s.blendEquation(s.FUNC_ADD),y=ir,R=ir),rt)switch(B){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uf:s.blendFunc(s.ONE,s.ONE);break;case ff:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case df:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:lt("WebGLState: Invalid blending: ",B);break}else switch(B){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ff:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",B);break}S=null,M=null,w=null,_=null,T.set(0,0,0),F=0,x=B,I=rt}return}Ve=Ve||he,Ye=Ye||Se,yt=yt||Ee,(he!==y||Ve!==R)&&(s.blendEquationSeparate(xe[he],xe[Ve]),y=he,R=Ve),(Se!==S||Ee!==M||Ye!==w||yt!==_)&&(s.blendFuncSeparate(Ne[Se],Ne[Ee],Ne[Ye],Ne[yt]),S=Se,M=Ee,w=Ye,_=yt),(ve.equals(T)===!1||Ct!==F)&&(s.blendColor(ve.r,ve.g,ve.b,Ct),T.copy(ve),F=Ct),x=B,I=!1}function et(B,he){B.side===Kn?ft(s.CULL_FACE):De(s.CULL_FACE);let Se=B.side===Fn;he&&(Se=!Se),ze(Se),B.blending===qr&&B.transparent===!1?Pe(nr):Pe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ee=B.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?De(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ze(B){z!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),z=B)}function At(B){B!==ep?(De(s.CULL_FACE),B!==Z&&(B===hf?s.cullFace(s.BACK):B===tp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),Z=B}function Ze(B){B!==X&&(Q&&s.lineWidth(B),X=B)}function xt(B,he,Se){B?(De(s.POLYGON_OFFSET_FILL),($!==he||te!==Se)&&($=he,te=Se,a.getReversed()&&(he=-he,Se=-Se),s.polygonOffset(he,Se))):ft(s.POLYGON_OFFSET_FILL)}function Et(B){B?De(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function Vt(B){B===void 0&&(B=s.TEXTURE0+ce-1),me!==B&&(s.activeTexture(B),me=B)}function W(B,he,Se){Se===void 0&&(me===null?Se=s.TEXTURE0+ce-1:Se=me);let Ee=Be[Se];Ee===void 0&&(Ee={type:void 0,texture:void 0},Be[Se]=Ee),(Ee.type!==B||Ee.texture!==he)&&(me!==Se&&(s.activeTexture(Se),me=Se),s.bindTexture(B,he||pt[B]),Ee.type=B,Ee.texture=he)}function Ut(){let B=Be[me];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function mt(){try{s.compressedTexImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Kt(){try{s.compressedTexImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function Ce(){try{s.texSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function qt(){try{s.texSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Mt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function P(){try{s.texStorage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function A(){try{s.texStorage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Me(){try{s.texImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function pe(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function ae(B,he){f[B]!==he&&(s.pixelStorei(B,he),f[B]=he)}function Ie(B){de.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),de.copy(B))}function ue(B){qe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),qe.copy(B))}function fe(B,he){let Se=c.get(he);Se===void 0&&(Se=new WeakMap,c.set(he,Se));let Ee=Se.get(B);Ee===void 0&&(Ee=s.getUniformBlockIndex(he,B.name),s.uniformBlockBinding(he,Ee,Ee),Se.set(B,Ee))}function we(B,he,Se){let Ve=c.get(he).get(B);l[Ve]!==Se&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ve,Se),l[Ve]=Se)}function nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},me=null,Be={},u={},l={},d=new WeakMap,p=[],g=null,m=!1,x=null,y=null,S=null,M=null,R=null,w=null,_=null,T=new Ke(0,0,0),F=0,I=!1,z=null,Z=null,X=null,$=null,te=null,de.set(0,0,s.canvas.width,s.canvas.height),qe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:ft,bindFramebuffer:sn,getBoundFramebuffer:ut,drawBuffers:It,useProgram:vt,setBlending:Pe,setMaterial:et,setFlipSided:ze,setCullFace:At,setLineWidth:Ze,setPolygonOffset:xt,setScissorTest:Et,activeTexture:Vt,bindTexture:W,unbindTexture:Ut,compressedTexImage2D:mt,compressedTexImage3D:Kt,texImage2D:K,texImage3D:Me,pixelStorei:ae,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:we,texStorage2D:P,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:qt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Mt,scissor:Ie,viewport:ue,reset:nt}}function Hb(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return m?new OffscreenCanvas(P,A):La("canvas")}function y(P,A,K){let Me=1,pe=Mt(P);if((pe.width>K||pe.height>K)&&(Me=K/Math.max(pe.width,pe.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(Me*pe.width),Ie=Math.floor(Me*pe.height);u===void 0&&(u=x(ae,Ie));let ue=A?x(ae,Ie):u;return ue.width=ae,ue.height=Ie,ue.getContext("2d").drawImage(P,0,0,ae,Ie),We("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+Ie+")."),ue}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),P;return P}function S(P){return P.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,A,K,Me,pe,ae=!1){if(P!==null){if(s[P]!==void 0)return s[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ie;Me&&(Ie=e.get("EXT_texture_norm16"),Ie||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===s.RED&&(K===s.FLOAT&&(ue=s.R32F),K===s.HALF_FLOAT&&(ue=s.R16F),K===s.UNSIGNED_BYTE&&(ue=s.R8),K===s.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),K===s.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),A===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.R8UI),K===s.UNSIGNED_SHORT&&(ue=s.R16UI),K===s.UNSIGNED_INT&&(ue=s.R32UI),K===s.BYTE&&(ue=s.R8I),K===s.SHORT&&(ue=s.R16I),K===s.INT&&(ue=s.R32I)),A===s.RG&&(K===s.FLOAT&&(ue=s.RG32F),K===s.HALF_FLOAT&&(ue=s.RG16F),K===s.UNSIGNED_BYTE&&(ue=s.RG8),K===s.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),K===s.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RG8UI),K===s.UNSIGNED_SHORT&&(ue=s.RG16UI),K===s.UNSIGNED_INT&&(ue=s.RG32UI),K===s.BYTE&&(ue=s.RG8I),K===s.SHORT&&(ue=s.RG16I),K===s.INT&&(ue=s.RG32I)),A===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),K===s.UNSIGNED_INT&&(ue=s.RGB32UI),K===s.BYTE&&(ue=s.RGB8I),K===s.SHORT&&(ue=s.RGB16I),K===s.INT&&(ue=s.RGB32I)),A===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),K===s.UNSIGNED_INT&&(ue=s.RGBA32UI),K===s.BYTE&&(ue=s.RGBA8I),K===s.SHORT&&(ue=s.RGBA16I),K===s.INT&&(ue=s.RGBA32I)),A===s.RGB&&(K===s.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),K===s.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),A===s.RGBA){let fe=ae?Pa:Gt.getTransfer(pe);K===s.FLOAT&&(ue=s.RGBA32F),K===s.HALF_FLOAT&&(ue=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ue=fe===en?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),K===s.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(P,A){let K;return P?A===null||A===Si||A===sr?K=s.DEPTH24_STENCIL8:A===Vn?K=s.DEPTH32F_STENCIL8:A===Jr&&(K=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Si||A===sr?K=s.DEPTH_COMPONENT24:A===Vn?K=s.DEPTH_COMPONENT32F:A===Jr&&(K=s.DEPTH_COMPONENT16),K}function T(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function F(P){let A=new WeakRef(P);n.get(P).__ref=A,p.add(A),g.register(P,A,A)}function I(P){let A=n.get(P).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function z(P){X(P.target)}function Z(P){$(P.target)}function X(P){P.removeEventListener("dispose",z),I(P),ce(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function $(P){P.removeEventListener("dispose",Z),I(P),_e(P)}function te(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?$(A):X(A))}p.clear(),f.clear()}function ce(P){let A=n.get(P);if(A.__webglInit===void 0)return;let K=P.source,Me=d.get(K);if(Me){let pe=Me[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Q(P),Object.keys(Me).length===0&&d.delete(K)}n.remove(P)}function Q(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let K=P.source,Me=d.get(K);delete Me[A.__cacheKey],a.memory.textures--}function _e(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&X(K),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let ae=0;ae<A.__webglFramebuffer[pe].length;ae++)s.deleteFramebuffer(A.__webglFramebuffer[pe][ae]);else s.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)s.deleteFramebuffer(A.__webglFramebuffer[pe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Me=P.textures;for(let pe=0,ae=Me.length;pe<ae;pe++){let Ie=n.get(Me[pe]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(Me[pe])}n.remove(P)}let J=0;function me(){J=0}function Be(){return J}function Qe(P){J=P}function wt(){let P=J;return P>=i.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,P}function de(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function qe(P,A){let K=n.get(P);if(P.isVideoTexture&&qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let Me=P.image;if(Me===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(K,P,A);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+A)}function tt(P,A){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Pe(K,P,A);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+A)}function pt(P,A){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Pe(K,P,A);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+A)}function De(P,A){let K=n.get(P);if(P.version>0&&K.__version!==P.version){et(K,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+A)}let ft={[ls]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},sn={[on]:s.NEAREST,[ho]:s.NEAREST_MIPMAP_NEAREST,[rc]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[bf]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},ut={[Ip]:s.NEVER,[Df]:s.ALWAYS,[Pp]:s.LESS,[Pf]:s.LEQUAL,[Lp]:s.EQUAL,[Lf]:s.GEQUAL,[Dp]:s.GREATER,[Np]:s.NOTEQUAL};function It(P,A){let K=A.magFilter,Me=A.minFilter;if(A.type===Vn&&A.format!==Wi&&A.format!==$i&&e.has("OES_texture_float_linear")===!1&&((K!==on||Me!==on&&Me!==ho)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=on,Me=Me!==on&&Me!==an&&A.mipmaps.length>0?ho:on),s.texParameteri(P,s.TEXTURE_WRAP_S,ft[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ft[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ft[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,sn[K]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,sn[Me]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ut[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==rc&&A.minFilter!==Li||A.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function vt(P,A){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",z),F(A));let Me=A.source,pe=d.get(Me);pe===void 0&&(pe={},d.set(Me,pe));let ae=de(A);if(ae!==P.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),pe[ae].usedTimes++;let Ie=pe[P.__cacheKey];Ie!==void 0&&(pe[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&Q(A)),P.__cacheKey=ae,P.__webglTexture=pe[ae].texture}return K}function xe(P,A,K){return Math.floor(Math.floor(P/K)/A)}function Ne(P,A,K,Me){let ae=P.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,K,Me,A.data);else{ae.sort((nt,B)=>nt.start-B.start);let Ie=0;for(let nt=1;nt<ae.length;nt++){let B=ae[Ie],he=ae[nt],Se=B.start+B.count,Ee=xe(he.start,A.width,4),Ve=xe(B.start,A.width,4);he.start<=Se+1&&Ee===Ve&&xe(he.start+he.count-1,A.width,4)===Ee?B.count=Math.max(B.count,he.start+he.count-B.start):(++Ie,ae[Ie]=he)}ae.length=Ie+1;let ue=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let nt=0,B=ae.length;nt<B;nt++){let he=ae[nt],Se=Math.floor(he.start/4),Ee=Math.ceil(he.count/4),Ve=Se%A.width,Ye=Math.floor(Se/A.width),yt=Ee,ve=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(s.TEXTURE_2D,0,Ve,Ye,yt,ve,K,Me,A.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ue),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function Pe(P,A,K){let Me=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Me=s.TEXTURE_3D);let pe=vt(P,A),ae=A.source;t.bindTexture(Me,P.__webglTexture,s.TEXTURE0+K);let Ie=n.get(ae);if(ae.version!==Ie.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ve=Gt.getPrimaries(Gt.workingColorSpace),Ct=A.colorSpace===xs?null:Gt.getPrimaries(A.colorSpace),rt=A.colorSpace===xs||ve===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let fe=y(A.image,!1,i.maxTextureSize);fe=gt(A,fe);let we=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),B=w(A.internalFormat,we,nt,A.normalized,A.colorSpace,A.isVideoTexture);It(Me,A);let he,Se=A.mipmaps,Ee=A.isVideoTexture!==!0,Ve=Ie.__version===void 0||pe===!0,Ye=ae.dataReady,yt=T(A,fe);if(A.isDepthTexture)B=_(A.format===$i,A.type),Ve&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,B,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,B,fe.width,fe.height,0,we,nt,null));else if(A.isDataTexture)if(Se.length>0){Ee&&Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,Se[0].width,Se[0].height);for(let ve=0,Ct=Se.length;ve<Ct;ve++)he=Se[ve],Ee?Ye&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,we,nt,he.data):t.texImage2D(s.TEXTURE_2D,ve,B,he.width,he.height,0,we,nt,he.data);A.generateMipmaps=!1}else Ee?(Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,fe.width,fe.height),Ye&&Ne(A,fe,we,nt)):t.texImage2D(s.TEXTURE_2D,0,B,fe.width,fe.height,0,we,nt,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&Ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,yt,B,Se[0].width,Se[0].height,fe.depth);for(let ve=0,Ct=Se.length;ve<Ct;ve++)if(he=Se[ve],A.format!==ni)if(we!==null)if(Ee){if(Ye)if(A.layerUpdates.size>0){let rt=Ff(he.width,he.height,A.format,A.type);for(let He of A.layerUpdates){let Dt=he.data.subarray(He*rt/he.data.BYTES_PER_ELEMENT,(He+1)*rt/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,He,he.width,he.height,1,we,Dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,fe.depth,we,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,B,he.width,he.height,fe.depth,0,he.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,fe.depth,we,nt,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,B,he.width,he.height,fe.depth,0,we,nt,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ee&&Ve&&t.texStorage2D(s.TEXTURE_2D,yt,B,Se[0].width,Se[0].height);for(let ve=0,Ct=Se.length;ve<Ct;ve++)he=Se[ve],A.format!==ni?we!==null?Ee?Ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,we,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,B,he.width,he.height,0,he.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ye&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,he.width,he.height,we,nt,he.data):t.texImage2D(s.TEXTURE_2D,ve,B,he.width,he.height,0,we,nt,he.data)}else if(A.isDataArrayTexture)if(Ee){if(Ve&&t.texStorage3D(s.TEXTURE_2D_ARRAY,yt,B,fe.width,fe.height,fe.depth),Ye)if(A.layerUpdates.size>0){let ve=Ff(fe.width,fe.height,A.format,A.type);for(let Ct of A.layerUpdates){let rt=fe.data.subarray(Ct*ve/fe.data.BYTES_PER_ELEMENT,(Ct+1)*ve/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,fe.width,fe.height,1,we,nt,rt)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,nt,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,fe.width,fe.height,fe.depth,0,we,nt,fe.data);else if(A.isData3DTexture)Ee?(Ve&&t.texStorage3D(s.TEXTURE_3D,yt,B,fe.width,fe.height,fe.depth),Ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,nt,fe.data)):t.texImage3D(s.TEXTURE_3D,0,B,fe.width,fe.height,fe.depth,0,we,nt,fe.data);else if(A.isFramebufferTexture){if(Ve)if(Ee)t.texStorage2D(s.TEXTURE_2D,yt,B,fe.width,fe.height);else{let ve=fe.width,Ct=fe.height;for(let rt=0;rt<yt;rt++)t.texImage2D(s.TEXTURE_2D,rt,B,ve,Ct,0,we,nt,null),ve>>=1,Ct>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ve=s.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==ve){ve.appendChild(fe),f.add(A),ve.onpaint=Dt=>{let jt=Dt.changedElements;for(let ln of f)jt.includes(ln.image)&&(ln.needsUpdate=!0)},ve.requestPaint();return}let Ct;try{Ct=ve.getElementImageDefaultSize(fe)}catch(Dt){if(Dt.name!=="InvalidStateError")throw Dt;ve.requestPaint();return}let rt=Math.ceil(Ct.width),He=Math.ceil(Ct.height);if(rt===0||He===0)return;(Ve||P.__width!==rt||P.__height!==He)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,rt,He,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=rt,P.__height=He),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,fe,{width:rt,height:He}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ee&&Ve){let ve=Mt(Se[0]);t.texStorage2D(s.TEXTURE_2D,yt,B,ve.width,ve.height)}for(let ve=0,Ct=Se.length;ve<Ct;ve++)he=Se[ve],Ee?Ye&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,we,nt,he):t.texImage2D(s.TEXTURE_2D,ve,B,we,nt,he);A.generateMipmaps=!1}else if(Ee){if(Ve){let ve=Mt(fe);t.texStorage2D(s.TEXTURE_2D,yt,B,ve.width,ve.height)}Ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,nt,fe)}else t.texImage2D(s.TEXTURE_2D,0,B,we,nt,fe);S(A)&&A.mipmapsAutoUpdate===!0&&M(Me),Ie.__version=ae.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function et(P,A,K){if(A.image.length!==6)return;let Me=vt(P,A),pe=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+K);let ae=n.get(pe);if(pe.version!==ae.__version||Me===!0){t.activeTexture(s.TEXTURE0+K);let Ie=Gt.getPrimaries(Gt.workingColorSpace),ue=A.colorSpace===xs?null:Gt.getPrimaries(A.colorSpace),fe=A.colorSpace===xs||Ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let we=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let He=0;He<6;He++)!we&&!nt?B[He]=y(A.image[He],!0,i.maxCubemapSize):B[He]=nt?A.image[He].image:A.image[He],B[He]=gt(A,B[He]);let he=B[0],Se=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),Ve=w(A.internalFormat,Se,Ee,A.normalized,A.colorSpace),Ye=A.isVideoTexture!==!0,yt=ae.__version===void 0||Me===!0,ve=pe.dataReady,Ct=T(A,he);It(s.TEXTURE_CUBE_MAP,A);let rt;if(A.isDepthTexture){if(Ve=_(A.format===$i,A.type),yt)if(Ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ve,he.width,he.height);else for(let He=0;He<6;He++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,he.width,he.height,0,Se,Ee,null)}else if(we){Ye&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Ve,he.width,he.height);for(let He=0;He<6;He++){rt=B[He].mipmaps;for(let Dt=0;Dt<rt.length;Dt++){let jt=rt[Dt];A.format!==ni?Se!==null?Ye?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt,0,0,jt.width,jt.height,Se,jt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt,Ve,jt.width,jt.height,0,jt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt,0,0,jt.width,jt.height,Se,Ee,jt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt,Ve,jt.width,jt.height,0,Se,Ee,jt.data)}}}else{if(rt=A.mipmaps,Ye&&yt){rt.length>0&&Ct++;let He=Mt(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Ve,He.width,He.height)}for(let He=0;He<6;He++)if(nt){Ye?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,B[He].width,B[He].height,Se,Ee,B[He].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,B[He].width,B[He].height,0,Se,Ee,B[He].data);for(let Dt=0;Dt<rt.length;Dt++){let ln=rt[Dt].image[He].image;Ye?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt+1,0,0,ln.width,ln.height,Se,Ee,ln.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt+1,Ve,ln.width,ln.height,0,Se,Ee,ln.data)}}else{Ye?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Se,Ee,B[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,Se,Ee,B[He]);for(let Dt=0;Dt<rt.length;Dt++){let jt=rt[Dt];Ye?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt+1,0,0,Se,Ee,jt.image[He]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+He,Dt+1,Ve,Se,Ee,jt.image[He])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ae.__version=pe.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ze(P,A,K,Me,pe,ae){let Ie=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),fe=w(K.internalFormat,Ie,ue,K.normalized,K.colorSpace),we=n.get(A),nt=n.get(K);if(nt.__renderTarget=A,!we.__hasExternalTextures){let B=Math.max(1,A.width>>ae),he=Math.max(1,A.height>>ae);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,fe,B,he,A.depth,0,Ie,ue,null):t.texImage2D(pe,ae,fe,B,he,0,Ie,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ce(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,pe,nt.__webglTexture,0,Kt(A)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,pe,nt.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function At(P,A,K){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let Me=A.depthTexture,pe=Me&&Me.isDepthTexture?Me.type:null,ae=_(A.stencilBuffer,pe),Ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ce(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt(A),ae,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt(A),ae,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,P)}else{let Me=A.textures;for(let pe=0;pe<Me.length;pe++){let ae=Me[pe],Ie=r.convert(ae.format,ae.colorSpace),ue=r.convert(ae.type),fe=w(ae.internalFormat,Ie,ue,ae.normalized,ae.colorSpace);Ce(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt(A),fe,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt(A),fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ze(P,A,K){let Me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(A.depthTexture);pe.__renderTarget=A;let ae=Me?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||ae.width!==A.width||ae.height!==A.height)&&(ae.width=A.width,ae.height=A.height,A.depthTexture.needsUpdate=!0),Me?De(A.depthTexture,0):qe(A.depthTexture,0);let Ie=pe.__webglTexture,ue=Kt(A),fe=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,we=A.depthTexture.format===$i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Wi)Ce(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Ie,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Ie,0);else if(A.depthTexture.format===$i)Ce(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,fe,Ie,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,we,fe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(P){let A=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Me){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Me.removeEventListener("dispose",pe)};Me.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=Me}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let Me=0;Me<6;Me++)Ze(A.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?Ze(A.__webglFramebuffer[0],P,0):Ze(A.__webglFramebuffer,P,0);else if(K){A.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Me]),A.__webglDepthbuffer[Me]===void 0)A.__webglDepthbuffer[Me]=s.createRenderbuffer(),At(A.__webglDepthbuffer[Me],P,!1);else{let pe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),At(A.__webglDepthbuffer,P,!1);else{let pe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(P,A,K){let Me=n.get(P);A!==void 0&&ze(Me.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&xt(P)}function Vt(P){let A=P.texture,K=n.get(P),Me=n.get(A);P.addEventListener("dispose",Z),F(P);let pe=P.textures,ae=P.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=A.version,a.memory.textures++),ae){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let fe=0;fe<A.mipmaps.length;fe++)K.__webglFramebuffer[ue][fe]=s.createFramebuffer()}else K.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)K.__webglFramebuffer[ue]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let ue=0,fe=pe.length;ue<fe;ue++){let we=n.get(pe[ue]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Ce(P)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){let fe=pe[ue];K.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let we=r.convert(fe.format,fe.colorSpace),nt=r.convert(fe.type),B=w(fe.internalFormat,we,nt,fe.normalized,fe.colorSpace,P.isXRRenderTarget===!0),he=Kt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,B,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),At(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),It(s.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)ze(K.__webglFramebuffer[ue][fe],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else ze(K.__webglFramebuffer[ue],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);S(A)?M(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,fe=pe.length;ue<fe;ue++){let we=pe[ue],nt=n.get(we),B=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,nt.__webglTexture),It(B,we),ze(K.__webglFramebuffer,P,we,s.COLOR_ATTACHMENT0+ue,B,0),S(we)&&M(B)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Me.__webglTexture),It(ue,A),A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)ze(K.__webglFramebuffer[fe],P,A,s.COLOR_ATTACHMENT0,ue,fe);else ze(K.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,ue,0);S(A)?M(ue):A.mipmaps.length>0&&s.texParameteri(ue,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&xt(P)}function W(P){let A=P.textures;for(let K=0,Me=A.length;K<Me;K++){let pe=A[K];if(S(pe)&&pe.mipmapsAutoUpdate===!0){let ae=R(P),Ie=n.get(pe).__webglTexture;t.bindTexture(ae,Ie),M(ae),t.unbindTexture()}}}let Ut=[];function mt(P){if(P.samples>0){if(Ce(P)===!1){let A=P.textures,K=P.width,Me=P.height,pe=s.COLOR_BUFFER_BIT,ae=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(P),ue=A.length>1;if(ue)for(let we=0;we<A.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let we=0;we<A.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let nt=n.get(A[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,K,Me,0,0,K,Me,pe,s.NEAREST),l===!0&&(Ut.length=0,Ut.push(s.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ut.push(ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let we=0;we<A.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let nt=n.get(A[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Kt(P){return Math.min(i.maxSamples,P.samples)}function Ce(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function gt(P,A){let K=P.colorSpace,Me=P.format,pe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ia&&K!==xs&&(Gt.getTransfer(K)===en?(Me!==ni||pe!==si)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",K)),A}function Mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=me,this.getTextureUnits=Be,this.setTextureUnits=Qe,this.setTexture2D=qe,this.setTexture2DArray=tt,this.setTexture3D=pt,this.setTextureCube=De,this.rebindTextures=Et,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ce,this.dispose=te}function Bx(s,e){function t(n,i=xs){let r,a=Gt.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Af)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tf)return s.BYTE;if(n===wf)return s.SHORT;if(n===Jr)return s.UNSIGNED_SHORT;if(n===ac)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===Rf)return s.ALPHA;if(n===Cf)return s.RGB;if(n===ni)return s.RGBA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===rr)return s.RED;if(n===uo)return s.RED_INTEGER;if(n===Bs)return s.RG;if(n===cc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===_c||n===vc||n===xo||n===yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===zc||n===_o||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,em=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tm=class extends hi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new em,x={},y=t.getContextAttributes(),S=null,M=null,R=[],w=[],_=new ye,T=null,F=null,I=new wn;I.viewport=new Yt;let z=new wn;z.viewport=new Yt;let Z=[I,z],X=new jl,$=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let qe=R[de];return qe===void 0&&(qe=new Rr,R[de]=qe),qe.getTargetRaySpace()},this.getControllerGrip=function(de){let qe=R[de];return qe===void 0&&(qe=new Rr,R[de]=qe),qe.getGripSpace()},this.getHand=function(de){let qe=R[de];return qe===void 0&&(qe=new Rr,R[de]=qe),qe.getHandSpace()};function ce(de){let qe=w.indexOf(de.inputSource);if(qe===-1)return;let tt=R[qe];tt!==void 0&&(tt.update(de.inputSource,de.frame,c||a),tt.dispatchEvent({type:de.type,data:de.inputSource}))}function Q(){i.removeEventListener("select",ce),i.removeEventListener("selectstart",ce),i.removeEventListener("selectend",ce),i.removeEventListener("squeeze",ce),i.removeEventListener("squeezestart",ce),i.removeEventListener("squeezeend",ce),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",_e);for(let de=0;de<R.length;de++){let qe=w[de];qe!==null&&(w[de]=null,R[de].disconnect(qe))}$=null,te=null,m.reset();for(let de in x)delete x[de];if(e.setRenderTarget(S),d=null,u=null,f=null,i=null,M=null,wt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),F!==null){let de=F.camera;de.fov=F.fov,de.zoom=F.zoom,de.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",ce),i.addEventListener("selectstart",ce),i.addEventListener("selectend",ce),i.addEventListener("squeeze",ce),i.addEventListener("squeezestart",ce),i.addEventListener("squeezeend",ce),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",_e),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,pt=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,tt=y.stencil?$i:Wi,pt=y.stencil?sr:Si);let ft={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ft),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Jn(u.textureWidth,u.textureHeight,{format:ni,type:si,depthTexture:new hs(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,tt),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Jn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:si,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _e(de){for(let qe=0;qe<de.removed.length;qe++){let tt=de.removed[qe],pt=w.indexOf(tt);pt>=0&&(w[pt]=null,R[pt].disconnect(tt))}for(let qe=0;qe<de.added.length;qe++){let tt=de.added[qe],pt=w.indexOf(tt);if(pt===-1){for(let ft=0;ft<R.length;ft++)if(ft>=w.length){w.push(tt),pt=ft;break}else if(w[ft]===null){w[ft]=tt,pt=ft;break}if(pt===-1)break}let De=R[pt];De&&De.connect(tt)}}function J(de,qe){qe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(qe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let qe=de.near,tt=de.far;m.texture!==null&&(m.depthNear>0&&(qe=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),X.near=z.near=I.near=qe,X.far=z.far=I.far=tt,($!==X.near||te!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),$=X.near,te=X.far),X.layers.mask=de.layers.mask|6,I.layers.mask=X.layers.mask&-5,z.layers.mask=X.layers.mask&-3;let pt=de.parent,De=X.cameras;J(X,pt);for(let ft=0;ft<De.length;ft++)J(De[ft],pt);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&de.isPerspectiveCamera&&(F={camera:de,fov:de.fov,zoom:de.zoom}),me(de,X,pt)};function me(de,qe,tt){tt===null?de.matrix.copy(qe.matrixWorld):(de.matrix.copy(tt.matrixWorld),de.matrix.invert(),de.matrix.multiply(qe.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(qe.projectionMatrix),de.projectionMatrixInverse.copy(qe.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Tr*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(de){l=de,u!==null&&(u.fixedFoveation=de),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=de)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(de){return x[de]};let Be=null;function Qe(de,qe){if(h=qe.getViewerPose(c||a),p=qe,h!==null){let tt=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let pt=!1;tt.length!==X.cameras.length&&(X.cameras.length=0,pt=!0);for(let ut=0;ut<tt.length;ut++){let It=tt[ut],vt=null;if(d!==null)vt=d.getViewport(It);else{let Ne=f.getViewSubImage(u,It);vt=Ne.viewport,ut===0&&(e.setRenderTargetTextures(M,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(M))}let xe=Z[ut];xe===void 0&&(xe=new wn,xe.layers.enable(ut),xe.viewport=new Yt,Z[ut]=xe),xe.matrix.fromArray(It.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(It.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(vt.x,vt.y,vt.width,vt.height),ut===0&&(X.matrix.copy(xe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),pt===!0&&X.cameras.push(xe)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let ut=f.getDepthInformation(tt[0]);ut&&ut.isValid&&ut.texture&&m.init(ut,i.renderState)}if(De&&De.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let ut=0;ut<tt.length;ut++){let It=tt[ut].camera;if(It){let vt=x[It];vt||(vt=new Va,x[It]=vt);let xe=f.getCameraImage(It);vt.sourceTexture=xe}}}}for(let tt=0;tt<R.length;tt++){let pt=w[tt],De=R[tt];pt!==null&&De!==void 0&&De.update(pt,qe,c||a)}Be&&Be(de,qe),qe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:qe}),p=null}let wt=new Rx;wt.setAnimationLoop(Qe),this.setAnimationLoop=function(de){Be=de},this.dispose=function(){}}},qb=new ht,zx=new Rt;zx.set(-1,0,0,0,1,0,0,0,1);function Yb(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,kp(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Fn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Fn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Fn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zb(s,e,t,n){let i={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,S){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=s.createBuffer(),M=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(y){let S=i[y.id],M=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,_=M.length;w<_;w++){let T=M[w];if(Array.isArray(T))for(let F=0,I=T.length;F<I;F++)h(T[F],w,F,R);else h(T,w,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,S,M,R){if(u(y,S,M,R)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let I=_[F],z=g(I,!0);f(I,y.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function f(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function u(y,S,M,R){let w=y.value,_=S+"_"+M;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let T=R[_],F=!1;for(let I=0;I<w.length;I++)d(w[I],T,I)===!0&&(F=!0);return F}return d(w,R,_)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let R=S[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,R=16;for(let _=0,T=S.length;_<T;_++){let F=Array.isArray(S[_])?S[_]:[S[_]];for(let I=0,z=F.length;I<z;I++){let Z=F[I],X=Array.isArray(Z.value)?Z.value:[Z.value],$=Array.isArray(S[_])||Array.isArray(Z.value),te=M;for(let Q=0,_e=X.length;Q<_e;Q++){let J=X[Q],me=g(J,$),Be=M%R,Qe=Be%me.boundary,wt=Be+Qe;M+=Qe,wt!==0&&R-wt<me.storage&&(M+=R-wt),Q===0&&(te=M),M+=me.storage}let ce=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ce((M-te)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=te}}let w=M%R;return w>0&&(M+=R-w),y.__size=M,y.__cache={},this}function g(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:x}}var Jb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function $b(){return _s===null&&(_s=new Nn(Jb,16,16,Bs,Di),_s.name="DFG_LUT",_s.minFilter=an,_s.magFilter=an,_s.wrapS=ti,_s.wrapT=ti,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Yc=class{constructor(e={}){let{canvas:t=Up(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=d,m=new Set([hc,cc,uo]),x=new Set([si,Si,Jr,sr,oc,lc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,_=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,Z=null,X=null,$=null,te=null;this._outputColorSpace=un;let ce=0,Q=0,_e=null,J=-1,me=null,Be=new Yt,Qe=new Yt,wt=null,de=new Ke(0),qe=0,tt=t.width,pt=t.height,De=1,ft=null,sn=null,ut=new Yt(0,0,tt,pt),It=new Yt(0,0,tt,pt),vt=!1,xe=new cs,Ne=new za,Pe=!1,et=!1,ze=new ht,At=new D,Ze=new Yt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Vt(){return _e===null?De:1}let W=n;function Ut(E,V){return t.getContext(E,V)}let mt,Kt,Ce,qt,gt,Mt,P,A,K,Me,pe,ae,Ie,ue,fe,we,nt,B,he,Se,Ee,Ve,Ye;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",He,!1),W===null){let V="webgl2";if(W=Ut(V,E),W===null)throw Ut(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(E){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),lt("WebGLRenderer: "+E.message),E}function yt(){mt=new lS(W),mt.init(),Ee=new Bx(W,mt),Kt=new KM(W,mt,e,Ee),Ce=new Vb(W,mt),Kt.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),X=W.createFramebuffer(),$=W.createFramebuffer(),te=W.createFramebuffer(),qt=new uS(W),gt=new Rb,Mt=new Hb(W,mt,Ce,gt,Kt,Ee,qt),P=new oS(I),A=new h1(W),Ve=new JM(W,A),K=new cS(W,A,qt,Ve),Me=new dS(W,K,A,Ve,qt),B=new fS(W,Kt,Mt),fe=new jM(gt),pe=new Eb(I,P,mt,Kt,Ve,fe),ae=new Yb(I,gt),Ie=new Ib,ue=new Fb(mt),nt=new ZM(I,P,Ce,Me,p,l),we=new Gb(I,Me,Kt),Ye=new Zb(W,qt,Kt,Ce),he=new $M(W,mt,qt),Se=new hS(W,mt,qt),qt.programs=pe.programs,I.capabilities=Kt,I.extensions=mt,I.properties=gt,I.renderLists=Ie,I.shadowMap=we,I.state=Ce,I.info=qt}g!==si&&(F=new mS(g,t.width,t.height,o,i,r));let ve=new tm(I,W);this.xr=ve,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(E){E===void 0||E===De||(De=E,this.setSize(tt,pt,!1))},this.getSize=function(E){return E.set(tt,pt)},this.setSize=function(E,V,re=!0){if(ve.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=E,pt=V,t.width=Math.floor(E*De),t.height=Math.floor(V*De),re===!0&&(t.style.width=E+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(tt*De,pt*De).floor()},this.setDrawingBufferSize=function(E,V,re){tt=E,pt=V,De=re,t.width=Math.floor(E*re),t.height=Math.floor(V*re),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(g===si){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Be)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,V,re,j){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,V,re,j),Ce.viewport(Be.copy(ut).multiplyScalar(Vt()).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,V,re,j){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,V,re,j),Ce.scissor(Qe.copy(It).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){Ce.setScissorTest(vt=E)},this.setOpaqueSort=function(E){ft=E},this.setTransparentSort=function(E){sn=E},this.getClearColor=function(E){return E.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,re=!0){let j=0;if(E){let ee=!1;if(_e!==null){let ke=_e.texture.format;ee=m.has(ke)}if(ee){let ke=_e.texture.type,it=x.has(ke),Fe=nt.getClearColor(),Je=nt.getClearAlpha(),ct=Fe.r,St=Fe.g,zt=Fe.b;it?(y[0]=ct,y[1]=St,y[2]=zt,y[3]=Je,W.clearBufferuiv(W.COLOR,0,y)):(S[0]=ct,S[1]=St,S[2]=zt,S[3]=Je,W.clearBufferiv(W.COLOR,0,S))}else j|=W.COLOR_BUFFER_BIT}V&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),Z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",He,!1),F!==null&&F.dispose(),nt.dispose(),Ie.dispose(),ue.dispose(),Mt.dispose(),gt.dispose(),P.dispose(),Me.dispose(),K.dispose(),Ve.dispose(),Ye.dispose(),pe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ys),ve.removeEventListener("sessionend",Sn),On.stop()};function Ct(E){E.preventDefault(),Da("WebGLRenderer: Context Lost."),z=!0}function rt(){Da("WebGLRenderer: Context Restored."),z=!1;let E=qt.autoReset,V=we.enabled,re=we.autoUpdate,j=we.needsUpdate,ee=we.type;yt(),qt.autoReset=E,we.enabled=V,we.autoUpdate=re,we.needsUpdate=j,we.type=ee}function He(E){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){let V=E.target;V.removeEventListener("dispose",Dt),jt(V)}function jt(E){ln(E),gt.remove(E)}function ln(E){let V=gt.get(E).programs;V!==void 0&&(V.forEach(function(re){pe.releaseProgram(re)}),(E.isShaderMaterial||E.isNodeMaterial)&&pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,re,j,ee,ke){V===null&&(V=xt);let it=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Fe=nh(E,V,re,j,ee);Ce.setMaterial(j,it);let Je=re.index,ct=1;if(j.wireframe===!0){if(Je=K.getWireframeAttribute(re),Je===void 0)return;ct=2}let St=re.drawRange,zt=re.attributes.position,at=St.start*ct,Ot=(St.start+St.count)*ct;ke!==null&&(at=Math.max(at,ke.start*ct),Ot=Math.min(Ot,(ke.start+ke.count)*ct)),Je!==null?(at=Math.max(at,0),Ot=Math.min(Ot,Je.count)):zt!=null&&(at=Math.max(at,0),Ot=Math.min(Ot,zt.count));let hn=Ot-at;if(hn<0||hn===1/0)return;Ve.setup(ee,j,Fe,re,Je);let Ht,Zt=he;if(Je!==null&&(Ht=A.get(Je),Zt=Se,Zt.setIndex(Ht)),ee.isMesh)j.wireframe===!0?(Ce.setLineWidth(j.wireframeLinewidth*Vt()),Zt.setMode(W.LINES)):Zt.setMode(W.TRIANGLES);else if(ee.isLine){let En=j.linewidth;En===void 0&&(En=1),Ce.setLineWidth(En*Vt()),ee.isLineSegments?Zt.setMode(W.LINES):ee.isLineLoop?Zt.setMode(W.LINE_LOOP):Zt.setMode(W.LINE_STRIP)}else ee.isPoints?Zt.setMode(W.POINTS):ee.isSprite&&Zt.setMode(W.TRIANGLES);if(ee.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let En=ee._multiDrawStarts,st=ee._multiDrawCounts,Qt=ee._multiDrawCount,kt=Je?A.get(Je).bytesPerElement:1,pi=gt.get(j).currentProgram.getUniforms();for(let bn=0;bn<Qt;bn++)pi.setValue(W,"_gl_DrawID",bn),Zt.render(En[bn]/kt,st[bn])}else if(ee.isInstancedMesh)Zt.renderInstances(at,hn,ee.count);else if(re.isInstancedBufferGeometry){let En=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,st=Math.min(re.instanceCount,En);Zt.renderInstances(at,hn,st)}else Zt.render(at,hn)};function vs(E,V,re,j){Z!==null&&E.isNodeMaterial&&Z.setObject(j,E),Pe===!0&&fe.setState(E,re,!1),E.transparent===!0&&E.side===Kn&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,Bn(E,V,j),E.side=Zi,E.needsUpdate=!0,Bn(E,V,j),E.side=Kn):Bn(E,V,j)}this.compile=function(E,V,re=null){re===null&&(re=E),Z!==null&&Z.renderStart(E,V,re),w=ue.get(re),w.init(V),T.push(w),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),E!==re&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),Z!==null&&Z.updateLights(w.state.lightsArray),et=this.localClippingEnabled,Pe=fe.init(this.clippingPlanes,et),Pe===!0&&fe.setGlobalState(this.clippingPlanes,V),Z!==null&&we.render(w.state.shadowsArray,re,V);let j=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ke=ee.material;if(ke)if(Array.isArray(ke))for(let it=0;it<ke.length;it++){let Fe=ke[it];vs(Fe,re,V,ee),j.add(Fe)}else vs(ke,re,V,ee),j.add(ke)}),w=T.pop(),Z!==null&&Z.renderEnd(),j},this.compileAsync=function(E,V,re=null){let j=this.compile(E,V,re);return new Promise(ee=>{function ke(){if(j.forEach(function(it){let Je=gt.get(it).currentProgram;(Je===void 0||Je.isReady())&&j.delete(it)}),j.size===0){ee(E);return}setTimeout(ke,10)}mt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ri=null;function Qi(E){ri&&ri(E)}function ys(){On.stop()}function Sn(){On.start()}let On=new Rx;On.setAnimationLoop(Qi),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(E){ri=E,ve.setAnimationLoop(E),E===null?On.stop():On.start()},ve.addEventListener("sessionstart",ys),ve.addEventListener("sessionend",Sn),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Z!==null&&Z.renderStart(E,V);let re=ve.enabled===!0&&ve.isPresenting===!0,j=F!==null&&(_e===null||re)&&F.begin(I,_e);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,V,_e),w=ue.get(E,T.length),w.init(V),w.state.textureUnits=Mt.getTextureUnits(),T.push(w),ze.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ne.setFromArrayCamera(V):xe.setFromProjectionMatrix(ze,ci,V.reversedDepth),et=this.localClippingEnabled,Pe=fe.init(this.clippingPlanes,et),R=Ie.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let it=I.xr.getDepthSensingMesh();it!==null&&Qn(it,V,-1/0,I.sortObjects)}Qn(E,V,0,I.sortObjects),R.finish(),Z!==null&&Z.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(ft,sn),Et=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Et&&nt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&fe.beginShadows();let ee=w.state.shadowsArray;if(we.render(ee,E,V),Pe===!0&&fe.endShadows(),(j&&F.hasRenderPass())===!1){let it=R.opaque,Fe=R.transmissive;if(w.setupLights(),V.isArrayCamera){let Je=V.cameras;if(Fe.length>0)for(let ct=0,St=Je.length;ct<St;ct++){let zt=Je[ct];es(it,Fe,E,zt)}Et&&nt.render(E);for(let ct=0,St=Je.length;ct<St;ct++){let zt=Je[ct];wo(R,E,zt,zt.viewport)}}else Fe.length>0&&es(it,Fe,E,V),Et&&nt.render(E),wo(R,E,V)}_e!==null&&Q===0&&(Mt.updateMultisampleRenderTarget(_e),Mt.updateRenderTargetMipmap(_e)),j&&F.end(I),E.isScene===!0&&E.onAfterRender(I,E,V),Ve.resetDefaultState(),J=-1,me=null,T.pop(),T.length>0?(w=T[T.length-1],Mt.setTextureUnits(w.state.textureUnits),Pe===!0&&fe.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,Z!==null&&Z.renderEnd()};function Qn(E,V,re,j){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let it=V.isArrayCamera?Ne:xe;if(!E.frustumCulled||E.intersectsFrustum(it)){j&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ze);let Fe=Me.update(E),Je=E.material;Je.visible&&R.push(E,Fe,Je,re,Ze.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let it=V.isArrayCamera?Ne:xe;if(!E.frustumCulled||E.intersectsFrustum(it)){let Fe=Me.update(E),Je=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ze.copy(Fe.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(ze)),Array.isArray(Je)){let ct=Fe.groups;for(let St=0,zt=ct.length;St<zt;St++){let at=ct[St],Ot=Je[at.materialIndex];Ot&&Ot.visible&&R.push(E,Fe,Ot,re,Ze.z,at,V)}}else Je.visible&&R.push(E,Fe,Je,re,Ze.z,null,V)}}}let ke=E.children;for(let it=0,Fe=ke.length;it<Fe;it++)Qn(ke[it],V,re,j)}function wo(E,V,re,j){let{opaque:ee,transmissive:ke,transparent:it}=E;w.setupLightsView(re),Pe===!0&&fe.setGlobalState(I.clippingPlanes,re),j&&Ce.viewport(Be.copy(j)),ee.length>0&&ts(ee,V,re),ke.length>0&&ts(ke,V,re),it.length>0&&ts(it,V,re),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function es(E,V,re,j){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let at=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Jn(1,1,{generateMipmaps:!0,type:at?Di:si,minFilter:Li,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let ke=w.state.transmissionRenderTarget[j.id],it=j.viewport||Be;ke.setSize(it.z*I.transmissionResolutionScale,it.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),Je=I.getActiveCubeFace(),ct=I.getActiveMipmapLevel();I.setRenderTarget(ke),I.getClearColor(de),qe=I.getClearAlpha(),qe<1&&I.setClearColor(16777215,.5),I.clear(),Et&&nt.render(re);let St=I.toneMapping;I.toneMapping=Ji;let zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),Pe===!0&&fe.setGlobalState(I.clippingPlanes,j),ts(E,re,j),Mt.updateMultisampleRenderTarget(ke),Mt.updateRenderTargetMipmap(ke),mt.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ot=0,hn=V.length;Ot<hn;Ot++){let Ht=V[Ot],{object:Zt,geometry:En,material:st,group:Qt}=Ht;if(st.side===Kn&&Zt.layers.test(j.layers)){let kt=st.side;st.side=Fn,st.needsUpdate=!0,th(Zt,re,j,En,st,Qt),st.side=kt,st.needsUpdate=!0,at=!0}}at===!0&&(Mt.updateMultisampleRenderTarget(ke),Mt.updateRenderTargetMipmap(ke))}I.setRenderTarget(Fe,Je,ct),I.setClearColor(de,qe),zt!==void 0&&(j.viewport=zt),I.toneMapping=St}function ts(E,V,re){let j=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,ke=E.length;ee<ke;ee++){let it=E[ee],{object:Fe,geometry:Je,group:ct}=it,St=it.material;St.allowOverride===!0&&j!==null&&(St=j),Fe.layers.test(re.layers)&&th(Fe,V,re,Je,St,ct)}}function th(E,V,re,j,ee,ke){Z!==null&&ee.isNodeMaterial&&Z.setObject(E,ee),E.onBeforeRender(I,V,re,j,ee,ke),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(I,V,re,j,E,ke),ee.transparent===!0&&ee.side===Kn&&ee.forceSinglePass===!1?(ee.side=Fn,ee.needsUpdate=!0,I.renderBufferDirect(re,V,j,ee,E,ke),ee.side=Zi,ee.needsUpdate=!0,I.renderBufferDirect(re,V,j,ee,E,ke),ee.side=Kn):I.renderBufferDirect(re,V,j,ee,E,ke),E.onAfterRender(I,V,re,j,ee,ke)}function Ms(E){let V=0;for(let re of E)re.texture!==null&&V++;return V}function Bn(E,V,re){V.isScene!==!0&&(V=xt);let j=gt.get(E),ee=w.state.lights,ke=w.state.shadowsArray,it=ee.state.version,Fe=pe.getParameters(E,ee.state,ke,V,re,w.state.lightProbeGridArray),Je=pe.getProgramCacheKey(Fe),ct=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let St=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=P.get(E.envMap||j.environment,St),j.envMapRotation=j.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,ct===void 0&&(E.addEventListener("dispose",Dt),ct=new Map,j.programs=ct,j.programVariants=new Map);let zt=ct.get(Je);if(zt!==void 0){if(j.currentProgram===zt&&j.lightsStateVersion===it)return Eo(E,Fe),zt}else Fe.uniforms=pe.getUniforms(E),Z!==null&&E.isNodeMaterial&&Z.build(E,re,Fe),E.onBeforeCompile(Fe,I),zt=pe.acquireProgram(Fe,Je),ct.set(Je,zt),j.uniforms=Fe.uniforms;let at=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(at.clippingPlanes=fe.uniform),Eo(E,Fe),j.needsLights=ih(E),j.lightsStateVersion=it,j.needsLights&&(at.ambientLightColor.value=ee.state.ambient,at.sunLights.value=ee.state.sun,at.sunLightShadows.value=ee.state.sunShadow,at.directionalLights.value=ee.state.directional,at.directionalLightShadows.value=ee.state.directionalShadow,at.spotLights.value=ee.state.spot,at.spotLightShadows.value=ee.state.spotShadow,at.rectAreaLights.value=ee.state.rectArea,at.ltc_1.value=ee.state.rectAreaLTC1,at.ltc_2.value=ee.state.rectAreaLTC2,at.pointLights.value=ee.state.point,at.pointLightShadows.value=ee.state.pointShadow,at.hemisphereLights.value=ee.state.hemi,at.sunShadowMatrix.value=ee.state.sunShadowMatrix,at.sunShadowCascade.value=ee.state.sunShadowCascade,at.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,at.spotLightMatrix.value=ee.state.spotLightMatrix,at.spotLightMap.value=ee.state.spotLightMap,at.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=Ms(w.state.lightProbeGridArray),j.currentProgram=zt,j.uniformsList=null,zt}function Ss(E,V,re,j,ee){let ke=gt.get(E),it=ke.currentProgram.id+","+j+","+ee,Fe=ke.programVariants.get(it);return Fe===void 0?(Fe=Bn(E,V,re),ke.programVariants.set(it,Fe)):(ke.currentProgram=Fe,ke.uniformsList=null,ke.outputColorSpace=j,ke.toneMapping=ee),Fe}function Ao(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=yo.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Eo(E,V){let re=gt.get(E);re.outputColorSpace=V.outputColorSpace,re.batching=V.batching,re.batchingColor=V.batchingColor,re.instancing=V.instancing,re.instancingColor=V.instancingColor,re.instancingMorph=V.instancingMorph,re.skinning=V.skinning,re.morphTargets=V.morphTargets,re.morphNormals=V.morphNormals,re.morphColors=V.morphColors,re.morphTargetsCount=V.morphTargetsCount,re.numClippingPlanes=V.numClippingPlanes,re.numIntersection=V.numClipIntersection,re.vertexAlphas=V.vertexAlphas,re.vertexTangents=V.vertexTangents,re.toneMapping=V.toneMapping}function nh(E,V,re,j,ee){V.isScene!==!0&&(V=xt),Mt.resetTextureUnits();let ke=V.fog,it=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Fe=_e===null?I.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Gt.workingColorSpace,Je=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ct=P.get(j.envMap||it,Je),St=j.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,zt=!!re.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),at=!!re.morphAttributes.position,Ot=!!re.morphAttributes.normal,hn=!!re.morphAttributes.color,Ht=Ji;j.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ht=I.toneMapping);let Zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,En=Zt!==void 0?Zt.length:0,st=gt.get(j),Qt=w.state.lights;if(Pe===!0&&(et===!0||E!==me)){let rn=E===me&&j.id===J;fe.setState(j,E,rn)}let kt=!1,pi=!1;j.version===st.__version?st.needsLights&&st.lightsStateVersion!==Qt.state.version||ee.isBatchedMesh&&st.batching===!1||!ee.isBatchedMesh&&st.batching===!0||ee.isBatchedMesh&&st.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&st.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&st.instancing===!1||!ee.isInstancedMesh&&st.instancing===!0||ee.isSkinnedMesh&&st.skinning===!1||!ee.isSkinnedMesh&&st.skinning===!0||ee.isInstancedMesh&&st.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&st.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&st.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&st.instancingMorph===!1&&ee.morphTexture!==null||st.envMap!==ct||j.fog===!0&&st.fog!==ke||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==fe.numPlanes||st.numIntersection!==fe.numIntersection)||st.vertexAlphas!==St||st.vertexTangents!==zt||st.morphTargets!==at||st.morphNormals!==Ot||st.morphColors!==hn||st.morphTargetsCount!==En||st.numLightProbeGrids!==Ms(w.state.lightProbeGridArray)?kt=!0:(st.outputColorSpace!==Fe||st.toneMapping!==Ht)&&(pi=!0):(kt=!0,st.__version=j.version);let bn=st.currentProgram;(kt===!0||pi===!0)&&(bn=pi===!0?Ss(j,V,ee,Fe,Ht):Bn(j,V,ee),Z&&j.isNodeMaterial&&Z.onUpdateProgram(j,bn,st));let or=!1,zn=!1,ns=!1,Wt=bn.getUniforms(),fn=st.uniforms;if(Ce.useProgram(bn.program)&&(or=!0,zn=!0,ns=!0),j.id!==J&&(J=j.id,zn=!0),or||me!==E){Ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Wt.setValue(W,"projectionMatrix",E.projectionMatrix),Wt.setValue(W,"viewMatrix",E.matrixWorldInverse);let dn=Wt.map.cameraPosition;dn!==void 0&&dn.setValue(W,At.setFromMatrixPosition(E.matrixWorld)),Kt.logarithmicDepthBuffer&&Wt.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Wt.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),me!==E&&(me=E,zn=!0,ns=!0)}if(st.needsLights&&(Qt.state.sunShadowMap.length>0&&Wt.setValue(W,"sunShadowMap",Qt.state.sunShadowMap,Mt),Qt.state.directionalShadowMap.length>0&&Wt.setValue(W,"directionalShadowMap",Qt.state.directionalShadowMap,Mt),Qt.state.spotShadowMap.length>0&&Wt.setValue(W,"spotShadowMap",Qt.state.spotShadowMap,Mt),Qt.state.pointShadowMap.length>0&&Wt.setValue(W,"pointShadowMap",Qt.state.pointShadowMap,Mt)),ee.isSkinnedMesh){Wt.setOptional(W,ee,"bindMatrix"),Wt.setOptional(W,ee,"bindMatrixInverse");let rn=ee.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Wt.setValue(W,"boneTexture",rn.boneTexture,Mt))}ee.isBatchedMesh&&(Wt.setOptional(W,ee,"batchingTexture"),Wt.setValue(W,"batchingTexture",ee._matricesTexture,Mt),Wt.setOptional(W,ee,"batchingIdTexture"),Wt.setValue(W,"batchingIdTexture",ee._indirectTexture,Mt),Wt.setOptional(W,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Wt.setValue(W,"batchingColorTexture",ee._colorsTexture,Mt));let ai=re.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&B.update(ee,re,bn),(zn||st.receiveShadow!==ee.receiveShadow)&&(st.receiveShadow=ee.receiveShadow,Wt.setValue(W,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(fn.envMapIntensity.value=V.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=$b()),zn){if(Wt.setValue(W,"toneMappingExposure",I.toneMappingExposure),st.needsLights&&ea(fn,ns),ke&&j.fog===!0&&ae.refreshFogUniforms(fn,ke),ae.refreshMaterialUniforms(fn,j,De,pt,w.state.transmissionRenderTarget[E.id]),st.needsLights&&st.numLightProbeGrids>0){let rn=M,dn=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(rn.textures[dn]=Wn.texture,rn.min[dn]=Wn.boundingBox.min,rn.max[dn]=Wn.boundingBox.max,rn.resolution[dn]=Wn.resolution,rn.intensity[dn]=Wn.intensity,dn++);for(let Wn in rn)rn[Wn].length=dn;fn.probesSH.value=rn.textures,fn.probesMin.value=rn.min,fn.probesMax.value=rn.max,fn.probesResolution.value=rn.resolution,fn.probesIntensity.value=rn.intensity}yo.upload(W,Ao(st),fn,Mt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(yo.upload(W,Ao(st),fn,Mt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Wt.setValue(W,"center",ee.center),Wt.setValue(W,"modelViewMatrix",ee.modelViewMatrix),Wt.setValue(W,"normalMatrix",ee.normalMatrix),Wt.setValue(W,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let rn=j.uniformsGroups;for(let dn=0,Wn=rn.length;dn<Wn;dn++){let Ro=rn[dn];Ye.update(Ro,bn),Ye.bind(Ro,bn)}}return bn}function ea(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function ih(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(E,V,re){let j=gt.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),gt.get(E.texture).__webglTexture=V,gt.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:re,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let re=gt.get(E);re.__webglFramebuffer=V,re.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,re=0){_e=E,ce=V,Q=re;let j=null,ee=!1,ke=!1;if(E){let Fe=gt.get(E);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Fe.__webglFramebuffer),Be.copy(E.viewport),Qe.copy(E.scissor),wt=E.scissorTest,Ce.viewport(Be),Ce.scissor(Qe),Ce.setScissorTest(wt),J=-1;return}else if(Fe.__webglFramebuffer===void 0)Mt.setupRenderTarget(E);else if(Fe.__hasExternalTextures)Mt.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let St=E.depthTexture;if(Fe.__boundDepthTexture!==St){if(St!==null&&gt.has(St)&&(E.width!==St.image.width||E.height!==St.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(E)}}let Je=E.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ke=!0);let ct=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ct[V])?j=ct[V][re]:j=ct[V],ee=!0):E.samples>0&&Mt.useMultisampledRTT(E)===!1?j=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(ct)?j=ct[re]:j=ct,Be.copy(E.viewport),Qe.copy(E.scissor),wt=E.scissorTest}else Be.copy(ut).multiplyScalar(De).round(),Qe.copy(It).multiplyScalar(De).round(),wt=vt;if(re!==0&&(j=X),Ce.bindFramebuffer(W.FRAMEBUFFER,j)&&Ce.drawBuffers(E,j),Ce.viewport(Be),Ce.scissor(Qe),Ce.setScissorTest(wt),ee){let Fe=gt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,re)}else if(ke){let Fe=V;for(let Je=0;Je<E.textures.length;Je++){let ct=gt.get(E.textures[Je]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Je,ct.__webglTexture,re,Fe)}}else if(E!==null&&re!==0){let Fe=gt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,re)}J=-1};function ta(E){let V=gt.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=Kt.textureFormatReadable(E.format),V.__typeReadable=Kt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,re,j,ee,ke,it,Fe=0){if(!(E&&E.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&it!==void 0&&(Je=Je[it]),Array.isArray(Je)&&(Je=Je[0]),Je){let ct=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je);try{let St=E.textures[Fe],zt=St.format,at=St.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let Ot=ta(St);if(Ot.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-j&&re>=0&&re<=E.height-ee&&W.readPixels(V,re,j,ee,Ee.convert(zt),Ee.convert(at),ke)}finally{Ce.bindFramebuffer(W.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(E,V,re,j,ee,ke,it,Fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&it!==void 0&&(Je=Je[it]),Array.isArray(Je)&&(Je=Je[0]),Je)if(V>=0&&V<=E.width-j&&re>=0&&re<=E.height-ee){let ct=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je);let St=E.textures[Fe],zt=St.format,at=St.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let Ot=ta(St);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,hn),W.bufferData(W.PIXEL_PACK_BUFFER,ke.byteLength,W.STREAM_READ),W.readPixels(V,re,j,ee,Ee.convert(zt),Ee.convert(at),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(W.READ_FRAMEBUFFER,ct);let Ht=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Jg(W,Ht,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,hn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ke),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(hn),W.deleteSync(Ht),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,re=0){let j=Math.pow(2,-re),ee=Math.floor(E.image.width*j),ke=Math.floor(E.image.height*j),it=V!==null?V.x:0,Fe=V!==null?V.y:0;Mt.setTexture2D(E,0),Ce.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,it,Fe,ee,ke),Ce.unbindTexture()},this.copyTextureToTexture=function(E,V,re=null,j=null,ee=0,ke=0){let it,Fe,Je,ct,St,zt,at,Ot,hn,Ht=E.isCompressedTexture?E.mipmaps[ke]:E.image;if(re!==null)it=re.max.x-re.min.x,Fe=re.max.y-re.min.y,Je=re.isBox3?re.max.z-re.min.z:1,ct=re.min.x,St=re.min.y,zt=re.isBox3?re.min.z:0;else{let Wt=Math.pow(2,-ee);it=Math.floor(E.width*Wt),Fe=Math.floor(E.height*Wt),E.isDataArrayTexture?Je=Ht.depth:E.isData3DTexture?Je=Math.floor(Ht.depth*Wt):Je=1,ct=0,St=0,zt=0}j!==null?(at=j.x,Ot=j.y,hn=j.z):(at=0,Ot=0,hn=0);let Zt=Ee.convert(V.format),En=Ee.convert(V.type),st;V.isData3DTexture?(Mt.setTexture3D(V,0),st=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Mt.setTexture2DArray(V,0),st=W.TEXTURE_2D_ARRAY):(Mt.setTexture2D(V,0),st=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let Qt=Ce.getParameter(W.UNPACK_ROW_LENGTH),kt=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),pi=Ce.getParameter(W.UNPACK_SKIP_PIXELS),bn=Ce.getParameter(W.UNPACK_SKIP_ROWS),or=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Ht.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ht.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,ct),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,St),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,zt);let zn=E.isDataArrayTexture||E.isData3DTexture,ns=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Wt=gt.get(E),fn=gt.get(V),ai=gt.get(Wt.__renderTarget),rn=gt.get(fn.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let dn=0;dn<Je;dn++)zn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,ee,zt+dn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,gt.get(V).__webglTexture,ke,hn+dn)),W.blitFramebuffer(ct,St,ct+it,St+Fe,at,Ot,at+it,Ot+Fe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||gt.has(E)){let Wt=gt.get(E),fn=gt.get(V);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,$),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,te);for(let ai=0;ai<Je;ai++)zn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Wt.__webglTexture,ee,zt+ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Wt.__webglTexture,ee),ns?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fn.__webglTexture,ke,hn+ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fn.__webglTexture,ke),ee!==0?W.blitFramebuffer(ct,St,ct+it,St+Fe,at,Ot,at+it,Ot+Fe,W.COLOR_BUFFER_BIT,W.NEAREST):ns?W.copyTexSubImage3D(st,ke,at,Ot,hn+ai,ct,St,it,Fe):W.copyTexSubImage2D(st,ke,at,Ot,ct,St,it,Fe);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ns?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(st,ke,at,Ot,hn,it,Fe,Je,Zt,En,Ht.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(st,ke,at,Ot,hn,Ht.width,Ht.height,Je,Zt,Ht.data):W.texSubImage3D(st,ke,at,Ot,hn,it,Fe,Je,Zt,En,Ht):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ke,at,Ot,it,Fe,Zt,En,Ht.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ke,at,Ot,Ht.width,Ht.height,Zt,Ht.data):W.texSubImage2D(W.TEXTURE_2D,ke,at,Ot,it,Fe,Zt,En,Ht);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Qt),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,kt),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,pi),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,bn),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,or),ke===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(st),Ce.unbindTexture()},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&Mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Mt.setTextureCube(E,0):E.isData3DTexture?Mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Mt.setTexture2DArray(E,0):Mt.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){ce=0,Q=0,_e=null,Ce.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};function Kr(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new Mi(n);return i.colorSpace=un,i.anisotropy=4,i}function kx(s,e,t){return Kr(256,256,(n,i,r)=>{let a=t?11:8,o=t?6:2;n.fillStyle=s?"#556365":"#97988e",n.fillRect(0,0,i,r);for(let c=0;c<a;c++)for(let h=0;h<o;h++){let f=(s?98:e?182:203)+(h*7+c*3)%13;n.fillStyle="rgb("+[f+(e?-8:8),f+(e?5:1),f+(e?6:-13)].join(",")+")",n.fillRect(h*i/o+1,c*r/a+1,i/o-2,r/a-2),n.fillStyle="rgba(255,255,255,.24)",n.fillRect(h*i/o+1,c*r/a+1,i/o-2,1)}let l=705;for(let c=0;c<4e3;c++)l=l*1664525+1013904223>>>0,n.fillStyle=c%2?"#ffffff13":"#282c3012",n.fillRect(l%256,(l>>>12)%256,1.6,1);if(t){let c=n.createLinearGradient(0,0,0,r);c.addColorStop(0,"#fff7d845"),c.addColorStop(.13,"#fff6e10b"),c.addColorStop(.27,"#28334a41"),c.addColorStop(.68,"#25314a67"),c.addColorStop(.85,"#2737494c"),c.addColorStop(1,"#17233499"),n.fillStyle=c,n.fillRect(0,0,i,r)}})}function nm(s,e,t){return Kr(1024,256,(n,i,r)=>{let a=e?"#007e80":"#c45d2e",o=e?"01":"02",l=(c,h,f,u,d,p=600)=>{n.fillStyle=d,n.font=p+" "+u+"px system-ui",n.fillText(c,h,f)};if(t==="exit"){n.fillStyle="#232c31",n.fillRect(0,0,i,r),n.fillStyle="#ffcf4d",n.fillRect(16,22,310,209),l("\u2191  \u51FA\u53E3",40,154,82,"#1d2426"),l(e?"\u3075\u982D\u65B9\u9762":"\u6D77\u5CB8\u901A\u308A\u65B9\u9762",365,128,70,"#fff"),l(e?"Pier  /  Exit B":"Kaigan-dori  /  Exit A",371,200,38,"#d9e2e3");return}n.fillStyle="#f6f5ec",n.fillRect(0,0,i,r),n.fillStyle=a,n.fillRect(0,184,i,14),n.strokeStyle=a,n.lineWidth=13,n.beginPath(),n.arc(102,98,66,0,Math.PI*2),n.stroke(),n.textAlign="center",l(o,102,120,59,"#233642"),n.textAlign="left",l(s,211,113,86,"#27363a"),l(e?"Shibaura-futo":"Kaigan-dori",216,166,39,"#4e5857"),l(e?"\u6E7E\u5CB8\u7DDA":"\u2190  \u829D\u6D66\u3075\u982D",26,239,32,"#384740"),n.textAlign="right",l(e?"\u6D77\u5CB8\u901A\u308A  \u2192":"\u7D42\u70B9",998,239,32,"#384740")})}function Gx(){return Kr(256,128,(s,e,t)=>{s.fillStyle="#777c79",s.fillRect(0,0,e,t);for(let n=0;n<4;n++){s.fillStyle=n%2?"#a6aba4":"#9da49e",s.fillRect(n*64+2,2,60,t-4);for(let i=0;i<8;i++)s.fillStyle="#7b827b",s.fillRect(n*64+7+i*7,12,2,103)}})}function Vx(s){return Kr(768,224,(e,t,n)=>{e.fillStyle="#25343a",e.fillRect(0,0,t,n),e.fillStyle="#f1f2e6",e.font="bold 30px system-ui",e.fillText("1  \u306E\u308A\u3070\u3000\u3000\u5217\u8ECA\u6848\u5185",22,39),e.fillStyle="#0d191a",e.fillRect(9,56,750,158);let i=s?["\u6D77\u5CB8\u901A\u308A","\u7D42\u70B9"]:["\u7D42\u70B9","\u3054\u4E57\u8ECA\u3042\u308A\u304C\u3068\u3046"];for(let r=0;r<2;r++){let a=111+r*74;e.fillStyle=r?"#b7c7ac":"#89dca8",e.font="bold 36px system-ui",e.fillText(r?"\u3054\u6848\u5185":"\u884C\u3000\u5148",28,a),e.fillStyle="#ffd577",e.fillText(i[r],203,a)}e.fillStyle="#dae3dc",e.font="25px system-ui",e.fillText("\u6E7E\u5CB8\u7DDA",622,111)})}function Hx(){return Kr(64,64,(s,e,t)=>{s.fillStyle="#c89f45",s.fillRect(0,0,e,t),s.fillStyle="#e7bc48",s.fillRect(1,1,62,62);for(let n=8;n<64;n+=16)for(let i=8;i<64;i+=16)s.fillStyle="#b78835",s.beginPath(),s.arc(n+1,i+1,4,0,Math.PI*2),s.fill(),s.fillStyle="#faD566",s.beginPath(),s.arc(n,i,3.5,0,Math.PI*2),s.fill()})}function Wx(){return Kr(128,64,s=>{s.scale(64,32),s.translate(1,1);let e=s.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,"rgba(32,34,33,.55)"),e.addColorStop(.65,"rgba(28,32,32,.27)"),e.addColorStop(1,"rgba(25,29,28,0)"),s.fillStyle=e,s.fillRect(-1,-1,2,2)})}function Xx(){return Kr(320,512,s=>{s.fillStyle="#e7edef",s.fillRect(0,0,320,512),s.fillStyle="#185b70",s.fillRect(9,9,302,49),s.fillStyle="#fff",s.font="bold 25px system-ui",s.fillText("DRINK STAND",23,43),s.fillStyle="#26434c",s.fillRect(12,68,244,283);let e=["#a5cfa1","#80c3e0","#eea264","#d1c598","#cc7771","#83b1a3"];for(let t=0;t<3;t++)for(let n=0;n<6;n++){let i=21+n*39,r=84+t*92;s.fillStyle="#cbd8cd",s.fillRect(i+7,r,12,7),s.fillStyle=e[(n+t*2)%6],s.fillRect(i+3,r+7,22,42),s.fillStyle="#fff4cd",s.fillRect(i+3,r+27,22,9),s.fillStyle="#c4d4d5",s.fillRect(i-2,r+51,38,5),s.fillStyle="#9fe1e4",s.fillRect(i+4,r+58,21,5)}s.fillStyle="#2d434a",s.fillRect(264,202,43,91),s.fillStyle="#a7e6db",s.fillRect(270,212,31,19),s.fillStyle="#6c797a",s.fillRect(29,395,210,61),s.fillStyle="#273334",s.fillRect(38,402,192,43)})}function Kb(s){s.deleteAttribute("uv");let e=["position","normal"],t=e.map(l=>s.getAttribute(l)),n=t[0].count;if(n>65535||s.index)return;let i=t.map(l=>new Uint32Array(l.array.buffer,l.array.byteOffset,l.array.length)),r=new Map,a=[],o=new Uint16Array(n);for(let l=0;l<n;l++){let c=l*3,[h,f]=i,u=[h[c],h[c+1],h[c+2],f[c],f[c+1],f[c+2]].join(","),d=r.get(u);d===void 0&&(d=a.length,r.set(u,d),a.push(l)),o[l]=d}a.length*24+o.byteLength>=n*24||(t.forEach((l,c)=>{let h=l.itemSize,f=new Float32Array(a.length*h);a.forEach((u,d)=>{for(let p=0;p<h;p++)f[d*h+p]=l.array[u*h+p]}),s.setAttribute(e[c],new Ft(f,h))}),s.setIndex(new Ft(o,1)))}var ji=new fs;ji.moveTo(-.27,.01);ji.quadraticCurveTo(-.32,.1,-.23,.11);ji.quadraticCurveTo(.01,.065,.15,.09);ji.quadraticCurveTo(.2,.09,.205,.18);ji.lineTo(.275,.64);ji.quadraticCurveTo(.29,.71,.34,.68);ji.lineTo(.267,.15);ji.quadraticCurveTo(.25,.032,.16,.025);ji.lineTo(-.24,-.01);ji.closePath();var Zc=new Fr(ji,{depth:.49,bevelEnabled:!0,bevelSegments:1,bevelSize:.021,bevelThickness:.024,curveSegments:4});Zc.translate(0,0,-.245);Zc.rotateY(Math.PI/2);Kb(Zc);var Qb=["#96aeb4","#d2cabc","#d5cabb","#baafa4","#d8cec0","#a6b2bb"],e2=["#688998","#8da7b0","#607989","#a3b5bb","#748f9b","#b2bfc0"],im;function t2(s){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");function n(a,o,l,c,h){t.fillStyle=a,t.fillRect(o,l,c,h)}let i=[[0,5,14],[2,8,13],[2,4,9,12],[6,13],[1,8,10],[3,5,12],[]];for(let a=0;a<8;a++){t.save(),t.translate(a%4*128,Math.floor(a/4)*128),n(Qb[a]||"#afb7b8",0,0,128,128);for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=l*32,h=o*32;if(a===7){n("#a4aeb0",c,h,32,1),n("#bdc3c1",c,h,1,32);continue}if(a===4){n("#c3cccc",c,h,32,32);for(let R=0;R<32;R+=4)n("#abb6b9",c+R,h,1,32);n("#83969e",c,h,32,3),n("#466779",c,h+5,32,7);for(let R=0;R<32;R+=8)n("#a6bdc1",c+R,h+5,1,7);n("#e2e3db",c,h+13,32,1),n("#9dadae",c,h+30,32,2);continue}let f=(o*11+l*7+a+o*l)%17,u=[1,2,4,5,3,1,1][a],d=[1,5,3,5,2,2,1][a],p=32-2*u,g=[28,17,24,19,25,26,29][a],m=c+u,x=h+d,y=a===0||a===5,S=i[a].includes(o*4+l);n("#495862",m,x,p,g);let M=t.createLinearGradient(0,x,0,x+g);if(M.addColorStop(0,S?"#e49b58":y?"#7494ac":"#536b77"),M.addColorStop(.32,S?"#ffe0a1":y?"#adc8d5":e2[f%6]),M.addColorStop(1,S?"#cf9160":y?"#3a596e":"#3c545e"),t.fillStyle=M,t.fillRect(m+1,x+1,p-2,g-2),n("#172e424a",m+1,x+1,p-2,2),n("#ffffff49",m+1,x+g-1,p-1,1),f%4===1&&!S){let R=4+f%7;n("#d7cab6",m+1,x+1,p-2,R);for(let w=2;w<R;w+=2)n("#8c827b80",m+1,x+w,p-2,1)}if(S?(n("#fff6cb",m+3,x+4,p-7,1),n("#7a4b3977",m+2,x+g-6,6,5),n("#66463c99",m+p-8,x+g-9,4,8)):y&&(n("#2c425633",m+1,x+g-9,9,8),n("#21374733",m+10,x+g-6,8,5)),!y&&a!==6&&f%4!==1&&f%3!==0){let R=2+f%5,w=2+f*3%5;for(let[_,T]of[[m+1,R],[m+p-1-w,w]]){n(S?"#b17a52ba":"#d6d5cb99",_,x+1,T,g-2);for(let F=1;F<T;F+=2)n("#382e3844",_+F,x+2,1,g-3)}}if(n("#192c404d",m+1,x+1,2,g-2),n("#1d2b393f",m+1,x+1,p-2,1),n("#f7f6dc4a",m+p-2,x+2,1,g-3),n(y?"#486374":"#798384",c+15,x+1,1,g-2),n("#e5e9dc9e",c+16,x+1,1,g-2),a===2)n("#546470",c,h+19,32,11),n("#93adb3",c+1,h+20,30,8),n("#e6e7d9",c,h+18,32,2),n("#707f85",c+15,h+20,1,8),n("#d8d1bc",c,h+29,32,3),(o+l*3)%5===0&&(n("#8e7859",c+2,h+15,9,4),n("#62805b",c+3,h+12,7,4));else if(a===6)if(n("#2a4755",c+1,h+7,31,2),n("#ffe8b6",c+3,h+4,26,1),(l+o)%4===0)n("#38464b",c+3,h+9,26,21),n("#7f9b9d",c+5,h+10,22,19),n("#3f535b",c+15,h+9,2,21),n("#dce3dd",c+12,h+17,1,5),n("#dce3dd",c+19,h+17,1,5);else{n("#304654",c+1,h+24,30,6),n("#d0ad80",c+1,h+23,30,1);for(let R=0;R<3;R++){let w=3+(R*3+f)%7;n(["#e7c595","#869990","#cf9878"][(f+R)%3],c+3+R*9,h+23-w,6,w)}}else y?(n("#cad7da",c,h,2,32),n("#496578",c,h+28,32,4),n("#a6bcc9",c,h+28,32,1)):(n("#f1e7d9",m-1,x+g,p+2,1),n("#71695e66",m-1,x+g+1,p+2,2),n("#968f8190",c,h+31,32,1))}if(a===7){n("#959e9d",0,0,128,128),n("#d6d7cf",2,2,124,124),n("#b7bab3",4,4,120,120);for(let o=19;o<123;o+=19)n("#adb1ac",o,5,1,117);n("#8a9390",10,11,33,22),n("#d2d2c5",9,9,31,19),n("#737e82",42,18,49,2),n("#737e82",89,19,2,63),n("#e3e4dc",42,17,48,1),n("#e3e4dc",88,19,1,61);for(let o of[76,90]){n("#9a9f9a",o+2,82,12,24),n("#d0d1c9",o,80,12,24);for(let l=83;l<102;l+=3)n("#9ca6a4",o+2,l,8,1)}}t.restore()}let r=new s.CanvasTexture(e);return r.colorSpace=s.SRGBColorSpace,r}function qx(s){if(im)return im;let e=new s.MeshStandardMaterial({map:t2(s),roughness:.79}),t={value:0},n,i=null;return e.onBeforeRender=(r,a)=>{(!n||n.parent!==a)&&(n=a.children.find(l=>l.isDirectionalLight));let o=n?.color;if(o&&o.r-o.b>.5){let l=performance.now();i??=l,t.value=Math.min(1,(l-i)/14e3)}else i=null,t.value=o&&o.b>o.r?1:0},e.onBeforeCompile=r=>{r.uniforms.urbanEvening=t,r.vertexShader=`attribute vec4 urbanTile;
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
    `)},im=e,e}var n2=[["#e2eff8","#e4f3ec","#bcd5e2","#eae5db"],["#f0e6d6","#d8e4ec","#ede8e3","#e7cbb2"],["#faf1df","#ead0bc","#e1e6ea","#d5c4b3"],["#f9e7cf","#cfb2a3","#d7e2db","#f1efe2"],["#dce9ea","#ebeadf","#d2e0f0","#d7d5c9"]],sm=(s,e)=>n2[s][e>>>5&3];function rm(s,e){let{w:t,h:n,d:i,kind:r,near:a,seed:o}=s,l=sm(r,o);if(!a){e(0,0,0,t,n,i,r,l);return}let c=Math.min(n*.34,r===0?5.2:3.9),h=r===0&&o%3!==0,f=h?n*.82:n,u=h?t*.85:t,d=h?i*.85:i;if(e(0,0,0,t*.958,c,i*.958,r===4?4:6,l),e(0,c,0,t,f-c,i,r,l),h&&e(0,f,0,u,n-f,d,r,l),e(0,n,0,u,.34,d,7,r===0?"#587481":r===4?"#557887":"#d2c9b8"),r===3||r===4){let g=["#277374","#a25743","#485675","#c28c56"][o%4];e(0,c-.31,0,t*1.012,.39,i*1.012,7,g)}if(r===2){let g=t>i;e(g?-t*.31:0,c,g?0:-i*.31,g?Math.min(3,t*.18):t*1.012,n-c+.85,g?i*1.012:Math.min(3,i*.18),7,"#b2aaa0")}if(r===0){let g=Math.max(1,Math.round((f-c)/3.85)),m=o%2?"#b1c6d1":"#647c8a";for(let x=3+o%3;x<g;x+=4)e(0,c+(f-c)*x/g-.19,0,t+.34,.37,i+.34,7,m);h&&(e(0,f,.457*i,t*.83,.63,.048*i,7,"#57774c"),e(.458*t,f,0,.048*t,.61,i*.86,7,"#6e8753"));for(let x of[-1,1])e(x*u*.441,n+.34,0,.4,1.17,d*.875,7,"#8297a0");o%2&&(e(.18*u,n+.34,0,.25,6,.25,7,"#bec6c7"),e(.18*u,n+6.34,0,.34,.54,.34,7,"#ff5c31"))}if(r===2||r===1){let g=Math.max(1,Math.round((n-c)/(r===2?3.25:3.85)));for(let m=r===2?1:3;m<g;m+=r===2?1:3)e(0,c+(n-c)*m/g-.15,0,t+.52,.22,i+.52,7,r===2?"#ede8db":"#97a1a6");if(r===1&&o%2===0)for(let m of[-1,1])e(m*t*.435,c,0,.52,n-c+.68,i+.31,7,"#ddd3c5")}if(r!==4&&t>10&&i>9){for(let g of[-1,1])e(0,n+.34,g*(d-.27)/2,u,.44,.235,7,"#cccbc1");o%4===0&&e(u*.21,n+.36,-d*.25,u*.32,.52,d*.23,7,"#648457")}if(r===4&&t>25&&i>18)for(let g of[-1,1])e(0,n+.34,g*i*.25,t*.76,.34,i*.115,7,"#758796");if(r!==4&&t>14&&i>10&&o%3===1)for(let g=0;g<3;g++)e(u*.21,n+.91+g*.6,d*.15,u*(.35-g*.075),.59,d*(.23-g*.05),7,"#638282");else if(o%3===2&&t>11&&i>9){for(let g of[-1,1])e(g*u*.21,n+.47,-d*.15,.34,Math.min(4,n*.16),.34,7,"#849fa3");e(0,n+.45+Math.min(4,n*.16),-d*.15,u*.54,.36,d*.32,7,"#4d777e")}r!==4&&e(-u*.19,n+.34,-d*.14,u*.29,Math.min(3.5,n*.09),d*.27,7,"#c3c8c5"),n>24&&t>9&&i>9&&e(u*.17,n+.34,d*.19,Math.min(4,u*.22),1.16,Math.min(3,d*.25),7,"#8d999f")}var Kc=new Set,am=[],om=!1,Kx=0,dm=0;function pm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length;Kc.size&&Kc.clear(),Kx=dm=0;let r=jx(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o=0,l=0,c=0;if(n&&(r=l2(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}for(Yx(r,a,o,l,c);am.length;)Yx(am.pop(),a,o,l,c);return a}function jx(s,e,t,n,i){let r=null,a=M2(s,e,t,n);if(Kx+=i?Math.abs(a):-Math.abs(a),i===a>0)for(let o=e;o<t;o+=n)r=$x(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$x(o/n|0,s[o],s[o+1],r);return r&&jc(r,r.next)&&(eh(r),r=r.next),r}function Qr(s,e=s){let t=e===s,n=s,i;do i=!1,n!==n.next&&(Kc.size===0||!Kc.has(n))&&(jc(n,n.next)||mn(n.prev,n,n.next)===0)?((t||n===e)&&(e=n.prev),om=!0,eh(n),n=n.prev,i=!0):(t||n!==e)&&(n=n.next,i=!t);while(i||n!==e);return e}function Yx(s,e,t,n,i){i&&m2(s,t,n,i);let r=s,a=!1,o=i?i2(s):!1,l=0;for(;s.prev!==s.next;){let c=s.prev,h=s.next,f=mn(c,s,h);if(f<0&&(o||(i?r2(s,t,n,i):s2(s)))){e.push(c.i,s.i,h.i),l-=f,eh(s),s=h,r=h;continue}if(o=!1,s=h,s===r){if(om=!1,s=Qr(s),om){r=s;continue}if(!a){s=a2(s,e),r=s,a=!0;continue}o2(s);break}}dm+=l}function i2(s){let e=s;do{if(mn(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==s);return!0}function s2(s){let e=s.prev,t=s,n=s.next,i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&!(i===p.x&&o===p.y)&&Yf(i,o,r,l,a,c,p.x,p.y)&&mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function r2(s,e,t,n){let i=s.prev,r=s,a=s.next,o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),g=Math.max(o,l,c),m=Math.max(h,f,u),x=um(d,p,e,t,n),y=um(g,m,e,t,n),S=s.prevZ;for(;S&&S.z>=x;){if(S.x>=d&&S.x<=g&&S.y>=p&&S.y<=m&&S!==a&&!(o===S.x&&h===S.y)&&Yf(o,h,l,f,c,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}let M=s.nextZ;for(;M&&M.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==a&&!(o===M.x&&h===M.y)&&Yf(o,h,l,f,c,u,M.x,M.y)&&mn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function a2(s,e){let t=s,n=!1;do{let i=t.prev,r=t.next.next;t_(i,t,t.next,r,!1)&&Qc(i,r)&&Qc(r,i)&&(e.push(i.i,t.i,r.i),dm+=Math.abs(mn(i,t,r)),eh(t),eh(t.next),t=s=r,n=!0),t=t.next}while(t!==s);return n?Qr(t):t}function o2(s){let e=s;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&_2(e,t)){let n=n_(e,t);e=Qr(e,e.next),n=Qr(n,n.next),am.push(n,e);return}t=t.next}e=e.next}while(e!==s)}var lm=!1;function l2(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=jx(s,o,l,n,!1);c===c.next&&Kc.add(c),i.push(x2(c))}i.sort(c2),u2(s.length/n,e.length),e_(t,t),lm=!0;for(let r=0;r<i.length;r++)t=h2(i[r],t);return lm=!1,Qr(t)}function c2(s,e){return s.x-e.x||s.y-e.y||(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)}function h2(s,e){let t=d2(s,e);if(!t)return e;let n=n_(t,s),i=n.next;e_(t,i.next),Qr(n.prev,n);let r=t.prev;return mn(r,t,s)===0&&(r.x-t.x)*(s.x-t.x)+(r.y-t.y)*(s.y-t.y)<0?t:Qr(t,t.next)}var Qx=16,Mn=new Float64Array(0),qf=0,cm=[],hm=[];function u2(s,e){let t=Math.ceil((s+2*e)/Qx)+e+2;Mn.length<t*4&&(Mn=new Float64Array(t*4)),qf=0}function e_(s,e){let t=s;do{let n=qf++;cm[n]=t;let i=t.x,r=t.y,a=t.x,o=t.y,l=0;do{let h=t.next;t.z=n,h.x<i&&(i=h.x),h.x>a&&(a=h.x),h.y<r&&(r=h.y),h.y>o&&(o=h.y),t=h}while(++l<Qx&&t!==e);hm[n]=t;let c=n*4;Mn[c]=i,Mn[c+1]=r,Mn[c+2]=a,Mn[c+3]=o}while(t!==e)}function f2(s,e){let t=s.z*4;e.x<Mn[t]&&(Mn[t]=e.x),e.y<Mn[t+1]&&(Mn[t+1]=e.y),e.x>Mn[t+2]&&(Mn[t+2]=e.x),e.y>Mn[t+3]&&(Mn[t+3]=e.y)}function Zx(s){let e=hm[s];for(;e.prev.next!==e;)e=e.next;return hm[s]=e,e}function Jx(s){let e=cm[s];for(;e.prev.next!==e;)e=e.next;return cm[s]=e,e}function d2(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(jc(s,t))return t;for(let u=0,d=0;u<qf;u++,d+=4){if(i<Mn[d+1]||i>Mn[d+3]||Mn[d]>n||Mn[d+2]<=r)continue;let p=Zx(u);t=Jx(u);do{if(jc(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let g=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==p)}if(!a)return null;let o=a.x,l=a.y,c=Math.min(i,l),h=Math.max(i,l),f=1/0;for(let u=0,d=0;u<qf;u++,d+=4){if(Mn[d+2]<o||Mn[d]>n||Mn[d+3]<c||Mn[d+1]>h)continue;let p=Zx(u);t=Jx(u);do{if(n>=t.x&&t.x>=o&&n!==t.x&&Yf(i<l?n:r,i,o,l,i<l?r:n,i,t.x,t.y)){let g=Math.abs(i-t.y)/(n-t.x);(Qc(t,s)||t.y===i&&t.next.y===i&&t.next.x>n)&&(g<f||g===f&&(t.x>a.x||t.x===a.x&&p2(a,t)))&&(a=t,f=g)}t=t.next}while(t!==p)}return a}function p2(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}var bi=[],To=[],jr=new Uint32Array(0),Jc=new Uint32Array(0),$c=new Uint32Array(256);function m2(s,e,t,n){let i=s,r=0;do i.z=um(i.x,i.y,e,t,n),bi[r++]=i,i=i.next;while(i!==s);g2(r);let a=null;for(let o=0;o<r;o++){let l=bi[o];l.prevZ=a,a&&(a.nextZ=l),a=l}a.nextZ=null,bi.fill(null,0,r),To.fill(null,0,r)}function g2(s){if(s<=32){for(let e=1;e<s;e++){let t=bi[e],n=t.z,i=e-1;for(;i>=0&&bi[i].z>n;)bi[i+1]=bi[i],i--;bi[i+1]=t}return}jr.length<s&&(jr=new Uint32Array(s),Jc=new Uint32Array(s),To=new Array(s));for(let e=0;e<s;e++)jr[e]=bi[e].z;Wf(s,bi,jr,To,Jc,0),Wf(s,To,Jc,bi,jr,8),Wf(s,bi,jr,To,Jc,16),Wf(s,To,Jc,bi,jr,24)}function Wf(s,e,t,n,i,r){$c.fill(0);for(let o=0;o<s;o++)$c[t[o]>>>r&255]++;let a=0;for(let o=0;o<256;o++){let l=$c[o];$c[o]=a,a+=l}for(let o=0;o<s;o++){let l=t[o],c=$c[l>>>r&255]++;n[c]=e[o],i[c]=l}}function um(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function x2(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function _2(s,e){let t=jc(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0;return s.next.i!==e.i&&(t||Qc(s,e)&&Qc(e,s)&&(mn(s.prev,s,e.prev)!==0||mn(s,e.prev,e)!==0))&&!v2(s,e)&&(t||y2(s,e))}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function jc(s,e){return s.x===e.x&&s.y===e.y}function t_(s,e,t,n,i=!0){let r=mn(s,e,t),a=mn(s,e,n),o=mn(t,n,s),l=mn(t,n,e);return(r>0&&a<0||r<0&&a>0)&&(o>0&&l<0||o<0&&l>0)?!0:i?!!(r===0&&Xf(s,t,e)||a===0&&Xf(s,n,e)||o===0&&Xf(t,s,n)||l===0&&Xf(t,e,n)):!1}function Xf(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function v2(s,e){let t=Math.min(s.x,e.x),n=Math.max(s.x,e.x),i=Math.min(s.y,e.y),r=Math.max(s.y,e.y),a=s;do{let o=a.next;if(a.x>n&&o.x>n||a.x<t&&o.x<t||a.y>r&&o.y>r||a.y<i&&o.y<i){a=o;continue}if(a.i!==s.i&&o.i!==s.i&&a.i!==e.i&&o.i!==e.i&&t_(a,o,s,e))return!0;a=o}while(a!==s);return!1}function Qc(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function y2(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do{let a=t.next;t.y>r!=a.y>r&&i<(a.x-t.x)*(r-t.y)/(a.y-t.y)+t.x&&(n=!n),t=a}while(t!==s);return n}function n_(s,e){let t=fm(s.i,s.x,s.y),n=fm(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $x(s,e,t,n){let i=fm(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function eh(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ),lm&&f2(s.prev,s.next)}function fm(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function M2(s,e,t,n){let i=s[e+1],r=0;for(let a=e,o=t-n;a<t;a+=n)r+=(s[o]-s[a])*(s[a+1]-i+(s[o+1]-i)),o=a;return r}var cn=s=>document.getElementById(s);try{await S2()}catch(s){cn("splash").hidden=!1,cn("note").textContent="\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",cn("retry").hidden=!1,cn("retry").onclick=()=>location.reload(),console.error(s)}async function S2(){let s=await Pm(nd.core);cn("note").textContent="\u7DDA\u8DEF\u3068\u8857\u3092\u6E96\u5099\u4E2D\u2026",await new Promise(requestAnimationFrame);let e=new Yc({antialias:!0}),t=new Ir,n=new wn(60,1,.28,11e3);document.body.append(e.domElement);let i=[[2050,2625],[1815,2533],[1551,2430],[1254,2314],[1167,2280],[1090,2254],[1049,2243],[1008,2234],[975,2233],[948,2238],[925,2245],[905,2257],[884,2273],[868,2292],[854,2320],[846,2358],[849,2401],[865,2440],[886,2465],[906,2482],[928,2494],[949,2501],[973,2504],[998,2502],[1018,2498],[1038,2490],[1060,2478],[1087,2451],[1106,2417],[1118,2370],[1118,2284],[1119,2131],[1116,1883],[1115,1719],[1113,1508],[1119,1439],[1137,1346],[1167,1244],[1205,1137],[1268,955],[1335,757],[1370,684],[1408,630],[1510,480]],r=new Fs(i.map(([v,b])=>new D(v,0,b)));r.arcLengthDivisions=4800;let a=r.getLength();function o(v){let b=r.getPointAt(Math.max(0,Math.min(1,v/a)));return b.y=54-34*ar.smoothstep(v,650,1950),b}let l=Array.from({length:Math.floor(a/4)},(v,b)=>o(b*4));function c(v,b,U,L,C){if(v<680||v>1700||b<550||b>2650)return!1;let N=Math.cos(C/100),O=Math.sin(C/100);return l.some(H=>Math.abs((H.x-v)*N+(H.z-b)*O)<U/2+6&&Math.abs((H.z-b)*N-(H.x-v)*O)<L/2+6)}let h=1,f=0,u=0;function d(){e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(135e4/innerWidth/innerHeight))*h),e.setSize(innerWidth,innerHeight),n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),Oi()}let p=v=>(t.add(v),v),g=(...v)=>new D(...v),m=v=>new Ke(v),x=p(new Hr(16764827,2.65)),y=p(new zr(16774896,8549014,1.47));x.position.set(-2,3,-6),t.fog=new Cr(16302234,39e-5);let S=1707,M=new Nn(Uint8Array.from({length:256*256},()=>(S=S*16807%2147483647)%256),256,256,rr);M.wrapS=M.wrapT=ls,M.generateMipmaps=!0,M.magFilter=an,M.minFilter=Li,M.needsUpdate=!0;let R={value:M},w=p(new tn(new Qs(9e3,48,24),new di({side:Fn,depthWrite:!1,uniforms:{grain:R,day:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform float day;uniform sampler2D grain;
float n(vec2 p){return texture2D(grain,p/256.).r;}
void main(){vec3 p=normalize(v);float h=max(p.y,0.);float d=length(p-normalize(vec3(-.08,.105+day*.38,-1.)));
vec3 c=mix(mix(vec3(1.,.68,.43),vec3(.81,.91,1.),day),mix(vec3(.064,.21,.42),vec3(.06,.38,.86),day),1.-exp(-3.6*h));
c+=vec3(1.,.51,.17)*exp(-6.*d)+vec3(1.,.86,.65)*(1.-smoothstep(.021,.023,d));
vec2 st=p.xz*vec2(3.,5.)/(max(p.y,.0)+.082);
float mist=n(st)*.52+n(st*2.1)*.27+n(st*4.3)*.14+n(st*8.6)*.07;
float veil=smoothstep(.45,.72,mist)*smoothstep(0.,.13,h);
c=mix(c,mix(vec3(.64,.38,.34),vec3(1.,.99,.95),day)+vec3(.56,.38,.21)*exp(-3.*d),veil*.52);
c+=vec3(.48,.14,.042)*exp(-11.*d);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));function _(v,b){return p(new tn(v,new yn({color:b,side:Kn})))}function T(v,b,U,L,C,N,O){let H=_(new ui(L,C,N),O);return H.position.set(v,b,U),H}let F=new Set;function I(v,b){let U=new _t;return U.setAttribute("position",new Xe(v,3)),U.computeVertexNormals(),_(U,b)}let z=T(3e3,-2,6500,9950,3,19e3,6782548);z.material.onBeforeCompile=v=>{v.uniforms.grain=R,v.fragmentShader=`uniform sampler2D grain;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 land=vViewPosition.xz;
vec3 world=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
diffuseColor.rgb*=.56+.54*texture2D(grain,world.xz*.00008).r+.36*texture2D(grain,world.xz*.00072).r;`)};let Z=[];for(let v of s.waterarea)for(let b of pm(v))Z.push(v[b*2],0,v[b*2+1]);let X=I(Z,2649479),$={value:0};X.material.onBeforeCompile=v=>{v.uniforms.tide=$,v.vertexShader=`varying vec3 ocean;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ocean=position;`),v.uniforms.grain=R,v.uniforms.sunDay=w.material.uniforms.day,v.fragmentShader=`uniform sampler2D grain; uniform float tide,sunDay; varying vec3 ocean;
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
#include <opaque_fragment>`)};let te=new Map;function ce(v,b,U,L=!1){let C=v.length/8,N=new Int16Array(C*12),O=U===5592164,H=L||O?new Int8Array(C*4):null,ne=C*4>65535?new Uint32Array(C*6):new Uint16Array(C*6),G=L?1:U===5001312?2:2.2,se=32;for(let k=0;k<v.length;k+=2)for(;Math.max(Math.abs(v[k]-b.x),Math.abs(v[k+1]-b.z))*se>32766;)se/=2;for(let k=0;k<C;k++){let q=k*4;for(let Y=0;Y<4;Y++){let ie=q+Y;N[3*ie]=Math.round((v[2*ie]-b.x)*se),N[3*ie+2]=Math.round((v[2*ie+1]-b.z)*se),H&&(H[ie]=Y%2?-127:127)}ne.set([q,q+1,q+2,q+2,q+1,q+3],k*6)}let oe=new _t;if(oe.setAttribute("position",new Ft(N,3)),H&&oe.setAttribute("roadSide",new Ft(H,1,!0)),O){let k=new Uint8Array(C*4);for(let q=0;q<C;q++)k[q*4+2]=k[q*4+3]=255;oe.setAttribute("along",new Ft(k,1,!0))}if(oe.setIndex(new Ft(ne,1)),!te.has(U)){let k=new yn({color:U,side:Kn});L&&(k.onBeforeCompile=Y=>{Y.vertexShader=`attribute float roadSide; varying float across;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
across=roadSide;`),Y.fragmentShader=`varying float across;
`+Y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float d=abs(across), fw=max(.008,fwidth(across));
    float curb=smoothstep(.78-fw,.78+fw,d);
    float stripe=1.-smoothstep(.012,.012+fw,abs(d-.665));
    float centre=1.-smoothstep(.012,.012+fw,d);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.408,.36),curb*.87);
    diffuseColor.rgb+=vec3(.54,.53,.48)*(stripe+.47*centre)*min(1.,.027/fw)*(1.-smoothstep(100.,410.,vViewPosition.z));`)}),O&&(k.transparent=!0,k.opacity=.48,k.depthFunc=Sr,k.forceSinglePass=!0,k.onBeforeCompile=Y=>{Y.vertexShader=`attribute float roadSide,along; varying vec2 shadeUv;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shadeUv=vec2(roadSide,along);`),Y.fragmentShader=`varying vec2 shadeUv;
`+Y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     diffuseColor.a*=(1.-smoothstep(.42,1.,abs(shadeUv.x)))*(1.-smoothstep(.18,1.,shadeUv.y));`)});let q=k.onBeforeCompile;k.onBeforeCompile=Y=>{q(Y),Y.vertexShader=Y.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,"+(O?"-1.":"1.")+",0.);")},k.customProgramCacheKey=()=>String(U),te.set(U,k)}let le=p(new tn(oe,te.get(U)));return le.position.set(b.x,G,b.z),le.scale.setScalar(1/se),le}let Q=[];function _e(v){let b=[];for(let U=0;U<v.length;U+=4){let L=v[U],C=v[U+1],N=v[U+2],O=v[U+3];if(L>920&&L<2140&&C>2280&&Math.abs(C-2480-(L-1675)*.392)<40||L>=2030&&L<2480&&Math.abs(C-(2640-Math.max(0,L-2250)*.42))<37)continue;let H=Math.hypot(N-L,O-C),ne=(O-C)/H*4,G=(L-N)/H*4;b.push(L+ne,C+G,L-ne,C-G,N+ne,O+G,N-ne,O-G)}return b}let J=new $t,me=new ui,Be=new yn;Be.onBeforeCompile=v=>{v.uniforms.cityAtlas={value:Eo.map},v.vertexShader=`varying vec3 cityUV; varying float fadeTop;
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
 `)};let Qe=new ui,wt=Qe.index.array;Qe.setIndex([...wt.slice(0,18),...wt.slice(24)]);let de=new yn,qe=[13418929,10135988,14275008,10921379,11510684,12894908];function tt(v){let b={x:v.i*850+425,z:v.j*850+425},U=_e(v.road),L=_e(v.railway),C=[],N=[],O=[],H=v.buildings;for(let ne=0;ne<H.length;ne+=7){let G=H[ne],se=H[ne+1],oe=H[ne+2],le=H[ne+3],k=H[ne+4];c(G,se,oe,le,k)||C.push([G,se,oe,le,k,H[ne+5]/4,H[ne+6]])}if(U.length&&N.push(ce(U,b,7699072,!0)),L.length&&N.push(ce(L,b,5001312)),C.length){let ne={},G=[],se=p(new vn(Qe,Be,C.length)),oe=[];N.push(se),se.instanceColor=new Ci(new Uint8Array(C.length*3),3,!0);let le=new Ke;if(C.forEach(([k,q,Y,ie,Te,Ae,ge],be)=>{let Ge=(Math.imul(k,73856093)^Math.imul(q,19349663)^Math.imul(Y,83492791))>>>0,Ue;if(k>100&&k<2300&&q>100&&q<3300&&(Ue={x:k,z:q,w:Y,h:Ae,d:ie,rotation:-Te/100,kind:ge,seed:Ge,blocks:se,i:be,roofLink:ne,roof:-1},Q.push(Ue)),ge!==4&&Y>24&&ie>22&&Ae>18){let Lt=function($e,bt,Jt,Xt,Xn,bs,lr){G.push([k+Y*$e*dt+ie*bt*Bt,Ae+Jt,q+ie*bt*dt-Y*$e*Bt,Xt*Y,bs,Xn*ie,lr,Le])},Le=-Te/100;Ue&&(Ue.roof=G.length);let Oe=Ge%5,dt=Math.cos(Le),Bt=Math.sin(Le);if(Oe===0&&(Lt(-.24,-.19,.85,.24,.28,1.8,6914681),Lt(.16,.12,1,.34,.51,2.1,4351353)),Oe===1&&(Lt(0,0,1.7,.62,.26,3.5,12105896),Lt(0,0,4.04,.24,.22,1.3,16050390)),Oe===2&&(Lt(.15,.11,2,.34,.56,4.1,9082783),Lt(-.16,-.1,1.22,.27,.18,2.6,12106683)),Oe===3&&(Lt(.21,-.04,.62,.37,.69,1.4,6719066),Lt(-.21,.1,2.56,.23,.29,5.28,13092285)),Oe===4)for(let $e of[-1,1])Lt($e*.18,.04,1.1,.22,.43,2.34,7703447)}J.position.set(k,Ae/2,q),J.scale.set(Y,Ae,ie),J.rotation.y=-Te/100,J.updateMatrix(),se.setMatrixAt(be,J.matrix),le.set(sm(ge,Ge)),se.instanceColor.setXYZ(be,(ge+8*(Ge&15))/255,le.r,le.g);let ot=Math.min(Y,ie)*.52,Re=Ae*1.7;oe.push(k-ot,q,k+ot,q,k+Re*.33-ot,q+Re,k+Re*.33+ot,q+Re)}),N.push(ce(oe,b,5592164)),G.length){let k=p(new vn(me,de,G.length));ne.mesh=k,G.forEach(([q,Y,ie,Te,Ae,ge,be,Ge],Ue)=>{J.position.set(q,Y,ie),J.scale.set(Te,Ae,ge),J.rotation.y=Ge,J.updateMatrix(),k.setMatrixAt(Ue,J.matrix),k.setColorAt(Ue,m(be))}),O.push({x:b.x,z:b.z,objects:[k],roof:!0})}}O.push({x:b.x,z:b.z,objects:N});for(let ne of O)F.add(ne);return O}function pt(v){for(let b of v){F.delete(b);for(let U of b.objects)t.remove(U),U.isInstancedMesh?U.dispose():U.geometry.dispose()}}for(let v of s.bins)tt(v);s.bins=null;let De=Lm(nd.tiles,tt,pt),ft=new D,sn=[];function ut(v,b,U,L,C,N,O,H=0){sn.push([v,b,U,L,C,N,O,H])}function It(v,b,U,L){let C=Math.hypot(U-v,L-b),N=(U-v)/C,O=(L-b)/C;function H(ne,G,se,oe,le,k,q){ut(v+ne*N-G*O,se,b+ne*O+G*N,oe,le,k,q,-Math.atan2(O,N))}return[H,C]}let vt=16775132;for(let[v,b,U,L,C]of[[5403,13210,3721,10308,1],[3642,13564,2139,10964,-1],[1434,12184,2867,10131,1],[5252,14968,6941,13120,0]]){let[N,O]=It(v,b,U,L);C||(N(O/2,0,3,O+250,10,410,8752003),N(O/2,0,8,O+175,1,250,7372900));let H=C?5:10;N(O/2,0,H,O+90,1,84,4014923);for(let G of[-35,35])N(O/2,G,H+1,O,1,2,vt);for(let G=190;G<O-115;G+=60)N(G,0,H+1,29,1,3,vt);for(let G of[1,-1]){for(let se=-27;se<=27;se+=6)N(G>0?36:O-36,se,H+1,38,1,3,vt);for(let se of[-18,18])N(G>0?310:O-310,se,H+1,53,1,10,vt)}for(let G of[-1,1]){for(let se=0;se<6;se++)N(460+se*152,20*G,H+1,39,1,4,vt);for(let se=60;se<O;se+=60)N(se,40*G,H+1.8,3,2,3,16770722);N(O/2,G*46,H-2,O+110,1,7,7567224)}if(v==5403){["111001111001111","101101111001001","110101110101101"].forEach((se,oe)=>{for(let le=0;le<15;le++)se[le]=="1"&&N(149-Math.floor(le/3)*7,(oe-1)*16+(le%3-1)*4,H+1.2,7.1,1,4.1,vt)});for(let se=0;se<22;se++)N(-65-se*28,0,8,3,2,se%5==0?34:9,16767368),N(-65-se*28,0,4,2,7,2,7434612);for(let se=0;se<14;se++)N(-5,se*5-32,7,2,2,3,5439429)}let ne=C?-C:-1;N(O/2,150*ne,H-1,O,1,38,7435380),N(O/2,150*ne,H+.2,O,.5,2,15184705);for(let G=100;G<O;G+=380)N(G,91*ne,H-1,33,1,153,7829882)}for(let v=0;v<7;v++){let[b]=It(5080,13100,3400,10200);b(230+v*355,-370,3.5,31,1,470,8750211),b(230+v*355,-370,4.5,2,.5,470,16037465)}for(let[v,b,U]of[[3540,12300,-1],[4040,12040,1],[2570,13025,-1]]){let[L]=It(v,b,v-500,b-866);L(0,0,4,870,1,350,10527388),L(0,0,22,650,37,100,15262670),L(0,0,33,648,9,105,3690855);for(let C=-304;C<=304;C+=19)L(C,0,42,5,3,102,vt);L(0,0,43,600,3,20,7443358);for(let C=-270;C<=270;C+=90){L(C,74*U,14,11,10,66,14011830),L(C,129*U,11,8,9,65,vt),L(C,103*U,11,6,7,10,vt);for(let N of[-1,1]){for(let O=0;O<6;O++)L(C+N*(5+O*4.6),(130+O*2.4)*U,11+O*.48,5,2,14-O*1.55,vt);L(C+N*11,125*U,9,5,5,10,4678538)}L(C,135*U,6,60,1,13,5790561),L(C,157*U,14,24,3,8,vt),L(C,157*U,19,4,14,12,1857927)}}ut(3670,52,12170,20,104,20,14538956),ut(3670,104,12170,39,16,39,3427936),ut(3670,114,12170,42,4,42,vt);let xe=[],Ne=new Map;for(let v of s.road)for(let b=2;b<v.length;b+=2){let U=v[b-2],L=v[b-1],C=v[b]-U,N=v[b+1]-L;if(L<1490||L>2420||U>1450||!(C*C+N*N))continue;let O=[U,L,C,N,1/(C*C+N*N)];for(let H=Math.floor((Math.min(U,U+C)-7)/64);H<=Math.floor((Math.max(U,U+C)+7)/64);H++)for(let ne=Math.floor((Math.min(L,L+N)-7)/64);ne<=Math.floor((Math.max(L,L+N)+7)/64);ne++){let G=H*1e3+ne;Ne.has(G)||Ne.set(G,[]),Ne.get(G).push(O)}}function Pe(v){if(v.x>1195||v.z>2290)return!0;for(let[b,U,L,C,N]of Ne.get(Math.floor(v.x/64)*1e3+Math.floor(v.z/64))||[]){let O=v.x-b,H=v.z-U,ne=Math.max(0,Math.min(1,(O*L+H*C)*N));if((O-ne*L)**2+(H-ne*C)**2<38)return!1}return!0}let et=[],ze=1546/Math.hypot(1546,606),At=606/Math.hypot(1546,606),Ze=(v,b,U)=>g(902+ze*v-At*b,U,2177+At*v+ze*b),xt=16315881,Et=12240846,Vt=8491940,W=4740197;function Ut(v,b,U,L,C,N=!1){let O=b.clone().sub(v),H=O.length(),ne=v.clone().lerp(b,.5),G=new An;if(N)G.setFromUnitVectors(g(0,1,0),O.normalize());else{let se=g(O.z,0,-O.x);se.lengthSq()<1e-6&&se.set(-At,0,ze),se.normalize(),O.normalize(),G.setFromRotationMatrix(new ht().makeBasis(se,O.clone().cross(se),O))}et.push({p:ne,rot:G,scale:N?g(U,H+.12,U):g(U,L,H+.06),c:C,round:N})}let mt=(v,b,U,L,C,N,O)=>Ut(Ze(v,U,L),Ze(b,U,L),C,N,O),Kt=(v,b,U,L,C,N,O)=>Ut(Ze(v,U,b),Ze(v,L,b),C,N,O),Ce=355,qt=1230;mt(Ce,qt,0,52,32,2,Vt),mt(Ce,qt,0,61.35,33,1.7,W),mt(Ce,qt,0,62.56,1,.84,Et);for(let v of[-1,1]){mt(Ce,qt,16.4*v,62.65,.6,1.5,xt),mt(Ce,qt,v*10,53.2,9,.35,W),mt(Ce,qt,v*15.7,54,.5,2.2,xt),mt(Ce,qt,v*15,62.27,.28,.1,vt);for(let b=Ce;b<qt-8;b+=16)mt(b,b+7,v*8,62.28,.27,.08,vt);for(let b of[51.8,61.6])mt(Ce,qt,v*16,b,1.3,1.6,xt);for(let b=0;b<70;b++){let U=Ce+b*12.5;Ut(Ze(U,16*v,b%2?52:61.6),Ze(U+12.5,16*v,b%2?61.6:52),.78,.78,Et),b%2===0&&Ut(Ze(U,16*v,52),Ze(U,16*v,61.6),.85,.85,xt)}}for(let v of[545,1115]){mt(v-15,v+15,0,2,57,7,9148059),mt(v-12,v+12,0,7,54,4,Et),Kt(v,46,-21,21,9,8,xt),Kt(v,122.8,-19,19,6.8,6.4,xt);for(let b of[-1,1])Ut(Ze(v,22*b,7),Ze(v,19*b,62),9,7.6,xt),Ut(Ze(v,19*b,61),Ze(v,17*b,126),6.8,5.4,xt),mt(v-3.8,v+3.8,b*17,126,6,1.6,Et),mt(v-1,v+1,b*17,127.25,1.2,1.2,15944240)}for(let v of[431,1229]){for(let b of[-1,1])mt(v-11,v+11,b*15,28,10,56,13817300),mt(v-9,v+9,b*17,60,6.2,13,xt);Kt(v,49,-18,18,21,5,Et),mt(v-15,v+15,0,2,45,6,Vt)}for(let v of[-1,1])for(let[b,U,L]of[[431,545,10],[545,1115,50],[1115,1229,10]]){let C=N=>Ze(N,17*v,N<=545?65+61*((N-431)/114)**1.25:N>=1115?65+61*((1229-N)/114)**1.25:70+56*((N-830)/285)**2);for(let N=0;N<L;N++){let O=b+(U-b)*N/L,H=b+(U-b)*(N+1)/L,ne=(O+H)/2;Ut(C(O),C(ne),1.35,1.35,xt,!0),Ut(C(ne),C(H),1.35,1.35,xt,!0),N&&Ut(C(O),Ze(O,v*16.4,62),.37,.37,Et,!0)}}for(let v of[!0,!1]){let N=function(O,H=0,ne=0){let G=O/C,se=L.getPointAt(G),oe=L.getTangentAt(G);return se.add(g(-oe.z*H,ne,oe.x*H))},b=v?Ce:qt,U=v?[Ze(b,0,61.35),Ze(292,0,61.35),g(1118,59,2263),g(970,54,2180),g(850,47,2100),g(740,42,2028),g(560,33,1940),g(430,25,1890),g(275,16,1830),g(60,7,1730),g(-100,1,1650)]:[Ze(b,0,61.35),Ze(1260,0,61.35),g(2110,60,2638),g(2200,58,2643),g(2316,54,2624),g(2500,45,2545),g(2670,36,2501),g(2890,25,2570),g(3070,14,2690),g(3310,1,2850)],L=new Fs(U),C=Math.ceil(L.getLength()/10);xe[v?0:1]=Array.from({length:C+1},(O,H)=>N(H,0,H===0?.85:1.1));for(let O=0;O<C;O++){if(Ut(N(O),N(O+1),22,2.2,W),O<13){let H=32-O*.55;Ut(N(O,0,-9.35),N(O+1,0,-9.35),H,2,Vt);for(let ne of[-1,1])Ut(N(O,ne*(H/2-.5),-9),N(O+1,ne*(H/2-.775),-9),1.2,1.8,xt),Ut(N(O,ne*(H/2-.5),-9),N(O+1,ne*10,-1),1,1,Et)}for(let H of[-1,1])Ut(N(O,H*10.7,1),N(O+1,H*10.7,1),.72,2.1,xt),Ut(N(O,H*9,-1.5),N(O+1,H*9,-1.5),2,1.6,Vt);if(Ut(N(O,0,1.45),N(O+1,0,1.45),.8,1,Et),O%6===0&&N(O).y>6){let H=null;for(let ne of[0,1,-1,2,-2]){let G=O+ne;if(!(G<0||G>=C||H))for(let se of[8.5,12,16,21]){let oe=[N(G,-se,-3),N(G,se,-3)];if(oe.every(le=>Pe(le)&&!l.some(k=>k.y<le.y+3&&Math.hypot(k.x-le.x,k.z-le.z)<9))){H=oe;break}}}if(H){Ut(...H,4,2.7,Et);for(let ne of H)Ut(ne,g(ne.x,-1,ne.z),3.5,3.5,12567489,!0)}else for(let ne of[0,7,-7,14,-14,20,-20]){let G=N(O,ne,-3);if(!(!Pe(G)||l.some(se=>se.y<G.y+3&&Math.hypot(se.x-G.x,se.z-G.z)<9))){Ut(N(O,Math.min(-10,ne-2),-3),N(O,Math.max(10,ne+2),-3),4,3.1,Et),Ut(G,g(G.x,-1,G.z),4.3,4.3,12567489,!0);break}}}}}Ne.clear();for(let v of[!0,!1]){let b=et.filter(L=>L.round===v),U=p(new vn(v?new us(.5,.5,1,8):me,new yn,b.length));b.forEach(({p:L,scale:C,rot:N,c:O},H)=>{U.setMatrixAt(H,new ht().compose(L,N,C)),U.setColorAt(H,m(O))})}for(let[v,b]of[[3990,8600],[2700,6650],[2450,5250],[3500,9250],[1830,4180],[4810,10040],[5910,11180]]){let[U]=It(v,b,v-30,b-100);U(0,0,6,125,12,27,8798006),U(0,0,13,126,4,29,2637397),U(-42,0,24,21,21,22,vt);for(let L=0;L<5;L++)for(let C=-2;C<=2;C++)U(L*16-15,C*4.6,19,15,8+(L+C+3)%3*2,4,[12408115,3699347,12556633,14540238][(L+C+4)%4]);U(-42,0,32,24,3,24,4018784),U(-42,0,38,2,14,2,vt);for(let L=0;L<20;L++)for(let C of[-1,1])U(-66-L*6,C*(12+L*1.4),.45,8,.35,2+L*.32,8630709)}for(let[v,b]of[[1610,7060],[1490,6340],[1620,6810]]){let[U]=It(v,b,v-400,b-880);for(let L=-5;L<=5;L++)for(let C=-4;C<=4;C++)U(L*16,C*10,5,15,8+(L*C+25)%3*3,8,[11947573,4547959,12499871,4684160][(L+C+12)%4])}function gt(v,b,U,L,C){ut(v,.85,b,U,2.3,L,6842727,C),ut(v,2.12,b,U+.7,.35,L+.7,11511704,C)}gt(2334,4575,151,61,-.98),gt(2519,4517,129,61,.59),gt(2441,4503,238,18,.59);let Mt=p(new vn(me,new yn,sn.length));sn.forEach(([v,b,U,L,C,N,O,H],ne)=>{J.position.set(v,b,U),J.scale.set(L,C,N),J.rotation.y=H,J.updateMatrix(),Mt.setMatrixAt(ne,J.matrix),Mt.setColorAt(ne,m(O))});let P=14763808,A=16774366,K=[];function Me(v,b,U,L){let C=b.clone().sub(v),N=new An,O=C.length();N.setFromUnitVectors(g(0,1,0),C.normalize()),K.push([new ht().compose(v.clone().lerp(b,.5),N,g(U,O,U)),L])}let pe=[[0,45],[40,29],[76,20],[105,14],[145,10],[180,8],[210,6],[250,4]];for(let v=1;v<pe.length;v++){let[b,U]=pe[v-1],[L,C]=pe[v],N=v==3||v==6?A:P;for(let O of[-1,1])for(let H of[-1,1]){let ne=g(O*U,b,H*U),G=g(O*C,L,H*C);Me(ne,G,2,N),Me(ne,g(-O*C,L,H*C),.95,N),Me(ne,g(O*C,L,-H*C),.95,N),Me(G,g(-O*C,L,H*C),1,N)}}for(let[v,b]of[[147,40],[250,19]])T(0,v,0,b,13,b,A),T(0,v,0,b+1,7,b+1,4280423);for(let v=0;v<8;v++)Me(g(0,253+v*10,0),g(0,263+v*10,0),4-v*.43,v%2?P:A);for(let v=1;v<pe.length;v++){let[b,U]=pe[v-1],[L,C]=pe[v],N=(b+L)/2,O=(U+C)/2;for(let H of[-1,1])Me(g(H*O,N,-O),g(H*O,N,O),.8,P),Me(g(-O,N,H*O),g(O,N,H*O),.8,P)}for(let v of[138,156,243,257])T(0,v,0,v<200?42:20,2,v<200?42:20,P);{let v=p(new vn(new us(1,1,1,6),new yn,K.length));K.forEach(([b,U],L)=>{v.setMatrixAt(L,b),v.setColorAt(L,m(U))}),K.length=0,T(0,1,0,107,3.3,107,12367528),T(0,10.4,0,63,16,63,14538431),T(0,15,0,64,3.7,64,4546931),T(0,19,0,66,1.6,66,16049870);for(let b of[-1,1])for(let U of[-1,1])T(44*b,4,44*U,13,5,13,8617847)}function ae(v,b=0,U=0){let L=o(v),C=o(v+1).sub(o(v-1)).normalize();return L.add(g(-C.z*b,U,C.x*b))}let Ie=[2280,3210],ue=["\u829D\u6D66\u3075\u982D","\u6D77\u5CB8\u901A\u308A"],fe=[];function we(v,b,U,L,C){let N=b.clone().sub(v),O=v.clone().lerp(b,.5);fe.push([O,N,U,L,C])}for(let v=0;v<a-3;v+=3){let U=function(L,C,N,O,H){(b===3||v%6===0)&&we(ae(v,L,C),ae(v+b,L,C),N,O,H)},b=v>=1860&&v<3276&&![2208,2304,3138,3234].includes(v-v%6)?6:3;if(v%30===0&&!Ie.some(L=>v>L-78&&v<L+35))for(let L of[-1,1]){let C=L*4.64;we(ae(v,C,1.1),ae(v,C,4.3),.095,.1,5400176),we(ae(v,C,4.3),ae(v,C-L*.59,4.44),.096,.096,5400176),we(ae(v,C-L*.54,4.39),ae(v,C-L*.84,4.39),.3,.105,16773307)}U(0,-1.16,9.8,2,8948103),U(0,-.14,9.25,.16,5067095);for(let L of[-1,1])Ie.some(C=>v>=C-69&&v<C+27)||(U(L*4.62,.45,.34,1.28,12105388),U(L*4.62,1.17,.18,.14,4018528)),U(L*4.25,.12,.14,.15,16764263),v%15===0&&!Ie.some(C=>v>=C-69&&v<C+27)&&(we(ae(v,L*4.6,1),ae(v,L*4.6,1.51),.12,.12,5268332),we(ae(v,L*4.58,1.49),ae(v+.48,L*4.58,1.49),.2,.17,16760656));if(v%36===0&&v>930&&Math.abs(v-1080)>12){let L=ae(v,0,-2);l.some(C=>C.y<L.y-6&&Math.hypot(C.x-L.x,C.z-L.z)<9)||we(L,g(L.x,0,L.z),2,2,10067100)}}let nt=p(new Gn),B=[],he=new qi,Se=g(0,1,0);function Ee(v,b=1,U=1){return v.wrapS=v.wrapT=ls,v.repeat.set(b,U),new $n({map:v})}let Ve=Ee(Hx(),9),Ye=Ee(Xx()),yt=Ee(Gx(),2,5),ve=Ee(Wx());ve.transparent=!0,ve.depthWrite=!1;for(let[v,b]of Ie.entries()){let U=new Gn,L=new Map,C=v?15958850:48551;B.push(U),nt.add(U);let N=Ee(kx(!1,!v,!0)),O=Ee(nm(ue[v],!v,"name")),H=Ee(nm(ue[v],!v,"exit")),ne=Ee(Vx(!v)),G=new yn({color:C,emissive:C,emissiveIntensity:.23});for(let se of[-1,1]){let oe=function(k,q,Y,ie,Te,Ae,ge){we(ae(k-ie/2,se*q,Y),ae(k+ie/2,se*q,Y),Te,Ae,ge)},le=function(k,q,Y,ie,Te,Ae,ge="side"){let be=o(q+1).sub(o(q-1)).normalize(),Ge=g(-be.z,0,be.x),Ue=ge==="floor"?Se:ge==="roof"?g(0,-1,0):ge==="back"?be:ge==="front"?be.clone().negate():Ge.clone().multiplyScalar(-se),ot=Math.abs(Ue.y)>.5?be:g(0,0,0).crossVectors(Se,Ue);k===N&&se<0&&(ot=ot.clone().negate());let Re=new ht().makeBasis(ot,g(0,0,0).crossVectors(Ue,ot),Ue).scale(g(Te,Ae,1)).setPosition(ae(q,se*Y,ie));L.has(k)||L.set(k,[]),L.get(k).push(Re)};for(let k=b-67.5;k<b+27;k+=3){let q=(Y,ie,Te,Ae,ge)=>oe(k,Y,ie,3,Te,Ae,ge);q(6.5,.14,5.4,1.6,11909818),q(3.82,.75,.08,.21,C),q(8.99,1.55,.16,1.21,7900825),q(8.99,2.19,.18,.085,13949661),q(6.25,5.95,6.25,.25,4546933),q(3.23,5.75,.15,.35,C),le(N,k,6.5,.96,3.004,5.4,"floor"),le(Ve,k,4.33,.983,3.004,.36,"floor"),le(yt,k,6.25,5.79,3.005,6.15,"roof");for(let Y of[4.45,8.1])oe(k,Y,5.62,2.82,.31,.14,5726827),oe(k,Y,5.53,2.7,.21,.06,16774872)}for(let k=b-69;k<=b+27;k+=12)k>b-69&&k<b+27&&le(ve,k,7.35,.968,1.72,1.35,"floor"),oe(k,7.35,3.31,.36,.36,4.82,15265255),oe(k,7.35,1.36,.4,.4,.8,6649218),oe(k,7.35,3.15,.39,.39,.35,C),oe(k,6.25,5.38,.24,6.12,.22,11845828);for(let k=b-63;k<b+27;k+=24){oe(k,8.62,3.04,4.75,.14,1.29,3228753),le(O,k,8.53,3.04,4.62,1.16);for(let q of[-1,1])oe(k+q*2,8.62,2.24,.085,.09,.51,3622228);le(ve,k,7.38,.977,3.6,1.36,"floor");for(let q=0;q<4;q++){let Y=k-.96+q*.64;le(G,Y,7.38,1.41,1,1),oe(Y,7.38,1.36,.5,.46,.08,4741209),oe(Y-.305,7.38,1.68,.044,.37,.055,5662313),oe(Y-.305,7.5,1.56,.044,.048,.23,5662313)}oe(k,7.38,1.28,2.55,.12,.12,4412760);for(let q of[-1,1])oe(k+q*.8,7.38,1.13,.12,.12,.35,4608595);oe(k+3.65,8.21,2.07,1.24,.87,2.2,13095121),le(ve,k+3.65,8.1,.97,2.37,1.76,"floor"),le(Ye,k+3.65,7.755,2.07,1.2,2.08)}for(let[k,q]of[[b-66,O],[b-48,se<0?ne:H],[b-31,H],[b-18,O],[b+9,se<0?ne:H],[b+24,O]]){let Y=q===ne?3.16:3.6;oe(k,5.45,4.43,.15,Y+.09,1.03,2307141),le(q,k-.13,5.45,4.43,Y,q===ne?.94:.9,"front"),le(q,k+.13,5.45,4.43,Y,q===ne?.94:.9,"back");for(let ie of[-1,1])oe(k,5.45+ie*1.25,5.35,.05,.05,.87,3425873)}}for(let[se,oe]of L){let le=new vn(se===G?Zc:he,se,oe.length);oe.forEach((k,q)=>le.setMatrixAt(q,k)),U.add(le)}}let Ct=p(new Gn),rt=new Map,He=new yn;He.onBeforeCompile=v=>{v.vertexShader=`varying vec3 concrete;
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
 }`)};let Dt;{let oe=function(q){se.push(q)},v=document.createElement("canvas");v.width=v.height=512;let b=v.getContext("2d"),U=1818,L=()=>(U=Math.imul(U,1664525)+1013904223>>>0)/4294967296,C=(q,Y,ie,Te,Ae)=>{b.fillStyle=Ae,b.fillRect(q,Y,ie,Te)},N=b.createImageData(512,512);for(let q=0;q<512;q++)for(let Y=0;Y<512;Y++){let ie=4*(512*q+Y),Te=85+36*L()-14*Math.cos(q*.06)*Math.sin(Y*.085);N.data.set([Te,Te*.957,Te*.917,255],ie)}b.putImageData(N,0,0);for(let q=0;q<15100;q++){let Y=448*L(),ie=512*L(),Te=1+6*L(),Ae=1+5*L();C(Y,ie+2,Te,Ae,"#332b2955"),C(Y,ie,Te,Ae,["#8b8278","#534f4c","#696764","#817b76","#4a4947","#a19a91"][Math.floor(L()*6)])}for(let q=64;q<512;q+=128){C(41,q-23,371,54,"#211d1d95"),C(43,q-21,362,45,"#524c46"),C(43,q-21,362,36,"#b4aba0"),C(43,q-21,362,3,"#dfd8c9"),C(43,q+12,362,3,"#837b73"),C(157,q-16,134,28,"#a09a8f");for(let Y of[115,333]){C(Y-31,q-22,62,43,"#524339"),C(Y-27,q-19,54,34,"#736053");for(let ie of[-1,1]){let Te=Y+ie*19;C(Te-6,q-11,12,24,"#362e29"),C(Te-6,q-10,10,20,"#9b7656"),C(Te-5,q-9,9,3,"#ecbb8d"),C(Te-3,q-4,6,7,"#353635"),C(Te-3,q-4,6,3,"#b4af9e")}}}for(let q of[115,333]){let Y=b.createLinearGradient(q-55,0,q+55,0);Y.addColorStop(0,"#9d4e2300"),Y.addColorStop(.5,"#863a17a1"),Y.addColorStop(1,"#9d4e2300"),C(q-55,0,110,512,Y);let ie=b.createLinearGradient(q-30,0,q+38,0);ie.addColorStop(0,"#24191400"),ie.addColorStop(.5,"#201411cf"),ie.addColorStop(1,"#2b1b1200"),C(q-30,0,68,512,ie)}let O=b.createLinearGradient(163,0,285,0);O.addColorStop(0,"#26232300"),O.addColorStop(.5,"#20191766"),O.addColorStop(1,"#26232300"),C(163,0,122,512,O);for(let q=0;q<12e3;q++)C(L()*448,L()*512,1.6,1.5,L()<.5?"#ffffff33":"#15131644");C(450,0,62,512,"white"),C(454,0,32,512,"#898789"),C(456,0,2,512,"#d5cdc0"),C(483,0,3,512,"#494749");for(let q=0;q<512;q+=128)C(454,q,32,4,"#403d3c"),C(455,q+4,30,2,"#e0dace"),C(467,q+13,7,5,"#3d4143");let H=new Mi(v);H.colorSpace=un,H.wrapT=ls,H.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy());let ne=new $n({map:H,vertexColors:!0});ne.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    if(uv.x>490.)vColor.rgb=mix(vColor.rgb,vec3(.193,.173,.163),smoothstep(26.,99.,-mvPosition.z)*.93);`)};let G=new Gn,se=[];for(let q of[-1,1]){let Y=q*2.15;oe([[-1.57,-.055,8880765,3],[-1.39,.012,16777215,29],[1.39,.012,16777215,419],[1.57,-.055,8880765,445]].map(([ie,Te,Ae,ge])=>[Y+ie,Te,Ae,ge]));for(let ie of[-1,1]){let Te=Y+.78*ie;oe([[-.098,.013,4732722],[-.092,.043,8937033],[-.024,.052,7099201],[-.024,.14,5717814],[-.048,.18,11640208],[-.034,.19,14802905],[.034,.19,13224652],[.048,.18,10983560],[.024,.14,6241073],[.024,.052,7753532],[.092,.043,8545877],[.098,.013,4272684]].map(([Ae,ge,be])=>[Te+Ae,ge,be]))}}for(let q of[-3.88,0,3.88]){let Y=q===0?.3:.142;oe([[q-Y,-.055,4802889],[q-Y,.113,7894645],[q-Y,.12,16777215,455],[q+Y,.12,16777215,485],[q+Y,.113,7697002],[q+Y,-.055,5065030]])}let le=se.flat(),k=le.length;for(let q=0;q<a-3;q+=216){let Y=Math.min(q+216,a-3),ie=o((q+Y)/2);ie.multiplyScalar(256).round().multiplyScalar(1/256);let Te=[q];for(let Oe=q;Oe<Y;){let dt=1.5,Bt=o(Oe);for(let Lt of[18,9,4.5,3]){if(Oe+Lt>Y)continue;let $e=o(Oe+Lt);if([.5,.25,.75].every(bt=>o(Oe+Lt*bt).distanceToSquared(Bt.clone().lerp($e,bt))<225e-6)){dt=Lt;break}}Oe=Math.min(Oe+dt,Y),Te.push(Oe)}let Ae=Te.length*k,ge=new Int16Array(Ae*3),be=new Uint16Array(Ae*2),Ge=new Uint8Array(Ae*3),Ue=[],ot=le.map(Oe=>m(Oe[2]).toArray().map(dt=>Math.round(255*dt)));Te.forEach((Oe,dt)=>{let Bt=o(Oe+1).sub(o(Oe-1)).normalize(),Lt=o(Oe).sub(ie);if(le.forEach(([$e,bt,Jt,Xt=504],Xn)=>{let bs=dt*k+Xn;ge.set([Math.round(256*(Lt.x-$e*Bt.z)),Math.round(256*(Lt.y+bt)),Math.round(256*(Lt.z+$e*Bt.x))],bs*3),be.set([Xt,Math.round((Oe-q)*512/3)],bs*2);let lr=1-.09*(1+Math.cos(Oe*.17+$e*.31)),Po=Xt===504&&bt===.19?1:lr;for(let na=0;na<3;na++)Ge[bs*3+na]=Math.round(ot[Xn][na]*Po)}),dt){let $e=(dt-1)*k;for(let bt of se){for(let Jt=0;Jt<bt.length-1;Jt++){let Xt=$e+Jt;Ue.push(Xt,Xt+1,Xt+k,Xt+k,Xt+1,Xt+k+1)}$e+=bt.length}}});let Re=new _t;Re.setAttribute("position",new Ft(ge,3)),Re.setAttribute("uv",new Ft(be,2)),Re.setAttribute("color",new Ft(Ge,3,!0)),Re.setIndex(Ue);let Le=new tn(Re,ne);Le.position.copy(ie),Le.scale.setScalar(1/256),G.add(Le)}H.repeat.set(1/512,1/512),Ct.parent.add(G),Dt=G}{let U=function(G,se,oe,le){b.fillStyle=le,b.beginPath(),b.arc(G,se,oe,0,Math.PI*2),b.fill()},O=function(G,se,oe,le,k,q,Y=!1){let ie=ae(G,se-le/2,oe),Te=ae(G,se+le/2,oe);Y&&([ie,Te]=[Te,ie]);let Ae=q/4+.004,ge=Ae+.242;for(let[be,Ge,Ue]of[[ie,Ae,0],[Te,ge,0],[ie,Ae,1],[Te,ge,0],[Te,ge,1],[ie,Ae,1]])C.push(be.x,be.y+k*Ue,be.z),N.push(Ge,Ue*.99+.005)},v=document.createElement("canvas");v.width=512,v.height=256;let b=v.getContext("2d");b.fillStyle="#16232a",b.fillRect(0,0,128,256);for(let G of[49,128,207])U(64,G,37,"#435056"),U(64,G,33,"#090f16"),U(64,G,27,G===49?"#1cd79c":"#223037"),G===49&&(b.shadowColor="#41ffad",b.shadowBlur=20,U(64,G,23,"#61ffc9"),U(64,G,16,"#cdfff2"),b.shadowBlur=0);for(let G of[1,2,3]){let se=G*128;if(b.fillStyle="#28343e",b.fillRect(se,0,128,256),b.fillStyle=G===3?"#ffb449":"#faf5df",b.fillRect(se+6,6,116,244),b.fillStyle="#172332",G===3)for(let oe of[24,138])b.beginPath(),b.moveTo(se+15,oe),b.lineTo(se+45,oe),b.lineTo(se+112,oe+49),b.lineTo(se+45,oe+98),b.lineTo(se+15,oe+98),b.lineTo(se+78,oe+49),b.fill();else b.font="bold 86px system-ui",b.textAlign="center",b.fillText(G===1?"4":"2",se+64,99),b.font="bold 49px system-ui",b.fillText("\u4E21",se+64,162),b.fillStyle="#137477",b.fillRect(se+6,182,116,52)}let L=new Mi(v);L.colorSpace=un,L.anisotropy=2;let C=[],N=[];for(let G of[1452,1791,2142,2346,2682,3072]){we(ae(G,-4.11,.03),ae(G,-4.11,2.83),.134,.134,4938594),we(ae(G,-4.11,-.06),ae(G,-4.11,.51),.37,.35,10132369),we(ae(G+.08,-4.11,3.5),ae(G+.34,-4.11,3.5),.72,1.36,2503740),O(G-.026,-4.11,2.84,.66,1.32,0);for(let oe of[4.04,3.63,3.22])we(ae(G-.23,-4.11,oe),ae(G,-4.11,oe),.49,.045,2634039);we(ae(G,-4.11,1.38),ae(G,-4.11,1.96),.25,.24,16763996)}for(let G of Ie)we(ae(G+6,-3.72,-.06),ae(G+6,-3.72,1.64),.076,.076,5200224),O(G+5.93,-3.72,1.63,.38,.71,1);for(let G=1245;G<1530;G+=30){let se=o(G),oe=o(G+8).sub(se).normalize(),le=se.clone().sub(o(G-8)).normalize(),k=oe.x*-le.z+oe.z*le.x>0,q=k?-4.39:4.39;Math.abs(oe.dot(le))>.99993||(we(ae(G,q,.98),ae(G,q,1.86),.07,.09,4477539),O(G-.1,q,1.26,.41,.75,3,!k))}let H=new _t;H.setAttribute("position",new Xe(C,3)),H.setAttribute("uv",new Xe(N,2));let ne=new tn(H,new $n({map:L,side:Kn}));nt.add(ne)}for(let v of fe){let b=Math.floor(v[0].z/260)+":"+Math.floor(v[0].x/420);rt.has(b)||rt.set(b,[]),rt.get(b).push(v)}for(let v of rt.values()){v.sort((U,L)=>L[2]-U[2]);let b=new vn(me,He,v.length);b.userData={p:v[v.length>>1][0],all:v.length,far:v.filter(U=>U[2]>=.34).length,mid:v.filter(U=>U[2]>=.13).length},Ct.add(b),v.forEach(([U,L,C,N,O],H)=>{J.position.copy(U),J.scale.set(C,N,L.length()+.04),J.lookAt(U.clone().add(L)),J.updateMatrix(),b.setMatrixAt(H,J.matrix),b.setColorAt(H,m(O))})}rt.clear(),fe.length=0;let jt,ln,vs,ri,Qi,ys,Sn=!1,On={},Qn=null,wo=0,es=0,ts=new Fs([[5790,300,13940],[4770,420,12100],[3900,510,10300],[3120,530,8740],[2200,425,6400],[1960,330,4900],[1870,260,3080],[1650,290,2110],[910,370,1100],[340,445,760],[55,400,140]].map(v=>g(...v)));ts.arcLengthDivisions=1200;let th=ts.getLength(),Ms=0,Bn=!0,Ss=!1;function Ao(v){let b=ts.getPointAt(v),U=ts.getTangentAt(v),L=ts.getTangentAt(Math.min(1,v+.035));jt=b.x,vs=b.y,ln=b.z,ri=Math.atan2(U.x,-U.z),Qi=Math.max(-.17,Math.min(.17,(Math.atan2(L.x,-L.z)-ri)*.55));let C=ar.smoothstep(v,.875,.975);ri+=C*(Math.atan2(-jt,ln)-ri),Qi*=1-C,ys=-.045+.09*Math.sin(v*Math.PI)-.39*ar.smoothstep(v,.955,1)}let Eo=qx(Hf);function nh(v){let b=new ui,U=new Ci(new Float32Array(v*4),4);b.setAttribute("urbanTile",U);let L=p(new vn(b,Eo,v));return L.count=0,L.frustumCulled=!1,L.instanceMatrix.setUsage(vo),U.setUsage(vo),L}let ea=new Map;for(let v of Q){let b=Math.floor(v.x/300)*100+Math.floor(v.z/300);ea.has(b)||ea.set(b,[]),ea.get(b).push(v)}function ih(v,b,U){for(let L=Math.floor((v.x-b)/300);L<=Math.floor((v.x+b)/300);L++)for(let C=Math.floor((v.z-b)/300);C<=Math.floor((v.z+b)/300);C++){let N=ea.get(L*100+C);if(N)for(let O of N){let H=(O.x-v.x)**2+(O.z-v.z)**2;H<=b*b&&U(O,H)}}}let ta=1,E=1;for(let v=1180;v<3260;v+=40){let b=0,U=0;ih(o(v),630,(L,C)=>{if(U++,C<32400){if(!L.cost){let N=0;rm({...L,near:!0},()=>N++),L.cost=N}b+=L.cost}}),ta=Math.max(ta,b),E=Math.max(E,U)}let V=nh(ta),re=nh(E),j=new ht().makeScale(0,0,0),ee=new Ke,ke=[],it=-1e3,Fe=0,Je=0;function ct(v,b){if(v.hidden!==b&&(v.hidden=b,v.saved||(v.saved=new ht,v.blocks.getMatrixAt(v.i,v.saved),v.roof>=0&&(v.tops=[0,1].map(U=>{let L=new ht;return v.roofLink.mesh.getMatrixAt(v.roof+U,L),L}))),v.blocks.setMatrixAt(v.i,b?j:v.saved),v.blocks.instanceMatrix.addUpdateRange(v.i*16,16),v.blocks.instanceMatrix.needsUpdate=!0,v.roof>=0)){let U=v.roofLink.mesh;for(let L of[0,1])U.setMatrixAt(v.roof+L,b?j:v.tops[L]);U.instanceMatrix.addUpdateRange(v.roof*16,32),U.instanceMatrix.needsUpdate=!0}}function St(){if(Pt&&Math.abs(gn-it)<10||!Pt&&it===-1e3)return;it=Pt?gn:-1e3;let v=[];if(Pt){let U=o(gn);ih(U,600,(L,C)=>{L.r=C,v.push(L)}),v.sort((L,C)=>L.r-C.r)}let b=new Set(v);for(let U of ke)b.has(U)||ct(U,!1);V.count=re.count=Fe=0;for(let U of v){if(U.x===1164&&U.z===1905){ct(U,!0);continue}U.near=U.r<22500&&Fe<80,U.near&&Fe++;let L=U.near?V:re;if(L.count+(U.near?U.cost:1)>L.instanceMatrix.count){ct(U,!1);continue}ct(U,!0);let C=U.rotation,N=Math.cos(C),O=Math.sin(C);rm(U,(H,ne,G,se,oe,le,k,q)=>{let Y=L.count++;J.position.set(U.x+H*N+G*O,ne+oe/2,U.z+G*N-H*O),J.rotation.set(0,C,0),J.scale.set(se,oe,le),J.updateMatrix(),L.setMatrixAt(Y,J.matrix),L.setColorAt(Y,ee.set(q)),L.geometry.attributes.urbanTile.setXYZW(Y,k,k===6?1:Math.max(1,Math.round(oe/(k===2?3.25:k===4?6:3.85))),(U.seed&3)/4,(U.seed>>>2&3)/4)})}for(let U of[V,re])if(U.count)for(let L of[U.instanceMatrix,U.instanceColor,U.geometry.attributes.urbanTile])L.clearUpdateRanges(),L.addUpdateRange(0,U.count*L.itemSize),L.needsUpdate=!0;ke=v,Je=Math.max(Je,Fe)}function zt(v,b){let U=document.createElement("canvas");U.width=1024,U.height=512;let L=U.getContext("2d");function C(Y,ie,Te,Ae,ge,be=0){L.fillStyle=ge,L.beginPath(),L.roundRect(Y,ie,Te,Ae,be),L.fill()}function N(Y,ie,Te){let Ae=L.createLinearGradient(0,Y,0,Y+ie);return Te.forEach((ge,be)=>Ae.addColorStop(be/(Te.length-1),ge)),Ae}function O(Y,ie,Te,Ae,ge){L.textAlign="center",L.font="bold "+Ae+"px system-ui",L.fillStyle=ge,L.fillText(Te,Y,ie)}let H=N(59,132,["#132633","#284351","#547581","#283e49","#1b3240"]);C(0,0,1024,256,N(0,256,["#74828d","#e6eced","#a1acb6","#f9faf8","#8b98a1"])),C(0,19,1024,10,v),C(0,43,1024,125,"#21313a"),C(0,172,1024,22,v),C(0,196,1024,5,"#345766");for(let Y=0;Y<4;Y++){let ie=3+255*Y;for(let Te=0;Te<2;Te++){let Ae=ie+Te*73;C(Ae+2,47,71,114,"#101e2b",7),C(Ae+5,52,65,106,H,6),C(Ae+8,58,59,4,"#f4e5b4b0"),C(Ae+6,135,62,17,"#235463"),C(Ae+14,64,2,73,"#ccd8da88"),C(Ae+55,64,2,73,"#ccd8da99"),L.fillStyle="#d6edff21",L.beginPath(),L.moveTo(Ae+8,121),L.lineTo(Ae+57,53),L.lineTo(Ae+67,53),L.lineTo(Ae+67,75),L.lineTo(Ae+8,142),L.fill()}C(ie+150,30,103,216,"#475563",5);for(let Te=0;Te<2;Te++){let Ae=ie+153+Te*50;C(Ae,33,47,210,"#ccd4d5",3),C(Ae+4,53,38,94,"#192734",6),C(Ae+7,56,32,88,H,4),C(Ae,172,47,22,v),C(Ae,196,47,5,"#345766"),C(Ae+4,232,39,4,"#82909b")}C(ie+193,23,16,6,"#e6784e"),Y===1&&(C(ie+33,7,106,31,"#16212b",3),O(ie+85,29,b?"\u829D\u6D66\u3075\u982D":"\u6D77\u5CB8\u901A\u308A",18,"#ffd991")),Y===2&&O(ie+71,224,"BAY   LINE",15,"#305260")}for(let Y=0;Y<2;Y++){let ie=Y*260;C(ie,256,260,256,"#dbe4e5"),C(ie,260,260,189,"#122836",18),C(ie+9,297,242,110,N(297,110,["#13242f","#2e5363","#6a8590","#223948"]),14),C(ie+122,298,7,107,"#15242a"),C(ie+13,392,234,12,"#192831"),C(ie+48,265,165,29,"#0b141b",5),O(ie+130,287,b?"\u829D\u6D66\u3075\u982D":"\u6D77\u5CB8\u901A\u308A",21,"#ffe298"),O(ie+25,285,"07",15,"#fdfaf0"),C(ie,416,260,19,v),C(ie,440,260,5,"#305971");for(let Te of[0,1])C(ie+9+Te*195,451,47,23,"#344854",7),C(ie+14+Te*195,455,37,11,Y?"#ff5246":"#fffac6",4),L.strokeStyle="#182b35",L.lineWidth=3,L.beginPath(),L.moveTo(ie+22+Te*127,403),L.lineTo(ie+85+Te*127,366),L.stroke();O(ie+130,470,"BAY  LINE",18,"#305260"),C(ie,486,260,26,"#5c707c")}C(520,256,504,256,"#a8b1b8");for(let Y=0;Y<15;Y++)C(525+Y*33,256,3,256,"#818e9b");let ne=new Mi(U);ne.colorSpace=un,ne.anisotropy=4;let G=new ui(2.78,2.92,11.51),se=G.attributes.uv;for(let Y=0;Y<24;Y++){let ie=Y>>2,Te=se.getX(Y),Ae=se.getY(Y);ie<2?se.setXY(Y,.003+.994*Te,.505+.49*Ae):ie<4?se.setXY(Y,.52+.47*Te,.012+.47*Ae):se.setXY(Y,((ie===4?!b:b)?0:260)/1024+.003+Te*.247,.006+Ae*.488)}let oe=new yn({map:ne,emissiveMap:ne,emissive:16777215,emissiveIntensity:.29}),le=[];function k(...Y){le.push(Y)}k(0,.58,0,2,.48,10.9,1977143);for(let Y of[-3.6,3.6]){k(0,.27,Y,2.39,.48,2.4,1451573),k(0,3.46,Y*.78,1.91,.34,3.24,8688542);for(let ie=-3;ie<=3;ie++)k(0,3.65,Y*.78+ie*.35,1.55,.064,.15,5597557)}for(let Y of[-1,1])k(0,3.41,5.48*Y,2.44,.2,.48,14870762);let q=new vn(me,new yn,le.length);return le.forEach(([Y,ie,Te,Ae,ge,be,Ge],Ue)=>{J.rotation.set(0,0,0),J.scale.set(Ae,ge,be),J.position.set(Y,ie,Te),J.updateMatrix(),q.setMatrixAt(Ue,J.matrix),q.setColorAt(Ue,ee.set(Ge))}),Array.from({length:4},()=>{let Y=p(new Gn),ie=new tn(G,oe);return ie.position.y=1.86,Y.add(ie,q.clone()),Y})}let at=zt("#00aeae",!1),Ot=zt("#f07736",!0);function hn(){for(let v=0;v<4;v++)for(let b of[!0,!1]){let U=(b?at:Ot)[v],L=b?-2.15:2.15,C=b?gn-5.9-v*12:4010-gn+v*12;U.visible=C>10&&C<a-10&&(!Pt||Ui!==0||!b),U.visible&&(U.position.copy(ae(C,L,.16)),U.lookAt(U.position.clone().add(ae(C+3.6,L,.16).sub(ae(C-3.6,L,.16)))))}}let Ht,Zt=[],En=[],st=[];{let U=function(k){b.beginPath(),b.moveTo(k[0],k[1]);for(let q=2;q<k.length;q+=2)b.lineTo(k[q],k[q+1])},se=function(k,q,Y){if(k-Y<641||k+Y>1598||q-Y<481||q+Y>2428)return!1;for(let ie=-Y;ie<=Y;ie+=2)for(let Te=-Y;Te<=Y;Te+=2)if(N[O(k+Te,q+ie)+3])return!1;return!0},v=document.createElement("canvas");v.width=960,v.height=1950;let b=v.getContext("2d",{willReadFrequently:!0});b.translate(-640,-480),b.fillStyle="#ff0000";for(let k of s.waterarea)U(k),b.fill();let L=b.getImageData(0,0,960,1950).data;Ht=(k,q)=>k>=640&&q>=480&&k<1600&&q<2430&&L[O(k,q)]>80,b.lineWidth=11,b.lineCap="round",b.strokeStyle="#00ff00";for(let k of[...s.road,...s.railway])k[0]<300||k[0]>1910||k[1]<100||k[1]>2700||(U(k),b.stroke());b.strokeStyle="#0000ff",b.lineWidth=24,b.beginPath();for(let k=1100;k<a;k+=4){let q=o(k);b.lineTo(q.x,q.z)}b.stroke();let C=()=>b.getImageData(0,0,960,1950).data,N=C(),O=(k,q)=>((Math.floor(q)-480)*960+Math.floor(k)-640)*4,H=(k,q,Y,ie,Te,Ae)=>{b.save(),b.translate(k,q),b.rotate(-Te),b.fillStyle=Ae,b.fillRect(-Y/2,-ie/2,Y,ie),b.restore()};for(let k of Q)H(k.x,k.z,k.w+3,k.d+3,k.rotation,"#0000ff");N=C();let ne=811,G=()=>(ne=ne*16807%2147483647)/2147483647;for(let k=620;k<2260;k+=12)for(let q=800;q<1510;q+=12){if(!se(q,k,6)||Ht(q,k)||G()<.51)continue;let Y=G(),ie=3+G()*6.2;for(let Te=0;Te<(Y>.74?2:1);Te++){let Ae=q+(G()-.5)*6,ge=k+(G()-.5)*6,be=1.45+G()*1.34;En.push([g(Ae,ie,ge),be,be*(1.02+G()*.66),be,[5865797,7772227,3694411,7704667,3892820][Math.floor(5*G())],Y*5]),Zt.push([g(Ae,ie/2-.3,ge),.31,ie+.54,.31,5392443])}}let oe=new Set;for(let k of s.road)if(!(k[0]<780||k[0]>1490||k[1]<560||k[1]>2190))for(let q=2;q<k.length;q+=2){let Y=k[q-2],ie=k[q-1],Te=k[q]-Y,Ae=k[q+1]-ie,ge=Math.hypot(Te,Ae);if(ge<3||ie>2130||ie<590)continue;let be=Math.atan2(Te,Ae),Ge=Te/ge,Ue=Ae/ge,ot=[Y,ie,Te,Ae].join();if(oe.has(ot))continue;oe.add(ot);let Re=-1;for(let Le=0;Le<=ge+2;Le+=2){let Oe=Le<ge&&Ht(Y+Le*Ge,ie+Le*Ue);if(Oe&&Re===-1&&(Re=Le),!Oe&&Re>=0){let dt=Math.min(Le,ge),Bt=(Re+dt)/2,Lt=Y+Ge*Bt,$e=ie+Ue*Bt;if(dt-Re>=4){Zt.push([g(Lt,.27,$e),8.06,1.28,dt-Re+.12,7634305,be]);for(let bt of[-1,1]){let Jt=Lt+Ue*bt*3.92,Xt=$e-Ge*bt*3.92;Zt.push([g(Jt,1.48,Xt),.23,.97,dt-Re+.06,10992318,be],[g(Jt,2.07,Xt),.25,.14,dt-Re+.06,5203568,be])}}Re=-1}}}let le=[];for(let k of s.road)if(!(k[0]<775||k[0]>1530||k[1]<570||k[1]>2280))for(let q=2;q<k.length;q+=2){let Y=k[q-2],ie=k[q-1],Te=k[q]-Y,Ae=k[q+1]-ie,ge=Math.hypot(Te,Ae);if(Y>=1351&&Y<=1353&&ie>=1624&&ie<=1883||Y===1345&&ie===731||Y===1267&&ie===955||ge<45||ie>2090||ie<590||Y>920&&Y<2140&&ie>2280&&Math.abs(ie-2480-(Y-1675)*.392)<40)continue;let be=Math.atan2(Te,Ae),Ge=Te/ge,Ue=Ae/ge;for(let ot=9;ot<ge-7;ot+=34+G()*49){let Re=G()<.5?-1:1,Le=Y+ot*Ge+Re*Ue*1.65,Oe=ie+ot*Ue-Re*Ge*1.65;if(Le<650||Le>1585||Oe<510||Oe>2405||N[O(Le,Oe)+1]<250||le.some(([Bt,Lt])=>(Bt-Le)**2+(Lt-Oe)**2<27))continue;le.push([Le,Oe]);let dt=[15001838,2573405,12863538,16758863,4613746,16777195][Math.floor(G()*6)];Math.abs(Le-1352)<5&&Oe>1624&&Oe<2141||Math.abs(Le-1267+(Oe-955)*.348)<4.2&&Oe>731&&Oe<1091||st.push([g(Le,1.03,Oe),dt,be+(Re<0?Math.PI:0)])}}}{let U=function(N){b.beginPath(),b.moveTo(N[0],N[1]);for(let O=2;O<N.length;O+=2)b.lineTo(N[O],N[O+1])},v=document.createElement("canvas");v.width=768,v.height=1536;let b=v.getContext("2d");b.scale(.75,.75),b.translate(-640,-480),b.fillStyle="#829263",b.fillRect(640,480,1024,2048),b.strokeStyle="#c8bfaf",b.lineWidth=10;for(let N of s.waterarea)U(N),b.stroke();b.strokeStyle="#b9b6a8",b.lineWidth=13;for(let N of s.road)N[0]>530&&N[0]<1850&&N[1]>360&&N[1]<2640&&(U(N),b.stroke());b.beginPath();for(let N=1100;N<a;N+=6){let O=o(N);b.lineTo(O.x,O.z)}b.lineWidth=22,b.strokeStyle="#555952",b.stroke();for(let{x:N,z:O,w:H,d:ne,rotation:G,seed:se}of Q)N<500||N>1800||O<380||O>2660||(b.save(),b.translate(N,O),b.rotate(-G),b.fillStyle=["#bcbcb3","#ada797","#a7a698","#c3bfb2"][se%4],b.fillRect(-H/2-6,-ne/2-6,H+12,ne+12),b.fillStyle="#8c8e89",b.fillRect(-H/2-2,-ne/2-2,H+4,ne+4),b.fillStyle="#646d73",b.fillRect(-H/2-1,-ne/2-1,H+2,ne+2),b.restore());b.globalAlpha=.46,b.fillStyle="#26382e";for(let[N,O]of En)b.beginPath(),b.ellipse(N.x+1,N.z+O,O*1.16,O*2.41,-.36,0,Math.PI*2),b.fill();let L=new Mi(v);L.colorSpace=un,L.flipY=!1;let C=z.material.onBeforeCompile;z.material.onBeforeCompile=N=>{C(N),N.uniforms.plan={value:L},N.fragmentShader=`uniform sampler2D plan;
`+N.fragmentShader.replace("diffuseColor.rgb*=.56",`vec2 city=(world.xz-vec2(640.,480.))/vec2(1024.,2048.);
    vec2 edge=smoothstep(vec2(0.),vec2(.088),min(city,1.-city));
    diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(plan,city).rgb,edge.x*edge.y);
    diffuseColor.rgb*=.56`)}}let Qt=p(new Gn);function kt(v,b){let U=new vn(v,new yn,b.length);for(let[L,[C,N,O,H,ne,G]]of b.entries())J.position.copy(C),J.scale.set(N,O,H),J.rotation.set(0,G||0,0),J.updateMatrix(),U.setMatrixAt(L,J.matrix),U.setColorAt(L,ee.set(ne));Qt.add(U)}let pi=new Map;for(let{x:v,z:b,w:U,d:L,rotation:C}of Q){let N=Math.hypot(U+8,L+8)/2;if(v+N<940||v-N>1550||b-N>2060)continue;let O={x:v,z:b,w:U/2+4,d:L/2+4,c:Math.cos(C),k:Math.sin(C)};for(let H=Math.floor((v-N)/64);H<=Math.floor((v+N)/64);H++)for(let ne=Math.floor((b-N)/64);ne<=Math.floor((b+N)/64);ne++){let G=H*1024+ne;pi.has(G)||pi.set(G,[]),pi.get(G).push(O)}}let bn=[],or=[];for(let v=1990;v<=3380;v+=9){let b=o(v+1).sub(o(v-1)),U=Math.atan2(b.x,b.z);for(let L of[-1,1]){let C=ae(v,12*L),N=v*2.52+L*4.3;if(Ht(C.x,C.z)||Ht(C.x+3,C.z)||Ht(C.x-3,C.z)||Ht(C.x,C.z+4)||Ht(C.x,C.z-4)||pi.get(Math.floor(C.x/64)*1024+Math.floor(C.z/64))?.some(G=>{let se=C.x-G.x,oe=C.z-G.z;return Math.abs(se*G.c-oe*G.k)<G.w&&Math.abs(se*G.k+oe*G.c)<G.d}))continue;let H=11.65+2.8*Math.sin(N),ne=3.05+.55*Math.cos(N*.3);or.push([g(C.x,0,C.z),1,1,1,16777215,U+(L<0?Math.PI:0)]),bn.push([g(C.x,H,C.z),ne,ne*1.25,ne*.91,[7507280,6259795,9282904,5405013,8098651][v%5],U+N])}}pi.clear();let zn=new js(1,0);zn.deleteAttribute("uv");let ns=zn.attributes.position,Wt=zn.attributes.normal;for(let v=0;v<ns.count;v++){let b=g(0,0,0).fromBufferAttribute(Wt,v).lerp(g(0,0,0).fromBufferAttribute(ns,v),.74).normalize();Wt.setXYZ(v,b.x,b.y,b.z)}let fn=[];for(let v=0;v<zn.attributes.position.count;v++){let b=zn.attributes.position.getY(v);fn.push(.88+.32*b,.91+.22*b,.86+.09*b)}let ai=[],rn=[],dn=[];function Wn(v,b,U,L,C,N,O,H){let ne=v.attributes;for(let G=0;G<ne.position.count;G++){let se=g().fromBufferAttribute(ne.position,G),oe=g().fromBufferAttribute(ne.normal,G);ai.push(se.x*C+b,se.y*N+U,se.z*O+L),rn.push(oe.x,oe.y,oe.z);let le=G*3;v===zn?dn.push(fn[le]*H,fn[le+1]*H,fn[le+2]*H):dn.push(...ee.set(H).toArray())}}function Ro(v){let b=new _t;for(let[U,L]of[["position",ai],["normal",rn],["color",dn]])b.setAttribute(U,new Xe(L,3)),L.length=0;kt(b,v),Qt.children.at(-1).material.vertexColors=!0}Wn(zn,0,0,0,1,1,1,1),Wn(zn,.36,-.46,.27,.96,.79,.91,.55),Ro(bn),mm(Qt.children.at(-1));let Zf=new qi().rotateX(-Math.PI/2).toNonIndexed();Wn(new us(.18,.27,1,5,1,!0).toNonIndexed(),0,5.25,0,1,10.5,1,6837571),Wn(Zf,3,1.32,0,6,1,9.2,13158073),Wn(Zf,0,1.44,0,1.9,1,9,6386759),Ro(or);let Jf=new js(1,0),$f=Jf.attributes.normal,i_=Jf.attributes.position;for(let v=0;v<$f.count;v++){let b=g().fromBufferAttribute($f,v).lerp(g().fromBufferAttribute(i_,v),.68).normalize();$f.setXYZ(v,b.x,b.y,b.z)}let Co=new Map;for(let v of Zt){let b=Math.floor(v[0].z/480);Co.has(b)||Co.set(b,[]),Co.get(b).push(v)}for(let v of Co.values())kt(me,v);Co.clear(),kt(Jf,En);function mm(v){v.material.onBeforeCompile=b=>{b.uniforms.breezeTime=$,b.vertexShader=`uniform float breezeTime;
`+b.vertexShader.replace("#include <project_vertex>",Nt.project_vertex.replace("mvPosition = modelViewMatrix",`
     vec2 root=instanceMatrix[3].xz;
     vec2 eye=root-cameraPosition.xz;
     float gust=sin(breezeTime*1.57+dot(root,vec2(.096,.052)));
     float bend=max(0.,position.y+.8);
     mvPosition.xz+=vec2(.031,.017)*gust*bend*bend*(1.-smoothstep(1600.,19600.,dot(eye,eye)));
     mvPosition = modelViewMatrix`))}}mm(Qt.children.at(-1));let b2=(()=>{let U=new Uint8Array(2097152);U.fill(255);for(let O of s.road)for(let H=2;H<O.length;H+=2){let ne=O[H-2]-640,G=O[H-1]-480,se=O[H]-640,oe=O[H+1]-480;if(Math.min(ne,se)>1031||Math.max(ne,se)<-7||Math.min(G,oe)>2055||Math.max(G,oe)<-7||ne+640>920&&ne+640<2140&&G+480>2280&&Math.abs(G+480-2480-(ne+640-1675)*.392)<40)continue;let le=se-ne,k=oe-G,q=le*le+k*k;if(q)for(let Y=Math.max(0,Math.min(G,oe)-6);Y<Math.min(2048,Math.max(G,oe)+7);Y++){let ie=Math.max(0,Math.min(ne,se)-6),Te=Math.min(1024,Math.max(ne,se)+7);if(Math.abs(k)>Math.abs(le)){let Ae=ne+(Y-G)*le/k;ie=Math.max(ie,Math.floor(Ae-9)),Te=Math.min(Te,Math.ceil(Ae+10))}for(let Ae=ie;Ae<Te;Ae++){let ge=Math.max(0,Math.min(1,((Ae-ne)*le+(Y-G)*k)/q)),be=(Ae-ne-le*ge)**2+(Y-G-k*ge)**2;be<39&&(U[Y*1024+Ae]=Math.min(U[Y*1024+Ae],Math.round(40*Math.sqrt(be))))}}}let L=new Nn(U,1024,2048,rr);L.minFilter=L.magFilter=an,L.needsUpdate=!0;let C=new yn({color:6844279});C.onBeforeCompile=O=>{O.uniforms.streetField={value:L},O.vertexShader=`varying vec2 laneCoord;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
laneCoord=uv;`),O.fragmentShader=`uniform sampler2D streetField; varying vec2 laneCoord;
`+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 at=vec2(laneCoord.x,1.-laneCoord.y)*vec2(1000.,1810.)+vec2(12.5,16.5);
   float d=texture2D(streetField,at/vec2(1024.,2048.)).r*6.375;
   float aa=clamp(fwidth(d)*.52,.035,.48);
   if(d>4.28)discard;
   float curb=smoothstep(3.4-aa,3.4+aa,d);
   float marking=1.-smoothstep(.055,.055+aa,abs(d-2.93));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.41,.408,.385),curb);
   diffuseColor.rgb+=vec3(.58,.56,.48)*marking*min(1.,.085/aa);
  `)};let N=new tn(new qi(1e3,1810),C);return N.rotation.x=-Math.PI/2,N.position.set(1152,1.018,1401),Qt.add(N),L})();function s_(){let L=document.createElement("canvas");L.width=512,L.height=512;let C=L.getContext("2d"),N=["BAY  WHARF","\u829D \u6D66 \u3075 \u982D","PORT  INN","\u6D77 \u5CB8 \u901A \u308A","BAY  MARKET","\u829D\u6D66\u66F8\u5E97","SORA  HALL","CAFE   07"],O=[1394260,11425842,3561590,12144960,2650478,3360865,1659507,9455670];for(let ge=0;ge<8;ge++){C.fillStyle="#"+O[ge].toString(16).padStart(6,"0"),C.fillRect(0,ge*64,512,64),C.font="bold 45px system-ui",C.textAlign="center",C.fillStyle="#fff3cf",C.fillText(N[ge],256,49+ge*64);for(let be of[0,1])C.fillRect(20+be*436,29+ge*64,36,5),C.fillRect(31+be*436,20+ge*64,14,4)}let H=new Mi(L);H.colorSpace=un,H.anisotropy=4;let ne=[],G=[],se=[];function oe(ge,be,Ge,Ue){let ot=1-(Ue+1)/8+.003,Re=1-Ue/8-.003;for(let[Le,Oe]of[[ge,be],[be,ge]])ne.push(Le.x,Le.y,Le.z,Oe.x,Oe.y,Oe.z,Le.x,Le.y+Ge,Le.z,Oe.x,Oe.y,Oe.z,Oe.x,Oe.y+Ge,Oe.z,Le.x,Le.y+Ge,Le.z),G.push(0,ot,1,ot,0,Re,1,ot,1,Re,0,Re)}function le(ge,be,Ge,Ue,ot){let Re=ge.clone().lerp(be,.5);J.position.copy(Re),J.lookAt(be),J.scale.set(Ge,Ue,ge.distanceTo(be)),J.updateMatrix(),se.push([J.matrix.clone(),ot])}for(let ge of Q){let Bt=function(Lt,$e,bt){return g(ge.x+Lt*Oe+$e*dt,bt,ge.z-Lt*dt+$e*Oe)};if(ge.z<565||ge.z>2210||ge.x<860||ge.x>1530)continue;let{w:be,d:Ge,h:Ue,rotation:ot,kind:Re,seed:Le}=ge,Oe=Math.cos(ot),dt=Math.sin(ot);if(!(ge.x===1164&&ge.z===1905)){if(Ue>8&&be>9&&Ge>8&&ge.x>975&&ge.x<1400){let Lt=Le%3===0?16375712:12106936,$e=Ge/2+.35;for(let bt of[-1,1]){let Jt=Bt(-Math.min(4,be*.3),$e*bt,3.2),Xt=Bt(Math.min(4,be*.3),$e*bt,3.2);le(Jt,Xt,1.47,.33,Le%2?2389620:10901561);for(let Xn of[-1.5,1.5])le(Bt(Xn,$e*bt,0),Bt(Xn,$e*bt,3.1),.22,.26,Lt)}}if(Ue>19&&be>15&&Ge>10&&Le%4===1){let Lt=ge.z>1530?1:-1,$e=Math.min(be*.8,18),bt=Bt(-$e*.5,Lt*Ge*.4,Ue+2.1),Jt=Bt($e*.5,Lt*Ge*.4,Ue+2.1);for(let Xt of[-1,1])le(Bt($e*.37*Xt,Lt*Ge*.4,Ue),Bt($e*.37*Xt,Lt*Ge*.4,Ue+2.2),.22,.2,3295068);oe(Lt>0?bt:Jt,Lt>0?Jt:bt,$e/8,[0,2,4,5,6,7][(Le>>>4)%6])}if(!(Ue<15||be<16||Ge<10||!(ge.x>960&&ge.x<1400))&&Re===0&&Ue>=51){let Lt=ge.z>1915||ge.z<1100,$e=Le%3?Ue*.82:Ue;for(let bt of[-1,1])for(let Jt of[-1,1]){let Xt=Bt(bt*be*.497,Jt*Ge*.497,3.9);le(Xt,Bt(bt*be*.497,Jt*Ge*.497,$e+.44),1.05,1.05,Lt?11632992:7574954)}for(let bt of[-1,1]){let Jt=bt*(Ge/2+.23);for(let Xt=0;Xt<4;Xt++){let Xn=be*(-.36+.24*Xt);le(Bt(Xn,Jt,3.9),Bt(Xn,Jt,$e),.42,.42,Lt?15262159:3295068)}if(be>30&&$e>38)for(let Xt=5;Xt<$e-15;Xt+=15)for(let Xn of[-1,1])le(Bt(be*.116*Xn,Jt,Xt),Bt(0,Jt,Xt+15),.46,.46,15262159)}}}}for(let[ge,be]of Ie.entries()){let Ge=ge?12017212:1474179;for(let Ue of[-1,1]){let ot=(Re,Le,Oe)=>ae(be+Re,Ue*Le,Oe);for(let Re=-69;Re<=27;Re+=6)le(ot(Re,9.1,-2),ot(Re,9.1,6.1),.32,.32,15262159),le(ot(Re,9.05,3.6),ot(Re,7.45,5.8),.2,.24,Ge),Re<27&&(le(ot(Re,9.1,5.39),ot(Re+6,9.1,5.39),.16,.63,Ge),le(ot(Re,9.1,-.76),ot(Re+6,9.1,-.76),.26,1.37,3295068));for(let Re of[-68,25]){let Le=ot(Re-1.45,3.1,6.21),Oe=ot(Re-1.45,9.05,6.21);le(Le,Oe,.26,.16,3295068),oe(Ue>0?Oe:Le,Ue>0?Le:Oe,.85,ge?3:1)}}for(let Ue of[-68,-45,-21,3,25])for(let ot of[-1,1]){if(ge){let dt=ae(be+Ue,ot*8.85,6.08),Bt=ae(be+Ue,ot*5.2,7.55),Lt=ae(be+Ue,0,6.7);le(dt,Bt,.31,.25,Ge),le(Bt,Lt,.31,.25,Ge),le(dt,Lt,.18,.17,15262159),le(Bt,ae(be+Ue,ot*5.2,6.34),.19,.16,15262159),Ue<25&&le(Bt,ae(be+Ue+(Ue===-68?23:Ue===3?22:24),ot*5.2,7.55),.26,.2,Ge);continue}let Re=ae(be+Ue,ot*8.85,6.08),Le=ae(be+Ue,ot*3.5,8.11),Oe=ae(be+Ue,0,8.36);le(Re,Le,.25,.24,15262159),le(Le,Oe,.25,.24,15262159),le(Re,ae(be+Ue,0,6.65),.19,.19,Ge);for(let dt of[2,4,6])le(ae(be+Ue,ot*dt,6.65-dt*.063),ae(be+Ue,ot*dt,dt<=3?8.19:8.1-(dt-3.5)*.38),.115,.12,15262159)}}function k(ge,be,Ge,Ue,ot,Re,Le,Oe=0){J.position.set(ge,be,Ge),J.scale.set(Ue,ot,Re),J.rotation.set(0,Oe,0),J.updateMatrix(),se.push([J.matrix.clone(),Le])}function q(){let Ge=14195540,Ue=10044718,ot=2384485;function Re($e,bt,Jt,Xt,Xn,bs,lr){k(1164+$e,bt,1937+Jt,Xt,Xn,bs,lr)}Re(0,10.75,-32,12.6,21.5,78,Ue),Re(0,10.75,6.97,13.5,21.5,1.2,Ue),Re(0,3.5,7.75,6.3,7,1.2,3295068);for(let $e of[-4.9,0,4.9]){for(let bt of[10.5,16.2])Re($e,bt,7.69,2.7,4,.26,3295068),Re($e,bt,7.87,.19,4,.17,Ge);Re($e,4,7.98,.4,8,.4,15262159)}Re(0,7.4,8.12,13.8,.61,2,15262159),Re(0,1,9.4,8,.6,3.5,10918535),Re(0,.44,9.7,9,.58,4.5,11906201);for(let $e=-66;$e<6;$e+=6){Re(-6.36,10,$e,.48,20,.5,14727570);for(let bt of[4,10,16])Re(-6.42,bt,$e+2.75,.39,3.9,3.1,3295068),Re(-6.65,bt,$e+2.75,.18,3.5,.16,Ge),Re(-6.66,bt-2,$e+2.75,.48,.34,3.6,15262159)}for(let $e of[1,7,19,21])Re(0,$e,-32,13.7,.74,78,15262159);for(let $e of[-1,1]){let bt=g(1164+6.9*$e,21.5,1905),Jt=g(1164,25,1905);le(bt,Jt,78,.6,ot)}Re(0,25,0,13.6,21,14,Ue);for(let $e of[-1,1])for(let bt of[-1,1])Re($e*6.6,26,bt*6.9,1.1,21,1.14,16043168);for(let $e of[22,25,36,37])Re(0,$e,0,15.4,.67,15.4,15262159);let Le=document.createElement("canvas");Le.width=Le.height=256;let Oe=Le.getContext("2d");Oe.fillStyle="#fff2c9",Oe.fillRect(0,0,256,256),Oe.translate(128,128),Oe.strokeStyle="#273741",Oe.lineWidth=12,Oe.beginPath(),Oe.arc(0,0,119,0,Math.PI*2),Oe.stroke();for(let $e=0;$e<60;$e++)Oe.fillStyle="#263d50",Oe.fillRect($e%5?-1:-4,-109,$e%5?2:8,$e%5?8:21),Oe.rotate(Math.PI/30);Oe.rotate(-Math.PI/3),Oe.fillRect(-6,-69,12,80),Oe.rotate(2.1),Oe.fillRect(-4,-94,8,105);let dt=new Mi(Le);dt.colorSpace=un;let Bt=new Dr(4.52,48),Lt=new $n({map:dt});for(let $e=0;$e<4;$e++){let bt=$e*Math.PI/2,Jt=new tn(Bt,Lt);Jt.position.set(1164+7.24*Math.sin(bt),30.5,1937+7.24*Math.cos(bt)),Jt.rotation.y=bt,Qt.add(Jt)}for(let $e=0;$e<8;$e++)Re(0,37.8+$e*.65,0,15-$e*1.32,.75,15-$e*1.32,ot);Re(0,44,0,4.6,3.25,4.6,Ge);for(let $e of[-1,1])for(let bt of[-1,1])Re($e*2.24,44,bt*2.24,.38,3.6,.38,3295068);Re(0,45.85,0,5.6,.56,5.6,ot),Re(0,47.1,0,2,2,2,ot),Re(0,50,0,.27,5,.27,Ge)}if(q(),Q.find(ge=>ge.x===1320&&ge.z===996&&ge.h>50)){let ge=(be,Ge,Ue)=>g(1320+be*Math.cos(1.84)-Ue*Math.sin(1.84),Ge,996+be*Math.sin(1.84)+Ue*Math.cos(1.84));for(let be of[-1,1]){for(let Ge=0;Ge<2;Ge++){let Ue=Ge?29:0,ot=Ge?19:28;for(let Re=0;Re<12;Re++){let Le=function(dt){return ge(Ue-28+28*dt,70+ot*Math.sin(dt*Math.PI)*.7,be*9.2)};le(Le(Re/12),Le((Re+1)/12),.54,.67,15262159);let Oe=Le(Re/12);Re>0&&le(ge(Ue-28+28*Re/12,70,be*9.2),Oe,.29,.28,8434622),Re%3===0&&le(Oe,ge(Ue-28+28*Re/12,Oe.y,0),.4,.45,3295068)}}for(let Ge of[-31,0,31])le(ge(Ge,5,be*13.8),ge(Ge*.81,72,be*11.65),.85,.89,13559786)}}function ie(){let ge=(be,Ge,Ue)=>g(1176+be*.56-Ue*.828,Ge,956+be*.828+Ue*.56);for(let be of[-1,1]){for(let Ge of[-1,1])le(ge(Ge*7,16,be*5),ge(0,33,be*2.3),.92,1.1,1276298);le(ge(-7,16,be*5),ge(7,16,be*5),1.26,1,15262159);for(let Ge=0;Ge<36;Ge++){let Ue=Ge*Math.PI/18,ot=(Ge+1)*Math.PI/18,Re=Le=>ge(15.5*Math.cos(Le),33+15.5*Math.sin(Le),be*1.7);if(le(Re(Ue),Re(ot),.25,.26,15262159),Ge%2===0&&(le(ge(0,33,be*1.7),Re(Ue),.115,.12,15381618),be>0)){let Le=ge(15.5*Math.cos(Ue),33+15.5*Math.sin(Ue),0);k(Le.x,Le.y-1,Le.z,2.12,1.86,2.12,[14375734,16760403,3249313][Ge/2%3]),k(Le.x,Le.y-.75,Le.z,2.16,.85,2.16,3295068)}}}le(ge(0,33,-3),ge(0,33,3),2.4,2.4,12870712)}ie();let Te=new vn(me,new yn,se.length);se.forEach(([ge,be],Ge)=>{Te.setMatrixAt(Ge,ge),Te.setColorAt(Ge,ee.set(be))}),Qt.add(Te);let Ae=new _t;Ae.setAttribute("position",new Xe(ne,3)),Ae.setAttribute("uv",new Xe(G,2)),Qt.add(new tn(Ae,new $n({map:H,side:Zi})))}s_();let gm=[];for(let v=6;v<a-6;v+=12){let b=o(v),U=o(v+5).sub(o(v-5));gm.push([b.add(g(0,-1,0)),10,2,12.4,7370881,Math.atan2(U.x,U.z)])}let xm=p(new Gn);kt(me,gm),xm.add(Qt.children.at(-1));let sh=1190,Pt=!0,gn=sh,mi=0,gi=0,Ti=!1,is=!0,Ui=0,Fi=0,rh=0,Kf=0,_m=0,ah=!1;function vm(){gn=sh,mi=0,gi=0,Ti=!1,is=!0,Ui=0,Fi=0}function oh(){Ms=0,Ao(0),Bn=!0,Ss=!1}function ym(){cn("rail").classList.toggle("selected",Pt),cn("air").classList.toggle("selected",!Pt),cn("controls").innerHTML="";for(let[v,b]of Pt?[["down","\u6E1B\u901F"],["free","\u60F0\u884C"],["up","\u52A0\u901F"]]:[["Left","\u21B6"],["Right","\u21B7"],["Up","\u2191"],["Down","\u2193"]]){let U=document.createElement("button");U.textContent=b,U.dataset.k=v,Pt?U.onclick=()=>Mm(v):(U.onpointerdown=L=>{U.setPointerCapture(L.pointerId),Sm(v)},U.onlostpointercapture=()=>On[v]=0),cn("controls").append(U)}}function Mm(v){if(!(Ti&&gi===1)){if(Ti){if(v!=="up")return;bm()}is=!1,Fi=v==="up"?1:v==="down"?-1:0,Sn=!0,Oi()}}function Sm(v){Bn=Ss=!1,Sn=!0,On[v]=1}function bm(){Ui=0,Ti=!1,gi++,Fi=1}function Tm(){Pt&&mi===0&&!is&&Fi===0&&(Fi=1),Pt&&Ti&&(gi===1?vm():bm()),!Pt&&Ss&&oh(),Sn=!Sn,Oi()}function jf(v){Sn=!1,On={},Qn=null,Pt=v,ym(),Oi()}let Qf=new Map,wm=new yn({vertexColors:!0});wm.onBeforeCompile=v=>{v.uniforms.cityTime=$,v.vertexShader=`uniform float cityTime;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float phase=instanceMatrix[3].z*.74+instanceMatrix[3].x;
 float sway=sin(cityTime*1.27+phase);
 float turn=.54*sin(cityTime*.87+phase)*smoothstep(.36,.95,sway)*smoothstep(1.35,1.54,position.y);
 transformed.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*position.xz;
 transformed.z+=.018*sway*smoothstep(.35,1.65,position.y);
 transformed.y+=.006*sin(cityTime*2.12+phase)*smoothstep(.91,1.45,position.y);`)};for(let[v,b]of Ie.entries()){let U=new Map,L=[],C=[2376282,13933141,5663094,8734282,4286299,14272165,4548488];for(let N of[-1,1]){let O=v?[-61,-52,-50.8,-36,-27,-15,-7,-5.8,6,21]:[-64,-54,-43,-41.8,-34,-17,-11.5,-2,6,14,20];for(let[H,ne]of O.entries()){let Le=function(dt,Bt,Lt,$e,bt,Jt,Xt,Xn,bs=0,lr=0,Po=6){let na=m(dt);function Lo(oi,Ts){let ws=(oi+.5)*2*Math.PI/Po,cr=Ts?Jt:bt,ia=Bt+Math.cos(ws)*cr+bs*Ts,c_=$e+Math.sin(ws)*cr*Xn+lr*Ts;return g(ia,Lt+Ts*Xt,c_)}function td(oi,Ts,ws){let cr=Ts.clone().sub(oi).cross(ws.clone().sub(oi)).normalize();for(let ia of[oi,Ts,ws])Ae.push(...ia.toArray()),be.push(...cr.toArray()),ge.push(...na.toArray())}for(let oi=0;oi<Po;oi++){let Ts=Lo(oi,0),ws=Lo(oi,1),cr=Lo(oi+1,0),ia=Lo(oi+1,1);td(Ts,ws,cr),td(cr,ws,ia),oi>0&&oi<Po-1&&td(Lo(0,1),ia,ws)}},G=H+v*17+N*5+16,se=b+ne+(N===1?2:0),oe=N*(4.98+1.67*(G*7%11)/11),le=ae(se,oe,.974),k=ae(se+Math.sin(G*2.85)*1.22,0,1).sub(le),q=Math.atan2(k.x,k.z)+Math.sin(G*2)*.45,Y=.91+.033*(G%6),ie=G%5;ne===-17&&(ie=0);let Te=new ht().makeRotationY(q).scale(g(Y,Y,Y)).setPosition(le);if(U.has(ie)||U.set(ie,[]),U.get(ie).push(Te),L.push([se,Math.abs(oe)]),Qf.has(ie))continue;let Ae=[],ge=[],be=[];G=ie+3;let Ge=C[G%7],Ue=[15186328,15844772,13277297][G%3],ot=G%3===2?4993580:2434352,Re=[3225931,5789793,2966106][G%3];for(let dt of[-1,1]){let Bt=.059*dt;Le(2895413,dt*.112,0,Bt+.044,.087,.077,.102,1.65),Le(Re,dt*.112,.081,Bt,.076,.112,.79,1.04,-dt*.018,-Bt),Le(Ge,dt*.237,1.065,0,.069,.081,.338,1,-dt*.043),dt===1&&G%3===0?(Le(Ge,.24,1.02,.042,.071,.059,.15,.99,-.122,.21),Le(Ue,.12,1.15,.248,.052,.049,.1,.83),Le(2041652,.116,1.196,.275,.066,.066,.147,.26,0,.02,4)):(Le(Ge,dt*.25,.86,.062,.056,.069,.229,1,-dt*.014,-.065),Le(Ue,dt*.25,.79,.068,.046,.052,.103,.88))}G%4===0&&Le(Re,0,.49,0,.253,.177,.44,.74),Le(Ge,0,.778,0,.216,.239,.6,.68),Le(Ge,0,1.378,0,.239,.132,.076,.68),Le(Ue,0,1.444,0,.071,.069,.11,1),Le(Ue,0,1.5,.023,.095,.138,.194,1.06);for(let dt of[-1,1])Le(3681833,dt*.047,1.604,.141,.012,.012,.022,.66,0,0,4);Le(ot,0,1.663,.005,.149,.095,.098,1.12),Le(ot,0,G%4===0?1.37:1.545,-.083,.11,.134,G%4===0?.31:.14,.64),G%3===0&&Le(4667699,0,.946,-.197,.19,.165,.41,.56),G%3===1&&(Le(6833463,.298,.436,.065,.144,.133,.31,1.48,0,0,4),Le(4666407,.28,.737,.065,.024,.022,.106,1));let Oe=new _t;Oe.setAttribute("position",new Xe(Ae,3)),Oe.setAttribute("normal",new Ft(Int8Array.from(be,dt=>Math.round(dt*127)),3,!0)),Oe.setAttribute("color",new Ft(Uint8Array.from(ge,dt=>Math.round(dt*255)),3,!0)),Qf.set(ie,Oe)}for(let[H,ne]of L.splice(0)){let G=o(H+1).sub(o(H-1)).normalize(),se=g(0,1,0),oe=new ht().makeBasis(G,se.clone().cross(G),se).scale(g(1.32,.95,1)).setPosition(ae(H,N*ne,.967)),le=B[v].children.find(k=>k.material===ve);le&&(le.userData.more??=[]).push(oe)}}for(let[N,O]of U){let H=new vn(Qf.get(N),wm,O.length);O.forEach((ne,G)=>H.setMatrixAt(G,ne)),B[v].add(H)}for(let N of[...B[v].children])if(N.userData.more){let O=new vn(he,ve,N.count+N.userData.more.length);O.instanceMatrix.array.set(N.instanceMatrix.array),N.userData.more.forEach((H,ne)=>O.setMatrixAt(ne+N.count,H)),B[v].remove(N),B[v].add(O)}}{let v=new Map,b=[];for(let C of s.road)for(let N=2;N<C.length;N+=2)for(let O of[N-2,N]){let H=C[O],ne=C[O+1];if(H<985||H>1440||ne<605||ne>2200)continue;let G=C[N*2-2-O]-H,se=C[N*2-1-O]-ne,oe=Math.hypot(G,se);if(oe<13)continue;let le=H*1e4+ne;v.has(le)||v.set(le,{x:H,z:ne,arms:[]});let k=v.get(le).arms;k.some(q=>q.u*G+q.v*se>oe*.84)||k.push({u:G/oe,v:se/oe})}let U=[];for(let{x:C,z:N,arms:O}of v.values())if(!(O.length<3||O.length>4||Ht(C,N)||U.some(([H,ne])=>Math.hypot(C-H,N-ne)<30))&&!O.some(H=>O.some(ne=>H!==ne&&H.u*ne.u+H.v*ne.v>.47))){U.push([C,N]);for(let{u:H,v:ne}of O){let G=(oe,le,k)=>g(C+H*oe+le*ne,k,N+ne*oe-le*H);if(Ht(C+H*8,N+ne*8))continue;let se=Math.atan2(H,ne);for(let oe=-3;oe<=3;oe++)b.push([G(7,oe*.82,1.045),.43,.02,2.85,14737359,se]);b.push([G(9.5,1.5,1.045),2.83,.02,.28,15723483,se]),b.push([G(5,4.25,3.72),.17,5.6,.17,5529963,se],[G(5,3,6.35),2.6,.13,.16,5792618,se],[G(5,1.77,6.11),1.57,.61,.34,2569536,se]),b.push([G(5,Math.abs(H)>.7?1.3:2.22,6.1),.31,.28,.38,Math.abs(H)>.7?3726498:16737614,se])}}if(b.length){let C=b.filter(O=>O[2]<.05),N=b.filter(O=>O[2]>=.05);kt(Zf,C),kt(me,N)}let L=new vn(he,ve,bn.length);bn.forEach(([C,N],O)=>{let H=new ht().makeRotationX(-Math.PI/2).scale(g(N*3.4,N*4,1)).setPosition(C.x+.55,1.46,C.z+1.45);L.setMatrixAt(O,H)}),Qt.add(L)}let Am=[],Em=(()=>{let v=[],b=[],U=[];function L(oe,le,k,q,Y){let ie=v.length/3;for(let Te of[oe,le,k,q])v.push(...Te),b.push(...m(Y).toArray());U.push(ie,ie+1,ie+2,ie,ie+2,ie+3)}let C=(oe,le,k,q)=>[[-oe,le,q],[-oe,le,k],[oe,le,k],[oe,le,q]],N=C(.89,.16,2.22,-2.23),O=C(.943,.83,2.18,-2.22),H=C(.884,.86,1.73,-1.84),ne=C(.709,1.46,.87,-1.32);for(let[oe,le,k]of[[N,O,16777215],[O,H,15987699],[H,ne,5796483]])for(let q=0;q<4;q++){let Y=(q+1)%4;L(oe[q],oe[Y],le[Y],le[q],k)}L(...ne,16777215);for(let oe of[-1,1]){for(let le of[-1.42,1.45]){let k=oe*.95;for(let q=0;q<4;q++){let Y=ie=>[k,.327+.322*Math.sin(ie*.785398),le+.322*Math.cos(ie*.785398)];L([k,.327,le],Y(q*2),Y(q*2+1),Y(q*2+2),2369077)}}for(let le of[-1,1]){let k=le*2.24;L([oe*.38,.49,k],[oe*.85,.49,k],[oe*.85,.694,k],[oe*.38,.694,k],le>0?16775123:14762804)}}let G=new _t;G.setAttribute("position",new Xe(v,3)),G.setAttribute("color",new Xe(b,3)),G.setIndex(U),G.computeVertexNormals();let se=new yn({side:Kn,vertexColors:!0});return se.onBeforeCompile=oe=>{oe.vertexShader=oe.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  if(color.b<.97||color.r<.97) vColor.rgb=color;`)},[G,se]})();{let v=new Map;for(let b of st){let U=Math.floor(b[0].z/330);v.has(U)||v.set(U,[]),v.get(U).push(b)}for(let[b,U]of v){let L=new vn(...Em,U.length);U.forEach(([C,N,O],H)=>{L.setMatrixAt(H,new ht().makeRotationY(O).setPosition(C)),L.setColorAt(H,m(N))}),Am.push([b*330+165,L]),Qt.add(L)}}function ed(v,b,U,L,C){return(()=>{let N=[0];for(let oe=1;oe<v.length;oe++)N.push(N[oe-1]+v[oe].distanceTo(v[oe-1]));let O=N.at(-1),H=new vn(...Em,b),ne=[15199464,2320757,9517099,13809038,3491671,15790579];for(let oe=0;oe<b;oe++)H.setColorAt(oe,m(ne[oe%6]));H.instanceMatrix.setUsage(vo),H.frustumCulled=!1,C.add(H);let G=g(),se=-1;return oe=>{if(H.visible=C===Qt?Pt:Pt?gn<2850:ln<7e3,!(!H.visible||oe===se)){se=oe;for(let le=0;le<b;le++){let k=le%2?1:-1,q=(O+(Math.floor(le/2)+.18*Math.sin(le*4.7)+.5)*2*O/b+k*oe*(k>0?L:L*.9)%O)%O,Y=0,ie=N.length-1;for(;ie-Y>1;){let be=ie+Y>>1;N[be]<=q?Y=be:ie=be}let Te=v[Y],Ae=v[ie],ge=Math.atan2(Ae.x-Te.x,Ae.z-Te.z);G.lerpVectors(Te,Ae,(q-N[Y])/(N[ie]-N[Y])),G.x+=k*U*Math.cos(ge),G.z-=k*U*Math.sin(ge),J.rotation.set(0,ge+(k<0?Math.PI:0),0),J.position.copy(G),J.scale.set(1,le%5===0?1.18:1,le%5===0?1.1:1),J.updateMatrix(),H.setMatrixAt(le,J.matrix)}H.instanceMatrix.needsUpdate=!0}}})()}let r_=ed([...xe[0].reverse(),...xe[1]],54,5.8,17,t),a_=ed([g(1351,1.03,1624),g(1353,1.03,1883),g(1354,1.03,2141)],12,1.55,8,Qt),o_=ed([g(1345,1.03,731),g(1267,1.03,955),g(1220,1.03,1091)],10,1.55,9,Qt),Io=0;function Oi(v=!0){if(St(),hn(),xm.visible=!Pt,Qt.visible=Pt,Ct.visible=Pt,Dt.visible=Pt,nt.visible=Pt,B.forEach((N,O)=>N.visible=Pt&&Math.abs(Ie[O]-gn)<330),t.fog.density=Pt?es?49e-5:55e-5:307e-6,Pt){let N=Ie.reduce((H,ne)=>Math.max(H,1-ar.smoothstep(Math.abs(gn-ne-40),60,123)),0),O=Ui?ae(gn-61,3.25,8.2+5.4*N):ae(gn,-2.15,2.65);n.position.copy(O),n.lookAt(Ui?ae(gn-29,-1.25,1.44):ae(gn+10,-2.15,1.96)),Ui===2&&(n.position.copy(ae(gn-25,-5.35,2.5)),n.lookAt(ae(gn-16,-5.42-2.33*ar.smoothstep(n.aspect,.55,1.3),2.8)))}else n.position.set(jt,vs,ln),n.rotation.set(-.26+ys,-ri,-Qi,"YXZ");if(w.position.copy(n.position),n.getWorldDirection(ft),De.update(n.position.x,n.position.z,ft.x,ft.z,Pt),v&&De.pump(),Pt)for(let[N,O]of Am)O.visible=Math.abs(n.position.z-N)<700;if($.value=Io,r_(Io),a_(Io),o_(Io),Pt)for(let N of Ct.children){let{p:O,all:H,far:ne,mid:G}=N.userData,se=O.distanceToSquared(n.position);N.count=se>700**2?ne:se>436**2?G:H}for(let N of F){let O=(N.x-n.position.x)**2+(N.z-n.position.z)**2<(N.roof?3e3:Pt?3800:5250)**2;for(let H of N.objects){let ne=(N.x-n.position.x)**2+(N.z-n.position.z)**2;H.visible=O&&(H.isInstancedMesh||ne<(Pt?2150:3950)**2)}}let b=Ie[gi]-gn,U=Pt?is:Bn;function L(N,O){let H=cn(N);H.textContent!==O&&(H.textContent=O)}L("tag",Pt?"BAY LINE\u30000"+(gi+1):"AIR\u3000 /\u3000 HANEDA"),L("name",Pt?(Ti?"\u5230\u7740\u3000":"\u6B21\u306F\u3000")+ue[gi]:ln>1e4?"\u7FBD\u7530\u7A7A\u6E2F":ln>3800?"\u6771\u4EAC\u6E7E":ln>1950?"\u30EC\u30A4\u30F3\u30DC\u30FC\u30D6\u30EA\u30C3\u30B8":"\u6771\u4EAC\u30BF\u30EF\u30FC"),L("status",Pt?Ti?gi?"\u7D42\u70B9":"\u505C\u8ECA\u4E2D":Math.ceil(b)+" m\u3000"+(is?"\u81EA\u52D5\u904B\u8EE2":Fi>0?"\u52A0\u901F":Fi<0?"\u30D6\u30EC\u30FC\u30AD":"\u60F0\u884C"):(Bn?"\u81EA\u52D5\u98DB\u884C":"\u624B\u52D5\u64CD\u7E26")+"\u3000\u9AD8\u5EA6 "+Math.round(vs)+" m"),cn("fill").style.width=100*(Pt?(gn-sh)/(Ie[1]-sh):Bn?Ms:Math.max(0,1-Math.hypot(jt,ln)/15100))+"%";let C=ah?De.state():null;cn("rescue").hidden===De.failed&&(cn("rescue").hidden=!De.failed),L("meter",ah?_m+" fps \u30FB \u5730\u56F3 "+C.ready+"/"+C.total:Math.round(Pt?mi*3.6:Sn?Bn?324:180:0)+" km/h"),L("view",Pt?Ti&&Ui!==2?"\u30DB\u30FC\u30E0":Ui?"\u524D\u9762":"\u8ECA\u5916":"\u30BF\u30EF\u30FC\u3078"),L("mode",U?"\u81EA\u52D5":"\u624B\u52D5"),cn("mode").classList.toggle("selected",U),L("play",Sn?"\u4E00\u6642\u505C\u6B62":Pt?Ti&&gi?"\u3082\u3046\u4E00\u5EA6":mi?"\u518D\u958B":"\u51FA\u767A":Ss?"\u3082\u3046\u4E00\u5EA6":"\u98DB\u884C\u958B\u59CB"),L("help",Sn?"":Pt?Ti?gi?"\u7D42\u70B9\u306B\u5230\u7740\u3057\u307E\u3057\u305F":"\u51FA\u767A\u3067\u6B21\u306E\u99C5\u3078":"\u81EA\u52D5\u3067\u99C5\u307E\u3067\u8D70\u884C\u3000\uFF5C\u3000\u52A0\u901F\u30FB\u30D6\u30EC\u30FC\u30AD\u3067\u624B\u52D5\u3078":"\u7FBD\u7530\u304B\u3089\u6771\u4EAC\u30BF\u30EF\u30FC\u3078\u3000\uFF5C\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u64CD\u7E26"),e.render(t,n)}cn("play").onclick=Tm,cn("rail").onclick=()=>jf(!0),cn("air").onclick=()=>jf(!1),cn("reset").onclick=()=>{Pt?vm():oh(),jf(Pt)},cn("mode").onclick=()=>{Pt?(is=!is,Fi=is||mi?0:1):Bn?Bn=!1:(oh(),Sn=!1),Oi()},cn("view").onclick=()=>{Pt?Ui=Ti?Ui===2?0:2:1-Ui:(Bn=Ss=!1,jt=340,ln=760,vs=445,ri=-.31,Qi=ys=0,Sn=!1),Oi()},cn("light").onclick=()=>{es=1-es,cn("light").textContent=es?"\u5915\u65B9\u306B\u3059\u308B":"\u663C\u306B\u3059\u308B",t.fog.color.set(es?14412535:16302234),x.color.set(es?16777215:16764827),w.material.uniforms.day.value=es,Oi()},onkeydown=v=>{if(!v.repeat&&(v.code==="Space"&&(v.preventDefault(),Tm()),v.key==="d"&&(ah=!ah,Oi()),v.key.startsWith("Arrow"))){let b=v.key.slice(5);Pt?Mm(b==="Up"?"up":b==="Down"?"down":"free"):Sm(b)}},onkeyup=v=>On[v.key.slice(5)]=0,onblur=()=>{Qn=null,On={},Sn=!1,Oi()},e.domElement.onpointerdown=v=>{Pt||(Bn=Ss=!1,e.domElement.setPointerCapture(v.pointerId),Qn=[v.clientX,v.clientY,0,0],Sn=!0)},e.domElement.onpointermove=v=>{Qn&&(Qn[2]=(v.clientX-Qn[0])/80,Qn[3]=(Qn[1]-v.clientY)/80)},e.domElement.onlostpointercapture=()=>Qn=null;let Rm=v=>Math.min(1,Math.max(-1,v));function l_(v){if(Io+=v,Pt){let b=Ie[gi]-gn,U=Math.min(gn<1750?14:21,Math.sqrt(2*1.36*b));mi=Math.max(0,Math.min(23,mi+(is?Math.max(-1.65*v,Math.min(1.25*v,U-mi)):(Fi>0?1.25:Fi<0?-1.65:-.055)*v))),mi=Math.min(mi,Math.sqrt(2*1.75*b)),gn+=v*mi,Ie[gi]-gn<.08?(mi=0,gn=Ie[gi],Sn=!1,Ti=!0):!is&&!mi&&(Sn=!1,Fi=1);return}if(Bn){Ms=Math.min(1,Ms+90*v/th),Ao(Ms),Ms>=1&&(Ss=!0,Sn=!1);return}Qi+=(Rm((On.Right||0)-(On.Left||0)+(Qn?.[2]||0))*.5-Qi)*v*4,ys+=(Rm((On.Up||0)-(On.Down||0)+(Qn?.[3]||0))*.32-ys)*v*4,ri+=Qi*v*1.1,vs=Math.max(215,Math.min(950,vs+ys*65*v)),jt+=50*Math.sin(ri)*v,ln-=50*Math.cos(ri)*v,(jt<-1500||jt>7600||ln<-2400||ln>15600)&&(ri+=Math.PI,Qi=0,jt=Math.min(7599,Math.max(-1499,jt)),ln=Math.min(15599,Math.max(-2399,ln)),Sn=!1)}function Cm(v){requestAnimationFrame(Cm);let b=Math.min(.1,(v-wo)/1e3);if(wo=v,!Sn){if(De.ready)return;De.pump()?Oi(!1):cn("rescue").hidden===De.failed&&(cn("rescue").hidden=!De.failed);return}rh+=b,Kf++,rh>=1&&(_m=Math.round(Kf/rh),rh=Kf=0),l_(b),document.hidden||!Sn?f=u=0:b>.029?(f+=b,u=0):(f=Math.max(0,f-b*.32),u=b<.021?u+b:0),f>1.3&&h>.75?(h=Math.max(.75,h-.125),f=0,d()):u>20&&h<1?(h+=.125,u=0,d()):Oi()}s.road=s.railway=s.waterarea=null,cn("rescue").onclick=()=>De.retry(),window.addEventListener("online",De.retry),oh(),Pt=new URLSearchParams(location.search).get("mode")!=="air",ym(),onresize=d,d(),cn("splash").hidden=!0,requestAnimationFrame(Cm)}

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
