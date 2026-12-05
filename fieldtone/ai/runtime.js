/* Fieldtone modified BodyPix integration: local in-memory model IO, soft masks, serialized WebGL/CPU recovery, bounded texture reuse. Long optional WASM path disabled. Apache-2.0; provenance and retained third-party notices: LICENSES.md and runtime.js.LEGAL.txt. */
var GO=Object.create;var qp=Object.defineProperty;var UO=Object.getOwnPropertyDescriptor;var HO=Object.getOwnPropertyNames;var KO=Object.getPrototypeOf,qO=Object.prototype.hasOwnProperty;var R=(r,t)=>()=>(r&&(t=r(r=0)),t);var Nr=(r,t)=>()=>(t||r((t={exports:{}}).exports,t),t.exports),Ft=(r,t)=>{for(var e in t)qp(r,e,{get:t[e],enumerable:!0})},rC=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of HO(t))!qO.call(r,n)&&n!==e&&qp(r,n,{get:()=>t[n],enumerable:!(o=UO(t,n))||o.enumerable});return r};var jp=(r,t,e)=>(e=r!=null?GO(KO(r)):{},rC(t||!r||!r.__esModule?qp(e,"default",{value:r,enumerable:!0}):e,r)),jO=r=>rC(qp({},"__esModule",{value:!0}),r);function ur(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}var xn,co,jh=R(()=>{xn=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},co=class{refCount(t){return ur("refCount")}incRef(t){return ur("incRef")}timerAvailable(){return!0}time(t){return ur("time")}read(t){return ur("read")}readSync(t){return ur("readSync")}readToGPU(t,e){return ur("readToGPU")}numDataIds(){return ur("numDataIds")}disposeData(t,e){return ur("disposeData")}write(t,e,o){return ur("write")}move(t,e,o,n,s){return ur("move")}createTensorFromGPUData(t,e,o){return ur("createTensorFromGPUData")}memory(){return ur("memory")}floatPrecision(){return ur("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return ur("dispose")}}});function oC(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Xp(r,t,e)}function XO(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Xp(r,e,o),Xp(t,e,o)}function vc(r,t,e){return Math.max(r,Math.min(t,e))}function YO(r){return r%2===0?r:r+1}function Xp(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function ZO(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function QO(r,t){let e=Math.random();return t*e+(1-e)*r}function JO(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Kt(r,t,e=""){E(je(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function vr(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function vt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function tP(r){return r.length===0}function Xh(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function je(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Fo(r){return r%1===0}function eP(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function rP(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function oP(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return oC(t),t}function js(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function nP(r,t=n=>0,e,o){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let c=t(a);if(e!=null&&a>=e){s();return}o!=null?o(i,c):setTimeout(i,c)};i()})}function sP(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function yn(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>Fo(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Yh(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:yn(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function Zh(r,t){return Yp(r,t)}function Yp(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Qh(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function Jh(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function aP(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Ic(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function tg(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function zr(r){return typeof r=="string"||r instanceof String}function nC(r){return typeof r=="boolean"}function sC(r){return typeof r=="number"}function bn(r){return Array.isArray(r)?bn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":sC(r)?"float32":zr(r)?"string":nC(r)?"bool":"float32"}function lo(r){return!!(r&&r.constructor&&r.call&&r.apply)}function kc(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function uo(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function aC(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((c,l)=>c*l)*(o?2:1);for(let c=0;c<s;c++)n[c]=aC(r+c*i,a,e,o)}return n}function qs(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return aC(0,r,t,e)}function iP(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function Kl(r,t){let e=Ec(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Ec(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function cP(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return qs(r,new Float32Array(e));if(t==="int32")return qs(r,new Int32Array(e));if(t==="bool")return qs(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Yt(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function lP(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function uP(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Xs(r){return r&&r.then&&typeof r.then=="function"}var Ce=R(()=>{});function mP(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(fP(t,o[0],o[1]),o.join("="))),t}function fP(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function dP(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function F(){return Zp}function cC(r){Zp=r}var iC,$c,Zp,$e=R(()=>{Ce();iC="tfjsflags",$c=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=mP,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Xs(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);iC in t&&t[iC].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=dP(n,s)})}};Zp=null});function rg(){if(eg==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");eg=r}return eg}function hP(){let r=rg();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function ql(r,t){let e=hP();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var eg,Qp=R(()=>{});var Ys,wn,Cn,Oo,Zs,Rc,Ac,Qs,Js,Sn,Tn,Nn,vn,In,ta,jl,ea,Xl,ra,oa,na,kn,gP,sa,Po,En,$n,aa,ia,ca,la,ua,pa,ma,Yl,fa,da,Rn,ha,ga,xa,ya,ba,wa,Ca,Sa,Ta,Na,Jp,tm,Dc,An,va,Ia,Zl,ka,Dn,Ea,$a,_n,_c,Ra,Aa,Fn,On,Da,_a,Fa,Pn,Ln,Lo,Oa,Pa,Bn,Mn,Vn,La,zn,Wn,Ba,Ma,Gn,Un,Hn,Kn,xP,yP,bP,Fc,Ql,wP,Oc,qn,Va,Jl,za,tu,Wa,Ga,Pc,jn,Ua,Ha,Ka,Xn,Lc,Yn,qa,ja,Xa,Ya,Za,Qa,Ja,CP,ti,ei,ri,oi,ni,si,ai,ii,Zn,Qn,ci,li,eu,ui,ru,Jn,pi,ts,es,mi,fi,di,hi,rs,gi,xi,os,ns,ss,as,is,Bc,yi,bi,wi,Ci,Si,Ti,Ni,vi,cs,ou,ls,Ii,ki,Ei,$i,Ri,Ai,us,Bo,Di,_i,Mo,Fi,Oi,Pi,SP,Li,ps,Mc,Bi,ms,fs,ds,U=R(()=>{Ys="Abs",wn="Acos",Cn="Acosh",Oo="Add",Zs="AddN",Rc="All",Ac="Any",Qs="ArgMax",Js="ArgMin",Sn="Asin",Tn="Asinh",Nn="Atan",vn="Atanh",In="Atan2",ta="AvgPool",jl="AvgPoolGrad",ea="AvgPool3D",Xl="AvgPool3DGrad",ra="BatchMatMul",oa="BatchToSpaceND",na="Bincount",kn="BitwiseAnd",gP="BroadcastTo",sa="BroadcastArgs",Po="Cast",En="Ceil",$n="ClipByValue",aa="Complex",ia="ComplexAbs",ca="Concat",la="Conv2D",ua="Conv2DBackpropFilter",pa="Conv2DBackpropInput",ma="Conv3D",Yl="Conv3DBackpropFilterV2",fa="Conv3DBackpropInputV2",da="Cos",Rn="Cosh",ha="Cumprod",ga="Cumsum",xa="CropAndResize",ya="DenseBincount",ba="DepthToSpace",wa="DepthwiseConv2dNative",Ca="DepthwiseConv2dNativeBackpropFilter",Sa="DepthwiseConv2dNativeBackpropInput",Ta="Diag",Na="Dilation2D",Jp="Dilation2DBackpropInput",tm="Dilation2DBackpropFilter",Dc="Draw",An="RealDiv",va="Einsum",Ia="Elu",Zl="EluGrad",ka="Erf",Dn="Equal",Ea="Exp",$a="ExpandDims",_n="Expm1",_c="FFT",Ra="Fill",Aa="FlipLeftRight",Fn="Floor",On="FloorDiv",Da="FusedBatchNorm",_a="GatherV2",Fa="GatherNd",Pn="Greater",Ln="GreaterEqual",Lo="Identity",Oa="IFFT",Pa="Imag",Bn="IsFinite",Mn="IsInf",Vn="IsNan",La="LeakyRelu",zn="Less",Wn="LessEqual",Ba="LinSpace",Ma="Log",Gn="Log1p",Un="LogicalAnd",Hn="LogicalNot",Kn="LogicalOr",xP="LogicalXor",yP="LogSoftmax",bP="LowerBound",Fc="LRN",Ql="LRNGrad",wP="MatrixBandPart",Oc="Max",qn="Maximum",Va="MaxPool",Jl="MaxPoolGrad",za="MaxPool3D",tu="MaxPool3DGrad",Wa="MaxPoolWithArgmax",Ga="Mean",Pc="Min",jn="Minimum",Ua="MirrorPad",Ha="Mod",Ka="Multinomial",Xn="Multiply",Lc="Neg",Yn="NotEqual",qa="NonMaxSuppressionV3",ja="NonMaxSuppressionV4",Xa="NonMaxSuppressionV5",Ya="OnesLike",Za="OneHot",Qa="Pack",Ja="PadV2",CP="Pool",ti="Pow",ei="Prelu",ri="Prod",oi="RaggedGather",ni="RaggedRange",si="RaggedTensorToTensor",ai="Range",ii="Real",Zn="Reciprocal",Qn="Relu",ci="Reshape",li="ResizeNearestNeighbor",eu="ResizeNearestNeighborGrad",ui="ResizeBilinear",ru="ResizeBilinearGrad",Jn="Relu6",pi="Reverse",ts="Round",es="Rsqrt",mi="ScatterNd",fi="TensorScatterUpdate",di="SearchSorted",hi="Select",rs="Selu",gi="Slice",xi="Sin",os="Sinh",ns="Sign",ss="Sigmoid",as="Softplus",is="Sqrt",Bc="Sum",yi="SpaceToBatchND",bi="SplitV",wi="Softmax",Ci="SparseFillEmptyRows",Si="SparseReshape",Ti="SparseSegmentMean",Ni="SparseSegmentSum",vi="SparseToDense",cs="SquaredDifference",ou="Square",ls="StaticRegexReplace",Ii="StridedSlice",ki="StringNGrams",Ei="StringSplit",$i="StringToHashBucketFast",Ri="Sub",Ai="Tan",us="Tanh",Bo="Tile",Di="TopK",_i="Transform",Mo="Transpose",Fi="Unique",Oi="Unpack",Pi="UnsortedSegmentSum",SP="UpperBound",Li="ZerosLike",ps="Step",Mc="FromPixels",Bi="RotateWithOffset",ms="_FusedMatMul",fs="FusedConv2D",ds="FusedDepthwiseConv2D"});function po(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(...r)}function TP(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.log(...r)}var em=R(()=>{$e();});function Mi(r,t){let e=og(r,t);return Vc.get(e)}function rm(r){return nu.get(r)}function su(r){let t=Vc.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function zc(r){let{kernelName:t,backendName:e}=r,o=og(t,e);Vc.has(o)&&po(`The kernel '${t}' for backend '${e}' is already registered`),Vc.set(o,r)}function NP(r){let{kernelName:t}=r;nu.has(t)&&F().getBool("DEBUG")&&po(`Overriding the gradient for '${t}'`),nu.set(t,r)}function vP(r,t){let e=og(r,t);if(!Vc.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);Vc.delete(e)}function IP(r){if(!nu.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);nu.delete(r)}function kP(r,t){su(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});zc(n)})}function og(r,t){return`${t}_${r}`}var Vc,nu,om=R(()=>{$e();Qp();em();Vc=ql("kernelRegistry",()=>new Map),nu=ql("gradRegistry",()=>new Map)});function nm(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var ng=R(()=>{});var wC=Nr((p8,bC)=>{bC.exports=re;var Wr=null;function re(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}re.prototype.__isLong__;Object.defineProperty(re.prototype,"__isLong__",{value:!0});function mr(r){return(r&&r.__isLong__)===!0}re.isLong=mr;var uC={},pC={};function zi(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=pC[r],o)?o:(e=oe(r,(r|0)<0?-1:0,!0),n&&(pC[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=uC[r],o)?o:(e=oe(r,r<0?-1:0,!1),n&&(uC[r]=e),e))}re.fromInt=zi;function Ar(r,t){if(isNaN(r))return t?Vi:Dr;if(t){if(r<0)return Vi;if(r>=hC)return yC}else{if(r<=-fC)return pr;if(r+1>=fC)return xC}return r<0?Ar(-r,t).neg():oe(r%Gc|0,r/Gc|0,t)}re.fromNumber=Ar;function oe(r,t,e){return new re(r,t,e)}re.fromBits=oe;var sm=Math.pow;function ag(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Dr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return ag(r.substring(1),t,e).neg();for(var n=Ar(sm(e,8)),s=Dr,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),c=parseInt(r.substring(a,a+i),e);if(i<8){var l=Ar(sm(e,i));s=s.mul(l).add(Ar(c))}else s=s.mul(n),s=s.add(Ar(c))}return s.unsigned=t,s}re.fromString=ag;function Gr(r,t){return typeof r=="number"?Ar(r,t):typeof r=="string"?ag(r,t):oe(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}re.fromValue=Gr;var mC=65536,EP=1<<24,Gc=mC*mC,hC=Gc*Gc,fC=hC/2,dC=zi(EP),Dr=zi(0);re.ZERO=Dr;var Vi=zi(0,!0);re.UZERO=Vi;var Wc=zi(1);re.ONE=Wc;var gC=zi(1,!0);re.UONE=gC;var sg=zi(-1);re.NEG_ONE=sg;var xC=oe(-1,2147483647,!1);re.MAX_VALUE=xC;var yC=oe(-1,-1,!0);re.MAX_UNSIGNED_VALUE=yC;var pr=oe(0,-2147483648,!1);re.MIN_VALUE=pr;var at=re.prototype;at.toInt=function(){return this.unsigned?this.low>>>0:this.low};at.toNumber=function(){return this.unsigned?(this.high>>>0)*Gc+(this.low>>>0):this.high*Gc+(this.low>>>0)};at.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(pr)){var e=Ar(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Ar(sm(t,6),this.unsigned),a=this,i="";;){var c=a.div(s),l=a.sub(c.mul(s)).toInt()>>>0,u=l.toString(t);if(a=c,a.isZero())return u+i;for(;u.length<6;)u="0"+u;i=""+u+i}};at.getHighBits=function(){return this.high};at.getHighBitsUnsigned=function(){return this.high>>>0};at.getLowBits=function(){return this.low};at.getLowBitsUnsigned=function(){return this.low>>>0};at.getNumBitsAbs=function(){if(this.isNegative())return this.eq(pr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};at.isZero=function(){return this.high===0&&this.low===0};at.eqz=at.isZero;at.isNegative=function(){return!this.unsigned&&this.high<0};at.isPositive=function(){return this.unsigned||this.high>=0};at.isOdd=function(){return(this.low&1)===1};at.isEven=function(){return(this.low&1)===0};at.equals=function(t){return mr(t)||(t=Gr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};at.eq=at.equals;at.notEquals=function(t){return!this.eq(t)};at.neq=at.notEquals;at.ne=at.notEquals;at.lessThan=function(t){return this.comp(t)<0};at.lt=at.lessThan;at.lessThanOrEqual=function(t){return this.comp(t)<=0};at.lte=at.lessThanOrEqual;at.le=at.lessThanOrEqual;at.greaterThan=function(t){return this.comp(t)>0};at.gt=at.greaterThan;at.greaterThanOrEqual=function(t){return this.comp(t)>=0};at.gte=at.greaterThanOrEqual;at.ge=at.greaterThanOrEqual;at.compare=function(t){if(mr(t)||(t=Gr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};at.comp=at.compare;at.negate=function(){return!this.unsigned&&this.eq(pr)?pr:this.not().add(Wc)};at.neg=at.negate;at.add=function(t){mr(t)||(t=Gr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,c=t.low>>>16,l=t.low&65535,u=0,p=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+c,p+=m>>>16,m&=65535,p+=o+i,u+=p>>>16,p&=65535,u+=e+a,u&=65535,oe(m<<16|f,u<<16|p,this.unsigned)};at.subtract=function(t){return mr(t)||(t=Gr(t)),this.add(t.neg())};at.sub=at.subtract;at.multiply=function(t){if(this.isZero())return Dr;if(mr(t)||(t=Gr(t)),Wr){var e=Wr.mul(this.low,this.high,t.low,t.high);return oe(e,Wr.get_high(),this.unsigned)}if(t.isZero())return Dr;if(this.eq(pr))return t.isOdd()?pr:Dr;if(t.eq(pr))return this.isOdd()?pr:Dr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(dC)&&t.lt(dC))return Ar(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,c=t.high&65535,l=t.low>>>16,u=t.low&65535,p=0,m=0,f=0,d=0;return d+=a*u,f+=d>>>16,d&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*u,p+=m>>>16,m&=65535,m+=s*l,p+=m>>>16,m&=65535,m+=a*c,p+=m>>>16,m&=65535,p+=o*u+n*l+s*c+a*i,p&=65535,oe(f<<16|d,p<<16|m,this.unsigned)};at.mul=at.multiply;at.divide=function(t){if(mr(t)||(t=Gr(t)),t.isZero())throw Error("division by zero");if(Wr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Wr.div_u:Wr.div_s)(this.low,this.high,t.low,t.high);return oe(e,Wr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Vi:Dr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Vi;if(t.gt(this.shru(1)))return gC;s=Vi}else{if(this.eq(pr)){if(t.eq(Wc)||t.eq(sg))return pr;if(t.eq(pr))return Wc;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(Dr)?t.isNegative()?Wc:sg:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(pr))return this.unsigned?Vi:Dr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Dr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),c=i<=48?1:sm(2,i-48),l=Ar(o),u=l.mul(t);u.isNegative()||u.gt(n);)o-=c,l=Ar(o,this.unsigned),u=l.mul(t);l.isZero()&&(l=Wc),s=s.add(l),n=n.sub(u)}return s};at.div=at.divide;at.modulo=function(t){if(mr(t)||(t=Gr(t)),Wr){var e=(this.unsigned?Wr.rem_u:Wr.rem_s)(this.low,this.high,t.low,t.high);return oe(e,Wr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};at.mod=at.modulo;at.rem=at.modulo;at.not=function(){return oe(~this.low,~this.high,this.unsigned)};at.and=function(t){return mr(t)||(t=Gr(t)),oe(this.low&t.low,this.high&t.high,this.unsigned)};at.or=function(t){return mr(t)||(t=Gr(t)),oe(this.low|t.low,this.high|t.high,this.unsigned)};at.xor=function(t){return mr(t)||(t=Gr(t)),oe(this.low^t.low,this.high^t.high,this.unsigned)};at.shiftLeft=function(t){return mr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?oe(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):oe(0,this.low<<t-32,this.unsigned)};at.shl=at.shiftLeft;at.shiftRight=function(t){return mr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?oe(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):oe(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};at.shr=at.shiftRight;at.shiftRightUnsigned=function(t){if(mr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return oe(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?oe(e,0,this.unsigned):oe(e>>>t-32,0,this.unsigned)};at.shru=at.shiftRightUnsigned;at.shr_u=at.shiftRightUnsigned;at.toSigned=function(){return this.unsigned?oe(this.low,this.high,!1):this};at.toUnsigned=function(){return this.unsigned?this:oe(this.low,this.high,!0)};at.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};at.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};at.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};re.fromBytes=function(t,e,o){return o?re.fromBytesLE(t,e):re.fromBytesBE(t,e)};re.fromBytesLE=function(t,e){return new re(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};re.fromBytesBE=function(t,e){return new re(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});function au(r){return Gi.fromString(r,!0,16)}function ig(r){return r.xor(r.shru(47))}function TC(r,t,e){let o=r.slice(t,t+e);return Gi.fromBytes(Array.from(o),!0,!0)}function Zt(r,t){return TC(r,t,8)}function CC(r,t){return TC(r,t,4)}function Re(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function hs(r,t,e=au("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function $P(r,t,e,o,n,s){n=n.add(r),s=Re(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(Re(n,44)),[n.add(o),s.add(a)]}function am(r,t,e,o){return $P(Zt(r,t),Zt(r,t+8),Zt(r,t+16),Zt(r,t+24),e,o)}function RP(r,t=r.length){if(t>=8){let e=Xe.add(t*2),o=Zt(r,0).add(Xe),n=Zt(r,t-8),s=Re(n,37).mul(e).add(o),a=Re(o,25).add(n).mul(e);return hs(s,a,e)}if(t>=4){let e=Xe.add(t*2),o=CC(r,0);return hs(o.shl(3).add(t),CC(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return ig(Xe.mul(s).xor(SC.mul(a))).mul(Xe)}return Xe}function AP(r,t=r.length){let e=Xe.add(t*2),o=Zt(r,0).mul(Wi),n=Zt(r,8),s=Zt(r,t-8).mul(e),a=Zt(r,t-16).mul(Xe);return hs(Re(o.add(n),43).add(Re(s,30)).add(a),o.add(Re(n.add(Xe),18)).add(s),e)}function DP(r,t=r.length){let e=Xe.add(t*2),o=Zt(r,0).mul(Xe),n=Zt(r,8),s=Zt(r,t-8).mul(e),a=Zt(r,t-16).mul(Xe),i=Re(o.add(n),43).add(Re(s,30)).add(a),c=hs(i,o.add(Re(n.add(Xe),18)).add(s),e),l=Zt(r,16).mul(e),u=Zt(r,24),p=i.add(Zt(r,t-32)).mul(e),m=c.add(Zt(r,t-24)).mul(e);return hs(Re(l.add(u),43).add(Re(p,30)).add(m),l.add(Re(u.add(o),18)).add(p),e)}function _P(r,t=r.length){let e=Gi.fromNumber(81,!0);if(t<=32)return t<=16?RP(r,t):AP(r,t);if(t<=64)return DP(r,t);let o=e,n=e.mul(Wi).add(113),s=ig(n.mul(Xe).add(113)).mul(Xe),a=[Gi.UZERO,Gi.UZERO],i=[Gi.UZERO,Gi.UZERO];o=o.mul(Xe).add(Zt(r,0));let c=0,l=(t-1>>6)*64,u=l+(t-1&63)-63;do o=Re(o.add(n).add(a[0]).add(Zt(r,c+8)),37).mul(Wi),n=Re(n.add(a[1]).add(Zt(r,c+48)),42).mul(Wi),o=o.xor(i[1]),n=n.add(a[0]).add(Zt(r,c+40)),s=Re(s.add(i[0]),33).mul(Wi),a=am(r,c,a[1].mul(Wi),o.add(i[0])),i=am(r,c+32,s.add(i[1]),n.add(Zt(r,c+16))),[s,o]=[o,s],c+=64;while(c!==l);let p=Wi.add(s.and(255).shl(1));return c=u,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=Re(o.add(n).add(a[0]).add(Zt(r,c+8)),37).mul(p),n=Re(n.add(a[1]).add(Zt(r,c+48)),42).mul(p),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Zt(r,c+40))),s=Re(s.add(i[0]),33).mul(p),a=am(r,c,a[1].mul(p),o.add(i[0])),i=am(r,c+32,s.add(i[1]),n.add(Zt(r,c+16))),[s,o]=[o,s],hs(hs(a[0],i[0],p).add(ig(n).mul(SC)).add(s),hs(a[1],i[1],p).add(o),p)}var cg,Gi,SC,Wi,Xe,NC=R(()=>{cg=jp(wC());Gi=cg.default||cg;SC=au("c3a5c85c97cb3127"),Wi=au("b492b66fbe98f273"),Xe=au("9ae16a3b2f90404f")});var y={};Ft(y,{arraysEqual:()=>je,arraysEqualWithNull:()=>Xh,assert:()=>E,assertNonNegativeIntegerDimensions:()=>Yt,assertNonNull:()=>vr,assertShapesMatch:()=>Kt,bytesFromStringArray:()=>tg,bytesPerElement:()=>Ic,checkConversionForErrors:()=>Qh,clamp:()=>vc,computeStrides:()=>uo,convertBackendValuesAndArrayBuffer:()=>iP,createScalarValue:()=>FP,createShuffledIndices:()=>oP,decodeString:()=>Hc,distSquared:()=>JO,encodeString:()=>gs,fetch:()=>PP,fingerPrint64:()=>_P,flatten:()=>Ur,getArrayFromDType:()=>Yp,getTypedArrayFromDType:()=>Zh,hasEncodingLoss:()=>aP,hexToLong:()=>au,indexToLoc:()=>uP,inferDtype:()=>bn,inferFromImplicitShape:()=>sP,isBoolean:()=>nC,isFunction:()=>lo,isInt:()=>Fo,isNumber:()=>sC,isPromise:()=>Xs,isScalarShape:()=>tP,isString:()=>zr,isTypedArray:()=>ue,isValidDtype:()=>Jh,locToIndex:()=>lP,makeOnesTypedArray:()=>Kl,makeZerosNestedTypedArray:()=>cP,makeZerosTypedArray:()=>Ec,nearestDivisor:()=>kc,nearestLargerEven:()=>YO,now:()=>Ui,parseAxisParam:()=>yn,randUniform:()=>QO,repeatedTry:()=>nP,rightPad:()=>js,shuffle:()=>oC,shuffleCombo:()=>XO,sizeFromShape:()=>vt,sizeToSquarishShape:()=>rP,squeezeShape:()=>Yh,sum:()=>ZO,swap:()=>Xp,tanh:()=>eP,toNestedArray:()=>qs,toTypedArray:()=>Uc});function FP(r,t){return t==="string"?gs(r):Uc([r],t)}function OP(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Uc(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Ur(r)),F().getBool("DEBUG")&&Qh(r,t),OP(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Ui(){return F().platform.now()}function PP(r,t){return F().platform.fetch(r,t)}function gs(r,t="utf-8"){return t=t||"utf-8",F().platform.encode(r,t)}function Hc(r,t="utf-8"){return t=t||"utf-8",F().platform.decode(r,t)}function ue(r){return F().platform.isTypedArray!=null?F().platform.isTypedArray(r):nm(r)}function Ur(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Xs(r)||r==null||ue(r)&&e)t.push(r);else if(Array.isArray(r)||ue(r))for(let o=0;o<r.length;++o)Ur(r[o],t,e);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)Ur(r[n],t,e)}return t}var q=R(()=>{$e();ng();Ce();Ce();NC();});function LP(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var im,lg,vC=R(()=>{$e();q();im=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new lg)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=Ui();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();a=Promise.resolve({kernelMs:Ui()-i})}if(F().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let u=n[l];u.data().then(p=>{LP(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(l=>l.kernelMs),extraInfo:a.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(c=>{this.logger.logKernelProfile(e,i,c[0],c[1],s,c[2])})})}};lg=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?js(`${n}ms`,9):n.error,c=js(t,25),l=e.rank,u=e.size,p=js(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${c}	%c${i}	%c${l}D ${p}	%c${u}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}}});function IC(r,t,e){let o={},n={};for(let c=0;c<t.length;c++)o[t[c].id]=!0;for(let c=0;c<r.length;c++){let l=r[c],u=l.inputs;for(let p in u){let m=u[p],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){l.outputs.forEach(g=>o[g.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let c=r.length-1;c>=0;c--){let l=r[c],u=l.inputs;for(let p=0;p<l.outputs.length;p++)if(s[l.outputs[p].id]){for(let m in u)s[u[m].id]=!0,a[l.id]=!0;break}}let i=[];for(let c=0;c<r.length;c++){let l=r[c];if(n[l.id]&&a[l.id]){let u={};for(let m in l.inputs){let f=l.inputs[m];o[f.id]&&(u[m]=f)}let p=Object.assign({},l);p.inputs=u,p.outputs=l.outputs,i.push(p)}}return i}function kC(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(c=>{let l=r[c.id];l!=null?a.push(l):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let c in s.inputs){if(!(c in i))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(i)}.`);let l=e(()=>i[c]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${l.dtype}'`);let u=s.inputs[c];if(!je(l.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${l.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=l;else{let p=r[u.id];r[u.id]=o(p,l),p.dispose()}}}}var EC=R(()=>{q();});function RC(r,t,e,o){let n=uo(t),s=BP(r,t,e,n),a=t.length,i=cm(r,t,e,n,s),c=["Tensor"];return o&&(c.push(`  dtype: ${e}`),c.push(`  rank: ${a}`),c.push(`  shape: [${t}]`),c.push("  values:")),c.push(i.map(l=>"    "+l).join(`
`)),c.join(`
`)}function BP(r,t,e,o){let n=vt(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,c=e==="complex64"?lu(r):r;if(i>1)for(let l=0;l<n/s;l++){let u=l*s;for(let p=0;p<s;p++)a[p]=Math.max(a[p],cu(c[u+p],0,e).length)}return a}function cu(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(ug))} + ${parseFloat(r[1].toFixed(ug))}j`:zr(r)?o=`'${r}'`:e==="bool"?o=AC(r):o=parseFloat(r.toFixed(ug)).toString(),js(o,t)}function AC(r){return r===0?"false":"true"}function cm(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],c=t.length;if(c===0){if(e==="complex64"){let g=lu(r);return[cu(g[0],0,e)]}return e==="bool"?[AC(r[0])]:[r[0].toString()]}if(c===1){if(i>$C){let h=iu*a,x=Array.from(r.slice(0,h)),b=Array.from(r.slice((i-iu)*a,i*a));return e==="complex64"&&(x=lu(x),b=lu(b)),["["+x.map((S,T)=>cu(S,n[T],e)).join(", ")+", ..., "+b.map((S,T)=>cu(S,n[i-iu+T],e)).join(", ")+"]"]}return["["+(e==="complex64"?lu(r):Array.from(r)).map((h,x)=>cu(h,n[x],e)).join(", ")+"]"]}let l=t.slice(1),u=o.slice(1),p=o[0]*a,m=[];if(i>$C){for(let g=0;g<iu;g++){let h=g*p,x=h+p;m.push(...cm(r.slice(h,x),l,e,u,n,!1))}m.push("...");for(let g=i-iu;g<i;g++){let h=g*p,x=h+p;m.push(...cm(r.slice(h,x),l,e,u,n,g===i-1))}}else for(let g=0;g<i;g++){let h=g*p,x=h+p;m.push(...cm(r.slice(h,x),l,e,u,n,g===i-1))}let f=c===2?",":"";m[0]="["+(i>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<c;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function lu(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var $C,iu,ug,DC=R(()=>{q();$C=20,iu=3,ug=7});function _C(r){Hr=r}function FC(r){Kc=r}function OC(r){MP=r}function pg(){return ql("Tensor",()=>Wt)}var Ot,Hr,Kc,MP,Wt,mo,Ir=R(()=>{Qp();DC();q();q();Ot=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=vt(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Yp(e,this.size),this.strides=uo(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return Hr().makeTensor(this.values,this.shape,this.dtype)}},Hr=null,Kc=null,MP=null;Wt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=vt(t),this.strides=uo(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Kc.buffer(this.shape,this.dtype,t)}bufferSync(){return Kc.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return qs(this.shape,t,this.dtype==="complex64")}arraySync(){return qs(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=Hr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>Hc(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),Hr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=Hr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Hc(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await Hr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Hr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Kc.print(this,t)}clone(){return this.throwIfDisposed(),Kc.clone(this)}toString(t=!1){let e=this.dataSync();return RC(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Kc.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),Hr().makeVariable(this,t,e,o)}};Object.defineProperty(Wt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});pg();mo=class extends Wt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!je(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);Hr().disposeTensor(this),this.dataId=t.dataId,Hr().incRef(this,null)}dispose(){Hr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(mo,Symbol.hasInstance,{value:r=>r instanceof Wt&&r.assign!=null&&r.assign instanceof Function})});function pe(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return VP[r][t]}function xs(r){return pe(r,"int32")}function um(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function pm(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}var lm,mg,fg,dg,hg,VP,qc=R(()=>{(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(lm||(lm={}));(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(mg||(mg={}));(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(fg||(fg={}));(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(dg||(dg={}));(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(hg||(hg={}));VP={float32:dg,int32:mg,bool:fg,complex64:hg}});var xg={};Ft(xg,{assertTypesMatch:()=>gg,getTensorsInContainer:()=>uu,isTensorInList:()=>zP,makeTypesMatch:()=>St});function St(r,t){if(r.dtype===t.dtype)return[r,t];let e=pe(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function gg(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function zP(r,t){return t.some(e=>e.id===r.id)}function uu(r){let t=[];return PC(r,t,new Set),t}function PC(r,t,e){if(r==null)return;if(r instanceof Wt){t.push(r);return}if(!WP(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),PC(s,t,e))}}function WP(r){return Array.isArray(r)||typeof r=="object"}var Qt=R(()=>{Ir();qc();q();});function yg(r){return r.kernelName!=null}function GP(r){let t=Kl(vt(r),"float32");return k.makeTensor(t,r,"float32")}function bg(){let r=rg();if(r._tfengine==null){let t=new $c(r);r._tfengine=new pu(t)}return cC(r._tfengine.ENV),_C(()=>r._tfengine),r._tfengine}function UP(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}var mm,pu,k,M=R(()=>{jh();$e();Qp();U();om();em();vC();EC();Ir();Qt();q();q();mm=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},pu=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new mm}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(po(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new im(this.backendInstance),!0}setupRegisteredKernels(){su(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){su(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof co)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,po(`Initialization of backend ${t} failed`),po(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return po(`Initialization of backend ${t} failed`),po(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(Lo,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",c={x:a},l={dtype:i};return k.runKernel(Po,c,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(Mi(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(c=>{s+=c.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let c,l=yg(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(yg(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=Mi(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();c=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let S=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,S);let T=S.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(n){let $=this.getTensorsForGradient(d,g,T);o=this.saveTensorsForBackwardMode($)}return T}}else{let{forwardFunc:d}=t,g=h=>{n&&(o=h.map(x=>this.keep(this.clone(x))))};i=()=>{let h=this.backend.numDataIds();c=this.tidy(()=>d(this.backend,g));let x=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,h,x),x}}let{inputs:u,attrs:p}=t,m=yg(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(l,u,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,u,e,m,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(c)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=rm(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(l=>e[l])):i=s.map(l=>e[l]);let c=o.filter((l,u)=>a[u]);return i.concat(c)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&zr(t[0])&&(s=t.map(c=>gs(c)));let a=n.write(s,e,o),i=new Wt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let c=this.state.tensorInfo.get(a),l=tg(s);this.state.numBytes+=l-c.bytes,c.bytes=l}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Wt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new mo(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Ic(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof mo||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Ic(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},c=rm(t);c!=null&&(n=c.gradFunc),n!=null&&(i.gradient=l=>(l=l.map((u,p)=>{if(u==null){let m=o[p],f=Ec(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(l.length>1?l:l[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=uu(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Wt,()=>"The result y returned by f() must be a tensor.");let a=IC(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??GP(s.shape),kC(i,a,l=>this.tidy(l),UP);let c=e.map(l=>i[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let u of l.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(t){return E(lo(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Wt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,c)=>{n[c]=i});let s=(i,c)=>(o=t(...e,c),E(o.value instanceof Wt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(lo(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,c)=>{let l=o.gradFunc(i,c),u=Array.isArray(l)?l:[l];E(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(u.every(m=>m instanceof Wt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Ui(),o=await this.backend.time(t);return o.wallMs=Ui()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new mm;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};pu.nextTensorId=0;pu.nextVariableId=0;k=bg()});var Vo={};Ft(Vo,{isBrowser:()=>Cg,isMobile:()=>qP,mockIsMobile:()=>KP});function HP(){return typeof navigator<"u"&&navigator!=null}function KP(r){wg=r}function qP(r){if(wg!==void 0)return wg;if(r||HP()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Cg(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var wg,Sg=R(()=>{});var er,jc=R(()=>{M();Sg();$e();er=F();er.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});er.registerFlag("IS_BROWSER",()=>Cg());er.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");er.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));er.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));er.registerFlag("PROD",()=>!1);er.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>er.getBool("DEBUG"));er.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);er.registerFlag("IS_TEST",()=>!1);er.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>er.getBool("DEBUG"));er.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);er.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);er.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1)});function Pe(r,t){let e=r;if(ue(r))return t==="string"?[]:[r.length];if(um(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(pm(r))return[r.buffer.size/(t==null?4:Ic(t))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||ue(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&F().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&BC(r,o,[]),o}function BC(r,t,e){if(e=e||[],!Array.isArray(r)&&!ue(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)BC(r[n],o,e.concat(n))}function LC(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function C(r,t,e,o="numeric"){if(r instanceof pg())return LC(o,r.dtype,t,e),r;let n=bn(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),LC(o,n,t,e),r==null||!ue(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let c=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${c}'`)}let s=Pe(r,n);!ue(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Uc(r,n):Ur(r,[],!0);return k.makeTensor(i,s,n)}function zo(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>C(s,`${t}[${a}]`,e,o))}var P=R(()=>{M();$e();Ir();qc();q();Ce();});function N(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+fm;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return Xs(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}var fm,O=R(()=>{M();q();fm="__op"});function jP(r,t){let e=C(r,"real","complex"),o=C(t,"imag","complex");Kt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(aa,n)}var Ye,ys=R(()=>{M();U();P();q();O();Ye=N({complex_:jP})});function Ze(r,t,e,o){if(o==null)o=bn(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(pm(r)||um(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return k.backend.createTensorFromGPUData(r,t||e,o)}if(!ue(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Yt(t);let n=vt(t),s=vt(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],c=a===e.length-1?i!==vt(t.slice(a)):!0;E(e[a]===t[a]||!c,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!ue(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Uc(r,o):Ur(r,[],!0),k.makeTensor(r,t,o)}var Wo=R(()=>{M();qc();q();});function We(r,t,e){let o=Pe(r,e);return Ze(r,t,o,e)}var mu=R(()=>{P();Wo();});var Go,Tg=R(()=>{Go={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8}});function XP(r,t){let e=0,o=r.length;for(;e<=o;){let n=Math.floor((o-e)/2)+e,s=t(r[n]);if(s===0)return n;s<0?o=n:e=n+1}return-1}var Le,bs=R(()=>{q();Le=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>ue(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),a=new Uint8Array(s),i=0;for(let c=o;c<this.shards.length;c++){let l=this.shards[c],p=t+i-l.start,m=i,d=Math.min(e,l.end)-l.start,g=new Uint8Array(l.buffer,p,d-p);if(a.set(g,m),i+=g.length,e<l.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=XP(this.shards,e);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}}});function YP(){F().set("PROD",!0)}function ZP(){F().set("DEBUG",!0)}function QP(){F().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function MC(r){F().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}function JP(){k.disposeVariables()}function kr(){return k}function tL(){return k.memory()}function eL(r){return k.profile(r)}function Ct(r,t){return k.tidy(r,t)}function ae(r){uu(r).forEach(e=>e.dispose())}function Qe(r){return k.keep(r)}function rL(r){return k.time(r)}function dm(r){return k.setBackend(r)}function hm(){return k.ready()}function fu(){return k.backendName}function Ng(r){k.removeBackend(r)}function oL(r){return k.findBackend(r)}function nL(r){return k.findBackendFactory(r)}function du(r,t,e=1){return k.registerBackend(r,t,e)}function vg(){return k.backend}function sL(r,t){F().setPlatform(r,t)}var fr=R(()=>{M();$e();Ir();Qt();OC(MC)});async function WC(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],c=Array.isArray(r)?r[a].tensor:r[i];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${c.dtype}`);let l={name:i,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){let u=new Promise(async p=>{let m=await c.bytes(),f=m.reduce((h,x)=>h+x.length,0)+ws*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,g),g+=ws,d.set(x,g),g+=x.length}p(d)});o.push(u)}else o.push(c.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(o);return{data:cL(s),specs:e}}function gm(r,t){let e=new Le(r),o={},n=0;for(let s of t){let a=aL(s,(i,c)=>e.slice(n+i,n+c));o[s.name]=GC(s,e.slice(n,n+a)),n+=a}return o}function aL(r,t){let e=vt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Go[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=ws+new Uint32Array(t(n,n+ws))[0];return n}else o=Go[r.dtype];return e*o}async function iL(r,t){let e=vt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Go[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=ws+new Uint32Array(await t(n,n+ws))[0];return n}else o=Go[r.dtype];return e*o}function GC(r,t){let e=r.name,o=r.dtype,n=r.shape,s=vt(n),a,i=0;if("quantization"in r){let c=r.quantization;if(c.dtype==="uint8"||c.dtype==="uint16"){if(!("min"in c&&"scale"in c))throw new Error(`Weight ${r.name} with quantization ${c.dtype} doesn't have corresponding metadata min and scale.`)}else if(c.dtype==="float16"){if(o!=="float32")throw new Error(`Weight ${r.name} is quantized with ${c.dtype} which only supports weights of type float32 not ${o}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${c.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let l=Go[c.dtype],u=c.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(o==="float32")if(c.dtype==="uint8"||c.dtype==="uint16"){a=new Float32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];a[p]=m*c.scale+c.min}}else if(c.dtype==="float16")a=mL()(u);else throw new Error(`Unsupported quantization type ${c.dtype} for weight type float32.`);else if(o==="int32"){if(c.dtype!=="uint8"&&c.dtype!=="uint16")throw new Error(`Unsupported quantization type ${c.dtype} for weight type int32.`);a=new Int32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];a[p]=Math.round(m*c.scale+c.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);i+=s*l}else if(o==="string"){let c=vt(r.shape);a=[];for(let l=0;l<c;l++){let u=new Uint32Array(t.slice(i,i+ws))[0];i+=ws;let p=new Uint8Array(t.slice(i,i+u));a.push(p),i+=u}}else{let c=Go[o];if(o==="float32")a=new Float32Array(t);else if(o==="int32")a=new Int32Array(t);else if(o==="bool")a=new Uint8Array(t);else if(o==="complex64"){a=new Float32Array(t);let l=new Float32Array(a.length/2),u=new Float32Array(a.length/2);for(let d=0;d<l.length;d++)l[d]=a[d*2],u[d]=a[d*2+1];let p=We(l,n,"float32"),m=We(u,n,"float32"),f=Ye(p,m);return p.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);i+=s*c}return We(a,n,o)}async function VC(r,t,e){let o=new Uint8Array(t);for(;o.byteLength<e;){let{done:n,value:s}=await r.read();if(n&&s==null){let i=e-o.byteLength;throw new Error(`Reader is done but ${i} bytes are still expected`)}let a=new Uint8Array(o.length+s.byteLength);a.set(o,0),a.set(new Uint8Array(s),o.length),o=a}return o.buffer}async function xm(r,t){let e={},o=r.getReader(),n=new ArrayBuffer(0);for(let s of t){let a=await iL(s,async(l,u)=>(n=await VC(o,n,u),n.slice(l,u)));n=await VC(o,n,a);let i=n.slice(0,a);n=n.slice(a);let c=GC(s,i);if(e[s.name]=c,fu()==="webgpu"){let l=vg();"uploadToGPU"in l&&vt(c.shape)>=F().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&l.uploadToGPU(c.dataId)}}return e}function cL(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}function zC(r){return Ig?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function UC(r){if(Ig)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function HC(r){if(Ig){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function KC(r){return Le.join(r)}function kg(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function ym(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Eg(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function Xc(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Eg(r,e,o)}function fo(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:zC(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:zC(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Le(r.weightData).byteLength}}function hu(r){let t=[];for(let e of r)t.push(...e.weights);return t}function lL(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function uL(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function pL(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function mL(){let r=lL(),t=uL(),e=pL();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],c=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=c}return new Float32Array(n)}}var ws,Ig,Cs=R(()=>{ys();mu();q();Tg();bs();fr();$e();fr();ws=4;Ig=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u")});var Se,qC,jC,XC,YC,Hi=R(()=>{Se=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},qC=r=>Se.registerSaveRouter(r),jC=r=>Se.registerLoadRouter(r),XC=r=>Se.getSaveHandlers(r),YC=(r,t)=>Se.getLoadHandlers(r,t)});function ZC(){if(!F().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function Ag(r){let t=r.result;t.createObjectStore(Ki,{keyPath:"modelPath"}),t.createObjectStore(Ss,{keyPath:"modelPath"})}function fL(r){return new ho(r)}function dL(r){return r.startsWith(ho.URL_SCHEME)?r.slice(ho.URL_SCHEME.length):r}var $g,Rg,Ki,Ss,ho,QC,bm,Dg=R(()=>{jc();$e();Cs();Hi();bs();$g="tensorflowjs",Rg=1,Ki="models_store",Ss="model_info_store";ho=class{constructor(t){if(this.indexedDB=ZC(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open($g,Rg);s.onupgradeneeded=()=>Ag(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Ki,"readonly"),l=i.objectStore(Ki).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(l.result.modelArtifacts)},l.onerror=u=>(a.close(),n(l.error)),i.oncomplete=()=>a.close()}else{e.weightData=Le.join(e.weightData);let i=fo(e),c=a.transaction(Ss,"readwrite"),l=c.objectStore(Ss),u;try{u=l.put({modelPath:this.modelPath,modelArtifactsInfo:i})}catch(m){return n(m)}let p;u.onsuccess=()=>{p=a.transaction(Ki,"readwrite");let m=p.objectStore(Ki),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i})}catch(d){return n(d)}f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{l=c.objectStore(Ss);let g=l.delete(this.modelPath);g.onsuccess=()=>(a.close(),n(f.error)),g.onerror=h=>(a.close(),n(f.error))}},u.onerror=m=>(a.close(),n(u.error)),c.oncomplete=()=>{p==null?a.close():p.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};ho.URL_SCHEME="indexeddb://";QC=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ho.URL_SCHEME)?fL(r.slice(ho.URL_SCHEME.length)):null;Se.registerSaveRouter(QC);Se.registerLoadRouter(QC);bm=class{constructor(){this.indexedDB=ZC()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open($g,Rg);o.onupgradeneeded=()=>Ag(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(Ss,"readonly"),i=s.objectStore(Ss).getAll();i.onsuccess=()=>{let c={};for(let l of i.result)c[l.modelPath]=l.modelArtifactsInfo;t(c)},i.onerror=c=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=dL(t),new Promise((e,o)=>{let n=this.indexedDB.open($g,Rg);n.onupgradeneeded=()=>Ag(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(Ss,"readwrite"),i=a.objectStore(Ss),c=i.get(t),l;c.onsuccess=()=>{if(c.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=i.delete(t),p=()=>{l=s.transaction(Ki,"readwrite");let f=l.objectStore(Ki).delete(t);f.onsuccess=()=>e(c.result.modelArtifactsInfo),f.onerror=d=>o(c.error)};u.onsuccess=p,u.onerror=m=>(p(),s.close(),o(c.error))}},c.onerror=u=>(s.close(),o(c.error)),a.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}}});function tS(r){return{info:[Yc,r,JC].join(Uo),topology:[Yc,r,hL].join(Uo),weightSpecs:[Yc,r,gL].join(Uo),weightData:[Yc,r,xL].join(Uo),modelMetadata:[Yc,r,yL].join(Uo)}}function eS(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function bL(r){let t=r.split(Uo);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Uo)}function wL(r){return r.startsWith(go.URL_SCHEME)?r.slice(go.URL_SCHEME.length):r}function CL(r){return new go(r)}var Uo,Yc,JC,hL,gL,xL,yL,go,rS,wm,_g=R(()=>{jc();$e();q();Cs();bs();Hi();Uo="/",Yc="tensorflowjs_models",JC="info",hL="model_topology",gL="weight_specs",xL="weight_data",yL="model_metadata";go=class{constructor(t){if(!F().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=tS(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=fo(t),s=Le.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,UC(s));let a={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:n}}catch{throw eS(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.initializerSignature!=null&&(e.initializerSignature=i.initializerSignature),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=HC(a),e}};go.URL_SCHEME="localstorage://";rS=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(go.URL_SCHEME)?CL(r.slice(go.URL_SCHEME.length)):null;Se.registerSaveRouter(rS);Se.registerLoadRouter(rS);wm=class{constructor(){E(F().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=Yc+Uo,o=Uo+JC;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=bL(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=wL(t);let e=tS(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return eS(e),o}}});function Cm(r){if(r.indexOf(Zc)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Kr.getSchemes().join(",")}`);return{scheme:r.split(Zc)[0],path:r.split(Zc)[1]}}async function oS(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=Se.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=Se.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Cm(r).scheme,c=Cm(r).path,l=i===Cm(r).scheme,u=await n.load();e&&l&&await Kr.getManager(i).removeModel(c);let p=await a.save(u);return e&&!l&&await Kr.getManager(i).removeModel(c),p.modelArtifactsInfo}async function nS(){let r=Kr.getSchemes(),t={};for(let e of r){let o=await Kr.getManager(e).listModels();for(let n in o){let s=e+Zc+n;t[s]=o[n]}}return t}async function sS(r){let t=Cm(r);return Kr.getManager(t.scheme).removeModel(t.path)}async function aS(r,t){return oS(r,t,!1)}async function iS(r,t){return oS(r,t,!0)}var Zc,Kr,Fg=R(()=>{q();Hi();Zc="://",Kr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Zc)&&(t=t.slice(0,t.indexOf(Zc))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}}});var Og,cS=R(()=>{jc();$e();Dg();_g();Fg();ng();Og=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!F().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return nm(t)}};if(F().get("IS_BROWSER")){F().setPlatform("browser",new Og);try{Kr.registerManager(go.URL_SCHEME,new wm)}catch{}try{Kr.registerManager(ho.URL_SCHEME,new bm)}catch{}}});var lS=Nr(()=>{});var uS=Nr(()=>{});var SL,Pg,Lg,pS=R(()=>{$e();SL={importFetch:()=>lS()},Lg=class{constructor(){this.util=uS(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return F().global.fetch!=null?F().global.fetch(t,e):(Pg==null&&(Pg=SL.importFetch()),Pg(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};F().get("IS_NODE")&&!F().get("IS_BROWSER")&&F().setPlatform("node",new Lg)});function lt(r,t="float32",e){return t=t||"float32",Yt(r),new Ot(r,t,e)}var Ho=R(()=>{Ir();q();});function TL(r,t){let e=C(r,"x","cast");if(!Jh(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(Po,o,n)}var Tt,Be=R(()=>{M();U();P();q();O();Tt=N({cast_:TL})});function NL(r){let e={x:C(r,"x","clone","string_or_numeric")};return k.runKernel(Lo,e)}var rr,Qc=R(()=>{M();U();P();O();rr=N({clone_:NL})});function gu(r,t=!1){console.log(r.toString(t))}var Bg=R(()=>{});var vL,mS=R(()=>{M();jc();cS();pS();Ho();Be();Qc();Bg();Ir();bg();vL={buffer:lt,cast:Tt,clone:rr,print:gu};FC(vL)});function IL(r,t){let e=C(r,"a","add"),o=C(t,"b","add");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var mt,ye=R(()=>{M();Qt();P();O();mt=N({add_:IL})});function kL(r,t){let e=C(r,"a","floorDiv"),o=C(t,"b","floorDiv");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel(On,n)}var xu,Mg=R(()=>{M();U();Qt();P();O();xu=N({floorDiv_:kL})});function EL(r,t){let e=C(r,"a","div"),o=C(t,"b","div");if([e,o]=St(e,o),e.dtype==="int32"&&o.dtype==="int32")return xu(e,o);let n={a:e,b:o},s={};return k.runKernel(An,n,s)}var Et,or=R(()=>{M();U();Qt();P();Mg();O();Et=N({div_:EL})});function $L(r,t){let e=C(r,"a","mul"),o=C(t,"b","mul");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel(Xn,n)}var tt,Jt=R(()=>{M();U();Qt();P();O();tt=N({mul_:$L})});function RL(r){let t=C(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(ia,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var Te,qi=R(()=>{M();U();P();O();Te=N({abs_:RL})});function AL(r){let e={x:C(r,"x","acos")};return k.runKernel(wn,e)}var Vg,fS=R(()=>{M();U();P();O();Vg=N({acos_:AL})});function DL(r){let e={x:C(r,"x","acosh")};return k.runKernel(Cn,e)}var zg,dS=R(()=>{M();U();P();O();zg=N({acosh_:DL})});function _L(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>C(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!je(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Zs,o)}var Wg,hS=R(()=>{M();U();P();q();O();Wg=N({addN_:_L})});function FL(r,t=null,e=!1){let n={x:C(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var Gg,gS=R(()=>{M();P();O();Gg=N({all_:FL})});function OL(r,t=null,e=!1){let n={x:C(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var Ug,xS=R(()=>{M();P();O();Ug=N({any_:OL})});function PL(r,t=0){let o={x:C(r,"x","argMax")},n={axis:t};return k.runKernel(Qs,o,n)}var Hg,yS=R(()=>{M();U();P();O();Hg=N({argMax_:PL})});function LL(r,t=0){let o={x:C(r,"x","argMin")},n={axis:t};return k.runKernel(Js,o,n)}var Kg,bS=R(()=>{M();U();P();O();Kg=N({argMin_:LL})});function BL(r){let e={x:C(r,"x","asin")};return k.runKernel(Sn,e)}var qg,wS=R(()=>{M();U();P();O();qg=N({asin_:BL})});function ML(r){let e={x:C(r,"x","asinh")};return k.runKernel(Tn,e)}var jg,CS=R(()=>{M();U();P();O();jg=N({asinh_:ML})});function VL(r){let e={x:C(r,"x","atan")};return k.runKernel(Nn,e)}var Xg,SS=R(()=>{M();U();P();O();Xg=N({atan_:VL})});function zL(r,t){let e=C(r,"a","atan2"),o=C(t,"b","atan2");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel(In,n)}var Yg,TS=R(()=>{M();U();Qt();P();O();Yg=N({atan2_:zL})});function WL(r){let e={x:C(r,"x","atanh")};return k.runKernel(vn,e)}var Zg,NS=R(()=>{M();U();P();O();Zg=N({atanh_:WL})});function GL(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],c=IS(n);return Xi(r,i,e,s,o,null,null,c)}function Jg(r,t,e,o,n,s,a="channelsLast"){let[i,c]=yu(t),l;if(a==="channelsLast")l=[i,c,r[3],r[3]];else if(a==="channelsFirst")l=[i,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Xi(r,l,e,o,n,s,!1,a)}function UL(r,t,e,o,n,s,a="NDHWC"){let[i,c,l]=Qg(t),u,p;if(a==="NDHWC")p="channelsLast",u=[i,c,l,r[4],r[4]];else if(a==="NCDHW")p="channelsFirst",u=[i,c,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return vS(r,u,e,o,n,!1,p,s)}function Xi(r,t,e,o,n,s,a=!1,i="channelsLast"){let[c,l,u,p]=[-1,-1,-1,-1];if(i==="channelsLast")[c,l,u,p]=r;else if(i==="channelsFirst")[c,p,l,u]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[g,h]=yu(e),[x,b]=yu(o),S=Jc(m,x),T=Jc(f,b),{padInfo:$,outHeight:A,outWidth:D}=qL(n,l,u,g,h,S,T,s,i),_=a?d*p:d,L;return i==="channelsFirst"?L=[c,_,A,D]:i==="channelsLast"&&(L=[c,A,D,_]),{batchSize:c,dataFormat:i,inHeight:l,inWidth:u,inChannels:p,outHeight:A,outWidth:D,outChannels:_,padInfo:$,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:S,effectiveFilterWidth:T,dilationHeight:x,dilationWidth:b,inShape:r,outShape:L,filterShape:t}}function vS(r,t,e,o,n,s=!1,a="channelsLast",i){let[c,l,u,p,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[c,l,u,p,m]=r;else if(a==="channelsFirst")[c,m,l,u,p]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=t,[x,b,S]=Qg(e),[T,$,A]=Qg(o),D=Jc(f,T),_=Jc(d,$),L=Jc(g,A),{padInfo:B,outDepth:V,outHeight:W,outWidth:G}=jL(n,l,u,p,x,b,S,D,_,L,i),K=s?h*m:h,H;return a==="channelsFirst"?H=[c,K,V,W,G]:a==="channelsLast"&&(H=[c,V,W,G,K]),{batchSize:c,dataFormat:a,inDepth:l,inHeight:u,inWidth:p,inChannels:m,outDepth:V,outHeight:W,outWidth:G,outChannels:K,padInfo:B,strideDepth:x,strideHeight:b,strideWidth:S,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:D,effectiveFilterHeight:_,effectiveFilterWidth:L,dilationDepth:T,dilationHeight:$,dilationWidth:A,inShape:r,outShape:H,filterShape:t}}function HL(r,t,e,o,n){o==null&&(o=tx(r,t,e));let s=r[0],a=r[1],i=bu((s-t+2*o)/e+1,n),c=bu((a-t+2*o)/e+1,n);return[i,c]}function KL(r,t,e,o,n,s){n==null&&(n=tx(r,t[0],o[0]));let a=[0,0,0,e];for(let i=0;i<3;i++)r[i]+2*n>=t[i]&&(a[i]=bu((r[i]-t[i]+2*n)/o[i]+1,s));return a}function tx(r,t,e,o=1){let n=Jc(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function yu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Qg(r){return typeof r=="number"?[r,r,r]:r}function Jc(r,t){return t<=1?r:r+(r-1)*(t-1)}function qL(r,t,e,o,n,s,a,i,c){let l,u,p;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=HL([t,e],s,o,r,i);u=f[0],p=f[1]}else if(r==="same"){u=Math.ceil(t/o),p=Math.ceil(e/n);let m=Math.max(0,(u-1)*o+s-t),f=Math.max(0,(p-1)*n+a-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;l={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=c==="channelsLast"?r[1][0]:r[2][0],f=c==="channelsLast"?r[1][1]:r[2][1],d=c==="channelsLast"?r[2][0]:r[3][0],g=c==="channelsLast"?r[2][1]:r[3][1];l={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},u=bu((t-s+m+f)/o+1,i),p=bu((e-a+d+g)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outHeight:u,outWidth:p}}function jL(r,t,e,o,n,s,a,i,c,l,u){let p,m,f,d;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=KL([t,e,o,1],[i,c,l],1,[n,s,a],r,u);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let g=(m-1)*n+i-t,h=(f-1)*s+c-e,x=(d-1)*a+l-o,b=Math.floor(g/2),S=g-b,T=Math.floor(h/2),$=h-T,A=Math.floor(x/2),D=x-A;p={top:T,bottom:$,left:A,right:D,front:b,back:S,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function bu(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function ji(r){let[t,e,o]=yu(r);return t===1&&e===1&&o===1}function Ge(r,t){return ji(r)||ji(t)}function xo(r){return yu(r).every(t=>t>0)}function IS(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function de(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(Fo(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(Fo(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}var nr=R(()=>{q();});function XL(r,t){let o={x:C(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(ci,o,n)}var z,Nt=R(()=>{M();U();P();O();z=N({reshape_:XL})});function YL(r,t,e,o,n){let s=C(r,"x","avgPool","float32"),a=1;E(Ge(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,c=!1;s.rank===3&&(c=!0,i=z(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),de("avgPool",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=k.runKernel(ta,l,u);return p=Tt(p,s.dtype),c?z(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var wu,ex=R(()=>{M();U();P();q();Be();nr();O();Nt();wu=N({avgPool_:YL})});function ZL(r,t,e,o,n,s="NDHWC"){let a=C(r,"x","avgPool3d","float32"),i=a,c=!1;a.rank===4&&(c=!0,i=z(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),E(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),de("avgPool3d",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=k.runKernel(ea,l,u);return p=Tt(p,i.dtype),c?z(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var rx,kS=R(()=>{M();U();P();q();Be();nr();O();Nt();rx=N({avgPool3d_:ZL})});function QL(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=zo(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return rr(e[0]);let o=e,n={axis:t};return k.runKernel(ca,o,n)}var Ht,qr=R(()=>{M();U();P();q();Qc();O();Ht=N({concat_:QL})});function JL(r,t,e=!1,o=!1){let n=C(r,"a","matMul"),s=C(t,"b","matMul");[n,s]=St(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel(ra,a,i)}var _t,Ko=R(()=>{M();U();Qt();P();O();_t=N({matMul_:JL})});function tB(r){let e={x:C(r,"x","sigmoid","float32")};return k.runKernel(ss,e)}var jr,Cu=R(()=>{M();U();P();O();jr=N({sigmoid_:tB})});function eB(r,t,e){let o=C(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(gi,n,s)}var At,_r=R(()=>{M();U();P();O();At=N({slice_:eB})});function rB(r){let e={x:C(r,"x","tanh","float32")};return k.runKernel(us,e)}var tl,ox=R(()=>{M();U();P();O();tl=N({tanh_:rB})});function oB(r,t,e,o,n,s){let a=C(r,"forgetBias","basicLSTMCell"),i=C(t,"lstmKernel","basicLSTMCell"),c=C(e,"lstmBias","basicLSTMCell"),l=C(o,"data","basicLSTMCell"),u=C(n,"c","basicLSTMCell"),p=C(s,"h","basicLSTMCell"),m=Ht([l,p],1),f=_t(m,i),d=mt(f,c),g=d.shape[0],h=d.shape[1]/4,x=[g,h],b=At(d,[0,0],x),S=At(d,[0,h],x),T=At(d,[0,h*2],x),$=At(d,[0,h*3],x),A=mt(tt(jr(b),tl(S)),tt(u,jr(mt(a,T)))),D=tt(tl(A),jr($));return[A,D]}var nx,ES=R(()=>{P();ye();qr();Ko();Jt();O();Cu();_r();ox();nx=N({basicLSTMCell_:oB})});function nB(r,t,e){let o=C(r,"x","batchToSpaceND"),n=t.reduce((i,c)=>i*c);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(oa,s,a)}var Su,sx=R(()=>{M();U();P();q();O();Su=N({batchToSpaceND_:nB})});function $S(r){let t;return r.rank===0||r.rank===1?t=z(r,[1,1,1,r.size]):r.rank===2?t=z(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=z(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}var RS=R(()=>{Nt()});function sB(r,t,e,o,n,s){s==null&&(s=.001);let a=C(r,"x","batchNorm"),i=C(t,"mean","batchNorm"),c=C(e,"variance","batchNorm"),l;n!=null&&(l=C(n,"scale","batchNorm"));let u;o!=null&&(u=C(o,"offset","batchNorm")),E(i.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:$S(a),scale:l,offset:u,mean:i,variance:c},f={varianceEpsilon:s},d=k.runKernel(Da,m,f);return z(d,a.shape)}var qo,Tu=R(()=>{M();U();P();q();RS();O();Nt();qo=N({batchNorm_:sB})});function aB(r,t,e,o,n,s){let a=C(r,"x","batchNorm"),i=C(t,"mean","batchNorm"),c=C(e,"variance","batchNorm"),l;n!=null&&(l=C(n,"scale","batchNorm"));let u;return o!=null&&(u=C(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),qo(a,i,c,u,l,s)}var ax,AS=R(()=>{P();q();Tu();O();ax=N({batchNorm2d_:aB})});function iB(r,t,e,o,n,s){let a=C(r,"x","batchNorm"),i=C(t,"mean","batchNorm"),c=C(e,"variance","batchNorm"),l;n!=null&&(l=C(n,"scale","batchNorm"));let u;return o!=null&&(u=C(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),qo(a,i,c,u,l,s)}var ix,DS=R(()=>{P();q();Tu();O();ix=N({batchNorm3d_:iB})});function cB(r,t,e,o,n,s){let a=C(r,"x","batchNorm"),i=C(t,"mean","batchNorm"),c=C(e,"variance","batchNorm"),l;n!=null&&(l=C(n,"scale","batchNorm"));let u;return o!=null&&(u=C(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),l!=null&&E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),u!=null&&E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),qo(a,i,c,u,l,s)}var cx,_S=R(()=>{P();q();Tu();O();cx=N({batchNorm4d_:cB})});function lB(r,t,e){let o=C(r,"x","bincount"),n=C(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(na,s,a)}var Nu,lx=R(()=>{M();U();P();q();O();Nu=N({bincount_:lB})});function uB(r,t){let e=C(r,"x","bitwiseAnd"),o=C(t,"y","bitwiseAnd");if(!je(e.shape,o.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${e.shape}, y: ${o.shape}`);if(e.dtype!=="int32"||o.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${e.dtype} and type of y: ${o.dtype}`);let n={a:e,b:o};return k.runKernel(kn,n)}var ux,FS=R(()=>{M();U();P();Ce();O();ux=N({bitwiseAnd_:uB})});function pB(r,t){let e=C(r,"s0","broadcastArgs","int32"),o=C(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel(sa,n)}var px,OS=R(()=>{M();U();P();O();px=N({broadcastArgs_:pB})});function mB(r,t){let e=C(r,"broadcastTo","x"),o=e.shape;if(Yt(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=z(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((l,u)=>l>1?u:-1).filter(l=>l>=0).length===0)return rr(e);let i={x:e},c={reps:s};return k.runKernel(Bo,i,c)}var jo,mx=R(()=>{M();U();P();Ce();Qc();O();Nt();jo=N({broadcastTo_:mB})});function fB(r){let e={x:C(r,"x","ceil","float32")};return k.runKernel(En,e)}var fx,PS=R(()=>{M();U();P();O();fx=N({ceil_:fB})});function Xr(r,t,e){Yt(r),e=e||bn(t);let o={shape:r,value:t,dtype:e};return k.runKernel(Ra,{},o)}var el=R(()=>{M();U();q();Ce();});function dB(r,t,e){let o=C(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Xr(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel($n,n,s)}var dx,LS=R(()=>{M();U();P();q();el();O();dx=N({clipByValue_:dB})});function hB(r){return Ht(r,0)}var hx,BS=R(()=>{qr();O();hx=N({concat1d_:hB})});function gB(r,t){return Ht(r,t)}var gx,MS=R(()=>{qr();O();gx=N({concat2d_:gB})});function xB(r,t){return Ht(r,t)}var xx,VS=R(()=>{qr();O();xx=N({concat3d_:xB})});function yB(r,t){return Ht(r,t)}var yx,zS=R(()=>{qr();O();yx=N({concat4d_:yB})});function bB(r,t,e,o,n="NHWC",s=[1,1],a){let i=C(r,"x","conv2d","float32"),c=C(t,"filter","conv2d","float32"),l=i,u=!1;i.rank===3&&(u=!0,l=z(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),E(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),de("conv2d",o,a);let p=n==="NHWC"?l.shape[3]:l.shape[1];E(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),E(Ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(xo(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),E(xo(e),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:l,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(la,m,f);return u?z(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Xo,vu=R(()=>{M();U();P();q();nr();O();Nt();Xo=N({conv2d_:bB})});function wB(r,t,e,o,n="NWC",s=1,a){let i=C(r,"x","conv1d"),c=C(t,"filter","conv1d"),l=i,u=!1;i.rank===2&&(u=!0,l=z(i,[1,i.shape[0],i.shape[1]])),E(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),E(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),de("conv1d",o,a),E(l.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${c.shape[1]}.`),E(Ge(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(xo(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),E(xo(e),()=>"Error in conv1D: Stride should be larger than 0."),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=z(c,[1,c.shape[0],c.shape[1],c.shape[2]]),m=z(l,[l.shape[0],1,l.shape[1],l.shape[2]]),h=Xo(m,p,[1,e],o,"NHWC",[1,s],a);return u?z(h,[h.shape[2],h.shape[3]]):z(h,[h.shape[0],h.shape[2],h.shape[3]])}var bx,WS=R(()=>{P();q();vu();nr();O();Nt();bx=N({conv1d_:wB})});function CB(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,c=t,l=!1;t.rank===3&&(l=!0,c=z(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?i[3]:i[1],p=s==="NHWC"?c.shape[3]:c.shape[1];E(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),E(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),de("conv2dDerInput",n,a);let m={dy:c,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(pa,m,f);return l?z(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Sm,wx=R(()=>{M();U();q();nr();O();Nt();Sm=N({conv2DBackpropInput_:CB})});function SB(r,t,e,o,n,s){let a=C(r,"x","conv2dTranspose"),i=C(t,"filter","conv2dTranspose");return Sm(e,a,i,o,n,"NHWC",s)}var Cx,GS=R(()=>{P();wx();O();Cx=N({conv2dTranspose_:SB})});function TB(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=C(r,"x","conv3d"),i=C(t,"filter","conv3d"),c=a,l=!1;a.rank===4&&(l=!0,c=z(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(c.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(Ge(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),E(xo(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),E(xo(e),()=>"Error in conv3D: Strides should be larger than 0.");let u={x:c,filter:i},p={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(ma,u,p);return l?z(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Sx,US=R(()=>{M();U();P();q();nr();O();Nt();Sx=N({conv3d_:TB})});function NB(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=z(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let c=s[4],l=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(c===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[3]}.`),E(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let u={dy:a,filter:e},p={pad:n,strides:o,inputShape:s},m=k.runKernel(fa,u,p);return i?z(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var HS,KS=R(()=>{M();U();q();O();Nt();HS=N({conv3DBackpropInput_:NB})});function vB(r,t,e,o,n){let s=C(r,"x","conv3dTranspose"),a=C(t,"filter","conv3dTranspose");return HS(e,s,a,o,n)}var Tx,qS=R(()=>{P();KS();O();Tx=N({conv3dTranspose_:vB})});function IB(r){let e={x:C(r,"x","cos","float32")};return k.runKernel("Cos",e)}var Nx,jS=R(()=>{M();P();O();Nx=N({cos_:IB})});function kB(r){let e={x:C(r,"x","cosh","float32")};return k.runKernel(Rn,e)}var vx,XS=R(()=>{M();U();P();O();vx=N({cosh_:kB})});function EB(r,t=0,e=!1,o=!1){let s={x:C(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(ha,s,a)}var Ix,YS=R(()=>{M();U();P();O();Ix=N({cumprod_:EB})});function $B(r,t=0,e=!1,o=!1){let s={x:C(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(ga,s,a)}var kx,ZS=R(()=>{M();U();P();O();kx=N({cumsum_:$B})});function RB(r,t,e,o=!1){let n=C(r,"x","denseBincount"),s=C(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(ya,a,i)}var Ex,QS=R(()=>{M();U();P();q();O();Ex=N({denseBincount_:RB})});function AB(r,t,e="NHWC"){let o=C(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},c={blockSize:t,dataFormat:e};return k.runKernel(ba,i,c)}var $x,JS=R(()=>{M();U();P();q();O();$x=N({depthToSpace_:AB})});function DB(r,t,e,o,n="NHWC",s=[1,1],a){let i=C(r,"x","depthwiseConv2d","float32"),c=C(t,"filter","depthwiseConv2d","float32"),l=i,u=!1;i.rank===3&&(u=!0,l=z(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),E(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let p=n==="NHWC"?l.shape[3]:l.shape[1];E(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),de("depthwiseConv2d",o,a);let m={x:l,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(wa,m,f);return u?z(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Yi,Tm=R(()=>{M();U();P();q();nr();O();Nt();Yi=N({depthwiseConv2d_:DB})});function _B(r){let e={x:C(r,"x","diag")};return k.runKernel(Ta,e)}var Rx,tT=R(()=>{M();U();P();O();Rx=N({diag_:_B})});function FB(r,t,e,o,n=[1,1],s="NHWC"){let a=C(r,"x","dilation2d"),i=C(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=a,l=!1;a.rank===3&&(c=z(a,[1,a.shape[0],a.shape[1],a.shape[2]]),l=!0),E(c.shape[3]===i.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${c.shape[3]} vs ${i.shape[2]}`);let u={x:c,filter:i},p={strides:e,pad:o,dilations:n},m=k.runKernel(Na,u,p);return l?z(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Ax,eT=R(()=>{M();U();P();q();O();Nt();Ax=N({dilation2d_:FB})});var Yr={};Ft(Yr,{assertAndGetBroadcastShape:()=>Lt,getBroadcastDims:()=>rT,getReductionAxes:()=>Nm});function rT(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function Nm(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Lt(r,t){let e=Math.max(r.length,t.length),o=new Array(e);for(let n=0;n<e;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)o[e-n-1]=a;else if(a===1)o[e-n-1]=s;else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else o[e-n-1]=s}return o}var Ne=R(()=>{});function OB(r,t){let e=C(r,"a","equal","string_or_numeric"),o=C(t,"b","equal","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Dn,n)}var Iu,Dx=R(()=>{M();U();Qt();P();Ne();O();Iu=N({equal_:OB})});function PB(r,t,e){let o=C(t,"a","where"),n=C(e,"b","where"),s=C(r,"condition","where","bool"),a=Lt(Lt(s.shape,o.shape),n.shape),i=jo(s,a),c=jo(o,a),l=jo(n,a),u={condition:i,t:c,e:l};return k.runKernel(hi,u)}var dr,rl=R(()=>{M();U();P();mx();Ne();O();dr=N({where_:PB})});function LB(r){let e={x:C(r,"x","zerosLike")};return k.runKernel(Li,e)}var ge,Yo=R(()=>{M();U();P();O();ge=N({zerosLike_:LB})});function BB(r,t){let e=C(r,"a","div"),o=C(t,"b","div");[e,o]=St(e,o);let n=Et(e,o),s=ge(n),a=Iu(o,s);return dr(a,s,n)}var _x,oT=R(()=>{Qt();P();or();Dx();O();rl();Yo();_x=N({divNoNan_:BB})});function MB(r,t){let e=C(r,"t1","dot"),o=C(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=z(e,[1,-1]),i=z(o,[-1,1]),c=_t(a,i);return z(c,[])}else if(e.rank===1&&o.rank===2){let a=z(e,[1,-1]),i=z(o,[o.shape[0],o.shape[1]]),c=_t(a,i);return z(c,[c.size])}else if(e.rank===2&&o.rank===1){let a=z(o,[-1,1]),i=_t(e,a);return z(i,[i.size])}else{let a=z(o,[o.shape[0],o.shape[1]]);return _t(e,a)}}var Fx,nT=R(()=>{P();q();Ko();O();Nt();Fx=N({dot_:MB})});function VB(r,...t){let e=t.map((n,s)=>C(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel(va,e,o)}var Zo,Ox=R(()=>{M();U();P();O();Zo=N({einsum_:VB})});function zB(r){let e={x:C(r,"x","elu","float32")};return k.runKernel("Elu",e)}var ku,Px=R(()=>{M();P();O();ku=N({elu_:zB})});function WB(r,t){let e=C(r,"x","ensureShape","string_or_numeric");if(!Xh(e.shape,t))throw new Error(`EnsureShape: Shape of tensor ${e.shape} is not compatible with expected shape ${t}`);return r}var Lx,sT=R(()=>{P();Ce();O();Lx=N({ensureShape_:WB})});function GB(r){let t=C(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=Tt(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var Bx,aT=R(()=>{M();P();q();Be();O();Bx=N({erf_:GB})});function Mx(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function iT(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function UB(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Qo(r,t){let e=t.map(o=>1);return iT(r,e,t)}function HB(r,t,e){E(Mx(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function KB(r,t){if(Mx(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function qB(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function jB(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}var ol=R(()=>{q();});function YB(r,t=null,e=!1){let n={x:C(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var Zr,Eu=R(()=>{M();P();O();Zr=N({max_:YB})});function ZB(r,t=null,e=!1){let n={x:C(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var nl,Vx=R(()=>{M();P();O();nl=N({min_:ZB})});function QB(r,t){let e=C(r,"base","pow"),o=C(t,"exp","pow");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var bo,$u=R(()=>{M();Qt();P();O();bo=N({pow_:QB})});function ht(r,t){if((ue(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&ue(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ze(r,[],[],t)}var Ue=R(()=>{q();Wo();});function JB(r){let e={x:C(r,"x","sqrt","float32")};return k.runKernel(is,e)}var Je,sl=R(()=>{M();U();P();O();Je=N({sqrt_:JB})});function t3(r){let t=C(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var ve,Jo=R(()=>{M();P();O();ve=N({square_:t3})});function e3(r,t=null,e=!1){let o=C(r,"x","sum");o.dtype==="bool"&&(o=Tt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var Bt,Qr=R(()=>{M();P();Be();O();Bt=N({sum_:e3})});function r3(r,t="euclidean",e=null,o=!1){r=C(r,"x","norm");let n=cT(r,t,e),s=n.shape;if(o){let a=yn(e,r.shape);s=Qo(n.shape,a)}return z(n,s)}function cT(r,t,e=null){if(r.rank===0)return Te(r);if(r.rank!==1&&e===null)return cT(z(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return Bt(Te(r),e);if(t===1/0)return Zr(Te(r),e);if(t===-1/0)return nl(Te(r),e);if(t==="euclidean"||t===2)return Je(Bt(bo(Te(r),ht(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Zr(Bt(Te(r),e[0]),e[1]-1);if(t===1/0)return Zr(Bt(Te(r),e[1]),e[0]);if(t===-1/0)return nl(Bt(Te(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Je(Bt(ve(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Ts,Ru=R(()=>{P();q();qi();ol();Eu();Vx();O();$u();Nt();Ue();sl();Jo();Qr();Ts=N({norm_:r3})});function o3(r,t=null,e=!1){return Ts(r,"euclidean",t,e)}var zx,lT=R(()=>{Ru();O();zx=N({euclideanNorm_:o3})});function n3(r){let e={x:C(r,"x","exp")};return k.runKernel("Exp",e)}var Er,al=R(()=>{M();P();O();Er=N({exp_:n3})});function s3(r,t=0){let e=C(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel($a,o,n)}var hr,vm=R(()=>{M();U();P();q();O();hr=N({expandDims_:s3})});function a3(r){let e={x:C(r,"x","expm1")};return k.runKernel(_n,e)}var Wx,uT=R(()=>{M();U();P();O();Wx=N({expm1_:a3})});function i3(r,t){let e=C(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(Bo,o,n)}var tn,Im=R(()=>{M();U();P();q();O();tn=N({tile_:i3})});function c3(r,t,e,o="float32"){t==null&&(t=r);let n=lt([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=z(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return tn(hr(a,0),[e[0],1,1]);if(e.length===2)return tn(hr(hr(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return tn(hr(hr(hr(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Au,Gx=R(()=>{Ho();vm();O();Nt();Im();Au=N({eye_:c3})});function l3(r){let e={x:C(r,"x","floor","float32")};return k.runKernel(Fn,e)}var Du,Ux=R(()=>{M();U();P();O();Du=N({floor_:l3})});function u3(r,t,e=0,o=0){let n=C(r,"x","gather"),s=C(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(_a,a,i)}var _u,Hx=R(()=>{M();U();P();O();_u=N({gather_:u3})});function p3(r,t){let e=C(r,"a","greater","string_or_numeric"),o=C(t,"b","greater","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Pn,n)}var Ns,km=R(()=>{M();U();Qt();P();Ne();O();Ns=N({greater_:p3})});function m3(r,t){let e=C(r,"a","greaterEqual","string_or_numeric"),o=C(t,"b","greaterEqual","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Ln,n)}var Fu,Kx=R(()=>{M();U();Qt();P();Ne();O();Fu=N({greaterEqual_:m3})});function f3(r){let e={input:C(r,"input","imag")};return k.runKernel(Pa,e)}var en,Ou=R(()=>{M();U();P();O();en=N({imag_:f3})});function d3(r){let e={x:C(r,"x","isFinite")};return k.runKernel(Bn,e)}var qx,pT=R(()=>{M();U();P();O();qx=N({isFinite_:d3})});function h3(r){let e={x:C(r,"x","isInf")};return k.runKernel(Mn,e)}var jx,mT=R(()=>{M();U();P();O();jx=N({isInf_:h3})});function g3(r){let e={x:C(r,"x","isNaN")};return k.runKernel(Vn,e)}var Xx,fT=R(()=>{M();U();P();O();Xx=N({isNaN_:g3})});function x3(r,t=.2){let o={x:C(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(La,o,n)}var Pu,Yx=R(()=>{M();U();P();O();Pu=N({leakyRelu_:x3})});function y3(r,t){let e=C(r,"a","less","string_or_numeric"),o=C(t,"b","less","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(zn,n)}var il,Zx=R(()=>{M();U();Qt();P();Ne();O();il=N({less_:y3})});function b3(r,t){let e=C(r,"a","lessEqual","string_or_numeric"),o=C(t,"b","lessEqual","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Wn,n)}var Zi,Em=R(()=>{M();U();Qt();P();Ne();O();Zi=N({lessEqual_:b3})});function Qx(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(Ba,{},o)}var dT=R(()=>{M();U();});function w3(r,t=5,e=1,o=1,n=.5){let s=C(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(Fo(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=z(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let c={x:a},l={depthRadius:t,bias:e,alpha:o,beta:n},u=k.runKernel("LRN",c,l);return i?z(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Jx,hT=R(()=>{M();P();q();O();Nt();Jx=N({localResponseNormalization_:w3})});function C3(r){let e={x:C(r,"x","log","float32")};return k.runKernel("Log",e)}var wo,Lu=R(()=>{M();P();O();wo=N({log_:C3})});function S3(r){let e={x:C(r,"x","log1p")};return k.runKernel(Gn,e)}var Bu,ty=R(()=>{M();U();P();O();Bu=N({log1p_:S3})});function gT(r){return E(lo(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=C(t,"x","tf.grad","string_or_numeric"),n=e!=null?C(e,"dy","tf.grad"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(o),[o],n);return n!=null&&Kt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),Rm(a),a[0]})}}function xT(r){return E(lo(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{E(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=zo(t,"args","tf.grads","string_or_numeric"),n=e!=null?C(e,"dy","tf.grads"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(...o),o,n);return n!=null&&Kt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Rm(a),a})}}function yT(r){return E(lo(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{E(t instanceof Wt,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),E(e==null||e instanceof Wt,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=k.gradients(()=>r(t),[t],e);return Rm(o),{grad:o[0],value:n}}}function bT(r){return E(lo(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{E(Array.isArray(t)&&t.every(n=>n instanceof Wt),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),E(e==null||e instanceof Wt,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=k.gradients(()=>r(...t),t,e);return e!=null&&Kt(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),Rm(o.grads),o}}function $m(r,t){E(lo(r),()=>"The f passed in variableGrads(f) must be a function"),E(t==null||Array.isArray(t)&&t.every(l=>l instanceof mo),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let l in k.registeredVariables)t.push(k.registeredVariables[l])}let o=e?t.filter(l=>!l.trainable):null,n=t.length;t=t.filter(l=>l.trainable),E(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=k.gradients(r,t,null,s);E(i.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let c={};return t.forEach((l,u)=>{i[u]!=null&&(c[l.name]=i[u])}),o?.forEach(l=>c[l.name]=null),{value:a,grads:c}}function He(r){return k.customGrad(r)}function Rm(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}var rn=R(()=>{M();Ir();P();q();});function T3(r){let e={x:C(r,"x","neg")};return k.runKernel("Neg",e)}var Ae,on=R(()=>{M();P();O();Ae=N({neg_:T3})});function N3(r){let e={x:C(r,"x","softplus")};return k.runKernel(as,e)}var Mu,ey=R(()=>{M();U();P();O();Mu=N({softplus_:N3})});function v3(r){let t=C(r,"x","logSigmoid");return He(o=>({value:Ae(Mu(Ae(o))),gradFunc:a=>tt(a,jr(Ae(o)))}))(t)}var ry,wT=R(()=>{rn();P();Jt();on();O();Cu();ey();ry=N({logSigmoid_:v3})});function I3(r,t){let e=C(r,"a","sub"),o=C(t,"b","sub");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var dt,Ie=R(()=>{M();Qt();P();O();dt=N({sub_:I3})});function k3(r,t=-1){let e=C(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return He((n,s)=>{let i=Zr(n,t,!0),c=dt(n,i),l=dt(Tt(c,"float32"),wo(Bt(Er(c),t,!0)));return s([l]),{value:l,gradFunc:(p,m)=>{let[f]=m,d=!0,g=Er(f);return dt(p,tt(Bt(p,t,d),g))}}})(e)}var oy,CT=R(()=>{rn();P();Be();al();Lu();Eu();Jt();O();Ie();Qr();oy=N({logSoftmax_:k3})});function E3(r,t=null,e=!1){let o=C(r,"x","logSumExp"),n=yn(t,o.shape),s=Zr(o,n,!0),a=dt(o,s),i=Er(a),c=Bt(i,n),l=wo(c),u=mt(z(s,l.shape),l);if(e){let p=Qo(u.shape,n);return z(u,p)}return u}var Vu,ny=R(()=>{P();q();ye();ol();al();Lu();Eu();O();Nt();Ie();Qr();Vu=N({logSumExp_:E3})});function $3(r,t){let e=C(r,"a","logicalAnd","bool"),o=C(t,"b","logicalAnd","bool");Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Un,n)}var vs,Am=R(()=>{M();U();P();Ne();O();vs=N({logicalAnd_:$3})});function R3(r){let e={x:C(r,"x","logicalNot","bool")};return k.runKernel(Hn,e)}var zu,sy=R(()=>{M();U();P();O();zu=N({logicalNot_:R3})});function A3(r,t){let e=C(r,"a","logicalOr","bool"),o=C(t,"b","logicalOr","bool");Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Kn,n)}var Wu,ay=R(()=>{M();U();P();Ne();O();Wu=N({logicalOr_:A3})});function D3(r,t){let e=C(r,"a","logicalXor","bool"),o=C(t,"b","logicalXor","bool");return Lt(e.shape,o.shape),vs(Wu(r,t),zu(vs(r,t)))}var iy,ST=R(()=>{P();Ne();Am();sy();ay();O();iy=N({logicalXor_:D3})});function _3(r,t,e="left"){let o=C(r,"sortedSequence","searchSorted"),n=C(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=z(o,[-1,s]),c=z(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(vt(c.shape)>=Dm)throw new Error(`values tensor size must less than ${Dm}`);if(i.shape[1]>=Dm)throw new Error(`trailing dim_size must less than ${Dm} for int32 output type, was ${i.shape[1]}`);let l={sortedSequence:i,values:c},u={side:e};return k.runKernel(di,l,u)}var Dm,cl,_m=R(()=>{M();U();P();Ce();O();Nt();Dm=2147483648;cl=N({searchSorted_:_3})});function cy(r,t){return cl(r,t,"left")}var TT=R(()=>{_m();});function F3(r,t,e,o,n){let s=C(r,"x","maxPool"),a=1,i=s,c=!1;s.rank===3&&(c=!0,i=z(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(Ge(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),de("maxPool",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=k.runKernel(Va,l,u);return c?z(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Gu,ly=R(()=>{M();U();P();q();nr();O();Nt();Gu=N({maxPool_:F3})});function O3(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=C(r,"x","maxPool3d"),i=a,c=!1;a.rank===4&&(c=!0,i=z(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),de("maxPool3d",o,n);let l={x:i},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=k.runKernel(za,l,u);return c?z(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var uy,NT=R(()=>{M();U();P();q();nr();O();Nt();uy=N({maxPool3d_:O3})});function P3(r,t,e,o,n=!1){let a={x:C(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},c=k.runKernel(Wa,a,i);return{result:c[0],indexes:c[1]}}var py,vT=R(()=>{M();U();P();O();py=N({maxPoolWithArgmax_:P3})});function L3(r,t){let e=C(r,"a","maximum"),o=C(t,"b","maximum");[e,o]=St(e,o),e.dtype==="bool"&&(e=Tt(e,"int32"),o=Tt(o,"int32")),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(qn,n)}var Uu,my=R(()=>{M();U();Qt();P();Ne();Be();O();Uu=N({maximum_:L3})});function B3(r,t=null,e=!1){let n={x:C(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(Ga,n,s)}var Is,Fm=R(()=>{M();U();P();O();Is=N({mean_:B3})});function $r(r,t="float32"){if(Yt(r),t==="complex64"){let o=$r(r,"float32"),n=$r(r,"float32");return Ye(o,n)}let e=Ec(vt(r),t);return k.makeTensor(e,r,t)}var Hu=R(()=>{M();q();ys();});function Jr(r,t="float32"){if(Yt(r),t==="complex64"){let o=Jr(r,"float32"),n=$r(r,"float32");return Ye(o,n)}let e=Kl(vt(r),t);return k.makeTensor(e,r,t)}var Om=R(()=>{M();q();Ce();ys();Hu();});function fy(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=C(r,"x","meshgrid",r instanceof Wt?r.dtype:"float32");if(t===void 0)return[o];let n=C(t,"y","meshgrid",t instanceof Wt?t.dtype:"float32"),s=vt(o.shape),a=vt(n.shape);return e==="xy"?(o=z(o,[1,-1]),n=z(n,[-1,1]),[_t(Jr([a,1],o.dtype),o),_t(n,Jr([1,s],n.dtype))]):(o=z(o,[-1,1]),n=z(n,[1,-1]),[_t(o,Jr([1,a],o.dtype)),_t(Jr([s,1],n.dtype),n)])}var IT=R(()=>{Ko();Om();Nt();Ir();P();Ce();});function M3(r,t){let e=C(r,"a","minimum"),o=C(t,"b","minimum");[e,o]=St(e,o),e.dtype==="bool"&&(e=Tt(e,"int32"),o=Tt(o,"int32")),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(jn,n)}var ks,Pm=R(()=>{M();U();Qt();P();Ne();Be();O();ks=N({minimum_:M3})});function V3(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=C(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel(Ua,a,s)}var dy,kT=R(()=>{M();U();P();q();O();dy=N({mirrorPad_:V3})});function z3(r,t){let e=C(r,"a","mod"),o=C(t,"b","mod");[e,o]=St(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var hy,ET=R(()=>{M();Qt();P();O();hy=N({mod_:z3})});function W3(r,t=null,e=!1){r=C(r,"x","moments");let o=yn(t,r.shape),n=Is(r,o,e),s=n.shape;e||(s=Qo(n.shape,o));let a=ve(dt(Tt(r,"float32"),z(n,s))),i=Is(a,o,e);return{mean:n,variance:i}}var gy,$T=R(()=>{P();q();ol();Be();Fm();O();Nt();Jo();Ie();gy=N({moments_:W3})});function G3(r,t,e,o){let n=C(t,"data","multiRNNCell"),s=zo(e,"c","multiRNNCell"),a=zo(o,"h","multiRNNCell"),i=n,c=[];for(let p=0;p<r.length;p++){let m=r[p](i,s[p],a[p]);c.push(m[0]),c.push(m[1]),i=m[1]}let l=[],u=[];for(let p=0;p<c.length;p+=2)l.push(c[p]),u.push(c[p+1]);return[l,u]}var xy,RT=R(()=>{P();O();xy=N({multiRNNCell_:G3})});function U3(r,t,e,o=!1){let n=C(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let c={logits:a===1?z(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:o},u=k.runKernel(Ka,c,l);return a===1?z(u,[u.size]):u}var yy,AT=R(()=>{M();U();P();O();Nt();yy=N({multinomial_:U3})});function H3(r,t){let e=C(r,"a","notEqual","string_or_numeric"),o=C(t,"b","notEqual","string_or_numeric");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Yn,n)}var Ku,by=R(()=>{M();U();Qt();P();Ne();O();Ku=N({notEqual_:H3})});function K3(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:C(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(Za,a,i)}var ll,wy=R(()=>{M();U();P();O();ll=N({oneHot_:K3})});function q3(r){let e={x:C(r,"x","onesLike")};return k.runKernel(Ya,e)}var Cy,DT=R(()=>{M();U();P();O();Cy=N({onesLike_:q3})});function j3(r,t){let e=C(r,"v1","outerProduct"),o=C(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=z(e,[-1,1]),s=z(o,[1,-1]);return _t(n,s)}var Sy,_T=R(()=>{P();q();Ko();O();Nt();Sy=N({outerProduct_:j3})});function X3(r,t,e=0){let o=C(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel(Ja,s,n)}var to,ul=R(()=>{M();U();P();O();to=N({pad_:X3})});function Y3(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),to(r,[t],e)}var Ty,FT=R(()=>{q();O();ul();Ty=N({pad1d_:Y3})});function Z3(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),to(r,t,e)}var Ny,OT=R(()=>{q();O();ul();Ny=N({pad2d_:Z3})});function Q3(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),to(r,t,e)}var vy,PT=R(()=>{q();O();ul();vy=N({pad3d_:Q3})});function J3(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),to(r,t,e)}var Iy,LT=R(()=>{q();O();ul();Iy=N({pad4d_:J3})});function tM(r,t,e){let o=C(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,c)=>c>0&&c<=t.length?a&&(i+e[c-1][0]+e[c-1][1])%t[c-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(yi,n,s)}var qu,ky=R(()=>{M();U();P();q();O();qu=N({spaceToBatchND_:tM})});function eM(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=C(r,"x","maxPool"),c=i,l=!1;i.rank===3&&(l=!0,c=z(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(Ge(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=Jg(c.shape,t,s,n,o),p=[u.dilationHeight,u.dilationWidth],m;o==="same"?m=oM([u.filterHeight,u.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,g]=rM([u.inHeight,u.inWidth],p,m),h=f?o:"valid",x=f?c:qu(c,p,d),S=(e==="avg"?()=>wu(x,t,s,h,a):()=>Gu(x,t,s,h,a))(),T=f?S:Su(S,p,g);return l?z(T,[T.shape[1],T.shape[2],T.shape[3]]):T}function rM(r,t,e){let o=e.map(u=>u[0]),n=e.map(u=>u[1]),s=r.concat(o,n),a=t.map((u,p)=>(u-s[p]%u)%u),i=n.map((u,p)=>u+a[p]),c=t.map((u,p)=>[o[p],i[p]]),l=t.map((u,p)=>[0,a[p]]);return[c,l]}function oM(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var Ey,BT=R(()=>{P();q();ex();sx();nr();ly();O();Nt();ky();Ey=N({pool_:eM})});function nM(r,t){let e=C(r,"x","prelu"),o=C(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(ei,n)}var ju,$y=R(()=>{M();U();P();O();ju=N({prelu_:nM})});function sM(r,t=null,e=!1){let o=C(r,"x","prod");o.dtype==="bool"&&(o=Tt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel(ri,n,s)}var Ry,MT=R(()=>{M();U();P();Be();O();Ry=N({prod_:sM})});function aM(r,t,e,o){let n=r.map((u,p)=>C(u,`tensors${p}`,"raggedGather","int32")),s=C(t,"paramsDenseValues","raggedGather"),a=C(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},c={outputRaggedRank:o},l=k.runKernel(oi,i,c);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var Ay,VT=R(()=>{M();U();P();O();Ay=N({raggedGather_:aM})});function iM(r,t,e){let o=C(r,"starts","raggedRange"),n=C(t,"limits","raggedRange",o.dtype),s=C(e,"deltas","raggedRange",o.dtype),a={starts:o,limits:n,deltas:s},i=k.runKernel(ni,a);return{rtNestedSplits:i[0],rtDenseValues:i[1]}}var Dy,zT=R(()=>{M();U();P();O();Dy=N({raggedRange_:iM})});function cM(r,t,e,o,n){let s=C(r,"shape","raggedTensorToTensor","int32"),a=C(t,"values","raggedTensorToTensor"),i=C(e,"defaultValue","raggedTensorToTensor",a.dtype),c=o.map((p,m)=>C(p,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:a,defaultValue:i,rowPartitionTensors:c},u={rowPartitionTypes:n};return k.runKernel(si,l,u)}var _y,WT=R(()=>{M();U();P();O();_y=N({raggedTensorToTensor_:cM})});function lM(r,t,e){Yt(r);let o=vt(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var Fy,GT=R(()=>{M();q();Ce();O();Fy=N({rand_:lM})});var HT=Nr((UT,Oy)=>{(function(r,t,e){function o(i){var c=this,l=a();c.next=function(){var u=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=u-(c.c=u|0)},c.c=1,c.s0=l(" "),c.s1=l(" "),c.s2=l(" "),c.s0-=l(i),c.s0<0&&(c.s0+=1),c.s1-=l(i),c.s1<0&&(c.s1+=1),c.s2-=l(i),c.s2<0&&(c.s2+=1),l=null}function n(i,c){return c.c=i.c,c.s0=i.s0,c.s1=i.s1,c.s2=i.s2,c}function s(i,c){var l=new o(i),u=c&&c.state,p=l.next;return p.int32=function(){return l.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,l),p.state=function(){return n(l,{})}),p}function a(){var i=4022871197,c=function(l){l=String(l);for(var u=0;u<l.length;u++){i+=l.charCodeAt(u);var p=.02519603282416938*i;i=p>>>0,p-=i,p*=i,i=p>>>0,p-=i,i+=p*4294967296}return(i>>>0)*23283064365386963e-26};return c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(UT,typeof Oy=="object"&&Oy,typeof define=="function"&&define)});var qT=Nr((KT,Py)=>{(function(r,t,e){function o(a){var i=this,c="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var u=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^u^u>>>8},a===(a|0)?i.x=a:c+=a;for(var l=0;l<c.length+64;l++)i.x^=c.charCodeAt(l)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(KT,typeof Py=="object"&&Py,typeof define=="function"&&define)});var XT=Nr((jT,Ly)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var u=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(u^u<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:c+=a;for(var l=0;l<c.length+64;l++)i.x^=c.charCodeAt(l)|0,l==c.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(jT,typeof Ly=="object"&&Ly,typeof define=="function"&&define)});var ZT=Nr((YT,By)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.x,u=i.i,p,m,f;return p=l[u],p^=p>>>7,m=p^p<<24,p=l[u+1&7],m^=p^p>>>10,p=l[u+3&7],m^=p^p>>>3,p=l[u+4&7],m^=p^p<<7,p=l[u+7&7],p=p^p<<13,m^=p^p<<9,l[u]=m,i.i=u+1&7,m};function c(l,u){var p,m,f=[];if(u===(u|0))m=f[0]=u;else for(u=""+u,p=0;p<u.length;++p)f[p&7]=f[p&7]<<15^u.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],l.x=f,l.i=0,p=256;p>0;--p)l.next()}c(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.x&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(YT,typeof By=="object"&&By,typeof define=="function"&&define)});var JT=Nr((QT,My)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.w,u=i.X,p=i.i,m,f;return i.w=l=l+1640531527|0,f=u[p+34&127],m=u[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=u[p]=f^m,i.i=p,f+(l^l>>>16)|0};function c(l,u){var p,m,f,d,g,h=[],x=128;for(u===(u|0)?(m=u,u=null):(u=u+"\0",m=0,x=Math.max(x,u.length)),f=0,d=-32;d<x;++d)u&&(m^=u.charCodeAt((d+32)%u.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,p=h[d&127]^=m+g,f=p==0?f+1:0);for(f>=128&&(h[(u&&u.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],p=h[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,h[f]=m^p;l.w=g,l.X=h,l.i=f}c(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(l.X&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(QT,typeof My=="object"&&My,typeof define=="function"&&define)});var eN=Nr((tN,Vy)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var u=i.b,p=i.c,m=i.d,f=i.a;return u=u<<25^u>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-u|0,i.b=u=u<<20^u>>>12^p,i.c=p=p-m|0,i.d=m<<16^p>>>16^f,i.a=f-u|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):c+=a;for(var l=0;l<c.length+20;l++)i.b^=c.charCodeAt(l)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var c=new o(a),l=i&&i.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=c.next,u.quick=u,l&&(typeof l=="object"&&n(l,c),u.state=function(){return n(c,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(tN,typeof Vy=="object"&&Vy,typeof define=="function"&&define)});var rN=Nr(()=>{});var nN=Nr((oN,Lm)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),c=e.pow(2,s),l=c*2,u=o-1,p;function m(S,T,$){var A=[];T=T==!0?{entropy:!0}:T||{};var D=h(g(T.entropy?[S,b(t)]:S??x(),3),A),_=new f(A),L=function(){for(var B=_.g(n),V=i,W=0;B<c;)B=(B+W)*o,V*=o,W=_.g(1);for(;B>=l;)B/=2,V/=2,W>>>=1;return(B+W)/V};return L.int32=function(){return _.g(4)|0},L.quick=function(){return _.g(4)/4294967296},L.double=L,h(b(_.S),t),(T.pass||$||function(B,V,W,G){return G&&(G.S&&d(G,_),B.state=function(){return d(_,{})}),W?(e[a]=B,V):B})(L,D,"global"in T?T.global:this==e,T.state)}function f(S){var T,$=S.length,A=this,D=0,_=A.i=A.j=0,L=A.S=[];for($||(S=[$++]);D<o;)L[D]=D++;for(D=0;D<o;D++)L[D]=L[_=u&_+S[D%$]+(T=L[D])],L[_]=T;(A.g=function(B){for(var V,W=0,G=A.i,K=A.j,H=A.S;B--;)V=H[G=u&G+1],W=W*o+H[u&(H[G]=H[K=u&K+V])+(H[K]=V)];return A.i=G,A.j=K,W})(o)}function d(S,T){return T.i=S.i,T.j=S.j,T.S=S.S.slice(),T}function g(S,T){var $=[],A=typeof S,D;if(T&&A=="object")for(D in S)try{$.push(g(S[D],T-1))}catch{}return $.length?$:A=="string"?S:S+"\0"}function h(S,T){for(var $=S+"",A,D=0;D<$.length;)T[u&D]=u&(A^=T[u&D]*19)+$.charCodeAt(D++);return b(T)}function x(){try{var S;return p&&(S=p.randomBytes)?S=S(o):(S=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(S)),b(S)}catch{var T=r.navigator,$=T&&T.plugins;return[+new Date,r,$,r.screen,b(t)]}}function b(S){return String.fromCharCode.apply(0,S)}if(h(e.random(),t),typeof Lm=="object"&&Lm.exports){Lm.exports=m;try{p=rN()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:oN,[],Math)});var zy=Nr((Flt,sN)=>{var uM=HT(),pM=qT(),mM=XT(),fM=ZT(),dM=JT(),hM=eN(),Qi=nN();Qi.alea=uM;Qi.xor128=pM;Qi.xorwow=mM;Qi.xorshift7=fM;Qi.xor4096=dM;Qi.tychei=hM;sN.exports=Qi});var Hy={};Ft(Hy,{TEST_EPSILON_FLOAT16:()=>aN,createVideoElement:()=>TM,encodeStrings:()=>iN,expectArrayBuffersEqual:()=>SM,expectArraysClose:()=>xM,expectArraysEqual:()=>bM,expectNumbersClose:()=>wM,expectPromiseToFail:()=>yM,expectValuesInRange:()=>CM,play:()=>NM,testEpsilon:()=>Gy});function xM(r,t,e){return e==null&&(e=Gy()),Wy(r,t,(o,n)=>Uy(o,n,e))}function Gy(){return k.backend.floatPrecision()===32?gM:aN}function Wy(r,t,e){let o=!0;if((ue(r)||ue(t))&&(o=!1),ue(r)&&ue(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=Pe(r),i=Pe(t);if(!je(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=ue(r)?r:Ur(r),s=ue(t)?t:Ur(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],c=s[a];if(!e(i,c))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${c}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function yM(r,t){r().then(()=>t.fail(),()=>t()),typeof expect<"u"&&expect().nothing()}function bM(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return zr(r)||zr(r[0])||zr(t)||zr(t[0])?Wy(r,e,(o,n)=>o==n):Wy(r,t,(o,n)=>Uy(o,n,0))}function wM(r,t,e){if(e==null&&(e=Gy()),!Uy(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect<"u"&&expect().nothing()}function Uy(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function CM(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function SM(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function iN(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?iN(e):r[t]=gs(e)}return r}function TM(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function NM(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var gM,aN,cN=R(()=>{M();P();q();gM=.001,aN=.1});var Vm,Ji,Bm,Mm,Xu=R(()=>{Vm=jp(zy());Ji=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Vm.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Bm=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Vm.alea(s.toString()),this.randn=new Ji(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},Mm=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Vm.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}}});function vM(r,t,e=1,o="float32",n){if(Yt(r),e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Bm(t,e,o,n),a=lt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Ky,lN=R(()=>{Ce();Ho();O();Xu();Ky=N({randomGamma_:vM})});function IM(r,t=0,e=1,o,n){if(Yt(r),o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Ji(t,e,o,!1,n),a=lt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Yu,qy=R(()=>{Ce();Ho();O();Xu();Yu=N({randomNormal_:IM})});function kM(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Yu(r,0,1,t,e)}var jy,uN=R(()=>{O();qy();jy=N({randomStandardNormal_:kM})});function EM(r,t=0,e=1,o="float32",n){Yt(r);let s=lt(r,o),a=new Mm(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var tc,zm=R(()=>{Ce();Ho();O();Xu();tc=N({randomUniform_:EM})});function $M(r,t,e,o){return tc(r,t,e,"int32",o)}var Xy,pN=R(()=>{O();zm();Xy=N({randomUniformInt_:$M})});function nn(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(ai,{},n)}var Wm=R(()=>{M();U();});function RM(r){let e={input:C(r,"input","real")};return k.runKernel(ii,e)}var Co,Zu=R(()=>{M();U();P();O();Co=N({real_:RM})});function AM(r){let e={x:C(r,"x","reciprocal")};return k.runKernel(Zn,e)}var Yy,mN=R(()=>{M();U();P();O();Yy=N({reciprocal_:AM})});function DM(r){let e={x:C(r,"x","relu")};return k.runKernel(Qn,e)}var sn,Qu=R(()=>{M();U();P();O();sn=N({relu_:DM})});function _M(r){let e={x:C(r,"x","relu6")};return k.runKernel(Jn,e)}var Ju,Zy=R(()=>{M();U();P();O();Ju=N({relu6_:_M})});function FM(r,t){let o={x:C(r,"x","reverse")},n={dims:t};return k.runKernel(pi,o,n)}var gr,ec=R(()=>{M();U();P();O();gr=N({reverse_:FM})});function OM(r){let t=C(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),gr(t,0)}var Qy,fN=R(()=>{P();q();O();ec();Qy=N({reverse1d_:OM})});function PM(r,t){let e=C(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),gr(e,t)}var Jy,dN=R(()=>{P();q();O();ec();Jy=N({reverse2d_:PM})});function LM(r,t){let e=C(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),gr(e,t)}var tb,hN=R(()=>{P();q();O();ec();tb=N({reverse3d_:LM})});function BM(r,t){let e=C(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),gr(e,t)}var eb,gN=R(()=>{P();q();O();ec();eb=N({reverse4d_:BM})});function MM(r){let e={x:C(r,"x","round")};return k.runKernel(ts,e)}var tp,rb=R(()=>{M();U();P();O();tp=N({round_:MM})});function VM(r){let e={x:C(r,"x","rsqrt","float32")};return k.runKernel(es,e)}var ob,xN=R(()=>{M();U();P();O();ob=N({rsqrt_:VM})});function zM(r){let e={x:C(r,"x","selu")};return k.runKernel(rs,e)}var nb,yN=R(()=>{M();U();P();O();nb=N({selu_:zM})});function WM(r,t,e,o,n,s=[1,1],a="NHWC"){let i=C(r,"x","separableConv2d"),c=C(t,"depthwiseFilter","separableConv2d"),l=C(e,"pointwiseFilter","separableConv2d"),u=i,p=!1;if(i.rank===3&&(p=!0,u=z(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),E(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),E(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),E(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),E(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=c.shape[2],f=c.shape[3];E(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let d=Yi(u,c,o,n,a,s),h=Xo(d,l,1,"valid",a);return p?z(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var sb,bN=R(()=>{P();q();vu();Tm();O();Nt();sb=N({separableConv2d_:WM})});async function GM(r,t){let e=C(r,"x","setdiff1d"),o=C(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let u=0;u<n.length;u++)a.has(n[u])||i++;let c=new Ot([i],e.dtype),l=new Ot([i],"int32");for(let u=0,p=0;u<n.length;u++)a.has(n[u])||(c.values[p]=n[u],l.values[p]=u,p++);return[c.toTensor(),l.toTensor()]}var ab,wN=R(()=>{Ir();P();q();ab=GM});function UM(r){let e={x:C(r,"x","sign")};return k.runKernel(ns,e)}var ib,CN=R(()=>{M();U();P();O();ib=N({sign_:UM})});function HM(r){let e={x:C(r,"x","sin","float32")};return k.runKernel("Sin",e)}var cb,SN=R(()=>{M();P();O();cb=N({sin_:HM})});function KM(r){let e={x:C(r,"x","sinh")};return k.runKernel(os,e)}var lb,TN=R(()=>{M();U();P();O();lb=N({sinh_:KM})});function qM(r,t,e){let o=C(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),At(o,[t],[e])}var ub,NN=R(()=>{P();q();O();_r();ub=N({slice1d_:qM})});function jM(r,t,e){let o=C(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var pb,vN=R(()=>{P();q();O();_r();pb=N({slice2d_:jM})});function XM(r,t,e){let o=C(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var mb,IN=R(()=>{P();q();O();_r();mb=N({slice3d_:XM})});function YM(r,t,e){let o=C(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var fb,kN=R(()=>{P();q();O();_r();fb=N({slice4d_:YM})});function ZM(r,t=-1){let e=C(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(wi,o,n)}var db,EN=R(()=>{M();U();P();O();db=N({softmax_:ZM})});function QM(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var rc,Gm=R(()=>{M();q();O();rc=N({fft_:QM})});function JM(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(Oa,t)}var Es,Um=R(()=>{M();U();q();O();Es=N({ifft_:JM})});function tV(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=z(r,[e,t]);o=Es(n)}else{let n=[e,2*(t-1)],s=z(Co(r),[e,t]),a=z(en(r),[e,t]),i=gr(At(s,[0,1],[e,t-2]),1),c=tt(gr(At(a,[0,1],[e,t-2]),1),ht(-1)),l=Ht([s,i],1),u=Ht([a,c],1),p=z(Ye(l,u),[n[0],n[1]]);o=Es(p)}if(o=Co(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=z(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var ep,hb=R(()=>{ys();qr();Ou();Jt();O();Zu();Nt();ec();Ue();_r();Um();ep=N({irfft_:tV})});function eV(r,t,e=0){let n={x:C(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(bi,n,s)}var So,rp=R(()=>{M();U();P();O();So=N({split_:eV})});function rV(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=t,n=At(r,d,g),e=t}else if(t!=null&&t>e){let d=r.shape.map(g=>g);d[r.shape.length-1]=t-e,n=Ht([r,$r(d)],r.shape.length-1),e=t}else n=r;let s=ge(n),a=z(Ye(n,s),[o,e]),i=rc(a),c=Math.floor(e/2)+1,l=Co(i),u=en(i),p=So(l,[c,e-c],l.shape.length-1),m=So(u,[c,e-c],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=c,z(Ye(p[0],m[0]),f)}var oc,Hm=R(()=>{q();ys();qr();Ou();O();Zu();Nt();_r();rp();Hu();Yo();Gm();oc=N({rfft_:rV})});function oV(r,t){let e=C(r,"a","squaredDifference"),o=C(t,"b","squaredDifference");[e,o]=St(e,o),Lt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(cs,n,s)}var op,gb=R(()=>{M();U();Qt();P();Ne();O();op=N({squaredDifference_:oV})});function nV(r,t){let e=C(r,"x","squeeze","string_or_numeric");return z(e,Yh(e.shape,t).newShape)}var To,Km=R(()=>{P();q();O();Nt();To=N({squeeze_:nV})});function sV(r,t=0){let e=zo(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(Qa,o,n)}var Ke,np=R(()=>{M();U();P();q();O();Ke=N({stack_:sV})});function aV(r,t=0){let o={x:C(r,"x","step")},n={alpha:t};return k.runKernel(ps,o,n)}var sp,xb=R(()=>{M();U();P();O();sp=N({step_:aV})});function iV(r,t,e,o,n=0,s=0,a=0,i=0,c=0){let u={x:C(r,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};return k.runKernel(Ii,u,p)}var yb,$N=R(()=>{M();U();P();O();yb=N({stridedSlice_:iV})});function cV(r){let e={x:C(r,"x","tan","float32")};return k.runKernel("Tan",e)}var bb,RN=R(()=>{M();P();O();bb=N({tan_:cV})});function ke(r,t){vr(r);let e=Pe(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ze(r,null,e,t)}var $s=R(()=>{P();q();Wo();});function an(r,t,e){if(vr(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=Pe(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ze(r,t,o,e)}var qm=R(()=>{P();q();Wo();});function ap(r,t,e){if(vr(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=Pe(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ze(r,t,o,e)}var wb=R(()=>{P();q();Wo();});function Cb(r,t,e){if(vr(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=Pe(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ze(r,t,o,e)}var AN=R(()=>{P();q();Wo();});function Sb(r,t,e){if(vr(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=Pe(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ze(r,t,o,e)}var DN=R(()=>{P();q();Wo();});function Tb(r,t,e){if(vr(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=Pe(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Ze(r,t,o,e)}var _N=R(()=>{P();q();Wo();});var ip={};Ft(ip,{calculateShapes:()=>FN,validateInput:()=>pl,validateUpdateShape:()=>Nb});function Nb(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function pl(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Nb(e,t,r)}function FN(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let p=n;p<s;++p)a*=e[p];let i=n<1?1:n,c=vt(t.shape)/i,l=[...uo(e.slice(0,n)),1],u=vt(e);return{sliceRank:n,numUpdates:c,sliceSize:a,strides:l,outputSize:u}}var cp=R(()=>{q()});function lV(r,t,e){let o=C(r,"tensor","tensorScatterupdate"),n=C(t,"indices","tensorScatterupdate","int32"),s=C(e,"updates","tensorScatterupdate");if(pl(s,n,o.shape),o.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${o.dtype} and ${s.dtype}.`);let a={tensor:o,indices:n,updates:s},i={};return k.runKernel(fi,a,i)}var vb,ON=R(()=>{M();U();P();O();cp();vb=N({tensorScatterUpdate_:lV})});function uV(r,t=1,e=!0){let o=C(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,c]=k.runKernel(Di,s,a);return{values:i,indices:c}}var Ib,PN=R(()=>{M();U();P();O();Ib=N({topk_:uV})});function pV(r,t=0,e=1,o,n){if(Yt(r),o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Ji(t,e,o,!0,n),a=lt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var kb,LN=R(()=>{Ce();Ho();O();Xu();kb=N({truncatedNormal_:pV})});function mV(r,t=0){let e=C(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(Fi,o,n);return{values:s,indices:a}}var Eb,BN=R(()=>{M();U();P();q();O();Eb=N({unique_:mV})});function fV(r,t,e){let o=C(r,"x","unsortedSegmentSum"),n=C(t,"segmentIds","unsortedSegmentSum","int32");E(Fo(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(Pi,s,a)}var $b,MN=R(()=>{M();U();P();q();O();$b=N({unsortedSegmentSum_:fV})});function dV(r,t=0){let e=C(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(Oi,o,n)}var xr,jm=R(()=>{M();U();P();q();O();xr=N({unstack_:dV})});function Rb(r,t){return cl(r,t,"right")}var VN=R(()=>{_m();});function Ab(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}var zN=R(()=>{M();});function Xm(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=lt(r,"int32"),n=lt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}var Db=R(()=>{Ho();});async function hV(r){let t=C(r,"condition","whereAsync","bool"),e=await t.data(),o=Xm(t.shape,e);return r!==t&&t.dispose(),o}var lp,_b=R(()=>{Db();P();lp=hV});async function gV(r,t,e){let o=C(r,"tensor","boolMask"),n=C(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Kt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let g=s;g<s+a;g++)c*=i[g];let l=i.slice(0,s).concat([c],i.slice(s+a)),u=z(o,l),p=z(n,[-1]),m=await lp(p),f=To(m,[1]),d=_u(u,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),u.dispose(),p.dispose(),m.dispose(),d}var WN,GN=R(()=>{P();q();Hx();Nt();Km();_b();WN=gV});function xV(r,t,e){let o=C(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?Ct(()=>{let a=Co(o),i=en(o);return a=k.runKernel(Mo,{x:a},s),i=k.runKernel(Mo,{x:i},s),e&&(i=Ae(i)),Ye(a,i)}):k.runKernel(Mo,n,s)}var nc,Ym=R(()=>{M();fr();U();P();q();ys();Ou();on();O();Zu();nc=N({transpose_:xV})});function yV(r,t,e,o,n=!0){let s=C(r,"v","movingAverage"),a=C(t,"x","movingAverage"),i=C(e,"decay","movingAverage");gg(s,a),E(je(s.shape,a.shape),()=>"Shape mismatch in v and x");let c=ht(1),l=dt(c,i),u=tt(dt(a,s),l);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let p=C(o,"step","movingAverage");u=Et(u,dt(c,bo(i,p)))}return mt(s,u)}var UN,HN=R(()=>{Qt();P();q();ye();or();Jt();O();$u();Ue();Ie();UN=N({movingAverage_:yV})});function bV(r,t,e){Yt(e);let o=C(r,"indices","scatterND","int32"),n=C(t,"updates","scatterND");pl(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(mi,s,a)}var KN,qN=R(()=>{M();U();P();Ce();O();cp();KN=N({scatterND_:bV})});function jN(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}var XN=R(()=>{});function CV(r,t,e,o=0){Yt(e);let n=C(r,"sparseIndices","sparseToDense","int32"),s=C(t,"sparseValues","sparseToDense","string_or_numeric"),a=C(o,"defaultValue","sparseToDense",s.dtype);jN(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},c={outputShape:e};return k.runKernel(vi,i,c)}var YN,ZN=R(()=>{M();U();XN();P();Ce();O();YN=N({sparseToDense_:CV})});function SV(r,t){let e=C(t,"indices","gatherND","int32"),n={params:C(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(Fa,n)}var QN,JN=R(()=>{M();U();P();O();QN=N({gatherND_:SV})});function tv(r,t){if(t==null)return r.shape.slice();if(je(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}var ev=R(()=>{q();});function TV(r,t,e,o){let n=C(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Wt?n.clone():n;let s=tv(n,e),a=1-t,i=Et(Du(mt(tc(s,0,1,"float32",o),a)),a);return tt(n,i)}var rv,ov=R(()=>{Ir();P();q();ye();or();ev();Ux();Jt();O();zm();rv=N({dropout_:TV})});function Zm(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function ml(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return ke(n,"float32")}var up=R(()=>{$s();});async function NV(r,t,e=1){let o=C(r,"predictions","inTopK"),n=C(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Kt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[c,l]=[a.length/s,s],u=Zh("bool",c);for(let p=0;p<c;p++){let m=p*l,f=a.subarray(m,m+l),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),u[p]=0;for(let g=0;g<e;g++)if(d[g].index===i[p]){u[p]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),We(u,n.shape,"bool")}var nv,sv=R(()=>{P();q();mu();nv=NV});function vV(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=z(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=z(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?i.shape[3]:i.shape[1],u=s==="NHWC"?c.shape[3]:c.shape[1];E(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),E(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),de("conv2dDerFilter",n,a);let p={x:i,dy:c},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(ua,p,m)}var av,iv=R(()=>{M();U();q();nr();O();Nt();av=N({conv2DBackpropFilter_:vV})});function sc(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return tt(r,sp(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function ac(r,t){let e=t,o=Nm(r.shape,t.shape);return o.length>0&&(e=Bt(e,o)),z(e,r.shape)}function ic(r,t,e,o){if(t==="linear")return r;if(t==="relu")return sn(r);if(t==="elu")return ku(r);if(t==="relu6")return Ju(r);if(t==="prelu")return ju(r,e);if(t==="leakyrelu")return Pu(r,o);if(t==="sigmoid")return jr(r);throw new Error(`Unknown fused activation ${t}.`)}var cc,fl=R(()=>{Ne();Px();Yx();Jt();$y();Qu();Zy();Nt();Cu();xb();Qr();cc=(r,t)=>!(r>0)||t==="linear"});function IV({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(c=c||"linear",cc(k.state.gradientDepth,c)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=Xo(r,t,e,o,n,s,a);return i!=null&&(A=mt(A,i)),ic(A,c,l,u)}let p=C(r,"x","conv2d","float32"),m=C(t,"filter","conv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=z(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),de("fused conv2d",o,a);let g=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),E(Ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=Xi(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=C(i,"bias","fused conv2d"),[x]=St(x,p),n==="NHWC"?Lt(h.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let b;if(l!=null){let A=l.shape;if(E(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)E(A[0]===1||A[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${h.outChannels}).`);else if(A.length===3)try{Lt(A,h.outShape)}catch{let _=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(_)}b=C(l,"prelu weights","fused conv2d")}let S=(A,D)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[_,L,B,V]=D,W=sc(A,B,c);E(ji(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let G=Sm(L.shape,W,_,e,o),K=av(L,W,_.shape,e,o),H=[G,K];if(V!=null){let Y=ac(V,W);H.push(Y)}return H},T={x:f,filter:m,bias:x,preluActivationWeights:b},$={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:u};return i==null?He((D,_,L)=>{let B=k.runKernel(fs,T,$);return L([_,D,B]),d&&(B=z(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:S}})(f,m):He((D,_,L,B)=>{let V=k.runKernel(fs,T,$);return B([_,D,V,L]),d&&(V=z(V,[V.shape[1],V.shape[2],V.shape[3]])),{value:V,gradFunc:S}})(f,m,x)}var cv,lv=R(()=>{M();rn();U();Qt();P();q();ye();Ne();vu();iv();wx();nr();fl();O();Nt();cv=N({fusedConv2d_:IV})});function kV(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=z(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=z(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:i,dy:c},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(Ca,l,u)}var uv,pv=R(()=>{M();U();O();Nt();uv=N({depthwiseConv2dNativeBackpropFilter_:kV})});function EV(r,t,e,o,n,s=[1,1],a){let i=t,c=!1;t.rank===3&&(c=!0,i=z(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:i,filter:e},u={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},p=k.runKernel(Sa,l,u);return c?z(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var mv,fv=R(()=>{M();U();O();Nt();mv=N({depthwiseConv2dNativeBackpropInput_:EV})});function $V({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:l,leakyreluAlpha:u}){if(cc(k.state.gradientDepth,c)===!1){let $=Yi(r,t,e,o,n,s,a);return i!=null&&($=mt($,i)),ic($,c,l,u)}let p=C(r,"x","depthwiseConv2d","float32"),m=C(t,"filter","depthwiseConv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=z(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(Ge(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),de("fused depthwiseConv2d",o,a);let g=Xi(f.shape,m.shape,e,s,o,a,!0),h;i!=null&&(h=C(i,"bias","fused conv2d"),[h]=St(h,p),Lt(g.outShape,h.shape));let x;l!=null&&(x=C(l,"prelu weights","fused depthwiseConv2d"));let b=($,A)=>{E(ji(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[D,_,L,B]=A,V=sc($,L,c),W=mv(_.shape,V,D,e,o,s,a),G=uv(_,V,D.shape,e,o,s,a);if(B!=null){let K=ac(h,V);return[W,G,K]}return[W,G]},S={x:f,filter:m,bias:h,preluActivationWeights:x},T={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:u};return i==null?He((A,D,_)=>{let L=k.runKernel(ds,S,T);return _([D,A,L]),d&&(L=z(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:b}})(f,m):He((A,D,_,L)=>{let B=k.runKernel(ds,S,T);return L([D,A,B,_]),d&&(B=z(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:b}})(f,m,h)}var dv,hv=R(()=>{M();rn();U();Qt();P();q();ye();Ne();nr();Tm();pv();fv();fl();O();Nt();dv=N({fusedDepthwiseConv2d_:$V})});function RV({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(cc(k.state.gradientDepth,s)===!1){let V=_t(r,t,e,o);return n!=null&&(V=mt(V,n)),ic(V,s,a,i)}let c=C(r,"a","fused matMul"),l=C(t,"b","fused matMul");[c,l]=St(c,l);let u=e?c.shape[c.rank-2]:c.shape[c.rank-1],p=o?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?c.shape[c.rank-1]:c.shape[c.rank-2],f=o?l.shape[l.rank-2]:l.shape[l.rank-1],d=c.shape.slice(0,-2),g=l.shape.slice(0,-2),h=vt(d),x=vt(g);E(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${c.shape} and ${l.shape} and transposeA=${e} and transposeB=${o} must match.`);let S=Lt(c.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),T=e?z(c,[h,u,m]):z(c,[h,m,u]),$=o?z(l,[x,f,p]):z(l,[x,p,f]),A;n!=null&&(A=C(n,"bias","fused matMul"),[A]=St(A,c),Lt(S,A.shape));let D;a!=null&&(D=C(a,"prelu weights","fused matMul"));let _=(V,W)=>{let[G,K,H,Y]=W,Z=sc(z(V,H.shape),H,s),j,Q;if(!e&&!o?(j=_t(Z,K,!1,!0),Q=_t(G,Z,!0,!1)):!e&&o?(j=_t(Z,K,!1,!1),Q=_t(Z,G,!0,!1)):e&&!o?(j=_t(K,Z,!1,!0),Q=_t(G,Z,!1,!1)):(j=_t(K,Z,!0,!0),Q=_t(Z,G,!0,!0)),n!=null){let et=ac(Y,Z);return[j,Q,et]}else return[j,Q]},L={a:T,b:$,bias:A,preluActivationWeights:D},B={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?He((W,G,K)=>{let H=k.runKernel(ms,L,B);return K([W,G,H]),{value:z(H,S),gradFunc:_}})(T,$):He((W,G,K,H)=>{let Y=k.runKernel(ms,L,B);return H([W,G,Y,K]),{value:z(Y,S),gradFunc:_}})(T,$,A)}var gv,xv=R(()=>{M();rn();U();Qt();P();q();ye();Ne();fl();Ko();O();Nt();gv=N({fusedMatMul_:RV})});var Qm={};Ft(Qm,{conv2d:()=>cv,depthwiseConv2d:()=>dv,matMul:()=>gv});var yv=R(()=>{lv();hv();xv();});function AV(r){return ml(r,.54,.46)}var bv,wv=R(()=>{O();up();bv=N({hammingWindow_:AV})});function DV(r){return ml(r,.5,.5)}var Jm,Fb=R(()=>{O();up();Jm=N({hannWindow_:DV})});function _V(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(At(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,c=Ht([At(r,s,t-i),Xr([i],n)]);a.push(c),s+=e}return a.length===0?an([],[0,t]):z(Ht(a),[a.length,t])}var tf,Ob=R(()=>{qr();el();O();Nt();_r();qm();tf=N({frame_:_V})});function FV(r,t,e,o,n=Jm){o==null&&(o=Zm(t));let s=tf(r,t,e),a=tt(s,n(t));return oc(a,o)}var Cv,Sv=R(()=>{Jt();O();up();Hm();Ob();Fb();Cv=N({stft_:FV})});function OV(r,t,e,o,n="bilinear",s=0){let a=C(r,"image","cropAndResize"),i=C(t,"boxes","cropAndResize","float32"),c=C(e,"boxInd","cropAndResize","int32"),l=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${i.shape}.`),E(c.rank===1&&c.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:a,boxes:i,boxInd:c},p={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(xa,u,p)}var Tv,Nv=R(()=>{M();U();P();q();O();Tv=N({cropAndResize_:OV})});function PV(r){let t=C(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(Aa,e,{})}var vv,Iv=R(()=>{M();U();P();q();O();vv=N({flipLeftRight_:PV})});function LV(r){let t=C(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,tn(t,n)}var kv,Ev=R(()=>{P();q();O();Im();kv=N({grayscaleToRGB_:LV})});function BV(r){let t=C(r,"image","RGBToGrayscale"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),E(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=Tt(t,"float32"),a=ke([.2989,.587,.114]),i;switch(t.rank){case 2:i=Zo("ij,j->i",s,a);break;case 3:i=Zo("ijk,k->ij",s,a);break;case 4:i=Zo("ijkl,l->ijk",s,a);break;case 5:i=Zo("ijklm,m->ijkl",s,a);break;case 6:i=Zo("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return i=hr(i,-1),Tt(i,n)}var $v,Rv=R(()=>{P();q();Be();Ox();vm();O();$s();$v=N({rgbToGrayscale_:BV})});function MV(r,t,e=0,o=.5){let n=C(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(Bi,s,a)}var Av,Dv=R(()=>{M();U();P();q();O();Av=N({rotateWithOffset_:MV})});function Fr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}var lc=R(()=>{q();});function VV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=C(r,"boxes","nonMaxSuppression","float32"),a=C(t,"scores","nonMaxSuppression","float32"),i=Fr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(qa,{boxes:s,scores:a},c)}var _v,Fv=R(()=>{M();U();P();lc();O();_v=N({nonMaxSuppression_:VV})});function Ov(r,t,e){let o=zV(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function zV(r,t,e){return GV(r,t,e||WV)}function WV(r,t){return r>t?1:r<t?-1:0}function GV(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}var Pv=R(()=>{});function ef(r,t,e,o,n){return Pb(r,t,e,o,n,0)}function rf(r,t,e,o,n,s){return Pb(r,t,e,o,n,0,!1,s,!0)}function of(r,t,e,o,n,s){return Pb(r,t,e,o,n,s,!0)}function Pb(r,t,e,o,n,s,a=!1,i=!1,c=!1){let l=[];for(let h=0;h<t.length;h++)t[h]>n&&l.push({score:t[h],boxIndex:h,suppressBeginIndex:0});l.sort(Lv);let u=s>0?-.5/s:0,p=[],m=[];for(;p.length<e&&l.length>0;){let h=l.pop(),{score:x,boxIndex:b,suppressBeginIndex:S}=h;if(x<n)break;let T=!1;for(let $=p.length-1;$>=S;--$){let A=UV(r,b,p[$]);if(A>=o){T=!0;break}if(h.score=h.score*HV(o,u,A),h.score<=n)break}h.suppressBeginIndex=p.length,T||(h.score===x?(p.push(b),m.push(h.score)):h.score>n&&Ov(l,h,Lv))}let f=p.length,d=e-f;i&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:p};return a&&(g.selectedScores=m),c&&(g.validOutputs=f),g}function UV(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),c=Math.max(o[1],o[3]),l=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(c-a),d=(p-l)*(m-u);if(f<=0||d<=0)return 0;let g=Math.max(s,l),h=Math.max(a,u),x=Math.min(i,p),b=Math.min(c,m),S=Math.max(x-g,0)*Math.max(b-h,0);return S/(f+d-S)}function HV(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function Lv(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}var pp=R(()=>{Pv();});async function KV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=C(r,"boxes","nonMaxSuppressionAsync"),a=C(t,"scores","nonMaxSuppressionAsync"),i=Fr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c=await Promise.all([s.data(),a.data()]),l=c[0],u=c[1],{selectedIndices:p}=ef(l,u,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),ke(p,"int32")}var Bv,Mv=R(()=>{pp();P();lc();$s();Bv=KV});function qV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=C(r,"boxes","nonMaxSuppression"),i=C(t,"scores","nonMaxSuppression"),c=Fr(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l={boxes:a,scores:i},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=k.runKernel(Xa,l,u);return{selectedIndices:p[0],selectedScores:p[1]}}var Vv,zv=R(()=>{M();U();P();lc();O();Vv=N({nonMaxSuppressionWithScore_:qV})});async function jV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=C(r,"boxes","nonMaxSuppressionAsync"),i=C(t,"scores","nonMaxSuppressionAsync"),c=Fr(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let l=await Promise.all([a.data(),i.data()]),u=l[0],p=l[1],{selectedIndices:m,selectedScores:f}=of(u,p,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ke(m,"int32"),selectedScores:ke(f)}}var Wv,Gv=R(()=>{pp();P();lc();$s();Wv=jV});function XV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=C(r,"boxes","nonMaxSuppression"),i=C(t,"scores","nonMaxSuppression"),c=Fr(a,i,e,o,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:l,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=k.runKernel(ja,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var Uv,Hv=R(()=>{M();U();P();lc();O();Uv=N({nonMaxSuppressionPadded_:XV})});async function YV(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=C(r,"boxes","nonMaxSuppressionAsync"),i=C(t,"scores","nonMaxSuppressionAsync"),c=Fr(a,i,e,o,n,null),l=c.maxOutputSize,u=c.iouThreshold,p=c.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:g}=rf(m,f,l,u,p,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ke(d,"int32"),validOutputs:ht(g,"int32")}}var Kv,qv=R(()=>{pp();P();lc();Ue();$s();Kv=YV});function ZV(r,t,e=!1,o=!1){let n=C(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=z(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},l=k.runKernel(ui,i,c);return a?z(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var jv,Xv=R(()=>{M();U();P();q();O();Nt();jv=N({resizeBilinear_:ZV})});function QV(r,t,e=!1,o=!1){let n=C(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=z(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},l=k.runKernel(li,i,c);return a?z(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Yv,Zv=R(()=>{M();U();P();q();O();Nt();Yv=N({resizeNearestNeighbor_:QV})});function JV(r,t="binary",e=!1,o=.5){let n=C(r,"image","threshold"),s=.2989,a=.587,i=.114,c=n.shape[0]*n.shape[1],l=tt(ke([o]),255),u,p,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,m]=So(n,[1,1,1],-1);let h=tt(u,s),x=tt(p,a),b=tt(m,i);f=mt(mt(h,x),b)}else f=r;if(t==="otsu"){let h=Nu(Tt(tp(f),"int32"),We([]),256);l=tz(h,c)}let d=e?Zi(f,l):Ns(f,l);return Tt(tt(d,255),"int32")}function tz(r,t){let e=ke([-1]),o=ke([0]),n=ke([0]),s,a,i,c,l,u;for(let p=0;p<r.size-1;p++){s=At(r,0,p+1),a=At(r,p+1),l=Et(Bt(s),t),u=Et(Bt(a),t);let m=Bt(tt(s,nn(0,s.size)));i=Et(m,Bt(s));let f=Xr(a.shape,s.size),d=mt(nn(0,a.size),f),g=tt(a,d);c=Et(Bt(g),Bt(a));let h=dt(i,c),x=dt(i,c),b=tt(l,u);n=tt(tt(b,h),x);let S=Ns(n,o);o=dr(S,n,o),e=dr(S,ke([p]),e)}return e}var Qv,Jv=R(()=>{$s();O();Be();rp();lx();Em();km();Qr();ye();Jt();or();Ie();rb();rl();el();_r();Wm();mu();q();P();Qv=N({threshold_:JV})});function ez(r,t,e="nearest",o="constant",n=0,s){let a=C(r,"image","transform","float32"),i=C(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let c={image:a,transforms:i},l={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(_i,c,l)}var tI,eI=R(()=>{M();U();P();q();O();tI=N({transform_:ez})});function rz(r,t,e){let o=C(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2),i,c;typeof t=="number"?(E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),i=C(t<0?s:t,"numLower","bandPart")):(E(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),i=dr(il(t,0),s,ks(t,s))),typeof e=="number"?(E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),E(e<=a,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`),c=C(e<0?a:e,"numUpper","bandPart")):(E(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),c=dr(il(e,0),a,ks(e,a)));let l=z(nn(0,s,1,"int32"),[-1,1]),u=nn(0,a,1,"int32"),p=dt(l,u),m=vs(Zi(p,i),Fu(p,Ae(c))),f=$r([s,a],o.dtype);return z(Ke(xr(z(o,[-1,s,a])).map(d=>dr(m,d,f))),n)}var rI,oI=R(()=>{P();q();Kx();Zx();Em();Am();Pm();on();O();Wm();Nt();np();Ie();jm();rl();Hu();rI=N({bandPart_:rz})});function oz(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=So(r,r.shape[0],0).map(n=>To(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=tt(Bt(tt(e[a],s)),e[a]);s=dt(s,i)}return Et(s,Ts(s,"euclidean"))}));return t?Ke(e,0):e}var nI,sI=R(()=>{M();q();or();Jt();Ru();O();rp();Km();np();Ie();Qr();nI=N({gramSchmidt_:oz})});function nz(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return aI(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((c,l)=>c*l),o=xr(z(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(c=>{let[l,u]=aI(c,t);n.push(l),s.push(u)});let a=z(Ke(n,0),r.shape),i=z(Ke(s,0),r.shape);return[a,i]}}function aI(r,t=!1){return k.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Au(e),s=rr(r),a=an([[1]],[1,1]),i=rr(a),c=e>=o?o:e;for(let l=0;l<c;++l){let u=s,p=i,m=n;[i,s,n]=k.tidy(()=>{let f=At(s,[l,l],[e-l,1]),d=Ts(f),g=At(s,[l,l],[1,1]),h=dr(Ns(g,0),an([[-1]]),an([[1]])),x=dt(g,tt(h,d)),b=Et(f,x);b.shape[0]===1?i=rr(a):i=Ht([a,At(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let S=Ae(Et(_t(h,x),d)),T=At(s,[l,0],[e-l,o]),$=tt(S,i),A=nc(i);if(l===0)s=dt(T,_t($,_t(A,T)));else{let L=dt(T,_t($,_t(A,T)));s=Ht([At(s,[0,0],[l,o]),L],0)}let D=nc($),_=At(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=dt(_,_t(_t(_,i),D));else{let L=dt(_,_t(_t(_,i),D));n=Ht([At(n,[0,0],[e,l]),L],1)}return[i,s,n]}),ae([u,p,m])}return!t&&e>o&&(n=At(n,[0,0],[e,o]),s=At(s,[0,0],[o,o])),[n,s]})}var iI,cI=R(()=>{M();fr();q();Qc();qr();or();Gx();km();Ko();Jt();on();Ru();O();Nt();_r();np();Ie();qm();Ym();jm();rl();iI=N({qr_:nz})});var ne,eo=R(()=>{(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(ne||(ne={}))});function sz(r,t,e=ne.SUM_BY_NONZERO_WEIGHTS){let o=C(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=C(t,"weights","computeWeightedLoss"));let s=n==null?o:tt(o,n);if(e===ne.NONE)return s;if(e===ne.SUM)return Bt(s);if(e===ne.MEAN){if(n==null)return Is(s);{let a=o.size/n.size,i=Et(Bt(s),Bt(n));return a>1?Et(i,ht(a)):i}}if(e===ne.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Et(Bt(s),ht(o.size));{let a=tt(n,Jr(o.shape)),i=Tt(Bt(Ku(a,ht(0))),"float32");return Et(Bt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var Me,No=R(()=>{P();Be();or();eo();Fm();Jt();by();Om();O();Ue();Qr();Me=N({computeWeightedLoss_:sz})});function az(r,t,e,o=ne.SUM_BY_NONZERO_WEIGHTS){let n=C(r,"labels","absoluteDifference"),s=C(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=C(e,"weights","absoluteDifference")),Kt(n.shape,s.shape,"Error in absoluteDifference: ");let i=Te(dt(n,s));return Me(i,a,o)}var lI,uI=R(()=>{P();q();qi();eo();O();Ie();No();lI=N({absoluteDifference_:az})});function iz(r,t,e,o,n=ne.SUM_BY_NONZERO_WEIGHTS){let s=C(r,"labels","cosineDistance"),a=C(t,"predictions","cosineDistance"),i=null;o!=null&&(i=C(o,"weights","cosineDistance")),Kt(s.shape,a.shape,"Error in cosineDistance: ");let c=ht(1),l=dt(c,Bt(tt(s,a),e,!0));return Me(l,i,n)}var pI,mI=R(()=>{P();q();eo();Jt();O();Ue();Ie();Qr();No();pI=N({cosineDistance_:iz})});function cz(r,t,e,o=ne.SUM_BY_NONZERO_WEIGHTS){let n=C(r,"labels","hingeLoss"),s=C(t,"predictions","hingeLoss"),a=null;e!=null&&(a=C(e,"weights","hingeLoss")),Kt(n.shape,s.shape,"Error in hingeLoss: ");let i=ht(1);n=dt(tt(ht(2),n),i);let c=sn(dt(i,tt(n,s)));return Me(c,a,o)}var fI,dI=R(()=>{P();q();eo();Jt();O();Qu();Ue();Ie();No();fI=N({hingeLoss_:cz})});function lz(r,t,e,o=1,n=ne.SUM_BY_NONZERO_WEIGHTS){let s=C(r,"labels","huberLoss"),a=C(t,"predictions","huberLoss"),i=null;e!=null&&(i=C(e,"weights","huberLoss")),Kt(s.shape,a.shape,"Error in huberLoss: ");let c=ht(o),l=Te(dt(a,s)),u=ks(l,c),p=dt(l,u),m=mt(tt(ht(.5),ve(u)),tt(c,p));return Me(m,i,n)}var hI,gI=R(()=>{P();q();qi();ye();eo();Pm();Jt();O();Ue();Jo();Ie();No();hI=N({huberLoss_:lz})});function uz(r,t,e,o=1e-7,n=ne.SUM_BY_NONZERO_WEIGHTS){let s=C(r,"labels","logLoss"),a=C(t,"predictions","logLoss"),i=null;e!=null&&(i=C(e,"weights","logLoss")),Kt(s.shape,a.shape,"Error in logLoss: ");let c=ht(1),l=ht(o),u=Ae(tt(s,wo(mt(a,l)))),p=tt(dt(c,s),wo(mt(dt(c,a),l))),m=dt(u,p);return Me(m,i,n)}var xI,yI=R(()=>{P();q();ye();Lu();eo();Jt();on();O();Ue();Ie();No();xI=N({logLoss_:uz})});function pz(r,t,e,o=ne.SUM_BY_NONZERO_WEIGHTS){let n=C(r,"labels","meanSquaredError"),s=C(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=C(e,"weights","meanSquaredError")),Kt(n.shape,s.shape,"Error in meanSquaredError: ");let i=op(n,s);return Me(i,a,o)}var bI,wI=R(()=>{P();q();eo();O();gb();No();bI=N({meanSquaredError_:pz})});function mz(r,t){let e=C(r,"labels","sigmoidCrossEntropyWithLogits"),o=C(t,"logits","sigmoidCrossEntropyWithLogits");Kt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=sn(o),s=tt(o,e),a=Bu(Er(Ae(Te(o))));return mt(dt(n,s),a)}function fz(r,t,e,o=0,n=ne.SUM_BY_NONZERO_WEIGHTS){let s=C(r,"multiClassLabels","sigmoidCrossEntropy"),a=C(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=C(e,"weights","sigmoidCrossEntropy")),Kt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let l=ht(o),u=ht(1),p=ht(.5);s=mt(tt(s,dt(u,l)),tt(p,l))}let c=mz(s,a);return Me(c,i,n)}var CI,SI=R(()=>{P();q();qi();ye();al();ty();eo();Jt();on();O();Qu();Ue();Ie();No();CI=N({sigmoidCrossEntropy_:fz})});function dz(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return He((n,s,a)=>{let c=Vu(s,[e],!0),l=dt(Tt(s,"float32"),c);a([n,l]);let u=Ae(tt(l,n));return{value:Bt(u,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=Qo(f.shape,[e]);return[tt(z(f,x),dt(Tt(g,"float32"),Er(h))),tt(z(f,x),dt(Er(h),Tt(g,"float32")))]}}})(r,t)}function hz(r,t,e,o=0,n=ne.SUM_BY_NONZERO_WEIGHTS){let s=C(r,"onehotLabels","softmaxCrossEntropy"),a=C(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=C(e,"weights","softmaxCrossEntropy")),Kt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let l=ht(o),u=ht(1),p=ht(s.shape[1]);s=mt(tt(s,dt(u,l)),Et(l,p))}let c=dz(s,a);return Me(c,i,n)}var TI,NI=R(()=>{rn();P();q();ye();ol();Be();or();al();ny();eo();Jt();on();O();Nt();Ue();Ie();Qr();No();TI=N({softmaxCrossEntropy_:hz})});function gz(r,t,e,o){let n=C(r,"indices","sparseFillEmptyRows","int32"),s=C(t,"values","sparseFillEmptyRows"),a=C(e,"denseShape","sparseFillEmptyRows","int32"),i=C(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let c={indices:n,values:s,denseShape:a,defaultValue:i},l=k.runKernel(Ci,c);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var vI,II=R(()=>{M();U();P();O();vI=N({sparseFillEmptyRows_:gz})});function xz(r,t,e){let o=C(r,"inputIndices","sparseReshape","int32"),n=C(t,"inputShape","sparseReshape","int32"),s=C(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(Si,a);return{outputIndices:i[0],outputShape:i[1]}}var kI,EI=R(()=>{M();U();P();O();kI=N({sparseReshape_:xz})});function yz(r,t,e){let o=C(r,"data","sparseSegmentMean"),n=C(t,"indices","sparseSegmentMean","int32"),s=C(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Ti,a)}var $I,RI=R(()=>{M();U();P();O();$I=N({sparseSegmentMean_:yz})});function bz(r,t,e){let o=C(r,"data","sparseSegmentSum"),n=C(t,"indices","sparseSegmentSum","int32"),s=C(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Ni,a)}var AI,DI=R(()=>{M();U();P();O();AI=N({sparseSegmentSum_:bz})});function wz(r,t,e,o,n,s,a,i){let c=C(r,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);let l=C(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let u={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},p={data:c,dataSplits:l},m=k.runKernel(ki,p,u);return{nGrams:m[0],nGramsSplits:m[1]}}var _I,FI=R(()=>{M();U();P();O();_I=N({stringNGrams_:wz})});function Cz(r,t,e=!0){let o=C(r,"input","stringSplit","string"),n=C(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(Ei,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var OI,PI=R(()=>{M();U();P();O();OI=N({stringSplit_:Cz})});function Sz(r,t){let e=C(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel($i,n,o)}var LI,BI=R(()=>{M();U();P();O();LI=N({stringToHashBucketFast_:Sz})});function Tz(r,t,e,o=!0){let n=C(r,"input","staticRegexReplace","string"),s={pattern:t,rewrite:e,replaceGlobal:o};return k.runKernel(ls,{x:n},s)}var MI,VI=R(()=>{M();U();P();O();MI=N({staticRegexReplace_:Tz})});var zI,WI,GI,UI,HI,KI,qI,mp=R(()=>{qi();fS();dS();ye();hS();gS();xS();yS();bS();wS();CS();SS();TS();NS();ex();kS();ES();sx();Tu();AS();DS();_S();lx();FS();OS();mx();Ho();Be();PS();LS();Qc();ys();qr();BS();MS();VS();zS();WS();vu();GS();US();qS();jS();XS();YS();ZS();QS();JS();Tm();tT();eT();or();oT();nT();Ox();Px();sT();Dx();aT();lT();al();vm();uT();Gx();el();Ux();Mg();Hx();km();Kx();Ou();pT();mT();fT();Yx();Zx();Em();dT();hT();Lu();ty();wT();CT();ny();Am();sy();ay();ST();TT();Ko();Eu();ly();NT();vT();my();Fm();IT();Vx();Pm();kT();ET();$T();Jt();RT();AT();on();by();wy();Om();DT();_T();ul();FT();OT();PT();LT();BT();$u();$y();Bg();MT();VT();zT();WT();GT();lN();qy();uN();zm();pN();Wm();Zu();mN();Qu();Zy();Nt();ec();fN();dN();hN();gN();rb();xN();Ue();yN();bN();wN();Cu();CN();SN();TN();_r();NN();vN();IN();kN();EN();ey();ky();Gm();Um();hb();Hm();rp();sl();Jo();gb();Km();np();xb();$N();Ie();Qr();RN();ox();mu();$s();qm();wb();AN();DN();_N();ON();Im();PN();LN();BN();MN();jm();VN();zN();rl();_b();Hu();Yo();GN();Ym();Ru();HN();qN();_m();ZN();JN();ov();up();sv();O();Hm();Gm();Um();hb();yv();wv();Fb();Ob();Sv();Nv();Iv();Ev();Rv();Dv();Fv();Mv();zv();Gv();Hv();qv();Xv();Zv();Jv();eI();oI();sI();cI();uI();No();mI();dI();gI();yI();wI();SI();NI();II();EI();RI();DI();FI();PI();BI();VI();zI={fft:rc,ifft:Es,rfft:oc,irfft:ep},WI={hammingWindow:bv,hannWindow:Jm,frame:tf,stft:Cv},GI={flipLeftRight:vv,grayscaleToRGB:kv,resizeNearestNeighbor:Yv,resizeBilinear:jv,rgbToGrayscale:$v,rotateWithOffset:Av,cropAndResize:Tv,nonMaxSuppression:_v,nonMaxSuppressionAsync:Bv,nonMaxSuppressionWithScore:Vv,nonMaxSuppressionWithScoreAsync:Wv,nonMaxSuppressionPadded:Uv,nonMaxSuppressionPaddedAsync:Kv,threshold:Qv,transform:tI},UI={bandPart:rI,gramSchmidt:nI,qr:iI},HI={absoluteDifference:lI,computeWeightedLoss:Me,cosineDistance:pI,hingeLoss:fI,huberLoss:hI,logLoss:xI,meanSquaredError:bI,sigmoidCrossEntropy:CI,softmaxCrossEntropy:TI},KI={sparseFillEmptyRows:vI,sparseReshape:kI,sparseSegmentMean:$I,sparseSegmentSum:AI},qI={stringNGrams:_I,stringSplit:OI,stringToHashBucketFast:LI,staticRegexReplace:MI}});var Mb={};Ft(Mb,{Serializable:()=>fp,SerializationMap:()=>nf,getRegisteredName:()=>vz,registerClass:()=>Bb});function Bb(r,t,e){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let o=e,n=t+">"+o;return nf.register(r),Nz.set(n,r),Lb.set(r,n),r}function vz(r){return Lb.has(r)?Lb.get(r):r.className}var Nz,Lb,fp,nf,sf=R(()=>{q();Nz=new Map,Lb=new Map,fp=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},nf=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}}});var qe,Rs=R(()=>{fr();rn();mp();sf();qe=class extends fp{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return ae(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return $m(t,e)}dispose(){this.iterations_!=null&&ae(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:ht(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(qe,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null})});var As,af=R(()=>{M();fr();ye();or();Jt();mp();Jo();Yo();Rs();As=class extends qe{static get className(){return"Adadelta"}constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:Ct(()=>ge(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:Ct(()=>ge(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let c=this.accumulatedGrads[n].variable,l=this.accumulatedUpdates[n].variable;Ct(()=>{let u=mt(tt(c,this.rho),tt(ve(i),1-this.rho)),p=tt(Et(Je(mt(l,this.epsilon)),Je(mt(c,this.epsilon))),i),m=mt(tt(l,this.rho),tt(ve(p),1-this.rho));c.assign(u),l.assign(m);let f=mt(tt(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(ae(this.accumulatedGrads.map(t=>t.variable)),ae(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}}});var Ds,cf=R(()=>{M();fr();ye();or();el();Jt();sl();Jo();Rs();Ds=class extends qe{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:Ct(()=>Xr(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;Ct(()=>{let c=mt(i,ve(a));i.assign(c);let l=mt(tt(Et(a,Je(mt(c,k.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&ae(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}}});var _s,lf=R(()=>{M();fr();ye();or();Jt();$u();Ue();sl();Jo();Ie();Yo();Rs();_s=class extends qe{static get className(){return"Adam"}constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],Ct(()=>{this.accBeta1=ht(e).variable(),this.accBeta2=ht(o).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);Ct(()=>{let o=dt(1,this.accBeta1),n=dt(1,this.accBeta2);e.forEach((s,a)=>{let i=k.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:Ct(()=>ge(i).variable(c))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:Ct(()=>ge(i).variable(c))});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[a].variable,p=this.accumulatedSecondMoment[a].variable,m=mt(tt(u,this.beta1),tt(l,1-this.beta1)),f=mt(tt(p,this.beta2),tt(ve(l),1-this.beta2)),d=Et(m,o),g=Et(f,n);u.assign(m),p.assign(f);let h=mt(tt(Et(d,mt(Je(g),this.epsilon)),-this.learningRate),i);i.assign(h)}),this.accBeta1.assign(tt(this.accBeta1,this.beta1)),this.accBeta2.assign(tt(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&ae(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&ae(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),Ct(()=>{this.accBeta1.assign(bo(this.beta1,this.iterations_+1)),this.accBeta2.assign(bo(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}}});var Fs,uf=R(()=>{M();fr();qi();ye();or();my();Jt();Ue();Ie();Yo();Rs();Fs=class extends qe{static get className(){return"Adamax"}constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],Ct(()=>{this.iteration=ht(0).variable(),this.accBeta1=ht(e).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);Ct(()=>{let o=dt(1,this.accBeta1),n=Et(-this.learningRate,mt(tt(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=k.registeredVariables[s],c=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:ge(i).variable(c)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:ge(i).variable(c)});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let u=this.accumulatedFirstMoment[a].variable,p=this.accumulatedWeightedInfNorm[a].variable,m=mt(tt(u,this.beta1),tt(l,1-this.beta1)),f=tt(p,this.beta2),d=Te(l),g=Uu(f,d);u.assign(m),p.assign(g);let h=mt(tt(Et(n,o),Et(m,mt(g,this.epsilon))),i);i.assign(h)}),this.iteration.assign(mt(this.iteration,1)),this.accBeta1.assign(tt(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&ae(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&ae(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}}});var vo,dp=R(()=>{M();fr();ye();Jt();Ue();Rs();vo=class extends qe{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=k.registeredVariables[o];Ct(()=>{let i=mt(tt(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Qe(ht(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}}});var Os,pf=R(()=>{M();fr();ye();Jt();Ue();Yo();dp();Os=class extends vo{static get className(){return"Momentum"}constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=ht(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:Ct(()=>ge(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&Ct(()=>{let c,l=mt(tt(this.m,a),i);this.useNesterov?c=mt(tt(this.c,mt(i,tt(l,this.m))),s):c=mt(tt(this.c,l),s),a.assign(l),s.assign(c)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&ae(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}}});var Ps,mf=R(()=>{M();fr();ye();or();Jt();sl();Jo();Ie();Yo();Rs();Ps=class extends qe{static get className(){return"RMSProp"}constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=k.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:Ct(()=>ge(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:Ct(()=>ge(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:Ct(()=>ge(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let c=this.accumulatedMeanSquares[n].variable,l=this.accumulatedMoments[n].variable;Ct(()=>{let u=mt(tt(c,this.decay),tt(ve(i),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,m=mt(tt(p,this.decay),tt(i,1-this.decay)),f=Et(tt(i,this.learningRate),Je(dt(u,mt(ve(m),this.epsilon)))),d=mt(tt(l,this.momentum),f);c.assign(u),p.assign(m),l.assign(d);let g=dt(s,d);s.assign(g)}else{let p=mt(tt(c,this.decay),tt(ve(i),1-this.decay)),m=mt(tt(l,this.momentum),Et(tt(i,this.learningRate),Je(mt(p,this.epsilon))));c.assign(p),l.assign(m);let f=dt(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&ae(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&ae(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&ae(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}}});function jI(){for(let r of Iz)Bb(r)}var Iz,XI=R(()=>{af();cf();lf();uf();pf();mf();dp();sf();Iz=[As,Ds,_s,Fs,Os,Ps,vo]});function YI(r){return new Promise(t=>setTimeout(t)).then(r)}function Az(r="model"){return new dl(r)}function ZI(r){return new Vb(r)}var kz,Ez,$z,dl,Vb,Rz,QI=R(()=>{jc();$e();Cs();Hi();bs();kz="model",Ez=".json",$z=".weights.bin";dl=class r{constructor(t){if(!F().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=kz),this.modelJsonFileName=t+Ez,this.weightDataFileName=t+$z}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Le.join(t.weightData),o=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=ym(t,n),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),i=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(i.download=this.modelJsonFileName,i.href=a,await YI(()=>i.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let c=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;c.download=this.weightDataFileName,c.href=o,await YI(()=>c.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:fo(t)}}}};dl.URL_SCHEME="downloads://";Vb=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let c=Xc(s,l=>this.loadWeights(l));t(c)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,a])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>kg(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=kg(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},Rz=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(dl.URL_SCHEME)?Az(r.slice(dl.URL_SCHEME.length)):null;Se.registerSaveRouter(Rz)});function zb(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=c=>(c.then(l=>{let u=e+ ++n/r.length*(o-e);return t(u),l}),c);function a(c){E(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function i(c,l){E(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),E(l>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${l}`)}return Promise.all(r.map(s))}var JI=R(()=>{q();});async function Wb(r,t){t==null&&(t={});let e=t.fetchFunc==null?F().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await zb(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(i):await zb(i,t.onProgress,.5,1)}function t1(r,t){var e;let o=t.fetchFunc==null?F().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async a=>{for(var i;n<r.length;){s||(s=(await o(r[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:c,value:l}=await s.read();if(c){n++,s=void 0,(i=t.onProgress)===null||i===void 0||i.call(t,n/r.length);continue}a.enqueue(l);return}a.close()}})}async function e1(r,t="",e,o){return Gb(a=>Wb(a,{requestInit:o}))(r,t,e)}function Gb(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,b=Go[x]*vt(h.shape),S=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:b})};o!=null?o.forEach((T,$)=>{T===h.name&&(S(),a[$]=!0)}):S(),i.push(h.name),g+=b})}),!a.every(f=>f)){let f=o.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let c=n.reduce((f,d,g)=>(d&&f.push(g),f),[]),l=[];c.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;l.push(g)})});let u=await r(l),p={},m=0;return c.forEach(f=>{let d=t[f].paths.length,g=new Le(u.slice(m,m+d));s[f].forEach(x=>{let b=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),S=gm(b,[x.manifestEntry]);for(let T in S)p[T]=S[T]}),m+=d}),p}}var Ub=R(()=>{$e();q();bs();Cs();JI();Tg();});function Fz(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function ff(r){return r.match(hp.URL_SCHEME_REGEX)!=null}function df(r,t){return new hp(r,t)}function o1(r,t){return df(r,t)}var Dz,_z,hp,r1,n1=R(()=>{$e();q();Cs();bs();Hi();Ub();Dz="application/octet-stream",_z="application/json",hp=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=F().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=ym(t,o);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:_z}),"model.json"),t.weightData!=null){let a=Le.join(t.weightData);e.body.append("model.weights.bin",new Blob([a],{type:Dz}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:fo(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Xc(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),o=hu(t.weightsManifest),n=()=>t1(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=Fz(e),s=this.weightPathPrefix||o,a=[],i=[];for(let c of t)for(let l of c.paths)this.weightUrlConverter!=null?i.push(this.weightUrlConverter(l)):a.push(s+l+n);return this.weightUrlConverter&&a.push(...await Promise.all(i)),a}async loadWeights(t){let e=await this.getWeightUrls(t),o=hu(t),n=await Wb(e,this.loadOptions);return[o,n]}};hp.URL_SCHEME_REGEX=/^https?:\/\//;r1=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>ff(o)):e=ff(r),e)return df(r,t)}return null};Se.registerSaveRouter(r1);Se.registerLoadRouter(r1)});function s1(r,t,e,o){let n=arguments;return new Hb(Kb(...n))}function Kb(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new gp(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new gp({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new gp({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function a1(r){return new hf(r)}function i1(r){return new hf(r)}var gp,hf,Hb,c1=R(()=>{gp=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},hf=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Hb=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}}});var Ls={};Ft(Ls,{CompositeArrayBuffer:()=>Le,browserFiles:()=>ZI,browserHTTPRequest:()=>o1,concatenateArrayBuffers:()=>KC,copyModel:()=>aS,decodeWeights:()=>gm,decodeWeightsStream:()=>xm,encodeWeights:()=>WC,fromMemory:()=>s1,fromMemorySync:()=>Kb,getLoadHandlers:()=>YC,getModelArtifactsForJSON:()=>Xc,getModelArtifactsForJSONSync:()=>Eg,getModelArtifactsInfoForJSON:()=>fo,getSaveHandlers:()=>XC,getWeightSpecs:()=>hu,http:()=>df,isHTTPScheme:()=>ff,listModels:()=>nS,loadWeights:()=>e1,moveModel:()=>iS,registerLoadRouter:()=>jC,registerSaveRouter:()=>qC,removeModel:()=>sS,weightsLoaderFactory:()=>Gb,withSaveHandler:()=>a1,withSaveHandlerSync:()=>i1});var l1=R(()=>{Dg();_g();QI();n1();Cs();c1();Hi();Ub();bs();Fg();});function Oz(r,t,e){let o=C(r,"labels","confusionMatrix"),n=C(t,"predictions","confusionMatrix");E(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),E(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),E(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),E(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),E(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=ll(Tt(o,"int32"),e),a=ll(Tt(n,"int32"),e),i=nc(s),c=_t(i,a);return Tt(c,"int32")}var u1,p1=R(()=>{P();q();Be();Ko();wy();O();Ym();u1=N({confusionMatrix_:Oz})});var qb={};Ft(qb,{confusionMatrix:()=>u1});var m1=R(()=>{p1();});var jb={};Ft(jb,{draw:()=>Gz,fromPixels:()=>Uz,fromPixelsAsync:()=>Vz,toPixels:()=>Wz});function d1(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Mi(Mc,k.backendName)!=null){let d={pixels:r},g={numChannels:t};return k.runKernel(Mc,d,g)}let[l,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(a)p=r.getContext("2d").getImageData(0,0,l,u).data;else if(o||e)p=r.data;else if(s||n||i){if(uc==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")uc=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else uc=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});uc.canvas.width=l,uc.canvas.height=u,uc.drawImage(r,0,0,l,u),p=uc.getImageData(0,0,l,u).data}let m;if(t===4)m=new Int32Array(p);else{let d=l*u;m=new Int32Array(d*t);for(let g=0;g<d;g++)for(let h=0;h<t;++h)m[g*t+h]=p[g*4+h]}return ap(m,[u,l,t],"int32")}function Pz(r){return r!=null&&r.data instanceof Uint8Array}function Lz(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function Bz(r){return r!=null&&r.width!==0&&r.height!==0}function Mz(r){return Lz()&&!(r instanceof ImageBitmap)&&Bz(r)&&!Pz(r)}async function Vz(r,t=3){let e=null;if(F().getBool("WRAP_TO_IMAGEBITMAP")&&Mz(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return d1(e,t)}function h1(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function zz(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function Wz(r,t){let e=C(r,"img","toPixels");if(!(r instanceof Wt)){let l=e;e=Tt(l,"int32"),l.dispose()}h1(e);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],a=await e.data(),i=e.dtype==="float32"?255:1,c=new Uint8ClampedArray(n*o*4);for(let l=0;l<o*n;++l){let u=[0,0,0,255];for(let m=0;m<s;m++){let f=a[l*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(u[0]=f*i,u[1]=f*i,u[2]=f*i):u[m]=f*i}let p=l*4;c[p+0]=Math.round(u[0]),c[p+1]=Math.round(u[1]),c[p+2]=Math.round(u[2]),c[p+3]=Math.round(u[3])}if(t!=null){f1||Mi(Dc,k.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),f1=!0),t.width=n,t.height=o;let l=t.getContext("2d"),u=new ImageData(c,n,o);l.putImageData(u,0,0)}return e!==r&&e.dispose(),c}function Gz(r,t,e){let o=C(r,"img","draw");if(!(r instanceof Wt)){let a=o;o=Tt(a,"int32"),a.dispose()}h1(o),zz(e?.imageOptions);let n={image:o},s={canvas:t,options:e};k.runKernel(Dc,n,s)}var uc,f1,Uz,g1=R(()=>{M();$e();U();om();Ir();P();Be();O();wb();f1=!1;Uz=N({fromPixels_:d1})});var Xb={};Ft(Xb,{prepareAndValidate:()=>x1});function x1(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(vt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let p=0;p<n.length-1;++p)a*=n[p];let i=r.shape,c=n.slice();c.pop();let l=1;for(let p=s;p<e;++p)l*=i[p],c.push(i[p]);let u=[...uo(r.shape).map(p=>p/l),1].slice(0,s);return[c,a,l,u]}var Yb=R(()=>{q()});var be={};Ft(be,{assertParamsValid:()=>Kz,computeFlatOffset:()=>Zz,computeOutShape:()=>jz,getNormalizedAxes:()=>Xz,isSliceContinous:()=>Yz,maskToAxes:()=>qz,parseSliceParams:()=>Qz,sliceInfo:()=>Jz,startForAxis:()=>v1,startIndicesWithElidedDims:()=>S1,stopForAxis:()=>I1,stopIndicesWithElidedDims:()=>T1,stridesForAxis:()=>N1,stridesWithElidedDims:()=>b1});function Kz(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function qz(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function jz(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function b1(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function w1(r,t,e){return e<=r?e:e-(t-1)}function C1(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function Xz(r,t,e,o,n,s,a,i,c){let l=r.length,u=new Array(l),p=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],d=e+1;u=S1(a,f,d,o,r),p=T1(i,f,d,n,r),m=b1(s,f,d,r)}else for(let f=0;f<l;f++)u[f]=v1(a,o,s,r,f,c),p[f]=I1(i,n,s,r,f,c),m[f]=N1(s,f,c);return{begin:u,end:p,strides:m}}function S1(r,t,e,o,n){let s=[...n],a=C1(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let c=w1(t,e,i),l=o[c];r&1<<c&&(l=0),s[i]=l}return s}function T1(r,t,e,o,n){let s=[...n],a=C1(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let c=w1(t,e,i),l=o[c];r&1<<c&&(l=Number.MAX_SAFE_INTEGER),s[i]=l}for(let i=0;i<s.length;i++){let c=n[i];s[i]<0&&(s[i]+=c),s[i]=vc(0,s[i],n[i])}return s}function N1(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function v1(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),a=vc(0,a,c-1),a}function I1(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),i>0?a=vc(0,a,c):a=vc(-1,a,c-1),a}function Yz(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function Zz(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function Qz(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function Jz(r,t,e,o,n,s,a,i,c){let l;if(o==null?(l=new Array(t.length),l.fill(1)):l=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};for(let S=0;S<p.dims;S++)u&&(1<<S&i)!==0&&p.numAddAxisAfterEllipsis++,1<<S&a&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};tW(p,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let S=0;S<r.length;++S){if(m.strides[S]===0)throw Error(`strides[${S}] must be non-zero`);let T=!!(m.shrinkAxisMask&1<<S),$=r[S];if($===-1){h.push(T?1:-1);continue}let A=[m.beginMask&1<<S,m.endMask&1<<S],D=[m.strides[S]>0?0:-1,m.strides[S]>0?$:$-1];if(T&&m.strides[S]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[S]===1;let _=!!(m.beginMask&1<<S&&m.endMask&1<<S);if(m.beginValid&&m.endValid){if(T){let W=m.begin[S]<0?$+m.begin[S]:m.begin[S];if(m.begin[S]=W,m.end[S]=m.begin[S]+1,W<0||W>=$)throw Error(`slice index ${m.begin[S]} of dimension ${S} out of bounds.`)}else m.begin[S]=y1(m.begin[S],0,m.strides[S],$,A,D),m.end[S]=y1(m.end[S],1,m.strides[S],$,A,D);let V=m.strides[S]===1&&m.begin[S]===0&&m.end[S]===$;f=f&&V,d=d&&(S===0&&m.strides[S]===1||V)}else f=f&&m.strides[S]===1&&_,d=d&&(S===0&&m.strides[S]===1||_);let L,B=!1;if(m.beginValid&&m.endValid?(L=m.end[S]-m.begin[S],B=!0):T?(L=1,B=!0):_&&$>=0&&(m.strides[S]<0?L=-$:L=$,B=!0),B){let V;L===0||L<0!=m.strides[S]<0?V=0:V=Math.trunc(L/m.strides[S])+(L%m.strides[S]!==0?1:0),h.push(V)}else h.push(-1)}for(let S=0;S<m.finalShapeGatherIndices.length;++S){let T=m.finalShapeGatherIndices[S];T>=0?x.push(h[T]):T===Zb&&x.push(1)}return{finalShapeSparse:x.filter((S,T)=>m.finalShapeGatherIndices[T]!==Zb),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function tW(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Zb),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(Hz),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function y1(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var Zb,Hz,Qb=R(()=>{q();Zb=-2,Hz=-1});var k1,E1=R(()=>{k1="4.22.0"});var hl,Jb=R(()=>{af();cf();lf();uf();pf();mf();dp();hl=class{static sgd(t){return new vo(t)}static momentum(t,e,o=!1){return new Os(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new Ps(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new _s(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new As(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new Fs(t,e,o,n,s)}static adagrad(t,e=.1){return new Ds(t,e)}}});var eW,$1=R(()=>{Jb();eW=hl});function gf(){return new Promise(r=>rW(()=>r()))}var rW,R1=R(()=>{rW=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r()});function oW(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function nW(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var A1=R(()=>{q();});var D1=R(()=>{});function sW(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function aW(r){let t={FIRST_DIM_SIZE:Io.FIRST_DIM_SIZE,VALUE_ROWIDS:Io.VALUE_ROWIDS,ROW_LENGTHS:Io.ROW_LENGTHS,ROW_SPLITS:Io.ROW_SPLITS,ROW_LIMITS:Io.ROW_LIMITS,ROW_STARTS:Io.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function iW(r){return r.length===0?0:r[0]===Io.FIRST_DIM_SIZE?r.length-1:r.length}function cW(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var Io,_1=R(()=>{(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Io||(Io={}))});function lW(r){return r<=xf?r:kc(r,Math.floor(Math.sqrt(r)))}var xf,t0=R(()=>{q();xf=30});function uW(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}var F1=R(()=>{});function pW(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function mW(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function fW(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function dW(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function hW(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var O1=R(()=>{});var gW,xW,P1=R(()=>{gW=1.7580993408473768,xW=1.0507009873554805});var yW,bW,wW,CW,SW,TW,L1=R(()=>{yW=.3275911,bW=.254829592,wW=-.284496736,CW=1.421413741,SW=-1.453152027,TW=1.061405429});function NW(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function vW(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function IW(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function kW(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function EW(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function $W(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function RW(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function AW(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var B1=R(()=>{});function _W(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(DW,"").length)/e0.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${e0}").`);let[o,n]=r.split(e0);E(o.indexOf(V1)===-1,()=>`The ellipsis notation ("${V1}") is not supported yet.`);let s=o.split(M1),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==M1&&i.push(f)}let c=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);c[m]=[];for(let f=0;f<s[m].length;++f)c[m].push(i.indexOf(s[m][f]))}let l=i.length,u=n.length,p=[];for(let m=u;m<l;++m)p.push(m);return{allDims:i,summedDims:p,idDims:c}}function FW(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function OW(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function PW(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],c=BW(t,i);for(let l of c)s.indexOf(l)===-1&&(o[a].push(l),s.push(l))}return{path:e,steps:o}}function LW(r){return r.every((t,e)=>t===e)}function BW(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}var e0,DW,M1,V1,z1=R(()=>{Ce();e0="->",DW=/->/g,M1=",",V1="..."});function MW(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,c)=>c>0?i+c:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}var W1=R(()=>{q()});function VW(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function zW(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function WW(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}var G1=R(()=>{});function GW(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function UW(r,t){return`size ${r} must be non-negative, not ${t}`}function HW(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function KW(r,t){let e=vt(r),o=vt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function qW(r,t){let e=vt(r),o=vt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}var U1=R(()=>{q();});function jW(){return"segment ids must be >= 0"}function XW(){return"segment ids are not increasing"}function YW(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function ZW(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var H1=R(()=>{});var r0={};Ft(r0,{collectGatherOpShapeInfo:()=>tG,computeOutShape:()=>JW,segOpComputeOptimalWindowSize:()=>QW});function QW(r,t){let e=!1,o;for(r<=xf?(o=r,e=!0):o=kc(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=kc(r,o+1);return o}function JW(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function tG(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let a=r.shape[e],i=[],c=1,l=1,u=1;for(let p=0;p<o;++p)i.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<e;p++)i.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<n;p++)i.push(t.shape[p]);for(let p=e+1;p<s;p++)i.push(r.shape[p]),u*=r.shape[p];return{batchSize:c,sliceSize:u,outerSize:l,dimSize:a,outputShape:i}}var K1=R(()=>{q();t0();});var I={};Ft(I,{ERF_A1:()=>bW,ERF_A2:()=>wW,ERF_A3:()=>CW,ERF_A4:()=>SW,ERF_A5:()=>TW,ERF_P:()=>yW,PARALLELIZE_THRESHOLD:()=>xf,RowPartitionType:()=>Io,SELU_SCALE:()=>xW,SELU_SCALEALPHA:()=>gW,applyActivation:()=>ic,assertAndGetBroadcastShape:()=>Lt,assertAxesAreInnerMostDims:()=>HB,assertParamsConsistent:()=>oW,assignToTypedArray:()=>$W,axesAreInnerMostDims:()=>Mx,calculateShapes:()=>FN,checkEinsumDimSizes:()=>OW,checkPadOnDimRoundingMode:()=>de,combineLocations:()=>iT,combineRaggedTensorToTensorShapes:()=>sW,complexWithEvenIndex:()=>IW,complexWithOddIndex:()=>kW,computeConv2DInfo:()=>Xi,computeConv3DInfo:()=>vS,computeDefaultPad:()=>tx,computeDilation2DInfo:()=>GL,computeOptimalWindowSize:()=>lW,computeOutAndReduceShapes:()=>UB,computeOutShape:()=>nW,computePool2DInfo:()=>Jg,computePool3DInfo:()=>UL,convertConv2DDataFormat:()=>IS,decodeEinsumEquation:()=>_W,eitherStridesOrDilationsAreOne:()=>Ge,expandShapeToKeepDim:()=>Qo,exponent:()=>AW,exponents:()=>RW,fromStringArrayToUint8:()=>rG,fromUint8ToStringArray:()=>eG,getAxesPermutation:()=>KB,getBroadcastDims:()=>rT,getComplexWithIndex:()=>EW,getEinsumComputePath:()=>PW,getEinsumPermutation:()=>FW,getFusedBiasGradient:()=>ac,getFusedDyActivation:()=>sc,getImageCenter:()=>uW,getInnerMostAxes:()=>jB,getPermuted:()=>mW,getRaggedRank:()=>iW,getReductionAxes:()=>Nm,getReshaped:()=>pW,getReshapedPermuted:()=>fW,getRowPartitionTypesHelper:()=>aW,getSliceBeginCoords:()=>dW,getSliceSize:()=>hW,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>VW,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>zW,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>WW,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>HW,getSparseReshapeInputOutputMismatchErrorMessage:()=>qW,getSparseReshapeInputOutputMultipleErrorMessage:()=>KW,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>GW,getSparseReshapeNegativeOutputDimErrorMessage:()=>UW,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>ZW,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>jW,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>XW,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>YW,getUndoAxesPermutation:()=>qB,isIdentityPermutation:()=>LW,log:()=>TP,mergeRealAndImagArrays:()=>NW,prepareAndValidate:()=>x1,prepareSplitSize:()=>MW,segment_util:()=>r0,shouldFuse:()=>cc,slice_util:()=>be,splitRealAndImagArrays:()=>vW,stridesOrDilationsArePositive:()=>xo,tupleValuesAreOne:()=>ji,upcastType:()=>pe,validateDefaultValueShape:()=>cW,validateInput:()=>pl,validateUpdateShape:()=>Nb,warn:()=>po});function eG(r){try{return r.map(t=>Hc(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function rG(r){return r.map(t=>gs(t))}var q1=R(()=>{q();ol();Ne();A1();nr();fl();D1();_1();t0();Qb();qc();F1();O1();Yb();cp();P1();fl();L1();em();B1();z1();W1();G1();U1();H1();K1();});var De={};Ft(De,{nonMaxSuppressionV3Impl:()=>ef,nonMaxSuppressionV4Impl:()=>rf,nonMaxSuppressionV5Impl:()=>of,whereImpl:()=>Xm});var j1=R(()=>{pp();Db();});var X1=R(()=>{l1();m1();Ne();g1();Yb();cp();Qb();sf();Qt();cN();q();E1();af();cf();lf();uf();pf();Rs();Jb();mf();dp();Ir();qc();mp();eo();$1();fr();om();rn();$e();R1();q1();Sg();j1();jh();U();});var xp={};Ft(xp,{Abs:()=>Ys,Acos:()=>wn,Acosh:()=>Cn,AdadeltaOptimizer:()=>As,AdagradOptimizer:()=>Ds,AdamOptimizer:()=>_s,AdamaxOptimizer:()=>Fs,Add:()=>Oo,AddN:()=>Zs,All:()=>Rc,Any:()=>Ac,ArgMax:()=>Qs,ArgMin:()=>Js,Asin:()=>Sn,Asinh:()=>Tn,Atan:()=>Nn,Atan2:()=>In,Atanh:()=>vn,AvgPool:()=>ta,AvgPool3D:()=>ea,AvgPool3DGrad:()=>Xl,AvgPoolGrad:()=>jl,BatchMatMul:()=>ra,BatchToSpaceND:()=>oa,Bincount:()=>na,BitwiseAnd:()=>kn,BroadcastArgs:()=>sa,BroadcastTo:()=>gP,Cast:()=>Po,Ceil:()=>En,ClipByValue:()=>$n,Complex:()=>aa,ComplexAbs:()=>ia,Concat:()=>ca,Conv2D:()=>la,Conv2DBackpropFilter:()=>ua,Conv2DBackpropInput:()=>pa,Conv3D:()=>ma,Conv3DBackpropFilterV2:()=>Yl,Conv3DBackpropInputV2:()=>fa,Cos:()=>da,Cosh:()=>Rn,CropAndResize:()=>xa,Cumprod:()=>ha,Cumsum:()=>ga,DataStorage:()=>xn,DenseBincount:()=>ya,DepthToSpace:()=>ba,DepthwiseConv2dNative:()=>wa,DepthwiseConv2dNativeBackpropFilter:()=>Ca,DepthwiseConv2dNativeBackpropInput:()=>Sa,Diag:()=>Ta,Dilation2D:()=>Na,Dilation2DBackpropFilter:()=>tm,Dilation2DBackpropInput:()=>Jp,Draw:()=>Dc,ENV:()=>Zp,Einsum:()=>va,Elu:()=>Ia,EluGrad:()=>Zl,Environment:()=>$c,Equal:()=>Dn,Erf:()=>ka,Exp:()=>Ea,ExpandDims:()=>$a,Expm1:()=>_n,FFT:()=>_c,Fill:()=>Ra,FlipLeftRight:()=>Aa,Floor:()=>Fn,FloorDiv:()=>On,FromPixels:()=>Mc,FusedBatchNorm:()=>Da,FusedConv2D:()=>fs,FusedDepthwiseConv2D:()=>ds,GatherNd:()=>Fa,GatherV2:()=>_a,Greater:()=>Pn,GreaterEqual:()=>Ln,IFFT:()=>Oa,Identity:()=>Lo,Imag:()=>Pa,IsFinite:()=>Bn,IsInf:()=>Mn,IsNan:()=>Vn,KernelBackend:()=>co,LRN:()=>Fc,LRNGrad:()=>Ql,LeakyRelu:()=>La,Less:()=>zn,LessEqual:()=>Wn,LinSpace:()=>Ba,Log:()=>Ma,Log1p:()=>Gn,LogSoftmax:()=>yP,LogicalAnd:()=>Un,LogicalNot:()=>Hn,LogicalOr:()=>Kn,LogicalXor:()=>xP,LowerBound:()=>bP,MatrixBandPart:()=>wP,Max:()=>Oc,MaxPool:()=>Va,MaxPool3D:()=>za,MaxPool3DGrad:()=>tu,MaxPoolGrad:()=>Jl,MaxPoolWithArgmax:()=>Wa,Maximum:()=>qn,Mean:()=>Ga,Min:()=>Pc,Minimum:()=>jn,MirrorPad:()=>Ua,Mod:()=>Ha,MomentumOptimizer:()=>Os,Multinomial:()=>Ka,Multiply:()=>Xn,Neg:()=>Lc,NonMaxSuppressionV3:()=>qa,NonMaxSuppressionV4:()=>ja,NonMaxSuppressionV5:()=>Xa,NotEqual:()=>Yn,OP_SCOPE_SUFFIX:()=>fm,OneHot:()=>Za,OnesLike:()=>Ya,Optimizer:()=>qe,OptimizerConstructors:()=>hl,Pack:()=>Qa,PadV2:()=>Ja,Pool:()=>CP,Pow:()=>ti,Prelu:()=>ei,Prod:()=>ri,RMSPropOptimizer:()=>Ps,RaggedGather:()=>oi,RaggedRange:()=>ni,RaggedTensorToTensor:()=>si,Range:()=>ai,Rank:()=>lm,Real:()=>ii,RealDiv:()=>An,Reciprocal:()=>Zn,Reduction:()=>ne,Relu:()=>Qn,Relu6:()=>Jn,Reshape:()=>ci,ResizeBilinear:()=>ui,ResizeBilinearGrad:()=>ru,ResizeNearestNeighbor:()=>li,ResizeNearestNeighborGrad:()=>eu,Reverse:()=>pi,RotateWithOffset:()=>Bi,Round:()=>ts,Rsqrt:()=>es,SGDOptimizer:()=>vo,ScatterNd:()=>mi,SearchSorted:()=>di,Select:()=>hi,Selu:()=>rs,Sigmoid:()=>ss,Sign:()=>ns,Sin:()=>xi,Sinh:()=>os,Slice:()=>gi,Softmax:()=>wi,Softplus:()=>as,SpaceToBatchND:()=>yi,SparseFillEmptyRows:()=>Ci,SparseReshape:()=>Si,SparseSegmentMean:()=>Ti,SparseSegmentSum:()=>Ni,SparseToDense:()=>vi,SplitV:()=>bi,Sqrt:()=>is,Square:()=>ou,SquaredDifference:()=>cs,StaticRegexReplace:()=>ls,Step:()=>ps,StridedSlice:()=>Ii,StringNGrams:()=>ki,StringSplit:()=>Ei,StringToHashBucketFast:()=>$i,Sub:()=>Ri,Sum:()=>Bc,Tan:()=>Ai,Tanh:()=>us,Tensor:()=>Wt,TensorBuffer:()=>Ot,TensorScatterUpdate:()=>fi,Tile:()=>Bo,TopK:()=>Di,Transform:()=>_i,Transpose:()=>Mo,Unique:()=>Fi,Unpack:()=>Oi,UnsortedSegmentSum:()=>Pi,UpperBound:()=>SP,Variable:()=>mo,ZerosLike:()=>Li,_FusedMatMul:()=>ms,abs:()=>Te,acos:()=>Vg,acosh:()=>zg,add:()=>mt,addN:()=>Wg,all:()=>Gg,any:()=>Ug,argMax:()=>Hg,argMin:()=>Kg,asin:()=>qg,asinh:()=>jg,atan:()=>Xg,atan2:()=>Yg,atanh:()=>Zg,avgPool:()=>wu,avgPool3d:()=>rx,backend:()=>vg,backend_util:()=>I,basicLSTMCell:()=>nx,batchNorm:()=>qo,batchNorm2d:()=>ax,batchNorm3d:()=>ix,batchNorm4d:()=>cx,batchToSpaceND:()=>Su,bincount:()=>Nu,bitwiseAnd:()=>ux,booleanMaskAsync:()=>WN,broadcastArgs:()=>px,broadcastTo:()=>jo,broadcast_util:()=>Yr,browser:()=>jb,buffer:()=>lt,cast:()=>Tt,ceil:()=>fx,clipByValue:()=>dx,clone:()=>rr,complex:()=>Ye,concat:()=>Ht,concat1d:()=>hx,concat2d:()=>gx,concat3d:()=>xx,concat4d:()=>yx,conv1d:()=>bx,conv2d:()=>Xo,conv2dTranspose:()=>Cx,conv3d:()=>Sx,conv3dTranspose:()=>Tx,copyRegisteredKernels:()=>kP,cos:()=>Nx,cosh:()=>vx,cosineWindow:()=>ml,cumprod:()=>Ix,cumsum:()=>kx,customGrad:()=>He,denseBincount:()=>Ex,deprecationWarn:()=>MC,depthToSpace:()=>$x,depthwiseConv2d:()=>Yi,device_util:()=>Vo,diag:()=>Rx,dilation2d:()=>Ax,disableDeprecationWarnings:()=>QP,dispose:()=>ae,disposeVariables:()=>JP,div:()=>Et,divNoNan:()=>_x,dot:()=>Fx,dropout:()=>rv,einsum:()=>Zo,elu:()=>ku,enableDebugMode:()=>ZP,enableProdMode:()=>YP,enclosingPowerOfTwo:()=>Zm,engine:()=>kr,ensureShape:()=>Lx,env:()=>F,equal:()=>Iu,erf:()=>Bx,euclideanNorm:()=>zx,exp:()=>Er,expandDims:()=>hr,expm1:()=>Wx,eye:()=>Au,fft:()=>rc,fill:()=>Xr,findBackend:()=>oL,findBackendFactory:()=>nL,floor:()=>Du,floorDiv:()=>xu,fused:()=>Qm,gather:()=>_u,gatherND:()=>QN,gather_util:()=>Xb,getBackend:()=>fu,getGradient:()=>rm,getKernel:()=>Mi,getKernelsForBackend:()=>su,grad:()=>gT,grads:()=>xT,greater:()=>Ns,greaterEqual:()=>Fu,ifft:()=>Es,imag:()=>en,image:()=>GI,inTopKAsync:()=>nv,io:()=>Ls,irfft:()=>ep,isFinite:()=>qx,isInf:()=>jx,isNaN:()=>Xx,keep:()=>Qe,kernel_impls:()=>De,leakyRelu:()=>Pu,less:()=>il,lessEqual:()=>Zi,linalg:()=>UI,linspace:()=>Qx,localResponseNormalization:()=>Jx,log:()=>wo,log1p:()=>Bu,logSigmoid:()=>ry,logSoftmax:()=>oy,logSumExp:()=>Vu,logicalAnd:()=>vs,logicalNot:()=>zu,logicalOr:()=>Wu,logicalXor:()=>iy,losses:()=>HI,lowerBound:()=>cy,matMul:()=>_t,math:()=>qb,max:()=>Zr,maxPool:()=>Gu,maxPool3d:()=>uy,maxPoolWithArgmax:()=>py,maximum:()=>Uu,mean:()=>Is,memory:()=>tL,meshgrid:()=>fy,min:()=>nl,minimum:()=>ks,mirrorPad:()=>dy,mod:()=>hy,moments:()=>gy,movingAverage:()=>UN,mul:()=>tt,multiRNNCell:()=>xy,multinomial:()=>yy,neg:()=>Ae,nextFrame:()=>gf,norm:()=>Ts,notEqual:()=>Ku,oneHot:()=>ll,ones:()=>Jr,onesLike:()=>Cy,op:()=>N,outerProduct:()=>Sy,pad:()=>to,pad1d:()=>Ty,pad2d:()=>Ny,pad3d:()=>vy,pad4d:()=>Iy,pool:()=>Ey,pow:()=>bo,prelu:()=>ju,print:()=>gu,prod:()=>Ry,profile:()=>eL,raggedGather:()=>Ay,raggedRange:()=>Dy,raggedTensorToTensor:()=>_y,rand:()=>Fy,randomGamma:()=>Ky,randomNormal:()=>Yu,randomStandardNormal:()=>jy,randomUniform:()=>tc,randomUniformInt:()=>Xy,range:()=>nn,ready:()=>hm,real:()=>Co,reciprocal:()=>Yy,registerBackend:()=>du,registerGradient:()=>NP,registerKernel:()=>zc,relu:()=>sn,relu6:()=>Ju,removeBackend:()=>Ng,reshape:()=>z,reverse:()=>gr,reverse1d:()=>Qy,reverse2d:()=>Jy,reverse3d:()=>tb,reverse4d:()=>eb,rfft:()=>oc,round:()=>tp,rsqrt:()=>ob,scalar:()=>ht,scatterND:()=>KN,scatter_util:()=>ip,searchSorted:()=>cl,selu:()=>nb,separableConv2d:()=>sb,serialization:()=>Mb,setBackend:()=>dm,setPlatform:()=>sL,setdiff1dAsync:()=>ab,sigmoid:()=>jr,sign:()=>ib,signal:()=>WI,sin:()=>cb,sinh:()=>lb,slice:()=>At,slice1d:()=>ub,slice2d:()=>pb,slice3d:()=>mb,slice4d:()=>fb,slice_util:()=>be,softmax:()=>db,softplus:()=>Mu,spaceToBatchND:()=>qu,sparse:()=>KI,sparseToDense:()=>YN,spectral:()=>zI,split:()=>So,sqrt:()=>Je,square:()=>ve,squaredDifference:()=>op,squeeze:()=>To,stack:()=>Ke,step:()=>sp,stridedSlice:()=>yb,string:()=>qI,sub:()=>dt,sum:()=>Bt,sumOutType:()=>xs,tan:()=>bb,tanh:()=>tl,tensor:()=>We,tensor1d:()=>ke,tensor2d:()=>an,tensor3d:()=>ap,tensor4d:()=>Cb,tensor5d:()=>Sb,tensor6d:()=>Tb,tensorScatterUpdate:()=>vb,tensor_util:()=>xg,test_util:()=>Hy,tidy:()=>Ct,tile:()=>tn,time:()=>rL,topk:()=>Ib,train:()=>eW,transpose:()=>nc,truncatedNormal:()=>kb,unique:()=>Eb,unregisterGradient:()=>IP,unregisterKernel:()=>vP,unsortedSegmentSum:()=>$b,unstack:()=>xr,upcastType:()=>pe,upperBound:()=>Rb,util:()=>y,valueAndGrad:()=>yT,valueAndGrads:()=>bT,variable:()=>Ab,variableGrads:()=>$m,version_core:()=>k1,where:()=>dr,whereAsync:()=>lp,zeros:()=>$r,zerosLike:()=>ge});var v=R(()=>{mS();XI();X1();jI()});var OO=Nr(Vt=>{"use strict";var B5=Vt&&Vt.__awaiter||function(r,t,e,o){function n(s){return s instanceof e?s:new e(function(a){a(s)})}return new(e||(e=Promise))(function(s,a){function i(u){try{l(o.next(u))}catch(p){a(p)}}function c(u){try{l(o.throw(u))}catch(p){a(p)}}function l(u){u.done?s(u.value):n(u.value).then(i,c)}l((o=o.apply(r,t||[])).next())})},M5=Vt&&Vt.__generator||function(r,t){var e={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},o,n,s,a;return a={next:i(0),throw:i(1),return:i(2)},typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function i(l){return function(u){return c([l,u])}}function c(l){if(o)throw new TypeError("Generator is already executing.");for(;a&&(a=0,l[0]&&(e=0)),e;)try{if(o=1,n&&(s=l[0]&2?n.return:l[0]?n.throw||((s=n.return)&&s.call(n),0):n.next)&&!(s=s.call(n,l[1])).done)return s;switch(n=0,s&&(l=[l[0]&2,s.value]),l[0]){case 0:case 1:s=l;break;case 4:return e.label++,{value:l[1],done:!1};case 5:e.label++,n=l[1],l=[0];continue;case 7:l=e.ops.pop(),e.trys.pop();continue;default:if(s=e.trys,!(s=s.length>0&&s[s.length-1])&&(l[0]===6||l[0]===2)){e=0;continue}if(l[0]===3&&(!s||l[1]>s[0]&&l[1]<s[3])){e.label=l[1];break}if(l[0]===6&&e.label<s[1]){e.label=s[1],s=l;break}if(s&&e.label<s[2]){e.label=s[2],e.ops.push(l);break}s[2]&&e.ops.pop(),e.trys.pop();continue}l=t.call(r,e)}catch(u){l=[6,u],n=0}finally{o=s=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}},Gl;Object.defineProperty(Vt,"__esModule",{value:!0});Vt.scaleAndFlipPoses=Vt.flipPosesHorizontal=Vt.flipPoseHorizontal=Vt.scalePoses=Vt.scalePose=Vt.toTensorBuffers3D=Vt.padAndResizeTo=Vt.resize2d=Vt.removePaddingAndResizeBack=Vt.scaleAndCropToInputTensorShape=Vt.resizeAndPadTo=Vt.toInputTensor=Vt.toInputResolutionHeightAndWidth=Vt.toValidInputResolution=Vt.getInputSize=void 0;var me=(v(),jO(xp));function V5(r){if("offsetHeight"in r&&r.offsetHeight!==0&&"offsetWidth"in r&&r.offsetWidth!==0)return[r.offsetHeight,r.offsetWidth];if(r.height!=null&&r.width!=null)return[r.height,r.width];throw new Error("HTMLImageElement must have height and width attributes set.")}function z5(r){return r.hasAttribute("height")&&r.hasAttribute("width")?[r.height,r.width]:[r.videoHeight,r.videoWidth]}function EO(r){if(typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas||typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)return V5(r);if(typeof ImageData<"u"&&r instanceof ImageData)return[r.height,r.width];if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)return z5(r);if(r instanceof me.Tensor)return[r.shape[0],r.shape[1]];throw new Error("error: Unknown input type: ".concat(r,"."))}Vt.getInputSize=EO;function W5(r,t){return(r-1)%t===0}function Jw(r,t){return W5(r,t)?r:Math.floor(r/t)*t+1}Vt.toValidInputResolution=Jw;var Hp={low:"low",medium:"medium",high:"high",full:"full"},G5=(Gl={},Gl[Hp.low]=.25,Gl[Hp.medium]=.5,Gl[Hp.high]=.75,Gl[Hp.full]=1,Gl),IO=.1,kO=2;function U5(r){if(typeof r=="string"){var t=G5[r];return me.util.assert(typeof t=="number",function(){return"string value of inputResolution must be one of ".concat(Object.values(Hp).join(",")," but was ").concat(r,".")}),t}else return me.util.assert(typeof r=="number"&&r<=kO&&r>=IO,function(){return"inputResolution must be a string or number between ".concat(IO," and ").concat(kO,", but ")+"was ".concat(r)}),r}function H5(r,t,e){var o=e[0],n=e[1],s=U5(r);return[Jw(o*s,t),Jw(n*s,t)]}Vt.toInputResolutionHeightAndWidth=H5;function $O(r){return r instanceof me.Tensor?r:me.browser.fromPixels(r)}Vt.toInputTensor=$O;function K5(r,t,e){var o=t[0],n=t[1];e===void 0&&(e=!1);var s=r.shape,a=s[0],i=s[1],c=n/o,l=i/a,u,p,m,f,d,g;if(l>c){u=n,p=Math.ceil(u/l);var h=o-p;m=0,f=0,d=Math.floor(h/2),g=o-(p+d)}else{p=o,u=Math.ceil(o*l);var x=n-u;m=Math.floor(x/2),f=n-(u+m),d=0,g=0}var b=me.tidy(function(){var S;e?S=me.image.resizeBilinear(me.reverse(r,1),[p,u]):S=me.image.resizeBilinear(r,[p,u]);var T=me.pad3d(S,[[d,g],[m,f],[0,0]]);return T});return{resizedAndPadded:b,paddedBy:[[d,g],[m,f]]}}Vt.resizeAndPadTo=K5;function q5(r,t,e,o,n){var s=t[0],a=t[1],i=e[0],c=e[1],l=o[0],u=l[0],p=l[1],m=o[1],f=m[0],d=m[1];return n===void 0&&(n=!1),me.tidy(function(){var g=me.image.resizeBilinear(r,[i,c],!0);return n&&(g=me.sigmoid(g)),RO(g,[s,a],[[u,p],[f,d]])})}Vt.scaleAndCropToInputTensorShape=q5;function RO(r,t,e){var o=t[0],n=t[1],s=e[0],a=s[0],i=s[1],c=e[1],l=c[0],u=c[1];return me.tidy(function(){var p=me.expandDims(r);return me.squeeze(me.image.cropAndResize(p,[[a/(o+a+i-1),l/(n+l+u-1),(a+o-1)/(o+a+i-1),(l+n-1)/(n+l+u-1)]],[0],[o,n]),[0])})}Vt.removePaddingAndResizeBack=RO;function j5(r,t,e){return me.tidy(function(){var o=me.expandDims(r,2);return me.squeeze(me.image.resizeBilinear(o,t,e))})}Vt.resize2d=j5;function X5(r,t){var e=t[0],o=t[1],n=EO(r),s=n[0],a=n[1],i=o/e,c=a/s,l=[0,0,0,0],u=l[0],p=l[1],m=l[2],f=l[3];c<i?(u=0,p=0,m=Math.round(.5*(i*s-a)),f=Math.round(.5*(i*s-a))):(u=Math.round(.5*(1/i*a-s)),p=Math.round(.5*(1/i*a-s)),m=0,f=0);var d=me.tidy(function(){var g=$O(r);return g=me.pad3d(g,[[u,p],[m,f],[0,0]]),me.image.resizeBilinear(g,[e,o])});return{resized:d,padding:{top:u,left:m,right:f,bottom:p}}}Vt.padAndResizeTo=X5;function Y5(r){return B5(this,void 0,void 0,function(){return M5(this,function(t){return[2,Promise.all(r.map(function(e){return e.buffer()}))]})})}Vt.toTensorBuffers3D=Y5;function AO(r,t,e,o,n){return o===void 0&&(o=0),n===void 0&&(n=0),{score:r.score,keypoints:r.keypoints.map(function(s){var a=s.score,i=s.part,c=s.position;return{score:a,part:i,position:{x:c.x*e+n,y:c.y*t+o}}})}}Vt.scalePose=AO;function DO(r,t,e,o,n){return o===void 0&&(o=0),n===void 0&&(n=0),e===1&&t===1&&o===0&&n===0?r:r.map(function(s){return AO(s,t,e,o,n)})}Vt.scalePoses=DO;function _O(r,t){return{score:r.score,keypoints:r.keypoints.map(function(e){var o=e.score,n=e.part,s=e.position;return{score:o,part:n,position:{x:t-1-s.x,y:s.y}}})}}Vt.flipPoseHorizontal=_O;function FO(r,t){return t<=0?r:r.map(function(e){return _O(e,t)})}Vt.flipPosesHorizontal=FO;function Z5(r,t,e,o,n){var s=t[0],a=t[1],i=e[0],c=e[1],l=(s+o.top+o.bottom)/i,u=(a+o.left+o.right)/c,p=DO(r,l,u,-o.top,-o.left);return n?FO(p,a):p}Vt.scaleAndFlipPoses=Z5});v();v();var oG=F();oG.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});v();v();var sr;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(sr||(sr={}));var Y1;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(Y1||(Y1={}));var sG={};function yf(r){return sG[r]}v();function w(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,c=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd,l=i<0?t.inputNames.length+i:i;if(s.type==="tensor")return he(t.inputNames[l],e,o,n);if(s.type==="tensors"){let m=t.inputs.slice(i,c);return t.inputNames.slice(i,c).filter((d,g)=>{var h;return((h=m[g])===null||h===void 0?void 0:h.op)!=="NoOp"}).map(d=>he(d,e,o,n))}let u=he(t.inputNames[l],e,o,n),p=u.dataSync();return s.type==="number"?p[0]:y.toNestedArray(u.shape,p)}let a=t.attrParams[r];return a&&a.value}function he(r,t,e,o){let[n,s]=tr(r,e);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[bf(n,i)]);return a!==void 0?t[bf(n,a)][s]:void 0}function o0(r,t,e){return t[bf(r,e.currentContextId)]}function ro(r,t){let[e,o,n]=tr(r,t);return[bf(e,t&&t.currentContextId),o,n]}function bf(r,t){return t?`${r}-${t}`:r}function tr(r,t){if(r==="")return["",0,void 0];let e=t!=null&&t.parseNodeNameCache!=null;if(e){let s=t.parseNodeNameCache.get(r);if(s!=null)return s}let o=r.split(":"),n;if(o.length===1)n=[r,0,void 0];else{let s=o[0],a=o.length===3?o[1]:void 0,i=Number(o[o.length-1]);n=[s,i,a]}return e&&t.parseNodeNameCache.set(r,n),n}function yp(r,t,e){let o=w("pad",r,t,e);if(o==="explicit"){o=w("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function oo(r){return r.kept?r:rr(r)}var n0={};Ft(n0,{json:()=>aG});var aG=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var s0={};Ft(s0,{json:()=>iG});var iG=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var a0={};Ft(a0,{json:()=>cG});var cG=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var i0={};Ft(i0,{json:()=>lG});var lG=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var c0={};Ft(c0,{json:()=>uG});var uG=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var l0={};Ft(l0,{json:()=>pG});var pG=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var u0={};Ft(u0,{json:()=>mG});var mG=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var p0={};Ft(p0,{json:()=>fG});var fG=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var m0={};Ft(m0,{json:()=>dG});var dG=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var f0={};Ft(f0,{json:()=>hG});var hG=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var d0={};Ft(d0,{json:()=>gG});var gG=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var h0={};Ft(h0,{json:()=>xG});var xG=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var g0={};Ft(g0,{json:()=>yG});var yG=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var x0={};Ft(x0,{json:()=>bG});var bG=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var y0={};Ft(y0,{json:()=>wG});var wG=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var b0={};Ft(b0,{json:()=>CG});var CG=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var w0={};Ft(w0,{json:()=>SG});var SG=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var C0={};Ft(C0,{json:()=>TG});var TG=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var S0={};Ft(S0,{json:()=>NG});var NG=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var bp=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[n0,s0,a0,i0,c0,l0,u0,p0,m0,f0,d0,h0,g0,x0,y0,b0,w0,C0,S0],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?n.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),c=[],l=[],u={},p={};e!=null&&(u=this.mapSignatureEntries(e.inputs),p=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(g=>{let h=i[g];h.inputNames.forEach((x,b)=>{let[S,,T]=ro(x),$=i[S];if($.outputs!=null){let A=$.outputs.indexOf(T);if(A!==-1){let D=`${S}:${A}`;h.inputNames[b]=D}}h.inputs.push($),$.children.push(h)})}),Object.keys(p).length===0?m.forEach(g=>{let h=i[g];h.children.length===0&&l.push(h)}):Object.keys(p).forEach(g=>{let[h]=ro(g),x=i[h];x!=null&&(x.signatureKey=p[g],l.push(x))}),Object.keys(u).length>0?Object.keys(u).forEach(g=>{let[h]=ro(g),x=i[h];x&&(x.signatureKey=u[g],c.push(x))}):c=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:i,inputs:c,outputs:l,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=yf(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=wf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=wf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=kf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=kf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=Sf(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=Sf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=If(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=If(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=Cf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Cf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=$f(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=$f(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=vf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=vf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=Ef(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ef(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=Tf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Tf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=Nf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Nf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=Z1(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Z1(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((p,m)=>(p[m.name]=this.mapNode(m),m.op==="Const"&&n.push(p[m.name]),p),{}));let a=[],i=[];t.signature.inputArg.forEach(p=>{let[m]=ro(p.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:T0(p.type),type:"dtype"}},children:[]};f.signatureKey=p.name,a.push(f),s[m]=f}),Object.keys(s).forEach(p=>{let m=s[p];m.inputNames.forEach((f,d)=>{let[g,,h]=ro(f),x=s[g];if(x.outputs!=null){let b=x.outputs.indexOf(h);if(b!==-1){let S=`${g}:${b}`;m.inputNames[d]=S}}m.inputs.push(x),x.children.push(m)})});let l=t.ret;t.signature.outputArg.forEach(p=>{let[m,f]=ro(l[p.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let u=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:u}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function vG(r){let t=F().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function Q1(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):vG(r);return t?e:e.toLowerCase()}function wf(r,t,e,o=!1){let n=r[t];return n!=null?Q1(n.s,o):e}function Cf(r,t,e){let o=r[t];return o?o.b:e}function Sf(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function T0(r){switch(typeof r=="string"&&(r=sr[r]),r){case sr.DT_FLOAT:case sr.DT_HALF:return"float32";case sr.DT_INT32:case sr.DT_INT64:case sr.DT_INT8:case sr.DT_UINT8:return"int32";case sr.DT_BOOL:return"bool";case sr.DT_DOUBLE:return"float32";case sr.DT_STRING:return"string";case sr.DT_COMPLEX64:case sr.DT_COMPLEX128:return"complex64";default:return null}}function Z1(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function Tf(r,t,e){let o=r[t];return o&&o.type?T0(o.type):e}function Nf(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>T0(n)):e}function J1(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function vf(r,t,e){let o=r[t];return o&&o.shape?J1(o.shape):e}function If(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function kf(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>Q1(s,o)):e}function Ef(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>J1(n)):e}function $f(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}v();v();var Rf=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return he(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return he(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return Sf(this.node.rawAttrs,t,e);if(o.s!=null)return wf(this.node.rawAttrs,t,e);if(o.b!=null)return Cf(this.node.rawAttrs,t,e);if(o.shape!=null)return vf(this.node.rawAttrs,t,e);if(o.type!=null)return Tf(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return If(this.node.rawAttrs,t,e);if(o.list.s!=null)return kf(this.node.rawAttrs,t,e);if(o.list.shape!=null)return Ef(this.node.rawAttrs,t,e);if(o.list.b!=null)return $f(this.node.rawAttrs,t,e);if(o.list.type!=null)return Nf(this.node.rawAttrs,t,e)}return e}};var Pt={};Ft(Pt,{OP_SCOPE_SUFFIX:()=>fm,abs:()=>Te,acos:()=>Vg,acosh:()=>zg,add:()=>mt,addN:()=>Wg,all:()=>Gg,any:()=>Ug,argMax:()=>Hg,argMin:()=>Kg,asin:()=>qg,asinh:()=>jg,atan:()=>Xg,atan2:()=>Yg,atanh:()=>Zg,avgPool:()=>wu,avgPool3d:()=>rx,basicLSTMCell:()=>nx,batchNorm:()=>qo,batchNorm2d:()=>ax,batchNorm3d:()=>ix,batchNorm4d:()=>cx,batchToSpaceND:()=>Su,bincount:()=>Nu,bitwiseAnd:()=>ux,booleanMaskAsync:()=>WN,broadcastArgs:()=>px,broadcastTo:()=>jo,buffer:()=>lt,cast:()=>Tt,ceil:()=>fx,clipByValue:()=>dx,clone:()=>rr,complex:()=>Ye,concat:()=>Ht,concat1d:()=>hx,concat2d:()=>gx,concat3d:()=>xx,concat4d:()=>yx,conv1d:()=>bx,conv2d:()=>Xo,conv2dTranspose:()=>Cx,conv3d:()=>Sx,conv3dTranspose:()=>Tx,cos:()=>Nx,cosh:()=>vx,cosineWindow:()=>ml,cumprod:()=>Ix,cumsum:()=>kx,denseBincount:()=>Ex,depthToSpace:()=>$x,depthwiseConv2d:()=>Yi,diag:()=>Rx,dilation2d:()=>Ax,div:()=>Et,divNoNan:()=>_x,dot:()=>Fx,dropout:()=>rv,einsum:()=>Zo,elu:()=>ku,enclosingPowerOfTwo:()=>Zm,ensureShape:()=>Lx,equal:()=>Iu,erf:()=>Bx,euclideanNorm:()=>zx,exp:()=>Er,expandDims:()=>hr,expm1:()=>Wx,eye:()=>Au,fft:()=>rc,fill:()=>Xr,floor:()=>Du,floorDiv:()=>xu,fused:()=>Qm,gather:()=>_u,gatherND:()=>QN,greater:()=>Ns,greaterEqual:()=>Fu,ifft:()=>Es,imag:()=>en,image:()=>GI,inTopKAsync:()=>nv,irfft:()=>ep,isFinite:()=>qx,isInf:()=>jx,isNaN:()=>Xx,leakyRelu:()=>Pu,less:()=>il,lessEqual:()=>Zi,linalg:()=>UI,linspace:()=>Qx,localResponseNormalization:()=>Jx,log:()=>wo,log1p:()=>Bu,logSigmoid:()=>ry,logSoftmax:()=>oy,logSumExp:()=>Vu,logicalAnd:()=>vs,logicalNot:()=>zu,logicalOr:()=>Wu,logicalXor:()=>iy,losses:()=>HI,lowerBound:()=>cy,matMul:()=>_t,max:()=>Zr,maxPool:()=>Gu,maxPool3d:()=>uy,maxPoolWithArgmax:()=>py,maximum:()=>Uu,mean:()=>Is,meshgrid:()=>fy,min:()=>nl,minimum:()=>ks,mirrorPad:()=>dy,mod:()=>hy,moments:()=>gy,movingAverage:()=>UN,mul:()=>tt,multiRNNCell:()=>xy,multinomial:()=>yy,neg:()=>Ae,norm:()=>Ts,notEqual:()=>Ku,oneHot:()=>ll,ones:()=>Jr,onesLike:()=>Cy,op:()=>N,outerProduct:()=>Sy,pad:()=>to,pad1d:()=>Ty,pad2d:()=>Ny,pad3d:()=>vy,pad4d:()=>Iy,pool:()=>Ey,pow:()=>bo,prelu:()=>ju,print:()=>gu,prod:()=>Ry,raggedGather:()=>Ay,raggedRange:()=>Dy,raggedTensorToTensor:()=>_y,rand:()=>Fy,randomGamma:()=>Ky,randomNormal:()=>Yu,randomStandardNormal:()=>jy,randomUniform:()=>tc,randomUniformInt:()=>Xy,range:()=>nn,real:()=>Co,reciprocal:()=>Yy,relu:()=>sn,relu6:()=>Ju,reshape:()=>z,reverse:()=>gr,reverse1d:()=>Qy,reverse2d:()=>Jy,reverse3d:()=>tb,reverse4d:()=>eb,rfft:()=>oc,round:()=>tp,rsqrt:()=>ob,scalar:()=>ht,scatterND:()=>KN,searchSorted:()=>cl,selu:()=>nb,separableConv2d:()=>sb,setdiff1dAsync:()=>ab,sigmoid:()=>jr,sign:()=>ib,signal:()=>WI,sin:()=>cb,sinh:()=>lb,slice:()=>At,slice1d:()=>ub,slice2d:()=>pb,slice3d:()=>mb,slice4d:()=>fb,softmax:()=>db,softplus:()=>Mu,spaceToBatchND:()=>qu,sparse:()=>KI,sparseToDense:()=>YN,spectral:()=>zI,split:()=>So,sqrt:()=>Je,square:()=>ve,squaredDifference:()=>op,squeeze:()=>To,stack:()=>Ke,step:()=>sp,stridedSlice:()=>yb,string:()=>qI,sub:()=>dt,sum:()=>Bt,tan:()=>bb,tanh:()=>tl,tensor:()=>We,tensor1d:()=>ke,tensor2d:()=>an,tensor3d:()=>ap,tensor4d:()=>Cb,tensor5d:()=>Sb,tensor6d:()=>Tb,tensorScatterUpdate:()=>vb,tile:()=>tn,topk:()=>Ib,transpose:()=>nc,truncatedNormal:()=>kb,unique:()=>Eb,unsortedSegmentSum:()=>$b,unstack:()=>xr,upperBound:()=>Rb,variable:()=>Ab,where:()=>dr,whereAsync:()=>lp,zeros:()=>$r,zerosLike:()=>ge});mp();var tk=(r,t,e,o=Pt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(w("a",r,t,e),w("b",r,t,e))];case"AddN":return[o.addN(w("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(w("a",r,t,e),w("b",r,t,e))];case"Mul":return[o.mul(w("a",r,t,e),w("b",r,t,e))];case"RealDiv":case"Div":return[o.div(w("a",r,t,e),w("b",r,t,e))];case"DivNoNan":return[o.divNoNan(w("a",r,t,e),w("b",r,t,e))];case"FloorDiv":return[o.floorDiv(w("a",r,t,e),w("b",r,t,e))];case"Sub":return[o.sub(w("a",r,t,e),w("b",r,t,e))];case"Minimum":return[o.minimum(w("a",r,t,e),w("b",r,t,e))];case"Maximum":return[o.maximum(w("a",r,t,e),w("b",r,t,e))];case"Pow":return[o.pow(w("a",r,t,e),w("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(w("a",r,t,e),w("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var ek=(r,t,e,o=Pt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(w("x",r,t,e))];case"Acos":return[o.acos(w("x",r,t,e))];case"Acosh":return[o.acosh(w("x",r,t,e))];case"Asin":return[o.asin(w("x",r,t,e))];case"Asinh":return[o.asinh(w("x",r,t,e))];case"Atan":return[o.atan(w("x",r,t,e))];case"Atan2":return[o.atan2(w("x",r,t,e),w("y",r,t,e))];case"Atanh":return[o.atanh(w("x",r,t,e))];case"Ceil":return[o.ceil(w("x",r,t,e))];case"Complex":return[o.complex(w("real",r,t,e),w("imag",r,t,e))];case"Cos":return[o.cos(w("x",r,t,e))];case"Cosh":return[o.cosh(w("x",r,t,e))];case"Elu":return[o.elu(w("x",r,t,e))];case"Erf":return[o.erf(w("x",r,t,e))];case"Exp":return[o.exp(w("x",r,t,e))];case"Expm1":return[o.expm1(w("x",r,t,e))];case"Floor":return[o.floor(w("x",r,t,e))];case"Log":return[o.log(w("x",r,t,e))];case"Log1p":return[o.log1p(w("x",r,t,e))];case"Imag":return[o.imag(w("x",r,t,e))];case"Neg":return[o.neg(w("x",r,t,e))];case"Reciprocal":return[o.reciprocal(w("x",r,t,e))];case"Real":return[o.real(w("x",r,t,e))];case"Relu":return[o.relu(w("x",r,t,e))];case"Round":return[o.round(w("x",r,t,e))];case"Selu":return[o.selu(w("x",r,t,e))];case"Sigmoid":return[o.sigmoid(w("x",r,t,e))];case"Sin":return[o.sin(w("x",r,t,e))];case"Sign":return[o.sign(w("x",r,t,e))];case"Sinh":return[o.sinh(w("x",r,t,e))];case"Softplus":return[o.softplus(w("x",r,t,e))];case"Sqrt":return[o.sqrt(w("x",r,t,e))];case"Square":return[o.square(w("x",r,t,e))];case"Tanh":return[o.tanh(w("x",r,t,e))];case"Tan":return[o.tan(w("x",r,t,e))];case"ClipByValue":return[o.clipByValue(w("x",r,t,e),w("clipValueMin",r,t,e),w("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(w("x",r,t,e))];case"Rsqrt":return[o.rsqrt(he(r.inputNames[0],t,e))];case"LeakyRelu":return[o.leakyRelu(w("x",r,t,e),w("alpha",r,t,e))];case"Prelu":return[o.prelu(w("x",r,t,e),w("alpha",r,t,e))];case"IsNan":return[o.isNaN(he(r.inputNames[0],t,e))];case"IsInf":return[o.isInf(he(r.inputNames[0],t,e))];case"IsFinite":return[o.isFinite(he(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};v();v();v();function yr(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function rk(r){return!(typeof r=="number"||r.some(t=>t<0))}function gl(r,t,e){let o=Af(r,e),n=!rk(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=Af(s.shape,o)}),!rk(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function Af(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var Df=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=ht(0),Qe(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),yr(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,Qe(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return We([],[0].concat(this.elementShape));let o=this.readMany(t);return yr(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),Ke(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return We([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return yr(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),Ht(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,xr(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(c=>(o+=c,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];Ct(()=>{e=z(e,[1,o,s]);for(let c=0;c<t.length;++c){let u=[0,c===0?0:n[c-1],0],p=[1,t[c],s];a[c]=z(At(e,u,p),this.elementShape)}return a});let i=[];for(let c=0;c<t.length;c++)i[c]=c;this.writeMany(i,a)}};v();var xl=class r{get id(){return this.idTensor.id}constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);yr(e,s.shape,"TensorList shape mismatch: "),Qe(s)}),this.idTensor=ht(0),this.maxNumElements=n,Qe(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);yr(t,this.elementShape,"TensorList shape mismatch: ");let n=gl(this.elementShape,this.tensors,t);return Ct(()=>{let s=this.tensors.map(a=>z(a,n));return Ke(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=gl(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,yr(n.shape,t,"TensorList shape mismatch: "),z(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(yr(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Qe(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);yr(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=gl(this.elementShape,this.tensors,e);return z(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);yr(this.elementShape,e.shape,"TensorList shape mismatch: "),Qe(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);yr(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=gl(this.elementShape,this.tensors,o);return t.length===0?We([],[0].concat(n)):Ct(()=>{let s=t.map(a=>z(this.tensors[a],n));return Ke(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);yr(this.elementShape,e,"TensorList shape mismatch: ");let o=gl(this.elementShape,this.tensors,e);return this.size()===0?We([],[0].concat(o)):Ct(()=>{let n=this.tensors.map(s=>z(s,o));return Ht(n,0)})}};function ok(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);yr(n,t,"TensorList shape mismatch: ");let s=xr(r);return new xl(s,t,o)}function nk(r,t,e,o){return new xl([],r,t,o)}function sk(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new xl([],e,r.dtype,o),a=xr(r,0);return t.forEach((i,c)=>{s.setItem(i,a[c])}),s}function ak(r,t,e){let o=0,n=t.map(u=>(o+=u,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Af(s,e),i=o===0?0:r.size/o,c=Ct(()=>{let u=[];r=z(r,[1,o,i]);for(let p=0;p<t.length;++p){let f=[0,p===0?0:n[p-1],0],d=[1,t[p],i];u[p]=z(At(r,f,d),a)}return r.dispose(),u}),l=new xl([],e,r.dtype,t.length);for(let u=0;u<c.length;u++)l.setItem(u,c[u]);return l}var ik=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=w("thenBranch",r,t,e),n=w("elseBranch",r,t,e),s=w("cond",r,t,e),a=w("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=w("body",r,t,e),n=w("cond",r,t,e),s=w("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(u=>u.id),c=await a[0].data();a.forEach(u=>{!u.kept&&i.indexOf(u.id)===-1&&u.dispose()});let l=s;for(;c[0];){let u=l;l=await e.functionMap[o].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);let p=l.map(f=>f.id);u.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);c=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()})}return l}case"LoopCond":{let o=w("pred",r,t,e);return[oo(o)]}case"Switch":{let o=w("pred",r,t,e),n=w("data",r,t,e);return n.kept||(n=oo(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>he(n,t,e)!==void 0);if(o){let n=he(o,t,e);return[oo(n)]}return}case"Enter":{let o=w("frameName",r,t,e),n=w("tensor",r,t,e);return e.enterFrame(o),[oo(n)]}case"Exit":{let o=w("tensor",r,t,e);return e.exitFrame(),[oo(o)]}case"NextIteration":{let o=w("tensor",r,t,e);return e.nextIteration(),[oo(o)]}case"TensorArrayV3":{let o=w("size",r,t,e),n=w("dtype",r,t,e),s=w("elementShape",r,t,e),a=w("dynamicSize",r,t,e),i=w("clearAfterRead",r,t,e),c=w("identicalElementShapes",r,t,e),l=w("name",r,t,e),u=new Df(l,n,o,s,c,a,i);return e.addTensorArray(u),[u.idTensor,ht(1)]}case"TensorArrayWriteV3":{let o=w("tensorArrayId",r,t,e),n=w("index",r,t,e),s=w("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=w("tensorArrayId",r,t,e),n=w("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=w("tensorArrayId",r,t,e),n=w("indices",r,t,e),s=w("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=w("tensorArrayId",r,t,e),n=w("indices",r,t,e),s=w("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=w("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=w("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=w("tensorArrayId",r,t,e),n=w("tensor",r,t,e),s=w("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=w("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[ht(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=w("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=w("tensorListId",r,t,e),n=w("index",r,t,e),s=w("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=w("tensorListId",r,t,e),n=w("index",r,t,e),s=w("elementShape",r,t,e),a=w("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=w("indices",r,t,e),n=w("tensor",r,t,e),s=w("elementShape",r,t,e),a=w("numElements",r,t,e),i=sk(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=w("elementShape",r,t,e),n=w("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=w(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,c=nk(o,n,a,i);return e.addTensorList(c),[c.idTensor]}case"TensorListGather":{let o=w("tensorListId",r,t,e),n=w("indices",r,t,e),s=w("elementShape",r,t,e),a=w("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=w("tensorListId",r,t,e),n=w("elementShape",r,t,e),s=w("elementDType",r,t,e),a=w("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=w("tensor",r,t,e),n=w("elementShape",r,t,e),s=w("elementDType",r,t,e),a=ok(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=w("tensorListId",r,t,e),n=e.getTensorList(o.id),s=w("dtype",r,t,e),a=w("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=w("tensorListId",r,t,e),n=w("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=w("tensorListId",r,t,e),n=w("elementShape",r,t,e),s=w("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=w("tensor",r,t,e),n=w("elementShape",r,t,e),s=w("lengths",r,t,e),a=ak(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=w("tensorListId",r,t,e),n=e.getTensorList(o.id);return[ht(n.size(),"int32")]}case"TensorListResize":{let o=w("tensorListId",r,t,e),n=w("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function ck(r,t,e){let[o,n]=w("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",c=o==="fusedbatchnorm",l=w("numArgs",r,t,e);if(s){if(i&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(c)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let u=w("strides",r,t,e),p=yp(r,t,e),m=w("dataFormat",r,t,e).toUpperCase(),f=w("dilations",r,t,e),[d,g]=w("args",r,t,e);a&&(g=d,d=void 0);let h=w("leakyreluAlpha",r,t,e);return{stride:u,pad:p,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:n,leakyreluAlpha:h}}var lk=(r,t,e,o=Pt)=>{switch(r.op){case"Conv1D":{let n=w("stride",r,t,e),s=w("pad",r,t,e),a=w("dataFormat",r,t,e).toUpperCase(),i=w("dilation",r,t,e);return[o.conv1d(w("x",r,t,e),w("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=w("strides",r,t,e),s=yp(r,t,e),a=w("dataFormat",r,t,e).toUpperCase(),i=w("dilations",r,t,e);return[o.conv2d(w("x",r,t,e),w("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:p}=ck(r,t,e);return[o.fused.conv2d({x:w("x",r,t,e),filter:w("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:p})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:p}=ck(r,t,e);return[o.fused.depthwiseConv2d({x:w("x",r,t,e),filter:w("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:p})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=w("outputShape",r,t,e),s=w("strides",r,t,e),a=yp(r,t,e);return[o.conv2dTranspose(w("x",r,t,e),w("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=w("strides",r,t,e),s=yp(r,t,e),a=w("dilations",r,t,e),i=w("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(w("input",r,t,e),w("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("dataFormat",r,t,e).toUpperCase(),i=w("dilations",r,t,e);return[o.conv3d(w("x",r,t,e),w("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("kernelSize",r,t,e);return[o.avgPool(w("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("kernelSize",r,t,e);return[o.maxPool(w("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("kernelSize",r,t,e),i=w("includeBatchInIndex",r,t,e),{result:c,indexes:l}=o.maxPoolWithArgmax(w("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[c,l]}case"AvgPool3D":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("kernelSize",r,t,e);return[o.avgPool3d(w("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("kernelSize",r,t,e);return[o.maxPool3d(w("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=w("strides",r,t,e),s=w("pad",r,t,e),a=w("dilations",r,t,e),i=n[1],c=n[2],l=a[1],u=a[2];return[o.dilation2d(w("x",r,t,e),w("filter",r,t,e),[i,c],s,[l,u],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uk=(r,t,e,o=Pt)=>{switch(r.op){case"Fill":{let n=w("shape",r,t,e),s=w("dtype",r,t,e),a=w("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=w("start",r,t,e),s=w("stop",r,t,e),a=w("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=w("logits",r,t,e),s=w("numSamples",r,t,e),a=w("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=w("indices",r,t,e),s=w("depth",r,t,e),a=w("onValue",r,t,e),i=w("offValue",r,t,e),c=w("dtype",r,t,e);return[o.oneHot(n,s,a,i,c)]}case"Ones":return[o.ones(w("shape",r,t,e),w("dtype",r,t,e))];case"OnesLike":return[o.onesLike(w("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(w("shape",r,t,e),w("dtype",r,t,e),w("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(w("shape",r,t,e),w("minval",r,t,e),w("maxval",r,t,e),w("dtype",r,t,e))];case"RandomUniformInt":return[o.randomUniformInt(w("shape",r,t,e),w("minval",r,t,e),w("maxval",r,t,e),w("seed",r,t,e))];case"Range":{let n=w("start",r,t,e),s=w("stop",r,t,e),a=w("step",r,t,e);return[o.range(n,s,a,w("dtype",r,t,e))]}case"TruncatedNormal":{let n=w("shape",r,t,e),s=w("mean",r,t,e),a=w("stdDev",r,t,e),i=w("seed",r,t,e);return[o.truncatedNormal(n,s,a,w("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(w("shape",r,t,e),w("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(w("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function N0(r,t,e){let o=w("boxes",r,t,e),n=w("scores",r,t,e),s=w("maxOutputSize",r,t,e),a=w("iouThreshold",r,t,e),i=w("scoreThreshold",r,t,e),c=w("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:c}}var pk=async(r,t,e,o,n=Pt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l,softNmsSigma:u}=N0(r,t,e),p=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,c,l,u);return[p.selectedIndices,p.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l}=N0(r,t,e),u=w("padToMaxOutputSize",r,t,e),p=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,c,l,u);return[p.selectedIndices,p.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:l}=N0(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,c,l)]}case"Where":{let s=n.cast(w("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(w("x",r,t,e),w("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var mk=(r,t,e,o=Pt)=>{switch(r.op){case"LowerBound":{let n=w("sortedSequence",r,t,e),s=w("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=w("x",r,t,e),s=w("k",r,t,e),a=w("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=w("sortedSequence",r,t,e),s=w("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=w("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=w("x",r,t,e),s=w("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fk=(r,t,e,o=Pt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=w("default",r,t,e);return[he(r.name,t,e)||n];case"Placeholder":return[he(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let u=w("x",r,t,e);return[oo(u)]}case"IdentityN":return w("x",r,t,e).map(u=>oo(u));case"Snapshot":let s=w("x",r,t,e);return[oo(s)];case"Shape":return[o.tensor1d(w("x",r,t,e).shape,"int32")];case"ShapeN":return w("x",r,t,e).map(u=>o.tensor1d(u.shape));case"Size":return[o.scalar(w("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(w("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=w("x",r,t,e),i=w("data",r,t,e),c=w("message",r,t,e),l=w("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(c);for(let u=0;u<i.length;u++)console.log(Array.prototype.slice.call(i[u].dataSync()).slice(0,l));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};v();var _f=class{get id(){return this.handle.id}constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=ht(0),this.tensorMap=new Map,Qe(this.handle)}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return ht(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),Ct(()=>{let n=xr(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let c=o[i],l=n[i];Qe(l),this.tensorMap.set(c,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return Ct(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return Ke(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var dk=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=o.getHashTableHandleByName(r.name);if(n!=null)return[n];{let s=w("keyDType",r,t,e),a=w("valueDType",r,t,e),i=new _f(s,a);return o.addHashTable(r.name,i),[i.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let n=w("tableHandle",r,t,e,o),s=w("keys",r,t,e),a=w("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=w("tableHandle",r,t,e,o),s=w("keys",r,t,e),a=w("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=w("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var hk=(r,t,e,o=Pt)=>{switch(r.op){case"ResizeBilinear":{let n=w("images",r,t,e),s=w("size",r,t,e),a=w("alignCorners",r,t,e),i=w("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=w("images",r,t,e),s=w("size",r,t,e),a=w("alignCorners",r,t,e),i=w("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=w("image",r,t,e),s=w("boxes",r,t,e),a=w("boxInd",r,t,e),i=w("cropSize",r,t,e),c=w("method",r,t,e),l=w("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,c,l)]}case"ImageProjectiveTransformV3":{let n=w("images",r,t,e),s=w("transforms",r,t,e),a=w("outputShape",r,t,e),i=w("fillValue",r,t,e),c=w("interpolation",r,t,e),l=w("fillMode",r,t,e);return[o.image.transform(n,s,c.toLowerCase(),l.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var gk=(r,t,e,o=Pt)=>{switch(r.op){case"Equal":return[o.equal(w("a",r,t,e),w("b",r,t,e))];case"NotEqual":return[o.notEqual(w("a",r,t,e),w("b",r,t,e))];case"Greater":return[o.greater(w("a",r,t,e),w("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(w("a",r,t,e),w("b",r,t,e))];case"Less":return[o.less(w("a",r,t,e),w("b",r,t,e))];case"LessEqual":return[o.lessEqual(w("a",r,t,e),w("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(w("a",r,t,e),w("b",r,t,e))];case"LogicalNot":return[o.logicalNot(w("a",r,t,e))];case"LogicalOr":return[o.logicalOr(w("a",r,t,e),w("b",r,t,e))];case"Select":case"SelectV2":return[o.where(w("condition",r,t,e),w("a",r,t,e),w("b",r,t,e))];case"BitwiseAnd":return[o.bitwiseAnd(w("a",r,t,e),w("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var xk=(r,t,e,o=Pt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(w("a",r,t,e),w("b",r,t,e),w("transposeA",r,t,e),w("transposeB",r,t,e))];case"Einsum":return[o.einsum(w("equation",r,t,e),...w("tensors",r,t,e))];case"Transpose":return[o.transpose(w("x",r,t,e),w("perm",r,t,e))];case"_FusedMatMul":let[n,s]=w("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",c=w("numArgs",r,t,e),l=w("leakyreluAlpha",r,t,e);if(a){if(i&&c!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&c!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[u,p]=w("args",r,t,e);return[o.fused.matMul({a:w("a",r,t,e),b:w("b",r,t,e),transposeA:w("transposeA",r,t,e),transposeB:w("transposeB",r,t,e),bias:u,activation:s,preluActivationWeights:p,leakyreluAlpha:l})];case"MatrixBandPart":return[o.linalg.bandPart(w("a",r,t,e),w("numLower",r,t,e),w("numUpper",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var yk=(r,t,e,o=Pt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(w("x",r,t,e),w("axis",r,t,e),w("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(w("x",r,t,e),w("mean",r,t,e),w("variance",r,t,e),w("offset",r,t,e),w("scale",r,t,e),w("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(w("x",r,t,e),w("mean",r,t,e),w("variance",r,t,e),w("offset",r,t,e),w("scale",r,t,e),w("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(w("x",r,t,e),w("radius",r,t,e),w("bias",r,t,e),w("alpha",r,t,e),w("beta",r,t,e))];case"Softmax":return[o.softmax(w("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(w("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var bk=(r,t,e,o=Pt)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:n,outputDenseValues:s}=o.raggedGather(w("paramsNestedSplits",r,t,e),w("paramsDenseValues",r,t,e),w("indices",r,t,e),w("outputRaggedRank",r,t,e));return n.concat(s)}case"RaggedRange":{let{rtNestedSplits:n,rtDenseValues:s}=o.raggedRange(w("starts",r,t,e),w("limits",r,t,e),w("splits",r,t,e));return[n,s]}case"RaggedTensorToTensor":return[o.raggedTensorToTensor(w("shape",r,t,e),w("values",r,t,e),w("defaultValue",r,t,e),w("rowPartitionTensors",r,t,e),w("rowPartitionTypes",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var wk=(r,t,e,o=Pt)=>{switch(r.op){case"Max":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.max(w("x",r,t,e),i,c)]}case"Mean":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.mean(w("x",r,t,e),i,c)]}case"Min":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.min(w("x",r,t,e),i,c)]}case"Sum":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.sum(w("x",r,t,e),i,c)]}case"All":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.all(w("x",r,t,e),i,c)]}case"Any":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.any(w("x",r,t,e),i,c)]}case"ArgMax":{let i=w("axis",r,t,e);return[o.argMax(w("x",r,t,e),i)]}case"ArgMin":{let i=w("axis",r,t,e);return[o.argMin(w("x",r,t,e),i)]}case"Prod":{let i=w("axis",r,t,e),c=w("keepDims",r,t,e);return[o.prod(w("x",r,t,e),i,c)]}case"Cumprod":{let i=w("axis",r,t,e),c=w("exclusive",r,t,e),l=w("reverse",r,t,e);return[o.cumprod(w("x",r,t,e),i,c,l)]}case"Cumsum":{let i=w("axis",r,t,e),c=w("exclusive",r,t,e),l=w("reverse",r,t,e);return[o.cumsum(w("x",r,t,e),i,c,l)]}case"Bincount":let n=w("x",r,t,e),s=w("weights",r,t,e),a=w("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=w("x",r,t,e),c=w("weights",r,t,e),l=w("size",r,t,e),u=w("binaryOutput",r,t,e);return[o.denseBincount(i,c,l,u)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};v();var Ck=(r,t,e,o=Pt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=w("n",r,t,e),s=w("axis",r,t,e),a=w("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=w("x",r,t,e),s=w("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=w("axis",r,t,e),s=w("batchDims",r,t,e),a=w("x",r,t,e),i=w("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=w("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=w("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=w("axis",r,t,e),s=w("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=w("begin",r,t,e),s=w("size",r,t,e);return[o.slice(w("x",r,t,e),n,s)]}case"StridedSlice":{let n=w("begin",r,t,e),s=w("end",r,t,e),a=w("strides",r,t,e),i=w("beginMask",r,t,e),c=w("endMask",r,t,e),l=w("ellipsisMask",r,t,e),u=w("newAxisMask",r,t,e),p=w("shrinkAxisMask",r,t,e),m=w("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,c,l,u,p)]}case"Pack":return Ct(()=>{let n=w("axis",r,t,e),s=w("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,c=s.map(l=>{let u=y.arraysEqual(l.shape,a);if(!u&&!y.arraysEqual(o.squeeze(l).shape,i))throw new Error("the input tensors shape does not match");return u?l:o.reshape(l,a)});return[o.stack(c,n)]});case"Unpack":{let n=w("axis",r,t,e),s=w("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=w("reps",r,t,e);return[o.tile(w("x",r,t,e),n)]}case"Split":case"SplitV":{let n=w("axis",r,t,e),s=w("numOrSizeSplits",r,t,e),a=w("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=w("indices",r,t,e),s=w("values",r,t,e),a=w("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=w("x",r,t,e),s=w("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=w("sparseIndices",r,t,e),s=w("outputShape",r,t,e),a=w("sparseValues",r,t,e),i=w("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}case"TensorScatterUpdate":{let n=w("indices",r,t,e),s=w("values",r,t,e),a=w("tensor",r,t,e);return[o.tensorScatterUpdate(a,n,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Sk=(r,t,e,o=Pt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(w("indices",r,t,e),w("values",r,t,e),w("denseShape",r,t,e),w("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(w("inputIndices",r,t,e),w("inputShape",r,t,e),w("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(w("data",r,t,e),w("indices",r,t,e),w("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(w("data",r,t,e),w("indices",r,t,e),w("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Tk=(r,t,e,o=Pt)=>{switch(r.op){case"FFT":return[o.fft(w("x",r,t,e))];case"IFFT":return[o.ifft(w("x",r,t,e))];case"RFFT":return[o.rfft(w("x",r,t,e))];case"IRFFT":return[o.irfft(w("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Nk=(r,t,e,o=Pt)=>{switch(r.op){case"StaticRegexReplace":return[o.string.staticRegexReplace(w("input",r,t,e),w("pattern",r,t,e),w("rewrite",r,t,e),w("replaceGlobal",r,t,e))];case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(w("data",r,t,e),w("dataSplits",r,t,e),w("separator",r,t,e),w("nGramWidths",r,t,e),w("leftPad",r,t,e),w("rightPad",r,t,e),w("padWidth",r,t,e),w("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(w("input",r,t,e),w("delimiter",r,t,e),w("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(w("input",r,t,e),w("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var vk=(r,t,e,o=Pt)=>{switch(r.op){case"Cast":return[o.cast(w("x",r,t,e),w("dtype",r,t,e))];case"ExpandDims":{let n=w("axis",r,t,e);return[o.expandDims(w("x",r,t,e),n)]}case"Squeeze":{let n=w("axis",r,t,e);return[o.squeeze(w("x",r,t,e),n)]}case"Reshape":return[o.reshape(w("x",r,t,e),w("shape",r,t,e))];case"EnsureShape":return[o.ensureShape(w("x",r,t,e),w("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(w("x",r,t,e),w("padding",r,t,e),w("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(w("x",r,t,e),w("padding",r,t,e),w("constantValue",r,t,e))];case"SpaceToBatchND":{let n=w("blockShape",r,t,e),s=w("paddings",r,t,e);return[o.spaceToBatchND(w("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=w("blockShape",r,t,e),s=w("crops",r,t,e);return[o.batchToSpaceND(w("x",r,t,e),n,s)]}case"DepthToSpace":{let n=w("blockSize",r,t,e),s=w("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(w("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(w("x",r,t,e),w("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(w("s0",r,t,e),w("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function v0(r,t,e,o,n=Ct){let s=((a,i,c)=>{switch(a.category){case"arithmetic":return n(()=>tk(a,i,c));case"basic_math":return n(()=>ek(a,i,c));case"control":return ik(a,i,c);case"convolution":return n(()=>lk(a,i,c));case"creation":return n(()=>uk(a,i,c));case"dynamic":return pk(a,i,c);case"evaluation":return n(()=>mk(a,i,c));case"image":return n(()=>hk(a,i,c));case"graph":return n(()=>fk(a,i,c));case"logical":return n(()=>gk(a,i,c));case"matrices":return n(()=>xk(a,i,c));case"normalization":return n(()=>yk(a,i,c));case"ragged":return n(()=>bk(a,i,c));case"reduction":return n(()=>wk(a,i,c));case"slice_join":return n(()=>Ck(a,i,c));case"sparse":return n(()=>Sk(a,i,c));case"spectral":return n(()=>Tk(a,i,c));case"string":return n(()=>Nk(a,i,c));case"transformation":return n(()=>vk(a,i,c));case"hash_table":return dk(a,i,c,o);case"custom":let l=yf(a.op);if(l&&l.customExecutor)return l.customExecutor(new Rf(a,i,c));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var wp=class{constructor(t={},e={},o={},n={},s){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function I0(r,t,e,o){let n=new Set,s=[],a=null,i=null,c=new Set,l=new Set(Object.keys(r).map(m=>tr(m)[0]));o=o||[];let u=new Set(o.map(m=>tr(m.name)[0])),p=[...t];for(;p.length>0;){let m=p.pop();if((Bs(m)||ZG(m)||QG(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&!l.has(m.name)&&!u.has(m.name)){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{c.has(f.name)||(c.add(f.name),p.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function Ik(r,t){let{usedNodes:e,inputs:o}=t,n=Object.keys(o).map(h=>tr(h)[0]).map(h=>r.nodes[h]),s=r.initNodes||[],a=h=>e.has(typeof h=="string"?h:h.name);function i(h){return[...new Map(h.map(x=>[x.name,x])).values()]}let c=i([...n,...r.weights,...s]).filter(a),l=i([...c,...Object.values(r.nodes)]).filter(a),u=new Map(l.map(h=>[h.name,h])),p={};for(let h of l){p[h.name]=p[h.name]||0;for(let x of h.children)a(x)||(p[x.name]=Number.POSITIVE_INFINITY),p[x.name]=(p[x.name]||0)+1}let m=Object.entries(p).filter(([,h])=>h===0).map(([h])=>h),f=[...m];for(;m.length>0;){let h=m.pop(),x=u.get(h);for(let b of x.children.filter(a))--p[b.name]===0&&(f.push(b.name),m.push(b.name))}let d=f.map(h=>u.get(h)),g=KG(d,c);return qG(g,c),g}function KG(r,t){let e=new Map(r.map(a=>[a.name,a])),o=t.map(a=>a.name),n=new Set(o);for(;o.length>0;){let a=o.pop(),i=e.get(a);for(let c of i.children)!e.has(c.name)||n.has(c.name)||(n.add(c.name),o.push(c.name))}return r.filter(a=>n.has(a.name))}var yl=class extends Error{constructor(t){super(`NodesExecutionOrderError: ${t}`)}};function qG(r,t){let e=new Map(r.map((i,c)=>[i.name,c])),o=new Set(t.map(i=>i.name)),n=i=>o.has(typeof i=="string"?i:i.name),s=new Set(r.map(i=>i.name)),a=i=>s.has(typeof i=="string"?i:i.name);for(let i of r){for(let c of i.children.filter(a)){if(!e.has(c.name))throw new yl(`Child ${c.name} of node ${i.name} is unreachable.`);if(e.get(i.name)>e.get(c.name))throw new yl(`Node ${i.name} is scheduled to run after its child ${c.name}.`)}if(!n(i))for(let c of i.inputs){if(!e.has(c.name))throw new yl(`Input ${c.name} of node ${i.name} is unreachable.`);if(e.get(c.name)>e.get(i.name))throw new yl(`Node ${i.name} is scheduled to run before its input ${c.name}.`)}}}function kk(r){let t=new Map(r.map((i,c)=>[i.name,c])),e=Number.MAX_SAFE_INTEGER,o=r.map((i,c)=>Bs(i)?e:c),n=i=>{let c=o[t.get(i.name)];return c??-1},s=r.map((i,c)=>i.children.map(n).reduce((l,u)=>Math.max(l,u),o[c])),a=new Map;for(let i=0;i<r.length;++i){let c=s[i];if(c===e)continue;let l=r[i],u=r[c];a.has(u.name)||a.set(u.name,[]),a.get(u.name).push(l)}return a}var jG=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),XG=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),YG=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Bs(r){return jG.has(r.op)}function ZG(r){return XG.has(r.op)}function QG(r){return YG.has(r.op)}var Cp=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPARATOR)+"--"+n.join(this.SEPARATOR)}compile(t,e){let o=I0(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let l=e.map(p=>p.name),u=Object.keys(t);throw new Error(`Cannot compute the outputs [${l}] from the provided inputs [${u}]. Missing the following inputs: [${n}]`)}let i=Ik(this.graph,o),c=kk(i);return{orderedNodes:i,nodeLiveUntilMap:c}}cloneAndKeepTensor(t){if(t==null)return null;let e=t.clone();return Qe(e),e}cloneTensorList(t){return t?t.map(o=>this.cloneAndKeepTensor(o)):null}cloneTensorMap(t){return Object.fromEntries(Object.entries(t).map(([e,o])=>[e,this.cloneTensorList(o)]))}execute(t,e){this.disposeIntermediateTensors(),t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(m=>this.graph.nodes[tr(m)[0]]),s=e.map(m=>tr(m)[0]),a=new Set(s),i=s.map(m=>this.graph.nodes[m]);i.length===0&&(i=this._outputs);let c=this.getCompilationKey(n,i),l=this.compiledMap.get(c);l==null&&(l=this.compile(t,i),this.compiledMap.set(c,l));try{this.keepIntermediateTensors=F().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let u={},p={};return Ct(()=>{let m=new wp(this.weightMap,u,p,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(t).forEach(x=>{let[b,S]=tr(x,m),T=[];T[S]=t[x],f[b]=T,this.keepIntermediateTensors&&(this.clonedTensorsMap[b]=this.cloneTensorList(T))});let d=this.getFrozenTensorIds(f),{orderedNodes:g,nodeLiveUntilMap:h}=l;for(let x of g){if(f[x.name])continue;let b=v0(x,f,m,this._resourceManager);if(y.isPromise(b))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);f[x.name]=b,this.keepIntermediateTensors&&(this.clonedTensorsMap[x.name]=this.cloneTensorList(b)),this.checkTensorForDisposalWithNodeLiveUntilInfo(x,f,m,d,a,h.get(x.name))}return this.parent==null&&m.dispose(d),e.map(x=>he(x,f,m))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){if(!(Bs(e)||a.has(t))){for(let c of o[t])c!=null&&(i[c.id]=(i[c.id]||0)+e.children.length);for(let c of e.inputs){if(Bs(c))continue;let l=o0(c.name,o,n);if(l!=null)for(let u of l){if(!u||u.kept||s.has(u.id))continue;let p=i[u.id];p===1?(u.dispose(),delete i[u.id]):p!=null&&i[u.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(t,e,o,n,s,a){function i(c){return Bs(c)||s.has(c.name)}if(!(Bs(t)||a==null))for(let c of a){if(i(c))continue;let l=o0(c.name,e,o);for(let u of l)!u||u.kept||n.has(u.id)||u.dispose()}}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(t=>{for(let e of t)e&&!e.isDisposed&&e.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(t,e,o=!1,n={},s={}){this.disposeIntermediateTensors(),o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepIntermediateTensors=F().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let a=new wp(this.weightMap,n,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let i=await this.executeWithControlFlow(t,a,e,o),c=e.map(m=>he(m,i,a)),l=c.map(m=>m.id),u=Object.keys(t).map(m=>t[m].id),p=new Set([...l,...u,...this.weightIds]);return Object.values(i).forEach(m=>{m.forEach(f=>{f&&!f.isDisposed&&!p.has(f.id)&&f.dispose()})}),this.parent==null&&a.dispose(p),c}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(T=>this.graph.nodes[tr(T)[0]]),i=o.map(T=>tr(T)[0]),c=new Set(i),l=i.map(T=>this.graph.nodes[T]);l.length===0&&(l=this._outputs);let{usedNodes:u,missingInputs:p,dynamicNode:m,syncInputs:f}=I0(t,l,this.weightMap,this._initNodes),d=[...a,...this.graph.weights,...this._initNodes||[]].map(T=>({node:T,contexts:e.currentContext})),g=Object.assign({},this.weightMap);Object.keys(t).forEach(T=>{let[$,A]=tr(T),D=[];D[A]=t[T],g[$]=D});let h={},x=this.getFrozenTensorIds(g),b={};for(;d.length>0;){let T=this.processStack(a,d,e,g,b,x,c,h,u);await Promise.all(T)}m==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let S=l.filter(T=>!Bs(T)&&!he(T.name,g,e)).map(T=>T.name);if(S.length>0){let T="";throw m!=null&&(T=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${S}] from the provided inputs [${s}]. Consider providing the following inputs: [${p}]. ${T}`)}return g}processStack(t,e,o,n,s,a,i,c,l){let u=[];for(;e.length>0;){let p=e.pop();o.currentContext=p.contexts;let m="";if(p.node.op==="Enter"&&w("isConstant",p.node,n,o)&&([m]=ro(p.node.name,o)),n[p.node.name]==null){let f=v0(p.node,n,o,this._resourceManager);m||([m]=ro(p.node.name,o));let d=o.currentContext;y.isPromise(f)?u.push(f.then(g=>(n[m]=g,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(g)),o.currentContext=d,this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,l),g))):(n[m]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(f)),this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,l))}else this.processChildNodes(p.node,e,o,n,s,l)}return u}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[c]=ro(i.name,o);s[c]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(l=>!!he(l,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(l=>!!he(l,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=tr(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((c,l)=>a[l]===-1||a[l]===c);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){var e,o;let n={};for(let s in t){let a=(o=(e=this._signature)===null||e===void 0?void 0:e.inputs)===null||o===void 0?void 0:o[s];a!=null?n[a.name]=t[s]:n[s]=t[s]}return n}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=tr(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>{var o,n;let s=(n=(o=this._signature)===null||o===void 0?void 0:o.outputs)===null||n===void 0?void 0:n[e];return s!=null?s.name:e},{})}checkOutputs(t){t.forEach(e=>{let[o]=tr(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Ff=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};Cs();var JG="?tfjs-format=file",tU="model.json",Of=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(t,e={},o=Ls){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Ff}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>e.getWeightStream==null?this.loadSync(e):this.loadStreaming(e)):this.loadSync(t)}loadSync(t){let e=this.io.decodeWeights(t.weightData,t.weightSpecs);return this.loadWithWeightMap(t,e)}async loadStreaming(t){if(t.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let e=await xm(t.getWeightStream(),t.weightSpecs);return this.loadWithWeightMap(t,e)}loadWithWeightMap(t,e){this.artifacts=t;let o=this.artifacts.modelTopology,n=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(n=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=n,this.version=`${o.versions.producer}.${o.versions.minConsumer}`,this.executor=new Cp(bp.Instance.transformGraph(o,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(e),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=bp.Instance.transformGraph(t.modelInitializer);this.initializer=new Cp(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=t.initializerSignature}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}addStructuredOutputNames(t){if(this.structuredOutputKeys){let e=t instanceof Wt?[t]:t,o={};return e.forEach((n,s)=>o[this.structuredOutputKeys[s]]=n),o}return t}predict(t,e){let o=this.execute(t,this.outputNodes);return this.addStructuredOutputNames(o)}async predictAsync(t,e){let o=await this.executeAsync(t,this.outputNodes);return this.addStructuredOutputNames(o)}normalizeInputs(t){var e;if(!(t instanceof Wt)&&!Array.isArray(t)){let s=(e=this.signature)===null||e===void 0?void 0:e.inputs;if(s!=null)for(let a in s){let i=s[a];i.resourceId!=null&&(t[a]=this.resourceIdToCapturedInput[i.resourceId])}return t}t=Array.isArray(t)?t:[t];let o=Object.keys(this.resourceIdToCapturedInput).length;if(t.length+o!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-o} non-resource placeholders, while there are ${t.length} input tensors provided.`);let n=0;return this.inputNodes.reduce((s,a)=>{var i,c,l;let u=(l=(c=(i=this.signature)===null||i===void 0?void 0:i.inputs)===null||c===void 0?void 0:c[a])===null||l===void 0?void 0:l.resourceId;return u!=null?s[a]=this.resourceIdToCapturedInput[u]:s[a]=t[n++],s},{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(t){if(this.resourceIdToCapturedInput={},this.initializerSignature){let e=this.initializerSignature.outputs,o=Object.keys(e);for(let n=0;n<o.length;n++){let s=o[n],a=e[s];this.resourceIdToCapturedInput[a.resourceId]=t[n]}}}execute(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&ae(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function k0(r,t={},e=Ls){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=eU(r));let o=new Of(r,t,e);return await o.load(),o}function eU(r){return r.endsWith("/")||(r=r+"/"),`${r}${tU}${JG}`}v();v();v();v();var pc={},Pf={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Ek(r,t){pc[r]=t}function br(r,t){if(!(r in pc)||t!=null){let o=oU(r,t);if(o!==null)pc[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=pc[r];return e==null||e.isContextLost()?(delete pc[r],br(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),pc[r])}function rU(r){if(!F().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function oU(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??rU(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete pc[r]},!1),F().getBool("SOFTWARE_WEBGL_ENABLED")&&(Pf.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Pf)||e.getContext("experimental-webgl",Pf):e.getContext("webgl2",Pf)}v();var Ms;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Ms||(Ms={}));var Ve;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ve||(Ve={}));var _e;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(_e||(_e={}));function mc(r,t){return[t,r]}function $k(r,t){return r*t}function Sp(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function ko(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function Rk(r,t){let[e,o]=ko(r,t);return e*o*4}function Tp(r,t){let e=r,o,n,s,a,i,c,l,u,p,m;return F().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,l=4,u=1,p=e.HALF_FLOAT,m=e.FLOAT,c=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,l=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,c=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:c,downloadUnpackNumChannels:l,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:m}}function ct(r,t){let e=t();return F().getBool("DEBUG")&&nU(r),e}function nU(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+iU(r,t))}var sU=596e-10,aU=65504;function Ak(r){return!!(F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||sU<Math.abs(r)&&Math.abs(r)<aU)}function iU(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Np(r,t){return cn(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function Dk(r,t){let e=cn(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(ct(r,()=>r.shaderSource(e,t)),ct(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function _k(r,t){let e=cn(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(ct(r,()=>r.shaderSource(e,t)),ct(r,()=>r.compileShader(e)),F().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw D0(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var cU=/ERROR: [0-9]+:([0-9]+):/g;function D0(r,t){let e=cU.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((p,m)=>y.rightPad((m+1).toString(),s)+p),i=0;for(let p=0;p<a.length;p++)i=Math.max(a[p].length,i);let c=a.slice(0,o-1),l=a.slice(o-1,o),u=a.slice(o);console.log(c.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(l[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function Fk(r){return cn(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function Ok(r,t){if(ct(r,()=>r.linkProgram(t)),!F().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function Bf(r,t){if(ct(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function Pk(r,t){let e=cn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ct(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),ct(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function Lk(r,t){let e=cn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ct(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),ct(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function Bk(r){return cn(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function Mk(r,t){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function Vk(r){return cn(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function _0(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(ct(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),ct(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),ct(r,()=>r.enableVertexAttribArray(i)),!0)}function lU(r,t,e){pU(r,e),ct(r,()=>r.activeTexture(r.TEXTURE0+e)),ct(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function zk(r,t,e){return cn(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function Wk(r,t,e){return r.getUniformLocation(t,e)}function Gk(r,t,e,o){ct(r,()=>lU(r,t,o)),ct(r,()=>r.uniform1i(e,o))}function Mf(r,t,e){ct(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),ct(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function F0(r,t){ct(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),ct(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function vp(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+uU(r,t))}function uU(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function cn(r,t,e){let o=ct(r,()=>t());if(o==null)throw new Error(e);return o}function pU(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Vs(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function zs(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Ip(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Vs(r),...zs(r)]),t}function Uk(r,t=!1){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=F().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&F().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,c)=>c>=r.length-2?y.nearestLargerEven(r[c]):r[c]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=Vs(r),c=2,l=2;r.length&&([c,l]=zs(r)),n=i*(c/2)*(l/2),s=y.sizeToSquarishShape(n).map(u=>u*2)}else s=y.sizeToSquarishShape(n);return s}function Lf(r){return r%2===0}function fc(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],o=t[t.length-1];if(e===o||Lf(e)&&Lf(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Lf(r[0])&&Lf(t[0])}var $0,R0;function Hk(r){if($0==null){let t=br(r);$0=t.getParameter(t.MAX_TEXTURE_SIZE)}return $0}function Kk(r){if(R0==null){let t=br(r);R0=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,R0)}function qk(r){if(r===0)return 0;let t,e=br(r);return Rr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Rr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Rr(r,t){return r.getExtension(t)!=null}function O0(r){try{if(br(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function jk(r){if(r===0)return!1;let t=br(r);if(r===1){if(!Rr(t,"OES_texture_float"))return!1}else if(!Rr(t,"EXT_color_buffer_float"))return!1;return A0(t)}function Xk(r){if(r===0)return!1;let t=br(r);if(r===1){if(!Rr(t,"OES_texture_float")||!Rr(t,"WEBGL_color_buffer_float"))return!1}else{if(Rr(t,"EXT_color_buffer_float"))return A0(t);let o="EXT_color_buffer_half_float";if(Rr(t,o)){let n=t.getExtension(o);return mU(t,n)}return!1}return A0(t)}function A0(r){let t=Tp(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function mU(r,t){let e=Tp(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function Yk(r){return r!==2?!1:br(r).fenceSync!=null}function Eo(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var ft=F();ft.registerFlag("HAS_WEBGL",()=>ft.getNumber("WEBGL_VERSION")>0);ft.registerFlag("WEBGL_VERSION",()=>O0(2)?2:O0(1)?1:0);ft.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);ft.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>ft.get("WEBGL_VERSION")===2);ft.registerFlag("WEBGL_CPU_FORWARD",()=>!0);ft.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);ft.registerFlag("WEBGL_PACK",()=>ft.getBool("HAS_WEBGL"));ft.registerFlag("WEBGL_PACK_NORMALIZATION",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_CLIP",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_REDUCE",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_LAZILY_UNPACK",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_CONV_IM2COL",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>ft.getBool("WEBGL_PACK"));ft.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>Hk(ft.getNumber("WEBGL_VERSION")));ft.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>Kk(ft.getNumber("WEBGL_VERSION")));ft.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=ft.getNumber("WEBGL_VERSION");return r===0?0:qk(r)});ft.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>ft.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Vo.isMobile());ft.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>jk(ft.getNumber("WEBGL_VERSION")));ft.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>ft.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:ft.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));ft.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>Xk(ft.getNumber("WEBGL_VERSION")));ft.registerFlag("WEBGL_FENCE_API_ENABLED",()=>Yk(ft.getNumber("WEBGL_VERSION")));ft.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>ft.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);ft.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});ft.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Vo.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});ft.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);ft.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);ft.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);ft.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);ft.registerFlag("WEBGL_EXP_CONV",()=>!1);ft.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>ft.getBool("IS_TEST"));ft.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);ft.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);ft.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);ft.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);v();v();function te(){let r,t,e,o,n,s,a,i,c,l;return F().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=F().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",c="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:c,defineRound:l}}v();v();v();function no(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function dc(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function fU(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function Zk(r,t,e="index"){let o=r.map((s,a)=>a),n=fU(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,c=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${c};`}).join("")}function bl(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function wl(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var zf=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:Qk}=I;function Jk(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=Wf(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>dU(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=te(),c=xU(i),l,u,p=wU(i);return t.isPacked?(l=hU(t.logicalShape,a,e.enableShapeUniforms),u=bU(i)):(l=gU(t.logicalShape,a,e.enableShapeUniforms),u=yU(i)),e.packedInputs&&(p+=NU),[p,c,u,n,l,s,e.userCode].join(`
`)}function Sl(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return PU(r,t);case 1:return BU(r,t);case 2:return VU(r,t);case 3:return WU(r,t);case 4:return UU(r,t);case 5:return HU(r);case 6:return KU(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function tE(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return OU(r);case 1:return LU(r,t);case 2:return MU(r,t);case 3:return zU(r,t);default:return GU(r,t)}}function dU(r,t,e=!1,o){let n="";e?n+=tE(r,o):n+=Sl(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=qU(r,t):n+=jU(r,t)),n}function hU(r,t,e){switch(r.length){case 0:return eE();case 1:return vU(r,t,e);case 2:return _U(r,t,e);case 3:return kU(r,t,e);default:return $U(r,t,e)}}function gU(r,t,e){switch(r.length){case 0:return eE();case 1:return IU(r,t,e);case 2:return FU(r,t,e);case 3:return EU(r,t,e);case 4:return RU(r,t,e);case 5:return AU(r,t);case 6:return DU(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function xU(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function yU(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function bU(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function wU(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${CU}
    ${SU}
    ${TU}
  `}var CU=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,SU=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,TU=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,NU=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function eE(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function vU(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function IU(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function kU(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function EU(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${dc(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=no(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function $U(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",c="b, r, c";for(let l=2;l<r.length-1;l++)a*=r[r.length-l-1],i=`
      int b${l} = index / ${a};
      index -= b${l} * ${a};
    `+i,c=`b${l}, `+c;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${c});
    }
  `}function RU(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${dc(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=no(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function AU(r,t){let e=no(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function DU(r,t){let e=no(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function _U(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function FU(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function hc(r){return`offset${r}`}function OU(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=te();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function PU(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=hc(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,c]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${c}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function LU(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=te();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function BU(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Tl(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=hc(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function MU(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],c=te();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${c.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${c.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${l[0]}, ${l[1]}, row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `}function VU(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),c=a;if(c.length<e.length){let m=Nl(r,c),f=["row","col"];return`
      ${Sl(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${vl(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Tl(r)}
      }
    `;let l=s[0],u=s[1],p=hc(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${l}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function zU(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Nl(r,m),g=["b","row","col"];return`
        ${tE(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${vl(g,f)});
        }
      `}let i=te();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let c=a[0],l=a[1],u=Math.ceil(e[2]/2),p=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${l}, ${p}, ${u}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function WU(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:c}=y.squeezeShape(e),l=i;if(l.length<e.length){let g=Nl(r,l),h=["row","col","depth"];return`
        ${Sl(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${vl(h,c)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Tl(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],m=u[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=hc(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function GU(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=te();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,c=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],l=c[0],u=c[1],p=Math.ceil(s[a-1]/2),m=p*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function UU(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:c,keptDims:l}=y.squeezeShape(e);if(c.length<e.length){let b=Nl(r,c),S=["row","col","depth","depth2"];return`
      ${Sl(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${vl(S,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Tl(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=hc(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function HU(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:c,keptDims:l}=y.squeezeShape(t);if(c.length<t.length){let g=Nl(r,c),h=["row","col","depth","depth2","depth3"];return`
      ${Sl(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${vl(h,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Tl(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1];if(f===i&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=hc(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function KU(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let h=Nl(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Sl(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${vl(x,s)});
      }
    `}let a=t[5],i=t[4]*a,c=t[3]*i,l=t[2]*c,u=t[1]*l;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${l}, ${c}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Tl(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${c}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=hc(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${l} + depth * ${c} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Tl(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function qU(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=Qk(r.shapeInfo.logicalShape,t.logicalShape),c=bt(a),l=a-s,u,p=["x","y","z","w","u","v"];s===0?u="":a<2&&i.length>=1?u="coords = 0;":u=i.map(b=>`coords.${p[b+l]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,S)=>`coords.${p[S+l]}`).join(", ");let f="return outputValue;",g=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,S=s-1;i.indexOf(b)>-1&&i.indexOf(S)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(S)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${c} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function jU(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,c=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===c&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=bt(c),u=Qk(r.shapeInfo.logicalShape,t.logicalShape),p=c-i,m,f=["x","y","z","w","u","v"];i===0?m="":c<2&&u.length>=1?m="coords = 0;":m=u.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let d="";return c<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+p]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function bt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Wf(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,c=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:c,uniformShape:c?i:t,keptDims:n}}function Nl(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function vl(r,t){return t.map(e=>r[e]).join(", ")}function oE(r,t,e,o){let n=e.map((u,p)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=Jk(n,a,t),c=_k(r.gl,i),l=r.createProgram(c);return F().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:c,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(l),Object.assign({program:t,fragmentShader:c,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a},P0(r,t,l)))}function P0(r,t,e){let o=[],n=[],s,a,i,c=null,l=null;l=r.getUniformLocation(e,"NAN",!1),F().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(e,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let m={name:p,uniform:r.getUniformLocation(e,p,u),offset:r.getUniformLocation(e,`offset${p}`,u)};t.enableShapeUniforms&&(m.shape=r.getUniformLocation(e,`${p}Shape`,u),m.texShape=r.getUniformLocation(e,`${p}TexShape`,u)),o.push(m)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",u),i=r.getUniformLocation(e,"outShapeStrides",u),a=r.getUniformLocation(e,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(r.getUniformLocation(e,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:c,nanLoc:l,outShapeLocation:s,outShapeStridesLocation:i,outTexShapeLocation:a}}function rE(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,c=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,c))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${c} must match`)})}function nE(r,t,e,o,n){t.program.enableShapeUniforms||(rE(t.inShapeInfos,e),rE([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),F().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let c=0;c<e.length;++c){let l=e[c],{uniform:u,offset:p,shape:m,texShape:f}=t.variablesLocations[c];if(m){let{uniformShape:d}=Wf(t.program.packedInputs,l.shape,l.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(m,new Int32Array(d));break;case 2:r.gl.uniform2iv(m,new Int32Array(d));break;case 3:r.gl.uniform3iv(m,new Int32Array(d));break;case 4:r.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&r.gl.uniform2i(f,l.texData.texShape[0],l.texData.texShape[1]),u!=null){if(l.isUniform){if(y.sizeFromShape(l.shape)<2)r.gl.uniform1f(u,l.uniformValues[0]);else{let d=l.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(u,d)}continue}l.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,l.texData.slice.flatOffset),r.setInputMatrixTexture(l.texData.texture.texture,u,c)}}let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let c=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(c));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(c));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(c));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let c=0;c<t.program.customUniforms.length;++c){let l=t.program.customUniforms[c],u=t.customUniformLocations[c],p=n[c];if(l.type==="float")r.gl.uniform1fv(u,p);else if(l.type==="vec2")r.gl.uniform2fv(u,p);else if(l.type==="vec3")r.gl.uniform3fv(u,p);else if(l.type==="vec4")r.gl.uniform4fv(u,p);else if(l.type==="int")r.gl.uniform1iv(u,p);else if(l.type==="ivec2")r.gl.uniform2iv(u,p);else if(l.type==="ivec3")r.gl.uniform3iv(u,p);else if(l.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${l.type} is not supported yet.`)}r.executeProgram()}function sE(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let c=a.texData.texShape,{useSqueezeShape:l,uniformShape:u,keptDims:p}=Wf(r.packedInputs,a.shape,c),m="",f="",d="";if(u.length===1&&r.packedInputs){let $=[Math.ceil(c[0]/2),Math.ceil(c[1]/2)];m=`${$[0]>1}_${$[1]>1}`}else if(u.length===2&&!r.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let $=y.computeStrides(u);d=`${$[0]===c[1]}_${$[$.length-1]===c[1]}`}let g=a.shape.length,h=u.length===2&&y.arraysEqual(a.shape,c),x=y.sizeFromShape(a.shape)===1,b=I.getBroadcastDims(a.shape,e.shape),S=!r.packedInputs&&g===e.shape.length&&y.arraysEqual(c,e.texData.texShape),T=r.packedInputs||u.length>2?"":`${c[0]>1}_${c[1]>1}`;o+=`${g}_${S}_${l?p:""}_${u.length}_${x}_${b}_${h}_${m}_${f}_${d}_${T}_${i}`}else{let c=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${c}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${F().getNumber("WEBGL_VERSION")}`,s}function zt(r){return F().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Gf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Ms.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=te();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?dc(["r","c","d"],t):no(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var Uf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Ms.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=te();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?dc(["r","c","d"],t):no(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var Hf=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Ve.DOWNLOAD;let e=te();this.outputShape=t,this.userCode=`
      ${zf}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var Kf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ve.DOWNLOAD;let e=te();this.outputShape=t,this.userCode=`
      ${zf}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var ZU={R:0,G:1,B:2,A:3},kp=class{constructor(t,e=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=te();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let a="";for(let i=0;i<o.length;i++){let c=o[i];a+=`
          if(offset == ${i}) {
            result = values[${ZU[c]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?wl():bl(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${a}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var qf=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=te();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let c=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${c}] = values[0];
            } else if (offset == 1) {
              result[${c}] = values[1];
            } else if (offset == 2) {
              result[${c}] = values[2];
            } else {
              result[${c}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?wl():bl(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};v();v();function aE(r){let t=te(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return Dk(r,e)}function iE(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return Pk(r,t)}function cE(r){let t=new Uint16Array([0,1,2,2,1,3]);return Lk(r,t)}function Ep(r,t,e,o,n,s){Mk(t,e);let a=Bk(r),i=r.TEXTURE_2D;return ct(r,()=>r.bindTexture(i,a)),ct(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),ct(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),ct(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),ct(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),F().getNumber("WEBGL_VERSION")===1?ct(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):ct(r,()=>r.texStorage2D(i,1,o,t,e)),ct(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function L0(r){return r.internalFormatFloat}function lE(r,t,e,o){let[n,s]=mc(t,e);return Ep(r,n,s,L0(o),o.textureFormatFloat,r.FLOAT)}function B0(r){return r.internalFormatHalfFloat}function uE(r,t,e,o){let[n,s]=mc(t,e);return Ep(r,n,s,B0(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function M0(r){return r.downloadTextureFormat}function pE(r,t,e,o){let[n,s]=mc(t,e);return Ep(r,n,s,M0(o),r.RGBA,r.UNSIGNED_BYTE)}function V0(r){return r.internalFormatPackedFloat}function mE(r,t,e,o){let[n,s]=ko(t,e);return Ep(r,n,s,V0(o),r.RGBA,r.FLOAT)}function z0(r){return r.internalFormatPackedHalfFloat}function fE(r,t,e,o){let[n,s]=ko(t,e);return Ep(r,n,s,z0(o),r.RGBA,o.textureTypeHalfFloat)}function dE(r,t,e){return ct(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),_0(r,t,"clipSpacePos",e,3,20,0)&&_0(r,t,"uv",e,2,20,12)}function hE(r,t,e,o,n,s){ct(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,c;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,c=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,c=s.internalFormatPackedFloat),a.set(n),F().getNumber("WEBGL_VERSION")===2?ct(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):ct(r,()=>r.texImage2D(r.TEXTURE_2D,0,c,e,o,0,r.RGBA,i,a)),ct(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function gE(r,t,e){ct(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?F().getNumber("WEBGL_VERSION")===2?ct(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):ct(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):F().getNumber("WEBGL_VERSION")===2?ct(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):ct(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),ct(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function xE(r,t,e,o){let n=r.createBuffer();ct(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return ct(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),ct(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),ct(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function yE(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function bE(r,t,e,o){let[n,s]=mc(t,e),a=4,i=new Uint8Array($k(t*e,a));return ct(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function wE(r,t,e,o,n,s,a,i){let c=r,l=new Float32Array(Rk(s,a));return c.bindBuffer(c.PIXEL_PACK_BUFFER,t),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,l),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),l}function CE(r,t,e){let o=new Float32Array(t*e*4);return ct(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Il=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=F().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,Ek(e,t)):this.gl=br(e),t=this.gl,F().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>ct(s,()=>s.createVertexArray()),this.bindVertexArray=a=>ct(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>ct(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>ct(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>ct(t,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>ct(t,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>ct(t,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>ct(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),F().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Np(this.gl,s),Rr(this.gl,a))this.textureHalfFloatExtension=Np(this.gl,a);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Rr(this.gl,n))this.colorBufferHalfFloatExtension=Np(this.gl,n);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Rr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Rr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=iE(this.gl),this.indexBuffer=cE(this.gl),this.framebuffer=Vk(this.gl),this.textureConfig=Tp(this.gl,this.textureHalfFloatExtension)}get debug(){return F().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;ct(t,()=>t.finish()),ct(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),ct(t,()=>t.deleteFramebuffer(this.framebuffer)),ct(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),ct(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),ct(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),lE(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),uE(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),pE(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),gE(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),hE(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),fE(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),mE(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(F0(this.gl,this.framebuffer),this.outputTexture=null),ct(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>bE(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return wE(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return yE(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=xE(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(F().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>CE(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=aE(e));let o=Fk(e);ct(e,()=>e.attachShader(o,this.vertexShader)),ct(e,()=>e.attachShader(o,t)),Ok(e,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&Bf(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;ct(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),dE(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(ct(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&Bf(this.gl,this.program),ct(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?zk(this.gl,t,e):Wk(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),ct(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),Gk(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=ko(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Bf(this.gl,this.program),vp(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}ct(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),ct(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Np(this.gl,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=JU(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in F().platform&&(o=F().platform.setTimeoutCustom.bind(F().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Mf(this.gl,t,this.framebuffer),this.debug&&vp(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Mf(this.gl,this.outputTexture,this.framebuffer),this.debug&&vp(this.gl)):F0(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;Mf(n,t,this.framebuffer),this.debug&&vp(n),this.outputTexture=t,ct(n,()=>n.viewport(0,0,e,o)),ct(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),ct(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function JU(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var yw={};Ft(yw,{addImpl:()=>U0,bincountImpl:()=>$l,bincountReduceImpl:()=>jf,bitwiseAndImpl:()=>H0,castImpl:()=>G0,ceilImpl:()=>K0,concatImpl:()=>Xf,equalImpl:()=>q0,expImpl:()=>X0,expm1Impl:()=>Z0,floorDivImpl:()=>J0,floorImpl:()=>Q0,gatherNdImpl:()=>Yf,gatherV2Impl:()=>Zf,greaterEqualImpl:()=>ew,greaterImpl:()=>tw,lessEqualImpl:()=>ow,lessImpl:()=>rw,linSpaceImpl:()=>Qf,logImpl:()=>nw,maxImpl:()=>Jf,maximumImpl:()=>sw,minimumImpl:()=>aw,multiplyImpl:()=>$p,negImpl:()=>iw,notEqualImpl:()=>cw,prodImpl:()=>lw,raggedGatherImpl:()=>td,raggedRangeImpl:()=>ed,raggedTensorToTensorImpl:()=>rd,rangeImpl:()=>od,rsqrtImpl:()=>pw,scatterImpl:()=>so,sigmoidImpl:()=>QE,simpleAbsImpl:()=>W0,sliceImpl:()=>fw,sparseFillEmptyRowsImpl:()=>nd,sparseReshapeImpl:()=>sd,sparseSegmentReductionImpl:()=>Al,sqrtImpl:()=>e$,squaredDifferenceImpl:()=>dw,staticRegexReplaceImpl:()=>hw,stridedSliceImpl:()=>ad,stringNGramsImpl:()=>id,stringSplitImpl:()=>cd,stringToHashBucketFastImpl:()=>ld,subImpl:()=>xw,tileImpl:()=>ud,topKImpl:()=>pd,transposeImpl:()=>Rl,uniqueImpl:()=>md});v();v();function X(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function W0(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var t4=r=>{let{x:t}=r.inputs,e=r.backend;X(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=W0(n),e.makeOutput(o,t.shape,t.dtype)},SE={kernelName:"Abs",backendName:"cpu",kernelFunc:t4};v();v();function It(r){return(t,e,o,n,s)=>{let a=I.assertAndGetBroadcastShape(t,e),i=a.length,c=y.computeStrides(a),l=y.sizeFromShape(a),u=y.getTypedArrayFromDType(s,l),p=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),g=I.getBroadcastDims(t,a),h=I.getBroadcastDims(e,a);if(g.length+h.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let b=y.indexToLoc(x,i,c),S=b.slice(-p);g.forEach(D=>S[D]=0);let T=y.locToIndex(S,p,f),$=b.slice(-m);h.forEach(D=>$[D]=0);let A=y.locToIndex($,m,d);u[x]=r(o[T],n[A])}return[u,a]}}v();v();v();v();function we(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),c=e.data.get(i.dataId);return c.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var TE={kernelName:aa,backendName:"cpu",kernelFunc:we};function kl(r,t,e="float32"){if(e==="complex64"){let n=kl(r,t,"float32"),s=kl(r,t,"float32");return we({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}v();function ze(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var NE={kernelName:Lo,backendName:"cpu",kernelFunc:ze};v();function Or(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var vE={kernelName:ii,backendName:"cpu",kernelFunc:Or};function G0(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=It((i,c)=>i!==c?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function Pr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return ze({inputs:{x:n},backend:e});let u=kl(e,n.shape,n.dtype),p=Pr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=we({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let u=Or({inputs:{input:n},backend:e}),p=Pr({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!y.hasEncodingLoss(n.dtype,s)){let u=ze({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,c,l]=G0(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,l)}var IE={kernelName:Po,backendName:"cpu",kernelFunc:Pr};function Dt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;X([a,i],r);let l=c.data.get(a.dataId).values,u=c.data.get(i.dataId).values,p=a.dtype==="string"?I.fromUint8ToStringArray(l):l,m=a.dtype==="string"?I.fromUint8ToStringArray(u):u,f=o||a.dtype,[d,g]=t(a.shape,i.shape,p,m,f);return c.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let l=Pr({inputs:{x:a},backend:c,attrs:{dtype:"complex64"}}),u=c.data.get(l.dataId),p=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=c.data.get(p.dataId).values,d=c.data.get(m.dataId).values,g=Pr({inputs:{x:i},backend:c,attrs:{dtype:"complex64"}}),h=c.data.get(g.dataId),x=h.complexTensorInfos.real,b=h.complexTensorInfos.imag,S=c.data.get(x.dataId).values,T=c.data.get(b.dataId).values,[$,A,D]=e(a.shape,i.shape,f,d,S,T),_=c.makeTensorInfo(D,"float32",$),L=c.makeTensorInfo(D,"float32",A),B=we({inputs:{real:_,imag:L},backend:c});return c.disposeIntermediateTensorInfo(l),c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(_),c.disposeIntermediateTensorInfo(L),B}else{let l=c.data.get(a.dataId).values,u=c.data.get(i.dataId).values,p=o||a.dtype,[m,f]=t(a.shape,i.shape,l,u,p);return c.makeTensorInfo(f,p,m)}}}function El(r){return(t,e,o,n,s,a)=>{let i=I.assertAndGetBroadcastShape(t,e),c=y.sizeFromShape(i),l=i.length,u=y.computeStrides(i),p=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c),f=I.getBroadcastDims(t,i),d=I.getBroadcastDims(e,i),g=I.mergeRealAndImagArrays(o,n),h=I.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),S=e.length,T=y.computeStrides(e);if(f.length+d.length===0)for(let $=0;$<p.length;$++){let A=$%g.length,D=$%h.length,_=r(g[A*2],g[A*2+1],h[D*2],h[D*2+1]);p[$]=_.real,m[$]=_.imag}else for(let $=0;$<p.length;$++){let A=y.indexToLoc($,l,u),D=A.slice(-x);f.forEach(W=>D[W]=0);let _=y.locToIndex(D,x,b),L=A.slice(-S);d.forEach(W=>L[W]=0);let B=y.locToIndex(L,S,T),V=r(g[_*2],g[_*2+1],h[B*2],h[B*2+1]);p[$]=V.real,m[$]=V.imag}return[p,m,i]}}var U0=It(((r,t)=>r+t)),e4=El(((r,t,e,o)=>({real:r+e,imag:t+o}))),$o=Dt("Add",U0,e4),kE={kernelName:"Add",backendName:"cpu",kernelFunc:$o};v();function $l(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let c=r[i];if(c<0)throw new Error("Input x must be non-negative!");c>=n||(s>0?a[c]+=t[i]:a[c]+=1)}return a}function jf(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=lt([n,e],t.dtype);for(let i=0;i<n;i++)for(let c=0;c<s;c++){let l=r.get(i,c);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(o?a.set(1,i,l):t.size>0?a.set(a.get(i,l)+t.get(i,c),i,l):a.set(a.get(i,l)+1,i,l))}return a}v();var H0=It(((r,t)=>r&t)),r4=Dt(kn,H0),EE={kernelName:kn,backendName:"cpu",kernelFunc:r4};v();v();function Ee(r){return(t,e,o)=>{let n=y.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}v();function gt(r,t,e){let o=Ee(t);return ar(r,o,e)}function ar(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;X(a,r);let i=s,c=i.data.get(a.dataId).values,l;if(a.dtype==="string"){if(!Array.isArray(c))throw new Error("String tensor's value was not an instance of Array");l=I.fromUint8ToStringArray(c)}else l=c;let u=e||a.dtype,p=t(l,u,n);return i.makeTensorInfo(a.shape,u,p)}}var K0=Ee(r=>Math.ceil(r)),o4=ar(En,K0),$E={kernelName:En,backendName:"cpu",kernelFunc:o4};v();function Xf(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?I.fromUint8ToStringArray(a.vals):a.vals,c=0;for(let l=0;l<a.shape[0];++l){let u=l*t[1]+s;for(let p=0;p<a.shape[1];++p)n[u+p]=i[c++]}s+=a.shape[1]})}return n}v();var q0=It((r,t)=>r===t?1:0),j0=Dt(Dn,q0,null,"bool"),RE={kernelName:Dn,backendName:"cpu",kernelFunc:j0};v();var X0=Ee(r=>Math.exp(r)),Y0=ar("Exp",X0,"float32"),AE={kernelName:"Exp",backendName:"cpu",kernelFunc:Y0};v();var Z0=Ee(r=>Math.expm1(r)),n4=ar(_n,Z0),DE={kernelName:_n,backendName:"cpu",kernelFunc:n4};v();var Q0=Ee(r=>Math.floor(r)),s4=ar(Fn,Q0),_E={kernelName:Fn,backendName:"cpu",kernelFunc:s4};v();var J0=It((r,t)=>Math.floor(r/t)),a4=Dt(On,J0,null,"int32"),FE={kernelName:On,backendName:"cpu",kernelFunc:a4};v();function Yf(r,t,e,o,n,s,a,i,c){let l=lt([o,s],e);for(let u=0;u<o;u++){let p=[],m=0;for(let f=0;f<n;f++){let d=r[u*n+f];m+=d*a[f],p.push(d)}if(m<0||m>=c/s)throw new Error(`Invalid indices: ${p} does not index into ${i}`);for(let f=0;f<s;f++)l.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}v();function Zf(r,t,e){let o=lt(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],c=a[2],l=t.locToIndex([i,c]);a[2]=t.values[l];let u=r.locToIndex(a);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}v();var tw=It((r,t)=>r>t?1:0),i4=Dt(Pn,tw,null,"bool"),OE={kernelName:Pn,backendName:"cpu",kernelFunc:i4};v();var ew=It((r,t)=>r>=t?1:0),c4=Dt(Ln,ew,null,"bool"),PE={kernelName:Ln,backendName:"cpu",kernelFunc:c4};v();var rw=It((r,t)=>r<t?1:0),l4=Dt(zn,rw,null,"bool"),LE={kernelName:zn,backendName:"cpu",kernelFunc:l4};v();var ow=It((r,t)=>r<=t?1:0),u4=Dt(Wn,ow,null,"bool"),BE={kernelName:Wn,backendName:"cpu",kernelFunc:u4};v();function Qf(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}v();var nw=Ee(r=>Math.log(r)),p4=ar("Log",nw),ME={kernelName:"Log",backendName:"cpu",kernelFunc:p4};v();function Jf(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let c=0;c<t;++c){let l=r[a+c];(Number.isNaN(l)||l>i)&&(i=l)}n[s]=i}return n}v();var sw=It(((r,t)=>Math.max(r,t))),m4=Dt(qn,sw),VE={kernelName:qn,backendName:"cpu",kernelFunc:m4};v();var aw=It(((r,t)=>Math.min(r,t))),f4=Dt(jn,aw),zE={kernelName:jn,backendName:"cpu",kernelFunc:f4};v();var $p=It(((r,t)=>r*t)),d4=El(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),gc=Dt(Xn,$p,d4),WE={kernelName:Xn,backendName:"cpu",kernelFunc:gc};v();function iw(r,t,e){let o=y.createScalarValue(-1,e);return $p([],t,o,r,e)}function h4(r){let{inputs:t,backend:e}=r,{x:o}=t;X(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=iw(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var GE={kernelName:"Neg",backendName:"cpu",kernelFunc:h4};v();var cw=It(((r,t)=>r!==t?1:0)),g4=Dt(Yn,cw,null,"bool"),UE={kernelName:Yn,backendName:"cpu",kernelFunc:g4};v();v();v();function Rl(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),c=y.computeStrides(n),l=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let u=0;u<a;++u){let p=y.indexToLoc(u,s,i),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[o[d]];let f=y.locToIndex(m,s,c);l[f]=r[u]}return l}function ee(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;X(n,"transpose");let a=n.shape.length,i=new Array(a);for(let p=0;p<i.length;p++)i[p]=n.shape[s[p]];let c=o.data.get(n.dataId).values,l=Rl(c,n.shape,n.dtype,s,i);return{dataId:o.write(l,i,n.dtype),shape:i,dtype:n.dtype}}var HE={kernelName:Mo,backendName:"cpu",kernelFunc:ee};function lw(r,t,e,o){let[n,s]=I.computeOutAndReduceShapes(r,o),a=pe(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),c=y.sizeFromShape(s);for(let l=0;l<i.length;++l){let u=l*c,p=1;for(let m=0;m<c;++m)p*=e[u+m];i[l]=p}return{outVals:i,outShape:n,outDtype:a}}function x4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;X(n,"prod");let i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=I.getAxesPermutation(c,i),u=c,p=n,m=[];l!=null&&(p=ee({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(p),u=I.getInnerMostAxes(u.length,i));let f=e.data.get(p.dataId).values,{outVals:d,outShape:g,outDtype:h}=lw(p.shape,p.dtype,f,u),x=g;return a&&(x=I.expandShapeToKeepDim(g,c)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,h,d)}var KE={kernelName:ri,backendName:"cpu",kernelFunc:x4};v();function y4(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function b4(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function w4(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);b4(e,o);let c=1;for(let l=0;l<t.length-1;++l){c*=t[l];let u=t[l+1];for(let p=1;p<c+1;++p)i[l].push(p*u)}for(let l=0;l<r.length;++l){let u=r[l],p=r[l]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=i[d],h=g[g.length-1]-f[u];for(let x=u;x<p;++x)i[d].push(f[x+1]+h)}u=f[u],p=f[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:i,valueSlices:n,numValues:s}}function C4(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function qE(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function S4(r,t,e,o,n,s){let a=qE(t,2)[1],i=qE(s,2)[1],c=0;for(let l of e)for(let u=l[0];u<l[1];++u){for(let p=0;p<o;++p)n[c*i+p]=r[u*a+p];++c}}function T4(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,c=i===0?0:i/t[0];return S4(r,t,o,c,a,s),[a,s]}function td(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let c=t[0][0]-1;if(y4(s,a,c),o.length===0)throw new Error("params.rank must be nonzero");let l=o[0],{outSplits:u,valueSlices:p,numValues:m}=w4(s,a,r,l),f=C4(u),d=T4(e,o,n,p,m);return[f,d[0],d[1]]}v();var jE=2147483647;function ed(r,t,e,o,n,s,a){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let i=t.length===0,c=n.length===0,l=a.length===0,u=[];i||u.push(t[0]),c||u.push(n[0]),l||u.push(a[0]);for(let h=1;h<u.length;++h)if(u[h]!==u[h-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],m=y.getArrayFromDType("int32",p+1);m[0]=0;for(let h=0;h<p;++h){let x=i?r[0]:r[h],b=c?o[0]:o[h],S=l?s[0]:s[h];if(S===0)throw new Error("Requires delta != 0");let T;if(S>0&&b<x||S<0&&b>x)T=0;else if(T=Math.ceil(Math.abs((b-x)/S)),T>jE)throw new Error(`Requires ((limit - start) / delta) <= ${jE}`);m[h+1]=m[h]+T}let f=m[p],d=y.getArrayFromDType(e,f),g=0;for(let h=0;h<p;++h){let x=m[h+1]-m[h],b=i?r[0]:r[h],S=l?s[0]:s[h];for(let T=0;T<x;++T)d[g++]=b,b+=S}return[m,d]}v();var Lr=I.RowPartitionType,uw=class r{constructor(t,e,o,n,s,a,i,c,l,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=c,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=I.getRowPartitionTypesHelper(u),this.raggedRank=I.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===Lr.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===Lr.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case Lr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case Lr.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${Lr[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return YE(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;I.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=I.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let c=t[i+1]-t[i],l=Math.min(n,c),u=e[i];u===-1&&(l=0);for(let p=0;p<l;++p)a.push(u),u+=o;for(let p=0;p<c-l;++p)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,c=t[0];if(c>=e.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${e.length}`);let l=e[c];a.push(l);for(let u=1;u<s;++u){let p=t[u];if(p===c)l>=0&&(++i,i<n?l+=o:l=-1);else{if(i=0,c=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);l=e[p]}a.push(l)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case Lr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case Lr.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${Lr[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case Lr.FIRST_DIM_SIZE:return t[0];case Lr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case Lr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${Lr[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let c=n.length-2;c>=0;--c)n[c]=n[c+1]*o[c+1];let s=YE(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let c=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let l=1;l<=this.raggedRank;++l)c=this.calculateOutputIndex(l-1,c,n[l],o[l]);this.setOutput(this.raggedRank,c,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let c=y.sizeFromShape(i),l=e.length,u=this.defaultValue;if(u.length!==c&&u.length!==1){let d=this.defaultValueShape;Ct(()=>{let g=z(u,d);u=jo(g,i).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=l;++d){let g=d<l?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(p*c),x=a.subarray(m*c),b=(f-m)*c;XE(x,h,b)}if(d>=l){let h=o.length;g=Math.floor(h/c)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*c,g*c).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*c);XE(h,u,c),++f}g<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function XE(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function YE(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function rd(r,t,e,o,n,s,a,i,c,l){return new uw(r,t,e,o,n,s,a,i,c,l).compute()}v();function od(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),c=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),c[0]=r;for(let l=1;l<c.length;l++)c[l]=c[l-1]+e;return c}v();var pw=Ee(r=>1/Math.sqrt(r)),N4=ar(es,pw),ZE={kernelName:es,backendName:"cpu",kernelFunc:N4};v();function so(r,t,e,o,n,s,a,i,c,l){let u=[o/n,n],p=r.values,m=t.values;if(o===0)return lt(e,t.dtype);let f=c instanceof Ot?c:lt(u,t.dtype);typeof c=="string"||typeof c=="number"?f.values.fill(c):typeof c=="boolean"&&f.values.fill(+c);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let b=p[d*a+x];g.push(b),h+=b*i[x]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)l?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}v();var QE=Ee(r=>1/(1+Math.exp(-r))),mw=gt(ss,r=>1/(1+Math.exp(-r))),JE={kernelName:ss,backendName:"cpu",kernelFunc:mw};v();function fw(r,t,e,o,n){let s=be.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let p=be.computeFlatOffset(t,i);return n==="string"?r.slice(p,p+a):r.subarray(p,p+a)}let c=n==="string"?I.fromUint8ToStringArray(r):r,l=lt(o,n,c),u=lt(e,n);for(let p=0;p<u.size;++p){let m=u.indexToLoc(p),f=m.map((d,g)=>d+t[g]);u.set(l.get(...f),...m)}return n==="string"?I.fromStringArrayToUint8(u.values):u.values}function Br(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;X(n,"slice");let[i,c]=be.parseSliceParams(n,s,a);be.assertParamsValid(n,i,c);let l=e.data.get(n.dataId).values,u=fw(l,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,u)}var t$={kernelName:gi,backendName:"cpu",kernelFunc:Br};v();function nd(r,t,e,o,n,s,a){let i=t[0],c=s[0],l=new Array(c),u=new Array(i),p=t[1];if(c===0){if(i!==0)throw new Error(I.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let h=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[h,[0,p],x,l,u]}let m=!0,f=0,d=new Array(c).fill(0);for(let h=0;h<i;++h){let x=r[h*p];if(x<0)throw new Error(I.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=c)throw new Error(I.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,c));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<c;++h){let x=d[h]===0;l[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=o;for(let b=0;b<i;++b)u[b]=b;return[h,[i,p],x,l,u]}else{let h=d[c-1],x=y.getArrayFromDType(e,h*p),b=y.getArrayFromDType(n,h),S=new Array(c).fill(0);for(let T=0;T<i;++T){let $=r[T*p],A=S[$],D=($===0?0:d[$-1])+A;S[$]++;for(let _=0;_<p;++_)x[D*p+_]=r[T*p+_];b[D]=o[T],u[T]=D}for(let T=0;T<c;++T)if(S[T]===0){let A=T===0?0:d[T-1];x[A*p+0]=T;for(let D=1;D<p;++D)x[A*p+D]=0;b[A]=a}return[x,[h,p],b,l,u]}}v();function sd(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,c=[],l=1,u=-1;for(let h=0;h<i;++h){let x=n[h];if(x===-1){if(u!==-1)throw new Error(I.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,h));u=h,c.push(1)}else{if(x<0)throw new Error(I.getSparseReshapeNegativeOutputDimErrorMessage(h,x));l*=x,c.push(x)}}if(u!==-1){if(l<=0)throw new Error(I.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/l);if(l*h!==s)throw new Error(I.getSparseReshapeInputOutputMultipleErrorMessage(o,c));c[u]=h}if(y.sizeFromShape(c)!==s)throw new Error(I.getSparseReshapeInputOutputMismatchErrorMessage(o,c));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*o[h+1]}let d=[];if(i>0){d[i-1]=1;for(let h=i-2;h>=0;--h)d[h]=d[h+1]*c[h+1]}let g=y.getArrayFromDType(e,a*i);for(let h=0;h<a;++h){let x=0;for(let b=0;b<m;++b)x+=r[h*m+b]*f[b];for(let b=0;b<i;++b)g[h*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[g,[a,i],c]}v();function Al(r,t,e,o,n,s=!1,a=0){let i=o.length,c=[t[0],r.length/t[0]],l=c[1],p=i>0?n[i-1]+1:0;if(p<0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((S,T)=>S*T,1),d=y.getArrayFromDType(e,f);if(i===0)return p>0&&d.fill(a),[d,m];if(p<=0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,b=n[g];for(;;){let S=0;if(h<i){if(S=n[h],b===S){++h;continue}if(b>=S)throw new Error(I.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=p)throw new Error(I.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,p));b>x&&d.fill(a,x*l,b*l);for(let T=g;T<h;++T){let $=o[T];if($<0||$>=c[0])throw new Error(I.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(T,o[T],c[0]));for(let A=0;A<l;A++)d[b*l+A]+=r[$*l+A]}if(s)for(let T=0;T<l;T++)d[b*l+T]/=h-g;if(g=h,++h,x=b+1,b=S,h>i)break}return x<p&&d.fill(a,x*l,p*l),[d,m]}v();var e$=Ee(r=>Math.sqrt(r)),v4=gt(is,r=>Math.sqrt(r)),r$={kernelName:is,backendName:"cpu",kernelFunc:v4};v();var dw=It(((r,t)=>{let e=r-t;return e*e})),I4=Dt(cs,dw),o$={kernelName:cs,backendName:"cpu",kernelFunc:I4};v();var hw=Ee((r,t)=>{let{pattern:e,replaceGlobal:o,rewrite:n}=t;return r.replace(new RegExp(e,o?"g":""),n)}),k4=ar(ls,hw),n$={kernelName:ls,backendName:"cpu",kernelFunc:k4};v();function ad(r,t,e,o){let n=lt(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let c=0;c<i.length;c++)i[c]=a[c]*e[c]+o[c];n.set(t.get(...i),...a)}return n}v();var gw=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let c=this.getPadWidth(a),l=Math.max(0,c-i),u=Math.max(0,c-(s-(i+1))),p=a-(l+u),m=e+(l>0?0:i-c),f=0;f+=l*this.leftPad.length;for(let b=0;b<p;++b)f+=t[m+b].length;f+=u*this.rightPad.length;let d=l+u+p-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let g=o[n+i],h=0,x=b=>b.forEach(S=>g[h++]=S);for(let b=0;b<l;++b)x(this.leftPad),x(this.separator);for(let b=0;b<p-1;++b)x(t[m+b]),x(this.separator);if(p>0){x(t[m+p-1]);for(let b=0;b<u;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<u-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let c=e[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let l=1;l<n;++l){let u=e[l]>=c;if(u=u&&e[l]<=o,!u)throw new Error(`Invalid split value ${e[l]}, must be in [${c}, ${o}]`);c=e[l]}if(c!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${c}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let c=new Array(o);for(let l=0;l<=s;++l)a[l]=0;return[c,a]}a[0]=0;for(let c=1;c<=s;++c){let l=e[c]-e[c-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(l,p)}),this.preserveShort&&l>0&&u===0&&(u=1),a[c]=a[c-1]+u}let i=new Array(a[s]);for(let c=0;c<s;++c){let l=e[c],u=a[c];if(this.nGramWidths.forEach(p=>{let m=e[c+1]-e[c],f=this.getNumNGrams(m,p);this.createNGrams(t,l,i,u,f,p),u+=f}),this.preserveShort&&u===a[c]){let p=e[c+1]-e[c];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,l,i,u,1,m)}}return[i,a]}};function id(r,t,e,o,n,s,a,i){return new gw(e,o,n,s,a,i).compute(r,t)}v();function E4(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function cd(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;E4(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let c=y.getArrayFromDType("int32",s*2),l=new Array(s),u=[o,a],p=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)c[p*2]=m,c[p*2+1]=f,l[p]=n[p],++p;return[c,l,u]}v();function ld(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}v();var xw=It(((r,t)=>r-t)),$4=El(((r,t,e,o)=>({real:r-e,imag:t-o}))),Rp=Dt("Sub",xw,$4),s$={kernelName:"Sub",backendName:"cpu",kernelFunc:Rp};v();function ud(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=lt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let c=0;c<a.length;c++)a[c]=s[c]%r.shape[c];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}v();var Ap=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function a$(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,c=t-e+1,l=Math.log(i),u=.5*Math.exp(2*l/3),p=.5*Math.sqrt(l*u*(i-u)/i)*Math.sign(c-i/2),m=Math.max(e,Math.floor(t-c*u/i+p)),f=Math.min(o,Math.floor(t+(i-c)*u/i+p));a$(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),Ap(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;Ap(r[s],n)<0;)s=s+1;for(;Ap(r[a],n)>0;)a=a-1}Ap(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function pd(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],c=y.getTypedArrayFromDType(e,a*o),l=y.getTypedArrayFromDType("int32",a*o);for(let p=0;p<a;p++){let m=p*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,S)=>d[S]={value:b,index:S}),o<d.length&&(a$(d,o),d=d.slice(0,o)),n&&d.sort(Ap);let g=p*o,h=c.subarray(g,g+o),x=l.subarray(g,g+o);for(let b=0;b<o;b++)h[b]=d[b].value,x[b]=d[b].index}let u=t.slice();return u[u.length-1]=o,[lt(u,e,c),lt(u,"int32",l)]}v();function md(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a=new Map,i=new Int32Array(e[n]),c=new Ot(s,o,r),l=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let g;if(u)g=r[d].toString();else{let x=[];for(let b=0;b<s[0];b++)for(let S=0;S<s[2];S++)x.push(c.get(b,d,S));g=x.join(",")}let h=a.get(g);if(h!=null)i[d]=h;else{let x=a.size;a.set(g,x),i[d]=x,l.push(d)}}let p=s.slice();p[1]=a.size;let m=new Ot(p,o);l.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(c.get(h,d,x),h,g,x)});let f=e.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:i$,bincountImpl:fd,bincountReduceImpl:c$,bitwiseAndImpl:l$,castImpl:u$,ceilImpl:p$,concatImpl:m$,equalImpl:f$,expImpl:d$,expm1Impl:h$,floorImpl:g$,gatherNdImpl:x$,gatherV2Impl:y$,greaterImpl:b$,greaterEqualImpl:w$,lessImpl:C$,lessEqualImpl:S$,linSpaceImpl:T$,logImpl:N$,maxImpl:v$,maximumImpl:I$,minimumImpl:k$,multiplyImpl:E$,negImpl:$$,notEqualImpl:R$,prodImpl:A$,raggedGatherImpl:D$,raggedRangeImpl:_$,raggedTensorToTensorImpl:F$,rangeImpl:O$,rsqrtImpl:P$,scatterImpl:L$,sigmoidImpl:B$,simpleAbsImpl:dd,sliceImpl:M$,sparseFillEmptyRowsImpl:V$,sparseReshapeImpl:z$,sparseSegmentReductionImpl:hd,sqrtImpl:W$,staticRegexReplaceImpl:G$,stridedSliceImpl:U$,stringNGramsImpl:H$,stringSplitImpl:K$,stringToHashBucketFastImpl:q$,subImpl:j$,tileImpl:X$,topKImpl:Y$,transposeImpl:xc,uniqueImpl:Z$}=yw;function bw(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function ie(r,t){return t===1?[r]:bw(r,t)}function Q$(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var gd=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=zt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=ie("rc",this.rank),o=bt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Dl=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${R4(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?wl():bl(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function R4(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?Zk(["r","c","d"],"inputShape"):no(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}v();var xd=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,o){let n=t2(e,o),s=e2(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=J$(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let c=this.freeTextures[s].pop();return this.usedTextures[s].push(c),c}let i;return n===_e.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===_e.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===_e.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===_e.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===_e.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=t2(o,n),a=e2(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=J$(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),c=F().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");c!==-1&&this._numBytesAllocated>c?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let l=this.usedTextures[a],u=l&&l.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l[u]=l[l.length-1],l.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function A4(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function J$(r,t,e,o,n){let s=D4(t,o),a;if(n){let[c,l]=ko(r[0],r[1]);a=c*l}else{let[c,l]=mc(r[0],r[1]);a=c*l}let i=A4(e,s);return a*i}function D4(r,t){switch(r){case _e.PACKED_2X2_FLOAT32:return V0(t);case _e.PACKED_2X2_FLOAT16:return z0(t);case _e.UNPACKED_FLOAT32:return L0(t);case _e.UNPACKED_FLOAT16:return B0(t);case _e.PACKED_4X1_UNSIGNED_BYTE:return M0(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function _4(r){return F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?_e.PACKED_2X2_FLOAT32:_e.UNPACKED_FLOAT32:r?_e.PACKED_2X2_FLOAT16:_e.UNPACKED_FLOAT16}function t2(r,t){if(r===Ve.UPLOAD)return _e.PACKED_2X2_FLOAT32;if(r===Ve.RENDER||r==null)return _4(t);if(r===Ve.DOWNLOAD||r===Ve.PIXELS)return _e.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function e2(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Fe=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},xe="if (isnan(x)) return x;",r2="return x;",ww="return abs(x);";var o2="return (x >= 0.0) ? x : (exp(x) - 1.0);",n2=xe+`
  return (x < 0.0) ? 0.0 : x;
`,s2=xe+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Ro="return x;",a2="return 1.0 / (1.0 + exp(-1.0 * x));";var c2="return x;",l2=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,u2=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,p2=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,m2="return 1.0 / (1.0 + exp(-1.0 * x));",ir=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var yd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let e=t.length,o=ie("rc",e),n=bt(e),s=Q$(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var O4=De.whereImpl,P4=1e-7,L4=1e-4,bd={};function B4(r){return r in bd||(bd[r]={}),bd[r]}var M4=F().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),V4=600;function z4(){return F().global.screen==null?1024:F().global.screen.height*F().global.screen.width*window.devicePixelRatio*V4/1024/1024}var Dp=class r extends co{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!F().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Il)e=t;else{let o=br(F().getNumber("WEBGL_VERSION"),t);e=new Il(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=br(F().getNumber("WEBGL_VERSION"));e=new Il(o),this.binaryCache=B4(F().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new xd(this.gpgpu),this.numMBBeforeWarning=z4(),this.texData=new xn(this,kr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,o,n,s,a){let i=this.makeTensorInfo(e,o),c=this.texData.get(i.dataId);c.isPacked=!1,c.texture={texture:t,texShape:[n,s]},c.texShape=[n,s];let l=Ip(e),u=new kp(l,!1,a),p=this.runWebGLProgram(u,[i],o,[[n,s]]);return p.shape=e,c.texture=null,this.disposeIntermediateTensorInfo(i),p.dataId}write(t,e,o){if((F().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||F().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Ve.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(F().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Ve.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:c}=e;if(a!=null){let m;c?m=new ir(i,Ro):m=new Fe(i,Ro);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let l=this.activeTimers!=null,u;l&&(u=y.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=I.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=y.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:c}=e;if(s!=null){let d;c?d=new ir(n,Ro):d=new Fe(n,Ro);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(F().getBool("DEBUG")&&!F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&F().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,u;if(a!=="complex64"&&F().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);l=this.gpgpu.createBufferFromTexture(d.texture.texture,...Sp(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),g=d[0],h=d[1];p=I.mergeRealAndImagArrays(g,h)}else if(l==null)p=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(l,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),l!=null){let d=this.gpgpu.gl;ct(d,()=>d.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&kr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:c,texture:l}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;c?f=new ir(s,Ro):f=new Fe(s,Ro);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=kr().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return lt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return lt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!Ak(o))throw F().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Sp(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=F().getBool("WEBGL_PACK")&&n===!0,i=a?Ip(e):e,c=a?new Kf(i):new Hf(i),l=this.runWebGLProgram(c,[{shape:i,dtype:o,dataId:t}],"float32"),u=this.texData.get(l.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),p}timerAvailable(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(c=>c.query)).filter(c=>c!=null),a=y.flatten(this.activeTimers.map(c=>c.name)).filter(c=>c!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let c=await Promise.all(s);i.kernelMs=y.sum(c),i.getExtraProfileInfo=()=>c.map((l,u)=>({name:a[u],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),c=i&&i.origDataId||t,l=this.dataRefCount.get(c);l>1?this.dataRefCount.set(c,l-1):(this.dataRefCount.delete(c),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=M4){return F().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){I.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return O4(t.shape,e)}packedUnaryOp(t,e,o){let n=new ir(t.shape,e),s=this.compileAndRun(n,[t],o);return kr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=dd(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(F().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,ww,t.dtype);let e=new Fe(t.shape,ww),o=this.compileAndRun(e,[t]);return kr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return kr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new yd(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new gd(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Vs(t.shape),...zs(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Vs(e),...zs(e)],a=new Dl(s,o),i=!0,c=[o],l=this.runWebGLProgram(a,[n],t.dtype,c,i);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=Ip(s),c;n?c=new Uf(i):c=new Gf(i);let l=!0,u=[e??Sp(i)],p=this.runWebGLProgram(c,[{shape:i,dtype:a,dataId:t}],a,u,l,e);return{dtype:a,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),c=this.texData.get(i.dataId);if(t.packedOutput&&(c.isPacked=!0),t.outPackingScheme===Ms.DENSE){let x=a??Sp(t.outputShape);c.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(c.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return c.values=y.getTypedArrayFromDType(i.dtype,0),i;let l=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=F().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),l.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!fc(b.shape,x.shape)){let S=x,T=x.shape;x.shape=b.shape,x=this.packedReshape(x,T),l.push(x),b=this.texData.get(x.dataId),S.shape=T}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let p={shape:i.shape,texData:c,isUniform:!1},m=sE(t,u,p),f=this.getAndSaveBinary(m,()=>oE(this.gpgpu,t,u,p)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),F().get("ENGINE_COMPILE_ONLY")||nE(this.gpgpu,f,u,p,n),l.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=F().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=y.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!F().getBool("WEBGL_LAZILY_UNPACK")&&c.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(F().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=Ct(()=>{if(!F().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=F().getBool("DEBUG");F().set("DEBUG",!1);let e=this.abs(ht(1e-8)).dataSync()[0];if(F().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?P4:L4}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:c}=e;if(a!=null)return;let l=this.activeTimers!=null,u;l&&(u=y.now());let p=e.texShape;if(p==null&&(p=Uk(o,c),e.texShape=p),s!=null){let m=Ip(o),f,d=p[1],g=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(c||!h)&&([d,g]=ko(p[0],p[1])),c?f=new qf(m,h):f=new kp(m,h);let x=h?[g,d]:p,b=this.makeTensorInfo(x,n),S=this.texData.get(b.dataId);h?S.usage=Ve.PIXELS:S.usage=Ve.UPLOAD,S.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,g,s);let T=[[g,d]],A=this.runWebGLProgram(f,[b],n,T,!0),D=this.texData.get(A.dataId);e.texShape=D.texShape,e.isPacked=D.isPacked,e.usage=D.usage,F().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(e.texture=D.texture,e.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(b),l&&(this.uploadWaitMs+=y.now()-u)}else{let m=this.acquireTexture(p,i,n,c);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return e!=null&&(o.values=W4(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await gf(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(D0(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:i,outTexShapeLocation:c}=P0(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=a,t.outShapeStridesLocation=i,t.outTexShapeLocation=c}}createTensorFromGPUData(t,e,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:a,channels:i}=t,c=kr().backend;if(!c.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let l=c.writeTexture(n,e,o,s,a,i);return kr().makeTensorFromDataId(l,e,o,c)}};Dp.nextDataId=0;function W4(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}Vo.isBrowser()&&du("webgl",()=>new Dp,2);v();v();v();v();v();var _l=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var cr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};v();var Cr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var wr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=I.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=zt(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${bt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let c=ie("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};v();v();function ce(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var f2={kernelName:Lo,backendName:"webgl",kernelFunc:ce};function lr(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=ce({inputs:{x:o},backend:e}),c=ce({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:c},s}var d2={kernelName:aa,backendName:"webgl",kernelFunc:lr};v();var Cw="return (a < 0.) ? b * a : a;",Sw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function G4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new wr(Sw,n.shape,a.shape):new cr(Cw,n.shape,a.shape),c=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),c}var h2={kernelName:La,backendName:"webgl",kernelFunc:G4};v();var Tw="return (a < 0.) ? b * a : a;",Nw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function U4(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new wr(Nw,o.shape,n.shape):new cr(Tw,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var g2={kernelName:ei,backendName:"webgl",kernelFunc:U4};var Mr="if (isnan(x)) return x;";function pt({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,c=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let p=i.texData.get(a.dataId),m=e(p.values,c);return i.makeTensorInfo(a.shape,c,m)}let l=F().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return l?u=new ir(a.shape,t):u=new Fe(a.shape,r),i.runWebGLProgram(u,[a],c)}}function Mt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:c,b:l}=a,u=i;if(o&&c.dtype==="complex64"){let d=u.texData.get(c.dataId),g=u.texData.get(l.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(S=>{let[T,$]=S,A={dataId:T.dataId,dtype:T.dtype,shape:c.shape},D={dataId:$.dataId,dtype:$.dtype,shape:l.shape},_=new cr(r,c.shape,l.shape);return u.runWebGLProgram(_,[A,D],pe(T.dtype,$.dtype))}),b=lr({inputs:{real:h,imag:x},backend:u});return u.disposeIntermediateTensorInfo(h),u.disposeIntermediateTensorInfo(x),b}let p=s||pe(c.dtype,l.dtype);if((c.dtype==="string"||l.dtype==="string"||u.shouldExecuteOnCPU([c,l]))&&n!=null){let d=u.texData.get(c.dataId).values,g=u.texData.get(l.dataId).values,h=c.dtype==="string"?I.fromUint8ToStringArray(d):d,x=c.dtype==="string"?I.fromUint8ToStringArray(g):g,[b,S]=n(c.shape,l.shape,h,x,p),T=u.makeTensorInfo(S,p),$=u.texData.get(T.dataId);return $.values=b,T}let m=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new wr(t,c.shape,l.shape,e):f=new cr(r,c.shape,l.shape),u.runWebGLProgram(f,[c,l],p)}}function ln(r,t=!1){if(r==="linear")return t?c2:r2;if(r==="relu")return t?u2:n2;if(r==="elu")return t?l2:o2;if(r==="relu6")return t?p2:s2;if(r==="prelu")return t?Nw:Tw;if(r==="leakyrelu")return t?Sw:Cw;if(r==="sigmoid")return t?m2:a2;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Fl=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,c=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=zt(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";i&&(c?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:h=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),c&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let S="rc.x",T="rc.x";t[0]<e[0]?S=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(T=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${S};
        int batchB = ${T};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};v();v();var vw={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},_p=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var x2="return a * b;";function Fp(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=I.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),l=new _p(vw.REAL,o.shape,n.shape),u=new _p(vw.IMAG,o.shape,n.shape),p=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:c.complexTensorInfos.real.dataId,dtype:c.complexTensorInfos.real.dtype,shape:n.shape},{dataId:c.complexTensorInfos.imag.dataId,dtype:c.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=lr({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),[l,u]=E$(o.shape,n.shape,i.values,c.values,s),p=e.makeTensorInfo(u,s),m=e.texData.get(p.dataId);return m.values=l,p}let a;return F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new wr(x2,o.shape,n.shape):a=new cr(x2,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var y2={kernelName:Xn,backendName:"webgl",kernelFunc:Fp};v();function b2(r,t,e){let o=[Vs(r.shape),...zs(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Vs(t),...zs(t)],a=new Dl(s,o),i=!0,c=[o],l=e.runWebGLProgram(a,[n],r.dtype,c,i);return{dataId:l.dataId,shape:t,dtype:l.dtype}}function J(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),c=y.inferFromImplicitShape(s,i),l=y.sizeFromShape(c);y.assert(i===l,()=>`The new shape (${c}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let u=a.texData.get(n.dataId);return u.isPacked&&!fc(n.shape,c)&&!(u.texture!==null&&fc(u.shape,c))?b2(n,c,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:c,dtype:n.dtype})}var w2={kernelName:ci,backendName:"webgl",kernelFunc:J};v();v();v();v();var Op=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,c=o%4,l="sumValue += dot(values, ones);";if(e!=null){let p=1/e;l=`sumValue += dot(values * ${y.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}};var wd=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",c="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",c="min"):e==="max"&&(i="-1.0 / 1e-20",c="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let u=Math.floor(o/4)*4,p=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${c}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${c}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function K4(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=I.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Sr(r,t,e,o){let n=K4(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:c,outSize:l}=n[a],u,p;e==="mean"?u=a===0?new Op({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l},i):new Op({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l}):u=new wd({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:l},e),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}v();var Cd=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=bt(this.rank),s=q4(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function q4(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Sd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=bt(this.rank),s=bw("rc",this.rank),a=new Array(this.rank);for(let u=0;u<e.length;u++)a[e[u]]=s[u];let i=`vec2(${a.slice(-2).join()})`,c=`++${s[this.rank-1]} < ${o[this.rank-1]}`,l=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${c}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${l};
        if(${c}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}};function Ws(r,t,e){let o=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Sd(r.shape,t):new Cd(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function C2(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,c=I.getAxesPermutation(i,s),l=c!=null,u=r;l&&(u=Ws(r,c,o),i=I.getInnerMostAxes(i.length,s)),I.assertAxesAreInnerMostDims("sum",i,s);let[p,m]=I.computeOutAndReduceShapes(u.shape,i),f=p;e&&(f=I.expandShapeToKeepDim(p,a));let d=y.sizeFromShape(m),h=y.sizeFromShape(r.shape)/d,x=J({inputs:{x:u},attrs:{shape:[h,d]},backend:o}),b=xs(r.dtype),S=Sr(x,b,"sum",o),T=J({inputs:{x:S},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(S),l&&o.disposeIntermediateTensorInfo(u),T}function yc(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return C2(n,s,a,e)}var S2={kernelName:"Sum",backendName:"webgl",kernelFunc:yc};v();function qt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,c=new Array(i);for(let u=0;u<c.length;u++)c[u]=n.shape[s[u]];let l;if(a.shouldExecuteOnCPU([n])){let p=a.texData.get(n.dataId).values,m=xc(p,n.shape,n.dtype,s,c);l=a.makeTensorInfo(c,n.dtype);let f=a.texData.get(l.dataId);f.values=m}else l=Ws(n,s,a);return l}var T2={kernelName:Mo,backendName:"webgl",kernelFunc:qt};var Iw=1e3;function bc({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:c=null}){let l=r.shape.length,u=t.shape.length,p=e?r.shape[l-2]:r.shape[l-1],m=o?t.shape[u-1]:t.shape[u-2],f=e?r.shape[l-1]:r.shape[l-2],d=o?t.shape[u-2]:t.shape[u-1],g=r.shape.slice(0,-2),h=t.shape.slice(0,-2),x=y.sizeFromShape(g),b=y.sizeFromShape(h),T=Yr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let $=e?[x,p,f]:[x,f,p],A=o?[b,d,m]:[b,m,d],D=J({inputs:{x:r},backend:n,attrs:{shape:$}}),_=J({inputs:{x:t},backend:n,attrs:{shape:A}}),L=[D,_],B=Math.max(x,b),V=e?D.shape[1]:D.shape[2],W=s!=null,G=a!=null,K=c==="leakyrelu",H=c!=null?ln(c,!0):null,Y=W||G||K||H!=null,Z;if((f===1||d===1)&&V>Iw&&Y===!1){let Q=D,et=_;e&&(Q=qt({inputs:{x:D},backend:n,attrs:{perm:[0,2,1]}}),L.push(Q)),o&&(et=qt({inputs:{x:_},backend:n,attrs:{perm:[0,2,1]}}),L.push(et));let rt=d!==1,st=d===1,ot=Q;rt&&(ot=J({inputs:{x:Q},backend:n,attrs:{shape:[B,V,1]}}),L.push(ot));let it=d===1?2:1,nt=et;st&&(nt=J({inputs:{x:et},backend:n,attrs:{shape:[B,1,V]}}),L.push(nt));let ut=Fp({inputs:{a:ot,b:nt},backend:n});Z=yc({inputs:{x:ut},backend:n,attrs:{axis:it,keepDims:!0}}),L.push(ut)}else{let Q=pe(r.dtype,t.dtype),et=new Fl($,A,[B,f,d],e,o,W,H,G,K),rt=[D,_];if(s!=null&&rt.push(s),G&&rt.push(a),K){let st=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));rt.push(st),L.push(st)}Z=n.runWebGLProgram(et,rt,Q)}let j=J({inputs:{x:Z},backend:n,attrs:{shape:T}});L.push(Z);for(let Q of L)n.disposeIntermediateTensorInfo(Q);return j}function j4(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=o;return bc({a:n,b:s,transposeA:c,transposeB:l,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:p,activation:u})}var N2={kernelName:ms,backendName:"webgl",kernelFunc:j4};v();var v2="return abs(x);";function X4(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=dd(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new ir(o.shape,v2):n=new Fe(o.shape,v2),e.runWebGLProgram(n,[o],o.dtype)}var I2={kernelName:"Abs",backendName:"webgl",kernelFunc:X4};v();var Y4=xe+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,Z4=pt({opSnippet:Y4}),k2={kernelName:wn,backendName:"webgl",kernelFunc:Z4};v();var Q4=xe+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,J4=pt({opSnippet:Q4}),E2={kernelName:Cn,backendName:"webgl",kernelFunc:J4};v();var $2="return a + b;",tH=Mt({opSnippet:$2,packedOpSnippet:$2,supportsComplex:!0,cpuKernelImpl:i$}),R2={kernelName:"Add",backendName:"webgl",kernelFunc:tH};v();var Td=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Nd=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function vd(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return ce({inputs:{x:o[0]},backend:e});if(o.length>F().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let c=Math.floor(o.length/2),l=vd({inputs:o.slice(0,c),backend:e}),u=vd({inputs:o.slice(c),backend:e});return vd({inputs:[l,u],backend:e})}let n=o.map(c=>c.dtype).reduce((c,l)=>pe(c,l)),s=o.map(c=>c.shape),i=F().getBool("WEBGL_PACK")?new Nd(o[0].shape,s):new Td(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var A2={kernelName:Zs,backendName:"webgl",kernelFunc:vd};v();function eH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=I.getAxesPermutation(l,i),p=n;u!=null&&(p=qt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=I.getInnerMostAxes(l.length,i)),I.assertAxesAreInnerMostDims("all",l,i);let[m,f]=I.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),g=J({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Sr(g,g.dtype,"all",e),x;if(a){let b=I.expandShapeToKeepDim(m,c);x=J({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var D2={kernelName:"All",backendName:"webgl",kernelFunc:eH};v();function rH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=I.getAxesPermutation(l,i),p=n;u!=null&&(p=qt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=I.getInnerMostAxes(l.length,i)),I.assertAxesAreInnerMostDims("any",l,i);let[m,f]=I.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),g=J({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Sr(g,g.dtype,"any",e),x;if(a){let b=I.expandShapeToKeepDim(m,c);x=J({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var _2={kernelName:"Any",backendName:"webgl",kernelFunc:rH};v();v();var Id=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",c=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${c};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};v();var kd=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,c=i.length,l=bt(c),u=ie("coords",c),p,m;if(a===1){m=c+1;let _=bt(m);p=`
        ${_} sourceLocR = ${_}(${u.join()}, 0);
        ++${u[c-1]};
        ${_} sourceLocG = ${_}(${u.join()}, 0);
        ++${u[c-2]};
        ${_} sourceLocA = ${_}(${u.join()}, 0);
        --${u[c-1]};
        ${_} sourceLocB = ${_}(${u.join()}, 0);
        --${u[c-2]};`}else m=c,p=`
        ${l} sourceLocR = coords;
        ++${u[c-1]};
        ${l} sourceLocG = coords;
        ++${u[c-2]};
        ${l} sourceLocA = coords;
        --${u[c-1]};
        ${l} sourceLocB = coords;
        --${u[c-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(_=>"int "+_),h=ie("sourceLocR",m-1).concat("inIdx.r"),x=ie("sourceLocG",m-1).concat("inIdx.g"),b=ie("sourceLocB",m-1).concat("inIdx.b"),S=ie("sourceLocA",m-1).concat("inIdx.a"),T=o==="max"?"greaterThan":"lessThan",$=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${S.join()})));`,A=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${S.join()}) : 0.)`,D=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${D}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${u[c-1]} < ${i[c-1]-1};
        bool hasNextRow = ${u[c-2]} < ${i[c-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${T}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function F2(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=I.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},c=new Id(i,e,o==null),l=[t];o!=null&&l.push(o);let u=r.runWebGLProgram(c,l,"int32");if(u.shape[1]===1)return u;let p=F2(r,t,e,u);return r.disposeIntermediateTensorInfo(u),p}function O2(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=I.computeOptimalWindowSize(s),i=new kd(n,a,e,o==null),c=o==null?[t]:[t,o],l=r.runWebGLProgram(i,c,"int32");if(l.shape.length===t.shape.length){let u=O2(r,t,e,l);return r.disposeIntermediateTensorInfo(l),u}return l}function Ed(r,t,e,o){let n=[e];if(I.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!F().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,c=t;i&&(c=r.unpackTensor(t),s.push(c));let[l,u]=I.computeOutAndReduceShapes(c.shape,n),p=y.sizeFromShape(u),m=J({inputs:{x:c},backend:r,attrs:{shape:[-1,p]}});s.push(m);let f=F2(r,m,o);s.push(f);let d=J({inputs:{x:f},backend:r,attrs:{shape:l}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return O2(r,t,o)}function oH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=I.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=qt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=I.getInnerMostAxes(a.length,c.shape.length)),I.assertAxesAreInnerMostDims("argMax",[a[0]],c.shape.length);let u=Ed(e,c,a[0],"max");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var P2={kernelName:Qs,backendName:"webgl",kernelFunc:oH};v();function nH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=I.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=qt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=I.getInnerMostAxes(a.length,c.shape.length)),I.assertAxesAreInnerMostDims("argMin",[a[0]],c.shape.length);let u=Ed(e,c,a[0],"min");return l.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var L2={kernelName:Js,backendName:"webgl",kernelFunc:nH};v();var sH=xe+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,aH=pt({opSnippet:sH}),B2={kernelName:Sn,backendName:"webgl",kernelFunc:aH};v();var iH=xe+"return log(x + sqrt(x * x + 1.0));",cH=pt({opSnippet:iH}),M2={kernelName:Tn,backendName:"webgl",kernelFunc:cH};v();var lH=xe+`
  return atan(x);
`,uH=pt({opSnippet:lH}),V2={kernelName:Nn,backendName:"webgl",kernelFunc:uH};v();var pH=_l+`
  return atan(a, b);
`,mH=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Cr+`
  return result;
`,fH=Mt({opSnippet:pH,packedOpSnippet:mH}),z2={kernelName:In,backendName:"webgl",kernelFunc:fH};v();var dH=xe+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,hH=pt({opSnippet:dH}),W2={kernelName:vn,backendName:"webgl",kernelFunc:hH};v();var ao=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,c=t.strideWidth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(g||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${c});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",T=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(T="avgValue / max(count, 1.0)");let $=Math.floor(a/4)*4,A=a%4,D=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${c});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${D}
          }

          int xC = xCCorner + ${$};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${D}
          }
        }
        setOutput(${T});
      }
    `}},Gs=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,c=t.strideHeight,l=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let S=e==="avg",T="0.0";if(S||(T="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${c}, ${l});
        const ivec3 pads = ivec3(${h}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",A=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(A="avgValue / max(count, 1.0)");let D=Math.floor(a/4)*4,_=a%4,L=`
      if (${S}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${c}, ${l});
      const ivec3 pads = ivec3(${h}, ${x}, ${b});
      const float initializationValue = ${T};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${T});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${D}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${L}
            }

            int xC = xCCorner + ${D};
            if (${_===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${_===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${_===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${L}
            }
          }
        }
        setOutput(${A});
      }
    `}};function gH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Eo(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(I.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=I.computePool2DInfo(n.shape,s,a,l,i,c);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return ce({inputs:{x:n},backend:e});let p=new ao(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var G2={kernelName:ta,backendName:"webgl",kernelFunc:gH};v();function xH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,a,u,i,c,l),m=new Gs(p,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var U2={kernelName:ea,backendName:"webgl",kernelFunc:xH};v();var $d=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterHeight,l=t.effectiveFilterWidth,u=c-1-t.padInfo.top,p=l-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${c};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Rd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=p-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function yH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:l,dimRoundingMode:u}=o,p=[1,1,1],m=I.computePool3DInfo(a.shape,i,c,p,l,u),f=new Rd(m);return e.runWebGLProgram(f,[n],a.dtype)}var H2={kernelName:Xl,backendName:"webgl",kernelFunc:yH};v();function bH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;Eo([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:l}=o,u=I.computePool2DInfo(a.shape,i,c,1,l),p=new $d(u);return e.runWebGLProgram(p,[n],a.dtype)}var K2={kernelName:jl,backendName:"webgl",kernelFunc:bH};v();function wH(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return bc({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var q2={kernelName:ra,backendName:"webgl",kernelFunc:wH};v();v();var Ad=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="1.0";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${c};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};v();var Dd=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="vec4(1.0)";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${c};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var CH=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:c}=e;c==null&&(c=.001);let l=[o,n,s],u=null;a!=null&&(u=a.shape,l.push(a));let p=null;i!=null&&(p=i.shape,l.push(i));let m=F().getBool("WEBGL_PACK_NORMALIZATION")?new Dd(o.shape,n.shape,s.shape,u,p,c):new Ad(o.shape,n.shape,s.shape,u,p,c);return t.runWebGLProgram(m,l,l[0].dtype)},j2={kernelName:Da,backendName:"webgl",kernelFunc:CH};v();v();var _d=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=bt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=SH(this.rank),n,s=t.map((a,i)=>`sourceLoc.${kw[i]} = start[${i}] + coords.${kw[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},kw=["x","y","z","w","u","v"];function SH(r){if(r===1)return"sourceLoc";if(r<=6)return kw.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Fd=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=bt(this.rank),o=ie("coords",this.rank),n=ie("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,c=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${c}
        setOutput(result);
      }
    `}};function TH(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=be.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let c=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,c+1),s}function io(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,c]=be.parseSliceParams(n,s,a);if(be.assertParamsValid(n,i,c),y.sizeFromShape(c)===0)return e.makeTensorInfo(c,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),m=M$(p.values,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),u=be.isSliceContinous(n.shape,i,c);if(l||!u){let p=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Fd(c):new _d(c),m=[i];return e.runWebGLProgram(p,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),TH(n,i,c,e)}var X2={kernelName:gi,backendName:"webgl",kernelFunc:io};var NH=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,S)=>b*S),c=I.getReshaped(n.shape,s,i),l=I.getPermuted(c.length,s.length),u=I.getReshapedPermuted(n.shape,s,i),p=I.getSliceBeginCoords(a,s.length),m=I.getSliceSize(u,a,s.length),f=[],d=J({inputs:{x:n},backend:e,attrs:{shape:c}}),g=qt({inputs:{x:d},backend:e,attrs:{perm:l}}),h=J({inputs:{x:g},backend:e,attrs:{shape:u}}),x=io({inputs:{x:h},backend:e,attrs:{begin:p,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},Y2={kernelName:oa,backendName:"webgl",kernelFunc:NH};v();function vH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),c=e.readSync(s.dataId),l=fd(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var Z2={kernelName:na,backendName:"webgl",kernelFunc:vH};v();var IH=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,kH=`
  return float(int(a.r) & int(b.r));
`;function EH(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=F().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([o,n])||a===1){let c=e.texData.get(o.dataId).values,l=e.texData.get(n.dataId).values,[u,p]=l$(o.shape,n.shape,c,l,o.dtype),m=e.makeTensorInfo(p,o.dtype),f=e.texData.get(m.dataId);return f.values=u,m}let i;return s?i=new wr(IH,o.shape,n.shape,!1):i=new cr(kH,o.shape,n.shape),e.runWebGLProgram(i,[o,n],o.dtype)}var Q2={kernelName:kn,backendName:"webgl",kernelFunc:EH};v();function $H(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=I.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var J2={kernelName:sa,backendName:"webgl",kernelFunc:$H};v();v();v();var RH="return float(a != b);",Ew=Mt({opSnippet:RH,cpuKernelImpl:R$,dtype:"bool"}),tR={kernelName:Yn,backendName:"webgl",kernelFunc:Ew};v();function un(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return ce({inputs:{x:n.complexTensorInfos.real},backend:e})}var eR={kernelName:ii,backendName:"webgl",kernelFunc:un};var AH="return float(int(x));";function rR(r,t){let e=new Fe(r.shape,AH),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function $w(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return ce({inputs:{x:n},backend:e});let a=$r(n.shape),i=$w({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),c=lr({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),c}if(n.dtype==="complex64"){let a=un({inputs:{input:n},backend:e}),i=$w({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=ce({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,c,l]=u$(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,l)}if(s==="int32")return rR(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),c=Ew({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),c}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var oR={kernelName:Po,backendName:"webgl",kernelFunc:$w};v();var nR="return ceil(x);",DH=pt({opSnippet:nR,packedOpSnippet:nR,cpuKernelImpl:p$}),sR={kernelName:En,backendName:"webgl",kernelFunc:DH};v();var Od=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Pd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function _H(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;F().getBool("WEBGL_PACK_CLIP")?i=new Pd(n.shape):i=new Od(n.shape);let c=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,c)}var aR={kernelName:$n,backendName:"webgl",kernelFunc:_H};v();var Ld=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function iR(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function FH(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new Ld(o.shape),a=[iR(o,n.complexTensorInfos.real),iR(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var cR={kernelName:ia,backendName:"webgl",kernelFunc:FH};v();v();v();var Bd=class{constructor(t){this.outputShape=[],this.outputShape=I.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};v();var Vd=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=I.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=bt(n),a=ie("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let c=new Array(t.length-1);c[0]=t[0][e];for(let g=1;g<c.length;g++)c[g]=c[g-1]+t[g][e];let l=i[e],u=i.slice(-2),p=i.join(),m=`if (${l} < ${c[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let g=1;g<c.length;g++){let h=c[g-1];m+=`
        if (${l} < ${c[g]}  && ${l} >= ${c[g-1]}) {
          return getChannel(
            getT${g}(${Md(i,l,h)}),
            vec2(${Md(u,l,h)}));
        }`}let f=c.length,d=c[c.length-1];m+=`
        return getChannel(
          getT${f}(${Md(i,l,d)}),
          vec2(${Md(u,l,d)}));`,this.userCode=`
      float getValue(${i.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Md(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}v();function wc(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return ce({inputs:{x:n.complexTensorInfos.imag},backend:e})}var lR={kernelName:Pa,backendName:"webgl",kernelFunc:wc};function Ol(r,t,e){let o=r[0].dtype;if(o==="complex64"){let f=r.map(b=>un({inputs:{input:b},backend:e})),d=r.map(b=>wc({inputs:{input:b},backend:e})),g=Ol(f,t,e),h=Ol(d,t,e),x=lr({inputs:{real:g,imag:h},backend:e});return f.forEach(b=>e.disposeIntermediateTensorInfo(b)),d.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),x}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let f=r.map(T=>{let A=[-1,y.sizeFromShape(T.shape.slice(t))];return J({inputs:{x:T},backend:e,attrs:{shape:A}})}),d=f.map(T=>({vals:e.readSync(T.dataId),shape:T.shape})),g=I.computeOutShape(f.map(T=>T.shape),1),h=f[0].shape[0]===1,x=m$(d,g,o,h),b=I.computeOutShape(r.map(T=>T.shape),t),S=e.makeTensorInfo(b,o,x);return f.forEach(T=>e.disposeIntermediateTensorInfo(T)),S}let s=r.filter(f=>y.sizeFromShape(f.shape)>0),a=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=a?new Fe(r[0].shape,Ro):new ir(r[0].shape,Ro);return e.runWebGLProgram(f,r,o)}let i=F().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>i){let f=[];for(let g=0;g<s.length;g+=i){let h=s.slice(g,g+i);f.push(Ol(h,t,e))}let d=Ol(f,t,e);for(let g of f)e.disposeIntermediateTensorInfo(g);return d}if(a){let f=new Vd(s.map(d=>d.shape),t);return e.runWebGLProgram(f,s,o)}let{tensors2D:c,outShape:l}=OH(s,t,e),u=new Bd(c.map(f=>f.shape)),p=e.runWebGLProgram(u,c,o);c.forEach(f=>e.disposeIntermediateTensorInfo(f));let m=J({inputs:{x:p},attrs:{shape:l},backend:e});return e.disposeIntermediateTensorInfo(p),m}function OH(r,t,e){let o=I.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>J({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function Rw(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(l=>l.shape);I.assertParamsConsistent(a,s);let i=I.computeOutShape(t.map(l=>l.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(l=>y.sizeFromShape(l.shape)>0);return c.length===1?ce({inputs:{x:c[0]},backend:e}):Ol(c,s,e)}var uR={kernelName:ca,backendName:"webgl",kernelFunc:Rw};v();var Pl=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,c=t.strideHeight,l=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,b=h?2:3,S=h?3:1,T="",$="";o&&(n?T=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?T=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:T=`
          float activation(float x) {
            ${o}
          }
        `,$="result = activation(result);");let A=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${T}

      const ivec2 strides = ivec2(${c}, ${l});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${S}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${$}
        setOutput(result);
      }
    `}},zd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${c};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};v();var Ll=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,c=t.dilationWidth,l=t.filterHeight,u=t.filterWidth,p=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<u;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<u;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*c};
           `,i===1){if(x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,c===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let b=a%2===0?y.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,c>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};v();var Wd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let{dataFormat:o}=e,n=te(),s=o==="channelsLast",a=s?1:2,i=s?2:3,c=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)l+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${c}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}};function Gd(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function Ud({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let c=r.shape,l=o.texData.get(r.dataId),u=e.inChannels,p=c[0]*c[1]*c[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let T=Gd(s.shape,f);T!=null&&(s=J({inputs:{x:s},backend:o,attrs:{shape:T}}),x.push(s))}if(n!=null){let T=Gd(n.shape,f);T!=null&&(n=J({inputs:{x:n},backend:o,attrs:{shape:T}}),x.push(n))}if(!((p===1||m===1)&&u>Iw)&&l.isPacked&&f&&l.texture!=null&&c[2]%2!==0&&y.arraysEqual(l.shape.slice(-3),c.slice(-3))){let T=c[0]*c[1]*(c[2]+1),$={dataId:r.dataId,shape:[1,T,e.inChannels],dtype:r.dtype},A=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,y.assert(fc(l.shape,$.shape),()=>`packed reshape ${l.shape} to ${$.shape} isn't free`);let D=J({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(D);let _=bc({a:$,b:D,backend:o,transposeA:d,transposeB:g,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),L=o.texData.get(_.dataId);y.assert(L.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=A,L.shape=e.outShape,h=ce({inputs:{x:_},backend:o}),h.shape=e.outShape,x.push(_)}else{let T=e.outHeight*e.outWidth,$=J({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,T,e.inChannels]:[e.batchSize,e.inChannels,T]}}),A=J({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),D=bc({a:f?$:A,b:f?A:$,transposeA:!f,transposeB:g,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});h=J({inputs:{x:D},backend:o,attrs:{shape:e.outShape}}),x.push($),x.push(A),x.push(D)}for(let T of x)o.disposeIntermediateTensorInfo(T);return h}function Hd({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:c,filterHeight:l,inChannels:u,outWidth:p,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=c*l*u,h=m*p,x=[e.batchSize,g,h],b=!0,S=!1,T=[];if(s!=null){let j=Gd(s.shape,d);j!=null&&(s=J({inputs:{x:s},backend:o,attrs:{shape:j}}),T.push(s))}if(n!=null){let j=Gd(n.shape,d);j!=null&&(n=J({inputs:{x:n},backend:o,attrs:{shape:j}}),T.push(n))}let $=J({inputs:{x:t},backend:o,attrs:{shape:[1,g,y.sizeFromShape(t.shape)/g]}});T.push($);let A=new Wd(x,e),D=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],_=o.runWebGLProgram(A,[r],"float32",D),L=J({inputs:{x:_},backend:o,attrs:{shape:x}});T.push(_),T.push(L);let B=n!=null,V=s!=null,W=i==="leakyrelu",G=i?ln(i,!0):null,K=new Fl(d?L.shape:$.shape,d?$.shape:L.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],b,S,B,G,V,W),H=d?[L,$]:[$,L];if(n&&H.push(n),V&&H.push(s),W){let j=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));H.push(j),T.push(j)}let Y=o.runWebGLProgram(K,H,"float32"),Z=J({inputs:{x:Y},backend:o,attrs:{shape:e.outShape}});T.push(Y);for(let j of T)o.disposeIntermediateTensorInfo(j);return Z}function PH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:l,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(c),m=I.computeConv2DInfo(n.shape,s.shape,a,l,i,u,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=Ud({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&p==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let g=new Ll(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",h)}else if(F().getBool("WEBGL_CONV_IM2COL"))f=Hd({x:n,filter:s,convInfo:m,backend:e});else{let g=new Pl(m);f=e.runWebGLProgram(g,[n,s],"float32")}let d=J({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var pR={kernelName:la,backendName:"webgl",kernelFunc:PH};v();var Kd=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},qd=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,c=o-1-t.padInfo.left,l=a?1:2,u=a?2:3,p=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},jd=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Xd=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=e-1-t.padInfo.front,l=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${l}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function LH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:l,filterShape:u}=o,p=I.convertConv2DDataFormat(c),m=I.computeConv2DInfo(n.shape,u,a,1,i,l,!1,p),f=new Kd(m);return e.runWebGLProgram(f,[n,s],"float32")}var mR={kernelName:ua,backendName:"webgl",kernelFunc:LH};v();var Yd=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=zt(this.outputShape.length);let e=t.filterHeight,o=t.filterWidth,n=e-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function BH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:l,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(l),m=I.computeConv2DInfo(a,s.shape,i,1,c,u,!1,p);if(F().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new Yd(m);return e.runWebGLProgram(d,[n,s],"float32",f)}else{let f=new qd(m);return e.runWebGLProgram(f,[n,s],"float32")}}var fR={kernelName:pa,backendName:"webgl",kernelFunc:BH};v();function MH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,l=I.computeConv3DInfo(n.shape,s.shape,a,c,i),u=new zd(l);return e.runWebGLProgram(u,[n,s],"float32")}var dR={kernelName:ma,backendName:"webgl",kernelFunc:MH};v();function VH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o,l=I.computeConv3DInfo(n.shape,c,a,1,i),u=new jd(l);return e.runWebGLProgram(u,[n,s],"float32")}var hR={kernelName:Yl,backendName:"webgl",kernelFunc:VH};v();function zH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o,l=I.computeConv3DInfo(c,s.shape,i,1,a),u=new Xd(l);return e.runWebGLProgram(u,[n,s],"float32")}var gR={kernelName:fa,backendName:"webgl",kernelFunc:zH};v();var WH=Mr+`
  return cos(x);
`,GH=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Cr}
  return result;
`,UH=pt({opSnippet:WH,packedOpSnippet:GH}),xR={kernelName:"Cos",backendName:"webgl",kernelFunc:UH};v();var HH=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,KH=pt({opSnippet:HH}),yR={kernelName:Rn,backendName:"webgl",kernelFunc:KH};v();var Zd=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,c,l]=t,[u]=e,[p,m]=o;this.outputShape=[u,p,m,l];let f=n==="bilinear"?1:0,[d,g]=[`${i-1}.0`,`${c-1}.0`],[h,x,b]=p>1?[`${(i-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[S,T,$]=m>1?[`${(c-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${S});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${T};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var qH=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:l}=o,u=new Zd(n.shape,s.shape,i,c,l);return e.runWebGLProgram(u,[n,s,a],"float32")},bR={kernelName:xa,backendName:"webgl",kernelFunc:qH};v();var Cc;(function(r){r.Prod="*",r.Sum="+"})(Cc||(Cc={}));var Pp=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===Cc.Prod?"1.0":"0.0",i=o?a:`getX(${wR(s,"coords",this.op)})`,c=this.outputShape[this.outputShape.length-1],l="",u="";o?(l=n?`end != ${c-1}`:"end != 0",u=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${c}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${bt(s)} coords = getOutputCoords();
        int end = ${CR(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${u};
          ${CR(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${wR(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function wR(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function CR(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}v();function Qd(r,t,e,o,n,s){let a=t.shape.length,i=I.getAxesPermutation([o],a),c=t;i!=null&&(c=qt({inputs:{x:t},backend:e,attrs:{perm:i}}));let l=I.getInnerMostAxes(1,a)[0];if(l!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=c.shape[l],p=ce({inputs:{x:c},backend:e});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new Pp(r,c.shape,!1,s),d=[[m]],g=p;p=e.runWebGLProgram(f,[p],p.dtype,d),e.disposeIntermediateTensorInfo(g)}if(n){let m=new Pp(r,c.shape,n,s),f=p;p=e.runWebGLProgram(m,[p],p.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=I.getUndoAxesPermutation(i),f=qt({inputs:{x:p},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(c),f}return p}function jH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Qd(Cc.Prod,n,e,s,a,i)}var SR={kernelName:ha,backendName:"webgl",kernelFunc:jH};v();function XH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Qd(Cc.Sum,n,e,s,a,i)}var TR={kernelName:ga,backendName:"webgl",kernelFunc:XH};v();function YH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=fd(c,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=c$(c,l,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var NR={kernelName:ya,backendName:"webgl",kernelFunc:YH};v();var Jd=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function ZH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],c=a==="NHWC"?n.shape[1]:n.shape[2],l=a==="NHWC"?n.shape[2]:n.shape[3],u=a==="NHWC"?n.shape[3]:n.shape[1],p=c*s,m=l*s,f=u/(s*s),d=a==="NHWC"?[i,p,m,f]:[i,f,p,m],g=new Jd(d,s,a);return e.runWebGLProgram(g,[n],n.dtype)}var vR={kernelName:ba,backendName:"webgl",kernelFunc:ZH};v();var Bl=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,c=t.outChannels/t.inChannels,l="",u="";o&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:l=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${c};
        int q = d2 - d1 * ${c};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};v();var Ml=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,c=t.strideWidth,l=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*l};
          `,c===1){if(b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,l===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<p)){let S=i%2===0?y.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${S};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):S===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${S};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<p&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<p&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<p&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function QH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:l}=o,u=c;u==null&&(u=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(a,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let p=I.computeConv2DInfo(n.shape,s.shape,a,u,i,l,!0),m;F().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new Ml(p):m=new Bl(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var IR={kernelName:wa,backendName:"webgl",kernelFunc:QH};v();var th=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},eh=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,c=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${c}; dm++) {
              int d2 = d1 * ${c} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function JH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,filterShape:u}=o,p=I.computeConv2DInfo(n.shape,u,a,i,c,l,!0),m=new th(p);return e.runWebGLProgram(m,[n,s],"float32")}var kR={kernelName:Ca,backendName:"webgl",kernelFunc:JH};v();function tK(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,inputShape:u}=o,p=I.computeConv2DInfo(u,s.shape,a,i,c,l,!0),m=new eh(p);return e.runWebGLProgram(m,[n,s],"float32")}var ER={kernelName:Sa,backendName:"webgl",kernelFunc:tK};v();var rh=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function eK(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=J({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new rh(s),c=e.runWebGLProgram(i,[a],a.dtype),l=J({inputs:{x:c},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),l}var $R={kernelName:Ta,backendName:"webgl",kernelFunc:eK};v();var oh=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:c,dilationHeight:l,dilationWidth:u}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${c}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function rK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,l=I.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",c),u,p=new oh(l);u=e.runWebGLProgram(p,[n,s],"float32");let m=J({inputs:{x:u},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(u),m}var RR={kernelName:Na,backendName:"webgl",kernelFunc:rK};v();function oK(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(a.length,c,s);let{path:l,steps:u}=I.getEinsumComputePath(i,c),p=u.length,m=null,f=a.length,d=[];for(let g=0;g<p;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:b}=I.getEinsumPermutation(f,c[h]),S;I.isIdentityPermutation(x)?S=s[h]:(S=qt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(S));let T=S.shape.slice();for(let $=0;$<b.length;++$)T.splice(b[$],0,1);y.arraysEqual(S.shape,T)||(S=J({inputs:{x:S},backend:e,attrs:{shape:T}}),d.push(S)),m===null?m=S:(m=Fp({inputs:{a:S,b:m},backend:e}),d.push(m))}g<p-1&&(l[g]>=0&&(m=yc({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var AR={kernelName:va,backendName:"webgl",kernelFunc:oK};v();var nK="return (x >= 0.0) ? x : (exp(x) - 1.0);",sK=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,aK=pt({opSnippet:nK,packedOpSnippet:sK}),DR={kernelName:"Elu",backendName:"webgl",kernelFunc:aK};v();var iK="return (b >= 0.0) ? a : a * (b + 1.0);",cK=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,lK=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new wr(cK,o.shape,n.shape):new cr(iK,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},_R={kernelName:Zl,backendName:"webgl",kernelFunc:lK};v();var uK=`
  return vec4(equal(a, b));
`,pK="return float(a == b);",mK=Mt({opSnippet:pK,packedOpSnippet:uK,dtype:"bool",cpuKernelImpl:f$}),FR={kernelName:Dn,backendName:"webgl",kernelFunc:mK};v();var fK=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${I.ERF_P};
  float a1 = ${I.ERF_A1};
  float a2 = ${I.ERF_A2};
  float a3 = ${I.ERF_A3};
  float a4 = ${I.ERF_A4};
  float a5 = ${I.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,dK=pt({opSnippet:fK}),OR={kernelName:"Erf",backendName:"webgl",kernelFunc:dK};v();var hK=Mr+`
  return exp(x);
`,gK=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Aw=pt({opSnippet:hK,packedOpSnippet:gK,cpuKernelImpl:d$,dtype:"float32"}),PR={kernelName:"Exp",backendName:"webgl",kernelFunc:Aw};v();function nh(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),c=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+n+1),i.splice(c,0,1),J({inputs:{x:s},backend:o,attrs:{shape:i}})}var LR={kernelName:$a,backendName:"webgl",kernelFunc:nh};v();var BR="return exp(x) - 1.0;",xK=pt({opSnippet:BR,packedOpSnippet:BR,cpuKernelImpl:h$}),MR={kernelName:_n,backendName:"webgl",kernelFunc:xK};v();v();var Lp=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function sh(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=J({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),c=i.shape,l=new Lp("real",c,t),u=new Lp("imag",c,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:c},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:c}],m=e.runWebGLProgram(l,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),d=lr({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=J({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),g}function yK(r){let{inputs:t,backend:e}=r,{input:o}=t;return sh(o,!1,e)}var VR={kernelName:"FFT",backendName:"webgl",kernelFunc:yK};v();var ah=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function pn(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new ah(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var zR={kernelName:Ra,backendName:"webgl",kernelFunc:pn};v();var ih=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var WR={kernelName:Aa,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new ih(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};v();var GR="return floor(x);",bK=pt({opSnippet:GR,packedOpSnippet:GR,cpuKernelImpl:g$}),UR={kernelName:Fn,backendName:"webgl",kernelFunc:bK};v();var wK=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,CK=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,SK=Mt({opSnippet:wK,packedOpSnippet:CK,dtype:"int32"}),HR={kernelName:On,backendName:"webgl",kernelFunc:SK};v();v();var ch=class{constructor(t){this.variableNames=["A"];let e=te(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var lh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=te(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var KR={kernelName:Mc,backendName:"webgl",kernelFunc:TK},Vl,Dw=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function TK(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[c,l]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[l,c],p=[l,c,s];if(i||a){let g=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Vl==null||g!==Dw)&&(Dw=g,Vl=document.createElement("canvas").getContext("2d",{willReadFrequently:Dw})),Vl.canvas.width=c,Vl.canvas.height=l,Vl.drawImage(n,0,0,c,l),n=Vl.canvas}let m=e.makeTensorInfo(u,"int32");e.texData.get(m.dataId).usage=Ve.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=F().getBool("WEBGL_PACK")?new lh(p):new ch(p),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}v();function NK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=I.convertConv2DDataFormat(u),h=I.computeConv2DInfo(n.shape,s.shape,c,p,l,m,!1,g),x,b=[],S=a!=null,T=i!=null,$=f==="leakyrelu",A=()=>{let _=[n,s],L=(B,V)=>{if(V==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let W=J({inputs:{x:B},backend:e,attrs:{shape:[B.shape[0],1,1]}});return b.push(W),W}return B};if(S&&_.push(L(a,u)),T&&_.push(L(i,u)),$){let B=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));_.push(B),b.push(B)}return _};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=Ud({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let _=f?ln(f,!0):null,L=new Ll(h,S,_,T,$),B=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],V=A();x=e.runWebGLProgram(L,V,"float32",B)}else if(F().getBool("WEBGL_CONV_IM2COL"))x=Hd({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let _=f?ln(f,!1):null,L=new Pl(h,S,_,T,$),B=A();x=e.runWebGLProgram(L,B,"float32")}let D=J({inputs:{x},backend:e,attrs:{shape:h.outShape}});return b.push(x),b.forEach(_=>e.disposeIntermediateTensorInfo(_)),D}var qR={kernelName:fs,backendName:"webgl",kernelFunc:NK};v();function vK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dilations:u,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=o,d=[],g=u;g==null&&(g=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(c,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${g}'`);let h=I.computeConv2DInfo(n.shape,s.shape,c,g,l,p,!0),x=F().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,b=m?ln(m,x):null,S=[n,s],T=a!=null,$=i!=null,A=m==="leakyrelu";if(T&&S.push(a),$&&S.push(i),A){let B=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));S.push(B),d.push(B)}let D;x?D=new Ml(h,T,b,$,A):D=new Bl(h,T,b,$,A);let _=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],L=e.runWebGLProgram(D,S,"float32",_);return d.forEach(B=>e.disposeIntermediateTensorInfo(B)),L}var jR={kernelName:ds,backendName:"webgl",kernelFunc:vK};v();var uh=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=bt(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function IK(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[c,l,u,p]=I.prepareAndValidate(o,n),m=J({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),f=J({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),S=x$(x,b,o.dtype,l,a,u,p,o.shape,i);return e.makeTensorInfo(c,o.dtype,S.values)}let d=new uh(a,p,[l,u],o.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=J({inputs:{x:g},backend:e,attrs:{shape:c}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var XR={kernelName:Fa,backendName:"webgl",kernelFunc:IK};v();var ph=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=bt(this.rank),n=kK(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function kK(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function _w(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,c=y.parseAxisParam(a,n.shape)[0];if(F().get("DEBUG")){let b=e.readSync(s.dataId),S=n.shape[c];for(let T=0;T<b.length;++T){let $=b[T];y.assert($<=S-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${S-1}]`)}}let l=I.segment_util.collectGatherOpShapeInfo(n,s,c,i),u=y.sizeFromShape(s.shape),p=[],m=J({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=J({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,u/l.batchSize]}});p.push(m),p.push(f);let d=[l.batchSize,l.outerSize,u/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),S=e.bufferSync(m),T=y$(S,b,d);return p.forEach($=>e.disposeIntermediateTensorInfo($)),e.makeTensorInfo(l.outputShape,T.dtype,T.values)}let g=new ph(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);p.push(h);let x=J({inputs:{x:h},backend:e,attrs:{shape:l.outputShape}});return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var YR={kernelName:_a,backendName:"webgl",kernelFunc:_w};v();var EK="return float(a > b);",$K=`
  return vec4(greaterThan(a, b));
`,RK=Mt({opSnippet:EK,packedOpSnippet:$K,cpuKernelImpl:b$,dtype:"bool"}),ZR={kernelName:Pn,backendName:"webgl",kernelFunc:RK};v();var AK="return float(a >= b);",DK=`
  return vec4(greaterThanEqual(a, b));
`,_K=Mt({opSnippet:AK,packedOpSnippet:DK,dtype:"bool",cpuKernelImpl:w$}),QR={kernelName:Ln,backendName:"webgl",kernelFunc:_K};v();function FK(r){let{inputs:t,backend:e}=r,{input:o}=t;return sh(o,!0,e)}var JR={kernelName:Oa,backendName:"webgl",kernelFunc:FK};v();var OK="return float(!isnan(x) && !isinf(x));",PK=pt({opSnippet:OK,dtype:"bool"}),tA={kernelName:Bn,backendName:"webgl",kernelFunc:PK};v();var LK="return float(isinf(x));",BK=pt({opSnippet:LK,dtype:"bool"}),eA={kernelName:Mn,backendName:"webgl",kernelFunc:BK};v();var MK="return float(isnan(x));",VK=pt({opSnippet:MK,dtype:"bool"}),rA={kernelName:Vn,backendName:"webgl",kernelFunc:VK};v();var zK="return float(a < b);",WK=`
  return vec4(lessThan(a, b));
`,GK=Mt({opSnippet:zK,packedOpSnippet:WK,cpuKernelImpl:C$,dtype:"bool"}),oA={kernelName:zn,backendName:"webgl",kernelFunc:GK};v();var UK="return float(a <= b);",HK=`
  return vec4(lessThanEqual(a, b));
`,KK=Mt({opSnippet:UK,packedOpSnippet:HK,cpuKernelImpl:S$,dtype:"bool"}),nA={kernelName:Wn,backendName:"webgl",kernelFunc:KK};v();function qK(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=T$(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var sA={kernelName:Ba,backendName:"webgl",kernelFunc:qK};v();var jK=Mr+`
  return x < 0.0 ? 0./0. : log(x);
`,XK=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,YK=pt({opSnippet:jK,packedOpSnippet:XK,cpuKernelImpl:N$}),aA={kernelName:"Log",backendName:"webgl",kernelFunc:YK};v();var ZK=Mr+`
  return log(1.0 + x);
`,QK=pt({opSnippet:ZK}),iA={kernelName:Gn,backendName:"webgl",kernelFunc:QK};v();var JK="return float(a >= 1.0 && b >= 1.0);",tq=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,eq=Mt({opSnippet:JK,packedOpSnippet:tq,dtype:"bool"}),cA={kernelName:Un,backendName:"webgl",kernelFunc:eq};v();var rq="return float(!(x >= 1.0));",oq=pt({opSnippet:rq}),lA={kernelName:Hn,backendName:"webgl",kernelFunc:oq};v();var nq="return float(a >= 1.0 || b >= 1.0);",sq=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,aq=Mt({opSnippet:nq,packedOpSnippet:sq,dtype:"bool"}),uA={kernelName:Kn,backendName:"webgl",kernelFunc:aq};v();var mh=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let c,l=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${c};
        setOutput(val);
      }
    `}};var fh=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let c,l=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${l})`:s===1?c=`1.0/(${l})`:c=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${c};
        setOutput(result);
      }
    `}};var iq=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o,l=F().getBool("WEBGL_PACK_NORMALIZATION")?new fh(n.shape,s,a,i,c):new mh(n.shape,s,a,i,c);return e.runWebGLProgram(l,[n],n.dtype)},pA={kernelName:"LRN",backendName:"webgl",kernelFunc:iq};v();var dh=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var cq=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:l,beta:u}=o,p=new dh(n.shape,i,c,l,u);return e.runWebGLProgram(p,[n,s,a],n.dtype)},mA={kernelName:Ql,backendName:"webgl",kernelFunc:cq};v();v();v();function fA(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=J({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=Sr(i,r.dtype,"max",o),l=J({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),l}function Fw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=I.getAxesPermutation(l,i),p=u!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let S=e.texData.get(f.dataId).values,T=new Array(i);for(let D=0;D<T.length;D++)T[D]=n.shape[u[D]];let $=xc(S,n.shape,n.dtype,u,T);f=e.makeTensorInfo(T,n.dtype);let A=e.texData.get(f.dataId);A.values=$}else f=Ws(n,u,e);l=I.getInnerMostAxes(l.length,i)}I.assertAxesAreInnerMostDims("max",l,i);let[d,g]=I.computeOutAndReduceShapes(f.shape,l),h=d;a&&(h=I.expandShapeToKeepDim(d,c));let x;if(m){let S=e.texData.get(f.dataId).values,T=v$(S,y.sizeFromShape(g),h,n.dtype);x=e.makeTensorInfo(h,n.dtype);let $=e.texData.get(x.dataId);$.values=T}else x=fA(f,g,h,e);return p&&e.disposeIntermediateTensorInfo(f),x}var dA={kernelName:"Max",backendName:"webgl",kernelFunc:Fw};v();var lq=_l+`
  return max(a, b);
`,uq=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Cr+`
  return result;
`,pq=Mt({opSnippet:lq,packedOpSnippet:uq,cpuKernelImpl:I$}),hA={kernelName:qn,backendName:"webgl",kernelFunc:pq};v();function mq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Eo(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(I.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=I.computePool2DInfo(n.shape,s,a,l,i,c);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return ce({inputs:{x:n},backend:e});let p=new ao(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var gA={kernelName:Va,backendName:"webgl",kernelFunc:mq};v();function fq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:c,dimRoundingMode:l}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,a,u,i,l,c),m=new Gs(p,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var xA={kernelName:za,backendName:"webgl",kernelFunc:fq};v();var hh=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,c=a-1-t.padInfo.left,l=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},gh=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterDepth,l=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=c-1-t.padInfo.front,m=l-1-t.padInfo.top,f=u-1-t.padInfo.left,d=c*l*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function dq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:l,dimRoundingMode:u}=o,p=[1,1,1],m=I.computePool3DInfo(a.shape,i,c,p,l,u),f=new Gs(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),g=new gh(m),h=e.runWebGLProgram(g,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),h}var yA={kernelName:tu,backendName:"webgl",kernelFunc:dq};v();function hq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;Eo([s,a],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=o,m=I.computePool2DInfo(i.shape,c,l,1,u,p),f=!0,d=new ao(m,"max",f),g=e.runWebGLProgram(d,[i],i.dtype),h=new hh(m),x=e.runWebGLProgram(h,[n,g],i.dtype);return e.disposeIntermediateTensorInfo(g),x}var bA={kernelName:Jl,backendName:"webgl",kernelFunc:hq};v();v();function wA(r,t,e,o){let n=new ao(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new ao(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var CA={kernelName:Wa,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let l=[1,1];y.assert(I.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let u=I.computePool2DInfo(o.shape,n,s,l,a),[p,m]=wA(o,i,u,c);return[p,m]}};v();v();function SA(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=J({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=Sr(i,"float32","mean",o),l=J({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),l}var TA={kernelName:Ga,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,c=y.parseAxisParam(s,o.shape),l=c,u=I.getAxesPermutation(l,i),p=u!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(p){if(m){let T=a.texData.get(d.dataId).values,$=new Array(i);for(let _=0;_<$.length;_++)$[_]=o.shape[u[_]];let A=xc(T,o.shape,o.dtype,u,$);d=a.makeTensorInfo($,o.dtype);let D=a.texData.get(d.dataId);D.values=A}else d=Ws(o,u,a);f.push(d),l=I.getInnerMostAxes(l.length,i)}I.assertAxesAreInnerMostDims("sum",l,i);let[g,h]=I.computeOutAndReduceShapes(d.shape,l),x=g;n&&(x=I.expandShapeToKeepDim(g,c));let b=SA(d,h,x,a);for(let S of f)a.disposeIntermediateTensorInfo(S);return b}};v();function gq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),l=c,u=I.getAxesPermutation(l,i),p=n;u!=null&&(p=qt({inputs:{x:n},backend:e,attrs:{perm:u}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",l,i);let[m,f]=I.computeOutAndReduceShapes(p.shape,l),d=y.sizeFromShape(f),g=J({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Sr(g,g.dtype,"min",e),x;if(a){let b=I.expandShapeToKeepDim(m,c);x=J({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=J({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),u!=null&&e.disposeIntermediateTensorInfo(p),x}var NA={kernelName:"Min",backendName:"webgl",kernelFunc:gq};v();var xq=_l+`
  return min(a, b);
`,yq=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Cr+`
  return result;
`,bq=Mt({opSnippet:xq,packedOpSnippet:yq,cpuKernelImpl:k$}),vA={kernelName:jn,backendName:"webgl",kernelFunc:bq};v();var xh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=bt(n),a=e.map(u=>u[0]).join(","),i=e.map((u,p)=>u[0]+t[p]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}};var yh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=bt(n),a=e.map(d=>d[0]).join(","),i=e.map((d,g)=>d[0]+t[g]).join(","),c=ie("rc",n),l=ie("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${p});
        ${c[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${p});
        }
        rc = outputLoc;
        ${c[n-2]} += 1;
        if(${c[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${l.join()}), ${p});
          ${c[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${l.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var wq=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new yh(o.shape,n,s):new xh(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},IA={kernelName:Ua,backendName:"webgl",kernelFunc:wq};v();var Cq=`if (b == 0.0) return NAN;
  return mod(a, b);`,Sq=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Cr+`
  return result;
`,Tq=Mt({opSnippet:Cq,packedOpSnippet:Sq}),kA={kernelName:"Mod",backendName:"webgl",kernelFunc:Tq};v();var bh=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};v();v();var Nq=`
if (a == b) {
  return 1.0;
};
return a / b;`,vq=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Ow=Mt({opSnippet:Nq,packedOpSnippet:vq,checkOutOfBounds:!0}),EA={kernelName:An,backendName:"webgl",kernelFunc:Ow};v();var $A="return a - b;",Pw=Mt({opSnippet:$A,packedOpSnippet:$A,supportsComplex:!0,cpuKernelImpl:j$}),RA={kernelName:"Sub",backendName:"webgl",kernelFunc:Pw};function Lw(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=Fw({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),c=I.expandShapeToKeepDim(i.shape,a),l=J({inputs:{x:i},backend:e,attrs:{shape:c}}),u=Pw({inputs:{a:n,b:l},backend:e}),p=Aw({inputs:{x:u},backend:e}),m=yc({inputs:{x:p},backend:e,attrs:{axis:a,keepDims:!1}}),f=J({inputs:{x:m},backend:e,attrs:{shape:c}}),d=Ow({inputs:{a:p,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var AA={kernelName:wi,backendName:"webgl",kernelFunc:Lw};function Iq(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,c=i?n:Lw({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=c.shape[0],u=c.shape[1],p=new bh(l,u,s),m=[[a]],f=e.runWebGLProgram(p,[c],"int32",m);return i||e.disposeIntermediateTensorInfo(c),f}var DA={kernelName:Ka,backendName:"webgl",kernelFunc:Iq};v();var kq=xe+`
  return -x;
`,Eq=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function $q(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=$$(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new ir(o.shape,Eq):n=new Fe(o.shape,kq),e.runWebGLProgram(n,[o],o.dtype)}var _A={kernelName:"Neg",backendName:"webgl",kernelFunc:$q};v();var Rq=De.nonMaxSuppressionV3Impl;function Aq(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o,l=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=Rq(l,u,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var FA={kernelName:qa,backendName:"webgl",kernelFunc:Aq};v();var Dq=De.nonMaxSuppressionV4Impl;function _q(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:l}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=Dq(u,p,a,i,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var OA={kernelName:ja,backendName:"webgl",kernelFunc:_q};v();var Fq=De.nonMaxSuppressionV5Impl;function Oq(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:l}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),m=a,f=i,d=c,g=l,{selectedIndices:h,selectedScores:x}=Fq(u,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var PA={kernelName:Xa,backendName:"webgl",kernelFunc:Oq};v();var wh=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var Pq=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o,l=y.sizeFromShape(n.shape),u=new wh(l,a,i,c),p=J({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let f=[...n.shape,a],d=J({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},LA={kernelName:Za,backendName:"webgl",kernelFunc:Pq};v();v();function Bp(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=un({inputs:{input:o},backend:e}),s=Bp({inputs:{x:n},backend:e}),a=wc({inputs:{input:o},backend:e}),i=Bp({inputs:{x:a},backend:e}),c=lr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return pn({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var BA={kernelName:Li,backendName:"webgl",kernelFunc:Bp};function MA(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=un({inputs:{input:o},backend:e}),s=MA({inputs:{x:n},backend:e}),a=wc({inputs:{input:o},backend:e}),i=Bp({inputs:{x:a},backend:e}),c=lr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return pn({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var VA={kernelName:Ya,backendName:"webgl",kernelFunc:MA};v();function Lq(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return nh({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(u=>{let p=nh({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(p),p}),l=Rw({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var zA={kernelName:Qa,backendName:"webgl",kernelFunc:Lq};v();var Ch=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,u)=>l[0]+t[u]+l[1]);let n=t.length,s=bt(n),a=e.map(l=>l[0]).join(","),i=e.map((l,u)=>l[0]+t[u]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${c}));
        }
      }
    `}};var Sh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=bt(n),a=e.map(g=>g[0]).join(","),i=e.map((g,h)=>g[0]+t[h]).join(","),c=ie("rc",n),l=ie("source",n),u=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${c[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${c[n-2]} += 1;
       if(${c[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${c[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${l.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Bw=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let l=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return pn({backend:e,attrs:{shape:l,value:a,dtype:n.dtype}})}let i=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Sh(n.shape,s,a):new Ch(n.shape,s,a),c=[[a]];return e.runWebGLProgram(i,[n],n.dtype,c)},WA={kernelName:Ja,backendName:"webgl",kernelFunc:Bw};v();var Bq=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,Mq=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Cr+`
  return result;
`,Vq=Mt({opSnippet:Bq,packedOpSnippet:Mq}),GA={kernelName:"Pow",backendName:"webgl",kernelFunc:Vq};v();function zq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=[],l=y.parseAxisParam(s,n.shape),u=l,p=I.getAxesPermutation(u,i),m=n;p!=null&&(m=qt({inputs:{x:n},backend:e,attrs:{perm:p}}),u=I.getInnerMostAxes(u.length,i),c.push(m)),I.assertAxesAreInnerMostDims("prod",u,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=A$(m.shape,m.dtype,d,u);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=I.computeOutAndReduceShapes(m.shape,u),h=y.sizeFromShape(g),x=J({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),b=xs(n.dtype),S=Sr(x,b,"prod",e);f=J({inputs:{x:S},backend:e,attrs:{shape:d}}),c.push(x),c.push(S)}if(a){c.push(f);let d=I.expandShapeToKeepDim(f.shape,l);f=J({inputs:{x:f},backend:e,attrs:{shape:d}})}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var UA={kernelName:ri,backendName:"webgl",kernelFunc:zq};v();function Wq(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.readSync(x.dataId)),l=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(a.dataId),[m,f,d]=D$(c,l,u,s.shape,s.dtype,p,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var HA={kernelName:oi,backendName:"webgl",kernelFunc:Wq};v();function Gq(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=_$(a,o.shape,o.dtype,i,n.shape,c,s.shape),p=e.makeTensorInfo([l.length],"int32",l),m=e.makeTensorInfo([u.length],o.dtype,u);return[p,m]}var KA={kernelName:ni,backendName:"webgl",kernelFunc:Gq};v();function Uq(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,l=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(a.dataId),m=i.map(h=>e.readSync(h.dataId)),f=i.map(h=>h.shape),[d,g]=F$(l,n.shape,u,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var qA={kernelName:si,backendName:"webgl",kernelFunc:Uq};v();var Mw=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=O$(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},jA={kernelName:ai,backendName:"webgl",kernelFunc:Mw};v();var Hq="return 1.0 / x;",Kq=pt({opSnippet:Hq}),XA={kernelName:Zn,backendName:"webgl",kernelFunc:Kq};v();var qq=xe+`
  return (x < 0.0) ? 0.0 : x;
`,jq=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Xq=pt({opSnippet:qq,packedOpSnippet:jq}),YA={kernelName:Qn,backendName:"webgl",kernelFunc:Xq};v();var Yq=xe+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Zq=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Qq=pt({opSnippet:Yq,packedOpSnippet:Zq}),ZA={kernelName:Jn,backendName:"webgl",kernelFunc:Qq};v();var Th=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Nh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function Jq(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,l]=i,u=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Nh(n.shape,c,l,s,a):new Th(n.shape,c,l,s,a);return e.runWebGLProgram(u,[n],"float32")}var QA={kernelName:ui,backendName:"webgl",kernelFunc:Jq};v();var vh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function tj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new vh(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var JA={kernelName:ru,backendName:"webgl",kernelFunc:tj};v();var Ih=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var kh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,l]=t;this.outputShape=[a,e,o,l];let u=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function ej(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,l]=i,u=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new kh(n.shape,c,l,s,a):new Ih(n.shape,c,l,s,a);return e.runWebGLProgram(u,[n],n.dtype)}var tD={kernelName:li,backendName:"webgl",kernelFunc:ej};v();var Eh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],u=c[0]/l[0],p=c[1]/l[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${c[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${c[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function rj(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Eh(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var eD={kernelName:eu,backendName:"webgl",kernelFunc:rj};v();var $h=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,c)=>n(c)).join(","),a=bt(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Rh=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=ie("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=bt(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${c(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${a}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function c(d){return m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let g=t.map((b,S)=>f(S,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function oj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return ce({inputs:{x:n},backend:e});let c=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Rh(n.shape,i):new $h(n.shape,i);return e.runWebGLProgram(c,[n],n.dtype)}var rD={kernelName:pi,backendName:"webgl",kernelFunc:oj};v();v();var Ah=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var oD={kernelName:Bi,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=new Ah(o.shape,s),[l,u]=I.getImageCenter(a,o.shape[1],o.shape[2]),p=[[l,u,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(c,[o],o.dtype,p)}};v();var nj=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,sj=pt({opSnippet:nj}),nD={kernelName:ts,backendName:"webgl",kernelFunc:sj};v();var aj="return inversesqrt(x);",ij=pt({opSnippet:aj,cpuKernelImpl:P$}),sD={kernelName:es,backendName:"webgl",kernelFunc:ij};v();var Us=class{constructor(t,e,o,n,s,a,i=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let l=bt(s.length),u=bt(a.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${l} strides = ${l}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var Dh=class{constructor(t,e,o,n,s,a,i=!0,c=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let l=bt(s.length),u=bt(a.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";c&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides",b=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${l} strides = ${l}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${b};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function cj(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=I.calculateShapes(s,n,a),m=[p/l,l];if(p===0)return e.makeTensorInfo(a,n.dtype);let f=J({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),d=J({inputs:{x:s},backend:e,attrs:{shape:[c,l]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h;F().getBool("WEBGL_PACK")?h=new Dh(c,i,f.shape.length,d.shape.length,u,m):h=new Us(c,i,f.shape.length,d.shape.length,u,m);let x=e.runWebGLProgram(h,[d,f,g],d.dtype),b=J({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),b}var aD={kernelName:mi,backendName:"webgl",kernelFunc:cj};v();v();var _h=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=F().getNumber("WEBGL_VERSION")===2?s:a,c=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${c} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function lj(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new _h(n.shape[0],n.shape[1],s.shape[1],a),c=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",c)}var iD={kernelName:di,backendName:"webgl",kernelFunc:lj};v();var Fh=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],c=[],l=[];for(let u=0;u<e.length;u++)l.push(`${i[u]}`),u<t&&c.push(`${i[u]}`);n=c.join(),s=l.join()}let a=bt(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function uj(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Fh(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],pe(n.dtype,s.dtype))}var cD={kernelName:hi,backendName:"webgl",kernelFunc:uj};v();var pj=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${I.SELU_SCALEALPHA};
  float scale = ${I.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,mj=pt({opSnippet:pj}),lD={kernelName:rs,backendName:"webgl",kernelFunc:mj};v();var fj=Mr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,dj=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,hj=pt({opSnippet:fj,packedOpSnippet:dj,cpuKernelImpl:B$}),uD={kernelName:ss,backendName:"webgl",kernelFunc:hj};v();var gj=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,xj=pt({opSnippet:gj}),pD={kernelName:ns,backendName:"webgl",kernelFunc:xj};v();var yj=Mr+`
  return sin(x);
`,bj=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Cr}
  return result;
`,wj=pt({opSnippet:yj,packedOpSnippet:bj}),mD={kernelName:"Sin",backendName:"webgl",kernelFunc:wj};v();var Cj=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Sj=pt({opSnippet:Cj}),fD={kernelName:os,backendName:"webgl",kernelFunc:Sj};v();var Tj=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,Nj=pt({opSnippet:Tj}),dD={kernelName:as,backendName:"webgl",kernelFunc:Nj};v();var vj=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),c=[[0,0]];c.push(...a);for(let x=1+s.length;x<n.shape.length;++x)c.push([0,0]);let l=[],u=Bw({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),p=I.getReshaped(u.shape,s,i,!1),m=I.getPermuted(p.length,s.length,!1),f=I.getReshapedPermuted(u.shape,s,i,!1),d=J({inputs:{x:u},backend:e,attrs:{shape:p}}),g=qt({inputs:{x:d},backend:e,attrs:{perm:m}}),h=J({inputs:{x:g},backend:e,attrs:{shape:f}});return l.push(u),l.push(d),l.push(g),l.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},hD={kernelName:yi,backendName:"webgl",kernelFunc:vj};v();function Ij(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),c=e.readSync(n.dataId),l=e.readSync(s.dataId),u=e.readSync(a.dataId)[0],[p,m,f,d,g]=V$(i,o.shape,o.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var gD={kernelName:Ci,backendName:"webgl",kernelFunc:Ij};v();function kj(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),c=Array.from(e.readSync(s.dataId)),[l,u,p]=z$(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(u,o.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var xD={kernelName:Si,backendName:"webgl",kernelFunc:kj};v();function Ej(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=hd(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(u,o.dtype,l)}var yD={kernelName:Ti,backendName:"webgl",kernelFunc:Ej};v();function $j(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[l,u]=hd(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(u,o.dtype,l)}var bD={kernelName:Ni,backendName:"webgl",kernelFunc:$j};v();function Rj(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=I.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),S=y.decodeString(e.readSync(a.dataId)[0]),T=L$(x,b,i,m,u,l,c,p,S,f);return e.makeTensorInfo(i,T.dtype,T.values)}let d=new Us(l,c,n.shape.length,s.shape.length,p,[m,1],f),g=e.runWebGLProgram(d,[s,n,a],s.dtype),h=J({inputs:{x:g},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(g),h}var wD={kernelName:vi,backendName:"webgl",kernelFunc:Rj};v();function Aj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=I.prepareSplitSize(n,s,i),l=n.shape.length,u=new Array(l).fill(0),p=n.shape.slice();return c.map(m=>{let f=[...p];f[i]=m;let d=io({inputs:{x:n},backend:e,attrs:{begin:u,size:f}});return u[i]+=m,d})}var CD={kernelName:bi,backendName:"webgl",kernelFunc:Aj};v();var SD="return sqrt(x);",Dj=pt({opSnippet:SD,packedOpSnippet:SD,cpuKernelImpl:W$}),TD={kernelName:is,backendName:"webgl",kernelFunc:Dj};v();var _j="return x * x;",Fj=pt({opSnippet:_j}),ND={kernelName:ou,backendName:"webgl",kernelFunc:Fj};v();var vD="return (a - b) * (a - b);",Oj=Mt({opSnippet:vD,packedOpSnippet:vD}),ID={kernelName:cs,backendName:"webgl",kernelFunc:Oj};v();function Pj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),a=I.fromUint8ToStringArray(s),i=G$(a,"string",o);return e.makeTensorInfo(n.shape,"string",i)}var kD={kernelName:ls,backendName:"webgl",kernelFunc:Pj};v();function Lj({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=xe+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Fe(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var ED={kernelName:ps,backendName:"webgl",kernelFunc:Lj};v();var Oh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=bt(o.length),a=bt(o.length),i="";if(n===1)i="coords * strides + begin";else{let c=0;i=o.map((l,u)=>(c++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${c-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function Bj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:S,strides:T}=be.sliceInfo(n.shape,s,a,i,c,l,u,p,m),$;if(g)$=J({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let D=be.computeOutShape(b,S,T),_=io({inputs:{x:n},backend:e,attrs:{begin:b,size:D}});$=J({inputs:{x:_},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(_)}else if(e.shouldExecuteOnCPU([n])){let _=e.readSync(n.dataId),L=lt(n.shape,n.dtype,_),B=U$(f,L,T,b);$=e.makeTensorInfo(d,n.dtype,B.values)}else{let _=new Oh(b,T,f);$=e.runWebGLProgram(_,[n],n.dtype)}let A=J({inputs:{x:$},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo($),A}var $D={kernelName:Ii,backendName:"webgl",kernelFunc:Bj};v();function Mj(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:l}=o,{data:u,dataSplits:p}=t,m=e.readSync(u.dataId),f=e.readSync(p.dataId),[d,g]=H$(m,f,n,s,a,i,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var RD={kernelName:ki,backendName:"webgl",kernelFunc:Mj};v();function Vj(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[l,u,p]=K$(i,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var AD={kernelName:Ei,backendName:"webgl",kernelFunc:Vj};v();function zj(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=q$(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var DD={kernelName:$i,backendName:"webgl",kernelFunc:zj};v();var Wj="return tan(x);",Gj=pt({opSnippet:Wj}),_D={kernelName:"Tan",backendName:"webgl",kernelFunc:Gj};v();var Uj=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,Hj=pt({opSnippet:Uj}),FD={kernelName:us,backendName:"webgl",kernelFunc:Hj};v();function Kj(r){let{inputs:t,backend:e,attrs:o}=r,{tensor:n,indices:s,updates:a}=t,{}=o,{sliceRank:i,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=I.calculateShapes(a,s,n.shape),m=[p/l,l];if(p===0)return e.makeTensorInfo(n.shape,s.dtype);let f=J({inputs:{x:s},backend:e,attrs:{shape:[c,i]}}),d=J({inputs:{x:a},backend:e,attrs:{shape:[c,l]}}),g=J({inputs:{x:n},backend:e,attrs:{shape:m}}),h=new Us(c,i,f.shape.length,d.shape.length,u,m,!1,!0),x=e.runWebGLProgram(h,[d,f,g],g.dtype),b=J({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),b}var OD={kernelName:fi,backendName:"webgl",kernelFunc:Kj};v();var Ph=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=bt(this.rank),s=qj(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function qj(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function Vw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let c=e.readSync(n.dataId),l=n.dtype==="string"?c.map(m=>y.decodeString(m)):c,u=lt(n.shape,n.dtype,l),p=X$(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let a=new Ph(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var PD={kernelName:Bo,backendName:"webgl",kernelFunc:Vw};v();var Lh=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Bh=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Sc(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function LD(r){let t=1;for(;t<r;)t*=2;return t}function jj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=F().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),c=F().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,u=l[l.length-1];if(e.shouldExecuteOnCPU([n])||u<i||s>c){let B=e.readSync(n.dataId),[V,W]=Y$(B,l,n.dtype,s,a);return[e.makeTensorInfo(V.shape,V.dtype,V.values),e.makeTensorInfo(W.shape,W.dtype,W.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(u===1)return[n,pn({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?e.unpackTensor(n):n,g=y.sizeFromShape(l)/u,h=J({inputs:{x:f},attrs:{shape:[g,u]},backend:e});m&&Sc(e,f);let x=LD(s),b=LD(u),S=null,T=()=>S===null?[h,h]:[h,S],$=(B,V,W)=>{let G=T(),K=new Lh(W),Y=[[u],[S===null?1:0],[Number.NEGATIVE_INFINITY],[B],[V]],Z=S;S=e.runWebGLProgram(K,G,"int32",Y),Sc(e,Z)};for(let B=1;B<x;B*=2){let V=B*2;for(let W=B;W>=1;W/=2)$(V,W,[g,b])}for(let B=b;B>x;B/=2){let V=T(),W=new Bh([g,B/2]),K=[[u],[S===null?1:0],[x]],H=S;S=e.runWebGLProgram(W,V,"int32",K),Sc(e,H);let Y=x/2,Z=Y*2;for(let j=Y;j>=1;j/=2)$(Z,j,S.shape)}let A=S;S=io({inputs:{x:S},backend:e,attrs:{begin:0,size:[g,s]}}),Sc(e,A);let D=_w({inputs:{x:h,indices:S},backend:e,attrs:{axis:1,batchDims:1}});Sc(e,h);let _=l.slice(0,-1);_.push(s),A=S,S=J({inputs:{x:S},attrs:{shape:_},backend:e}),Sc(e,A);let L=D;return D=J({inputs:{x:D},attrs:{shape:_},backend:e}),Sc(e,L),[D,S]}var BD={kernelName:Di,backendName:"webgl",kernelFunc:jj};v();var Mh=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,c;switch(n){case"constant":c=1;break;case"reflect":c=2;break;case"wrap":c=3;break;case"nearest":c=4;break;default:c=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${c} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function Xj(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:l}=o,[u,p,m,f]=n.shape,[d,g]=l??[p,m],h=[u,d,g,f],x=new Mh(p,m,a,i,c,h);return e.runWebGLProgram(x,[n,s],"float32")}var MD={kernelName:_i,backendName:"webgl",kernelFunc:Xj};v();function Yj(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Eo(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:c,indices:l}=Z$(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var VD={kernelName:Fi,backendName:"webgl",kernelFunc:Yj};v();function Zj(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,c=n.shape[s],l=new Array(i-1),u=0;for(let g=0;g<i;g++)g!==s&&(l[u++]=a.shape[g]);let p=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(c);for(let g=0;g<d.length;g++){m[s]=g;let h=io({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=J({inputs:{x:h},backend:e,attrs:{shape:l}});d[g]=x,p.push(h)}return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var zD={kernelName:Oi,backendName:"webgl",kernelFunc:Zj};v();var Vh=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let c="0.0",l="sumValue",u=Math.floor(o/4)*4,p=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${c};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function Qj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,c=[],l=0,u=I.getAxesPermutation([l],i),p=n;u!=null&&(p=qt({inputs:{x:n},backend:e,attrs:{perm:u}}),c.push(p),l=I.getInnerMostAxes(1,i)[0]);let m=I.segment_util.computeOutShape(p.shape,l,a),f=y.sizeFromShape([p.shape[l]]),d=J({inputs:{x:p},backend:e,attrs:{shape:[-1,f]}});c.push(d);let g=xs(n.dtype),h=(T,$,A,D,_)=>{let L=T.shape[0],B=T.shape[1],V=I.segment_util.segOpComputeOptimalWindowSize(B,_),W={windowSize:V,inSize:B,batchSize:L,numSegments:_},G=new Vh(W,$),K=e.compileAndRun(G,[T,A],D);if(c.push(K),K.shape[1]===_)return K;let H=Mw({backend:e,attrs:{start:0,stop:_,step:1,dtype:"float32"}}),Y=Vw({inputs:{x:H},backend:e,attrs:{reps:[B/V]}});return c.push(H),c.push(Y),h(K,$,Y,D,_)},x=h(d,"unsortedSegmentSum",s,g,a),b=J({inputs:{x},backend:e,attrs:{shape:m}}),S=b;if(u!=null){c.push(b);let T=I.getUndoAxesPermutation(u);S=qt({inputs:{x:S},backend:e,attrs:{perm:T}})}return c.forEach(T=>e.disposeIntermediateTensorInfo(T)),S}var WD={kernelName:Pi,backendName:"webgl",kernelFunc:Qj};var Jj=[N2,I2,k2,E2,R2,A2,D2,_2,P2,L2,B2,M2,V2,z2,W2,G2,U2,H2,K2,q2,j2,Y2,Z2,Q2,J2,oR,sR,aR,d2,cR,uR,pR,mR,fR,dR,hR,gR,xR,yR,bR,SR,TR,NR,vR,IR,kR,ER,$R,RR,AR,DR,_R,FR,OR,PR,LR,MR,VR,zR,WR,UR,HR,KR,qR,jR,XR,YR,ZR,QR,f2,JR,lR,tA,eA,rA,h2,oA,nA,sA,aA,iA,cA,lA,uA,pA,mA,dA,hA,gA,xA,yA,bA,CA,TA,NA,vA,IA,kA,DA,y2,_A,FA,OA,PA,tR,LA,VA,zA,WA,GA,g2,UA,HA,KA,qA,jA,eR,EA,XA,YA,ZA,w2,QA,JA,tD,eD,rD,oD,nD,sD,aD,iD,cD,lD,uD,pD,mD,fD,X2,AA,dD,hD,gD,xD,yD,bD,wD,CD,TD,ND,ID,kD,ED,$D,RD,AD,DD,RA,S2,_D,FD,OD,PD,BD,MD,T2,VD,zD,WD,BA];for(let r of Jj)zc(r);v();v();var t6=De.whereImpl,Mp=class r extends co{nextDataId(){return r.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new xn(this,kr())}write(t,e,o){this.firstUse&&(this.firstUse=!1,F().get("IS_NODE")&&I.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return I.mergeRealAndImagArrays(n,s)}return y.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return lt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return lt(t.shape,t.dtype,e)}makeOutput(t,e,o){return kr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){X([t],"where");let e=this.readSync(t.dataId);return t6(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Mp.nextDataId=0;du("cpu",()=>new Mp,1);v();v();v();var zw=gt("Elu",r=>r>=0?r:Math.exp(r)-1),GD={kernelName:"Elu",backendName:"cpu",kernelFunc:zw};v();function Ww(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;X([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,c=y.getTypedArrayFromDType("float32",a);for(let l=0;l<i.length;l++)c[l]=i[l]<0?s*i[l]:i[l];return e.makeTensorInfo(n.shape,"float32",c)}var UD={kernelName:La,backendName:"cpu",kernelFunc:Ww};v();var e6=It((r,t)=>r<0?t*r:r);function Gw(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;X([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,c]=e6(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(c,"float32",i)}var HD={kernelName:ei,backendName:"cpu",kernelFunc:Gw};v();var Uw=gt(Qn,r=>Math.max(0,r)),KD={kernelName:Qn,backendName:"cpu",kernelFunc:Uw};v();var Hw=gt(Jn,r=>Math.min(Math.max(0,r),6)),qD={kernelName:Jn,backendName:"cpu",kernelFunc:Hw};function Tc(r,t,e,o,n){if(e==="linear")return ze({inputs:{x:t},backend:r});if(e==="relu")return Uw({inputs:{x:t},backend:r});if(e==="elu")return zw({inputs:{x:t},backend:r});if(e==="relu6")return Hw({inputs:{x:t},backend:r});if(e==="prelu")return Gw({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return Ww({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return mw({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}v();v();function kt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),c=y.sizeFromShape(i);y.assert(a===c,()=>`The new shape (${i}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let u=l.complexTensorInfos.real,p=l.complexTensorInfos.imag;u.shape=i,p.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var jD={kernelName:ci,backendName:"cpu",kernelFunc:kt};function Kw(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;X([n,s],"matMul");let c=n.shape.length,l=s.shape.length,u=a?n.shape[c-2]:n.shape[c-1],p=i?s.shape[l-1]:s.shape[l-2],m=a?n.shape[c-1]:n.shape[c-2],f=i?s.shape[l-2]:s.shape[l-1],d=n.shape.slice(0,-2),g=s.shape.slice(0,-2),h=y.sizeFromShape(d),x=y.sizeFromShape(g),S=Yr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let T=a?[h,u,m]:[h,m,u],$=i?[x,f,p]:[x,p,f],A=kt({inputs:{x:n},backend:e,attrs:{shape:T}}),D=kt({inputs:{x:s},backend:e,attrs:{shape:$}}),_=a?A.shape[1]:A.shape[2],L=a?A.shape[2]:A.shape[1],B=i?D.shape[1]:D.shape[2],V=Math.max(h,x),W=e.data.get(A.dataId).values,G=e.data.get(D.dataId).values,K=y.computeStrides(A.shape),H=y.computeStrides(D.shape),[Y,Z,j]=a?[K[0],1,K[1]]:[K[0],K[1],1],[Q,et,rt]=i?[1,H[1],H[0]]:[H[1],1,H[0]],st=L*B,ot=lt([V,L,B],A.dtype),it=ot.values,nt=e.blockSize;for(let ut=0;ut<V;ut++){let xt=ut%h,wt=ut%x;for(let yt=0;yt<L;yt+=nt){let $t=Math.min(yt+nt,L);for(let Rt=0;Rt<B;Rt+=nt){let Gt=Math.min(Rt+nt,B);for(let jt=0;jt<_;jt+=nt){let fe=Math.min(jt+nt,_);for(let Xt=yt;Xt<$t;Xt++)for(let Ut=Rt;Ut<Gt;Ut++){let le=0;for(let se=jt;se<fe;se++){let Do=W[xt*Y+Xt*Z+se*j],Oe=G[se*Q+Ut*et+wt*rt];le+=Do*Oe}it[ut*st+(Xt*B+Ut)]+=le}}}}}return e.disposeIntermediateTensorInfo(A),e.disposeIntermediateTensorInfo(D),e.makeTensorInfo(S,ot.dtype,ot.values)}var XD={kernelName:ra,backendName:"cpu",kernelFunc:Kw};function r6(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:p}=o,m,f,d,g=[];m=Kw({inputs:{a:n,b:s},attrs:{transposeA:c,transposeB:l},backend:e}),a&&(f=$o({inputs:{a:m,b:a},backend:e}),g.push(m),m=f),u&&(d=Tc(e,m,u,i,p),g.push(m),m=d);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var YD={kernelName:ms,backendName:"cpu",kernelFunc:r6};v();var o6=gt(wn,r=>Math.acos(r)),ZD={kernelName:wn,backendName:"cpu",kernelFunc:o6};v();var n6=gt(Cn,r=>Math.acosh(r)),QD={kernelName:Cn,backendName:"cpu",kernelFunc:n6};v();function s6(r){let{inputs:t,backend:e}=r,o=t;X(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=lt(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let c=n[i];for(let l=0;l<a.length;l++)a[l]+=c[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var JD={kernelName:Zs,backendName:"cpu",kernelFunc:s6};v();function a6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;X(n,"all");let i=y.parseAxisParam(s,n.shape),c=i,l=I.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:l}}),c=I.getInnerMostAxes(c.length,n.shape.length)),I.assertAxesAreInnerMostDims("all",c,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let T=0;T<f;++T){let $=g[b+T];S=S&&$}d[x]=S}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(a){let x=I.expandShapeToKeepDim(p,i),b=kt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var t_={kernelName:"All",backendName:"cpu",kernelFunc:a6};v();function i6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;X(n,"any");let i=y.parseAxisParam(s,n.shape),c=i,l=I.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:l}}),c=I.getInnerMostAxes(c.length,n.shape.length)),I.assertAxesAreInnerMostDims("any",c,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let T=0;T<f;++T){let $=g[b+T];S=S||$}d[x]=S}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(a){let x=I.expandShapeToKeepDim(p,i),b=kt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var e_={kernelName:"Any",backendName:"cpu",kernelFunc:i6};v();function c6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;X(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=I.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=ee({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=I.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],I.assertAxesAreInnerMostDims("argMax",a,c.shape.length);let[u,p]=I.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],S=0;for(let T=0;T<d;++T){let $=g[x+T];$>b&&(b=$,S=T)}f[h]=S}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var r_={kernelName:Qs,backendName:"cpu",kernelFunc:c6};v();function l6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;X(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=I.getAxesPermutation(a,n.shape.length),c=n,l=[];i!=null&&(c=ee({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(c),a=I.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],I.assertAxesAreInnerMostDims("argMin",a,c.shape.length);let[u,p]=I.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],S=0;for(let T=0;T<d;++T){let $=g[x+T];$<b&&(b=$,S=T)}f[h]=S}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(u,"int32",f)}var o_={kernelName:Js,backendName:"cpu",kernelFunc:l6};v();var u6=gt(Sn,r=>Math.asin(r)),n_={kernelName:Sn,backendName:"cpu",kernelFunc:u6};v();var p6=gt(Tn,r=>Math.asinh(r)),s_={kernelName:Tn,backendName:"cpu",kernelFunc:p6};v();var m6=gt(Nn,r=>Math.atan(r)),a_={kernelName:Nn,backendName:"cpu",kernelFunc:m6};v();var f6=It((r,t)=>Math.atan2(r,t)),d6=Dt(In,f6),i_={kernelName:In,backendName:"cpu",kernelFunc:d6};v();var h6=gt(vn,r=>Math.atanh(r)),c_={kernelName:vn,backendName:"cpu",kernelFunc:h6};v();v();function zl(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,c=n.dilationHeight,l=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=lt(n.outShape,e),h=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],S=n.outShape[3];for(let T=0;T<n.batchSize;++T){let $=T*x,A=T*o[0];for(let D=0;D<n.inChannels;++D)for(let _=0;_<n.outHeight;++_){let L=_*a-m,B=Math.max(0,L),V=Math.min(n.inHeight,u+L),W=$+_*b;for(let G=0;G<n.outWidth;++G){let K=G*i-f,H=Math.max(0,K),Y=Math.min(n.inWidth,p+K),Z=d,j=0,Q=0;for(let rt=B;rt<V;rt+=c){let st=A+rt*o[1];for(let ot=H;ot<Y;ot+=l){let it=st+ot*o[2],nt=r[it+D];s==="max"&&nt>Z?Z=nt:s==="avg"&&(j+=nt,Q++)}if(isNaN(Z))break}let et=W+G*S+D;h[et]=s==="avg"?j/Q:Z}}}return g}function zh(r,t,e,o,n=!1,s=!1){let a=lt(o.outShape,"int32"),i=o.strideHeight,c=o.strideWidth,l=o.dilationHeight,u=o.dilationWidth,p=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,g=lt(t,e,r);for(let h=0;h<o.batchSize;++h)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let S=b*i-f,T=S;for(;T<0;)T+=l;let $=Math.min(o.inHeight,p+S);for(let A=0;A<o.outWidth;++A){let D=A*c-d,_=D;for(;_<0;)_+=u;let L=Math.min(o.inWidth,m+D),B=Number.NEGATIVE_INFINITY,V=-1;for(let W=T;W<$;W+=l){let G=W-S;for(let K=_;K<L;K+=u){let H=K-D,Y=g.get(h,W,K,x);Y>B&&(B=Y,n?V=s?((h*o.inHeight+W)*o.inWidth+K)*o.inChannels+x:(W*o.inWidth+K)*o.inChannels+x:V=G*m+H)}}a.set(V,h,b,A,x)}}return a}function Wh(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,c=n.strideWidth,l=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,g=n.padInfo.front,h=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,S=lt(n.outShape,e),T=S.values,$=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],A=n.outShape[2]*n.outShape[3]*n.outShape[4],D=n.outShape[3]*n.outShape[4],_=n.outShape[4];for(let L=0;L<n.batchSize;++L){let B=L*$,V=L*o[0];for(let W=0;W<n.inChannels;++W)for(let G=0;G<n.outDepth;++G){let K=G*a-g,H=K;for(;H<0;)H+=l;let Y=Math.min(n.inDepth,m+K),Z=B+G*A;for(let j=0;j<n.outHeight;++j){let Q=j*i-h,et=Q;for(;et<0;)et+=u;let rt=Math.min(n.inHeight,f+Q),st=Z+j*D;for(let ot=0;ot<n.outWidth;++ot){let it=ot*c-x,nt=it;for(;nt<0;)nt+=p;let ut=Math.min(n.inWidth,d+it),xt=st+ot*_,wt=b,yt=0,$t=0;for(let Gt=H;Gt<Y;Gt+=l){let jt=V+Gt*o[1];for(let fe=et;fe<rt;fe+=u){let Xt=jt+fe*o[2];for(let Ut=nt;Ut<ut;Ut+=p){let le=Xt+Ut*o[3],se=r[le+W];if(s==="max"&&se>wt?wt=se:s==="avg"&&(yt+=se,$t++),isNaN(wt))break}if(isNaN(wt))break}if(isNaN(wt))break}let Rt=xt+W;T[Rt]=s==="avg"?yt/Math.max($t,1):wt}}}}return S}function l_(r,t){let e=lt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let h=0;h<t.inChannels;++h)for(let x=0;x<t.outDepth;++x){let b=x*o-m,S=b;for(;S<0;)S+=a;let T=Math.min(t.inDepth,l+b);for(let $=0;$<t.outHeight;++$){let A=$*n-f,D=A;for(;D<0;)D+=i;let _=Math.min(t.inHeight,u+A);for(let L=0;L<t.outWidth;++L){let B=L*s-d,V=B;for(;V<0;)V+=c;let W=Math.min(t.inWidth,p+B),G=Number.NEGATIVE_INFINITY,K=-1;for(let H=S;H<T;H+=a){let Y=H-b;for(let Z=D;Z<_;Z+=i){let j=Z-A;for(let Q=V;Q<W;Q+=c){let et=Q-B,rt=r.get(g,H,Z,Q,h);rt>=G&&(G=rt,K=Y*u*p+j*u+et)}}}e.set(K,g,x,$,L,h)}}}return e}function g6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;X(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(I.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=I.computePool2DInfo(n.shape,s,a,l,i,c),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=ze({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=zl(m,n.shape,n.dtype,f,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var u_={kernelName:ta,backendName:"cpu",kernelFunc:g6};v();function x6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o;X(n,"avgPool3d");let u=I.computePool3DInfo(n.shape,s,a,1,i,c,l),p=e.data.get(n.dataId).values,m=Wh(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var p_={kernelName:ea,backendName:"cpu",kernelFunc:x6};v();function y6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:l}=o;X([n,s],"avgPool3DGrad");let u=I.computePool3DInfo(s.shape,a,i,1,c,l),p=u.strideDepth,m=u.strideHeight,f=u.strideWidth,d=u.filterDepth,g=u.filterHeight,h=u.filterWidth,x=u.dilationDepth,b=u.dilationHeight,S=u.dilationWidth,T=u.effectiveFilterDepth,$=u.effectiveFilterHeight,A=u.effectiveFilterWidth,D=T-1-u.padInfo.front,_=A-1-u.padInfo.left,L=$-1-u.padInfo.top,B=lt(s.shape,"float32"),V=1/(d*g*h),W=e.bufferSync(n);for(let G=0;G<u.batchSize;++G)for(let K=0;K<u.inChannels;++K)for(let H=0;H<u.inDepth;++H)for(let Y=0;Y<u.inHeight;++Y)for(let Z=0;Z<u.inWidth;++Z){let j=H-D,Q=Y-L,et=Z-_,rt=0;for(let st=0;st<T;st+=x){let ot=(j+st)/p;if(!(ot<0||ot>=u.outDepth||Math.floor(ot)!==ot))for(let it=0;it<$;it+=b){let nt=(Q+it)/m;if(!(nt<0||nt>=u.outHeight||Math.floor(nt)!==nt))for(let ut=0;ut<A;ut+=S){let xt=(et+ut)/f;if(xt<0||xt>=u.outWidth||Math.floor(xt)!==xt)continue;let wt=W.get(G,ot,nt,xt,K);rt+=wt}}}B.set(rt*V,G,H,Y,Z,K)}return e.makeTensorInfo(B.shape,B.dtype,B.values)}var m_={kernelName:Xl,backendName:"cpu",kernelFunc:y6};v();function b6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;X([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:l}=o,u=I.computePool2DInfo(a.shape,i,c,1,l),p=u.strideHeight,m=u.strideWidth,f=u.filterHeight,d=u.filterWidth,g=u.dilationHeight,h=u.dilationWidth,x=u.effectiveFilterHeight,b=u.effectiveFilterWidth,S=b-1-u.padInfo.left,T=x-1-u.padInfo.top,$=lt(a.shape,"float32"),A=1/(f*d),D=e.data.get(n.dataId).values,_=lt(n.shape,"float32",D);for(let L=0;L<u.batchSize;++L)for(let B=0;B<u.inChannels;++B)for(let V=0;V<u.inHeight;++V)for(let W=0;W<u.inWidth;++W){let G=V-T,K=W-S,H=0;for(let Y=0;Y<x;Y+=g){let Z=(G+Y)/p;if(!(Z<0||Z>=u.outHeight||Math.floor(Z)!==Z))for(let j=0;j<b;j+=h){let Q=(K+j)/m;if(Q<0||Q>=u.outWidth||Math.floor(Q)!==Q)continue;let et=_.get(L,Z,Q,B);H+=et}}$.set(H*A,L,V,W,B)}return e.makeTensorInfo($.shape,$.dtype,$.values)}var f_={kernelName:jl,backendName:"cpu",kernelFunc:b6};v();function w6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:c}=t;y.assert(i.shape.length===c.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),X([n,i,c,s,a],"batchNorm");let{varianceEpsilon:l}=o;l==null&&(l=.001);let u=e.data.get(n.dataId).values,p=e.data.get(i.dataId).values,m=e.data.get(c.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),g=new Float32Array(u.length),h=d.length,x=f.length,b=m.length,S=p.length,T=0,$=0,A=0,D=0;for(let _=0;_<u.length;++_)g[_]=d[T++]+(u[_]-p[$++])*f[A++]/Math.sqrt(m[D++]+l),T>=h&&(T=0),$>=S&&($=0),A>=x&&(A=0),D>=b&&(D=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var d_={kernelName:Da,backendName:"cpu",kernelFunc:w6};v();function C6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;X([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),c=I.getReshaped(n.shape,s,i),l=I.getPermuted(c.length,s.length),u=I.getReshapedPermuted(n.shape,s,i),p=I.getSliceBeginCoords(a,s.length),m=I.getSliceSize(u,a,s.length),f=kt({inputs:{x:n},backend:e,attrs:{shape:c}}),d=ee({inputs:{x:f},backend:e,attrs:{perm:l}}),g=kt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=Br({inputs:{x:g},backend:e,attrs:{begin:p,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var h_={kernelName:oa,backendName:"cpu",kernelFunc:C6};v();function S6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=$l(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var g_={kernelName:na,backendName:"cpu",kernelFunc:S6};v();function T6(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=I.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var x_={kernelName:sa,backendName:"cpu",kernelFunc:T6};v();var N6=gt($n,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),y_={kernelName:$n,backendName:"cpu",kernelFunc:N6};v();var v6=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values;for(let l=0;l<i.length;l++){let u=i[l],p=c[l];o[l]=Math.hypot(u,p)}return e.makeOutput(o,t.shape,"float32")},b_={kernelName:ia,backendName:"cpu",kernelFunc:v6};v();v();function Ao(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var w_={kernelName:Pa,backendName:"cpu",kernelFunc:Ao};function Hs(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(g=>g.shape);I.assertParamsConsistent(a,s);let i=I.computeOutShape(t.map(g=>g.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(g=>y.sizeFromShape(g.shape)>0);if(c.length===1)return ze({inputs:{x:c[0]},backend:e});if(c[0].dtype==="complex64"){let g=c.map(T=>Or({inputs:{input:T},backend:e})),h=c.map(T=>Ao({inputs:{input:T},backend:e})),x=Hs({inputs:g,backend:e,attrs:{axis:s}}),b=Hs({inputs:h,backend:e,attrs:{axis:s}}),S=we({inputs:{real:x,imag:b},backend:e});return g.forEach(T=>e.disposeIntermediateTensorInfo(T)),h.forEach(T=>e.disposeIntermediateTensorInfo(T)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),S}let l=c.map(g=>{let x=[-1,y.sizeFromShape(g.shape.slice(s))];return kt({inputs:{x:g},backend:e,attrs:{shape:x}})}),u=l.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));i=I.computeOutShape(l.map(g=>g.shape),1);let p=l[0].shape[0]===1,m=Xf(u,i,t[0].dtype,p),f=I.computeOutShape(c.map(g=>g.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var C_={kernelName:ca,backendName:"cpu",kernelFunc:Hs};v();function qw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:l,dimRoundingMode:u}=o;X([n,s],"conv2d");let p=I.convertConv2DDataFormat(c),m=I.computeConv2DInfo(n.shape,s.shape,a,l,i,u,!1,p),f=m.filterHeight,d=m.filterWidth,g=m.dilationHeight,h=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,S=m.dataFormat==="channelsLast",T=new Ot(m.outShape,n.dtype),$=y.computeStrides(n.shape),A=y.computeStrides(s.shape),D=$[0],_=S?$[1]:$[2],L=S?$[2]:1,B=S?1:$[1],V=T.strides[0],W=S?T.strides[1]:T.strides[2],G=S?T.strides[2]:1,K=S?1:T.strides[1],H=e.data.get(n.dataId).values,Y=e.data.get(s.dataId).values,Z=T.values;for(let j=0;j<m.batchSize;++j){let Q=j*D,et=j*V;for(let rt=0;rt<m.outHeight;++rt){let st=et+rt*W,ot=rt*m.strideHeight-b;for(let it=0;it<f;++it){let nt=ot+it*g;if(nt<0||nt>=m.inHeight)continue;let ut=it*A[0],xt=Q+nt*_;for(let wt=0;wt<m.outWidth;++wt){let yt=st+wt*G,$t=wt*m.strideWidth-x;for(let Rt=0;Rt<d;++Rt){let Gt=$t+Rt*h;if(Gt<0||Gt>=m.inWidth)continue;let jt=ut+Rt*A[1],fe=xt+Gt*L,Xt=jt;for(let Ut=0;Ut<m.inChannels;++Ut){let le=H[fe+Ut*B];for(let se=0;se<m.outChannels;++se)Z[yt+se*K]+=le*Y[Xt+se];Xt+=m.outChannels}}}}}}return e.makeTensorInfo(T.shape,T.dtype,Z)}var S_={kernelName:la,backendName:"cpu",kernelFunc:qw};v();function I6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:l,filterShape:u}=o;X([n,s],"conv2dBackpropFilter");let p=I.convertConv2DDataFormat(c),m=I.computeConv2DInfo(n.shape,u,a,1,i,l,!1,p),{strideHeight:f,strideWidth:d,filterHeight:g,filterWidth:h}=m,x=m.dataFormat==="channelsLast",b=new Ot(m.filterShape,"float32"),S=m.padInfo.left,T=m.padInfo.top,$=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,D=new Ot(n.shape,n.dtype,$),_=new Ot(s.shape,s.dtype,A);for(let L=0;L<g;++L){let B=Math.max(0,Math.ceil((T-L)/f)),V=Math.min(m.outHeight,(m.inHeight+T-L)/f);for(let W=0;W<h;++W){let G=Math.max(0,Math.ceil((S-W)/d)),K=Math.min(m.outWidth,(m.inWidth+S-W)/d);for(let H=0;H<m.inChannels;++H)for(let Y=0;Y<m.outChannels;++Y){let Z=0;for(let j=0;j<m.batchSize;++j)for(let Q=B;Q<V;++Q){let et=L+Q*f-T;for(let rt=G;rt<K;++rt){let st=W+rt*d-S;x?Z+=D.get(j,et,st,H)*_.get(j,Q,rt,Y):Z+=D.get(j,H,et,st)*_.get(j,Y,Q,rt)}}b.set(Z,L,W,H,Y)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var T_={kernelName:ua,backendName:"cpu",kernelFunc:I6};v();function k6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:l,dimRoundingMode:u}=o;X([n,s],"conv2dBackpropInput");let p=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=I.convertConv2DDataFormat(l),d=I.computeConv2DInfo(a,s.shape,i,1,c,u,!1,f),g=new Ot(d.inShape,"float32"),h=g.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[S,T,$]=p,{batchSize:A,filterHeight:D,filterWidth:_,inChannels:L,inHeight:B,inWidth:V,outChannels:W,outHeight:G,outWidth:K,strideHeight:H,strideWidth:Y}=d;f=d.dataFormat;let Z=D-1-d.padInfo.top,j=_-1-d.padInfo.left,Q=f==="channelsLast",et=g.strides[0],rt=Q?g.strides[1]:g.strides[2],st=Q?g.strides[2]:1,ot=Q?1:g.strides[1],it=m[0],nt=Q?m[1]:m[2],ut=Q?m[2]:1,xt=Q?1:m[1];for(let wt=0;wt<A;++wt)for(let yt=0;yt<L;++yt)for(let $t=0;$t<B;++$t){let Rt=$t-Z,Gt=Math.max(0,Math.ceil(Rt/H)),jt=Math.min(G,(D+Rt)/H);for(let fe=0;fe<V;++fe){let Xt=fe-j,Ut=Math.max(0,Math.ceil(Xt/Y)),le=Math.min(K,(_+Xt)/Y),se=0;for(let Oe=Gt;Oe<jt;++Oe){let fn=Oe*H-Rt;for(let Tr=Ut;Tr<le;++Tr){let Ks=Tr*Y-Xt,Vr=it*wt+nt*Oe+ut*Tr,_o=S*(D-1-fn)+T*(_-1-Ks)+$*yt;for(let dn=0;dn<W;++dn){let hn=x[Vr+xt*dn],gn=b[_o+dn];se+=hn*gn}}}let Do=et*wt+rt*$t+st*fe+ot*yt;h[Do]=se}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var N_={kernelName:pa,backendName:"cpu",kernelFunc:k6};v();function E6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o;X([n,s],"conv3d");let l=I.computeConv3DInfo(n.shape,s.shape,a,c,i),{filterDepth:u,filterHeight:p,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:g,padInfo:h}=l,x=h.front,b=h.left,S=h.top,T=new Ot(l.outShape,n.dtype),$=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,D=T.values,_=y.computeStrides(n.shape),L=y.computeStrides(s.shape);for(let B=0;B<l.batchSize;++B){let V=B*_[0],W=B*T.strides[0];for(let G=0;G<l.outDepth;++G){let K=W+G*T.strides[1],H=G*l.strideDepth-x;for(let Y=0;Y<u;++Y){let Z=H+Y*f;if(Z<0||Z>=l.inDepth)continue;let j=Y*L[0],Q=V+Z*_[1];for(let et=0;et<l.outHeight;++et){let rt=K+et*T.strides[2],st=et*l.strideHeight-S;for(let ot=0;ot<p;++ot){let it=st+ot*d;if(it<0||it>=l.inHeight)continue;let nt=j+ot*L[1],ut=Q+it*_[2];for(let xt=0;xt<l.outWidth;++xt){let wt=rt+xt*l.outChannels,yt=xt*l.strideWidth-b;for(let $t=0;$t<m;++$t){let Rt=yt+$t*g;if(Rt<0||Rt>=l.inWidth)continue;let Gt=nt+$t*L[2],jt=ut+Rt*l.inChannels,fe=Gt;for(let Xt=0;Xt<l.inChannels;++Xt){let Ut=$[jt+Xt];for(let le=0;le<l.outChannels;++le)D[wt+le]+=Ut*A[fe+le];fe+=l.outChannels}}}}}}}}return e.makeTensorInfo(T.shape,T.dtype,T.values)}var v_={kernelName:ma,backendName:"cpu",kernelFunc:E6};v();function $6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o;X([n,s],"conv3dBackpropFilterV2");let l=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=I.computeConv3DInfo(n.shape,c,a,1,i),m=p.strideDepth,f=p.strideHeight,d=p.strideWidth,g=p.filterDepth,h=p.filterHeight,x=p.filterWidth,b=new Ot(p.filterShape,"float32"),S=b.values,[T,$,A,D]=b.strides,_=e.data.get(s.dataId).values,[L,B,V,W]=u,G=e.data.get(n.dataId).values,[K,H,Y,Z]=l,j=p.padInfo.front,Q=p.padInfo.left,et=p.padInfo.top;for(let rt=0;rt<g;++rt){let st=Math.max(0,Math.ceil((j-rt)/m)),ot=Math.min(p.outDepth,(p.inDepth+j-rt)/m),it=rt*T;for(let nt=0;nt<h;++nt){let ut=Math.max(0,Math.ceil((et-nt)/f)),xt=Math.min(p.outHeight,(p.inHeight+et-nt)/f),wt=nt*$+it;for(let yt=0;yt<x;++yt){let $t=Math.max(0,Math.ceil((Q-yt)/d)),Rt=Math.min(p.outWidth,(p.inWidth+Q-yt)/d),Gt=yt*A+wt;for(let jt=0;jt<p.inChannels;++jt){let fe=jt*D+Gt;for(let Xt=0;Xt<p.outChannels;++Xt){let Ut=0;for(let le=0;le<p.batchSize;++le){let se=le*K,Do=le*L;for(let Oe=st;Oe<ot;++Oe){let Tr=(rt+Oe*m-j)*H+se,Ks=Oe*B+Do;for(let Vr=ut;Vr<xt;++Vr){let dn=(nt+Vr*f-et)*Y+Tr,hn=Vr*V+Ks;for(let gn=$t;gn<Rt;++gn){let Kh=(yt+gn*d-Q)*Z+dn,qh=gn*W+hn;Ut+=G[Kh+jt]*_[qh+Xt]}}}}S[fe+Xt]=Ut}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var I_={kernelName:Yl,backendName:"cpu",kernelFunc:$6};v();function R6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o;X([n],"conv3dBackpropInputV2");let l=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=I.computeConv3DInfo(c,s.shape,i,1,a),m=new Ot(p.inShape,"float32"),f=m.values,[d,g,h,x]=m.strides,b=e.data.get(n.dataId).values,[S,T,$,A]=l,D=e.data.get(s.dataId).values,[_,L,B,V]=u,{batchSize:W,filterDepth:G,filterHeight:K,filterWidth:H,inChannels:Y,inDepth:Z,inHeight:j,inWidth:Q,outChannels:et,outDepth:rt,outHeight:st,outWidth:ot,strideDepth:it,strideHeight:nt,strideWidth:ut}=p,xt=G-1-p.padInfo.front,wt=K-1-p.padInfo.top,yt=H-1-p.padInfo.left;for(let $t=0;$t<W;++$t)for(let Rt=0;Rt<Y;++Rt)for(let Gt=0;Gt<Z;++Gt){let jt=Gt-xt,fe=Math.max(0,Math.ceil(jt/it)),Xt=Math.min(rt,(G+jt)/it);for(let Ut=0;Ut<j;++Ut){let le=Ut-wt,se=Math.max(0,Math.ceil(le/nt)),Do=Math.min(st,(K+le)/nt);for(let Oe=0;Oe<Q;++Oe){let fn=Oe-yt,Tr=Math.max(0,Math.ceil(fn/ut)),Ks=Math.min(ot,(H+fn)/ut),Vr=0;for(let _o=fe;_o<Xt;++_o){let dn=_o*it-jt;for(let hn=se;hn<Do;++hn){let gn=hn*nt-le;for(let Hl=Tr;Hl<Ks;++Hl){let Kh=Hl*ut-fn,qh=S*$t+T*_o+$*hn+A*Hl,VO=_*(G-1-dn)+L*(K-1-gn)+B*(H-1-Kh)+V*Rt;for(let Kp=0;Kp<et;++Kp){let zO=b[qh+Kp],WO=D[VO+Kp];Vr+=zO*WO}}}}f[d*$t+g*Gt+h*Ut+x*Oe+Rt]=Vr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var k_={kernelName:fa,backendName:"cpu",kernelFunc:R6};v();var A6=gt("Cos",r=>Math.cos(r)),E_={kernelName:"Cos",backendName:"cpu",kernelFunc:A6};v();var D6=gt(Rn,r=>Math.cosh(r)),$_={kernelName:Rn,backendName:"cpu",kernelFunc:D6};v();function _6(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:l}=o,[u,p,m,f]=n.shape,d=s.shape[0],[g,h]=i,x=lt([d,g,h,f],"float32"),b=e.data.get(s.dataId).values,S=e.data.get(a.dataId).values,T=e.data.get(n.dataId).values,$=y.computeStrides(n.shape),A=y.computeStrides(x.shape);for(let D=0;D<d;D++){let _=D*4,L=b[_],B=b[_+1],V=b[_+2],W=b[_+3],G=S[D];if(G>=u)continue;let K=g>1?(V-L)*(p-1)/(g-1):0,H=h>1?(W-B)*(m-1)/(h-1):0;for(let Y=0;Y<g;Y++){let Z=g>1?L*(p-1)+Y*K:.5*(L+V)*(p-1);if(Z<0||Z>p-1){for(let j=0;j<h;j++)for(let Q=0;Q<f;Q++){let et=Q+j*A[2]+Y*A[1]+D*A[0];x.values[et]=l}continue}if(c==="bilinear"){let j=Math.floor(Z),Q=Math.ceil(Z),et=Z-j;for(let rt=0;rt<h;rt++){let st=h>1?B*(m-1)+rt*H:.5*(B+W)*(m-1);if(st<0||st>m-1){for(let ut=0;ut<f;ut++){let xt=ut+rt*A[2]+Y*A[1]+D*A[0];x.values[xt]=l}continue}let ot=Math.floor(st),it=Math.ceil(st),nt=st-ot;for(let ut=0;ut<f;ut++){let xt=ut+ot*$[2]+j*$[1]+G*$[0],wt=T[xt];xt=ut+it*$[2]+j*$[1]+G*$[0];let yt=T[xt];xt=ut+ot*$[2]+Q*$[1]+G*$[0];let $t=T[xt];xt=ut+it*$[2]+Q*$[1]+G*$[0];let Rt=T[xt],Gt=wt+(yt-wt)*nt,jt=$t+(Rt-$t)*nt;xt=ut+rt*A[2]+Y*A[1]+D*A[0],x.values[xt]=Gt+(jt-Gt)*et}}}else for(let j=0;j<h;++j){let Q=h>1?B*(m-1)+j*H:.5*(B+W)*(m-1);if(Q<0||Q>m-1){for(let st=0;st<f;st++){let ot=st+j*A[2]+Y*A[1]+D*A[0];x.values[ot]=l}continue}let et=Math.round(Q),rt=Math.round(Z);for(let st=0;st<f;st++){let ot=st+et*$[2]+rt*$[1]+G*$[0],it=st+j*A[2]+Y*A[1]+D*A[0];x.values[it]=T[ot]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var R_={kernelName:xa,backendName:"cpu",kernelFunc:_6};v();function F6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;X(n,"cumprod");let c=I.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=ee({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=pe(l.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let S=g(x,b);if(b===0)m[S]=a?1:f[S];else{let T=g(x,b-1);m[S]=a?f[T]*m[T]:f[S]*m[T]}}let h=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=I.getUndoAxesPermutation(c),b=ee({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),b}return h}var A_={kernelName:ha,backendName:"cpu",kernelFunc:F6};v();function O6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;X(n,"cumsum");let c=I.getAxesPermutation([s],n.shape.length),l=n;c!=null&&(l=ee({inputs:{x:n},backend:e,attrs:{perm:c}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let p=pe(l.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(l.shape),p),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let S=g(x,b);if(b===0)m[S]=a?0:f[S];else{let T=g(x,b-1);m[S]=a?f[T]+m[T]:f[S]+m[T]}}let h=e.makeTensorInfo(l.shape,p,m);if(c!=null){let x=I.getUndoAxesPermutation(c),b=ee({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),b}return h}var D_={kernelName:ga,backendName:"cpu",kernelFunc:O6};v();function P6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=$l(c,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}else if(n.shape.length===2){let c=e.bufferSync(n),l=e.bufferSync(s),u=jf(c,l,a,i);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var __={kernelName:ya,backendName:"cpu",kernelFunc:P6};v();function L6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],c=n.shape[1],l=n.shape[2],u=n.shape[3],p=c*s,m=l*s,f=u/(s*s),d=e.data.get(n.dataId).values,g=new Float32Array(i*p*m*f),h=0;for(let x=0;x<i;++x)for(let b=0;b<p;++b){let S=Math.floor(b/s),T=b%s;for(let $=0;$<m;++$){let A=Math.floor($/s),D=$%s,_=(T*s+D)*f;for(let L=0;L<f;++L){let V=L+_+u*(A+l*(S+c*x));g[h++]=d[V]}}}return e.makeTensorInfo([i,p,m,f],n.dtype,g)}var F_={kernelName:ba,backendName:"cpu",kernelFunc:L6};v();function jw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:l}=o;X([n,s],"depthwiseConv2DNative");let u=y.computeStrides(n.shape),p=y.computeStrides(s.shape),m=c;m==null&&(m=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=I.computeConv2DInfo(n.shape,s.shape,a,m,i,l,!0),{filterHeight:d,filterWidth:g,dilationHeight:h,dilationWidth:x,padInfo:b}=f,S=b.left,T=b.top,$=f.outChannels/f.inChannels,A=new Ot(f.outShape,n.dtype),D=e.data.get(n.dataId).values,_=e.data.get(s.dataId).values,L=A.values;for(let B=0;B<f.batchSize;++B){let V=B*u[0],W=B*A.strides[0];for(let G=0;G<f.outHeight;++G){let K=W+G*A.strides[1],H=G*f.strideHeight-T;for(let Y=0;Y<d;++Y){let Z=H+Y*h;if(Z<0||Z>=f.inHeight)continue;let j=Y*p[0],Q=V+Z*u[1];for(let et=0;et<f.outWidth;++et){let rt=K+et*A.strides[2],st=et*f.strideWidth-S;for(let ot=0;ot<g;++ot){let it=st+ot*x;if(it<0||it>=f.inWidth)continue;let nt=j+ot*p[1],ut=Q+it*f.inChannels,xt=rt,wt=nt;for(let yt=0;yt<f.inChannels;++yt){let $t=D[ut+yt];for(let Rt=0;Rt<$;++Rt)L[xt+Rt]+=$t*_[wt+Rt];xt+=$,wt+=$}}}}}}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var O_={kernelName:wa,backendName:"cpu",kernelFunc:jw};v();function B6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,filterShape:u}=o;X([n,s],"depthwiseConv2dNativeBackpropFilter");let p=I.computeConv2DInfo(n.shape,u,a,i,c,l,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:g}=p,h=new Ot(p.filterShape,"float32"),x=p.padInfo.left,b=p.padInfo.top,S=p.outChannels/p.inChannels,T=e.data.get(n.dataId).values,$=new Ot(n.shape,n.dtype,T),A=e.data.get(s.dataId).values,D=new Ot(s.shape,s.dtype,A);for(let _=0;_<d;++_){let L=Math.max(0,Math.ceil((b-_)/m)),B=Math.min(p.outHeight,(p.inHeight+b-_)/m);for(let V=0;V<g;++V){let W=Math.max(0,Math.ceil((x-V)/f)),G=Math.min(p.outWidth,(p.inWidth+x-V)/f);for(let K=0;K<p.outChannels;++K){let H=Math.trunc(K/S),Y=K%S,Z=0;for(let j=0;j<p.batchSize;++j)for(let Q=L;Q<B;++Q){let et=_+Q*m-b;for(let rt=W;rt<G;++rt){let st=V+rt*f-x;Z+=$.get(j,et,st,H)*D.get(j,Q,rt,K)}}h.set(Z,_,V,H,Y)}}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var P_={kernelName:Ca,backendName:"cpu",kernelFunc:B6};v();function M6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:l,inputShape:u}=o;X([n,s],"depthwiseConv2DNativeBackpropInput");let p=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=I.computeConv2DInfo(u,s.shape,a,i,c,l,!0),d=new Ot(f.inShape,"float32"),g=d.values,[h,x,b]=d.strides,S=e.data.get(n.dataId).values,[T,$,A]=p,D=e.data.get(s.dataId).values,[_,L,B]=m,{batchSize:V,filterHeight:W,filterWidth:G,inChannels:K,inHeight:H,inWidth:Y,outChannels:Z,outHeight:j,outWidth:Q,strideHeight:et,strideWidth:rt}=f,st=W-1-f.padInfo.top,ot=G-1-f.padInfo.left,it=Z/K;for(let nt=0;nt<V;++nt)for(let ut=0;ut<K;++ut)for(let xt=0;xt<H;++xt){let wt=xt-st,yt=Math.max(0,Math.ceil(wt/et)),$t=Math.min(j,(W+wt)/et);for(let Rt=0;Rt<Y;++Rt){let Gt=Rt-ot,jt=Math.max(0,Math.ceil(Gt/rt)),fe=Math.min(Q,(G+Gt)/rt),Xt=0;for(let Ut=yt;Ut<$t;++Ut){let le=Ut*et-wt;for(let se=jt;se<fe;++se){let Do=se*rt-Gt,Oe=T*nt+$*Ut+A*se,fn=_*(W-1-le)+L*(G-1-Do)+B*ut;for(let Tr=0;Tr<it;++Tr){let Ks=ut*it+Tr,Vr=S[Oe+Ks],_o=D[fn+Tr];Xt+=Vr*_o}}}g[h*nt+x*xt+b*Rt+ut]=Xt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var L_={kernelName:Sa,backendName:"cpu",kernelFunc:M6};v();function V6(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=lt([n,n],o.dtype),i=a.values;for(let l=0;l<s.length;l++)i[l*n+l]=s[l];let c=[...o.shape,...o.shape];return e.makeTensorInfo(c,a.dtype,a.values)}var B_={kernelName:Ta,backendName:"cpu",kernelFunc:V6};v();var M_={kernelName:Na,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,c=t,l=c.data.get(o.dataId).values,u=o.shape.length,p=c.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:g,inChannels:h,outHeight:x,outWidth:b,padInfo:S,strideHeight:T,strideWidth:$,filterHeight:A,filterWidth:D,dilationHeight:_,dilationWidth:L,outShape:B}=I.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),V=y.sizeFromShape(B),W=B.length,G=y.getArrayFromDType(o.dtype,V);for(let H=0;H<f;++H)for(let Y=0;Y<x;++Y){let Z=Y*T-S.top;for(let j=0;j<b;++j){let Q=j*$-S.left;for(let et=0;et<h;++et){let rt=Number.MIN_SAFE_INTEGER;for(let ot=0;ot<A;++ot){let it=Z+ot*_;if(it>=0&&it<d)for(let nt=0;nt<D;++nt){let ut=Q+nt*L;if(ut>=0&&ut<g){let xt=y.locToIndex([H,it,ut,et],u,y.computeStrides(o.shape)),wt=y.locToIndex([ot,nt,et],m,y.computeStrides(n.shape)),yt=l[xt]+p[wt];yt>rt&&(rt=yt)}}}let st=y.locToIndex([H,Y,j,et],W,y.computeStrides(B));G[st]=rt}}}return{dataId:c.write(y.toTypedArray(G,o.dtype),B,o.dtype),shape:B,dtype:o.dtype}}};v();var V_={kernelName:tm,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,l=t,u=y.toNestedArray(o.shape,l.data.get(o.dataId).values),p=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:S,strideWidth:T,filterHeight:$,filterWidth:A,dilationHeight:D,dilationWidth:_,outShape:L}=I.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===L.length,()=>`Error in ${tm}, dy must have the same rank as output ${L.length}, but got ${s.rank}`);let B=y.toNestedArray(L,l.data.get(s.dataId).values),V=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let G=0;G<m;++G)for(let K=0;K<h;++K){let H=K*S-b.top;for(let Y=0;Y<x;++Y){let Z=Y*T-b.left;for(let j=0;j<g;++j){let Q=Number.MIN_SAFE_INTEGER,et=0,rt=0;for(let st=0;st<$;++st){let ot=H+st*D;if(ot>=0&&ot<f)for(let it=0;it<A;++it){let nt=Z+it*_;if(nt>=0&&nt<d){let ut=u[G][ot][nt][j]+p[st][it][j];ut>Q&&(Q=ut,et=st,rt=it)}}}V[et][rt][j]+=B[G][K][Y][j]}}}return{dataId:l.write(y.toTypedArray(V,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};v();var z_={kernelName:Jp,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,l=t,u=y.toNestedArray(o.shape,l.data.get(o.dataId).values),p=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:S,strideWidth:T,filterHeight:$,filterWidth:A,dilationHeight:D,dilationWidth:_,outShape:L}=I.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===L.length,()=>`Error in ${Jp}, dy must have the same rank as output ${L.length}, but got ${s.rank}`);let B=y.toNestedArray(L,l.data.get(s.dataId).values),V=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let G=0;G<m;++G)for(let K=0;K<h;++K){let H=K*S-b.top;for(let Y=0;Y<x;++Y){let Z=Y*T-b.left;for(let j=0;j<g;++j){let Q=Number.MIN_SAFE_INTEGER,et=H<0?0:H,rt=Z<0?0:Z;for(let st=0;st<$;++st){let ot=H+st*D;if(ot>=0&&ot<f)for(let it=0;it<A;++it){let nt=Z+it*_;if(nt>=0&&nt<d){let ut=u[G][ot][nt][j]+p[st][it][j];ut>Q&&(Q=ut,et=ot,rt=nt)}}}V[G][et][rt][j]+=B[G][K][Y][j]}}}return{dataId:l.write(y.toTypedArray(V,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};v();function z6(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{canvas:s,options:a}=o,{contextOptions:i,imageOptions:c}=a||{},l=c?.alpha||1,u=i?.contextType||"2d";if(u!=="2d")throw new Error(`Context type ${i.contextType} is not supported by the CPU backend.`);let p=s.getContext(u,i?.contextAttributes||{});if(p==null)throw new Error(`Could not get the context with ${u} type.`);let[m,f]=n.shape.slice(0,2),d=n.shape.length===2?1:n.shape[2],g=e.data.get(n.dataId).values,h=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(f*m*4);for(let S=0;S<m*f;++S){let T=[0,0,0,255*l];for(let A=0;A<d;A++){let D=g[S*d+A];if(n.dtype==="float32"){if(D<0||D>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${D}.`)}else if(n.dtype==="int32"&&(D<0||D>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${D}.`);d===1?(T[0]=D*h,T[1]=D*h,T[2]=D*h):T[A]=D*h}let $=S*4;x[$+0]=Math.round(T[0]),x[$+1]=Math.round(T[1]),x[$+2]=Math.round(T[2]),x[$+3]=Math.round(T[3])}s.width=f,s.height=m;let b=new ImageData(x,f,m);return p.putImageData(b,0,0),n}var W_={kernelName:Dc,backendName:"cpu",kernelFunc:z6};v();v();function mn(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;X(n,"sum");let i;n.dtype==="bool"?i=Pr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=ze({inputs:{x:n},backend:e});let c=i.shape.length,l=y.parseAxisParam(s,i.shape),u=I.getAxesPermutation(l,c),p=l,m=i;u!=null&&(m=ee({inputs:{x:i},backend:e,attrs:{perm:u}}),p=I.getInnerMostAxes(p.length,c)),I.assertAxesAreInnerMostDims("sum",p,m.shape.length);let[f,d]=I.computeOutAndReduceShapes(m.shape,p),g=I.upcastType(m.dtype,"int32"),h=kl(e,f,g),x=y.sizeFromShape(d),b=e.data.get(h.dataId).values,S=e.data.get(m.dataId).values;for(let T=0;T<b.length;++T){let $=T*x,A=0;for(let D=0;D<x;++D)A+=S[$+D];b[T]=A}if(a){let T=I.expandShapeToKeepDim(h.shape,l),$=h;h=kt({inputs:{x:h},backend:e,attrs:{shape:T}}),e.disposeIntermediateTensorInfo($)}return e.disposeIntermediateTensorInfo(i),u!=null&&e.disposeIntermediateTensorInfo(m),h}var G_={kernelName:"Sum",backendName:"cpu",kernelFunc:mn};function W6(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(a.length,c,s);let{path:l,steps:u}=I.getEinsumComputePath(i,c),p=u.length,m=null,f=a.length,d=[];for(let g=0;g<p;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:b}=I.getEinsumPermutation(f,c[h]),S;I.isIdentityPermutation(x)?S=s[h]:(S=ee({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(S));let T=S.shape.slice();for(let $=0;$<b.length;++$)T.splice(b[$],0,1);y.arraysEqual(S.shape,T)||(S=kt({inputs:{x:S},backend:e,attrs:{shape:T}}),d.push(S)),m===null?m=S:(m=gc({inputs:{a:S,b:m},backend:e}),d.push(m))}g<p-1&&(l[g]>=0&&(m=mn({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var U_={kernelName:va,backendName:"cpu",kernelFunc:W6};v();function G6(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;X([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let c=0;c<a.length;++c){let l=a[c];l>=0?s[c]=i[c]:s[c]=i[c]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var H_={kernelName:Zl,backendName:"cpu",kernelFunc:G6};v();var U6=I.ERF_P,H6=I.ERF_A1,K6=I.ERF_A2,q6=I.ERF_A3,j6=I.ERF_A4,X6=I.ERF_A5,Y6=gt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+U6*e);return t*(1-((((X6*o+j6)*o+q6)*o+K6)*o+H6)*o*Math.exp(-e*e))}),K_={kernelName:"Erf",backendName:"cpu",kernelFunc:Y6};v();function Wl(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),c=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+s+1),i.splice(c,0,1),kt({inputs:{x:n},backend:e,attrs:{shape:i}})}var q_={kernelName:$a,backendName:"cpu",kernelFunc:Wl};v();v();v();var Z6=It((r,t)=>r/t),Vp=Dt(An,Z6),zp={kernelName:An,backendName:"cpu",kernelFunc:Vp};function Gh(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,c=a.complexTensorInfos.imag,l=[n,s],u=y.sizeFromShape(l),p=y.getTypedArrayFromDType("float32",u),m=y.getTypedArrayFromDType("float32",u);for(let h=0;h<n;h++){let x=Br({inputs:{x:i},backend:e,attrs:{begin:[h,0],size:[1,s]}}),b=Br({inputs:{x:c},backend:e,attrs:{begin:[h,0],size:[1,s]}}),S=we({inputs:{real:x,imag:b},backend:e}),{real:T,imag:$}=Q6(S,t,e),A=I.mergeRealAndImagArrays(T,$);for(let D=0;D<s;D++){let _=I.getComplexWithIndex(A,D);p[h*s+D]=_.real,m[h*s+D]=_.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(S)}let f=e.makeTensorInfo(l,"float32",p),d=e.makeTensorInfo(l,"float32",m),g=we({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}function Q6(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(J6(o)){let i=Xw(s,a,o,t,e),c=[r.shape[0],r.shape[1]];if(t){let l=e.makeTensorInfo(c,"float32",i.real),u=e.makeTensorInfo(c,"float32",i.imag),p=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=ze({inputs:{x:p},backend:e}),f=zp.kernelFunc({inputs:{a:l,b:p},backend:e}),d=zp.kernelFunc({inputs:{a:u,b:m},backend:e}),g=e.data.get(f.dataId).values,h=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:g,imag:h}}return i}else{let i=I.mergeRealAndImagArrays(s,a),c=tX(i,o,t);return I.splitRealAndImagArrays(c)}}function J6(r){return(r&r-1)===0}function Xw(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=I.mergeRealAndImagArrays(r,t),a=e/2,i=I.complexWithEvenIndex(s),c=i.real,l=i.imag,u=[c.length],p=n.makeTensorInfo(u,"float32",c),m=n.makeTensorInfo(u,"float32",l),f=we({inputs:{real:p,imag:m},backend:n}),d=I.complexWithOddIndex(s),g=d.real,h=d.imag,x=[g.length],b=n.makeTensorInfo(x,"float32",g),S=n.makeTensorInfo(x,"float32",h),T=we({inputs:{real:b,imag:S},backend:n}),$=Xw(c,l,a,o,n),A=$.real,D=$.imag,_=[A.length],L=n.makeTensorInfo(_,"float32",A),B=n.makeTensorInfo(_,"float32",D),V=we({inputs:{real:L,imag:B},backend:n}),W=Xw(g,h,a,o,n),G=W.real,K=W.imag,H=[G.length],Y=n.makeTensorInfo(H,"float32",G),Z=n.makeTensorInfo(H,"float32",K),j=we({inputs:{real:Y,imag:Z},backend:n}),Q=I.exponents(e,o),et=[Q.real.length],rt=n.makeTensorInfo(et,"float32",Q.real),st=n.makeTensorInfo(et,"float32",Q.imag),ot=we({inputs:{real:rt,imag:st},backend:n}),it=gc({inputs:{a:ot,b:j},backend:n}),nt=$o({inputs:{a:V,b:it},backend:n}),ut=Rp({inputs:{a:V,b:it},backend:n}),xt=Or({inputs:{input:nt},backend:n}),wt=Or({inputs:{input:ut},backend:n}),yt=Ao({inputs:{input:nt},backend:n}),$t=Ao({inputs:{input:ut},backend:n}),Rt=Hs({inputs:[xt,wt],backend:n,attrs:{axis:0}}),Gt=Hs({inputs:[yt,$t],backend:n,attrs:{axis:0}}),jt=n.data.get(Rt.dataId).values,fe=n.data.get(Gt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(T),n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(B),n.disposeIntermediateTensorInfo(V),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(st),n.disposeIntermediateTensorInfo(ot),n.disposeIntermediateTensorInfo(it),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(ut),n.disposeIntermediateTensorInfo(xt),n.disposeIntermediateTensorInfo(yt),n.disposeIntermediateTensorInfo(wt),n.disposeIntermediateTensorInfo($t),n.disposeIntermediateTensorInfo(Rt),n.disposeIntermediateTensorInfo(Gt),{real:jt,imag:fe}}function tX(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let c=I.exponent(n*i,t,e),l=I.getComplexWithIndex(r,i);s+=l.real*c.real-l.imag*c.imag,a+=l.real*c.imag+l.imag*c.real}e&&(s/=t,a/=t),I.assignToTypedArray(o,s,a,n)}return o}function eX(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=kt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=Gh(i,!1,e),l=kt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),l}var j_={kernelName:"FFT",backendName:"cpu",kernelFunc:eX};v();function Wp(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return rX(i,n,a),t.makeTensorInfo(o,a,i)}var X_={kernelName:Ra,backendName:"cpu",kernelFunc:Wp};function rX(r,t,e){r.fill(t)}v();var Y_={kernelName:Aa,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,c,l]=o.shape,u=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*c*i*l;for(let d=0;d<i;d++){let g=d*(c*l);for(let h=0;h<c;h++){let x=h*l;for(let b=0;b<l;b++){let S=Math.round(c-h-1),T=f+g+x+b,$=u[T];if(S>=0&&S<c){let A=S*l,D=f+g+A+b;$=u[D]}s[T]=$}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};v();function oX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=qw({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(a){let h=g;if(u==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=kt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=$o({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=$o({inputs:{a:g,b:a},backend:e});e.disposeIntermediateTensorInfo(h)}if(f){let h=g;if(u==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=kt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=Tc(e,g,f,x,d),e.disposeIntermediateTensorInfo(x)}else g=Tc(e,g,f,i,d);e.disposeIntermediateTensorInfo(h)}return g}var Z_={kernelName:fs,backendName:"cpu",kernelFunc:oX};v();function nX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=jw({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:l,dataFormat:u,dilations:p,dimRoundingMode:m}});if(a){let h=g;g=$o({inputs:{a:g,b:a},backend:e}),e.disposeIntermediateTensorInfo(h)}if(f){let h=g;g=Tc(e,g,f,i,d),e.disposeIntermediateTensorInfo(h)}return g}var Q_={kernelName:ds,backendName:"cpu",kernelFunc:nX};v();function sX(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[c,l,u,p]=I.prepareAndValidate(o,n);if(l===0)return e.makeTensorInfo(c,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=Yf(m,f,o.dtype,l,i,u,p,o.shape,s);return e.makeTensorInfo(c,o.dtype,d.values)}var J_={kernelName:Fa,backendName:"cpu",kernelFunc:sX};v();function aX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;X([n,s],"gatherV2");let c=y.parseAxisParam(a,n.shape)[0],l=e.data.get(s.dataId).values,u=n.shape[c];for(let T=0;T<l.length;++T){let $=l[T];y.assert($<=u-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${u-1}]`)}let p=i;i==null&&(p=0);let m=y.sizeFromShape(s.shape),f=I.segment_util.collectGatherOpShapeInfo(n,s,c,p),d=kt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=kt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),h=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),b=e.bufferSync(d),S=Zf(b,x,h);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,S.dtype,S.values)}var tF={kernelName:_a,backendName:"cpu",kernelFunc:aX};v();function iX(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=kt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=Gh(i,!0,e),l=kt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),l}var eF={kernelName:Oa,backendName:"cpu",kernelFunc:iX};v();var cX=gt(Bn,r=>Number.isFinite(r)?1:0,"bool"),rF={kernelName:Bn,backendName:"cpu",kernelFunc:cX};v();var lX=gt(Mn,r=>Math.abs(r)===1/0?1:0,"bool"),oF={kernelName:Mn,backendName:"cpu",kernelFunc:lX};v();var uX=gt(Vn,r=>Number.isNaN(r)?1:0,"bool"),nF={kernelName:Vn,backendName:"cpu",kernelFunc:uX};v();function pX(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Qf(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var sF={kernelName:Ba,backendName:"cpu",kernelFunc:pX};v();var mX=gt(Gn,r=>Math.log1p(r)),aF={kernelName:Gn,backendName:"cpu",kernelFunc:mX};v();var fX=It((r,t)=>r&&t),dX=Dt(Un,fX,null,"bool"),iF={kernelName:Un,backendName:"cpu",kernelFunc:dX};v();var hX=gt(Hn,r=>r?0:1,"bool"),cF={kernelName:Hn,backendName:"cpu",kernelFunc:hX};v();var gX=It((r,t)=>r||t),xX=Dt(Kn,gX,null,"bool"),lF={kernelName:Kn,backendName:"cpu",kernelFunc:xX};v();function yX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o;X(n,"LRN");let l=n.shape[3],u=l-1,p=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(g){let h=g%l,x=g-h+Math.max(0,h-s),b=g-h+Math.min(h+s,u),S=0;for(;x<=b;x++){let T=p[x];S+=T*T}return S}for(let g=0;g<m;g++){let h=d(g),x=p[g]*Math.pow(a+i*h,-c);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var uF={kernelName:"LRN",backendName:"cpu",kernelFunc:yX};v();function bX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:l,beta:u}=o;X(a,"LRNGrad");let p=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,h=new Float32Array(p),x=p;for(let b=0;b<x;b++){let S=b%m,T=b-S+Math.max(0,S-i),$=b-S+Math.min(m,S+i+1),A=0;for(let D=T;D<$;D++)A+=Math.pow(d[D],2);A=l*A+c;for(let D=T;D<$;D++){let _=-2*l*u*d[D]*g[b]/A;b===D&&(_+=Math.pow(A,-u)),_*=f[b],h[D]+=_}}return e.makeTensorInfo(a.shape,n.dtype,h)}var pF={kernelName:Ql,backendName:"cpu",kernelFunc:bX};v();v();v();function Yw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,c=n.shape,l=c.length,u=y.parseAxisParam(s,c),p=u,m=I.getAxesPermutation(p,l),f=i.data.get(n.dataId).values;if(m!=null){let T=new Array(l);for(let $=0;$<T.length;$++)T[$]=c[m[$]];f=Rl(f,c,n.dtype,m,T),p=I.getInnerMostAxes(p.length,l),c=T}X(n,"max"),I.assertAxesAreInnerMostDims("max",p,l);let[d,g]=I.computeOutAndReduceShapes(c,p),h=y.sizeFromShape(g),x=Jf(f,h,d,n.dtype),b=i.write(x,d,n.dtype),S=d;return a&&(S=I.expandShapeToKeepDim(d,u)),{dataId:b,shape:S,dtype:n.dtype}}var mF={kernelName:"Max",backendName:"cpu",kernelFunc:Yw};v();function wX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;X(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,l=1;y.assert(I.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let u=I.computePool2DInfo(n.shape,s,a,l,i,c),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=ze({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=zl(m,n.shape,n.dtype,f,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var fF={kernelName:Va,backendName:"cpu",kernelFunc:wX};v();function CX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:l}=o;X(n,"maxPool3d");let u=I.computePool3DInfo(n.shape,s,a,1,i,c,l),p=e.data.get(n.dataId).values,m=Wh(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var dF={kernelName:za,backendName:"cpu",kernelFunc:CX};v();function SX(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:l}=o;X([n,s],"maxPool3DGrad");let u=I.computePool3DInfo(s.shape,a,i,1,c,l),p=e.bufferSync(s),m=l_(p,u),f=u.strideDepth,d=u.strideHeight,g=u.strideWidth,h=u.dilationDepth,x=u.dilationHeight,b=u.dilationWidth,S=u.effectiveFilterDepth,T=u.effectiveFilterHeight,$=u.effectiveFilterWidth,A=S-1-u.padInfo.front,D=$-1-u.padInfo.left,_=T-1-u.padInfo.top,L=lt(s.shape,"float32"),B=e.bufferSync(n);for(let V=0;V<u.batchSize;++V)for(let W=0;W<u.inChannels;++W)for(let G=0;G<u.inDepth;++G)for(let K=0;K<u.inHeight;++K)for(let H=0;H<u.inWidth;++H){let Y=G-A,Z=K-_,j=H-D,Q=0;for(let et=0;et<S;et+=h){let rt=(Y+et)/f;if(!(rt<0||rt>=u.outDepth||Math.floor(rt)!==rt))for(let st=0;st<T;st+=x){let ot=(Z+st)/d;if(!(ot<0||ot>=u.outHeight||Math.floor(ot)!==ot))for(let it=0;it<$;it+=b){let nt=(j+it)/g;if(nt<0||nt>=u.outWidth||Math.floor(nt)!==nt)continue;let ut=S*T*$-1-m.get(V,rt,ot,nt,W),xt=et*T*$+st*$+it,wt=ut===xt?1:0;if(wt===0)continue;let yt=B.get(V,rt,ot,nt,W);Q+=yt*wt}}}L.set(Q,V,G,K,H,W)}return e.makeTensorInfo(L.shape,L.dtype,L.values)}var hF={kernelName:tu,backendName:"cpu",kernelFunc:SX};v();function TX(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;X([s,a],"maxPoolGrad");let{filterSize:c,strides:l,pad:u,dimRoundingMode:p}=o,m=I.computePool2DInfo(i.shape,c,l,1,u,p),f=e.data.get(i.dataId).values,d=lt(m.outShape,i.dtype,zh(f,i.shape,i.dtype,m).values),g=m.strideHeight,h=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,S=m.effectiveFilterHeight,T=m.effectiveFilterWidth,$=T-1-m.padInfo.left,A=S-1-m.padInfo.top,D=lt(i.shape,"float32"),_=e.data.get(n.dataId).values,L=lt(n.shape,"float32",_);for(let B=0;B<m.batchSize;++B)for(let V=0;V<m.inChannels;++V)for(let W=0;W<m.inHeight;++W)for(let G=0;G<m.inWidth;++G){let K=W-A,H=G-$,Y=0;for(let Z=0;Z<S;Z+=x){let j=(K+Z)/g;if(!(j<0||j>=m.outHeight||Math.floor(j)!==j))for(let Q=0;Q<T;Q+=b){let et=(H+Q)/h;if(et<0||et>=m.outWidth||Math.floor(et)!==et)continue;let rt=S*T-1-d.get(B,j,et,V),st=Z*T+Q,ot=rt===st?1:0;if(ot===0)continue;let it=L.get(B,j,et,V);Y+=it*ot}}D.set(Y,B,W,G,V)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var gF={kernelName:Jl,backendName:"cpu",kernelFunc:TX};v();v();v();function xF(r,t,e,o,n){let s=y.computeStrides(t),a=zl(r,t,e,s,n,"max"),i=zh(r,t,e,n,!0,o);return[a.values,i.values]}var yF={kernelName:Wa,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;X(o,"MaxPoolWithArgmax");let l=c.data.get(o.dataId).values,u=I.computePool2DInfo(o.shape,n,s,[1,1],a),[p,m]=xF(l,o.shape,o.dtype,i,u),f=c.write(p,u.outShape,o.dtype),d=c.write(m,u.outShape,o.dtype);return[{dataId:f,shape:u.outShape,dtype:o.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};v();function NX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),l=I.computeOutAndReduceShapes(n.shape,i)[1],u=y.sizeFromShape(l),p=[],m=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(m);let f=Pr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(f);let d=Vp({inputs:{a:f,b:m},backend:e});p.push(d);let g=mn({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),g}var bF={kernelName:Ga,backendName:"cpu",kernelFunc:NX};v();function vX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;X(n,"min");let i=y.parseAxisParam(s,n.shape),c=i,l=I.getAxesPermutation(c,n.shape.length),u=n;l!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:l}}),c=I.getInnerMostAxes(c.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",c,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let T=0;T<f;++T){let $=g[b+T];(Number.isNaN($)||$<S)&&(S=$)}d[x]=S}l!=null&&e.disposeIntermediateTensorInfo(u);let h=e.makeTensorInfo(p,u.dtype,d);if(a){let x=I.expandShapeToKeepDim(p,i),b=kt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var wF={kernelName:"Min",backendName:"cpu",kernelFunc:vX};v();function IX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;X(n,"mirrorPad");let i=s.map((S,T)=>S[0]+n.shape[T]+S[1]),c=s.map(S=>S[0]),l=s.map((S,T)=>S[0]+n.shape[T]),u=a==="reflect"?0:1,p=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),g=i.length,h=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let S=0;S<d;S++){let T=y.indexToLoc(S,g,h);for(let A=0;A<g;A++)T[A]<c[A]?T[A]=c[A]*2-T[A]-u:T[A]>=l[A]&&(T[A]=(l[A]-1)*2-T[A]+u);T=T.map((A,D)=>A-c[D]);let $=y.locToIndex(T,m,f);x[S]=p[$]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var CF={kernelName:Ua,backendName:"cpu",kernelFunc:IX};v();var kX=It(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),EX=Dt("Mod",kX),SF={kernelName:"Mod",backendName:"cpu",kernelFunc:EX};v();var NF=jp(zy());v();function Zw(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let c=y.parseAxisParam([i],n.shape),l=Yw({inputs:{x:n},backend:e,attrs:{reductionIndices:c,keepDims:!1}}),u=I.expandShapeToKeepDim(l.shape,c),p=kt({inputs:{x:l},backend:e,attrs:{shape:u}}),m=Rp({inputs:{a:n,b:p},backend:e}),f=Y0({inputs:{x:m},backend:e}),d=mn({inputs:{x:f},backend:e,attrs:{axis:c,keepDims:!1}}),g=kt({inputs:{x:d},backend:e,attrs:{shape:u}}),h=Vp({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var TF={kernelName:wi,backendName:"cpu",kernelFunc:Zw};function $X(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;X(n,"multinomial");let c=i?n:Zw({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=c.shape[0],u=c.shape[1],p=e.data.get(c.dataId).values,m=[l,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<l;++d){let g=d*u,h=new Float32Array(u-1);h[0]=p[g];for(let S=1;S<h.length;++S)h[S]=h[S-1]+p[g+S];let x=NF.alea(a.toString()),b=d*s;for(let S=0;S<s;++S){let T=x();f[b+S]=h.length;for(let $=0;$<h.length;$++)if(T<h[$]){f[b+S]=$;break}}}return i||e.disposeIntermediateTensorInfo(c),e.makeTensorInfo(m,"int32",f)}var vF={kernelName:Ka,backendName:"cpu",kernelFunc:$X};v();var RX=De.nonMaxSuppressionV3Impl;function AX(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o;X(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=RX(l,u,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var IF={kernelName:qa,backendName:"cpu",kernelFunc:AX};v();var DX=De.nonMaxSuppressionV4Impl;function _X(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:l}=o;X(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=DX(u,p,a,i,c,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var kF={kernelName:ja,backendName:"cpu",kernelFunc:_X};v();var FX=De.nonMaxSuppressionV5Impl;function OX(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:l}=o;X(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,m=a,f=i,d=c,g=l,{selectedIndices:h,selectedScores:x}=FX(u,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var EF={kernelName:Xa,backendName:"cpu",kernelFunc:OX};v();function PX(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o;X(n,"oneHot");let l=y.sizeFromShape(n.shape),u=new Float32Array(l*a);u.fill(c);let p=e.data.get(n.dataId).values;for(let m=0;m<l;++m)p[m]>=0&&p[m]<a&&(u[m*a+p[m]]=i);return e.makeTensorInfo([...n.shape,a],s,u)}var $F={kernelName:Za,backendName:"cpu",kernelFunc:PX};v();v();function Gp(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Or({inputs:{input:o},backend:e}),s=Gp({inputs:{x:n},backend:e}),a=Ao({inputs:{input:o},backend:e}),i=Gp({inputs:{x:a},backend:e}),c=we({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Wp({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var RF={kernelName:Li,backendName:"cpu",kernelFunc:Gp};function AF(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Or({inputs:{input:o},backend:e}),s=AF({inputs:{x:n},backend:e}),a=Ao({inputs:{input:o},backend:e}),i=Gp({inputs:{x:a},backend:e}),c=we({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Wp({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var DF={kernelName:Ya,backendName:"cpu",kernelFunc:AF};v();function Qw(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Wl({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(u=>{let p=Wl({inputs:{input:u},backend:e,attrs:{dim:n}});return i.push(p),p}),l=Hs({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(u=>e.disposeIntermediateTensorInfo(u)),l}var _F={kernelName:Qa,backendName:"cpu",kernelFunc:Qw};v();function LX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;X(n,"pad");let i=s.map((b,S)=>b[0]+n.shape[S]+b[1]),c=s.map(b=>b[0]),l=e.data.get(n.dataId).values,u=y.sizeFromShape(n.shape),p=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,g=y.computeStrides(i),h=y.getTypedArrayFromDType(n.dtype,f);a!==0&&h.fill(a);for(let b=0;b<u;b++){let T=y.indexToLoc(b,p,m).map((A,D)=>A+c[D]),$=y.locToIndex(T,d,g);h[$]=l[b]}return{dataId:e.write(h,i,n.dtype),shape:i,dtype:n.dtype}}var Uh={kernelName:Ja,backendName:"cpu",kernelFunc:LX};v();var BX=It((r,t)=>Math.pow(r,t)),MX=Dt("Pow",BX),FF={kernelName:"Pow",backendName:"cpu",kernelFunc:MX};v();function VX(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.data.get(x.dataId).values),l=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,[m,f,d]=td(c,l,u,s.shape,s.dtype,p,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var OF={kernelName:oi,backendName:"cpu",kernelFunc:VX};v();function zX(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=ed(a,o.shape,o.dtype,i,n.shape,c,s.shape),p=e.makeTensorInfo([l.length],"int32",l),m=e.makeTensorInfo([u.length],o.dtype,u);return[p,m]}var PF={kernelName:ni,backendName:"cpu",kernelFunc:zX};v();function WX(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,l=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,m=i.map(h=>e.data.get(h.dataId).values),f=i.map(h=>h.shape),[d,g]=rd(l,n.shape,u,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var LF={kernelName:si,backendName:"cpu",kernelFunc:WX};v();function GX(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=od(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var BF={kernelName:ai,backendName:"cpu",kernelFunc:GX};v();var UX=gt(Zn,r=>1/r),MF={kernelName:Zn,backendName:"cpu",kernelFunc:UX};v();function HX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;X(n,"resizeBilinear");let c=y.computeStrides(n.shape),[l,u]=i,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(y.sizeFromShape([p,l,u,d])),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],b=[s&&l>1?l-1:l,s&&u>1?u-1:u],S=0,T=x[0]/b[0],$=x[1]/b[1];for(let A=0;A<p;A++)for(let D=0;D<l;D++){let _;a?_=T*(D+.5)-.5:_=T*D;let L=Math.max(0,Math.floor(_)),B=_-L,V=Math.min(m-1,Math.ceil(_)),W=A*c[0]+L*c[1],G=A*c[0]+V*c[1];for(let K=0;K<u;K++){let H;a?H=$*(K+.5)-.5:H=$*K;let Y=Math.max(0,Math.floor(H)),Z=H-Y,j=Math.min(f-1,Math.ceil(H)),Q=W+Y*c[2],et=G+Y*c[2],rt=W+j*c[2],st=G+j*c[2];for(let ot=0;ot<d;ot++){let it=g[Q+ot],nt=g[et+ot],ut=g[rt+ot],xt=g[st+ot],wt=it+(ut-it)*Z,yt=nt+(xt-nt)*Z,$t=wt+(yt-wt)*B;h[S++]=$t}}}return e.makeTensorInfo([p,l,u,d],"float32",h)}var VF={kernelName:ui,backendName:"cpu",kernelFunc:HX};v();function KX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;X([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[c,l,u,p]=n.shape,[,m,f]=s.shape,d=new Float32Array(c*l*u*p),g=[a&&m>1?l-1:l,a&&f>1?u-1:u],h=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=g[0]/h[0],b=g[1]/h[1],S=e.data.get(s.dataId).values,T=0;for(let $=0;$<c;$++){let A=$*i[0];for(let D=0;D<m;D++){let _=D*x,L=Math.floor(_),B=Math.min(Math.ceil(_),l-1),V=A+L*i[1],W=A+B*i[1],G=_-L,K=1-G;for(let H=0;H<f;H++){let Y=H*b,Z=Math.floor(Y),j=Math.min(Math.ceil(Y),u-1),Q=Y-Z,et=1-Q,rt=V+Z*i[2],st=V+j*i[2],ot=W+Z*i[2],it=W+j*i[2],nt=K*et,ut=K*Q,xt=G*et,wt=G*Q;for(let yt=0;yt<p;yt++){let $t=S[T++];d[rt+yt]+=$t*nt,d[st+yt]+=$t*ut,d[ot+yt]+=$t*xt,d[it+yt]+=$t*wt}}}}return e.makeTensorInfo([c,u,l,p],"float32",d)}var zF={kernelName:ru,backendName:"cpu",kernelFunc:KX};v();function qX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;X(n,"resizeNearestNeighbor");let c=y.computeStrides(n.shape),[l,u]=i,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(p*l*u*d),x=[s&&l>1?m-1:m,s&&u>1?f-1:f],b=[s&&l>1?l-1:l,s&&u>1?u-1:u],S=x[0]/b[0],T=x[1]/b[1],$=0;for(let A=0;A<p;A++){let D=A*c[0];for(let _=0;_<l;_++){let L=a?S*(_+.5):S*_,B=Math.min(m-1,s?Math.round(L):Math.floor(L));a&&(B=Math.max(0,B));let V=D+B*c[1];for(let W=0;W<u;W++){let G=a?T*(W+.5):T*W,K=Math.min(f-1,s?Math.round(G):Math.floor(G));a&&(K=Math.max(0,K));let H=V+K*c[2];for(let Y=0;Y<d;Y++){let Z=g[H+Y];h[$++]=Z}}}}return e.makeTensorInfo([p,l,u,d],n.dtype,h)}var WF={kernelName:li,backendName:"cpu",kernelFunc:qX};v();function jX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;X([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),c=y.computeStrides(s.shape),[l,u,p,m]=n.shape,[,f,d]=s.shape,g=new Float32Array(l*u*p*m),h=e.data.get(s.dataId).values,x=[a&&f>1?u-1:u,a&&d>1?p-1:p],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],S=x[0]/b[0],T=x[1]/b[1],$=1/S,A=1/T,D=Math.ceil($)*2+2,_=Math.ceil(A)*2+2;for(let L=0;L<l;L++){let B=L*i[0];for(let V=0;V<u;V++){let W=B+V*i[1],G=Math.floor(V*$),K=Math.floor(G-D/2);for(let H=0;H<p;H++){let Y=W+H*i[2],Z=Math.floor(H*A),j=Math.floor(Z-_/2);for(let Q=0;Q<m;Q++){let et=0;for(let rt=0;rt<D;rt++){let st=rt+K;if(st<0||st>=f)continue;let ot=B+st*c[1],it=st*S,nt=Math.min(u-1,a?Math.round(it):Math.floor(it));if(V===nt)for(let ut=0;ut<_;ut++){let xt=ut+j;if(xt<0||xt>=d)continue;let wt=ot+xt*c[2],yt=xt*T,$t=Math.min(p-1,a?Math.round(yt):Math.floor(yt));H===$t&&(et+=h[wt+Q])}}g[Y+Q]=et}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var GF={kernelName:eu,backendName:"cpu",kernelFunc:jX};v();function XX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;X(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return ze({inputs:{x:n},backend:e});let c=new Ot(n.shape,n.dtype),l=e.bufferSync(n);for(let u=0;u<c.size;u++){let p=c.indexToLoc(u),m=p.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),c.set(l.get(...m),...p)}return e.makeTensorInfo(c.shape,c.dtype,c.values)}var UF={kernelName:pi,backendName:"cpu",kernelFunc:XX};v();var HF={kernelName:Bi,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[l,u,p,m]=o.shape,[f,d]=I.getImageCenter(a,u,p),g=255,h=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let T=0;T<l;T++){let $=T*p*u*m;for(let A=0;A<u;A++){let D=A*(p*m);for(let _=0;_<p;_++){let L=_*m;for(let B=0;B<m;B++){let V=[l,A,_,B],W=V[2],G=V[1],K=(W-f)*x-(G-d)*h,H=(W-f)*h+(G-d)*x;K=Math.round(K+f),H=Math.round(H+d);let Y=s;if(typeof s!="number"&&(B===3?Y=g:Y=s[B]),K>=0&&K<p&&H>=0&&H<u){let j=H*(p*m),Q=K*m,et=$+j+Q+B;Y=b[et]}let Z=$+D+L+B;c[Z]=Y}}}}return{dataId:i.write(c,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};v();var YX=gt(ts,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),KF={kernelName:ts,backendName:"cpu",kernelFunc:YX};v();function ZX(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:l,strides:u,outputSize:p}=I.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),g=so(f,d,a,p,l,c,i,u,0,m);return e.makeTensorInfo(a,g.dtype,g.values)}var qF={kernelName:mi,backendName:"cpu",kernelFunc:ZX};v();v();function QX(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function JX(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function jF(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let c=r.slice(i*o,(i+1)*o),l=i*n;for(let u=0;u<n;++u)a[l+u]=s==="left"?QX(c,t[u+l]):JX(c,t[u+l])}return a}function t5(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=jF(i,c,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",l)}var XF={kernelName:di,backendName:"cpu",kernelFunc:t5};v();function e5(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;X([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=pe(n.dtype,s.dtype),p=y.makeZerosTypedArray(y.sizeFromShape(n.shape),u),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let g=0;g<f;g++)i[d]===1?p[m++]=c[d]:p[m++]=l[d];return e.makeTensorInfo(n.shape,u,p)}var YF={kernelName:hi,backendName:"cpu",kernelFunc:e5};v();var r5=I.SELU_SCALEALPHA,o5=I.SELU_SCALE,n5=gt(rs,r=>r>=0?o5*r:r5*(Math.exp(r)-1)),ZF={kernelName:rs,backendName:"cpu",kernelFunc:n5};v();var s5=gt(ns,r=>r<0?-1:r>0?1:0),QF={kernelName:ns,backendName:"cpu",kernelFunc:s5};v();var a5=gt("Sin",r=>Math.sin(r)),JF={kernelName:"Sin",backendName:"cpu",kernelFunc:a5};v();var i5=gt(os,r=>Math.sinh(r)),tO={kernelName:os,backendName:"cpu",kernelFunc:i5};v();var c5=11920928955078125e-23,eO=Math.log(c5)+2,l5=gt(as,r=>{let t=r>-eO,e=r<eO,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),rO={kernelName:as,backendName:"cpu",kernelFunc:l5};v();function u5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;X([n],"spaceToBatchND");let i=y.sizeFromShape(s),c=[[0,0]];c.push(...a);for(let A=1+s.length;A<n.shape.length;++A)c.push([0,0]);let l=Uh.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),u=I.getReshaped(l.shape,s,i,!1),p=I.getPermuted(u.length,s.length,!1),m=I.getReshapedPermuted(l.shape,s,i,!1),g=kt({inputs:{x:l},backend:e,attrs:{shape:u}}),b=ee({inputs:{x:g},backend:e,attrs:{perm:p}}),$=kt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(b),$}var oO={kernelName:yi,backendName:"cpu",kernelFunc:u5};v();function p5(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values[0],[p,m,f,d,g]=nd(i,o.shape,o.dtype,c,n.dtype,l,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var nO={kernelName:Ci,backendName:"cpu",kernelFunc:p5};v();function m5(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,c=Array.from(e.data.get(s.dataId).values),[l,u,p]=sd(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(u,o.dtype,l),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var sO={kernelName:Si,backendName:"cpu",kernelFunc:m5};v();function f5(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=Al(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(u,o.dtype,l)}var aO={kernelName:Ti,backendName:"cpu",kernelFunc:f5};v();function d5(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[l,u]=Al(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(u,o.dtype,l)}var iO={kernelName:Ni,backendName:"cpu",kernelFunc:d5};v();function h5(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:l,sliceSize:u,strides:p,outputSize:m}=I.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),g;switch(s.dtype){case"bool":{let h=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];g=so(d,h,i,m,u,l,c,p,x,f);break}case"float32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=so(d,h,i,m,u,l,c,p,x,f);break}case"int32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=so(d,h,i,m,u,l,c,p,x,f);break}case"string":{let h=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);g=so(d,h,i,m,u,l,c,p,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,g.dtype,g.values)}var cO={kernelName:vi,backendName:"cpu",kernelFunc:h5};v();v();function g5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=I.prepareSplitSize(n,s,i),l=new Array(n.shape.length).fill(0),u=n.shape.slice();return c.map(p=>{let m=[...u];m[i]=p;let f=Br({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[i]+=p,f})}var lO={kernelName:bi,backendName:"cpu",kernelFunc:g5};v();var uO={kernelName:ou,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;X(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let c=n[i];s[i]=c*c}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};v();var x5=gt(ps,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),pO={kernelName:ps,backendName:"cpu",kernelFunc:x5};v();function y5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o;X(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:S,strides:T}=be.sliceInfo(n.shape,s,a,i,c,l,u,p,m),$;if(g)$=kt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=be.computeOutShape(b,S,T),D=Br({inputs:{x:n},backend:e,attrs:{begin:b,size:A}});$=kt({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(D)}else{let A=e.bufferSync(n),D=ad(f,A,T,b);$=e.makeTensorInfo(d,D.dtype,D.values)}return $}var mO={kernelName:Ii,backendName:"cpu",kernelFunc:y5};v();function b5(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:l}=o,{data:u,dataSplits:p}=t,m=e.data.get(u.dataId).values,f=e.data.get(p.dataId).values,[d,g]=id(m,f,n,s,a,i,c,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var fO={kernelName:ki,backendName:"cpu",kernelFunc:b5};v();function w5(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[l,u,p]=cd(i,c,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var dO={kernelName:Ei,backendName:"cpu",kernelFunc:w5};v();function C5(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=ld(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var hO={kernelName:$i,backendName:"cpu",kernelFunc:C5};v();var S5=gt("Tan",r=>Math.tan(r)),gO={kernelName:"Tan",backendName:"cpu",kernelFunc:S5};v();var T5=gt(us,r=>Math.tanh(r)),xO={kernelName:us,backendName:"cpu",kernelFunc:T5};v();function N5(r){let{inputs:t,backend:e}=r,{tensor:o,indices:n,updates:s}=t,{sliceRank:a,numUpdates:i,sliceSize:c,strides:l,outputSize:u}=I.calculateShapes(s,n,o.shape),p=!1,m=e.bufferSync(n),f=e.bufferSync(s),d=e.bufferSync(o),g=so(m,f,o.shape,u,c,i,a,l,d,p);return e.makeTensorInfo(o.shape,g.dtype,g.values)}var yO={kernelName:fi,backendName:"cpu",kernelFunc:N5};v();function v5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;X(n,"tile");let a=ud(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var bO={kernelName:Bo,backendName:"cpu",kernelFunc:v5};v();function I5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;X(n,"topk");let i=e.data.get(n.dataId).values,[c,l]=pd(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(c.shape,c.dtype,c.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var wO={kernelName:Di,backendName:"cpu",kernelFunc:I5};v();function k5(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:l}=e,[u,p,m,f]=n.shape,[d,g]=l??[p,m],h=[u,d,g,f],x=y.computeStrides(n.shape),b=x[0],S=x[1],T=x[2],$=y.computeStrides(h),A=$[0],D=$[1],_=$[2],L=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(h));L.fill(c);let B=o.data.get(n.dataId).values,V=o.data.get(s.dataId).values;for(let G=0;G<u;++G){let K=s.shape[0]===1?V:V.subarray(G*8,G*8+8);for(let H=0;H<d;++H)for(let Y=0;Y<g;++Y)for(let Z=0;Z<f;++Z){let j,Q=K[6]*Y+K[7]*H+1;if(Q===0)continue;let et=(K[0]*Y+K[1]*H+K[2])/Q,rt=(K[3]*Y+K[4]*H+K[5])/Q,st=CO(et,m,i),ot=CO(rt,p,i);switch(a){case"nearest":j=D5(B,p,m,b,S,T,G,ot,st,Z,c);break;case"bilinear":j=_5(B,p,m,b,S,T,G,ot,st,Z,c);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let it=G*A+H*D+Y*_+Z;L[it]=j}return o.makeTensorInfo(h,n.dtype,L)}return{dataId:o.write(L,h,n.dtype),shape:n.shape,dtype:n.dtype}}var SO={kernelName:_i,backendName:"cpu",kernelFunc:k5};function CO(r,t,e){switch(e){case"reflect":return E5(r,t);case"wrap":return $5(r,t);case"nearest":return A5(r,t);case"constant":default:return R5(r,t)}}function E5(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function $5(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function R5(r,t){return r}function A5(r,t){return y.clamp(0,r,t-1)}function Up(r,t,e,o,n,s,a,i,c,l,u){let p=a*o+i*n+c*s+l;return 0<=i&&i<t&&0<=c&&c<e?r[p]:u}function D5(r,t,e,o,n,s,a,i,c,l,u){let p=Math.round(i),m=Math.round(c);return Up(r,t,e,o,n,s,a,p,m,l,u)}function _5(r,t,e,o,n,s,a,i,c,l,u){let p=Math.floor(i),m=Math.floor(c),f=p+1,d=m+1,g=(d-c)*Up(r,t,e,o,n,s,a,p,m,l,u)+(c-m)*Up(r,t,e,o,n,s,a,p,d,l,u),h=(d-c)*Up(r,t,e,o,n,s,a,f,m,l,u)+(c-m)*Up(r,t,e,o,n,s,a,f,d,l,u);return(f-i)*g+(i-p)*h}v();function F5(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;X(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:c,indices:l}=md(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var TO={kernelName:Fi,backendName:"cpu",kernelFunc:F5};v();function O5(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],c=new Array(a-1),l=0;for(let f=0;f<a;f++)f!==s&&(c[l++]=n.shape[f]);let u=new Array(a).fill(0),p=n.shape.slice();p[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){u[s]=f;let d=Br({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});m[f]=kt({inputs:{x:d},backend:e,attrs:{shape:c}}),e.disposeIntermediateTensorInfo(d)}return m}var NO={kernelName:Oi,backendName:"cpu",kernelFunc:O5};v();function P5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;X(n,"unsortedSegmentSum");let i=n.shape.length,c=s.shape.length,l=[],u=[],p=i-c,m=s;for(let d=0;d<p;++d){let g=Wl({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=g,u.push(g)}for(let d=0;d<a;++d){let g=y.createScalarValue(d,"int32"),h=e.makeTensorInfo([],"int32",g),x=j0({inputs:{a:h,b:m},backend:e}),b=Pr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),S=gc({inputs:{a:b,b:n},backend:e}),T=mn({inputs:{x:S},backend:e,attrs:{axis:0,keepDims:!1}});l.push(T),u.push(h),u.push(x),u.push(b),u.push(S),u.push(T)}let f=Qw({inputs:l,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var vO={kernelName:Pi,backendName:"cpu",kernelFunc:P5};var L5=[YD,SE,ZD,QD,kE,JD,t_,e_,r_,o_,n_,s_,a_,i_,c_,u_,p_,m_,f_,XD,d_,h_,g_,EE,x_,IE,$E,y_,TE,b_,C_,S_,T_,N_,v_,I_,k_,E_,$_,R_,A_,D_,__,F_,O_,P_,L_,B_,M_,V_,z_,W_,U_,GD,H_,RE,K_,AE,q_,DE,j_,X_,Y_,_E,FE,Z_,Q_,J_,tF,OE,PE,NE,eF,w_,rF,oF,nF,UD,LE,BE,sF,ME,aF,iF,cF,lF,uF,pF,mF,VE,fF,dF,hF,gF,yF,bF,wF,zE,CF,SF,vF,WE,GE,IF,kF,EF,UE,$F,DF,_F,Uh,FF,HD,KE,OF,PF,LF,BF,vE,zp,MF,KD,qD,jD,VF,zF,WF,GF,UF,HF,KF,ZE,qF,XF,YF,ZF,JE,QF,JF,tO,t$,TF,rO,oO,nO,sO,aO,iO,cO,lO,r$,uO,o$,n$,pO,mO,fO,dO,hO,s$,G_,gO,xO,yO,bO,wO,SO,HE,TO,NO,vO,RF];for(let r of L5)zc(r);var Ul=jp(OO(),1),Nc,Hh,BO=!1,PO;async function MO(r){r("Opening the local person model \u2014 your photo stays on this device\u2026"),PO||(PO=import("./model.js"));let e=(await PO).createArtifacts(),o=await k0(Ls.fromMemory(e));if(!o.outputs.some(n=>n.name==="float_segments"))throw o.dispose(),new Error("The local person model has an unexpected output.");return o}function tC(){if(Nc){try{Nc.dispose()}catch{}Nc=void 0}}async function eC(r){if(BO=!0,tC(),r("Using the CPU for local person detection \u2014 this may take a moment\u2026"),!await dm("cpu"))throw new Error("The local CPU processor could not start.");await hm(),Hh="cpu";try{Ng("webgl")}catch{}Nc=await MO(r)}async function Q5(r){if(!Nc){if(BO){await eC(r);return}try{if(r("Starting the local WebGL processor\u2026"),F().set("WEBGL_DELETE_TEXTURE_THRESHOLD",16*1024*1024),!await dm("webgl"))throw new Error("WebGL is unavailable.");if(await hm(),fu()!=="webgl")throw new Error("WebGL did not start.");Hh="webgl",Nc=await MO(r)}catch{await eC(r)}}}async function LO(r){let t;try{t=Ct(()=>{let o=(0,Ul.toInputResolutionHeightAndWidth)(.75,16,[r.height,r.width]),{resized:n,padding:s}=(0,Ul.padAndResizeTo)(r,o),a=dt(Et(Tt(n,"float32"),127.5),1),i=To(Nc.execute(hr(a,0),"float_segments"),[0]),c=(0,Ul.scaleAndCropToInputTensorShape)(i,[r.height,r.width],o,[[s.top,s.bottom],[s.left,s.right]],!0);return To(c,[2])});let e=await t.data();for(let o of e)if(!Number.isFinite(o))throw new Error("The processor returned an invalid person mask.");return e}finally{t&&t.dispose()}}function J5(r,t,e,o){let n=document.createElement("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");if(!s)throw new Error("This browser cannot draw a person mask.");let a=s.createImageData(n.width,n.height),i=0;for(let u=0;u<r.length;u++){let p=r[u];p>=.5&&i++;let m=Math.max(0,Math.min(1,(p-.35)/.3)),f=u*4;a.data[f]=a.data[f+1]=a.data[f+2]=255,a.data[f+3]=Math.round(255*m*m*(3-2*m))}s.putImageData(a,0,0);let c=document.createElement("canvas");c.width=e,c.height=o;let l=c.getContext("2d");if(!l)throw new Error("This browser cannot draw a person mask.");return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(n,0,0,e,o),n.width=n.height=1,{mask:c,backend:Hh==="webgl"?"WebGL":"CPU",coverage:i/r.length}}async function fie(r,t,e,o){await Q5(o);let n;o("Finding people in your photo locally\u2026");try{n=await LO(r)}catch(a){if(Hh!=="webgl")throw tC(),new Error("Person detection could not finish on this device. Please try a smaller photo.",{cause:a});await eC(o),o("Finding people locally with the CPU\u2026");try{n=await LO(r)}catch(i){throw tC(),new Error("Person detection could not finish on this device. Please try a smaller photo.",{cause:i})}}o("Softening the person-mask edges\u2026");let s=J5(n,r,t,e);return o("Person mask ready. Your photo has not left this device."),s}export{fie as run};
/*! For license information please see runtime.js.LEGAL.txt */
