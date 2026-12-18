(()=>{var du=0,jl=1,fu=2;var Pr=1,pu=2,Vs=3,Ei=0,Wt=1,Hn=2,Ki=0,Gs=1,$i=2,Ql=3,ec=4,mu=5;var ji=100,gu=101,xu=102,vu=103,_u=104,yu=200,Mu=201,Su=202,bu=203,tc=204,nc=205,Tu=206,wu=207,Au=208,Eu=209,Cu=210,Ru=211,Pu=212,Iu=213,Lu=214,Aa=0,Ea=1,Ca=2,Cs=3,Ra=4,Pa=5,Ia=6,La=7,ic=0,Du=1,Nu=2,Wn=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,hc=7;var uc=300,Qi=301,Hs=302,no=303,io=304,Rs=1e3,kn=1001,Da=1002,Vt=1003,Uu=1004;var Ir=1005;var Pt=1006,so=1007;var Ln=1008;var xn=1009,dc=1010,fc=1011,Ws=1012,ro=1013,Dn=1014,Nn=1015,Un=1016,ao=1017,oo=1018,es=1020,pc=35902,mc=35899,gc=1021,xc=1022,vn=1023,ri=1026,li=1027,vc=1028,lo=1029,Ci=1030,co=1031;var ho=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,xo=37492,vo=37496,_o=37488,yo=37489,Fr=37490,Mo=37491,So=37808,bo=37809,To=37810,wo=37811,Ao=37812,Eo=37813,Co=37814,Ro=37815,Po=37816,Io=37817,Lo=37818,Do=37819,No=37820,Uo=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Or=36285,Vo=36286;var xr=2300,Na=2301,ba=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var Fu=3200;var _c=0,Ou=1,ci="",fn="srgb",vr="srgb-linear",_r="linear",ot="srgb";var Ta=7680;var Bu=519,zu=512,ku=513,Vu=514,yc=515,Gu=516,Hu=517,Mc=518,Sc=519,Wu=35044;var bc="300 es",Mn=2e3,yr=2001;function np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ip(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ps(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xu(){let n=Ps("canvas");return n.style.display="block",n}var zh={},Is=null;function Tc(...n){let e="THREE."+n.shift();Is?Is("log",e,...n):console.log(e,...n)}function qu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=qu(n);let e="THREE."+n.shift();if(Is)Is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=qu(n);let e="THREE."+n.shift();if(Is)Is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pr(...n){let e=n.join(" ");e in zh||(zh[e]=!0,Oe(...n))}function Yu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zu={[Aa]:Aa,[Ca]:Ia,[Ra]:Ra,[Cs]:Pa,[Ea]:Ea,[Ia]:Ca,[La]:La,[Pa]:Cs},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=1234567,mr=Math.PI/180,Ls=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function wc(n,e){return(n%e+e)%e}function sp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function rp(n,e,t){return n!==e?(t-n)/(e-n):0}function gr(n,e,t){return(1-t)*n+t*e}function ap(n,e,t,i){return gr(n,e,1-Math.exp(-t*i))}function op(n,e=1){return e-Math.abs(wc(n,e*2)-e)}function lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function up(n,e){return n+Math.random()*(e-n)}function dp(n){return n*(.5-Math.random())}function fp(n){n!==void 0&&(kh=n);let e=kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(n){return n*mr}function mp(n){return n*Ls}function gp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ac(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*h,o*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ec(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(n,e){if(e.constructor===Float32Array)return n;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ku(n,e){if(e.constructor===Float32Array)return n;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Br={DEG2RAD:mr,RAD2DEG:Ls,generateUUID:Xs,clamp:et,euclideanModulo:wc,mapLinear:sp,inverseLerp:rp,lerp:gr,damp:ap,pingpong:op,smoothstep:lp,smootherstep:cp,randInt:hp,randFloat:up,randFloatSpread:dp,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:Ac,setQuaternionFromProperEuler:vp,normalize:Ku,denormalize:Ju},Lc=class Lc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lc.prototype.isVector2=!0;var ze=Lc,Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,o=Math.sin(o*M)/A,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var X=Dc,wl=new X,Vh=new Gn,Nc=class Nc{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],A=s[4],S=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*M+c*E,r[3]=a*m+o*A+c*T,r[6]=a*p+o*S+c*x,r[1]=l*_+h*M+u*E,r[4]=l*m+h*A+u*T,r[7]=l*p+h*S+u*x,r[2]=d*_+f*M+g*E,r[5]=d*m+f*A+g*T,r[8]=d*p+f*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var ke=Nc,Al=new ke,Gh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:e,whitePoint:i,transfer:_r,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Qe=_p();function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=Ps("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(si(t[i]/255)*255):t[i]=si(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Mp=0,Cl=new X,an=class n extends Vn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kn,s=kn,r=Pt,a=Ln,o=vn,c=xn,l=n.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Xs(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=uc;an.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(f+1)/2,E=(p+1)/2,T=(h+d)/4,x=(u+_)/4,b=(g+m)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var dt=Uc,Fa=class extends Vn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Mr=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var to=class to{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,bp)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(i,un),pi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(i,un)),pi.normalize(),ta.crossVectors(un,pi),s[0]=pi.x,s[4]=ta.x,s[8]=un.x,s[1]=pi.y,s[5]=ta.y,s[9]=un.y,s[2]=pi.z,s[6]=ta.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],A=i[7],S=i[11],E=i[15],T=s[0],x=s[4],b=s[8],F=s[12],P=s[1],D=s[5],B=s[9],U=s[13],C=s[2],O=s[6],k=s[10],L=s[14],Y=s[3],V=s[7],J=s[11],te=s[15];return r[0]=a*T+o*P+c*C+l*Y,r[4]=a*x+o*D+c*O+l*V,r[8]=a*b+o*B+c*k+l*J,r[12]=a*F+o*U+c*L+l*te,r[1]=h*T+u*P+d*C+f*Y,r[5]=h*x+u*D+d*O+f*V,r[9]=h*b+u*B+d*k+f*J,r[13]=h*F+u*U+d*L+f*te,r[2]=g*T+_*P+m*C+p*Y,r[6]=g*x+_*D+m*O+p*V,r[10]=g*b+_*B+m*k+p*J,r[14]=g*F+_*U+m*L+p*te,r[3]=M*T+A*P+S*C+E*Y,r[7]=M*x+A*D+S*O+E*V,r[11]=M*b+A*B+S*k+E*J,r[15]=M*F+A*U+S*L+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=c*f-l*d,A=o*f-l*u,S=o*d-c*u,E=a*f-l*h,T=a*d-c*h,x=a*u-o*h;return t*(_*M-m*A+p*S)-i*(g*M-m*E+p*T)+s*(g*A-_*E+p*x)-r*(g*S-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-i*a,A=t*c-s*a,S=t*l-r*a,E=i*c-s*o,T=i*l-r*o,x=s*l-r*c,b=h*_-u*g,F=h*m-d*g,P=h*p-f*g,D=u*m-d*_,B=u*p-f*_,U=d*p-f*m,C=M*U-A*B+S*D+E*P-T*F+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return e[0]=(o*U-c*B+l*D)*O,e[1]=(s*B-i*U-r*D)*O,e[2]=(_*x-m*T+p*E)*O,e[3]=(d*T-u*x-f*E)*O,e[4]=(c*P-a*U-l*F)*O,e[5]=(t*U-s*P+r*F)*O,e[6]=(m*S-g*x-p*A)*O,e[7]=(h*x-d*S+f*A)*O,e[8]=(a*B-o*P+l*b)*O,e[9]=(i*P-t*B-r*b)*O,e[10]=(g*T-_*S+p*M)*O,e[11]=(u*S-h*T-f*M)*O,e[12]=(o*F-a*D-c*b)*O,e[13]=(t*D-i*F+s*b)*O,e[14]=(_*A-g*E-m*M)*O,e[15]=(h*E-u*A+d*M)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=c*l,A=c*h,S=c*u,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+p))*E,s[1]=(f+S)*E,s[2]=(g-A)*E,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+A)*x,s[9]=(m-M)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),c=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let l=1/a,h=1/o,u=1/c;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Mn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===yr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Mn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===yr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};to.prototype.isMatrix4=!0;var gt=to,ps=new X,En=new gt,Sp=new X(0,0,0),bp=new X(1,1,1),pi=new X,ta=new X,un=new X,Wh=new gt,Xh=new Gn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tp=0,qh=new X,ms=new Gn,Qn=new gt,na=new X,hr=new X,wp=new X,Ap=new Gn,Yh=new X(1,0,0),Zh=new X(0,1,0),Jh=new X(0,0,1),Kh={type:"added"},Ep={type:"removed"},gs={type:"childadded",child:null},Rl={type:"childremoved",child:null},mn=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new yi,i=new Gn,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new ke}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(hr,na,this.up):Qn.lookAt(na,hr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),gs.child=e,this.dispatchEvent(gs),gs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new X(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Pl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=wc(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Pl(a,r,e+1/3),this.g=Pl(a,r,e),this.b=Pl(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=$u[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Qe.workingToColorSpace($t.copy(this),e),Math.round(et($t.r*255,0,255))*65536+Math.round(et($t.g*255,0,255))*256+Math.round(et($t.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=fn){Qe.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ia);let i=gr(mi.h,ia.h,t),s=gr(mi.s,ia.s,t),r=gr(mi.l,ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new tt;tt.NAMES=$u;var In=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new X,ei=new X,Il=new X,ti=new X,xs=new X,vs=new X,$h=new X,Ll=new X,Dl=new X,Nl=new X,Ul=new dt,Fl=new dt,Ol=new dt,_i=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),ei.subVectors(i,t),Il.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ei),c=Cn.dot(Il),l=ei.dot(ei),h=ei.dot(Il),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,i),Ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),ei.subVectors(e,t),Cn.cross(ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,i),vs.subVectors(r,i),Ll.subVectors(e,i);let c=xs.dot(Ll),l=vs.dot(Ll);if(c<=0&&l<=0)return t.copy(i);Dl.subVectors(e,s);let h=xs.dot(Dl),u=vs.dot(Dl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(xs,a);Nl.subVectors(e,r);let f=xs.dot(Nl),g=vs.dot(Nl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(vs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $h.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector($h,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),ra.subVectors(this.max,ur),_s.subVectors(e.a,ur),ys.subVectors(e.b,ur),Ms.subVectors(e.c,ur),gi.subVectors(ys,_s),xi.subVectors(Ms,ys),Gi.subVectors(_s,Ms);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Gi.z,Gi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Gi.z,0,-Gi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Gi.y,Gi.x,0];return!Bl(t,_s,ys,Ms,ra)||(t=[1,0,0,0,1,0,0,0,1],!Bl(t,_s,ys,Ms,ra))?!1:(aa.crossVectors(gi,xi),t=[aa.x,aa.y,aa.z],Bl(t,_s,ys,Ms,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new X,new X,new X,new X,new X,new X,new X,new X],Rn=new X,sa=new Mi,_s=new X,ys=new X,Ms=new X,gi=new X,xi=new X,Gi=new X,ur=new X,ra=new X,aa=new X,Hi=new X;function Bl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ct=new X,oa=new ze,Rp=0,rn=class extends Vn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wu,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ku(e,this.array)}};var Sr=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var br=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pp=new Mi,dr=new X,zl=new X,qi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(zl)),this.expandByPoint(dr.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ip=0,yn=new gt,kl=new mn,Ss=new X,dn=new Mi,fr=new Mi,kt=new X,jt=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?br:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,i){return yn.makeTranslation(e,t,i),this.applyMatrix4(yn),this}scale(e,t,i){return yn.makeScale(e,t,i),this.applyMatrix4(yn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(dn.min,fr.min),dn.expandByPoint(kt),kt.addVectors(dn.max,fr.max),dn.expandByPoint(kt)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)kt.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(e,l),kt.add(Ss)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new X,c[F]=new X;let h=new X,u=new X,d=new X,f=new ze,g=new ze,_=new ze,m=new X,p=new X;function M(F,P,D){l[F]=l[P]=l[D]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(B),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(B),o[F].add(m),o[P].add(m),o[D].add(m),c[F].add(p),c[P].add(p),c[D].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,P=A.length;F<P;++F){let D=A[F],B=D.start,U=D.count;for(let C=B,O=B+U;C<O;C+=3)M(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new X,E=new X,T=new X,x=new X;function b(F){T.fromBufferAttribute(s,F),x.copy(T);let P=o[F];S.copy(P),S.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(x,P);let B=E.dot(c[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,B)}for(let F=0,P=i.count;F<P;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,h=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new rn(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new X,Lp=new X,Dp=new ke,Pn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vl.subVectors(i,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Np=0,Si=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Gs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new X,Gl=new X,la=new X,ca=new X,Fs=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),c=-ca.dot(la),l=ca.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gl).addScaledVector(la,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,A=i.z-a.z,S=Math.abs(c),E=Math.abs(l),T=Math.abs(h),x,b,F,P,D,B,U,C,O,k,L,Y;if(S>=E&&S>=T?(F=c,B=u,O=g,Y=p,c>=0?(x=l,b=h,P=d,D=f,U=_,C=m,k=M,L=A):(x=h,b=l,P=f,D=d,U=m,C=_,k=A,L=M)):E>=T?(F=l,B=d,O=_,Y=M,l>=0?(x=h,b=c,P=f,D=u,U=m,C=g,k=A,L=p):(x=c,b=h,P=u,D=f,U=g,C=m,k=p,L=A)):(F=h,B=f,O=m,Y=A,h>=0?(x=c,b=l,P=u,D=d,U=g,C=_,k=p,L=M):(x=l,b=c,P=d,D=u,U=_,C=g,k=M,L=p)),F===0)return null;let V=x/F,J=b/F,te=1/F,be=P-V*B,Le=D-J*B,j=U-V*O,ge=C-J*O,Se=k-V*Y,Re=L-J*Y,xe=Se*ge-Re*j,Fe=be*Re-Le*Se,at=j*Le-ge*be;if(s){if(xe<0||Fe<0||at<0)return null}else if((xe<0||Fe<0||at<0)&&(xe>0||Fe>0||at>0))return null;let Pe=xe+Fe+at;if(Pe===0)return null;let Ke=te*(xe*B+Fe*O+at*Y);return(Pe>0?Ke<0:Ke>0)?null:this.at(Ke/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ba=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jh=new gt,Wi=new Fs,ha=new qi,Qh=new X,ua=new X,da=new X,fa=new X,Hl=new X,pa=new X,eu=new X,ma=new X,It=class extends mn{constructor(e=new jt,t=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Hl.fromBufferAttribute(u,e),a?pa.addScaledVector(Hl,h):pa.addScaledVector(Hl.sub(t),h))}t.add(pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(ha.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ha,Qh)===null||Wi.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(jh),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=A;S<E;S+=3){let T=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=ga(this,p,e,i,l,h,u,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=ga(this,a,e,i,l,h,u,M,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=A;S<E;S+=3){let T=S,x=S+1,b=S+2;s=ga(this,p,e,i,l,h,u,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,A=m+1,S=m+2;s=ga(this,a,e,i,l,h,u,M,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Up(n,e,t,i,s,r,a,o){let c;if(e.side===Wt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ei,o),c===null)return null;ma.copy(o),ma.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:n}}function ga(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ua),n.getVertexPosition(c,da),n.getVertexPosition(l,fa);let h=Up(n,e,t,i,ua,da,fa,eu);if(h){let u=new X;_i.getBarycoord(eu,ua,da,fa,u),s&&(h.uv=_i.getInterpolatedAttribute(s,o,c,l,u,new ze)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,c,l,u,new ze)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,c,l,u,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new X,materialIndex:0};_i.getNormal(ua,da,fa,d.normal),h.face=d,h.barycoord=u}return h}var bi=class extends an{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Vt,h=Vt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=new qi,Fp=new ze(.5,.5),xa=new X,Yi=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-g,E-M).normalize(),s[1].setComponents(l+a,f+h,p+g,E+M).normalize(),s[2].setComponents(l+o,f+u,p+_,E+A).normalize(),s[3].setComponents(l-o,f-u,p-_,E-A).normalize(),i)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,E-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,E-S).normalize(),t===Mn)s[5].setComponents(l+c,f+d,p+m,E+S).normalize();else if(t===yr)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Fp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new gt,za=class n{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Yi),i[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ka=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new gt,Zl=new Fs,va=new qi,_a=new X,Zi=class extends mn{constructor(e=new jt,t=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;nu.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);_a.fromBufferAttribute(u,m),iu(_a,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)_a.fromBufferAttribute(u,g),iu(_a,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(n,e,t,i,s,r,a){let o=Zl.distanceSqToPoint(n);if(o<t){let c=new X;Zl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends an{constructor(e=[],t=Qi,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ai=class extends an{constructor(e,t,i=Dn,s,r,a,o=Vt,c=Vt,l,h=ri,u=1){if(h!==ri&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends ai{constructor(e,t=Dn,i=Qi,s,r,a=Vt,o=Vt,c,l=ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Os=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(_,m,p,M,A,S,E,T,x,b,F){let P=S/x,D=E/b,B=S/2,U=E/2,C=T/2,O=x+1,k=b+1,L=0,Y=0,V=new X;for(let J=0;J<k;J++){let te=J*D-U;for(let be=0;be<O;be++){let Le=be*P-B;V[_]=Le*M,V[m]=te*A,V[p]=C,l.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(be/x),u.push(1-J/b),L+=1}}for(let J=0;J<b;J++)for(let te=0;te<x;te++){let be=d+te+O*J,Le=d+te+O*(J+1),j=d+(te+1)+O*(J+1),ge=d+(te+1)+O*J;c.push(be,Le,ge),c.push(Le,j,ge),Y+=6}o.addGroup(f,Y,F),f+=Y,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let A=0;A<l;A++){let S=A*u-r;g.push(S,-M,0),_.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let A=M+l*p,S=M+l*(p+1),E=M+1+l*(p+1),T=M+1+l*p;f.push(A,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(su(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=ts(n[t]);for(let s in i)e[s]=i[s]}return e}function su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Op(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var ju={clone:ts,merge:Qt},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ga=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ya(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ti=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Ti{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=e,o=2*t-i;break;case Yl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,c=2*i-t;break;case Yl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+M*a[l+E]+A*a[c+E]+S*a[u+E];return r}},Xa=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},qa=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ya=class extends Ti{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*d+g*2,M=u[p],A=u[p+1],S=e*d+g*2,E=h[S],T=h[S+1],x=Vp(i,t,M,E,s);r[g]=Qu(x,_,A,T,m)}return r}};function Qu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function kp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Qu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=kp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ya(e.settings)&&(i.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case Wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ya(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ya(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ip(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function au(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Na;var wi=class extends gn{constructor(e,t,i){super(e,t,i)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=xr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Er=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends gn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=xr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};$a.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ou(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ou(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ou(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ja=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new ja,Bs=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Qa=class extends Bs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ts.get(a);u===void 0&&(u=[],Ts.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ps("img");function c(){h(),t&&t(this);let u=Ts.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ts.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),wa.remove(`image:${e}`);let d=Ts.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Cr=class extends Bs{constructor(e){super(e)}load(e,t,i,s){let r=new an,a=new Qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Ma=new X,Sa=new Gn,zn=new X,Rr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,Sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ma,Sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new X,lu=new ze,cu=new ze,Rt=class extends Rr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zs=class extends Rr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ws=-90,As=1,ks=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(ws,As,e,t);s.layers=this.layers,this.add(s);let r=new Rt(ws,As,e,t);r.layers=this.layers,this.add(r);let a=new Rt(ws,As,e,t);a.layers=this.layers,this.add(a);let o=new Rt(ws,As,e,t);o.layers=this.layers,this.add(o);let c=new Rt(ws,As,e,t);c.layers=this.layers,this.add(c);let l=new Rt(ws,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},eo=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rc="\\[\\]\\.:\\/",Gp=new RegExp("["+Rc+"]","g"),Pc="[^"+Rc+"]",Hp="[^"+Rc.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",Pc),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Jp=["material","materials","bones","map"],Jl=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Jl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1);var hu=new gt,Ji=class{constructor(e,t,i=0,s=1/0){this.ray=new Fs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(e,t=!0,i=[]){return Kl(e,this,i,t),i.sort(uu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Kl(e[s],this,i,t);return i.sort(uu),i}};function uu(n,e){return n.distance-e.distance}function Kl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],e,t,!0)}}var Fc=class Fc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Fc.prototype.isMatrix2=!0;var $l=Fc;function Ic(n,e,t,i){let s=Kp(i);switch(t){case gc:return n*e;case vc:return n*e/s.components*s.byteLength;case lo:return n*e/s.components*s.byteLength;case Ci:return n*e*2/s.components*s.byteLength;case co:return n*e*2/s.components*s.byteLength;case xc:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case ho:return n*e*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(e,8)/4;case uo:case po:return Math.max(n,8)*Math.max(e,8)/2;case go:case xo:case _o:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case Fr:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Or:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(n){switch(n){case xn:case dc:return{byteLength:1,components:1};case Ws:case fc:case Un:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Dn:case ro:case Nn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jp(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$m=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,w0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Qp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:Mm,common:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Tm,displacementmap_vertex:wm,emissivemap_fragment:Am,emissivemap_pars_fragment:Em,colorspace_fragment:Cm,colorspace_pars_fragment:Rm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Km,lights_fragment_begin:$m,lights_fragment_maps:jm,lights_fragment_end:Qm,lightprobes_pars_fragment:eg,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:fg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:_g,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:wg,opaque_fragment:Ag,packing:Eg,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:Kg,worldpos_vertex:$g,background_vert:jg,background_frag:Qg,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:n0,cube_frag:i0,depth_vert:s0,depth_frag:r0,distance_vert:a0,distance_frag:o0,equirect_vert:l0,equirect_frag:c0,linedashed_vert:h0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:f0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:x0,meshnormal_vert:v0,meshnormal_frag:_0,meshphong_vert:y0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:b0,meshtoon_vert:T0,meshtoon_frag:w0,points_vert:A0,points_frag:E0,shadow_vert:C0,shadow_frag:R0,sprite_vert:P0,sprite_frag:I0},ye={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},qn={basic:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Qt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Qt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Qt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Qt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Qt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Qt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Qt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Qt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Qt([ye.common,ye.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Qt([ye.lights,ye.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};qn.physical={uniforms:Qt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Go={r:0,b:0,g:0},L0=new gt,bd=new ke;bd.set(-1,0,0,0,1,0,0,0,1);function D0(n,e,t,i,s,r){let a=new tt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let S=M.backgroundBlurriness>0;A=e.get(A,S)}return A}function g(M){let A=!1,S=f(M);S===null?m(a,o):S&&S.isColor&&(m(S,1),A=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,A){let S=f(A);S&&S.isCubeTexture?(l===void 0&&(l=new It(new Os(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ts(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=Qe.getTransfer(S.colorSpace)!==ot,(h!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new It(new oi(2,2),new bt({name:"BackgroundMaterial",uniforms:ts(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(S.colorSpace)!==ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,A){M.getRGB(Go,Cc(n)),t.buffers.color.setClear(Go.r,Go.g,Go.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function N0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,B,U,C,O){let k=!1,L=u(D,C,U,B);r!==L&&(r=L,l(r.object)),k=f(D,C,U,O),k&&g(D,C,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(D,B,U,C),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,B,U,C){let O=C.wireframe===!0,k=i[B.id];k===void 0&&(k={},i[B.id]=k);let L=D.isInstancedMesh===!0?D.id:0,Y=k[L];Y===void 0&&(Y={},k[L]=Y);let V=Y[U.id];V===void 0&&(V={},Y[U.id]=V);let J=V[O];return J===void 0&&(J=d(c()),V[O]=J),J}function d(D){let B=[],U=[],C=[];for(let O=0;O<t;O++)B[O]=0,U[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,B,U,C){let O=r.attributes,k=B.attributes,L=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let te=O[V],be=k[V];if(be===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),te===void 0||te.attribute!==be||be&&te.data!==be.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function g(D,B,U,C){let O={},k=B.attributes,L=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let te=k[V];te===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let be={};be.attribute=te,te&&te.data&&(be.data=te.data),O[V]=be,L++}r.attributes=O,r.attributesNum=L,r.index=C}function _(){let D=r.newAttributes;for(let B=0,U=D.length;B<U;B++)D[B]=0}function m(D){p(D,0)}function p(D,B){let U=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;U[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),O[D]!==B&&(n.vertexAttribDivisor(D,B),O[D]=B)}function M(){let D=r.newAttributes,B=r.enabledAttributes;for(let U=0,C=B.length;U<C;U++)B[U]!==D[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function A(D,B,U,C,O,k,L){L===!0?n.vertexAttribIPointer(D,B,U,O,k):n.vertexAttribPointer(D,B,U,C,O,k)}function S(D,B,U,C){_();let O=C.attributes,k=U.getAttributes(),L=B.defaultAttributeValues;for(let Y in k){let V=k[Y];if(V.location>=0){let J=O[Y];if(J===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let te=J.normalized,be=J.itemSize,Le=e.get(J);if(Le===void 0)continue;let j=Le.buffer,ge=Le.type,Se=Le.bytesPerElement,Re=ge===n.INT||ge===n.UNSIGNED_INT||J.gpuType===ro;if(J.isInterleavedBufferAttribute){let xe=J.data,Fe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,at=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe,xe.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Pe=0;Pe<V.locationSize;Pe++)A(V.location+Pe,be/V.locationSize,ge,te,Fe*Se,(at+be/V.locationSize*Pe)*Se,Re)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)p(V.location+xe,J.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<V.locationSize;xe++)m(V.location+xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let xe=0;xe<V.locationSize;xe++)A(V.location+xe,be/V.locationSize,ge,te,be*Se,be/V.locationSize*xe*Se,Re)}}else if(L!==void 0){let te=L[Y];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(V.location,te);break;case 3:n.vertexAttrib3fv(V.location,te);break;case 4:n.vertexAttrib4fv(V.location,te);break;default:n.vertexAttrib1fv(V.location,te)}}}}M()}function E(){F();for(let D in i){let B=i[D];for(let U in B){let C=B[U];for(let O in C){let k=C[O];for(let L in k)h(k[L].object),delete k[L];delete C[O]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let B=i[D.id];for(let U in B){let C=B[U];for(let O in C){let k=C[O];for(let L in k)h(k[L].object),delete k[L];delete C[O]}}delete i[D.id]}function x(D){for(let B in i){let U=i[B];for(let C in U){let O=U[C];if(O[D.id]===void 0)continue;let k=O[D.id];for(let L in k)h(k[L].object),delete k[L];delete O[D.id]}}}function b(D){for(let B in i){let U=i[B],C=D.isInstancedMesh===!0?D.id:0,O=U[C];if(O!==void 0){for(let k in O){let L=O[k];for(let Y in L)h(L[Y].object),delete L[Y];delete O[k]}delete U[C],Object.keys(U).length===0&&delete i[B]}}}function F(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function U0(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==vn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==xn&&x!==Nn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:T}}function O0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pn,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,A=M*4,S=p.clippingState||null;c.value=S,S=h(g,d,A,f);for(let E=0;E!==A;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=f;A!==_;++A,S+=4)a.copy(u[A]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Vr=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Ki});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Pt),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},td=256,B0=3,z0=20,Td=256,wd=16,k0=3,V0=new X,G0=new tt,Wo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new It(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=V0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(G0));let m=new ks(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(td,Ac(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===Hs?this._setSize(e.image.length===0?td:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=nd(e,!1,!1),i=Math.log2(e)-B0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qi||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H0(),this._integrationMaterial=W0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-k0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function nd(n,e,t){return new Vr(n,{minFilter:Ln,generateMipmaps:e,type:Un,colorSpace:vr,depthBuffer:t})}function Gr(n,e,t){return new bt({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Wt,blending:Ki,depthTest:!1,depthWrite:!1})}function H0(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function W0(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function X0(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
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
	`)}function id(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===no||f===io)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Vr(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===no||f===io,_=f===Qi||f===Hs;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Wo(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return g&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new Wo(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===no?d.mapping=Qi:f===io&&(d.mapping=Hs),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Y0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&pr("WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,A=m.count>=65535?br:Sr,S=new A(Math.ceil(M/3)*6,1),E=S.array;if(_!==null){let x=_.array;p=_.version;for(let b=0,F=0;b<M;b+=3){let P=x[b+0],D=x[b+1],B=x[b+2];E[F++]=P,E[F++]=D,E[F++]=D,E[F++]=B,E[F++]=B,E[F++]=P}}else{p=m.version;for(let x=0,b=0;x<M;x+=3){let F=x+0,P=x+1,D=x+2;E[b++]=F,E[b++]=P,E[b++]=P,E[b++]=D,E[b++]=D,E[b++]=F}}S.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function J0(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function K0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*u),x=new Mr(T,S,E,u);x.type=Nn,x.needsUpdate=!0;let b=A*4;for(let P=0;P<u;P++){let D=m[P],B=p[P],U=M[P],C=S*E*4*P;for(let O=0;O<D.count;O++){let k=O*b;f===!0&&(s.fromBufferAttribute(D,O),T[C+k+0]=s.x,T[C+k+1]=s.y,T[C+k+2]=s.z,T[C+k+3]=0),g===!0&&(s.fromBufferAttribute(B,O),T[C+k+4]=s.x,T[C+k+5]=s.y,T[C+k+6]=s.z,T[C+k+7]=0),_===!0&&(s.fromBufferAttribute(U,O),T[C+k+8]=s.x,T[C+k+9]=s.y,T[C+k+10]=s.z,T[C+k+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ze(S,E)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function j0(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function ex(n,e,t,i,s,r){let a=new Ht(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new jt;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new It(h,u),f=new zs(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,M=null,A=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<A.length;x++){let b=A[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){A=E,S=A.length>0&&A[0].isRenderPass===!0;let T=a.width,x=a.height;A.length>0&&o===null&&(o=new Ht(T,x,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new Ht(T,x,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&A.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ai(T,x),r===!0&&(l.format=li,l.type=es)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<A.length;F++){let P=A[F];P.setSize&&P.setSize(T,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===Wn&&A.length===0)return!1;if(M=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return S===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Wn,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,m=!0;let x=a,b=o;for(let F=0;F<A.length;F++){let P=A[F];P.enabled!==!1&&(P.render(E,b,x,T),P.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,u.defines={},Qe.getTransfer(g)===ot&&(u.defines.SRGB_TRANSFER="");let F=Q0[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(M),E.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ad=new an,Ed=new ai(1,1),Cd=new wr(1),Rd=new Mr,Pd=new Oa,Id=new Tr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function rx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),Dt(t,i)}}function ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),Dt(t,i)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),Dt(t,i)}}function lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function qo(n){return n.version===0&&(n.compareFunction=Sc,n.needsUpdate=!0),n}function gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qo(Ed):r=Ad,t.setTexture2D(e||r,s)}function xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pd,s)}function vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qo(Cd):r=Id,t.setTextureCube(e||r,s)}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rd,s)}function yx(n){switch(n){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function bx(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Tx(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function wx(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ax(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ex(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cx(n,e){n.uniform1iv(this.addr,e)}function Rx(n,e){n.uniform2iv(this.addr,e)}function Px(n,e){n.uniform3iv(this.addr,e)}function Ix(n,e){n.uniform4iv(this.addr,e)}function Lx(n,e){n.uniform1uiv(this.addr,e)}function Dx(n,e){n.uniform2uiv(this.addr,e)}function Nx(n,e){n.uniform3uiv(this.addr,e)}function Ux(n,e){n.uniform4uiv(this.addr,e)}function Fx(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qo(Ed):a=Ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ox(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pd,r[a])}function Bx(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qo(Cd):a=Id;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zx(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rd,r[a])}function kx(n){switch(n){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return Tx;case 35674:return wx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var zc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},kc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function hd(n,e){n.seq.push(e),n.map[e.id]=e}function Vx(n,e,t){let i=n.name,s=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hd(t,l===void 0?new zc(o,n,e):new kc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Vc(o),hd(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Vx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gx=37297,Hx=0;function Wx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var dd=new ke;function Xx(n){Qe._getMatrix(dd,Qe.workingColorSpace,n);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case _r:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(e),o)}else return r}function qx(n,e){let t=Xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[oc]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function Zx(n,e){let t=Yx[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new X;function Jx(){Qe.getLuminanceCoefficients(Ho);let n=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function $x(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function kr(n){return n!==""}function pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function md(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(Qx,ev)}function ev(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gc(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(tv,nv)}function nv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iv={[Pr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function sv(n){return iv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[Hs]:"ENVMAP_MODE_REFRACTION"};function av(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[ic]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ov[n.combine]||"ENVMAP_BLENDING_NONE"}function cv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(t),u=lv(t),d=Kx(t),f=$x(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(_=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Gc(a),a=pd(a,t),a=md(a,t),o=Gc(o),o=pd(o,t),o=md(o,t),a=gd(a),o=gd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+_+a,A=p+m+o,S=ud(s,s.VERTEX_SHADER,M),E=ud(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(E)||"",C=D.trim(),O=B.trim(),k=U.trim(),L=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let V=fd(s,S,"vertex"),J=fd(s,E,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+V+`
`+J)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(O===""||k==="")&&(Y=!1);Y&&(P.diagnostics={runnable:L,programLog:C,vertexShader:{log:O,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(S),s.deleteShader(E),x=new qs(s,g),b=jx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Gx)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var hv=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wc(e),t.set(e,i)),i}},Wc=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function uv(n){return n===Ci||n===Fr||n===Or}function dv(n,e,t,i,s,r){let a=new Ns,o=new Hc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,F,P,D,B){let U=P.fog,C=D.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||O,k),Y=d[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,te=J!==void 0?J.length:0,be=0;C.morphAttributes.position!==void 0&&(be=1),C.morphAttributes.normal!==void 0&&(be=2),C.morphAttributes.color!==void 0&&(be=3);let Le,j,ge,Se;if(Y){let _e=qn[Y];Le=_e.vertexShader,j=_e.fragmentShader}else{Le=x.vertexShader,j=x.fragmentShader;let _e=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,_e,lt),ge=_e.id,Se=lt.id}let Re=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,at=D.isBatchedMesh===!0,Pe=!!x.map,Ke=!!x.matcap,Ze=!!L,We=Ze&&L.isPMREMTexture===!0,Ce=!!x.aoMap,Je=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,Ft=!!x.displacementMap,ct=!!x.emissiveMap,Ot=!!x.metalnessMap,pt=!!x.roughnessMap,At=x.anisotropy>0,N=x.clearcoat>0,Yt=x.diffuseRoughness>0,H=x.dispersion>0,ie=x.retroreflectivity>0,q=x.iridescence>0,Te=x.sheen>0,oe=x.transmission>0,de=At&&!!x.anisotropyMap,w=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,z=N&&!!x.clearcoatRoughnessMap,se=Yt&&!!x.diffuseRoughnessMap,ne=q&&!!x.iridescenceMap,ue=q&&!!x.iridescenceThicknessMap,he=Te&&!!x.sheenColorMap,Q=Te&&!!x.sheenRoughnessMap,K=!!x.specularMap,le=!!x.specularColorMap,R=!!x.specularIntensityMap,ee=oe&&!!x.transmissionMap,$=oe&&!!x.thicknessMap,pe=!!x.gradientMap,ce=!!x.alphaMap,fe=x.alphaTest>0,De=!!x.alphaHash,qe=!!x.extensions,ae=Wn;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ue=We?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,He={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:j,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:at,batchingColor:at&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:Ke,envMap:Ze,envMapMode:Ze&&L.mapping,envMapPMREM:We,envMapMaxLod:We?Ue.length-1:null,envMapSize:We?Ue[0].width:null,aoMap:Ce,lightMap:Je,bumpMap:ht,normalMap:Xe,displacementMap:Ft,emissiveMap:ct,normalMapObjectSpace:Xe&&x.normalMapType===Ou,normalMapTangentSpace:Xe&&x.normalMapType===_c,packedNormalMap:Xe&&x.normalMapType===_c&&uv(x.normalMap.format),metalnessMap:Ot,roughnessMap:pt,anisotropy:At,anisotropyMap:de,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Yt,diffuseRoughnessMap:se,dispersion:H,retroreflection:ie,iridescence:q,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:Te,sheenColorMap:he,sheenRoughnessMap:Q,specularMap:K,specularColorMap:le,specularIntensityMap:R,transmission:oe,transmissionMap:ee,thicknessMap:$,gradientMap:pe,opaque:x.transparent===!1&&x.blending===Gs&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:De,combine:x.combine,mapUv:Pe&&f(x.map.channel),aoMapUv:Ce&&f(x.aoMap.channel),lightMapUv:Je&&f(x.lightMap.channel),bumpMapUv:ht&&f(x.bumpMap.channel),normalMapUv:Xe&&f(x.normalMap.channel),displacementMapUv:Ft&&f(x.displacementMap.channel),emissiveMapUv:ct&&f(x.emissiveMap.channel),metalnessMapUv:Ot&&f(x.metalnessMap.channel),roughnessMapUv:pt&&f(x.roughnessMap.channel),anisotropyMapUv:de&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:le&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ce&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Xe||At),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Pe||ce),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Hn,flipSided:x.side===Wt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)b.push(F),b.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=d[x.type],F;if(b){let P=qn[b];F=ju.clone(P.uniforms)}else F=x.uniforms;return F}function A(x,b){let F=h.get(b);return F!==void 0?++F.usedTimes:(F=new cv(n,b,x,s),l.push(F),h.set(b,F)),F}function S(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:T}}function fv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _d(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},n[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=g,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=p),e++,M}function c(d,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let A=o(d,f,g,_,m,p);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(d,f,g,_,m,p){let M=o(d,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||pv),i.length>1&&i.sort(f||vd),s.length>1&&s.sort(f||vd)}function u(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function mv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new _d,n.set(i,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new tt};break;case"SpotLight":t={position:new X,direction:new X,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vv=0;function _v(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yv(n){let e=new gv,t=xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new gt,a=new gt;function o(l){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,A=0,S=0,E=0,T=0,x=0,b=0,F=0,P=0;l.sort(_v);for(let B=0,U=l.length;B<U;B++){let C=l[B],O=C.color,k=C.intensity,L=C.distance,Y=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ci?Y=C.shadow.map.texture:Y=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],k);P++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,te=t.get(C);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=Y;let be=J.getViewportCount();for(let Le=0;Le<be;Le++)i.sunShadowMatrix[_+Le]=J.getMatrix(Le),i.sunShadowCascade[_+Le]=J._cascadeData[Le];_+=be,g++}i.sun[f]=V,f++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,te=t.get(C);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=C.shadow.matrix,E++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(O).multiplyScalar(k),V.distance=L,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[M]=V;let J=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,J.updateMatrices(C),C.castShadow&&F++),i.spotLightMatrix[M]=J.matrix,C.castShadow){let te=t.get(C);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=Y,x++}M++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(O).multiplyScalar(k),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=V,A++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let J=C.shadow,te=t.get(C);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=C.shadow.matrix,T++}i.point[p]=V,p++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(k),V.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[S]=V,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==M||D.rectAreaLength!==A||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=A,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-F,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=P,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=M,D.rectAreaLength=A,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=P,i.version=vv++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let S=l[M];if(S.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function yd(n){let e=new yv(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Mv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yd(n),e.set(s,[o])):r>=a.length?(o=new yd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],wv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Md=new gt,zr=new X,Bc=new X;function Av(n,e,t){let i=new Yi,s=new ze,r=new ze,a=new dt,o=new Ga,c=new Ha,l={},h=t.maxTextureSize,u={[Ei]:Wt,[Wt]:Ei,[Hn]:Hn},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Sv,fragmentShader:bv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===pu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let F=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ki),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=p!==this.type;U&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=T.length;C<O;C++){let k=T[C],L=k.shadow;if(L===void 0){Oe("WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=V,L.map===null||U===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Vs){if(k.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ht(s.x,s.y,{format:Ci,type:Un,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),L.map.texture.name=k.name+".shadowMap",L.map.depthTexture=new ai(s.x,s.y,Nn),L.map.depthTexture.name=k.name+".shadowMapDepth",L.map.depthTexture.format=ri,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Vt,L.map.depthTexture.magFilter=Vt}else k.isPointLight?(L.map=new Vr(s.x),L.map.depthTexture=new wr(s.x,Dn)):(L.map=new Ht(s.x,s.y),L.map.depthTexture=new ai(s.x,s.y,Dn)),L.map.depthTexture.name=k.name+".shadowMap",L.map.depthTexture.format=ri,this.type===Pr?(L.map.depthTexture.compareFunction=V?Mc:yc,L.map.depthTexture.minFilter=Pt,L.map.depthTexture.magFilter=Pt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Vt,L.map.depthTexture.magFilter=Vt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let J=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();k.isPointLight!==!0&&L.updateMatrices(k,b);let te=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let be=0;be<J;be++){let Le=L.getCamera(be);if(k.isPointLight){let j=L.camera,ge=L.matrix,Se=k.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),zr.setFromMatrixPosition(k.matrixWorld),j.position.copy(zr),Bc.copy(j.position),Bc.add(Tv[be]),j.up.copy(wv[be]),j.lookAt(Bc),j.updateMatrixWorld(),ge.makeTranslation(-zr.x,-zr.y,-zr.z),Md.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Md,j.coordinateSystem,j.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,be),n.clear();else{be===0&&(n.setRenderTarget(L.map),n.clear());let j=L.getViewport(be);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}i=L.getFrustum(be),S(x,b,Le,k,te,this.type)}L.isPointLightShadow!==!0&&this.type===Vs&&M(L,b),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(F,P,D)};function M(T,x){let b=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ht(s.x,s.y,{format:Ci,type:Un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,f,_,null)}function A(T,x,b,F){let P=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=b.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=P.uuid,U=x.uuid,C=l[B];C===void 0&&(C={},l[B]=C);let O=C[U];O===void 0&&(O=P.clone(),C[U]=O,x.addEventListener("dispose",E)),P=O}if(P.visible=x.visible,P.wireframe=x.wireframe,F===Vs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=b}return P}function S(T,x,b,F,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Vs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let C=e.update(T),O=T.material;if(Array.isArray(O)){let k=C.groups;for(let L=0,Y=k.length;L<Y;L++){let V=k[L],J=O[V.materialIndex];if(J&&J.visible){let te=A(T,J,F,D);T.onBeforeShadow(n,T,x,b,C,te,V),n.renderBufferDirect(b,null,C,te,T,V),T.onAfterShadow(n,T,x,b,C,te,V)}}}else if(O.visible){let k=A(T,O,F,D);T.onBeforeShadow(n,T,x,b,C,k,null),n.renderBufferDirect(b,null,C,k,T,null),T.onAfterShadow(n,T,x,b,C,k,null)}}let U=T.children;for(let C=0,O=U.length;C<O;C++)S(U[C],x,b,F,P,D)}function E(T){T.target.removeEventListener("dispose",E);for(let b in l){let F=l[b],P=T.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function Ev(n,e){function t(){let R=!1,ee=new dt,$=null,pe=new dt(0,0,0,0);return{setMask:function(ce){$!==ce&&!R&&(n.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){R=ce},setClear:function(ce,fe,De,qe,ae){ae===!0&&(ce*=qe,fe*=qe,De*=qe),ee.set(ce,fe,De,qe),pe.equals(ee)===!1&&(n.clearColor(ce,fe,De,qe),pe.copy(ee))},reset:function(){R=!1,$=null,pe.set(-1,0,0,0)}}}function i(){let R=!1,ee=!1,$=null,pe=null,ce=null;return{setReversed:function(fe){if(ee!==fe){let De=e.get("EXT_clip_control");fe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=fe;let qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(fe){fe?xe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!R&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(ee&&(fe=Zu[fe]),pe!==fe){switch(fe){case Aa:n.depthFunc(n.NEVER);break;case Ea:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Ia:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=fe}},setLocked:function(fe){R=fe},setClear:function(fe){ce!==fe&&(ce=fe,ee&&(fe=1-fe),n.clearDepth(fe))},reset:function(){R=!1,$=null,pe=null,ce=null,ee=!1}}}function s(){let R=!1,ee=null,$=null,pe=null,ce=null,fe=null,De=null,qe=null,ae=null;return{setTest:function(Ue){R||(Ue?xe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!R&&(n.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,He,_e){($!==Ue||pe!==He||ce!==_e)&&(n.stencilFunc(Ue,He,_e),$=Ue,pe=He,ce=_e)},setOp:function(Ue,He,_e){(fe!==Ue||De!==He||qe!==_e)&&(n.stencilOp(Ue,He,_e),fe=Ue,De=He,qe=_e)},setLocked:function(Ue){R=Ue},setClear:function(Ue){ae!==Ue&&(n.clearStencil(Ue),ae=Ue)},reset:function(){R=!1,ee=null,$=null,pe=null,ce=null,fe=null,De=null,qe=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,A=null,S=null,E=null,T=null,x=null,b=new tt(0,0,0),F=0,P=!1,D=null,B=null,U=null,C=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),L=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),L=Y>=2);let J=null,te={},be=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),j=new dt().fromArray(be),ge=new dt().fromArray(Le);function Se(R,ee,$,pe){let ce=new Uint8Array(4),fe=n.createTexture();n.bindTexture(R,fe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<$;De++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ee+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return fe}let Re={};Re[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(Cs),ht(!1),Xe(jl),xe(n.CULL_FACE),Ce(Ki);function xe(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Fe(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function at(R,ee){return d[R]!==ee?(n.bindFramebuffer(R,ee),d[R]=ee,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Pe(R,ee){let $=g,pe=!1;if(R){$=f.get(ee),$===void 0&&($=[],f.set(ee,$));let ce=R.textures;if($.length!==ce.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,De=ce.length;fe<De;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=ce.length,pe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,pe=!0);pe&&n.drawBuffers($)}function Ke(R){return _!==R?(n.useProgram(R),_=R,!0):!1}let Ze={[ji]:n.FUNC_ADD,[gu]:n.FUNC_SUBTRACT,[xu]:n.FUNC_REVERSE_SUBTRACT};Ze[vu]=n.MIN,Ze[_u]=n.MAX;let We={[yu]:n.ZERO,[Mu]:n.ONE,[Su]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[Cu]:n.SRC_ALPHA_SATURATE,[Au]:n.DST_COLOR,[Tu]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[Eu]:n.ONE_MINUS_DST_COLOR,[wu]:n.ONE_MINUS_DST_ALPHA,[Ru]:n.CONSTANT_COLOR,[Pu]:n.ONE_MINUS_CONSTANT_COLOR,[Iu]:n.CONSTANT_ALPHA,[Lu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(R,ee,$,pe,ce,fe,De,qe,ae,Ue){if(R===Ki){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),R!==mu){if(R!==p||Ue!==P){if((M!==ji||E!==ji)&&(n.blendEquation(n.FUNC_ADD),M=ji,E=ji),Ue)switch(R){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.ONE,n.ONE);break;case Ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",R);break}else switch(R){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ql:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",R);break}A=null,S=null,T=null,x=null,b.set(0,0,0),F=0,p=R,P=Ue}return}ce=ce||ee,fe=fe||$,De=De||pe,(ee!==M||ce!==E)&&(n.blendEquationSeparate(Ze[ee],Ze[ce]),M=ee,E=ce),($!==A||pe!==S||fe!==T||De!==x)&&(n.blendFuncSeparate(We[$],We[pe],We[fe],We[De]),A=$,S=pe,T=fe,x=De),(qe.equals(b)===!1||ae!==F)&&(n.blendColor(qe.r,qe.g,qe.b,ae),b.copy(qe),F=ae),p=R,P=!1}function Je(R,ee){R.side===Hn?Fe(n.CULL_FACE):xe(n.CULL_FACE);let $=R.side===Wt;ee&&($=!$),ht($),R.blending===Gs&&R.transparent===!1?Ce(Ki):Ce(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let pe=R.stencilWrite;o.setTest(pe),pe&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ct(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(R){D!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),D=R)}function Xe(R){R!==du?(xe(n.CULL_FACE),R!==B&&(R===jl?n.cullFace(n.BACK):R===fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),B=R}function Ft(R){R!==U&&(L&&n.lineWidth(R),U=R)}function ct(R,ee,$){R?(xe(n.POLYGON_OFFSET_FILL),(C!==ee||O!==$)&&(C=ee,O=$,a.getReversed()&&(ee=-ee,$=-$),n.polygonOffset(ee,$))):Fe(n.POLYGON_OFFSET_FILL)}function Ot(R){R?xe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function pt(R){R===void 0&&(R=n.TEXTURE0+k-1),J!==R&&(n.activeTexture(R),J=R)}function At(R,ee,$){$===void 0&&(J===null?$=n.TEXTURE0+k-1:$=J);let pe=te[$];pe===void 0&&(pe={type:void 0,texture:void 0},te[$]=pe),(pe.type!==R||pe.texture!==ee)&&(J!==$&&(n.activeTexture($),J=$),n.bindTexture(R,ee||Re[R]),pe.type=R,pe.texture=ee)}function N(){let R=te[J];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(R){Be("WebGLState:",R)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(R){Be("WebGLState:",R)}}function ie(){try{n.texSubImage2D(...arguments)}catch(R){Be("WebGLState:",R)}}function q(){try{n.texSubImage3D(...arguments)}catch(R){Be("WebGLState:",R)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Be("WebGLState:",R)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Be("WebGLState:",R)}}function de(){try{n.texStorage2D(...arguments)}catch(R){Be("WebGLState:",R)}}function w(){try{n.texStorage3D(...arguments)}catch(R){Be("WebGLState:",R)}}function v(){try{n.texImage2D(...arguments)}catch(R){Be("WebGLState:",R)}}function z(){try{n.texImage3D(...arguments)}catch(R){Be("WebGLState:",R)}}function se(R){return u[R]!==void 0?u[R]:n.getParameter(R)}function ne(R,ee){u[R]!==ee&&(n.pixelStorei(R,ee),u[R]=ee)}function ue(R){j.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function he(R){ge.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ge.copy(R))}function Q(R,ee){let $=l.get(ee);$===void 0&&($=new WeakMap,l.set(ee,$));let pe=$.get(R);pe===void 0&&(pe=n.getUniformBlockIndex(ee,R.name),n.uniformBlockBinding(ee,pe,pe),$.set(R,pe))}function K(R,ee,$){let ce=l.get(ee).get(R);c[ce]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,$),c[ce]=$)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,te={},d={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,A=null,S=null,E=null,T=null,x=null,b=new tt(0,0,0),F=0,P=!1,D=null,B=null,U=null,C=null,O=null,j.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Fe,bindFramebuffer:at,drawBuffers:Pe,useProgram:Ke,setBlending:Ce,setMaterial:Je,setFlipSided:ht,setCullFace:Xe,setLineWidth:Ft,setPolygonOffset:ct,setScissorTest:Ot,activeTexture:pt,bindTexture:At,unbindTexture:N,compressedTexImage2D:Yt,compressedTexImage3D:H,texImage2D:v,texImage3D:z,pixelStorei:ne,getParameter:se,updateUBOMapping:Q,uniformBlockBinding:K,texStorage2D:de,texStorage3D:w,texSubImage2D:ie,texSubImage3D:q,compressedTexSubImage2D:Te,compressedTexSubImage3D:oe,scissor:ue,viewport:he,reset:le}}function Cv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):Ps("canvas")}function M(w,v,z){let se=1,ne=de(w);if((ne.width>z||ne.height>z)&&(se=z/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ue=Math.floor(se*ne.width),he=Math.floor(se*ne.height);d===void 0&&(d=p(ue,he));let Q=v?p(ue,he):d;return Q.width=ue,Q.height=he,Q.getContext("2d").drawImage(w,0,0,ue,he),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+he+")."),Q}else return"data"in w&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function A(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,v,z,se,ne,ue=!1){if(w!==null){if(n[w]!==void 0)return n[w];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;se&&(he=e.get("EXT_texture_norm16"),he||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8),z===n.UNSIGNED_SHORT&&he&&(Q=he.R16_EXT),z===n.SHORT&&he&&(Q=he.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),v===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8),z===n.UNSIGNED_SHORT&&he&&(Q=he.RG16_EXT),z===n.SHORT&&he&&(Q=he.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&he&&(Q=he.RGB16_EXT),z===n.SHORT&&he&&(Q=he.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let K=ue?_r:Qe.getTransfer(ne);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=K===ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&he&&(Q=he.RGBA16_EXT),z===n.SHORT&&he&&(Q=he.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(w,v){let z;return w?v===null||v===Dn||v===es?z=n.DEPTH24_STENCIL8:v===Nn?z=n.DEPTH32F_STENCIL8:v===Ws&&(z=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===es?z=n.DEPTH_COMPONENT24:v===Nn?z=n.DEPTH_COMPONENT32F:v===Ws&&(z=n.DEPTH_COMPONENT16),z}function b(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==Pt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function F(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),_.register(w,v,v)}function P(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function D(w){U(w.target)}function B(w){C(w.target)}function U(w){w.removeEventListener("dispose",D),P(w),k(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function C(w){w.removeEventListener("dispose",B),P(w),Y(w)}function O(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):U(v))}g.clear(),u.clear()}function k(w){let v=i.get(w);if(v.__webglInit===void 0)return;let z=w.source,se=f.get(z);if(se){let ne=se[v.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(w),Object.keys(se).length===0&&f.delete(z)}i.remove(w)}function L(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let z=w.source,se=f.get(z);delete se[v.__cacheKey],a.memory.textures--}function Y(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&U(z),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let ue=0;ue<v.__webglFramebuffer[ne].length;ue++)n.deleteFramebuffer(v.__webglFramebuffer[ne][ue]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=w.textures;for(let ne=0,ue=se.length;ne<ue;ne++){let he=i.get(se[ne]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(w)}let V=0;function J(){V=0}function te(){return V}function be(w){V=w}function Le(){let w=V;return w>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function j(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ge(w,v){let z=i.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let se=w.image;if(se===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(z,w,v);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function Se(w,v){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Je(z,w,v);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function Re(w,v){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Je(z,w,v);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function xe(w,v){let z=i.get(w);if(w.version>0&&z.__version!==w.version){ht(z,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let Fe={[Rs]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},at={[Vt]:n.NEAREST,[Uu]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[Pt]:n.LINEAR,[so]:n.LINEAR_MIPMAP_NEAREST,[Ln]:n.LINEAR_MIPMAP_LINEAR},Pe={[zu]:n.NEVER,[Sc]:n.ALWAYS,[ku]:n.LESS,[yc]:n.LEQUAL,[Vu]:n.EQUAL,[Mc]:n.GEQUAL,[Gu]:n.GREATER,[Hu]:n.NOTEQUAL};function Ke(w,v){if(v.type===Nn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pt||v.magFilter===so||v.magFilter===Ir||v.magFilter===Ln||v.minFilter===Pt||v.minFilter===so||v.minFilter===Ir||v.minFilter===Ln)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Fe[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Fe[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Fe[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,at[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==Ir&&v.minFilter!==Ln||v.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ze(w,v){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),F(v));let se=v.source,ne=f.get(se);ne===void 0&&(ne={},f.set(se,ne));let ue=j(v);if(ue!==w.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ne[ue].usedTimes++;let he=ne[w.__cacheKey];he!==void 0&&(ne[w.__cacheKey].usedTimes--,he.usedTimes===0&&L(v)),w.__cacheKey=ue,w.__webglTexture=ne[ue].texture}return z}function We(w,v,z){return Math.floor(Math.floor(w/z)/v)}function Ce(w,v,z,se){let ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,se,v.data);else{ue.sort((R,ee)=>R.start-ee.start);let he=0;for(let R=1;R<ue.length;R++){let ee=ue[he],$=ue[R],pe=ee.start+ee.count,ce=We($.start,v.width,4),fe=We(ee.start,v.width,4);$.start<=pe+1&&ce===fe&&We($.start+$.count-1,v.width,4)===ce?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++he,ue[he]=$)}ue.length=he+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let R=0,ee=ue.length;R<ee;R++){let $=ue[R],pe=Math.floor($.start/4),ce=Math.ceil($.count/4),fe=pe%v.width,De=Math.floor(pe/v.width),qe=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,fe,De,qe,ae,z,se,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Je(w,v,z){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);let ne=Ze(w,v),ue=v.source;t.bindTexture(se,w.__webglTexture,n.TEXTURE0+z);let he=i.get(ue);if(ue.version!==he.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=Qe.getPrimaries(Qe.workingColorSpace),Ue=v.colorSpace===ci?null:Qe.getPrimaries(v.colorSpace),He=v.colorSpace===ci||ae===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=M(v.image,!1,s.maxTextureSize);K=oe(v,K);let le=r.convert(v.format,v.colorSpace),R=r.convert(v.type),ee=T(v.internalFormat,le,R,v.normalized,v.colorSpace,v.isVideoTexture);Ke(se,v);let $,pe=v.mipmaps,ce=v.isVideoTexture!==!0,fe=he.__version===void 0||ne===!0,De=ue.dataReady,qe=b(v,K);if(v.isDepthTexture)ee=x(v.format===li,v.type),fe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,ee,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,ee,K.width,K.height,0,le,R,null));else if(v.isDataTexture)if(pe.length>0){ce&&fe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,pe[0].width,pe[0].height);for(let ae=0,Ue=pe.length;ae<Ue;ae++)$=pe[ae],ce?De&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,le,R,$.data):t.texImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,le,R,$.data);v.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,K.width,K.height),De&&Ce(v,K,le,R)):t.texImage2D(n.TEXTURE_2D,0,ee,K.width,K.height,0,le,R,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,pe[0].width,pe[0].height,K.depth);for(let ae=0,Ue=pe.length;ae<Ue;ae++)if($=pe[ae],v.format!==vn)if(le!==null)if(ce){if(De)if(v.layerUpdates.size>0){let He=Ic($.width,$.height,v.format,v.type);for(let _e of v.layerUpdates){let lt=$.data.subarray(_e*He/$.data.BYTES_PER_ELEMENT,(_e+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,$.width,$.height,1,le,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,K.depth,le,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ee,$.width,$.height,K.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,K.depth,le,R,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ee,$.width,$.height,K.depth,0,le,R,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,pe[0].width,pe[0].height);for(let ae=0,Ue=pe.length;ae<Ue;ae++)$=pe[ae],v.format!==vn?le!==null?ce?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,le,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?De&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,le,R,$.data):t.texImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,le,R,$.data)}else if(v.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,K.width,K.height,K.depth),De)if(v.layerUpdates.size>0){let ae=Ic(K.width,K.height,v.format,v.type);for(let Ue of v.layerUpdates){let He=K.data.subarray(Ue*ae/K.data.BYTES_PER_ELEMENT,(Ue+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,K.width,K.height,1,le,R,He)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,R,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,K.width,K.height,K.depth,0,le,R,K.data);else if(v.isData3DTexture)ce?(fe&&t.texStorage3D(n.TEXTURE_3D,qe,ee,K.width,K.height,K.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,R,K.data)):t.texImage3D(n.TEXTURE_3D,0,ee,K.width,K.height,K.depth,0,le,R,K.data);else if(v.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(n.TEXTURE_2D,qe,ee,K.width,K.height);else{let ae=K.width,Ue=K.height;for(let He=0;He<qe;He++)t.texImage2D(n.TEXTURE_2D,He,ee,ae,Ue,0,le,R,null),ae>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),K.parentNode!==ae){ae.appendChild(K),u.add(v),ae.onpaint=Ue=>{let He=Ue.changedElements;for(let _e of u)He.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let He=n.RGBA,_e=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,_e,lt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ce&&fe){let ae=de(pe[0]);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}for(let ae=0,Ue=pe.length;ae<Ue;ae++)$=pe[ae],ce?De&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,le,R,$):t.texImage2D(n.TEXTURE_2D,ae,ee,le,R,$);v.generateMipmaps=!1}else if(ce){if(fe){let ae=de(K);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,R,K)}else t.texImage2D(n.TEXTURE_2D,0,ee,le,R,K);A(v)&&v.mipmapsAutoUpdate===!0&&S(se),he.__version=ue.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ht(w,v,z){if(v.image.length!==6)return;let se=Ze(w,v),ne=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);let ue=i.get(ne);if(ne.version!==ue.__version||se===!0){t.activeTexture(n.TEXTURE0+z);let he=Qe.getPrimaries(Qe.workingColorSpace),Q=v.colorSpace===ci?null:Qe.getPrimaries(v.colorSpace),K=v.colorSpace===ci||he===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,ee=[];for(let _e=0;_e<6;_e++)!le&&!R?ee[_e]=M(v.image[_e],!0,s.maxCubemapSize):ee[_e]=R?v.image[_e].image:v.image[_e],ee[_e]=oe(v,ee[_e]);let $=ee[0],pe=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),fe=T(v.internalFormat,pe,ce,v.normalized,v.colorSpace),De=v.isVideoTexture!==!0,qe=ue.__version===void 0||se===!0,ae=ne.dataReady,Ue=b(v,$);Ke(n.TEXTURE_CUBE_MAP,v);let He;if(v.isDepthTexture){if(fe=x(v.format===li,v.type),qe)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,$.width,$.height,0,pe,ce,null)}else if(le){De&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,$.width,$.height);for(let _e=0;_e<6;_e++){He=ee[_e].mipmaps;for(let lt=0;lt<He.length;lt++){let Bt=He[lt];v.format!==vn?pe!==null?De?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,Bt.width,Bt.height,pe,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,fe,Bt.width,Bt.height,0,Bt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,Bt.width,Bt.height,pe,ce,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,fe,Bt.width,Bt.height,0,pe,ce,Bt.data)}}}else{if(He=v.mipmaps,De&&qe){He.length>0&&Ue++;let _e=de(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(R){De?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ee[_e].width,ee[_e].height,pe,ce,ee[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,ee[_e].width,ee[_e].height,0,pe,ce,ee[_e].data);for(let lt=0;lt<He.length;lt++){let di=He[lt].image[_e].image;De?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,di.width,di.height,pe,ce,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,fe,di.width,di.height,0,pe,ce,di.data)}}else{De?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe,ce,ee[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,pe,ce,ee[_e]);for(let lt=0;lt<He.length;lt++){let Bt=He[lt];De?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,pe,ce,Bt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,fe,pe,ce,Bt.image[_e])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ue.__version=ne.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Xe(w,v,z,se,ne,ue){let he=r.convert(z.format,z.colorSpace),Q=r.convert(z.type),K=T(z.internalFormat,he,Q,z.normalized,z.colorSpace),le=i.get(v),R=i.get(z);if(R.__renderTarget=v,!le.__hasExternalTextures){let ee=Math.max(1,v.width>>ue),$=Math.max(1,v.height>>ue);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,K,ee,$,v.depth,0,he,Q,null):t.texImage2D(ne,ue,K,ee,$,0,he,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),q(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,R.__webglTexture,0,ie(v)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,R.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(w,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let se=v.depthTexture,ne=se&&se.isDepthTexture?se.type:null,ue=x(v.stencilBuffer,ne),he=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;q(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(v),ue,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(v),ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,w)}else{let se=v.textures;for(let ne=0;ne<se.length;ne++){let ue=se[ne],he=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),K=T(ue.internalFormat,he,Q,ue.normalized,ue.colorSpace);q(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(v),K,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(w,v,z){let se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(v.depthTexture);ne.__renderTarget=v;let ue=se?v.depthTexture.image[0]:v.depthTexture.image;(!ne.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),se?xe(v.depthTexture,0):ge(v.depthTexture,0);let he=ne.__webglTexture,Q=ie(v),K=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,le=v.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ri)q(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,K,he,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,le,K,he,0);else if(v.depthTexture.format===li)q(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,K,he,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,le,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(w){let v=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let se=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let ne=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),v.__depthDisposeCallback=ne}v.__boundDepthTexture=se}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)ct(v.__webglFramebuffer[se],w,se);else w.texture.mipmaps.length>0?ct(v.__webglFramebuffer[0],w,0):ct(v.__webglFramebuffer,w,0);else if(z){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=n.createRenderbuffer(),Ft(v.__webglDepthbuffer[se],w,!1);else{let ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ft(v.__webglDepthbuffer,w,!1);else{let ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(w,v,z){let se=i.get(w);v!==void 0&&Xe(se.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ot(w)}function At(w){let v=w.texture,z=i.get(w),se=i.get(v);w.addEventListener("dispose",B),F(w);let ne=w.textures,ue=w.isWebGLCubeRenderTarget===!0,he=ne.length>1;if(he||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[Q][K]=n.createFramebuffer()}else z.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)z.__webglFramebuffer[Q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(he)for(let Q=0,K=ne.length;Q<K;Q++){let le=i.get(ne[Q]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&q(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let K=ne[Q];z.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);let le=r.convert(K.format,K.colorSpace),R=r.convert(K.type),ee=T(K.internalFormat,le,R,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),$=ie(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ee,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Xe(z.__webglFramebuffer[Q][K],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,K);else Xe(z.__webglFramebuffer[Q],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);A(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Q=0,K=ne.length;Q<K;Q++){let le=ne[Q],R=i.get(le),ee=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,R.__webglTexture),Ke(ee,le),Xe(z.__webglFramebuffer,w,le,n.COLOR_ATTACHMENT0+Q,ee,0),A(le)&&S(ee)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),Ke(Q,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)Xe(z.__webglFramebuffer[K],w,v,n.COLOR_ATTACHMENT0,Q,K);else Xe(z.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Q,0);A(v)?S(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ot(w)}function N(w){let v=w.textures;for(let z=0,se=v.length;z<se;z++){let ne=v[z];if(A(ne)&&ne.mipmapsAutoUpdate===!0){let ue=E(w),he=i.get(ne).__webglTexture;t.bindTexture(ue,he),S(ue),t.unbindTexture()}}}let Yt=[];function H(w){if(w.samples>0){if(q(w)===!1){let v=w.textures,z=w.width,se=w.height,ne=n.COLOR_BUFFER_BIT,ue=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(w),Q=v.length>1;if(Q)for(let le=0;le<v.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<v.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let R=i.get(v[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,z,se,0,0,z,se,ne,n.NEAREST),c===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Yt.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<v.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let R=i.get(v[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ie(w){return Math.min(s.maxSamples,w.samples)}function q(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function oe(w,v){let z=w.colorSpace,se=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==vr&&z!==ci&&(Qe.getTransfer(z)===ot?(se!==vn||ne!==xn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",z)),v}function de(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=be,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=pt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=q,this.dispose=O}function Rv(n,e){function t(i,s=ci){let r,a=Qe.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===ao)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return n.BYTE;if(i===fc)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===ro)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===gc)return n.ALPHA;if(i===xc)return n.RGB;if(i===vn)return n.RGBA;if(i===ri)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===lo)return n.RED_INTEGER;if(i===Ci)return n.RG;if(i===co)return n.RG_INTEGER;if(i===ho)return n.RGBA_INTEGER;if(i===Lr||i===Dr||i===Nr||i===Ur)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===fo||i===po||i===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===xo||i===vo||i===_o||i===yo||i===Fr||i===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===xo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_o)return r.COMPRESSED_R11_EAC;if(i===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fr)return r.COMPRESSED_RG11_EAC;if(i===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===So||i===bo||i===To||i===wo||i===Ao||i===Eo||i===Co||i===Ro||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===To)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===Oo||i===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zo||i===ko||i===Or||i===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Vn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Xc,p={},M=t.getContextAttributes(),A=null,S=null,E=[],T=[],x=new ze,b=null,F=null,P=new Rt;P.viewport=new dt;let D=new Rt;D.viewport=new dt;let B=[P,D],U=new eo,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=E[j];return ge===void 0&&(ge=new Us,E[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=E[j];return ge===void 0&&(ge=new Us,E[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=E[j];return ge===void 0&&(ge=new Us,E[j]=ge),ge.getHandSpace()};function k(j){let ge=T.indexOf(j.inputSource);if(ge===-1)return;let Se=E[ge];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<E.length;j++){let ge=T[j];ge!==null&&(T[j]=null,E[j].disconnect(ge))}C=null,O=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,S=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=M.stencil?li:ri,Re=M.stencil?es:Dn);let Fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ht(d.textureWidth,d.textureHeight,{format:vn,type:xn,depthTexture:new ai(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ht(f.framebufferWidth,f.framebufferHeight,{format:vn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(j){for(let ge=0;ge<j.removed.length;ge++){let Se=j.removed[ge],Re=T.indexOf(Se);Re>=0&&(T[Re]=null,E[Re].disconnect(Se))}for(let ge=0;ge<j.added.length;ge++){let Se=j.added[ge],Re=T.indexOf(Se);if(Re===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=T.length){T.push(Se),Re=Fe;break}else if(T[Fe]===null){T[Fe]=Se,Re=Fe;break}if(Re===-1)break}let xe=E[Re];xe&&xe.connect(Se)}}function V(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Se=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),U.near=D.near=P.near=ge,U.far=D.far=P.far=Se,(C!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,O=U.far),U.layers.mask=j.layers.mask|6,P.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Re=j.parent,xe=U.cameras;V(U,Re);for(let Fe=0;Fe<xe.length;Fe++)V(xe[Fe],Re);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),J(j,U,Re)};function J(j,ge,Se){Se===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ls*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let te=null;function be(j,ge){if(h=ge.getViewerPose(l||a),g=ge,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Re=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let Pe=0;Pe<Se.length;Pe++){let Ke=Se[Pe],Ze=null;if(f!==null)Ze=f.getViewport(Ke);else{let Ce=u.getViewSubImage(d,Ke);Ze=Ce.viewport,Pe===0&&(e.setRenderTargetTextures(S,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(S))}let We=B[Pe];We===void 0&&(We=new Rt,We.layers.enable(Pe),We.viewport=new dt,B[Pe]=We),We.matrix.fromArray(Ke.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ke.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Pe===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(We)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Pe=u.getDepthInformation(Se[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Pe=0;Pe<Se.length;Pe++){let Ke=Se[Pe].camera;if(Ke){let Ze=p[Ke];Ze||(Ze=new Ar,p[Ke]=Ze);let We=u.getCameraImage(Ke);Ze.sourceTexture=We}}}}for(let Se=0;Se<E.length;Se++){let Re=T[Se],xe=E[Se];Re!==null&&xe!==void 0&&xe.update(Re,ge,l||a)}te&&te(j,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Le=new Sd;Le.setAnimationLoop(be),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}},Lv=new gt,Ld=new ke;Ld.set(-1,0,0,0,1,0,0,0,1);function Dv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Cc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),A=M.envMap,S=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ld),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(n,e,t,i){let s={},r={};function a(M,A){let S=A.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,A){let S=s[M.id];S===void 0&&(g(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",m));let E=A.program;i.updateUBOMapping(M,E);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let A=n.createBuffer(),S=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],S=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let F=0,P=b.length;F<P;F++)h(b[F],T,F,E);else h(b,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,A,S,E){if(d(M,A,S,E)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let F=0;F<x.length;F++){let P=x[F],D=_(P,!0);u(P,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function u(M,A,S){typeof M=="number"||typeof M=="boolean"?A[S]=M:M.isMatrix3?(A[S]=M.elements[0],A[S+1]=M.elements[1],A[S+2]=M.elements[2],A[S+3]=0,A[S+4]=M.elements[3],A[S+5]=M.elements[4],A[S+6]=M.elements[5],A[S+7]=0,A[S+8]=M.elements[6],A[S+9]=M.elements[7],A[S+10]=M.elements[8],A[S+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-S),S):M.toArray(A,S)}function d(M,A,S,E){let T=M.value,x=A+"_"+S;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],F=!1;for(let P=0;P<T.length;P++)f(T[P],b,P)===!0&&(F=!0);return F}return f(T,E,x)}function f(M,A,S){if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:ArrayBuffer.isView(M)?A[S]=M.slice():A[S]=M.clone(),!0;{let E=A[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let A=M.uniforms,S=0,E=16;for(let x=0,b=A.length;x<b;x++){let F=Array.isArray(A[x])?A[x]:[A[x]];for(let P=0,D=F.length;P<D;P++){let B=F[P],U=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(A[x])||Array.isArray(B.value),O=S;for(let L=0,Y=U.length;L<Y;L++){let V=U[L],J=_(V,C),te=S%E,be=te%J.boundary,Le=te+be;S+=be,Le!==0&&E-Le<J.storage&&(S+=E-Le),L===0&&(O=S),S+=J.storage}let k=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new k((S-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let T=S%E;return T>0&&(S+=E-T),M.__size=S,M.__cache={},this}function _(M,A){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let A=M.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Fv(){return Xn===null&&(Xn=new bi(Uv,16,16,Ci,Un),Xn.name="DFG_LUT",Xn.minFilter=Pt,Xn.magFilter=Pt,Xn.wrapS=kn,Xn.wrapT=kn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var Ys=class{constructor(e={}){let{canvas:t=Xu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([ho,co,lo]),p=new Set([xn,Dn,Ws,es,ao,oo]),M=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,U=null,C=null,O=null;this._outputColorSpace=fn;let k=0,L=0,Y=null,V=-1,J=null,te=new dt,be=new dt,Le=null,j=new tt(0),ge=0,Se=t.width,Re=t.height,xe=1,Fe=null,at=null,Pe=new dt(0,0,Se,Re),Ke=new dt(0,0,Se,Re),Ze=!1,We=new Yi,Ce=new za,Je=!1,ht=!1,Xe=new gt,Ft=new X,ct=new dt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function At(){return Y===null?xe:1}let N=i;function Yt(y,I){return t.getContext(y,I)}let H,ie,q,Te,oe,de,w,v,z,se,ne,ue,he,Q,K,le,R,ee,$,pe,ce,fe,De;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let I="webgl2";if(N=Yt(I,y),N===null)throw Yt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Be("WebGLRenderer: "+y.message),y}function qe(){H=new Y0(N),H.init(),ce=new Rv(N,H),ie=new F0(N,H,e,ce),q=new Ev(N,H),ie.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),U=N.createFramebuffer(),C=N.createFramebuffer(),O=N.createFramebuffer(),Te=new K0(N),oe=new fv,de=new Cv(N,H,q,oe,ie,ce,Te),w=new q0(P),v=new jp(N),fe=new N0(N,v),z=new Z0(N,v,Te,fe),se=new j0(N,z,v,fe,Te),ee=new $0(N,ie,de),K=new O0(oe),ne=new dv(P,w,H,ie,fe,K),ue=new Dv(P,oe),he=new mv,Q=new Mv(H),R=new D0(P,w,q,se,g,c),le=new Av(P,se,ie),De=new Nv(N,Te,ie,q),$=new U0(N,H,Te),pe=new J0(N,H,Te),Te.programs=ne.programs,P.capabilities=ie,P.extensions=H,P.properties=oe,P.renderLists=he,P.shadowMap=le,P.state=q,P.info=Te}_!==xn&&(F=new ex(_,t.width,t.height,o,s,r));let ae=new qc(P,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=H.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=H.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(y){y!==void 0&&(xe=y,this.setSize(Se,Re,!1))},this.getSize=function(y){return y.set(Se,Re)},this.setSize=function(y,I,Z=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,Re=I,t.width=Math.floor(y*xe),t.height=Math.floor(I*xe),Z===!0&&(t.style.width=y+"px",t.style.height=I+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Se*xe,Re*xe).floor()},this.setDrawingBufferSize=function(y,I,Z){Se=y,Re=I,xe=Z,t.width=Math.floor(y*Z),t.height=Math.floor(I*Z),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(_===xn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,I,Z,G){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,I,Z,G),q.viewport(te.copy(Pe).multiplyScalar(At()).round())},this.getScissor=function(y){return y.copy(Ke)},this.setScissor=function(y,I,Z,G){y.isVector4?Ke.set(y.x,y.y,y.z,y.w):Ke.set(y,I,Z,G),q.scissor(be.copy(Ke).multiplyScalar(At()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){q.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){Fe=y},this.setTransparentSort=function(y){at=y},this.getClearColor=function(y){return y.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,Z=!0){let G=0;if(y){let W=!1;if(Y!==null){let ve=Y.texture.format;W=m.has(ve)}if(W){let ve=Y.texture.type,we=p.has(ve),me=R.getClearColor(),Me=R.getClearAlpha(),Ie=me.r,Ve=me.g,$e=me.b;we?(M[0]=Ie,M[1]=Ve,M[2]=$e,M[3]=Me,N.clearBufferuiv(N.COLOR,0,M)):(A[0]=Ie,A[1]=Ve,A[2]=$e,A[3]=Me,N.clearBufferiv(N.COLOR,0,A))}else G|=N.COLOR_BUFFER_BIT}I&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R.dispose(),he.dispose(),Q.dispose(),de.dispose(),oe.dispose(),w.dispose(),se.dispose(),z.dispose(),fe.dispose(),De.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Rh),ae.removeEventListener("sessionend",Ph),zi.stop()};function Ue(y){y.preventDefault(),Tc("WebGLRenderer: Context Lost."),D=!0}function He(){Tc("WebGLRenderer: Context Restored."),D=!1;let y=Te.autoReset,I=le.enabled,Z=le.autoUpdate,G=le.needsUpdate,W=le.type;qe(),Te.autoReset=y,le.enabled=I,le.autoUpdate=Z,le.needsUpdate=G,le.type=W}function _e(y){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function lt(y){let I=y.target;I.removeEventListener("dispose",lt),Bt(I)}function Bt(y){di(y),oe.remove(y)}function di(y){let I=oe.get(y).programs;I!==void 0&&(I.forEach(function(Z){ne.releaseProgram(Z)}),y.isShaderMaterial&&ne.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,Z,G,W,ve){I===null&&(I=Ot);let we=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=Qf(y,I,Z,G,W);q.setMaterial(G,we);let Me=Z.index,Ie=1;if(G.wireframe===!0){if(Me=z.getWireframeAttribute(Z),Me===void 0)return;Ie=2}let Ve=Z.drawRange,$e=Z.attributes.position,Ae=Ve.start*Ie,je=(Ve.start+Ve.count)*Ie;ve!==null&&(Ae=Math.max(Ae,ve.start*Ie),je=Math.min(je,(ve.start+ve.count)*Ie)),Me!==null?(Ae=Math.max(Ae,0),je=Math.min(je,Me.count)):$e!=null&&(Ae=Math.max(Ae,0),je=Math.min(je,$e.count));let Et=je-Ae;if(Et<0||Et===1/0)return;fe.setup(W,G,me,Z,Me);let ft,ut=$;if(Me!==null&&(ft=v.get(Me),ut=pe,ut.setIndex(ft)),W.isMesh)G.wireframe===!0?(q.setLineWidth(G.wireframeLinewidth*At()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(W.isLine){let Zt=G.linewidth;Zt===void 0&&(Zt=1),q.setLineWidth(Zt*At()),W.isLineSegments?ut.setMode(N.LINES):W.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else W.isPoints?ut.setMode(N.POINTS):W.isSprite&&ut.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(H.get("WEBGL_multi_draw"))ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zt=W._multiDrawStarts,Ee=W._multiDrawCounts,sn=W._multiDrawCount,st=Me?v.get(Me).bytesPerElement:1,ki=oe.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)ki.setValue(N,"_gl_DrawID",Jt),ut.render(Zt[Jt]/st,Ee[Jt])}else if(W.isInstancedMesh)ut.renderInstances(Ae,Et,W.count);else if(Z.isInstancedBufferGeometry){let Zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ee=Math.min(Z.instanceCount,Zt);ut.renderInstances(Ae,Et,Ee)}else ut.render(Ae,Et)};function Ch(y,I,Z,G){B!==null&&y.isNodeMaterial&&B.setObject(G,y),Je===!0&&K.setState(y,Z,!1),y.transparent===!0&&y.side===Hn&&y.forceSinglePass===!1?(y.side=Wt,y.needsUpdate=!0,cr(y,I,G),y.side=Ei,y.needsUpdate=!0,cr(y,I,G),y.side=Hn):cr(y,I,G)}this.compile=function(y,I,Z=null){Z===null&&(Z=y),B!==null&&B.renderStart(y,I,Z),T=Q.get(Z),T.init(I),b.push(T),Z.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),y!==Z&&y.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),ht=this.localClippingEnabled,Je=K.init(this.clippingPlanes,ht),Je===!0&&K.setGlobalState(this.clippingPlanes,I),B!==null&&le.render(T.state.shadowsArray,Z,I);let G=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){let me=ve[we];Ch(me,Z,I,W),G.add(me)}else Ch(ve,Z,I,W),G.add(ve)}),T=b.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(y,I,Z=null){let G=this.compile(y,I,Z);return new Promise(W=>{function ve(){if(G.forEach(function(we){let Me=oe.get(we).currentProgram;(Me===void 0||Me.isReady())&&G.delete(we)}),G.size===0){W(y);return}setTimeout(ve,10)}H.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let bl=null;function $f(y){bl&&bl(y)}function Rh(){zi.stop()}function Ph(){zi.start()}let zi=new Sd;zi.setAnimationLoop($f),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(y){bl=y,ae.setAnimationLoop(y),y===null?zi.stop():zi.start()},ae.addEventListener("sessionstart",Rh),ae.addEventListener("sessionend",Ph),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(y,I);let Z=ae.enabled===!0&&ae.isPresenting===!0,G=F!==null&&(Y===null||Z)&&F.begin(P,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,I,Y),T=Q.get(y,b.length),T.init(I),T.state.textureUnits=de.getTextureUnits(),b.push(T),Xe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ce.setFromArrayCamera(I):We.setFromProjectionMatrix(Xe,Mn,I.reversedDepth),ht=this.localClippingEnabled,Je=K.init(this.clippingPlanes,ht),E=he.get(y,x.length),E.init(),x.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let we=P.xr.getDepthSensingMesh();we!==null&&Tl(we,I,-1/0,P.sortObjects)}Tl(y,I,0,P.sortObjects),E.finish(),B!==null&&B.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Fe,at),pt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,pt&&R.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Je===!0&&K.beginShadows();let W=T.state.shadowsArray;if(le.render(W,y,I),Je===!0&&K.endShadows(),(G&&F.hasRenderPass())===!1){let we=E.opaque,me=E.transmissive;if(T.setupLights(),I.isArrayCamera){let Me=I.cameras;if(me.length>0)for(let Ie=0,Ve=Me.length;Ie<Ve;Ie++){let $e=Me[Ie];Lh(we,me,y,$e)}pt&&R.render(y);for(let Ie=0,Ve=Me.length;Ie<Ve;Ie++){let $e=Me[Ie];Ih(E,y,$e,$e.viewport)}}else me.length>0&&Lh(we,me,y,I),pt&&R.render(y),Ih(E,y,I)}Y!==null&&L===0&&(de.updateMultisampleRenderTarget(Y),de.updateRenderTargetMipmap(Y)),G&&F.end(P),y.isScene===!0&&y.onAfterRender(P,y,I),fe.resetDefaultState(),V=-1,J=null,b.pop(),b.length>0?(T=b[b.length-1],de.setTextureUnits(T.state.textureUnits),Je===!0&&K.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,B!==null&&B.renderEnd()};function Tl(y,I,Z,G){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let we=I.isArrayCamera?Ce:We;if(!y.frustumCulled||y.intersectsFrustum(we)){G&&ct.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Xe);let me=se.update(y),Me=y.material;Me.visible&&E.push(y,me,Me,Z,ct.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let we=I.isArrayCamera?Ce:We;if(!y.frustumCulled||y.intersectsFrustum(we)){let me=se.update(y),Me=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ct.copy(y.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ct.copy(me.boundingSphere.center)),ct.applyMatrix4(y.matrixWorld).applyMatrix4(Xe)),Array.isArray(Me)){let Ie=me.groups;for(let Ve=0,$e=Ie.length;Ve<$e;Ve++){let Ae=Ie[Ve],je=Me[Ae.materialIndex];je&&je.visible&&E.push(y,me,je,Z,ct.z,Ae,I)}}else Me.visible&&E.push(y,me,Me,Z,ct.z,null,I)}}}let ve=y.children;for(let we=0,me=ve.length;we<me;we++)Tl(ve[we],I,Z,G)}function Ih(y,I,Z,G){let{opaque:W,transmissive:ve,transparent:we}=y;T.setupLightsView(Z),Je===!0&&K.setGlobalState(P.clippingPlanes,Z),G&&q.viewport(te.copy(G)),W.length>0&&Qr(W,I,Z),ve.length>0&&Qr(ve,I,Z),we.length>0&&Qr(we,I,Z),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Lh(y,I,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ae=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Ht(1,1,{generateMipmaps:!0,type:Ae?Un:xn,minFilter:Ln,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ve=T.state.transmissionRenderTarget[G.id],we=G.viewport||te;ve.setSize(we.z*P.transmissionResolutionScale,we.w*P.transmissionResolutionScale);let me=P.getRenderTarget(),Me=P.getActiveCubeFace(),Ie=P.getActiveMipmapLevel();P.setRenderTarget(ve),P.getClearColor(j),ge=P.getClearAlpha(),ge<1&&P.setClearColor(16777215,.5),P.clear(),pt&&R.render(Z);let Ve=P.toneMapping;P.toneMapping=Wn;let $e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Je===!0&&K.setGlobalState(P.clippingPlanes,G),Qr(y,Z,G),de.updateMultisampleRenderTarget(ve),de.updateRenderTargetMipmap(ve),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let je=0,Et=I.length;je<Et;je++){let ft=I[je],{object:ut,geometry:Zt,material:Ee,group:sn}=ft;if(Ee.side===Hn&&ut.layers.test(G.layers)){let st=Ee.side;Ee.side=Wt,Ee.needsUpdate=!0,Dh(ut,Z,G,Zt,Ee,sn),Ee.side=st,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(de.updateMultisampleRenderTarget(ve),de.updateRenderTargetMipmap(ve))}P.setRenderTarget(me,Me,Ie),P.setClearColor(j,ge),$e!==void 0&&(G.viewport=$e),P.toneMapping=Ve}function Qr(y,I,Z){let G=I.isScene===!0?I.overrideMaterial:null;for(let W=0,ve=y.length;W<ve;W++){let we=y[W],{object:me,geometry:Me,group:Ie}=we,Ve=we.material;Ve.allowOverride===!0&&G!==null&&(Ve=G),me.layers.test(Z.layers)&&Dh(me,I,Z,Me,Ve,Ie)}}function Dh(y,I,Z,G,W,ve){B!==null&&W.isNodeMaterial&&B.setObject(y,W),y.onBeforeRender(P,I,Z,G,W,ve),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(P,I,Z,G,y,ve),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=Wt,W.needsUpdate=!0,P.renderBufferDirect(Z,I,G,W,y,ve),W.side=Ei,W.needsUpdate=!0,P.renderBufferDirect(Z,I,G,W,y,ve),W.side=Hn):P.renderBufferDirect(Z,I,G,W,y,ve),y.onAfterRender(P,I,Z,G,W,ve)}function Nh(y){let I=0;for(let Z of y)Z.texture!==null&&I++;return I}function cr(y,I,Z){I.isScene!==!0&&(I=Ot);let G=oe.get(y),W=T.state.lights,ve=T.state.shadowsArray,we=W.state.version,me=ne.getParameters(y,W.state,ve,I,Z,T.state.lightProbeGridArray),Me=ne.getProgramCacheKey(me),Ie=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let Ve=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=w.get(y.envMap||G.environment,Ve),G.envMapRotation=G.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",lt),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let $e=Ie.get(Me);if($e!==void 0){if(G.currentProgram===$e&&G.lightsStateVersion===we)return Fh(y,me),$e}else me.uniforms=ne.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,Z,me),y.onBeforeCompile(me,P),$e=ne.acquireProgram(me,Me),Ie.set(Me,$e),G.uniforms=me.uniforms;let Ae=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ae.clippingPlanes=K.uniform),Fh(y,me),G.needsLights=tp(y),G.lightsStateVersion=we,G.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.lightProbe.value=W.state.probe,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Nh(T.state.lightProbeGridArray),G.currentProgram=$e,G.uniformsList=null,$e}function jf(y,I,Z,G,W){let ve=oe.get(y),we=ve.currentProgram.id+","+G+","+W,me=ve.programVariants.get(we);return me===void 0?(me=cr(y,I,Z),ve.programVariants.set(we,me)):(ve.currentProgram=me,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=W),me}function Uh(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function Fh(y,I){let Z=oe.get(y);Z.outputColorSpace=I.outputColorSpace,Z.batching=I.batching,Z.batchingColor=I.batchingColor,Z.instancing=I.instancing,Z.instancingColor=I.instancingColor,Z.instancingMorph=I.instancingMorph,Z.skinning=I.skinning,Z.morphTargets=I.morphTargets,Z.morphNormals=I.morphNormals,Z.morphColors=I.morphColors,Z.morphTargetsCount=I.morphTargetsCount,Z.numClippingPlanes=I.numClippingPlanes,Z.numIntersection=I.numClipIntersection,Z.vertexAlphas=I.vertexAlphas,Z.vertexTangents=I.vertexTangents,Z.toneMapping=I.toneMapping}function Qf(y,I,Z,G,W){I.isScene!==!0&&(I=Ot),de.resetTextureUnits();let ve=I.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,me=Y===null?P.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Qe.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=w.get(G.envMap||we,Me),Ve=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,Et=!!Z.morphAttributes.color,ft=Wn;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ft=P.toneMapping);let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Zt=ut!==void 0?ut.length:0,Ee=oe.get(G),sn=T.state.lights;if(Je===!0&&(ht===!0||y!==J)){let yt=y===J&&G.id===V;K.setState(G,y,yt)}let st=!1,ki=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==sn.state.version||W.isBatchedMesh&&Ee.batching===!1||!W.isBatchedMesh&&Ee.batching===!0||W.isBatchedMesh&&Ee.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ee.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ee.instancing===!1||!W.isInstancedMesh&&Ee.instancing===!0||W.isSkinnedMesh&&Ee.skinning===!1||!W.isSkinnedMesh&&Ee.skinning===!0||W.isInstancedMesh&&Ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ee.instancingMorph===!1&&W.morphTexture!==null||Ee.envMap!==Ie||G.fog===!0&&Ee.fog!==ve||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==Ve||Ee.vertexTangents!==$e||Ee.morphTargets!==Ae||Ee.morphNormals!==je||Ee.morphColors!==Et||Ee.morphTargetsCount!==Zt||Ee.numLightProbeGrids!==Nh(T.state.lightProbeGridArray)?st=!0:(Ee.outputColorSpace!==me||Ee.toneMapping!==ft)&&(ki=!0):(st=!0,Ee.__version=G.version);let Jt=Ee.currentProgram;(st===!0||ki===!0)&&(Jt=ki===!0?jf(G,I,W,me,ft):cr(G,I,W),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Jt,Ee));let ea=!1,fi=!1,Vi=!1,nt=Jt.getUniforms(),Gt=Ee.uniforms;if(q.useProgram(Jt.program)&&(ea=!0,fi=!0,Vi=!0),G.id!==V&&(V=G.id,fi=!0),ea||J!==y){q.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),nt.setValue(N,"projectionMatrix",y.projectionMatrix),nt.setValue(N,"viewMatrix",y.matrixWorldInverse);let zt=nt.map.cameraPosition;zt!==void 0&&zt.setValue(N,Ft.setFromMatrixPosition(y.matrixWorld)),ie.logarithmicDepthBuffer&&nt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&nt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,fi=!0,Vi=!0)}if(Ee.needsLights&&(sn.state.sunShadowMap.length>0&&nt.setValue(N,"sunShadowMap",sn.state.sunShadowMap,de),sn.state.directionalShadowMap.length>0&&nt.setValue(N,"directionalShadowMap",sn.state.directionalShadowMap,de),sn.state.spotShadowMap.length>0&&nt.setValue(N,"spotShadowMap",sn.state.spotShadowMap,de),sn.state.pointShadowMap.length>0&&nt.setValue(N,"pointShadowMap",sn.state.pointShadowMap,de)),W.isSkinnedMesh){nt.setOptional(N,W,"bindMatrix"),nt.setOptional(N,W,"bindMatrixInverse");let yt=W.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),nt.setValue(N,"boneTexture",yt.boneTexture,de))}W.isBatchedMesh&&(nt.setOptional(N,W,"batchingTexture"),nt.setValue(N,"batchingTexture",W._matricesTexture,de),nt.setOptional(N,W,"batchingIdTexture"),nt.setValue(N,"batchingIdTexture",W._indirectTexture,de),nt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&nt.setValue(N,"batchingColorTexture",W._colorsTexture,de));let An=Z.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ee.update(W,Z,Jt),(fi||Ee.receiveShadow!==W.receiveShadow)&&(Ee.receiveShadow=W.receiveShadow,nt.setValue(N,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(Gt.envMapIntensity.value=I.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Fv()),fi){if(nt.setValue(N,"toneMappingExposure",P.toneMappingExposure),Ee.needsLights&&ep(Gt,Vi),ve&&G.fog===!0&&ue.refreshFogUniforms(Gt,ve),ue.refreshMaterialUniforms(Gt,G,xe,Re,T.state.transmissionRenderTarget[y.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let yt=S,zt=0;for(let jn of T.state.lightProbeGridArray)jn.texture!==null&&(yt.textures[zt]=jn.texture,yt.min[zt]=jn.boundingBox.min,yt.max[zt]=jn.boundingBox.max,yt.resolution[zt]=jn.resolution,zt++);for(let jn in yt)yt[jn].length=zt;Gt.probesSH.value=yt.textures,Gt.probesMin.value=yt.min,Gt.probesMax.value=yt.max,Gt.probesResolution.value=yt.resolution}qs.upload(N,Uh(Ee),Gt,de)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qs.upload(N,Uh(Ee),Gt,de),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&nt.setValue(N,"center",W.center),nt.setValue(N,"modelViewMatrix",W.modelViewMatrix),nt.setValue(N,"normalMatrix",W.normalMatrix),nt.setValue(N,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let yt=G.uniformsGroups;for(let zt=0,jn=yt.length;zt<jn;zt++){let Bh=yt[zt];De.update(Bh,Jt),De.bind(Bh,Jt)}}return Jt}function ep(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function tp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,I,Z){let G=oe.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),oe.get(y.texture).__webglTexture=I,oe.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let Z=oe.get(y);Z.__webglFramebuffer=I,Z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,Z=0){Y=y,k=I,L=Z;let G=null,W=!1,ve=!1;if(y){let me=oe.get(y);if(me.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(N.FRAMEBUFFER,me.__webglFramebuffer),te.copy(y.viewport),be.copy(y.scissor),Le=y.scissorTest,q.viewport(te),q.scissor(be),q.setScissorTest(Le),V=-1;return}else if(me.__webglFramebuffer===void 0)de.setupRenderTarget(y);else if(me.__hasExternalTextures)de.rebindTextures(y,oe.get(y.texture).__webglTexture,oe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ve=y.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&oe.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(y)}}let Me=y.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);let Ie=oe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[I])?G=Ie[I][Z]:G=Ie[I],W=!0):y.samples>0&&de.useMultisampledRTT(y)===!1?G=oe.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Z]:G=Ie,te.copy(y.viewport),be.copy(y.scissor),Le=y.scissorTest}else te.copy(Pe).multiplyScalar(xe).floor(),be.copy(Ke).multiplyScalar(xe).floor(),Le=Ze;if(Z!==0&&(G=U),q.bindFramebuffer(N.FRAMEBUFFER,G)&&q.drawBuffers(y,G),q.viewport(te),q.scissor(be),q.setScissorTest(Le),W){let me=oe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,Z)}else if(ve){let me=I;for(let Me=0;Me<y.textures.length;Me++){let Ie=oe.get(y.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Ie.__webglTexture,Z,me)}}else if(y!==null&&Z!==0){let me=oe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,Z)}V=-1};function Oh(y){let I=oe.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=ie.textureFormatReadable(y.format),I.__typeReadable=ie.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,Z,G,W,ve,we,me=0){if(!(y&&y.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=oe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){q.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ie=y.textures[me],Ve=Ie.format,$e=Ie.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);let Ae=Oh(Ie);if(Ae.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-G&&Z>=0&&Z<=y.height-W&&N.readPixels(I,Z,G,W,ce.convert(Ve),ce.convert($e),ve)}finally{let Ie=Y!==null?oe.get(Y).__webglFramebuffer:null;q.bindFramebuffer(N.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,I,Z,G,W,ve,we,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=oe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if(I>=0&&I<=y.width-G&&Z>=0&&Z<=y.height-W){q.bindFramebuffer(N.FRAMEBUFFER,Me);let Ie=y.textures[me],Ve=Ie.format,$e=Ie.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);let Ae=Oh(Ie);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),N.readPixels(I,Z,G,W,ce.convert(Ve),ce.convert($e),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Et=Y!==null?oe.get(Y).__webglFramebuffer:null;q.bindFramebuffer(N.FRAMEBUFFER,Et);let ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yu(N,ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(je),N.deleteSync(ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(y.image.width*G),ve=Math.floor(y.image.height*G),we=I!==null?I.x:0,me=I!==null?I.y:0;de.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,we,me,W,ve),q.unbindTexture()},this.copyTextureToTexture=function(y,I,Z=null,G=null,W=0,ve=0){let we,me,Me,Ie,Ve,$e,Ae,je,Et,ft=y.isCompressedTexture?y.mipmaps[ve]:y.image;if(Z!==null)we=Z.max.x-Z.min.x,me=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,Ve=Z.min.y,$e=Z.isBox3?Z.min.z:0;else{let nt=Math.pow(2,-W);we=Math.floor(ft.width*nt),me=Math.floor(ft.height*nt),y.isDataArrayTexture?Me=ft.depth:y.isData3DTexture?Me=Math.floor(ft.depth*nt):Me=1,Ie=0,Ve=0,$e=0}G!==null?(Ae=G.x,je=G.y,Et=G.z):(Ae=0,je=0,Et=0);let ut=ce.convert(I.format),Zt=ce.convert(I.type),Ee;I.isData3DTexture?(de.setTexture3D(I,0),Ee=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(de.setTexture2DArray(I,0),Ee=N.TEXTURE_2D_ARRAY):(de.setTexture2D(I,0),Ee=N.TEXTURE_2D),q.activeTexture(N.TEXTURE0),q.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let sn=q.getParameter(N.UNPACK_ROW_LENGTH),st=q.getParameter(N.UNPACK_IMAGE_HEIGHT),ki=q.getParameter(N.UNPACK_SKIP_PIXELS),Jt=q.getParameter(N.UNPACK_SKIP_ROWS),ea=q.getParameter(N.UNPACK_SKIP_IMAGES);q.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),q.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),q.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),q.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),q.pixelStorei(N.UNPACK_SKIP_IMAGES,$e);let fi=y.isDataArrayTexture||y.isData3DTexture,Vi=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let nt=oe.get(y),Gt=oe.get(I),An=oe.get(nt.__renderTarget),yt=oe.get(Gt.__renderTarget);q.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let zt=0;zt<Me;zt++)fi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oe.get(y).__webglTexture,W,$e+zt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oe.get(I).__webglTexture,ve,Et+zt)),N.blitFramebuffer(Ie,Ve,Ie+we,Ve+me,Ae,je,Ae+we,je+me,N.DEPTH_BUFFER_BIT,N.NEAREST);q.bindFramebuffer(N.READ_FRAMEBUFFER,null),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||oe.has(y)){let nt=oe.get(y),Gt=oe.get(I);q.bindFramebuffer(N.READ_FRAMEBUFFER,C),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let An=0;An<Me;An++)fi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nt.__webglTexture,W,$e+An):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nt.__webglTexture,W),Vi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,ve,Et+An):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,ve),W!==0?N.blitFramebuffer(Ie,Ve,Ie+we,Ve+me,Ae,je,Ae+we,je+me,N.COLOR_BUFFER_BIT,N.NEAREST):Vi?N.copyTexSubImage3D(Ee,ve,Ae,je,Et+An,Ie,Ve,we,me):N.copyTexSubImage2D(Ee,ve,Ae,je,Ie,Ve,we,me);q.bindFramebuffer(N.READ_FRAMEBUFFER,null),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Vi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Ee,ve,Ae,je,Et,we,me,Me,ut,Zt,ft.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,ve,Ae,je,Et,we,me,Me,ut,ft.data):N.texSubImage3D(Ee,ve,Ae,je,Et,we,me,Me,ut,Zt,ft):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,Ae,je,we,me,ut,Zt,ft.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,Ae,je,ft.width,ft.height,ut,ft.data):N.texSubImage2D(N.TEXTURE_2D,ve,Ae,je,we,me,ut,Zt,ft);q.pixelStorei(N.UNPACK_ROW_LENGTH,sn),q.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),q.pixelStorei(N.UNPACK_SKIP_PIXELS,ki),q.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),q.pixelStorei(N.UNPACK_SKIP_IMAGES,ea),ve===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),q.unbindTexture()},this.initRenderTarget=function(y){oe.get(y).__webglFramebuffer===void 0&&de.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?de.setTextureCube(y,0):y.isData3DTexture?de.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?de.setTexture2DArray(y,0):de.setTexture2D(y,0),q.unbindTexture()},this.resetState=function(){k=0,L=0,Y=null,q.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Yc=Math.PI,Dd=Yc*2,ns=Math.sin,Wr=Math.cos,Yn=n=>n*n,Yo=(n,e,t)=>n+(e-n)*t,Zo=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},hn=[52,71,67,64,60,57,59,63,66,69,72,76,75];function Jo(n,e,t,i,s,r=!1){let a=Math.max(22,s*(e===0?.146:.102)),o=Zo(.06,1,Math.hypot(n.clientX-t,n.clientY-i)/a),c=n.pointerType==="pen"&&n.pressure>0?.51+.61*Math.sqrt(n.pressure):1;return Math.round(100*(1-.41*o)*c*(r?.82:1))/100}var Ov=hn.slice(1,10).map((n,e)=>{let t=Yc*.5-Dd*e/9,i=(71-n)/14,s=.747-.035*i;return{x:s*Wr(t),y:s*ns(t),rx:.158+.048*i,ry:.174+.062*i,a:t}}),xt=[{x:0,y:0,a:0,rx:.296,ry:.296},...Ov,...[2.83,Yc*.5,.31].map(n=>({x:.423*Wr(n),y:.423*ns(n),rx:.119,ry:.135,a:n}))],Hr=n=>.501*Math.pow(Math.max(1e-4,1-n*n),.79);for(let n of xt){let e=Math.hypot(n.x,n.y);n.z=Hr(e),n.slope=(Hr(e+.001)-Hr(e-.001))*500,n.u=Wr(n.a),n.v=ns(n.a)}function Nd(n,e){let t=2,i=0;return xt.forEach(({x:s,y:r,rx:a,ry:o,u:c,v:l},h)=>{let u=Yn(((n-s)*c+(e-r)*l)/a)+Yn(((e-r)*c-(n-s)*l)/o);u<t&&(i=h,t=u)}),i}function Ud(n){let e=n?336:512,t=n?155:224,i=[],s=[],r=[];function a(c,l,h){let u=i.length/3,d=Hr(c);for(let f=0;f<e;f++){let g=f/e*Dd,_=Wr(g)*c,m=ns(g)*c,p=l,M=-1,A=2.2;if(h===0){p=d;for(let S=0;S<xt.length;S++){let E=xt[S],T=_-E.x,x=m-E.y;if(Math.abs(T)>.355||Math.abs(x)>.355)continue;let b=T*E.u+x*E.v,F=x*E.u-T*E.v,P=Yn(b/E.rx)+Yn(F/E.ry);if(P>=A*A)continue;A=Math.sqrt(P),M=S;let D=S===0?1:S<10?E.rx/.193:.62,B=E.z+b*E.slope-(S?.043*D:.035)+.009*D*A*A;p=Yo(d,B,1-Zo(.75,1.12,A)),p+=D*(.0038*Math.exp(-Yn((A-1.026)*18))-.0025*Math.exp(-Yn((A-.93)*18))),S?p+=D*(-.058*Math.pow(Math.max(0,1-Yn(A/.498)),1.54)+.004*Math.exp(-Yn((A-.48)*28))):p+=.083*Math.pow(Math.max(0,1-Yn(A/.49)),1.07)-.009*Math.exp(-Yn((A-.54)*24))}p+=67e-5*ns(_*40+m*15)*ns(m*35-5*_)+43e-5*Wr(_*74-m*31)*ns(_*15+m*51)}if(i.push(_,m,p),s.push(A,M,h),u){let S=u-e+f,E=u-e+(f+1)%e,T=u+f,x=u+(f+1)%e;r.push(S,T,E,E,T,x)}}}for(let c=0;c<=t;c++)a(Math.max(3e-4,c/t*.98),0,0);for(let[c,l,h]of[[.984,.034,1],[.99,.031,1],[1,.03,1],[1.013,.028,1],[1.018,.024,1],[1.02,.019,1],[1.018,.012,1],[1.013,.009,1],[1.006,.008,2],[1.006,-.008,2],[1.013,-.009,1],[1.018,-.012,1],[1.02,-.018,1],[1.019,-.023,1],[1.015,-.026,1],[1,-.027,1],[.983,-.03,1],[.975,-.043,3]])a(c,l,h);for(let c=0;c<=48;c++){let l=.969-.76*c/48;a(l,-Hr(l)*.88+.028,3)}for(let[c,l]of[[.198,-.41],[.19,-.415],[.18,-.411],[.172,-.397],[.172,-.333],[.17,-.321],[.16,-.317],[.153,-.33],[.15,-.38],[.13,-.34],[.001,-.33]])a(c,l,4);let o=new jt;return o.setAttribute("position",new St(i,3)),o.setAttribute("field",new St(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function Ko(){let n=1277,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,t=512,i=new Uint8Array(t*t*4),s=new Float32Array(t*t);for(let a=0;a<8;a++){let o=4<<a,c=Float32Array.from({length:o*o},e),l=o-1;for(let h=0;h<t*t;h++){let u=h%t*o/t,d=(h>>9)*o/t,f=u|0,g=d|0,_=f+1&l,m=g+1&l,p=Zo(0,1,u-f),M=Zo(0,1,d-g),A=Yo(Yo(c[g*o+f],c[g*o+_],p),Yo(c[m*o+f],c[m*o+_],p),M)-.5;s[h]+=A*[.33,.24,.21,.159,.112,.08,.048,.03][a]}}for(let a=0;a<t*t;a++){let o=a&511,c=l=>Math.min(255,Math.max(0,Math.round(128+l*255)));i[4*a]=c(s[a]),i[4*a+1]=c((s[a+(o===511?-511:1)]-s[a+(o===0?511:-1)])*4.5),i[4*a+2]=c((s[a+512&262143]-s[a-512&262143])*4.5),i[4*a+3]=255*e()}let r=new bi(i,t,t);return r.wrapS=r.wrapT=Rs,r.magFilter=Pt,r.minFilter=Ln,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Fd(n){return new bt({uniforms:{finish:{value:0},opening:{value:-.31},alloy:{value:n},hits:{value:Array.from({length:4},()=>new dt(0,0,9,1))},focus:{value:new X(0,0,0)},phase:{value:0},time:{value:0}},vertexShader:`
    attribute vec3 field;
    varying vec3 vN,vV,vP,vF;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vV=-mv.xyz;vP=position;vN=normalMatrix*normal;vF=field;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform sampler2D alloy;
    uniform vec4 hits[4];
    uniform vec3 focus;
    uniform float phase, time, opening, finish;
    varying vec3 vN,vV,vP,vF;
    float bell(float x){return exp(-x*x);}
    float spec(vec3 R,vec3 L,float width){return exp((dot(R,normalize(L))-1.)*width);}
    float ridge(float x,float w){
      float aa=max(.00001,fwidth(x));
      return (1.-smoothstep(max(0.,w-aa*.52),w+aa*.65,abs(x)))*min(1.,w*1.95/aa);
    }
    void main(){
      vec2 p=vP.xy;
      float r=length(p),a=atan(p.y,p.x),d=vF.x;
      vec4 grain=texture2D(alloy,p*.97);
      vec4 patina=texture2D(alloy,p*.43+.23);
      vec4 tiny=texture2D(alloy,p*3.1);
      float noise=(grain.x-.5)*.8+(patina.x-.5)*1.3+(tiny.x-.5)*.56;
      float seam=r-opening+noise*.155+(.5-grain.w)*.128;
      if(seam<0.)discard;
      float micro=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
      float facet=smoothstep(.03,.38,d)*(1.-smoothstep(.85,1.04,d));
      float boss=1.-smoothstep(.4,.51,d);
      float edge=step(.49,vF.z)*(1.-step(1.48,vF.z));
      float brass=clamp(boss*.64+edge+bell((d-.96)*18.)*.23+smoothstep(.967,.98,r)*.54,0.,1.);
      float hand=1.-.6*brass;
      vec3 V=normalize(vV);
      vec2 bump=(grain.yz-.5)*.067+(tiny.yz-.5)*.036+(patina.yz-.5)*.067;
      vec3 N=normalize(vN+hand*vec3(bump,noise*.031));
      vec3 R=reflect(-V,N);
      float facing=max(0.,dot(N,V)),fres=pow(1.-facing,3.);
      vec3 honey=vec3(1.,.62,.286),sky=vec3(.52,.93,.91),sun=vec3(1.,.786,.5);
      vec3 steel=mix(vec3(.142,.217,.227),vec3(.255,.38,.37),smoothstep(-.25,.25,noise));
      steel=mix(steel,vec3(.74,.50,.241),brass*.97);
      // Separate alloys for the playable instruments. Retain the
      // real reflections, rolled edge and patina on all finishes.
      float blue=1.-step(.5,abs(finish-1.));
      float clay=1.-step(.5,abs(finish-2.));
      float salt=1.-step(.5,abs(finish-3.));
      float iris=1.-step(.5,abs(finish-4.));
      float jade=1.-step(.5,abs(finish-5.));
      float amber=1.-step(.5,abs(finish-6.));
      float surf=1.-step(.5,abs(finish-7.));
      float rose=1.-step(.5,abs(finish-8.));
      float ink=1.-step(.5,abs(finish-9.));
      steel=mix(steel,mix(vec3(.083,.203,.39),vec3(.45,.65,.79),brass),blue);
      steel=mix(steel,mix(vec3(.675,.211,.094),vec3(.93,.543,.26),brass),clay);
      steel=mix(steel,mix(vec3(.71,.64,.53),vec3(.94,.82,.59),brass),salt);
      honey=mix(honey,vec3(.64,.85,1.),blue);
      sun=mix(sun,vec3(.71,.9,1.),blue);
      sky=mix(sky,vec3(.97,.64,.42),clay);
      steel=mix(steel,mix(vec3(.33,.19,.55),vec3(.75,.53,.85),brass),iris);
      steel=mix(steel,mix(vec3(.068,.34,.19),vec3(.83,.69,.32),brass),jade);
      steel=mix(steel,mix(vec3(.78,.45,.079),vec3(1.,.79,.29),brass),amber);
      steel=mix(steel,mix(vec3(.043,.49,.59),vec3(.43,.88,.94),brass),surf);
      steel=mix(steel,mix(vec3(.61,.154,.246),vec3(.97,.54,.42),brass),rose);
      steel=mix(steel,mix(vec3(.065,.067,.129),vec3(.6,.615,.79),brass),ink);
      sky=mix(sky,vec3(.77,.57,1.),iris);
      sky=mix(sky,vec3(.41,.94,.56),jade);
      sky=mix(sky,vec3(1.,.76,.29),amber);
      sky=mix(sky,vec3(.52,.96,1.),surf);
      sky=mix(sky,vec3(1.,.39,.58),rose);
      sky=mix(sky,vec3(.64,.74,1.),ink);
      honey=mix(honey,sky,.71*(iris+surf+ink+rose));
      sun=mix(sun,vec3(.75,.81,1.),iris+ink+surf);
      float hor=R.y, L=R.x;
      // Reflections of the warm horizon, sea, and cool soft sky above the metal.
      vec3 env=mix(vec3(.045,.065,.075),vec3(.137,.192,.204),smoothstep(-.8,.85,hor));
      env+=vec3(.54,.28,.138)*bell((hor-.04)*3.95)*(.48-.33*L);
      env+=vec3(.72,.33,.09)*bell((hor+.022)*18.)*(.46-.31*L);
      env+=vec3(.35,.68,.69)*spec(R,vec3(.15,1.,-.12),4.6);
      env+=sun*.75*spec(R,vec3(-.84,.5,-.35),5.);
      vec3 color=steel*env*(.77+noise*.49);
      color*=1.-.16*facet;
      float rough=clamp(.65-noise*.52-brass*.28,.2,1.);
      // Long strip lights, separated from the soft arcing highlights.
      float key=spec(R,vec3(-.83,.45,-.29),23.);
      float core=spec(R,vec3(-.83,.45,-.29),90./rough);
      float soft=spec(R,vec3(-.5,.75,.35),9.);
      color+=honey*(.54*key+1.98*core+.06*soft);
      color+=sun*(.31*spec(R,vec3(-.92,.17,.42),38.)+1.49*spec(R,vec3(-.92,.17,.42),167.));
      color+=sky*(.29*spec(R,vec3(.68,.77,-.32),16.)+.525*spec(R,vec3(.68,.77,-.32),95.));
      color+=sun*(.28*spec(R,vec3(.97,.24,.14),19.)+.64*spec(R,vec3(.97,.24,.14),124.));
      color+=vec3(.42,.55,.57)*spec(R,vec3(-.064,.95,-.61),30.)*.17;
      color+=vec3(.27,.123,.064)*bell((hor+.25)*5.)*spec(R,vec3(-.3,-.25,1.),3.);
      color+=vec3(.115,.071,.028)*spec(R,vec3(.1,-.91,-.6),7.);
      color+=vec3(.072,.138,.132)*spec(R,vec3(.35,-.84,-.27),6.);
      color+=vec3(.36,.23,.102)*spec(R,vec3(.67,-.71,-.25),74.);
      float window=bell((R.x-.36*R.y+.12)*38.);
      color+=sky*.145*window*smoothstep(.35,.96,R.y);
      color+=sun*(.14+.59*brass)*bell((R.y+.023+.32*R.x)*44.)*smoothstep(.64,.99,-R.x);
      color+=steel*(.079+.05*N.y)+sun*.08*pow(max(0.,dot(N,normalize(vec3(-.65,.91,.2)))),4.);
      color+=fres*mix(vec3(.18,.22,.25),sun*.84,clamp(-N.x+.3,0.,1.))*(.36+smoothstep(-.5,.4,N.y));
      color*=1.-boss*.12;
      color*=1.-.34*bell((d-.51)*21.);
      color*=mix(.68,1.,smoothstep(-.09,.08,vP.z));
      if(vF.z>1.5 && vF.z<2.5)color*=.18;
      if(vF.z>3.5)color*=smoothstep(.13,.21,r);
      color+=honey*edge*(.08+.39*bell((vP.z-.026)*460.));
      // Hammer marks and concentric, fine lathe grooves.
      color*=1.+(.062+rough*.25)*(grain.w-.5)+.039*micro;
      color+=vec3(.013,.009,.006)*sin(1320.*r+noise*5.)*(1.-smoothstep(.002,.006,fwidth(r)));
      // Hand-engraved brass inlay. All dimensions live on the shell.
      float grooved=ridge(r-.958,.0029)+ridge(r-.967,.0012)+ridge(r-.926,.0014);
      float ray=pow(max(0.,cos(144.*a)),6.)*smoothstep(.934,.938,r)*(1.-smoothstep(.944,.949,r));
      float line=ridge(d-.926,.0065)*.59+ridge(d-.574,.0063)*.52+ridge(d-.54,.003)*.31;
      float ga=(a-1.5707963)*9./6.283185307;
      float gap=(fract(ga)-.5)*.69813;
      vec2 petal=vec2(abs(r*sin(gap)),r*cos(gap));
      float v=clamp((petal.y-.49)/.411,0.,1.);
      float amp=sin(3.14159265*v);
      float fil=ridge(petal.x-.029*amp*(.76+cos(6.283185*v)*.4),.0017)*smoothstep(.01,.13,amp);
      fil+=ridge(petal.x-.115*pow(abs(v-.52)*2.,2.15)-.031,.0014)*smoothstep(.06,.38,amp);
      fil+=ridge(petal.x+abs(petal.y-.827)*.48,.013);
      fil+=ridge(length(petal-vec2(0.,.688)),.008)+ridge(length(petal-vec2(0.,.586)),.0045);
      float dial=ridge(r-.182,.0016)+ridge(r-.213,.0023)+ridge(r-.266,.0018)+ridge(r-.27,.001);
      dial+=smoothstep(.94,1.,cos(112.*a))*(1.-smoothstep(.01,.014,abs(r-.196)));
      dial+=ridge(r-.238-.016*sin(16.*a),.0011)+ridge(r-.238+.016*sin(16.*a),.0011);
      float flake=pow(max(0.,tiny.w),8.)*smoothstep(.04,.31,noise);
      vec3 gilt=mix(vec3(.82,.48,.187),vec3(1.,.875,.56),clamp(.42-R.x*.27+R.y*.35+noise,0.,1.));
      color=mix(color,color.bgr*vec3(.53,.87,1.3)+steel*(.06+.18*patina.x),blue*.76);
      color=mix(color,color*vec3(1.22,.74,.56)+steel*(.06+.11*patina.x),clay*.91);
      color=mix(color,color*vec3(.85,.96,1.04)+steel*(.138+.07*noise),salt);
      gilt=mix(gilt,vec3(.55,.79,.96),blue);
      gilt=mix(gilt,vec3(.92,.9,.71),salt);
      color=mix(color,color*vec3(.94,.77,1.42)+steel*(.11+.10*patina.x),iris);
      color=mix(color,color*vec3(.56,1.19,.79)+steel*(.105+.14*patina.x),jade);
      color=mix(color,color*vec3(1.34,.99,.6)+steel*(.14+.09*noise),amber);
      color=mix(color,color*vec3(.49,1.12,1.41)+steel*(.12+.09*noise),surf);
      color=mix(color,color*vec3(1.33,.68,.94)+steel*(.128+.13*noise),rose);
      color=mix(color,color*vec3(.6,.63,.94)+steel*(.045+.085*noise),ink);
      gilt=mix(gilt,vec3(.91,.73,1.),iris);
      gilt=mix(gilt,vec3(.58,.93,1.),surf);
      gilt=mix(gilt,vec3(1.,.72,.76),rose);
      gilt=mix(gilt,vec3(.76,.81,1.),ink);
      float catchLight=.73+.21*sin(5.*a+noise+.32*sin(time*.27))+.55*brass;
      float inlay=.7*grooved+.42*ray+.79*line+.63*fil*smoothstep(.91,1.08,d)+.84*dial;
      if(vP.z>.03) color+=gilt*(min(1.,inlay)*catchLight+.32*flake);
      // Local travelling waves originate at the point actually touched.
      float strikeWave=0.;
      for(int j=0;j<4;j++){
        vec4 hit=hits[j];
        if(hit.z<2.1){
          float dist=distance(hit.xy,p);
          float wave=bell((dist-hit.z*.92)*32.)*.48+bell((dist-hit.z*.75)*55.)*.23;
          strikeWave+=(.8*bell(dist*6.)+wave)*exp(-2.95*hit.z)*hit.w;
        }
      }
      float hover=focus.z*bell(distance(focus.xy,p)*7.5);
      if(vP.z>.02)color+=sun*(strikeWave+hover*.27+phase*line*.45);
      color=1.11*color/(.96+color*.44);
      color+=vec3(.82,.5,.18)*bell(seam*23.);
      gl_FragColor=vec4(color,1.);
    }`})}var Od=`
      float cap=1.-smoothstep(.19,.274,r);
      float cup=bell((r-.21)*38.);
      float west=bell((p.x+.101)*11.8)*bell((p.y+.028)*7.4);
      float window=west*(.77+.23*sin(t*.4+1.));
      float moonbow=bell((r-.151-.027*sin(a+.7))*38.)*bell((p.x+.116)*8.)*bell(p.y*8.);
      float shoulder=cap*(.35+.65*lamp(R,vec3(-.2,.82,-.38),3.));
      float ringTone=fore*(1.-smoothstep(9.15,9.85,vF.y));
      float warm=sat(.47+caress*.6+spot*.21-N.x*.31);
      vec3 pearl=vec3(.895,.991,.926);
      vec3 fern=vec3(.027,.588,.459);
      vec3 sand=vec3(1.,.823,.553);
      vec3 glimmer=mix(mint,sand,warm);
      vec3 tap=cream*(.53*pulse+contact*(.24*hover+1.25*touch*touch))+
          straw*(.14*spot+.19*bell((distanceToFinger-.085)*13.))*touch;
      vec3 crystalLight=outRGB+fore*(mint*shoulder*.105+window*mix(sand,pearl,.36)*(.226*cap+.121*cup)+moonbow*glimmer*.141)*aura;
      vec3 filament=ringTone*(.061*soft+.234*ring)*glimmer*(.39+caress+spot);
      vec3 inner=(body*.121+fern*(.078*fore+.127*fres)+filament+tap*.78)*aura;
      // Light leaves the material first at grazing angles. The lens of
      // emerald survives a little longer between the rings and at its core.
      float granules=sat(.31+1.45*rip+.24*sin(5.*p.x-3.*p.y+t*.216));
      float scatter=sat(.62*(1.-grazing)+.66*(1.-feather)+.27*(1.-bottom)+
                         .36*soft+.36*granules+.21*spot*touch+.13*fres);
      float halfWay=4.*fusion*(1.-fusion);
      float mist=sat(fusion+(.68*scatter-.29)*halfWay);
      outRGB=mix(crystalLight,inner,mist);
      outRGB+=halfWay*fore*aura*(.033*seafoam*soft+.009*fern*basin+.062*glimmer*spot*touch);
      extinction*=1.-.514*mist;
`;var Jc=n=>.47*n;function Bd(n){return .48-.063*Jc(n)}function Zc(n,e=!1,t=0){let i=e?84:n?304:472,s=e?37:n?132:198,r=[],a=[],o=[],c=[],l=f=>Math.exp(-f*f);function h(f,g,_){let m=r.length/3;for(let p=0;p<i;p++){let M=p/i*Math.PI*2,A=f*Math.cos(M),S=f*Math.sin(M),E=g,T=g*(_===0?.92:_===1?1:.875),x=2.1,b=-1;if(_===0){for(let U=0;U<xt.length;U++){let C=xt[U],O=A-C.x,k=S-C.y;if(Math.abs(O)>.35||Math.abs(k)>.35)continue;let L=Math.hypot((O*C.u+k*C.v)/C.rx,(O*C.v-k*C.u)/C.ry);L<x&&(x=L,b=U),!(L>=1.48)&&(U?(E-=.064*l(L*1.65)*(U>9?.65:1)+.0035*l((L-.847)*8.5)-.0018*l((L-.99)*9),U<10&&(T-=.027*l(L*1.61)+.001*l((L-.91)*7.5))):(E+=.044*Math.exp(-Math.pow(L/.606,2.38))-.0057*l((L-.819)*6.6),T+=.016*Math.exp(-Math.pow(L/.667,2.34))-.002*l((L-.86)*6.1)))}E+=Math.min(1,f*f*12)*(.0016*Math.cos(A*11+S*4)*Math.sin(S*18-A*7)+6e-4*Math.sin(33*A+15*S))}if(r.push(A,S,e?E+(T-E)*t:E),e||a.push(A,S,T),o.push(x,b,_),!m)continue;let F=m-i+p,P=m-i+(p+1)%i,D=m+p,B=m+(p+1)%i;c.push(F,D,P,P,D,B)}}for(let f=0;f<=s;f++){let g=Math.max(1e-4,.987*f/s);h(g,.436*Math.pow(1-g*g,.782),0)}for(let[f,g]of[[.991,.019],[.997,.013],[1.002,.007],[1.005,0],[1.002,-.006],[.989,-.014],[.979,-.021]])h(f,g,1);let u=e?9:36;for(let f=0;f<=u;f++){let g=.968*(1-.999*f/u);h(g,-.302*Math.pow(1-g*g,.839),2)}let d=new jt;if(d.setAttribute("field",new St(o,3)),d.setIndex(c),!e){d.setAttribute("position",new St(a,3)),d.computeVertexNormals(),d.setAttribute("lowN",d.getAttribute("normal")),d.deleteAttribute("normal");let f=Float32Array.from({length:a.length/3},(g,_)=>a[_*3+2]);d.setAttribute("lowZ",new rn(f,1))}return d.setAttribute("position",new St(r,3)),e||d.computeVertexNormals(),d}var $o=`
  uniform sampler2D silk;
  uniform float t,drift,progress,volume,spark,touch,hover,still,ratio,fusion,relief,pointGain,packing;
  uniform vec3 light;
  const vec3 honey=vec3(1.,.559,.195),amber=vec3(1.,.678,.311),cream=vec3(1.,.882,.617);
  const vec3 mineral=vec3(.061,.48,.399),seafoam=vec3(.42,.915,.773);
  float sat(float n){return clamp(n,0.,1.);}
  float bell(float v){return exp(-v*v);}
  float lamp(vec3 r,vec3 sun,float w){return exp(w*(dot(r,normalize(sun))-1.));}
  mat2 rotateZ(float v){float c=cos(v),s=sin(v);return mat2(c,s,-s,c);}
`,zd=`
  attribute float lowZ;
  attribute vec3 lowN;
  vec3 shell(){return vec3(position.xy,mix(position.z,lowZ,relief));}
  vec3 shellNormal(){return normalMatrix*normalize(mix(normal,lowN,relief));}
`;function Bv(n){return new bt({uniforms:n,side:Wt,vertexShader:$o+zd+`
      varying vec3 N;
      varying float depth;
      uniform float distanceZ;
      void main(){
        vec4 mv=modelViewMatrix*vec4(shell(),1.);
        depth=(-mv.z-distanceZ)/2.25+.5;N=shellNormal();
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 N;
      varying float depth;
      void main(){gl_FragColor=vec4(normalize(N).xy*.5+.5,depth,1.);}`})}function zv(n){return new bt({uniforms:n,vertexShader:$o+zd+`
    varying vec3 vN,vV,vP,vF;
    attribute vec3 field;
    void main(){
      vec4 mv=modelViewMatrix*vec4(shell(),1.);
      vV=-mv.xyz;vP=shell();vN=shellNormal();vF=field;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:$o+`
    varying vec3 vN,vV,vP,vF;
    uniform sampler2D farSide,waterMap,shore;
    uniform vec2 screenSize,zoom,eye;
    uniform float distanceZ,evening,stage;
    const vec3 beryl=vec3(.008,.566,.393);
    const vec3 mint=vec3(.54,.984,.797);
    const vec3 porcelain=vec3(.989,1.,.959);
    const vec3 straw=vec3(1.,.795,.49);
    // Area reflections. The long source spreads across the shoulder,
    // a much fainter line picks out the lip of an individual tone.
    vec3 studioLight(vec3 dir,float rough) {
      float a=dir.y+dir.x*.257;
      float pitch=dir.y-.37*dir.x+.32*dir.z;
      float slot=bell((pitch+.066)*43.*rough);
      float cutting=bell((a-.08)*128.*rough)*smoothstep(.2,.82,dir.z);
      float left=1.-smoothstep(-.86,-.18,dir.x);
      float right=smoothstep(.15,.83,dir.x);
      float hi=lamp(dir,vec3(-.72,.47,.16),16.);
      float ribbon=bell((a-.417)*6.*rough)*left;
      float thread=bell((a-.35)*39.*rough)*left;
      float roof=bell((dir.y-.58+.41*dir.z)*8.*rough);
      float window=lamp(dir,vec3(.88,.16,-.51),14.);
      float stripe=bell((dir.y-.42*dir.x-.09)*28.*rough)*right;
      vec3 l=porcelain*(.13*roof+.31*hi+.23*ribbon+.86*thread+.64*cutting);
      l+=straw*(1.15*lamp(dir,vec3(-.86,.52,-.126),49.)+.42*thread);
      l+=mint*(.38*window+.91*stripe+.15*lamp(dir,vec3(.82,.72,.24),18.));
      l+=mix(mint,straw,left)*slot*(.24+.54*left);
      l+=porcelain*(3.74*lamp(dir,vec3(.23,-.81,.67),120.)+1.79*lamp(dir,vec3(-.76,.49,.42),145.));
      l+=straw*lamp(dir,vec3(-.74,-.08,-.68),83.)*1.87;
      return l;
    }
    vec3 transmission(vec2 uv) {
      float ar=zoom.x,wide=smoothstep(.6,1.45,ar);
      vec2 world=(uv-vec2(.5,.535-.056*wide))*vec2(.87+.115*wide,clamp(1.36/ar,1.02,2.38))/zoom.y;
      vec2 st=vec2(.5,.335)+world+eye*vec2(.011,-.008);
      vec3 v=texture2D(waterMap,clamp(st,0.,1.)).rgb;
      float k=evening*smoothstep(5.35,5.97,stage);
      if(k>.001){
        vec2 anchor=vec2(mix(.092,.469,wide),mix(.616,.298,wide));
        vec2 addr=vec2(.185,.356)+(uv-anchor)*vec2(mix(.816,1.421,wide),mix(1.34,1.04,wide));
        v=mix(v,texture2D(shore,addr).rgb,k);
      }
      return v;
    }
    void main(){
      vec2 p=vP.xy;
      float r=length(p),a=atan(p.y,p.x),h=vP.z,d=vF.x;
      float fore=smoothstep(-.01,.058,h);
      vec4 grain=texture2D(silk,p*.873+h*vec2(.31,-.42));
      vec4 salt=texture2D(silk,p*.35+h*.55+vec2(.16,.33));
      vec4 dust=texture2D(silk,p*2.15+h*.7);
      float rip=(grain.r-.5)*.81+(salt.r-.5)*1.13;
      vec3 V=normalize(vV);
      vec2 bump=.012*(grain.gb-.5)+.005*(dust.gb-.5);
      vec3 N=normalize(vN+vec3(bump,rip*.012));
      float facing=sat(dot(V,N)),fres=pow(1.-facing,3.);
      vec3 R=reflect(-V,N);
      // The reverse side supplies the distance the ray travels in the
      // material. Attenuation depends on path length, even when rotated.
      vec2 coord=gl_FragCoord.xy/screenSize;
      vec4 rev=texture2D(farSide,coord);
      float path=max(.0,distanceZ+(rev.b-.5)*2.25-vV.z)*rev.a;
      vec3 inside=refract(-V,N,.635);
      vec2 proj=vec2(1./zoom.x,1.)*1.933;
      vec2 bend=(inside.xy-inside.z*V.xy/max(.08,V.z))*proj*path/(vV.z-inside.z*path);
      vec4 back=texture2D(farSide,coord+bend*.84);
      vec2 nxy=back.rg*2.-1.;
      vec3 nback=normalize(vec3(nxy,-sqrt(max(.004,1.-dot(nxy,nxy)))));
      float bounce=sat(dot(nback,inside));
      float totalReflection=1.-smoothstep(.644,.878,bounce);
      vec3 secondary=reflect(inside,nback);
      vec2 exitUV=coord+.71*bend+.09*nback.xy*proj*path/vV.z;
      vec3 through=transmission(exitUV);
      vec3 absorption=exp(-vec3(2.53,.39,.976)*path);
      vec3 body=through*absorption*(1.15-.54*totalReflection);
      float glow=.101+.21*totalReflection+.3*lamp(secondary,vec3(.28,.65,.73),5.);
      body+=beryl*glow*(1.-exp(-path*1.46))*(.47+.31*rip);
      body+=studioLight(secondary,1.21)*absorption*(.29+.48*totalReflection);
      body+=studioLight(R,1.)*(.418+.498*fres);
      // Narrow overhead reflections travel across the cheeks of the dimples.
      vec3 key=normalize(vec3(-.46,.92,-.23+.094*sin(t*.4)));
      float top=lamp(R,key,41.);
      float ridge=R.z-.204*R.x+.342+.12*rip;
      float crest=bell(ridge*9.)*smoothstep(.68,.935,R.y);
      float foil=bell((ridge-.046)*34.)*smoothstep(.67,.972,R.y);
      float amberDot=lamp(R,vec3(-.36,.74,-.211),163.);
      float sunDot=lamp(R,vec3(-.164,.978,.136),140.);
      float duskDot=lamp(R,vec3(.497,.881,-.155),171.);
      float sky=bell((R.z+.294*R.x-.469)*6.)*smoothstep(.57,1.,R.y);
      float band=smoothstep(.35,.91,d);
      float slopeWet=.52+.48*sin(p.x*7.1+.91*sin(p.y*8.)+t*.13);
      body+=mix(porcelain,straw,.57)*(.4*top+1.41*amberDot+(.211*crest+.35*foil)*(.21+.83*slopeWet)*band);
      body+=porcelain*(.19*sunDot+.593*duskDot+.141*sky);
      body+=mint*(.156*lamp(R,vec3(.28,.679,.845),14.)+.335*lamp(R,vec3(.16,.76,.591),120.));
      // Refracted highlights carried by the curved band between notes.
      float caustic=bell((R.y+.28*R.x-.17+.122*rip)*15.);
      float caustic2=bell((secondary.y+.24*secondary.x+.238+.215*rip)*20.);
      body+=mix(beryl,mint,.32)*(.063*caustic+.41*caustic2*totalReflection);
      // Fine inclusions within the green volume.
      float vein=bell((.72*grain.r+.28*salt.r+.04*sin(a*8.+r*5.)-.62)*67.);
      body+=mint*vein*.054*sat(.28+rip*2.);
      float fracture=texture2D(silk,exitUV*vec2(4.,8.)+.16*inside.xy+.17*nback.xy).r;
      float fissure=bell((fracture-.575)*45.);
      float energy=max(.0,fracture-.38);
      float jardin=texture2D(silk,exitUV*vec2(4.,4.)+.24*inside.xy+.12*nback.xy).r;
      float silkline=bell((jardin-.539)*42.);
      body+=(beryl*(.127*fissure+.36*energy)+mint*silkline*.078)*(.47+1.2*rip)*(.39+.61*totalReflection);
      float flake=pow(sat(dust.a),11.)*(.3+.7*sat(.34+3.1*rip));
      body+=mint*flake*.13;
      float basin=1.-smoothstep(.52,.986,d);
      float spot=bell(length(vP-light)*5.);
      float ring=bell((d-.924+.008*rip)*38.);
      float stroke=bell((d-.884+.017*rip)*75.);
      float soft=bell((d-.918)*5.7);
      float slope=sin(p.x*10.1+p.y*6.86+1.25*rip+t*.36);
      float caress=pow(sat(.47+.56*slope),2.6);
      float highlight=.043+.64*caress+.27*lamp(R,vec3(-.8,.46,.24),7.);
      float breath=.87+.13*sin(t*.71+a*3.1)+volume*.64;
      vec3 edge=mix(mint,mix(porcelain,straw,.72),sat(.17+.85*caress+spot*.6-.21*R.x));
      body*=1.-basin*.19*fore;
      body+=fore*edge*breath*((.087*soft+.52*ring+.29*stroke)*highlight);
      body+=fore*straw*(.069*soft+.48*ring+.48*stroke)*spot*(.68+touch+.43*volume);
      float zenith=bell((r-.196)*28.)+.35*bell((r-.258)*46.);
      body+=fore*porcelain*zenith*(.047+.105*caress+.023*volume);
      float runner=sin(4.35*a-1.6*h+drift+salt.r*.9);
      float hem=bell((h+.003)*118.)+.27*bell((h-.022)*77.);
      body+=mix(mint,straw,sat(.5+runner*.57))*hem*sat(.45+runner*.61)*1.48;
      float distanceToFinger=length(vP-light);
      float pulse=(bell((distanceToFinger-.51*spark)*46.)+.45*bell((distanceToFinger-.51*spark+.036)*28.))*exp(-spark*2.64);
      float glint=bell(distanceToFinger*41.);
      float contact=glint*.67+bell(distanceToFinger*11.)*.42+spot*.14;
      body+=cream*(.58*pulse+contact*(.24*hover+1.23*touch*touch));
      body+=straw*(.14*spot+.19*bell((distanceToFinger-.085)*13.))*touch;
      // The form loses opacity at grazing angles. No opaque contour or
      // graphic outline. The shadowed lower shell is allowed to dissolve.
      float grazing=smoothstep(.014,.265,facing+.095*rip);
      float feather=1.-smoothstep(.80,1.063,r-.165*rip);
      float life=.34+.66*feather;
      float bottom=smoothstep(-.304,-.049,h+.126*rip);
      float extinction=grazing*life*(.27+.54*smoothstep(.01,.94,path))*(.24+.76*bottom);
      float moss=.46*texture2D(silk,vec2(p.x*.46,p.y*1.3)+t*.001).r+.36*salt.r+.18*dust.r;
      float erosion=.635-progress*1.893+.686*r+.77*(.5-moss);
      float fade=smoothstep(-.16,.19,erosion);
      float aura=(.33+.67*grazing)*(.38+.62*bottom)*(.39+.54*feather+.09*soft);
      vec3 outRGB=body*aura;
      ${Od}
      outRGB+=mix(mint,straw,.7)*.268*bell((erosion-.076)*16.);
      gl_FragColor=vec4((1.-exp(-outRGB*1.27))*fade,clamp(extinction*fade,0.,.94));
    }`})}function kv(n,e,t){let i=n.getAttribute("position"),s=n.getAttribute("field"),r=[],a=[],o=[],c=76202,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<i.count;f++){let g=s.getZ(f),_=s.getX(f);if(g>1.5&&l()>.35||g<.5&&Math.abs(_-.91)>.11&&l()>.47)continue;let m=i.getX(f),p=i.getY(f),M=i.getZ(f);r.push(m,p,M),o.push(n.attributes.lowZ.getX(f)),a.push(l(),l(),l(),_)}for(let f=0;f<(t?6400:14200);f++){let g=l()*6.283185307,_=.86+l()*.16;r.push(_*Math.cos(g),_*Math.sin(g),(.51-l())*.045),o.push(r[r.length-1]),a.push(l(),l(),l(),-1)}for(let f=0;f<(t?3400:7500);f++){let g=l()*6.283185307,_=.86*Math.sqrt(l()),m=.013+.155*l()**2.53,p=.436*Math.pow(1-_*_,.782);r.push(_*Math.cos(g),_*Math.sin(g),p+m+.027*Math.exp(-32*_*_)),o.push(.92*p+m+.009*Math.exp(-32*_*_)),a.push(l(),l(),l(),-2)}let h=new jt;h.setAttribute("position",new St(r,3)),h.setAttribute("grain",new St(a,4)),h.setAttribute("lowZ",new St(o,1));let u=new bt({uniforms:e,transparent:!0,premultipliedAlpha:!0,blending:$i,depthWrite:!1,depthTest:!1,vertexShader:$o+`
      attribute vec4 grain;
      attribute float lowZ;
      varying vec4 pigment;
      void main(){
        float j=grain.x,k=grain.y,m=grain.z,code=grain.w;
        vec3 p=vec3(position.xy,mix(position.z,lowZ,relief));
        float a=atan(p.y,p.x),r=length(p.xy);
        float free=1.-step(0.,code);
        float tide=sin(3.*a+t*.38+r*4.)*.52+.48*sin(6.*a-t*.33);
        float bokeh=pow(m,9.);
        float cohere=1.-smoothstep(.38,1.15,progress);
        float haze=pow(k,4.)*(.09+.35*free);
        float air=1.-step(-1.5,code);
        float pollen=1.-pow(1.-fusion,2.43);
        haze*=(1.-pollen*.58)*(1.-air);
        float dissolve=smoothstep(.069,1.,progress+(k-.52)*.352);
        p.xy=rotateZ(.024*(m-.5)+.165*haze*sin(t*.37+k*2.)+dissolve*(.55+j*2.3))*p.xy;
        p.xy*=1.+haze*(.32+.51*j)+dissolve*(.37+1.54*k);
        p.z+=.013*(j-.5)+haze*(tide*.32+.46*k-.07);
        p.z+=dissolve*(.41+1.71*k)+.21*dissolve*sin(r*18.+t*.5+a);
        p.x+=dissolve*1.13*(m-.5)+haze*.18*sin(t*.52+k*6.);
        p.y+=dissolve*.71*(j-.5)+haze*.24*cos(t*.46+m*7.);
        p+=pollen*vec3((j-.5)*.009,(m-.5)*.009,.008*sin(t*.71+j*6.28));
        float finger=length(position-light);
        float ripple=bell((finger-.44*spark)*9.4)*exp(-2.39*spark);
        float lift=pollen*((.039*touch+.017*hover)*bell(finger*5.2)+.087*ripple);
        p.z+=lift*(.41+.84*j);
        if(air>.5){
          float drift=t*(.19+.23*m)+6.283*k;
          p.xy=rotateZ(.071*t*(.26+.73*k))*p.xy;
          p.xy+=.026*vec2(sin(drift*1.27),cos(1.09*drift));
          p.z+=.021*sin(drift+.46*a)+.026*sin(1.7*drift)*j+.038*volume*j;
        }
        float edge=bell((code-.91)*17.)*(1.-free);
        float strength=(.034+.136*edge+.055*free+.022*bell(p.z*16.));
        strength*=.41+.38*tide+.28*j;
        strength+=.14*bokeh;
        float shine=.25+.75*pow(sat(sin(t*(.67+k*.42)+j*188.)),3.);
        float shimmer=bell(length(position-light)*4.);
        strength*=.36+.6*shine+.46*shimmer;
        if(pollen>.0){
          float driftLight=sin(p.x*7.9+p.y*6.1+sin(p.y*8.+t*.34)+t*.29);
          float group=sat(.49+.43*driftLight+.37*tide+.37*shimmer);
          float basin=bell((code-.91)*7.)*(1.-free);
          float grains=(.139+.365*basin+.685*edge+.037*free+.56*bokeh+.25*shimmer)*(.31+.62*group+.51*shine);
          grains*=smoothstep(.0,.23,r)*(.41+.59*smoothstep(-.05,.14,p.z))*(.55+.45*smoothstep(.25,.62,r));
          strength=mix(strength,grains,pollen);
          strength+=pollen*1.13*ripple;
        }
        if(air>.5)strength=sqrt(pollen)*(.193+.56*shine+.246*bokeh)*(.29+.57*j+.20*tide+.38*ripple+.22*volume);
        strength+=(.12+.35*bokeh)*dissolve;
        strength*=cohere*(1.-.4*haze)*smoothstep(.004,.099,r);
        strength*=1.-.65*smoothstep(-.08,.3,-position.z);
        strength*=mix(packing,sqrt(packing),air);
        if(air>.5)strength*=pollen;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float dof=smoothstep(.476,1.32,progress+free*haze);
        gl_PointSize=clamp(ratio*(.91+.58*k+1.14*bokeh+dof*6.*j)*2.7/max(1.,-mv.z),.94,ratio*13.);
        pigment=vec4(mix(mix(mineral,seafoam,k),mix(honey,cream,j),sat(.51-.42*tide+.18*j+shimmer*.71)),sat(strength));
        gl_PointSize*=1.+pollen*(.38+.51*bokeh+air*(.187+.21*j+.34*bokeh));
        gl_PointSize*=1.+pointGain*pollen*(.825+.15*edge+.23*air);
        vec3 sparks=mix(mix(mineral,seafoam,j),mix(honey,cream,m),sat(.38-.46*tide+.48*edge+.52*shimmer+.14*air));
        pigment.rgb=mix(pigment.rgb,sparks,pollen);
      }`,fragmentShader:`
      varying vec4 pigment;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=(1.-smoothstep(.04,.5,length(p)))*pigment.w;
        gl_FragColor=vec4(pigment.rgb*a,a);
      }`}),d=new Zi(h,u);return d.frustumCulled=!1,d}function kd(n,e){let t={};t.pointGain={value:0},t.packing={value:1};for(let g of["t","drift","progress","volume","spark","touch","hover","still","ratio","fusion","relief"])t[g]={value:0};t.silk={value:n},t.light={value:new X(-.43,-.65,.21)},t.distanceZ={value:0};let i=Zc(e),s=new pn,r=zv(t),a=Bv(t),o=new It(i,r),c=kv(i,t,e),l=new It(Zc(!0,!0),r);l.geometry.computeBoundingSphere(),o.renderOrder=1,c.renderOrder=2,s.add(o,c);let h=l.geometry.attributes.position,u=h.array.slice(),d=Zc(!0,!0,Jc(1)).attributes.position.array;function f(g){if(t.fusion.value!==g){t.fusion.value=g,t.relief.value=Jc(g);for(let _=2;_<u.length;_+=3)h.array[_]=u[_]+g*(d[_]-u[_])}}return{group:s,drum:o,dust:c,u:t,front:r,back:a,proxy:l,choose:f}}function Vv(n){let e=n?406:628,t=n?100:156,i=e*t,s=new Float32Array(i*3),r=new Float32Array(i*4),a=6118946,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<t;l++){let h=l/(t-1),u=o();for(let d=0;d<e;d++){let f=d+l*e,g=f*3,_=f*4,m=(d+u+o()*.55)*Math.PI*2/e;s[g]=m,s[g+1]=h,s[g+2]=o();for(let p=0;p<4;p++)r[_+p]=o()}}let c=new jt;return c.setAttribute("position",new rn(s,3)),c.setAttribute("fiber",new rn(r,4)),c}var Gv=`
  uniform float t,ar,px,stage,aura,record,compact;
  uniform vec3 disc;
  uniform vec2 cursor;
  uniform vec4 eq;
  varying vec4 pigment;
  const float tau=6.28318530718;
  const vec3 bronze=vec3(.76,.284,.075),gold=vec3(1.,.673,.303),ivory=vec3(1.,.906,.686),jade=vec3(.085,.67,.595);
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  float bell(float v){return exp(-v*v);}
  float stepS(float a,float b,float x){return smoothstep(a,b,x);}
  float sat(float x){return clamp(x,0.,1.);}
  void place(vec3 v,vec2 origin,float size){
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(v,1.);
    clip.xy+=(origin-.5)*vec2(2.,-2.)*clip.w;
    gl_Position=clip;
    gl_PointSize=clamp(size*px*2.9/max(.15,clip.w),.85,px*35.);
  }
`,Hv=Gv+`
  attribute vec4 fiber;
  uniform sampler2D spectrum;
  void main(){
    float a=position.x, v=position.y, j=position.z, side=v*2.-1.;
    vec4 f=fiber;
    float s=stage;
    float mist=pow(f.y,8.);
    float spread=(f.x-.5)*(.005+mist*.155);
    vec3 tint=mix(gold,ivory,f.y);
    float strength=0.,size=.78+1.12*f.w;
    vec3 p=vec3(0.);
    vec2 org=vec2(.5);
    float flake=pow(f.z,5.);
    if(s<2.){
      // The gesture moves from the musician's hand to the massage.
      float q=(s-1.),e=smoothstep(.03,.97,q);
      float fold=sin(q*3.14159);
      float bend=sin(a+t*.17+v*.6);
      float rho=v*.35+.36+spread+.055*bend;
      p=vec3(cos(a)*rho,sin(a)*rho,side*.18+.11*sin(a*2.)+f.y*.04);
      p.xy=rot(side*.42+e*1.45)*p.xy;
      p.xz=rot(e*1.9-.94)*p.xz;
      p.yz=rot(.48-1.41*e)*p.yz;
      p.xy=rot(.63-e)*p.xy;
      p*=mix(.37,1.,fold);
      p.z+=1.46*fold+.16*mist;
      float curve=.29*sin(a*2.+t*.29+v*.7);
      p.y+=curve;
      org=mix(mix(vec2(.304,.51),vec2(.709,.57),e),mix(vec2(.50,.29),vec2(.51,.369),e),compact);
      strength=pow(max(0.,fold),3.)*(.018+.52*flake)*(.56+.36*sin(v*71.+a*4.+t*.34));
      tint=mix(mix(jade,ivory,v),gold,.47+.41*bend);
    }else if(s<4.){
      // Three sets of partials for the three recordings. Actual FFT bins
      // modulate radius, depth and the brightness of the suspended filaments.
      float gate=stepS(2.11,2.72,s)*(1.-stepS(3.21,3.91,s));
      float phase=t*.17;
      float idx=.5-.5*cos(a*2.+v*.98+phase);
      float partial=texture2D(spectrum,vec2(.012+.951*idx,.5)).r;
      float drift=.257*sin(a*3.+phase+v*2.92)+.14*cos(4.*a+t*.31-v*4.75);
      float harmonic=.43*sin(a*(3.+record)+v*3.54-t*.25)+.49*cos(a*2.+v*4.72+t*.36);
      float doublet=sin(v*4.1+phase*.85);
      float bend=sin(a*3.+t*.53+v*5.1+.44*cos(t*.27));
      float r=.644+.19*side+.151*harmonic+.041*bend+.036*doublet;
      r+=partial*(.101+.099*eq.x)+eq.y*.037;
      float phase2=sin(a*3.-t*.26+v*2.91+drift);
      float angle=a+.079*side+partial*.061;
      float z=drift+.31*phase2+.189*side+cos(a*4.-v*4.-t*.26)*.073;
      float smoke=spread*.83+mist*(j-.5)*.124;
      p=vec3(cos(angle)*r,sin(angle)*r,z)+vec3(smoke,smoke*.78,smoke*1.6);
      p.xy=rot(t*.049+record*.71+cursor.x*.25)*p.xy;
      p.yz=rot(-.18+cursor.y*.19+.16*cos(t*.23))*p.yz;
      p.xz=rot(.14*cos(t*.21)+cursor.x*.16)*p.xz;
      p.xy=rot(.48)*p.xy;
      float arriving=1.-gate;
      p*=disc.z;
      p.z+=arriving*(2.09+.78*f.z);
      p.xy=rot((s-3.)*arriving*(2.04+v*.3))*p.xy;
      p.xy+=arriving*vec2(f.xy-.5)*1.24;
      org=mix(vec2(.5),disc.xy,gate);
      float line=.53+.47*cos(v*74.+sin(a*3.1+t*.31)*1.13);
      float light=sat(.49+harmonic*.51+.14*sin(t*.43-a*2.)+.54*partial);
      tint=mix(vec3(.047,.395,.366),vec3(.46,.969,.833),sat(.33+drift));
      tint=mix(tint,mix(bronze,ivory,sat(.27+.6*light+.19*flake)),smoothstep(.24,.74,.5+.28*phase2-.31*side+.21*bend));
      float rim=bell((v-.995)*44.)+bell(v*47.);
      strength=(.071+.142*line+.091*light+.21*rim+.076*partial+.153*flake)*(.7+.41*gate)*gate;
      size=.8+.68*f.x+.78*flake+partial*.57;
    }else if(s<5.){
      float g=sin((s-4.)*3.141592);
      float x=(a/3.14159265-1.);
      float y=.11*side+.147*sin(x*3.81+v*1.7+t*.42)+.085*cos(x*8.46+t*.35+v*3.);
      p=vec3(x*1.83,y+spread,.2*sin(v*5.+x*3.)+f.x*.04);
      p.xy=rot((s-4.5)*.86-.18)*p.xy;
      p.yz=rot((s-4.5)*2.6)*p.yz;
      p.z+=.81*g;
      strength=pow(max(g,0.),3.)*(.021+.16*flake)*(.61+.39*cos(v*81.+x+t*.37));
      tint=mix(jade,ivory,sat(v*.64+.32*sin(x*5.+t*.3)+.21));
    }
    if(strength<.003||p.z>2.86){gl_Position=vec4(-5.,-5.,0.,1.);gl_PointSize=1.;pigment=vec4(0.);return;}
    float dof=smoothstep(1.34,2.56,p.z);
    float luma=strength*mix(1.,.51,dof)*aura;
    size+=dof*(1.+8.*flake);
    p.xy+=cursor*vec2(.027,-.022)*p.z;
    pigment=vec4(tint,luma);
    place(p,org,size);
  }`,Wv=`
  varying vec4 pigment;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float r=dot(uv,uv);
    float a=clamp(pigment.a,0.,.95)*(.52*exp(-r*36.)+.48*(1.-smoothstep(.002,.25,r)));
    gl_FragColor=vec4(pigment.rgb*a,a);
  }`;function Vd(n){let e=new In,t=new Rt(38,1,.02,16);t.position.z=1/Math.tan(19*Math.PI/180);let i=new Uint8Array(256),s=new bi(i,64,1,vn);s.minFilter=s.magFilter=Pt,s.needsUpdate=!0;let r={spectrum:{value:s},eq:{value:new dt(0,0,0,0)},disc:{value:new X},cursor:{value:new ze}};for(let h of["t","ar","px","stage","aura","record","compact"])r[h]={value:0};let a=new bt({vertexShader:Hv,fragmentShader:Wv,transparent:!0,premultipliedAlpha:!0,blending:$i,depthWrite:!1,depthTest:!1,uniforms:r}),o=new Zi(Vv(n),a);o.frustumCulled=!1,e.add(o);function c(h,u,d,f){t.aspect=h,t.updateProjectionMatrix(),r.ar.value=h,r.px.value=u,r.compact.value=d?1:0;let g=d&&f<=690,_=Math.min(h*(d?.829:.494),g?.309:d?.385:.723);r.disc.value.set(d?.5:.31,g?.275:d?.29:.5,_)}function l(h,u,d,f,g,_,m){r.t.value=d,r.stage.value=u,r.cursor.value.copy(f),r.record.value=Math.max(0,_),r.aura.value=n?.99:1.04;let p=r.eq.value,M=0,A=0,S=0;for(let E=0;E<64;E++){let T=m?m[Math.min(m.length-1,Math.floor(.65*E+.018*E*E))]:0,x=Math.round(i[E*4]*.64+.36*T);i[E*4]=x,E<6?M+=x:E<29?A+=x:S+=x}p.set(M/1530,A/5865,S/8925,g),s.needsUpdate=!0,h.autoClear=!1,h.render(e,t),h.autoClear=!0}return{size:c,draw:l}}function Gd(n,e,t,i){let s={land:{value:n},pan:{value:e.texture},grit:{value:t},scale:{value:new ze},t:{value:0},cursor:{value:new ze},stage:{value:0},last:{value:9},alpha:{value:1},opacity:{value:1},origin:{value:new ze},water:{value:.2},radius:{value:.4},env:{value:1}};s.coast={value:null},s.dusk={value:0},s.glaze={value:i.texture},s.glass={value:0},s.size={value:new ze},s.drop={value:new ze(.573,.548)},s.volume={value:0};let r=new bt({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
    varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 coord;
    uniform sampler2D land,pan,grit,coast,glaze;
    uniform float dusk,glass,volume,fusion;
    uniform vec2 scale,cursor,origin,size,drop;
    uniform float t,stage,last,alpha,opacity,water,radius,env;
    float bell(float x){return exp(-x*x);}
    void main(){
      vec2 uv=coord, centered=uv-.5;
      vec4 drum=vec4(0.);
      if(opacity>.001){
        vec4 raw=texture2D(pan,uv);
        vec2 shift=size*1.5;
        vec4 bloom=.28*texture2D(glaze,uv);
        bloom+=.18*(texture2D(glaze,uv-shift)+texture2D(glaze,uv+shift)
        +texture2D(glaze,uv+vec2(shift.x,-shift.y))+texture2D(glaze,uv+vec2(-shift.x,shift.y)));
        float fringe=1.-smoothstep(.039,.35,raw.a);
        drum=mix(raw,bloom,.112+.624*fringe);
        drum.rgb+=bloom.rgb*.166;
        float grains=1.-pow(1.-fusion,3.);
        drum=mix(drum,mix(raw,bloom,.069+.123*fringe)+vec4(bloom.rgb*.327,0.),grains);
        if(glass>.5){
          float coverage=max(drum.a,max(max(drum.r,drum.g),drum.b));
          gl_FragColor=vec4(drum.rgb/max(.001,coverage),coverage);
          return;
        }
      }
      float luminous=max(max(drum.r,drum.g),drum.b);
      drum.a=max(drum.a,luminous*(1.-alpha));
      if(alpha<.001){
        gl_FragColor=vec4(drum.rgb/max(.001,drum.a),drum.a*opacity);return;
      }
      float ar=scale.x, zoom=scale.y;
      float wide=smoothstep(.6,1.45,ar);
      float height=clamp(1.36/ar,1.02,2.38);
      vec2 world=(uv-vec2(.5,.535-.056*wide))*vec2(.87+.115*wide,height)/zoom;
      vec2 uv0=vec2(.5,.335)+world+cursor*vec2(.011,-.008);
      float framing=smoothstep(-.05,.14,uv0.y)*(1.-smoothstep(.88,1.14,uv0.y));
      vec2 plane=(uv-origin)*vec2(ar,1.);
      float field=length(plane);
      float abyss=smoothstep(.47,.80,length(centered));
      float side=smoothstep(.0,.38,abs(centered.x));
      vec3 mineral=texture2D(grit,vec2(uv.x*1.12-.015*t,uv.y*.73+.005*t)).rgb;
      float dust=texture2D(grit,vec2(uv.x*1.37+.003*t,uv.y*1.1-.01*t)).w;
      vec3 sky=mix(vec3(.006,.036,.038),texture2D(land,uv0).rgb,framing);
      vec3 gold=vec3(1.,.725,.36), jade=vec3(.12,.37,.325);
      float crest=length(sky*vec3(.9,.6,.35));
      float ts=.32*t;
      float gleam=bell(3.2*sin(uv.x*6.3-uv.y*2.6-ts+mineral.x));
      float light=.48+.65*gleam+.14*cos(ts+uv.x*7.+uv.y*3.);
      sky*=.76+.182*light;
      sky+=sky*sky*light*.23;
      sky+=vec3(.008,.028,.026)*bell(field*1.45);
      float az=atan(plane.y,plane.x);
      float halo=field/max(radius,.01);
      float haze=bell((halo-.89)*2.87);
      float moon=bell((az-.9)*1.3);
      sky+=haze*(vec3(.047,.122,.115)*(.21+.50*mineral.x)+moon*gold*.09)*env;
      sky+=gold*pow(max(0.,dust),12.)*crest*gleam*.83;
      float distanceToTap=length((uv-drop)*vec2(ar,1.52));
      float pulse=(bell((distanceToTap-last*.36)*107.)+.37*bell((distanceToTap-last*.36+.029)*115.))*exp(-last*2.62);
      sky+=vec3(.31,.28,.14)*pulse;
      sky*=1.-.44*abyss;
      sky*=.776+.196*bell(field*1.52);
      sky*=1.-smoothstep(.72,.975,uv.y)*.86;
      sky*=.27+.73*smoothstep(.255,.46,uv.y);
      sky=mix(vec3(.006,.036,.046)+vec3(.027,.073,.064)*bell(length(centered)*1.65),sky,env);
      sky+=vec3(.08,.27,.25)*bell(halo*1.57)*(1.-env)*.65;
      float evening=dusk*smoothstep(5.35,5.97,stage);
      if(evening>.0){
        // The coastal strip opens to the right of the copy on wide screens.
        // On mobile it runs behind the instrument, above the contact text.
        float horizon=mix(.616,.298,wide);
        float anchor=mix(.092,.469,wide);
        vec2 coastUV=vec2(.185,.356)+(uv-vec2(anchor,horizon))*vec2(mix(.816,1.421,wide),mix(1.34,1.04,wide));
        coastUV+=vec2(.004,.003)*cursor;
        float sea=smoothstep(.0,.088,.356-coastUV.y);
        float fine=texture2D(grit,vec2(uv.x*2.7+t*.043,uv.y*13.+t*.043)).r;
        float swell=texture2D(grit,vec2(uv.x*.38-t*.043,uv.y*3.+t*.043)).r;
        float ripple=(fine*.72+swell*.28-.5)*sea;
        coastUV+=vec2(.009,.015)*ripple;
        vec3 view=texture2D(coast,coastUV).rgb*vec3(1.,.959,.954);
        view+=bell((coastUV.x-.185)*19.)*max(0.,ripple)*.48*vec3(1.,.79,.49);
        // The last tone settles on the water. As the shell fades, its
        // reflection spreads in perspective from a point on the surface.
        float horizonDist=horizon-uv.y;
        vec2 landfall=mix(vec2(.484,.53),vec2(.714,.168),wide);
        float r=length((uv-landfall)*vec2(ar,4.24))+ripple*.068;
        float spread=fract(.113*t+.23);
        float outgoing=bell((r-spread*.626)*57.)+.38*bell((r-spread*.626+.037)*71.);
        float wave=sin(spread*3.141592)*outgoing*.17;
        float hand=length((uv-drop)*vec2(ar,4.85))+ripple*.031;
        float touch=(bell((hand-last*.481)*74.)+.61*bell((hand-last*.481+.053)*89.))*exp(-last*1.57);
        float wakeLight=bell((r-.266)*6.)*pow(max(0.,fine),6.)*(.44+volume);
        view+=vec3(.95,.738,.423)*(wave+.76*touch+wakeLight)*sea*(.36+.84*fine);
        view+=vec3(.017,.107,.079)*bell(r*2.88)*sea;
        view+=vec3(1.,.817,.586)*pow(max(0.,dust),32.)*.055*bell((horizonDist+.16)*3.);
        if(opacity>.002){
          float level=water-uv.y;
          vec2 mirrored=vec2(uv.x+ripple*.078,water+.014+level*1.1+ripple*.213);
          vec4 reflection=texture2D(glaze,mirrored);
          float mask=sea*smoothstep(-.018,.028,level)*smoothstep(-.06,.12,uv.y)*opacity;
          view=view*(1.-reflection.a*mask*.43)+reflection.rgb*vec3(.66,.79,.64)*mask*.62;
        }
        float surround=mix(smoothstep(.437,.604,uv.y),smoothstep(.313,.5,uv.x),wide);
        surround*=.49+.51*smoothstep(.0,.157,uv.y);
        surround*=1.-.52*smoothstep(.8,1.,uv.y);
        view=mix(vec3(.009,.054,.062)+sky*.112,view,surround);
        sky=mix(sky,view,evening);
      }
      vec4 base=vec4(sky*alpha,alpha);
      float a=drum.a*opacity+base.a*(1.-drum.a*opacity);
      vec3 col=drum.rgb*opacity+base.rgb*(1.-drum.a*opacity);
      gl_FragColor=vec4(col/max(.001,a),a);
    }`}),a=new It(new oi(2,2),r);return a.frustumCulled=!1,{mesh:a,u:s}}var Hd=n=>Math.max(0,Math.min(1,n)),Zn=(n,e,t)=>n+(e-n)*t,Xt=(n,e,t)=>{let i=Hd((t-n)/(e-n));return i*i*(3-2*i)},Xv=(n,e)=>{let t=e.findIndex(r=>r[0]>=n);if(t<=0)return e[t<0?e.length-1:0].slice(1);let i=e[t-1],s=e[t];return i.slice(1).map((r,a)=>Zn(r,s[a+1],Xt(i[0],s[0],n)))};function qv(n){let e=new In,t={lightField:{value:n.texture},stepSize:{value:new ze}},i=new bt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform vec2 stepSize;uniform sampler2D lightField;
      void main(){
        vec2 st=stepSize,sc=vec2(st.x,-st.y),xx=vec2(st.x,0.)*1.48,yy=vec2(0.,st.y)*1.48;
        vec4 blur=texture2D(lightField,v)*.2;
        blur+=.112*(texture2D(lightField,v-st)+texture2D(lightField,v+st)+texture2D(lightField,v-sc)+texture2D(lightField,v+sc));
        blur+=.088*(texture2D(lightField,v-xx)+texture2D(lightField,v+xx)+texture2D(lightField,v-yy)+texture2D(lightField,v+yy));
        gl_FragColor=blur;
      }`}),s=new It(new oi(2,2),i);return s.frustumCulled=!1,e.add(s),{scene:e,stepSize:t.stepSize}}function Wd(n,e,t){let i=new Ys({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),s=new Rt(29,1,.04,80),r=new zs(-1,1,1,-1,0,2),a=new In,o=new In,c=new pn,l=innerWidth<760,h=new Ht(1,1,{samples:0}),u=new Ht(1,1,{samples:0}),d=new Ht(1,1,{depthBuffer:!1}),f=qv(h),g=l,_=Ko(),m=kd(_,g),p=m.u;a.add(c),c.add(m.group);let M=new Cr().setCrossOrigin(void 0),A=()=>{t(),n.classList.add("loaded")},S=M.load(e("lame.jpg"),A,void 0,A),{mesh:E,u:T}=Gd(S,h,_,d);o.add(E),T.fusion=p.fusion,Object.assign(p,{farSide:{value:u.texture},waterMap:T.land,shore:T.coast,evening:T.dusk,stage:T.stage,zoom:T.scale,eye:T.cursor,screenSize:{value:new ze}});let x=Vd(l),b=new ze,F=new ze,P=new ze,D=new Ji,B=new X,U=new X,C="page",O=0,k=0,L,Y,V,J,te=10,be=0,Le=0,j=0,ge,Se=.5,Re=.55,xe=1,Fe=0,at=0,Pe=!1;function Ke(){if(L=n.clientWidth,Y=n.clientHeight,!L||!Y)return;V=L/Y,l=V<=1.01,J=Math.min(devicePixelRatio,l?2:1.75,Math.sqrt(295e4/(L*Y))),i.setPixelRatio(J),i.setSize(L,Y,!1),h.setSize(Math.floor(L*J),Math.floor(Y*J)),u.setSize(Math.ceil(L*J*.73),Math.ceil(Y*J*.73)),p.screenSize.value.set(h.width,h.height),d.setSize(Math.ceil(L*J/3),Math.ceil(Y*J/3));let Ce=Math.max(1.1,Math.min(L,Y)*.00265);f.stepSize.value.set(Ce/L,Ce/Y),T.size.value.copy(f.stepSize.value),s.aspect=V,s.updateProjectionMatrix(),T.scale.value.set(V,1),x.size(V,J,l,Y),p.ratio.value=J,p.pointGain.value=(g?.262:0)+.129*(J-1)}Ke();function Ze(Ce,Je,ht,Xe,Ft=0,ct=0,Ot=null,pt=!1){j=Ce,Ce>2.1&&!ge&&(ge=M.load(e("ibiza.jpg"),K=>{T.coast.value=K,T.dusk.value=1,t()}));let At=Xt(.01,.85,Ce),N=Xt(5.21,6,Ce),Yt=Xt(1.36,1.77,Ce),H=Xe?0:Math.sin(Je*.84);F.lerp(b,Xe?1:1-Math.exp(-ht*5.5));let ie=l&&(V<=.76||L<621),q=Math.min(V*(l?.875:.51),ie?.51:l?.604:.68),Te=ie?.443:l?.494:Y<626?.487:.5,oe=Math.min(V*(l?.835:.437),l?.485:.648),de=[[0,.5,Te,q,-1.186,-.154,-.148],[.63,l?.5:.31,l?.31:.476,4.14,-.037,.186,1.359],[.86,l?.5:.31,l?.31:.476,4.14,0,.24,1.51],[5,l?.5:.31,l?.29:.5,.15,-.214,.168,-1.87],[5.36,l?.5:.51,.48,l?1.29:1.692,-.674,-.235,-.868],[5.72,l?.5:.71,l?.386:.661,oe,-1.37,.094,.04],[6,l?.5:.71,l?.467:.802,oe*.58,-1.54,.035,.16]],[w,v,z,se,ne,ue]=Xv(Ce,de);if(Ce>0&&Ce<.63){let K=Xt(0,.63,Ce);z=q*Math.pow(4.14/q,K);let le=Bd(p.fusion.value),R=-le*Math.sin(se)*z/(2-le*Math.cos(se)*z*.517),ee=Xt(.08,.365,Ce);v=Zn(Te,l?.295:.432,ee)+Math.cos(ne)*R*ee,w=Zn(.5,l?.5:.329,ee)+Math.sin(ne)*R*ee/V}if(C!=="page"||O>1e-4||k>1e-4){let K=Xe?1:1-Math.exp(-ht*7.8);O=Zn(O,+(C==="detail"),K),k=Zn(k,+(C==="profile"),K),Math.abs(O-+(C==="detail"))<5e-4&&(O=+(C==="detail")),Math.abs(k-+(C==="profile"))<5e-4&&(k=+(C==="profile"));let le=Math.min(V*(l?1.32:.79),ie?.718:l?.786:Y<590?.973:.916),R=Math.min(V*.91,1.204);z=q+(le-q)*O+(R-q)*k,v=Zn(v,(ie?.396:l?.405:.414)+k*.016,O+k),se+=.161*O+(-1.532-se)*k,ne*=1-k}pt&&(w=v=.5,z=V*.836);let he=(Xe?0:1)*(1-At+N);Se=w,Re=v+he*(H*.0052+F.y*.008),xe=z,p.packing.value=Math.max(.185,Hd(Math.pow(z*Y*J/(g?572:610),1.39))),s.position.z=1/Math.tan(Br.degToRad(s.fov/2))/z,s.setViewOffset(L,Y,(.5-Se)*L,(.5-Re)*Y,L,Y),s.updateMatrixWorld();let Q=1-Xt(.06,.41,Ce)+Xt(5.72,6,Ce);if(be=Zn(be,Fe,Xe?1:1-Math.exp(-ht*13)),Le=Zn(Le,at,Xe?1:1-Math.exp(-ht*12)),c.rotation.set(se+Q*Le+he*(.026*Math.cos(Je*.43)-F.y*.089)*(1-k),he*F.x*.108,ne+.018*H*he*(1-k),"ZXY"),m.group.rotation.z=ue+Q*be+he*(.79*Math.sin(Je*.053)+F.x*.135),T.scale.value.set(V,1.019+At*.29+Yt*.24-N*.38),T.cursor.value.copy(F),T.t.value=Je,T.stage.value=Ce,T.origin.value.set(Se,1-Re),T.water.value=1-Re-z*.405,T.radius.value=z*.56,T.env.value=(1-At*.82)*(1-N)+.43*N,T.alpha.value=1-Xt(.304,.509,Ce)+Xt(4.05,4.74,Ce),T.opacity.value=1-Xt(.54,.853,Ce)+Xt(5.12,5.417,Ce)*(1-Xt(5.456,5.943,Ce)),T.glass.value=pt?1:0,te+=ht,T.last.value=te,T.volume.value=Ft,p.t.value=Je,p.drift.value=.32*Je,p.still.value=+Xe,p.spark.value=te,p.volume.value=Ft,p.progress.value=Xt(.222,.793,Ce)*1.13*(1-Xt(5.063,5.451,Ce)+Xt(5.446,5.911,Ce)),!Pe&&te>1.82){let K=xt[6];U.set(K.x+.18*Math.sin(Je*.33),K.y,.238)}p.light.value.lerp(U,Xe?1:1-Math.exp(-ht*12)),p.touch.value=Math.max(0,1-te*.66),p.hover.value=Zn(p.hover.value,Pe?1:0,1-Math.exp(-ht*11)),T.opacity.value>.001&&(p.distanceZ.value=s.position.z,m.drum.material=m.back,m.dust.visible=!1,i.setRenderTarget(u),i.render(a,s),m.drum.material=m.front,m.dust.visible=!0,i.setRenderTarget(h),i.render(a,s),i.setRenderTarget(d),i.render(f.scene,r),i.setRenderTarget(null)),T.alpha.value>.001||T.opacity.value>.001?i.render(o,r):i.clear(),Ce>1.02&&Ce<4.98&&Math.abs(Ce-2)>.036&&Math.abs(Ce-4)>.03&&x.draw(i,Ce,Je,F,Ft,ct,Ot)}function We(Ce,Je,ht=!1){if(j>5.84){let Ft=Xt(.6,1.45,V),ct=Zn(.616,.298,Ft);return ht&&(T.drop.value.set(Ce/L,Math.min(ct-.049,Math.max(ct-.187,1-Je/Y))),te=0),!1}if(j>.28&&j<5.72||Math.hypot((Ce/L-Se)*V,Je/Y-Re)>xe*.607)return Pe=!1;P.set(2*Ce/L-1,1-2*Je/Y),D.setFromCamera(P,s),m.proxy.matrixWorld.copy(m.drum.matrixWorld);let Xe=D.intersectObject(m.proxy,!1);return Xe.length?(m.drum.worldToLocal(B.copy(Xe[0].point)),U.copy(B),Pe=!0,ht&&(te=0,p.light.value.copy(U),T.drop.value.set(Ce/L,1-Je/Y)),!0):Pe=!1}return{size:Ke,render:Ze,hover:We,choose:m.choose,point(Ce,Je){b.set(2*Ce/L-1,2*Je/Y-1)},view(Ce){C=Ce,at=0,b.set(0,0)},moving:()=>O!==+(C==="detail")||k!==+(C==="profile")||Math.abs(Le-at)>1e-4||Math.abs(be-Fe)>1e-4,rotate(Ce,Je){Fe+=Ce*4.5/Math.min(L,Y),at=Math.min(.48,Math.max(-.25,at+Je*1.88/Y))},rest(Ce){Ce||(at=0),Pe=!1},leave(){b.set(0,0),Pe=!1}}}var Kc=(n,e,t)=>n+(e-n)*t;function Xd(n){let e=new Ys({canvas:n,alpha:!0,antialias:!0}),t=new Rt(29,1,.04,80),i=new In,s=Fd(Ko()),r=new It(Ud(innerWidth<=760),s),a=new pn;i.add(a),a.add(r);let o=new Ji,c=new ze,l=new X,h=new X,u=1,d=1,f=1,g=0,_=0,m=-1,p=.5,M=.55,A=1,S=0,E=0,T=0,x=!1;function b(){!n.clientWidth||!n.clientHeight||(u=n.clientWidth,d=n.clientHeight,f=u/d,e.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(235e4/(u*d)))),e.setSize(u,d,!1),t.aspect=f,t.updateProjectionMatrix())}b();function F(B,U,C,O){let k=f<=1.01;p=x||k?.5:.312,M=x||!k?.5:.324,A=x?.978:Math.min(f*(k?.824:.485),k?.389:.79),t.position.z=1/Math.tan(Br.degToRad(t.fov/2))/A,t.setViewOffset(u,d,(.5-p)*u,(.5-M)*d,u,d),t.updateMatrixWorld(),g=Kc(g,E,O?1:1-Math.exp(-C*17)),_=Kc(_,T,O?1:1-Math.exp(-C*15)),a.rotation.x=x?0:_-.092,r.rotation.z=x?0:g,s.uniforms.time.value=U,s.uniforms.phase.value=1;for(let Y of s.uniforms.hits.value)Y.z+=C;let L=s.uniforms.focus.value;m>=0&&(L.x=xt[m].x,L.y=xt[m].y),L.z=Kc(L.z,m<0?0:1,1-Math.exp(-C*14)),e.render(i,t),n.classList.contains("loaded")||n.classList.add("loaded")}function P(B){let U=xt[B];return h.set(U.x,U.y,U.z+(B?-.085:.073)),h.applyMatrix4(r.matrixWorld).project(t),[(h.x+1)*u/2,(1-h.y)*d/2]}function D(B,U,C=!1){if(Math.hypot((B/u-p)*f,U/d-M)>A*.63)return-1;let O=-1,k=Math.max(16,A*d*.068);for(let Y=0;Y<xt.length;Y++){let[V,J]=P(Y),te=Math.hypot(V-B,J-U);te<k&&(O=Y,k=te)}if(O>=0||C)return O;c.set(2*B/u-1,1-2*U/d),o.setFromCamera(c,t);let L=o.intersectObject(r,!1);return L.length?(r.worldToLocal(l.copy(L[0].point)),Nd(l.x,l.y)):-1}return{size:b,render:F,project:P,hitTest:D,finish(B){s.uniforms.finish.value=B},hover(B){m=B},rotate(B,U){E+=B*4.5/Math.min(u,d),T=Math.min(.48,Math.max(-.34,T+U*2/d))},rest(){T=0},studio(B){x=B,this.reset(),m=-1,b()},reset(){g=E=0,_=T=0},diameter:()=>A*d,hit(B,U=1){s.uniforms.hits.value[S++%4].set(xt[B].x,xt[B].y,0,U)}}}var Yr=2*Math.PI,eh=n=>new Float32Array(Math.round(n*44100));function Yd(n){return()=>(n=Math.imul(n,1664525)+1013904223|0)/2147483648}function Ri(n,e,t,i,s,r=0,a=44100){let o=Yr*e/a,c=Math.exp(-1/(i*a)),l=2*c*Math.cos(o),h=c*c,u=Math.exp(-1/(s*a)),d=Math.min(n.length,Math.ceil(7*i*a)),f=t*Math.sin(r),g=t*Math.sin(r-o)/c,_=1;for(let m=0;m<d;m++){n[m]+=f*(1-_);let p=l*f-h*g;g=f,f=p,_*=u}}function jc(n,e,t){let i=n.length,s=Math.min(1960,i>>3);return[-1,1].map(r=>{let a=new Float32Array(i),o=.96+r*e,c=659+r*107,l=1330-r*179,h=2239+r*263,u=3396-r*207,d=0;for(let f=0;f<i;f++){let g=(f>=c?n[f-c]*.17:0)-(f>=l?n[f-l]*.1:0),_=(f>=h?a[f-h]*.22:0)+(f>=u?a[f-u]*.15:0);d+=.46*(_-d),a[f]=(o*n[f]+t*(g+d))*Math.min(1,(i-f-1)/s)}return a})}function Yv(n,e,t){let i=eh(3.12),s=new Float32Array(i.length/2),r=.81-e*.017,a=(u,d,f,g,_=0)=>Ri(s,u,d,f,g,_,44100/2),o=13e-5+n*25e-8,c=[.157,.102,.114,.063,.055,.024,.004,.024,.025,.02,.014,.007,.004,.002,.006,.006,.005,.004];for(let u=1;u<=c.length;u++){let d=n*u*Math.sqrt(1+o*(u*u-1)),f=c[u-1],g=r/(1+.24*(u-1)+.07*(u-1)**2),_=t()*.42*u;a(d,f,g,.0022/u,_),u<=4&&a(d*1.00185,.35*f,g*1.19,.004/u,_+.24),u<=2&&a(d*.9982,.19*f,g*.88,.003/u,_-.31)}a(106,.033,.074,.001),a(216,.019,.048,.001),a(1.022*n,.029,.045,9e-4),a(2.025*n,.041,.046,7e-4),a(3.98*n,.031,.028,7e-4),a(173,.022,.042,.0014),a(437,.021,.022,4e-4);for(let u=0;u<s.length;u++){let d=s[u],f=s[u+1]||0;i[2*u]=d,i[2*u+1]=(9*(d+f)-(s[u-1]||0)-(s[u+2]||0))/16}let l=0,h=0;for(let u=0;u<2700;u++)l+=.42*(t()-l),h+=.14*(l-h),i[u]+=(l-h)*.25*Math.exp(-u/480)*Math.min(1,u/29),i[u]*=.91+.09*u/2700;return i}var Jn=2048,qd=Jn-1,Zv=Float32Array.from({length:Jn},(n,e)=>Math.sin(e*Yr/Jn));function Jv(n,e,t){let i=new Float32Array(Jn),s=new Float32Array(Jn),r=eh(e?1.64:1.42),a=[1,.316,.172,.051,.021,.014,.009],o=(x,b,F)=>1/(1+((x-b)/F)**2),c=0;for(let x=1;x<=(e?38:a.length);x++){let b=n*x;if(b>8800)break;let F=e?(.53+.45*o(b,282,76)+.66*o(b,504,105)+.65*o(b,1090,220)+1.68*o(b,2660,635)+.44*o(b,4150,320))*(1-.64*o(b,8*n,n*1.2))/(x**.82*(1+(b/5800)**3)):a[x-1],P=x<=(e?3:1)?i:s,D=Math.round(t()*(e?.5:.127)*Jn);c+=F*F/2;for(let B=0;B<Jn;B++)P[B]+=F*Zv[B*x+D&qd]}let l=(e?.142:.152)/Math.sqrt(c),h=n*Jn/44100,u=Math.exp(-1/((e?.036:.021)*44100)),d=Math.exp(-1/((e?.105:.084)*44100)),f=Math.round(44100*(e?.46:.39)),g=Yr*(e?5.55:4.9)/44100,_=e?.011:.0045,m=1,p=1,M=0,A=0,S=0,E=0,T=0;for(let x=0;x<r.length;x++){let b=Math.sin(x*g),F=b*Math.min(1,x/9200);A+=.39*(t()-A),S+=.09*(A-S),E+=.0013*(A-E);let P=M|0,D=P+1&qd,B=M-P,U=i[P]+B*(i[D]-i[P]),C=s[P]+B*(s[D]-s[P]);T+=.035*(A-S-T);let O=e?(.92+.1*b+.19*m+E*2.7)*p:(.88+.12*b+1.6*m)*p,k=(A-S)*(e?.075+.35*m:.081+.48*m)+T*(e?.08:.36),L=(1-m)*p*(1+.062*F+.57*E);r[x]=L*(l*(U+O*C)+k),M+=h*(1+_*F-(e?.022:.032)*m+.045*E),M>=Jn&&(M-=Jn),m*=u,x>f&&(p*=d)}return r}var qr={0:{file:"metal",seconds:2.7,roots:[52,59,60,63,64,66,67,69,71,72,75]},1:{file:"piano",seconds:3.2,roots:[46,48,50,52,54,56,58,60,62,64,66,68,70,72]},2:{file:"violin",seconds:1.8,roots:[55,57,60,64,67,69,72]},3:{file:"flute",seconds:1.76,roots:[64,69,72,76,81,84,88]}};async function Kv(n,e){let t=new AbortController,i=setTimeout(()=>t.abort(),e);try{let s=window.embedded?.["audio/"+n.file+".mp3"]||"assets/audio/"+n.file+".mp3",r=await fetch(s,{signal:t.signal});if(!r.ok)return!1;let a=await r.arrayBuffer(),o=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=await new o(1,1,44100).decodeAudioData(a),l=Math.round(n.seconds*44100)*n.roots.length;return c.sampleRate!==44100||c.length<l-512||c.length>l+4096?!1:(n.data=c.getChannelData(0).subarray(c.length>=l+1105?1105:0),!0)}catch{return!1}finally{clearTimeout(i)}}function th(n,e=9e3){if(!qr[n])return Promise.resolve(!1);let t=qr[n];return t.loading||(t.loading=Kv(t,e).then(i=>(i||(t.loading=null),i))),t.loading}var $v={52:2.5,59:-3,60:-1,63:3,66:4,67:-4,71:-22,72:7};function Zd(n,e,t=!1){let{data:i,seconds:s,roots:r}=qr[e],a=r.reduce((f,g)=>Math.abs(n-f)<=Math.abs(n-g)?f:g),o=Math.round(44100*s),c=o*r.indexOf(a),l=e===2&&a===60?.16:t?($v[a]||0)/100:0,h=2**((n-a-l)/12),u=Math.min(o,i.length-c)-1,d=new Float32Array(Math.ceil(u/h));for(let f=0;f<d.length;f++){let g=f*h,_=Math.floor(g),m=i[c+_];d[f]=m+(g-_)*(i[c+_+1]-m)}return d}var $c=new Map;function nh(n,e=!1){if(!qr[0].data)return null;let t=e?n+128:n;return $c.has(t)||$c.set(t,Zd(n,0,e)),$c.get(t)}function Jd(n,e,t){let i=440*2**((n-69)/12),s=Yd(3731+n*397+t*233),r=qr[t]?.data,a=r?Zd(n,t):t===1?Yv(i,e,s):Jv(i,t===2,s);if(r&&(t===1||t===2)){let c=0;for(let l=0;l<a.length;l++)c+=.34*(a[l]-c),a[l]=(.71*c+.29*a[l])*(t===1?.75+.25*Math.min(l/1320,1):1)}let o=e?(e%2?-1:1)*.12*Math.sin((Math.ceil(e/2)-.5)*Math.PI/4):0;return jc(a,o,r?.46:t===1?.81:.91)}var jo=0,Qc=1,Xr=2,is=3,ss=4,Qo=5,Ks=6,jv=[.58,.44,.106,.315,.38,.245,.164];function Kd(n){let e=eh(jv[n]),t=Yd(93617+n*2713);if(n===jo){let g=0,_=0,m=1,p=1,M=1,A=Math.exp(-1/(.134*44100)),S=Math.exp(-1/(.023*44100)),E=Math.exp(-1/(.003*44100));for(let T=0;T<e.length;T++){let x=Math.sin(g);_+=.51*(t()-_),e[T]=Math.min(1,T/18)*(.39*m*x*(1+.35*m*Math.cos(g))+.102*_*M),g+=Yr/44100*(51+83*p+173*M),m*=A,p*=S,M*=E}return jc(e,0,0)}if(n===Qc)Ri(e,198,.23,.084,6e-4),Ri(e,324,.138,.047,5e-4),Ri(e,508,.061,.025,4e-4);else if(n===Qo)Ri(e,438,.166,.043,3e-4),Ri(e,834,.152,.036,2e-4),Ri(e,1578,.08,.019,1e-4);else if(n===is||n===Xr)for(let g of[3287,4739,6323,7828,8977,10687])Ri(e,g,.016,n===is?.055:.014,47e-5,t()*Math.PI);let i=n===Xr||n===is||n===Ks,s=[0,.071,.015,.059,.069,.009,.03][n],r=[0,.48,.33,.31,.77,.35,.37][n],a=n===Ks?290:n===is?80:15,o=Math.exp(-1/(s*44100)),c=Math.exp(-1/(.0036*44100)),l=1,h=0,u=0,d=0;for(let g=0;g<e.length;g++){let _=t();h+=(i?.55:.12)*(_-h),u+=(n===ss?.3:.64)*(_-u),n===ss&&(g===411||g===943||g===1405)&&(l=1),n===Ks&&t()>.976&&(d=.5+.4*t());let m=n===Ks?(_-h)*(.35+d):i?_-h:u-h;d*=.965,e[g]+=m*r*l*Math.min(1,g/a),l*=n===ss&&g<1405?c:o}let f=[0,.012,-.09,-.09,.035,.125,.14][n];return jc(e,f,n===ss?.71:i?.12:.35)}function $d(n){if(![1,2,3].includes(n))return[];let e=[],t=[0,68,158,427][n];function i(s,r,a=0){for(let[o,c]of r){let l=2048*o+(o%2?t:0)+a;e.push([l,s,c])}}return n===1?(i(jo,[[0,.95],[4,.88],[8,.94],[12,.87],[16,.95],[20,.87],[24,.94],[28,.88]]),i(ss,[[4,.72],[12,.78],[20,.72],[28,.82]],42),i(is,[[2,.68],[6,.63],[10,.72],[14,.61],[18,.7],[22,.64],[26,.74],[30,.66]]),i(Xr,[[1,.29],[5,.32],[9,.28],[11,.34],[15,.47],[17,.29],[21,.32],[25,.27],[29,.36],[31,.44]],-18),i(Qo,[[7,.34],[13,.42],[23,.36],[27,.39]],16),i(Ks,[[3,.31],[7,.41],[11,.34],[15,.48],[19,.35],[23,.39],[27,.36],[31,.54]],34)):n===2?(i(jo,[[0,.98],[3,.68],[6,.83],[10,.94],[16,.98],[19,.71],[22,.84],[24,.76],[26,.91]]),i(Qc,[[4,.84],[7,.24],[9,.31],[12,.89],[15,.25],[20,.87],[23,.27],[28,.91],[30,.43],[31,.28]],62),i(ss,[[12,.36],[28,.47]],96),i(Xr,[[0,.58],[2,.45],[4,.47],[5,.27],[6,.54],[8,.48],[10,.6],[12,.44],[13,.26],[16,.57],[18,.44],[20,.51],[21,.29],[24,.61],[26,.45],[27,.33],[28,.41],[30,.56]]),i(is,[[14,.59],[22,.57]],-21),i(Qo,[[11,.29],[17,.31],[25,.37]],28)):(i(jo,[[0,.96],[7,.87],[10,.94],[16,.97],[19,.77],[23,.85],[26,.92]]),i(ss,[[4,.81],[12,.87],[20,.82],[28,.89]],32),i(Qc,[[4,.44],[9,.21],[12,.45],[20,.43],[25,.24],[28,.46],[31,.26]]),i(Xr,[[1,.55],[3,.37],[5,.49],[6,.39],[9,.61],[11,.33],[13,.53],[15,.38],[17,.57],[19,.32],[21,.49],[22,.42],[25,.58],[27,.34],[29,.51],[31,.37]],-26),i(is,[[2,.47],[14,.61],[18,.48],[30,.63]]),i(Qo,[[3,.44],[8,.48],[11,.38],[15,.46],[17,.29],[24,.49],[27,.42]],19),i(Ks,[[5,.36],[7,.53],[11,.44],[13,.36],[21,.39],[23,.48],[29,.52]],47)),e.sort((s,r)=>s[0]-r[0])}var Qv=44100;function e_(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function jd(n,e,t,i){let s=Qv,r=s*4,a=440*2**((n-69)/12),o=e_(8321+n),c=new Float32Array(r),l=nh(n,!!i);function h(g,_,m,p){let M=Math.exp(-1/(s*m)),A=Yr*g/s,S=2*M*Math.cos(A),E=M*M,T=Math.exp(-1/(s*p)),x=0,b=-_*Math.sin(A)/M,F=1,P=Math.min(r,Math.ceil(8*s*m));for(let D=0;D<P;D++){c[D]+=x*(1-F);let B=x*S-b*E;b=x,x=B,F*=T}}let u=(.76-.18*((n-52)/24))*(i?.decay??1);h(a,.237,u,.003),h(a+.69,.044,u*.88,.014),h(2.001*a,.089,u*.64,.0018),h(2*a-1.94,.031,u*.8,.009),h(3.003*a,.07,u*.43,.0012),h(329.63,.011,.23,.015),h(2.996*a,.017,u*.49,.006),h(4.21*a,.029,.079,5e-4),h(5.43*a,.024,.044,6e-4),h(7.12*a,.018,.031,45e-5),h(99,e?.035:.083,.105,.001),h(a*1.013,.065,.038,.001);let d=0;for(let g=0;g<1800;g++)d=.74*d+.26*(o()-.5),c[g]+=d*.27*Math.exp(-g/280)*Math.min(g/15,1);if(i){h(a*2.0027,i.octave,u*.85,.009),h(a*3.0012,i.twelfth,u*.62,.006),h(a*1.0019,i.halo,u*1.06,.021);let g=1-Math.exp(-2*Math.PI*i.cutoff/s),_=Math.exp(-1/(s*i.damping)),m=1,p=0;for(let M=0;M<r;M++){let A=l?c[M]*i.resonance+(l[M]||0)*i.attack:c[M];p+=g*(A-p),c[M]=p*m,m*=_}}else if(l)for(let g=0;g<r;g++)c[g]=c[g]*.18+(l[g]||0)*.89;let f=[-1,1].map(g=>{let _=new Float32Array(r),m=.9+g*t*.23,p=1059+g*137,M=1758-g*281,A=3443+g*184;for(let S=0;S<r;S++){let E=(S>=p?c[S-p]*.135:0)-(S>=M?c[S-M]*.078:0)+(S>=A?.156*_[S-A]:0);_[S]=(m*c[S]+(i?.room??1)*E)*Math.min(1,(r-S)/2250)}return _});if(i){let g=Math.round(s*.6),_=0,m=0;for(let A=0;A<g;A++){let S=f[0][A],E=f[1][A];_+=(S*S+E*E)*.5,m=Math.max(m,Math.abs(S),Math.abs(E))}let p=i.level*2**((52-n)/94),M=Math.min(.87/Math.max(m,.01),1.6,(p/Math.sqrt(_/g+1e-10))**.81);for(let A of f)for(let S=0;S<A.length;S++)A[S]*=M}return f}var ih=new Map,rt,sh,rh,el,rs,hi=new Map;function Qd(){return(!rt||rt.state==="closed")&&!ef()?null:(rt.state!=="running"&&rt.resume().catch(()=>{}),rt)}function ef(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;try{rt=new n({latencyHint:"interactive"})}catch{return!1}hi.clear(),rs=null;let e=rt.sampleRate;sh=rt.createBuffer(1,Math.ceil(e*.115),e);let t=sh.getChannelData(0),i=1-Math.exp(-16500/e),s=1-Math.exp(-3700/e),r=0,a=0;for(let c=0;c<t.length;c++){let l=c/e;r+=(Math.random()*2-1-r)*i,a+=(r-a)*s,t[c]=Math.min(1,l*1700)*(1.2*(r+1.1*a)*Math.exp(-l*108)+.65*Math.sin(2*Math.PI*92*l+1.8*(1-Math.exp(-l*440)))*Math.exp(-l*65)+.36*Math.sin(2*Math.PI*395*l)*Math.exp(-l*92))}rh=rt.createBuffer(2,Math.ceil(e*1.2),e);let o=1-Math.exp(-14e3/e);for(let c=0;c<2;c++){let l=rh.getChannelData(c),h=0;for(let u=Math.floor(e*.016);u<l.length;u++){let d=u/e-.016;h+=(Math.random()*2-1-h)*o,l[u]=h*Math.min(1,d*55)*Math.exp(-6*d)}}return el=rt.createWaveShaper(),el.curve=Float32Array.from({length:2049},(c,l)=>.94*Math.tanh(1.3*(l/1024-1))),el.connect(rt.destination),!0}function t_(){let n=rt.createGain(),e=rt.createGain(),t=rt.createGain(),i=rt.createConvolver();return i.buffer=rh,e.gain.value=.36,n.connect(t).connect(el),n.connect(i).connect(e).connect(t),{input:n,output:t}}function ah(n){let e=hi.get(n);if(!e)return;let t=rt.currentTime;e.gain.setTargetAtTime(0,t,.006);for(let i of e.nodes)i.stop(t+.04);hi.delete(n)}function oh(){if(!rs)return;for(let e of hi.keys())ah(e);let n=rs;rs=null,n.output.gain.setTargetAtTime(0,rt.currentTime,.005),setTimeout(()=>{n.input.disconnect(),n.output.disconnect()},65)}function tf(n,e=.8,t=0){if(!Number.isFinite(n)||n<0||n>127||!(e>0)||(!rt||rt.state==="closed")&&!ef())return;rt.state!=="running"&&rt.resume().catch(()=>{}),rs||(rs=t_()),ah(n),hi.size>=12&&ah(hi.keys().next().value);let i=Math.min(e,1),s=440*2**((n-69)/12),r=rt.currentTime+.003,a=(260/s)**.25,o=(.42+.65*i)*(.86+Math.random()*.28),c=rt.createGain(),l=rt.createStereoPanner();l.pan.value=.52*Math.max(-1,Math.min(1,t||0)),c.gain.value=.3*i*a**.45,c.connect(l).connect(rs.input);let h=new Set;hi.set(n,{gain:c.gain,nodes:h});let u=nh(n),d=u?.19:1;function f(m,p,M,A){let S=rt.createGain();S.gain.setValueAtTime(0,r).linearRampToValueAtTime(p,r+M).exponentialRampToValueAtTime(p*3e-4,r+A),m.connect(S).connect(c),h.add(m),m.onended=()=>{h.delete(m),h.size||(l.disconnect(),hi.get(n)?.nodes===h&&hi.delete(n))},m.start(r),m.stop(r+A+.002)}let g=rt.createBufferSource();if(g.buffer=sh,g.playbackRate.value=.95+Math.random()*.1,f(g,1.25*o*d,3e-4,.48),u){if(!ih.has(n)){let M=rt.createBuffer(1,u.length,44100);M.getChannelData(0).set(u),ih.set(n,M)}let m=rt.createBufferSource(),p=rt.createGain();m.buffer=ih.get(n),p.gain.value=2.28,m.connect(p).connect(c),h.add(m),m.onended=()=>{h.delete(m),p.disconnect()},m.start(r)}function _(m,p,M,A,S=1){if(m>rt.sampleRate*.45)return;let E=rt.createOscillator();E.frequency.setValueAtTime(m*(1+S*i*.016),r).setTargetAtTime(m,r,.011),f(E,p*d,M,A*a)}_(s,1,.009,4.65),_(s+1.56,.26,.029,3.6,-.4),_(s*2.001,.52*o,.003,3.1),_(s*2.001-2.75,.21*o,.016,2.42,-.2),_(s*2.998,.35*o,.002,1.94),_(s*1.57,.23*o,.0019,.16,5),_(329.63,.112*o,.016,1.28,0),_(s*4.12,.25*o,.0011,.59,.4),_(s*5.79,.14*o,.001,.4,.3),_(s*7.24,.09*o,.001,.25,.3)}var lh={fr:{title:"Pranarta \u2014 Handpan et massage cr\xE2nien \xE0 Ibiza",nav:["Accueil","Concerts & DJ sets","Massage cr\xE2nien","Ma musique","Tom Van Geem","Design web","Contact"],tag:"Massage cr\xE2nien",scroll:"D\xE9filer pour explorer",up:"Retour au d\xE9but",contact:"Contact",listen:"\xC9couter",stop:"Pause",nexttrack:"Morceau suivant",back:"Pr\xE9c\xE9dent",next:"Suivant",close:"Fermer",language:"Langue",chapters:"Chapitres",tuning:"Mi Romanian Hijaz",h1:"Le <em>handpan</em>",p1:"Touchez le m\xE9tal pour jouer. Faites-le tourner du bout des doigts ou affichez les notes pour glisser de l\u2019une \xE0 l\u2019autre.",demo:"\xC9couter une m\xE9lodie",enddemo:"Arr\xEAter",names:"Voir les notes",hide:"Masquer les notes",sub2:"L\u2019artiste  &nbsp; / &nbsp;  Ibiza",p2:"Je suis Tom, le musicien derri\xE8re Pranarta. \xC0 Ibiza, je partage mon temps entre le handpan, la sc\xE8ne et le massage. Je donne aussi des cours \xE0 ceux qui veulent poser leurs mains sur le m\xE9tal pour la premi\xE8re fois.",concert:"Ma musique",gallery:"En images",sub3:"Trois extraits",h3:"Ma <em>musique</em>",booklive:"Inviter Pranarta",sub4:"Ibiza &nbsp; / &nbsp; 60 min",p4:"Pendant une heure, je masse le cuir chevelu, le visage, la nuque et les \xE9paules. \xC0 Ibiza, je propose des s\xE9ances priv\xE9es en villa et des massages lors de retraites.",booktouch:"R\xE9server un massage",sub5:"Cr\xE9ation num\xE9rique",h5:"Design <em>web</em>",p5:"Je cr\xE9e des sites pour les artistes et les lieux qui les accueillent. Ici, vous pouvez s\xE9parer l\u2019image, la lumi\xE8re et les lettres, puis les r\xE9unir d\u2019un geste.",bookweb:"Cr\xE9er mon site",layers:"Assembler le site",separate:"S\xE9parer les plans",h6:"Cr\xE9ons <em>ensemble.</em>",p6:"Pour un massage cr\xE2nien, un concert, un cours de handpan ou un projet web, \xE9crivez-moi. Une date, un lieu ou une premi\xE8re id\xE9e suffisent.",talk:"\xC9crire \xE0 Tom",topic:"Votre projet",live:"Concert ou DJ set",lessons:"Cours de handpan",web:"Cr\xE9ation de site web",other:"Autre demande",message:"Votre message",copy:"Copier",copied:"Copi\xE9",prefill:{live:"Bonjour Tom, j\u2019aimerais vous inviter \xE0 jouer pour un \xE9v\xE9nement.",touch:"Bonjour Tom, j\u2019aimerais r\xE9server un massage cr\xE2nien The Emerald Touch \xE0 Ibiza. Quelles sont vos disponibilit\xE9s ?",web:"Bonjour Tom, j\u2019aimerais vous parler de la cr\xE9ation de mon site.",lessons:"Bonjour Tom, j\u2019aimerais prendre des cours de handpan.",other:"Bonjour Tom, ",combined:"Bonjour Tom, j\u2019aimerais associer le handpan et le massage cr\xE2nien lors de mon s\xE9jour \xE0 Ibiza. Pouvons-nous en parler ?"},galleryNames:["Handpan et \xE9lectronique","The Emerald Touch, \xE0 Ibiza","Massage cr\xE2nien en s\xE9ance priv\xE9e","Concert au coucher du soleil","Au c\u0153ur du public","Concert aux bougies","Face \xE0 Es Vedr\xE0"],interactive:"Handpan interactif",make:"Studio de boucles",playName:"Jouer du handpan",openStudio:"Cr\xE9er une boucle",massageTitle:"Massage <em>cr\xE2nien</em>",details:"La s\xE9ance",sessionTitle:"La <em>s\xE9ance</em>",method:"Le geste",methodCopy:"Depuis plus de quinze ans, j\u2019affine ce massage inspir\xE9 des points de pression tha\xEFs. J\u2019alterne des pressions pr\xE9cises et des mouvements lents, selon votre respiration.",setting:"Une heure \xE0 Ibiza",settingCopy:"En s\xE9ance individuelle, en villa ou lors d\u2019une retraite, je prends le temps de vous \xE9couter et d\u2019adapter la pression \xE0 chaque zone.",combined:"Handpan et massage",combinedCopy:"Si vous le souhaitez, je joue quelques notes de handpan avant de commencer. Je laisse la derni\xE8re note s\u2019\xE9teindre avant de poser mes mains.",addsound:"Avec le handpan",touchTopic:"Massage cr\xE2nien \xB7 The Emerald Touch",liveLabel:"Handpan live",liveName:"Concerts & DJ sets",design:"Design web",sample:"\xC9couter",sets:[{name:"Concert",title:"Concert <em>acoustique</em>",copy:"J\u2019aime jouer au milieu du public. On entend le bout des doigts sur l\u2019acier, la note qui s\u2019ouvre et sa derni\xE8re vibration dans le silence.",request:"Bonjour Tom, j\u2019aimerais organiser un concert acoustique de handpan. Quelles sont vos disponibilit\xE9s ?",track:0},{name:"Retraite",title:"Voyage <em>sonore</em>",copy:"Pour les retraites \xE0 Ibiza, je joue au rythme du groupe. Quelques notes de handpan ouvrent la s\xE9ance. Je laisse ensuite les r\xE9sonances se rejoindre et s\u2019\xE9teindre.",request:"Bonjour Tom, j\u2019organise une retraite \xE0 Ibiza et j\u2019aimerais vous inviter pour un voyage sonore. Pouvons-nous en parler ?",track:1},{name:"DJ set",title:"DJ set <em>live</em>",copy:"Au coucher du soleil, je fais entrer le handpan dans le mix. Je joue sur les boucles, j\u2019\xE9coute la piste et je laisse la danse donner le tempo.",request:"Bonjour Tom, j\u2019aimerais vous inviter pour un DJ set avec handpan en direct. Quelles sont vos disponibilit\xE9s ?",track:2}],pause:"Pause",menu:"Menu"},en:{title:"Pranarta \u2014 Handpan and head massage in Ibiza",nav:["Home","Concerts & DJ sets","Head massage","Music","Tom Van Geem","Web design","Contact"],tag:"Head massage",scroll:"Scroll to explore",up:"Back to the top",contact:"Contact",listen:"Listen",stop:"Pause",nexttrack:"Next track",back:"Previous",next:"Next",close:"Close",language:"Language",chapters:"Chapters",tuning:"E Romanian Hijaz",h1:"The <em>handpan</em>",p1:"Tap the steel to play. Drag to turn it, or reveal the notes and glide from one to the next.",demo:"Hear a melody",enddemo:"Stop",names:"Show notes",hide:"Hide notes",sub2:"The artist  &nbsp; / &nbsp;  Ibiza",p2:"I\u2019m Tom, the musician behind Pranarta. In Ibiza I divide my time between the handpan, live shows and massage. I also teach people who are touching the steel for the very first time.",concert:"My music",gallery:"Gallery",sub3:"Three excerpts",h3:"My <em>music</em>",booklive:"Book Pranarta",sub4:"Ibiza &nbsp; / &nbsp; 60 min",p4:"For one hour, I massage your scalp, face, neck and shoulders. I offer private sessions in Ibiza and visit villas and retreats across the island.",booktouch:"Book a massage",sub5:"Digital design",h5:"Web <em>design</em>",p5:"I build websites for artists and the places that host them. Here you can pull apart the photograph, the light and the lettering, then bring them together in one gesture.",bookweb:"Plan my website",layers:"Assemble the site",separate:"Separate the layers",h6:"Let\u2019s <em>create.</em>",p6:"Write to me about a head massage, concert, handpan lesson or website. A date, a place or a first idea is enough.",talk:"Write to Tom",topic:"Your project",live:"Concert or DJ set",lessons:"Handpan lessons",web:"Web design",other:"Other enquiry",message:"Your message",copy:"Copy",copied:"Copied",prefill:{live:"Hi Tom, I\u2019d like to invite you to play at an event.",touch:"Hi Tom, I\u2019d like to book an Emerald Touch head massage in Ibiza. When are you available?",web:"Hi Tom, I\u2019d like to discuss a website project.",lessons:"Hi Tom, I\u2019m interested in handpan lessons.",other:"Hi Tom, ",combined:"Hi Tom, I\u2019m interested in combining live handpan and a head massage in Ibiza. Could we talk?"},galleryNames:["Handpan and electronics","The Emerald Touch in Ibiza","A private head massage","Sunset concert","In the crowd","Candlelight concert","Facing Es Vedr\xE0"],interactive:"Interactive handpan",make:"Loop studio",playName:"Play the handpan",openStudio:"Create a loop",massageTitle:"Head <em>massage</em>",details:"The session",sessionTitle:"The <em>session</em>",method:"The touch",methodCopy:"I\u2019ve spent more than fifteen years refining this massage, inspired by Thai pressure point techniques. I alternate precise pressure with slow movements that follow your breath.",setting:"An hour in Ibiza",settingCopy:"In a private session, at your villa or on retreat, I take time to listen and adjust the pressure to each area.",combined:"Handpan and massage",combinedCopy:"If you like, I can play a few notes on the handpan first. I let the last note fade into silence before placing my hands.",addsound:"Include handpan",touchTopic:"Head massage \xB7 The Emerald Touch",liveLabel:"Live handpan",liveName:"Concerts & DJ sets",design:"Web design",sample:"Listen",sets:[{name:"Concert",title:"Acoustic <em>concert</em>",copy:"I love playing in the middle of the audience. You can hear fingertips meet the steel and follow one note until the last trace of it fades away.",request:"Hi Tom, I\u2019d like to host an acoustic handpan concert. When are you available?",track:0},{name:"Retreat",title:"Sound <em>journey</em>",copy:"At retreats in Ibiza, I follow the rhythm of the group. A few handpan notes open the session. Then I let their overtones meet and fall away.",request:"Hi Tom, I\u2019m planning a retreat in Ibiza and would love to have you play a sound journey. Can we talk?",track:1},{name:"DJ set",title:"Live <em>DJ set</em>",copy:"As the sun goes down I bring the handpan into the mix. I play over loops, listen to the floor and let the dancers set the pace.",request:"Hi Tom, I\u2019d love to invite you to play a DJ set with live handpan. When are you available?",track:2}],pause:"Pause",menu:"Menu"},es:{title:"Pranarta \u2014 Handpan y masaje craneal en Ibiza",nav:["Inicio","Conciertos y DJ sets","Masaje craneal","Mi m\xFAsica","Tom Van Geem","Dise\xF1o web","Contacto"],tag:"Masaje craneal",scroll:"Desliza para explorar",up:"Volver al inicio",contact:"Contacto",listen:"Escuchar",stop:"Pausa",nexttrack:"Siguiente tema",back:"Anterior",next:"Siguiente",close:"Cerrar",language:"Idioma",chapters:"Cap\xEDtulos",tuning:"Mi Romanian Hijaz",h1:"El <em>handpan</em>",p1:"Toca el metal para hacer sonar las notas. Arrastra para girar el handpan o muestra las notas y desliza el dedo para enlazarlas.",demo:"Escuchar una melod\xEDa",enddemo:"Parar",names:"Ver notas",hide:"Ocultar notas",sub2:"El artista  &nbsp; / &nbsp;  Ibiza",p2:"Soy Tom, el m\xFAsico detr\xE1s de Pranarta. En Ibiza reparto mi tiempo entre el handpan, los escenarios y el masaje. Tambi\xE9n doy clases a quienes quieren tocar el instrumento por primera vez.",concert:"Mi m\xFAsica",gallery:"Galer\xEDa",sub3:"Tres fragmentos",h3:"Mi <em>m\xFAsica</em>",booklive:"Invitar a Pranarta",sub4:"Ibiza &nbsp; / &nbsp; 60 min",p4:"Durante una hora masajeo el cuero cabelludo, el rostro, la nuca y los hombros. Ofrezco sesiones privadas en Ibiza y me desplazo a villas y retiros.",booktouch:"Reservar masaje",sub5:"Creaci\xF3n digital",h5:"Dise\xF1o <em>web</em>",p5:"Creo p\xE1ginas para artistas y para los espacios que los acogen. Aqu\xED puedes separar la imagen, la luz y las letras, y volver a unirlas con un gesto.",bookweb:"Crear mi web",layers:"Montar la web",separate:"Separar las capas",h6:"Creemos <em>juntos.</em>",p6:"Escr\xEDbeme para un masaje craneal, un concierto, una clase de handpan o una web. Basta con una fecha, un lugar o una primera idea.",talk:"Escribir a Tom",topic:"Tu proyecto",live:"Concierto o sesi\xF3n de DJ",lessons:"Clases de handpan",web:"Dise\xF1o web",other:"Otra consulta",message:"Tu mensaje",copy:"Copiar",copied:"Copiado",prefill:{live:"Hola Tom, me gustar\xEDa invitarte a tocar en un evento.",touch:"Hola Tom, me gustar\xEDa reservar un masaje craneal The Emerald Touch en Ibiza. \xBFQu\xE9 disponibilidad tienes?",web:"Hola Tom, me gustar\xEDa hablar contigo sobre el dise\xF1o de mi web.",lessons:"Hola Tom, me interesan las clases de handpan.",other:"Hola Tom, ",combined:"Hola Tom, me interesa combinar el handpan en directo con un masaje craneal en Ibiza. \xBFPodemos hablar?"},galleryNames:["Handpan y electr\xF3nica","The Emerald Touch en Ibiza","Masaje craneal en sesi\xF3n privada","Concierto al atardecer","Entre el p\xFAblico","A la luz de las velas","Frente a Es Vedr\xE0"],interactive:"Handpan interactivo",make:"Estudio de bucles",playName:"Tocar el handpan",openStudio:"Crear un bucle",massageTitle:"Masaje <em>craneal</em>",details:"La sesi\xF3n",sessionTitle:"La <em>sesi\xF3n</em>",method:"El tacto",methodCopy:"Llevo m\xE1s de quince a\xF1os perfeccionando este masaje inspirado en los puntos de presi\xF3n tailandeses. Alterno presiones precisas y movimientos lentos al ritmo de tu respiraci\xF3n.",setting:"Una hora en Ibiza",settingCopy:"En una sesi\xF3n privada, en tu villa o en un retiro, dedico tiempo a escucharte y adapto la presi\xF3n a cada zona.",combined:"Handpan y masaje",combinedCopy:"Si te apetece, puedo tocar unas notas de handpan antes de empezar. Dejo que la \xFAltima se apague antes de posar las manos.",addsound:"Con el handpan",touchTopic:"Masaje craneal \xB7 The Emerald Touch",liveLabel:"Handpan en vivo",liveName:"Conciertos y DJ sets",design:"Dise\xF1o web",sample:"Escuchar",sets:[{name:"Concierto",title:"Concierto <em>ac\xFAstico</em>",copy:"Me gusta tocar en medio del p\xFAblico. Se oye el roce de los dedos sobre el acero, c\xF3mo se abre la nota y su \xFAltima vibraci\xF3n en el silencio.",request:"Hola Tom, me gustar\xEDa organizar un concierto ac\xFAstico de handpan. \xBFQu\xE9 disponibilidad tienes?",track:0},{name:"Retiro",title:"Viaje <em>sonoro</em>",copy:"En los retiros en Ibiza, toco al ritmo del grupo. Abro la sesi\xF3n con unas notas de handpan y dejo que las resonancias se encuentren y se apaguen.",request:"Hola Tom, estoy organizando un retiro en Ibiza y me gustar\xEDa contar contigo para un viaje sonoro. \xBFPodemos hablar?",track:1},{name:"DJ set",title:"DJ set <em>en vivo</em>",copy:"Al caer el sol, incorporo el handpan a la mezcla. Toco sobre los bucles, escucho a la gente y dejo que la pista marque el ritmo.",request:"Hola Tom, me gustar\xEDa invitarte a tocar un DJ set con handpan en directo. \xBFQu\xE9 disponibilidad tienes?",track:2}],pause:"Pausa",menu:"Men\xFA"}};var Pi=(n,e)=>Number.isInteger(n)&&n>=0&&n<e,nf=n=>Number.isInteger(n)?Math.min(160,Math.max(50,n)):88,il=n=>Math.floor(n/13),Zr=n=>n===1||n===4||n===8?n:2,ch=(n,e)=>Math.round(n/4096)%e,hh=(n,e)=>n-e;function nl(n,e){return Pi(e,4)&&Array.isArray(n?.bars)?Zr(n.bars[e]):2}function Fn(n){return nl(n,0)}function n_(n,e){let t=new Set;if(Array.isArray(n)){for(let i of n)if(Pi(i,e*32768*13)&&t.add(i),t.size===192)break}return[...t].sort(hh)}function $s(n){let e=Zr(n?.bars?.[0]),t=Array.from({length:4},(s,r)=>n_(n?.tracks?.[r],8)),i=t.map((s,r)=>{let a={};for(let o of s){let c=n?.levels?.[r]?.[o];Number.isFinite(c)&&c>=.18&&c<=1.2&&(a[o]=c)}return a});return{bpm:nf(n?.bpm),beat:Pi(n?.beat,4)?n.beat:0,bars:Array(4).fill(e),muted:Array.from({length:4},(s,r)=>n?.muted?.[r]===!0),tracks:t,levels:i}}function sf(n,e=2){let t=Zr(e)*8,i=Array(t).fill(0);for(let s of n)Pi(s,t*4096*13)&&(i[ch(il(s),t)]|=1<<s%13);return i}function rf(n,e,t,i=2){let s=Zr(i)*8;if(!Pi(e,s)||!Pi(t,13))return n.slice();let r=n.filter(a=>a>=s*4096*13||a%13!==t||ch(il(a),s)!==e);return r.length===n.length&&r.length<192&&(r.push(e*4096*13+t),r.sort(hh)),r}function af(n,e,t,i,s=2){let r=Zr(s)*32768;if(n.length>=192||!Pi(t,13)||!Number.isFinite(e)||e<0||e>=r)return n.slice();let a=i?ch(e,r/4096)*4096:Math.round(e)%r;for(let o of n){if(o>=r*13||o%13!==t)continue;let c=Math.abs(a-il(o));if(Math.min(c,r-c)<4096/16)return n.slice()}return[...n,a*13+t].sort(hh)}function of(n,e,t=n.muted||[]){let i=[],s=Fn(n,t)*32768;if(n.tracks.forEach((r,a)=>{if(t[a])return;let o=nl(n,a)*32768;for(let c of r)if(Pi(c,o*13))for(let l=il(c);l<s;l+=o)i.push([l,a,c%13,n.levels?.[a]?.[c]??1])}),!t[4]&&n.beat)for(let[r,a,o]of e(n.beat))for(let c=r;c<s;c+=65536)i.push([c,4,a,o]);return i.sort((r,a)=>r[0]-a[0])}function tl(n,e,t,i,s,r,a=i.length){let o=n.length;for(let c=0;c<a;c++)n[t]+=i[c]*r,e[t]+=s[c]*r,++t===o&&(t=0)}function i_(n,e,t){let i=new Map,s=n.length;for(let o of t.values()){let c=o.offsets.join(",");i.has(c)||i.set(c,[]),i.get(c).push(o)}let r,a;for(let o of i.values()){let{offsets:c}=o[0];if(c.length===1||o.length<8){for(let h of o)for(let u of c)tl(n,e,(h.at+u)%s,h.l,h.r,h.gain);continue}r??=new Float32Array(s),a??=new Float32Array(s);let l=0;for(let h of o)tl(r,a,h.at,h.l,h.r,h.gain),l=Math.min(s,Math.max(l,h.at+h.l.length));for(let h of c)tl(n,e,h,r,a,1,l);r.fill(0,0,l),a.fill(0,0,l)}}function s_(n,e,t){let i=Fn(n,n.muted),s=i*32768,r=Math.round(44100*240*i/nf(n.bpm)),a=new Float32Array(r),o=new Float32Array(r),c=n.bars&&e.length>144?new Map:null;for(let[h,u,d,f]of e){let[g,_]=t(u,d),m=Math.round(h*r/s)%r;if(c&&nl(n,u)<i){let M=(h%(nl(n,u)*32768)*5+u)*13+d,A=c.get(M);if(!A){c.set(M,{at:m,l:g,r:_,gain:f,offsets:[0]});continue}if(A.l===g&&A.r===_&&A.gain===f){A.offsets.push((m-A.at+r)%r);continue}}tl(a,o,m,g,_,f)}c&&i_(a,o,c);let l=0;for(let h=0;h<r;h++)l=Math.max(l,Math.abs(a[h]),Math.abs(o[h]));return{left:a,right:o,peak:l}}function lf(n,e,t){let{left:i,right:s,peak:r}=s_(n,e,t),a=i.length,o=r?3e4/r:0,c=new DataView(new ArrayBuffer(44+4*a)),l=(d,f)=>{for(let g=0;g<f.length;g++)c.setUint8(d+g,f.charCodeAt(g))},h=(d,f)=>c.setUint32(d,f,!0),u=(d,f)=>c.setUint16(d,f,!0);l(0,"RIFF"),h(4,c.byteLength-8),l(8,"WAVEfmt "),h(16,16),u(20,1),u(22,2),h(24,44100),h(28,4*44100),u(32,4),u(34,16),l(36,"data"),h(40,4*a);for(let d=0;d<a;d++)c.setInt16(44+4*d,Math.round(i[d]*o),!0),c.setInt16(46+4*d,Math.round(s[d]*o),!0);return new Blob([c.buffer],{type:"audio/wav"})}var as=hn.map((n,e)=>e).sort((n,e)=>hn[n]-hn[e]),Jr=new Map,uh=new WeakMap;function cf(n,e){let t=n*16+e;if(!Jr.has(t)){let i;n===0?i=jd(hn[e],e,xt[e].x):n===4?i=Kd(e):i=Jd(hn[e]+(n===3?12:0),e,n);let s=[1.04,.49,.39,.39,.43][n];for(let r of i)for(let a=0;a<r.length;a++)r[a]*=s;Jr.set(t,i)}return Jr.get(t)}var dh,sl;function fh(){return sl||(sl=th(0).then(n=>{n?hn.forEach((e,t)=>Jr.delete(t)):sl=null})),sl}function ph(){return dh||(dh=Promise.all([fh(),...[1,2,3].map(async n=>{await th(n)&&hn.forEach((e,t)=>Jr.delete(n*16+t))})])),dh}var Ii=n=>of(n,$d,n.muted),hf=n=>lf(n,Ii(n),cf),rl=(n,e)=>(n%e+e)%e;function uf(n){let e,t,i,s,r,a=[],o,c,l=0,h=!1,u=0,d=0,f=[],g=-1,_=new Set,m=new Map;function p(){let U=Qd();return U?(e!==U&&(e=U,t=e.createWaveShaper(),t.curve=Float32Array.from({length:4097},(C,O)=>.94*Math.tanh((O/2048-1)*1.22)),t.connect(e.destination)),!0):!1}function M(U,C,O,k){let L=cf(U,C);if(!uh.has(L)){let te=e.createBuffer(2,L[0].length,44100);L.forEach((be,Le)=>te.getChannelData(Le).set(be)),uh.set(L,te)}let Y=e.createBufferSource(),V=e.createGain();Y.buffer=uh.get(L),V.gain.value=.84*O,Y.connect(V).connect(t);let J={src:Y,amp:V,t:k,track:U,key:C};_.add(J),Y.onended=()=>{_.delete(J),Y.disconnect(),V.disconnect()},Y.start(k)}function A(U=()=>!0){if(!e)return;let C=e.currentTime;for(let O of _)U(O)&&(O.amp.gain.setTargetAtTime(0,C,.009),O.src.stop(C+(O.t>C?0:.05)),_.delete(O))}function S(U,C,O=1){return p()?(M(U,C,O,e.currentTime+.002),!0):!1}function E(){return h?Math.max(0,(e.currentTime-l)/o):d}function T(){if(!h)return;let U=e.currentTime,C=U+.145,O=Math.max(u,U-.015);for(let k=Math.max(0,Math.floor((O-l)/o));k<=Math.floor((C-l)/o);k++)for(let[L,Y,V,J]of a){let te=l+o*(k+L/c);te<O-1e-7||te>=C-1e-7||(m.get(L*100+Y*16+V)||0)>te||(M(Y,V,J,te),f.push({t:te,track:Y,key:V,v:J}))}u=C}function x(){if(!h)return;let U=e.currentTime,C=rl(E(),1),O=[];for(;f.length&&f[0].t<=U+.006;)O.push(f.shift());let k=Math.floor(C*c/(32768/8));n(C,O,k!==g),g=k,s=requestAnimationFrame(x)}function b(U){r=U,c=32768*Fn(r),o=240*Fn(r)/r.bpm,a=Ii(r)}function F(U,C=!1){if(!p())return!1;clearInterval(i),cancelAnimationFrame(s),f=[],g=-1,m.clear(),b(U),h=!0;let O=C?rl(d,1):0;return l=e.currentTime+.022-o*O,u=e.currentTime+.022,T(),i=setInterval(T,35),x(),!0}function P(U){if(!h){b(U);return}let C=E(),O=e.currentTime,k=l,L=U.bpm===r.bpm&&Fn(U)===Fn(r)&&o===240*Fn(U)/U.bpm;b(U),A(Y=>Y.t>=O+.002||r.muted[Y.track]),f=f.filter(Y=>Y.t<O+.002),l=L?k:O-C*o,u=O+.002,T()}function D(U,C,O){let k=Math.floor(O/13),L=O%13;m.set(k*100+C*16+L,e.currentTime+.55*o/(Fn(U)*8)),b(U)}function B(U=!0){U?d=0:d=rl(E(),1),h=!1,clearInterval(i),cancelAnimationFrame(s),f=[],A(),n(d,[],!0)}return{unlock:p,playSingle:S,start:F,stop:B,update:P,record:D,nextTurn:()=>Math.floor(E())+1,elapsed:()=>E(),phase:()=>rl(E(),1),playing:()=>h,silenceTrack:U=>A(C=>C.track===U)}}var al={fr:{studio:"Le studio",names:["Handpan","Piano","Violon","Fl\xFBte"],download:"T\xE9l\xE9charger la boucle en WAV",grid:"Grille",keys:"Instrument",play:"Lecture",pause:"Pause",record:"Enregistrer",end:"Terminer",beat:["Sans rythme","House","Break","Bal\xE9ares"],ready:"Touchez le centre pour accentuer une note, le bord pour l\u2019adoucir. Glissez pour les encha\xEEner.",all:"Jouez avec la boucle. Coupez une piste pour la rejouer \xE0 votre fa\xE7on.",armed:"Jouez la premi\xE8re note pour lancer la boucle.",rolling:"Enregistrement en cours. Jouez vos notes, puis touchez Terminer.",more:"Choisissez un autre instrument pour ajouter une piste.",edit:"Touchez une case pour ajouter ou retirer une note.",mute:"Couper",unmute:"R\xE9activer",solo:"\xC9couter",undo:"Annuler la derni\xE8re action",clear:"Effacer la boucle",clearTrack:"Effacer la piste",snap:"Caler sur le tempo",demo:"D\xE9mo",noAudio:"Le son est indisponible sur ce navigateur.",saved:"Fichier WAV pr\xEAt.",unheard:"Activez une piste pour \xE9couter la boucle.",failed:"Le navigateur n\u2019a pas pu exporter le son.",local:"Cette boucle restera dans cet onglet.",full:"Piste pleine. Retirez une note ou changez de piste.",bar:"Mesure",bars:"Mesures",rhythm:"Rythme",prevBar:"Mesure pr\xE9c\xE9dente",nextBar:"Mesure suivante",slower:"Ralentir",faster:"Acc\xE9l\xE9rer",beyond:"Allongez la boucle pour retrouver les notes hors cadre.",keyHint:"Clavier  \xB7  Espace   1 \u2014 9   A Z E",beatWord:"temps",tap:"Jouer",live:"Dans la boucle"},en:{studio:"The studio",names:["Handpan","Piano","Violin","Flute"],download:"Download the loop as WAV",grid:"Grid",keys:"Instrument",play:"Play",pause:"Pause",record:"Record",end:"Finish",beat:["No beat","House","Break","Balearic"],ready:"Tap the centre for a stronger note, the edge for a softer one. Slide to play several notes.",all:"Play along. Mute one part to play it your way.",armed:"Play your first note to start the loop.",rolling:"Recording. Play your notes, then tap Finish.",more:"Choose another instrument to add a layer.",edit:"Tap a cell to add or remove a note.",mute:"Mute",unmute:"Unmute",solo:"Listen",undo:"Undo last change",clear:"Clear loop",clearTrack:"Clear track",snap:"Snap to beat",demo:"Demo",noAudio:"Audio is unavailable in this browser.",saved:"WAV file ready.",unheard:"Unmute a track to hear the loop.",failed:"This browser could not export the audio.",local:"The loop will stay in this tab.",full:"Track full. Remove a note or switch tracks.",bar:"Bar",bars:"Bars",rhythm:"Beat",prevBar:"Previous bar",nextBar:"Next bar",slower:"Slower",faster:"Faster",beyond:"Extend the loop to hear the remaining notes.",keyHint:"Keyboard  \xB7  Space   1 \u2014 9   Q W E",beatWord:"beat",tap:"Play",live:"In the loop"},es:{studio:"El estudio",names:["Handpan","Piano","Viol\xEDn","Flauta"],download:"Descargar el bucle en WAV",grid:"Cuadr\xEDcula",keys:"Instrumento",play:"Reproducir",pause:"Pausa",record:"Grabar",end:"Terminar",beat:["Sin ritmo","House","Break","Balear"],ready:"Toca el centro para acentuar la nota o el borde para suavizarla. Desliza el dedo para enlazarlas.",all:"Toca con el bucle. Silencia una pista para tocarla a tu manera.",armed:"Toca la primera nota para empezar el bucle.",rolling:"Grabando. Toca las notas y pulsa Terminar.",more:"Elige otro instrumento para a\xF1adir una pista.",edit:"Toca una casilla para a\xF1adir o quitar una nota.",mute:"Silenciar",unmute:"Activar",solo:"Escuchar",undo:"Deshacer el \xFAltimo cambio",clear:"Borrar el bucle",clearTrack:"Borrar pista",snap:"Ajustar al tempo",demo:"Demo",noAudio:"El sonido no est\xE1 disponible en este navegador.",saved:"Archivo WAV listo.",unheard:"Activa una pista para escuchar el bucle.",failed:"No se pudo exportar el sonido.",local:"El bucle se guardar\xE1 en esta pesta\xF1a.",full:"Pista llena. Borra una nota o cambia de pista.",bar:"Comp\xE1s",bars:"Compases",rhythm:"Ritmo",prevBar:"Comp\xE1s anterior",nextBar:"Comp\xE1s siguiente",slower:"M\xE1s lento",faster:"M\xE1s r\xE1pido",beyond:"Alarga el bucle para recuperar las notas restantes.",keyHint:"Teclado  \xB7  Espacio   1 \u2014 9   Q W E",beatWord:"tiempo",tap:"Tocar",live:"En el bucle"}};var df="pranarta.studio.v4.13",l_=["Space","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","KeyQ","KeyW","KeyE"],Ne=n=>document.querySelector(n),ol=(n,e)=>{n.setAttribute("aria-label",e),n.title=e},ll=n=>{let e=document.createElement("button");return e.className=n,e},Li=(n,e)=>n.setAttribute("aria-pressed",String(!!e)),ff=n=>JSON.parse(JSON.stringify(n)),pf=(n,e,t)=>Math.max(e,Math.min(n,t)),mf=n=>String(n).padStart(2,"0"),c_=n=>Math.round(1e3*n)/1e3;function h_(){let n=$s({bpm:86,bars:[4]}),e=(t,i)=>{for(let[s,r]of i){let a=Math.round(s*4096)*13+r;n.tracks[t].push(a);let o=s%4<.29;n.levels[t][a]=[o?1.06:s%1>.23?.73:.89,o?.71:.6,o?.8:.71,o?.79:.74][t]}};return e(0,[[0,0],[1.04,6],[1.98,3],[3.5,8],[4,2],[5.49,3],[7,6],[8,5],[9.52,4],[10,3],[11,2],[12.52,9],[14.08,2],[15.48,3],[16,0],[17.04,6],[19.02,3],[20,1],[21.5,8],[22,2],[23.53,3],[24,6],[25,8],[26.5,1],[28,7],[29.5,6],[31,8]]),e(1,[[4.04,0],[4.12,6],[6,3],[8.02,5],[8.11,3],[10.49,10],[14.5,9],[16.02,4],[16.12,2],[20.03,3],[22.5,1],[24.05,6],[24.14,8],[27.52,7]]),e(2,[[8.18,3],[12.08,4],[16.12,4],[20.04,2],[24.17,8],[28.13,7]]),e(3,[[12.32,5],[13.46,6],[14.44,4],[18.54,2],[19.65,8],[20.6,3],[26,6],[28.56,7]]),$s(n)}function gf({canvas:n,scene:e,noteName:t,onLeave:i}){let s=Ne("#studio"),r=Ne("#wheel"),a=Ne("#keys"),o=Ne("#editor"),c=Ne("#deck"),l=uf(Ce),h=al.fr,u=0,d=0,f=!1,g=!1,_=!0,m=!1,p=$s(),M=0,A=0,S=0,E=0,T=0,x=0,b=!1,F=[],P=new Map,D=n.parentElement,B=n.nextSibling,U=Ne("#hintStudio");try{let H=JSON.parse(localStorage.getItem(df));H?.format===1&&(p=$s(H.song),_=H.snap!==!1)}catch{}let C=()=>Fn(p),O=()=>{try{localStorage.setItem(df,JSON.stringify({format:1,song:p,snap:_}))}catch{}},k=()=>!p.beat&&!p.tracks.some(H=>H.length),L=()=>g?h.armed:f?h.rolling:m?h.edit:k()?h.ready:Ii(p).length?p.tracks.every(H=>H.length)?h.all:h.more:p.muted.some((H,ie)=>H&&p.tracks[ie].length)?h.unheard:h.beyond;function Y(H){clearTimeout(M),U.textContent=H||L(),H&&(M=setTimeout(()=>{U.textContent=L()},3100))}function V(){F.push(ff(p)),F.length>60&&F.shift()}function J(H,{back:ie=!0,reset:q=!1}={}){Ze(),ie&&V(),q&&l.stop(),H(),k()&&l.stop(),l.update(p),pt()}let te=H=>t(H,u===3?12:0),be=[0,1,2,3].map(H=>{let ie=document.createElement("div"),q=ll("instrument"),Te=ll("mute");return ie.className="track-row",ie.dataset.voice=H,q.innerHTML='<span class="album"></span><span class="instrument-name"></span><span class="score" aria-hidden="true"><i></i></span>',Te.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9h3l5-4v14l-5-4H4z"/><path class="audible" d="M15.5 9c2.2 1.65 2.2 4.35 0 6M18 5.5c4.8 3.4 4.8 9.6 0 13"/><path class="quiet" d="M16 9l5 6m-5 0 5-6"/></svg>',q.onclick=()=>{u!==H&&(Ze(),P.clear(),u=H,r.dataset.instrument=H,xe(),pt())},Te.onclick=()=>J(()=>{p.muted[H]=!p.muted[H],p.muted[H]&&l.silenceTrack(H)}),ie.append(q,Te),Ne("#parts").append(ie),{row:ie,select:q,mute:Te,name:q.querySelector(".instrument-name"),score:q.querySelector(".score i")}}),Le=hn.map((H,ie)=>{let q=ll("disc-key");return q.dataset.key=ie,q.innerHTML="<span></span>",q.onclick=Te=>{Te.detail===0&&Pe(ie)},a.append(q),q}),j=[];for(let H=0;H<12;H++){let ie=document.createElement("i");ie.style.setProperty("--deg",H*30+"deg"),Ne(".traces").append(ie),j.push(ie)}function ge(H){if(!s.open||u!==0||m||!e())return;H&&e().studio(!0);let ie=performance.now(),q=pf((ie-x)/1e3,.002,.07);x=ie,e().render(1,ie/1e3,q,!0,0),H&&Le.forEach((Te,oe)=>{let[de,w]=e().project(oe);Te.style.left=de/n.clientWidth*100+"%",Te.style.top=w/n.clientHeight*100+"%"}),E>ie&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(cancelAnimationFrame(T),T=requestAnimationFrame(()=>ge(!1)))}let Se=new Map;function Re(H,ie,q=1){let Te=be[H];if(!Te)return;let oe=de=>{de.classList.add("sounding"),clearTimeout(Se.get(de)),Se.set(de,setTimeout(()=>de.classList.remove("sounding"),H<2?370:590))};oe(Te.row),H===u&&(oe(Le[ie]),u===0&&e()&&!m&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(e().hit(ie,q),E=performance.now()+1150,cancelAnimationFrame(T),T=requestAnimationFrame(()=>ge(!1))):u&&ie&&oe(j[as.indexOf(ie)-1]))}function xe(){r.dataset.instrument=u,r.classList.toggle("still",!e()),Le.forEach((H,ie)=>{let q=.5,Te=.5;if(u&&ie){let oe=(as.indexOf(ie)-1)*Math.PI/6;q+=Math.sin(oe)*.378,Te-=Math.cos(oe)*.378}else if(!u){let oe=xt[ie];q+=oe.x*.502,Te-=oe.y*.502}H.style.left=q*100+"%",H.style.top=Te*100+"%",H.querySelector("span").textContent=te(ie),ol(H,h.tap+" \xB7 "+te(ie)),H.classList.toggle("accidental",te(ie).includes("\u266F"))}),ge(!0)}function Fe(H,ie=!1){let q=r.getBoundingClientRect(),Te=H.clientX-q.x,oe=H.clientY-q.y;if(Math.hypot(Te-q.width*.5,oe-q.height*.5)>q.width*.501)return-1;if(!u&&e())return e().hitTest(Te,oe,!ie);if(u&&Math.hypot(Te-q.width*.5,oe-q.height*.5)<q.width*.236)return 0;let de=ie?1/0:q.width*.11,w=-1;return Le.forEach((v,z)=>{let se=Math.hypot(Te-parseFloat(v.style.left)*q.width/100,oe-parseFloat(v.style.top)*q.height/100);se<de&&(de=se,w=z)}),w}function at(H,ie,q=!1){let Te=Le[ie].getBoundingClientRect();Pe(ie,Jo(H,ie,Te.x+Te.width*.5,Te.y+Te.height*.5,r.clientWidth,q))}r.onpointerdown=H=>{if(H.button!==0)return;let ie=H.target.closest("button"),q=ie?Number(ie.dataset.key):Fe(H,!0);q<0||(r.setPointerCapture(H.pointerId),P.set(H.pointerId,q),at(H,q))},r.onpointermove=H=>{if(!P.has(H.pointerId))return;let ie=Fe(H);ie>=0&&P.get(H.pointerId)!==ie&&(P.set(H.pointerId,ie),at(H,ie,!0))},r.onpointerup=r.onpointercancel=r.onlostpointercapture=H=>P.delete(H.pointerId),r.oncontextmenu=H=>H.preventDefault();function Pe(H,ie=1){if(!l.playSingle(u,H,ie))return Y(h.noAudio);if(Re(u,H,ie),!f)return;let q=g;g&&(g=!1,l.start(p),A=0);let Te=p.tracks[u];if(Te.length===192){Ze(),Y(h.full);return}let oe=q?0:l.phase()*32768*C(),de=af(Te,oe,H,_,C());if(de.length===Te.length)return;Ke||(V(),Ke=!0,p.muted[u]&&(p.muted[u]=!1)),p.tracks[u]=de;let w=de.find(v=>!Te.includes(v));p.levels[u][w]=ie,l.record(p,u,w),pt()}let Ke=!1;function Ze(){f&&(g=f=!1,O(),pt())}function We(){if(f){Ze();return}if(!l.unlock()){Y(h.noAudio);return}m&&Ot(!1),g=!l.playing(),f=!0,Ke=!1,g||(A=l.elapsed()),g&&!k()&&(g=!1,A=0,l.start(p)),pt()}function Ce(H,ie,q){S=H,c.style.setProperty("--position",H*100+"%");for(let{track:Te,key:oe,v:de}of ie)Re(Te,oe,de);if(q&&m){let Te=Math.floor(H*8*C())-d*8;for(let oe=0;oe<8;oe++){let de=Te===oe&&l.playing();Xe[oe]?.classList.contains("playing")!==de&&Xe[oe]?.classList.toggle("playing",de)}}f&&!g&&l.elapsed()-A>=1&&Ze()}function Je(){if(l.playing()||g){Ze(),l.stop(!1),pt();return}if(!l.unlock())return Y(h.noAudio);if(k()&&(V(),p=h_(),d=0,S=0),!Ii(p).length){Y();return}l.start(p,S!==0),pt()}function ht(){be.forEach(({row:H,select:ie,name:q,mute:Te,score:oe},de)=>{Li(ie,de===u),Li(Te,p.muted[de]),q.textContent=h.names[de],ol(Te,(p.muted[de]?h.unmute:h.mute)+" \xB7 "+h.names[de]),H.classList.toggle("selected",u===de),H.classList.toggle("muted",p.muted[de]),oe.replaceChildren();for(let w of p.tracks[de]){if(w>=13*C()*32768)continue;let v=document.createElement("b");v.style.opacity=.32+.68*(p.levels[de][w]??1),v.style.setProperty("--n",Math.floor(w/13)*100/(32768*C())+"%"),v.style.top=10+(12-as.indexOf(w%13))*6.5+"%",oe.append(v)}}),c.style.setProperty("--divisions",C()*4)}let Xe=[];function Ft(){let H=Ne("#roll"),ie=document.createElement("div");ie.className="names column",ie.innerHTML="<small></small>"+as.map(()=>"<span></span>").join(""),H.append(ie);for(let q=0;q<8;q++){let Te=document.createElement("div");Te.className="column column-btn",Te.innerHTML="<small>"+(q%2?"\xB7":1+q/2)+"</small>",Xe.push(Te),[...as].reverse().forEach(oe=>{let de=ll("cell");de.dataset.pitch=oe,de.onclick=()=>{let w=q+8*d,v=p.tracks[u],z=rf(v,w,oe,C());if(z.length===v.length){Y(h.full);return}J(()=>{for(let se of v)z.includes(se)||delete p.levels[u][se];p.tracks[u]=z,p.muted[u]=!1}),z.length>v.length&&(l.playSingle(u,oe),Re(u,oe))},Te.append(de)}),H.append(Te)}}function ct(){d=Math.min(C()-1,d);let H=sf(p.tracks[u],C());Ne("#whichBar").textContent=h.bar+" "+mf(d+1)+" / "+mf(C()),Ne("#prevBar").disabled=Ne("#nextBar").disabled=C()===1;let ie=Ne("#roll .names").children;for(let q=0;q<8;q++){let Te=Xe[q],oe=q+8*d;[...as].reverse().forEach((de,w)=>{let v=Te.children[w+1];q||(ie[w+1].textContent=te(de)),Li(v,!!(H[oe]&1<<de)),ol(v,te(de)+" \xB7 "+h.beatWord+" "+c_(1+q/2))})}}function Ot(H){Ze(),m=H,o.hidden=!H,Ne("#playArea").hidden=H,Li(Ne("#editMode"),H),Ne("#editMode span").textContent=H?h.keys:h.grid,H?(d=Math.floor(S*C()),ct()):xe(),Y()}function pt(){let H=l.playing(),ie=!k(),q=Ii(p).length>0;Ne("#partName").textContent=h.names[u],Ne("#run span").textContent=H||g?h.pause:ie?h.play:h.demo,Ne("#run use").setAttribute("href",H||g?"#pause":"#play"),Li(Ne("#run"),H||g),Li(Ne("#record"),f),Ne("#record span").textContent=f?h.end:h.record,Ne("#undo").disabled=!F.length,Ne("#saveWav").disabled=!q||f||b,Ne("#erase").disabled=!ie,Ne("#clearTrack").disabled=!p.tracks[u].length,Li(Ne("#snap"),_),s.classList.toggle("is-playing",H),s.classList.toggle("is-recording",f),document.activeElement!==Ne("#tempo")&&(Ne("#tempo").value=p.bpm),Ne("#duration").value=C(),Ne("#beat").value=p.beat,ht(),m&&ct(),Y(),O()}function At(H){let ie=pf(Math.round(Number(H)||p.bpm),50,160);ie!==p.bpm&&J(()=>{p.bpm=ie},{back:!0}),Ne("#tempo").value=ie}Ne("#record").onclick=We,Ne("#run").onclick=Je,Ne("#undo").onclick=()=>{F.length&&J(()=>{p=F.pop()},{back:!1,reset:!0})},Ne("#clearTrack").onclick=()=>J(()=>{p.tracks[u]=[],p.levels[u]={},l.silenceTrack(u)}),Ne("#erase").onclick=()=>J(()=>{p=$s({bpm:p.bpm,bars:p.bars}),d=0},{reset:!0}),Ne("#tempoUp").onclick=()=>At(p.bpm+1),Ne("#tempoDown").onclick=()=>At(p.bpm-1),Ne("#tempo").onchange=H=>At(H.target.value),Ne("#tempo").onkeydown=H=>{H.key==="Enter"&&H.target.blur()},Ne("#duration").onchange=H=>J(()=>{p.bars.fill(+H.target.value),d=0}),Ne("#beat").onchange=H=>J(()=>{p.beat=+H.target.value}),Ne("#snap").onclick=()=>{_=!_,Li(Ne("#snap"),_),O()},Ne("#editMode").onclick=()=>Ot(!m),Ne("#prevBar").onclick=()=>{d=(d+C()-1)%C(),ct()},Ne("#nextBar").onclick=()=>{d=(d+1)%C(),ct()},Ne("#saveWav").onclick=async()=>{if(!Ii(p).length||b)return;let H=ff(p);b=!0,Ne("#saveWav").disabled=!0;try{await ph();let ie=hf(H),q=document.createElement("a");q.href=URL.createObjectURL(ie),q.download="Pranarta-"+H.bpm+"bpm.wav",s.append(q),q.click(),q.remove(),setTimeout(()=>URL.revokeObjectURL(q.href),6e4),Y(h.saved)}catch{Y(h.failed)}finally{b=!1,Ne("#saveWav").disabled=!Ii(p).length||f}},s.addEventListener("keydown",H=>{if(H.ctrlKey||H.altKey||H.metaKey||H.target.matches("input,select")||H.repeat)return;let ie=l_.indexOf(H.code);ie<0||ie===0&&H.target.matches("button:focus-visible")&&!H.target.matches(".close")||(H.preventDefault(),Pe(ie))}),document.addEventListener("visibilitychange",()=>{document.hidden&&s.open&&(Ze(),l.stop(!1),pt())});function N(){for(let H of s.querySelectorAll("[data-s]"))H.textContent=h[H.dataset.s];for(let H of s.querySelectorAll("[data-title]"))ol(H,h[H.dataset.title]);Ne("#keyboardHint").textContent=h.keyHint,Ne("#duration").replaceChildren(...[1,2,4,8].map(H=>new Option(H+" "+(H===1?h.bar:h.bars).toLowerCase(),String(H)))),Ne("#beat").replaceChildren(...h.beat.map((H,ie)=>new Option(H,String(ie))))}Ft(),s.addEventListener("close",()=>{Ze(),l.stop(),P.clear(),cancelAnimationFrame(T),D.insertBefore(n,B),e()?.studio(!1),i(),O()});function Yt(H){s.open||(h=al[H]||al.fr,s.showModal(),s.scrollTop=0,Ne("#studioPan").append(n),N(),Ot(!1),pt(),ph(),requestAnimationFrame(()=>{s.open&&(xe(),s.focus({preventScroll:!0}))}))}return{open:Yt,active:()=>s.open,resize:()=>{s.open&&requestAnimationFrame(xe)}}}var re=n=>document.querySelector(n),Ut=n=>Array.from(document.querySelectorAll(n)),Ml=n=>window.embedded?.[n]||"assets/"+n,cn=re("#stage"),Bn=re("#world"),Kr=re("#atmosphere"),_n=re("#instrument"),Nt=null,Tn=0,Sn=matchMedia("(prefers-reduced-motion: reduce)"),pl=Ut(".chapter"),ls=n=>Math.max(0,Math.min(1,n)),dl=(n,e,t)=>{let i=ls((t-n)/(e-n));return i*i*(3-2*i)},Mh=n=>String(n+1).padStart(2,"0"),wn=(n,e)=>n.setAttribute("aria-label",e),en="fr",Ge=lh[en],vt=0,qt=0,Tt=-1,on=0,rr=-1,ml,On=!1,ar=!1,Mt=null,Af=!1,xf=0,vf=0,_t=!0,mh=0,tr=-1,gh=-9,ui=[],Fi=!1,nr=!1,hl=["gallery-2.jpg","head-massage.jpg","session.jpg","about-villa.jpg","gallery-4.jpg","live-show.jpg","hero-crowd.jpg"],Ui=0,bn=!1,Bi=()=>Ut("dialog[open]").at(-1),gl=()=>Bi()?.close(),or=()=>Math.max(1,(document.documentElement.scrollHeight-innerHeight)/6),xh=new Set(Ut("img[data-photo]"));function Ef(n){for(let e of xh)n<Number(e.dataset.at)||(e.src=Ml(e.dataset.photo),xh.delete(e))}function Sl(n){gl(),lr(),clearTimeout(ml),Ef(n),on=Math.min(6,Math.max(0,n)),On=!0,bn=on===2&&vt<.45,vh=vt,Cf=performance.now();let e=Math.abs(vt-on);_h=e<.35?260+e*790:Math.min(2950,650+Math.sqrt(e)*615+(on===2?180:0)),bn&&(_h=1890),cs=on,xl=0,window.scrollTo(0,on*or()),qt=on,_t=!0}var xl=0,cs=0,vh=0,_h=0,Cf=0;function Rf(){clearTimeout(ml),ml=setTimeout(()=>{if(ar||Bi()||On)return;let n=qt-cs,e=Math.round(qt);Math.abs(n)>.064&&e===Math.round(cs)&&(e+=Math.sign(n)),Math.abs(e-qt)>.001&&Sl(e)},320)}addEventListener("scroll",()=>{if(Bi())return;let n=ls(scrollY/(or()*6))*6;Math.abs(n-on)<.006&&(On||Math.abs(vt-on)<.004)||(On=!1,bn=!1,performance.now()-xl>370&&(cs=qt),xl=performance.now(),qt=n,Rf(),_t=!0)},{passive:!0});addEventListener("touchstart",()=>ar=!0,{passive:!0});addEventListener("touchend",()=>{ar=!1,Math.abs(qt-Math.round(qt))>.001&&Rf()},{passive:!0});addEventListener("touchcancel",()=>ar=!1);Ut(".social").forEach(n=>{for(let[e,t]of[["Instagram","https://www.instagram.com/pranarta7/"],["Spotify","https://open.spotify.com/artist/6UD6jt7FQrbZ8w7ZL6Pyjd"],["SoundCloud","https://soundcloud.com/pranarta"]]){let i=document.createElement("a");i.textContent=e+" \u2197",i.href=t,i.target="_blank",i.rel="noopener",n.append(i)}});function u_(){let n=pl.map((s,r)=>'<button data-go="'+r+'"><span>'+Ge.nav[r]+"</span></button>");re("#progress").innerHTML=n.join(""),re("#menu nav").innerHTML=n.map((s,r)=>s.replace("<span>","<small>"+Mh(r)+"</small><span>")).join("");let e=document.createElement("a");e.className="quick-pan",e.innerHTML='<small aria-hidden="true">\u21B3</small><span>'+Ge.interactive+"</span>",e.href=(window.embedded?"Handpan.html":"/handpan")+"?lang="+en,re(".play-pan em").textContent={fr:"Jouer",es:"Tocar",en:"Play"}[en];for(let s of Ut("[data-player]"))s.href=e.href,s.onclick=r=>{!r.metaKey&&!r.ctrlKey&&!r.shiftKey&&it.pause()};e.onclick=s=>{!s.metaKey&&!s.ctrlKey&&!s.shiftKey&&(it.pause(),gl())},re("#menu nav").append(e);let t=document.createElement("button");t.className="quick-studio",t.innerHTML='<small aria-hidden="true">\u21B3</small><span>'+Ge.make+"</span>",t.onclick=()=>{gl(),Ah()},t.setAttribute("aria-haspopup","dialog"),re("#menu nav").append(t);let i=document.createElement("a");i.href=window.embedded?"https://www.pranarta.com/jeux":"/jeux",i.className="quick-pan more-games",i.innerHTML='<small aria-hidden="true">\u21B3</small><span>'+{fr:"Jeux",es:"Juegos",en:"Games"}[en]+"</span>",re("#menu nav").append(i),Ut("[data-go]").forEach(s=>s.onclick=()=>Sl(+s.dataset.go)),wn(re("#progress"),Ge.chapters),wn(re("#menu nav"),Ge.chapters),Pf(Tt)}function Pf(n){Tt=Math.max(0,n);for(let e of Ut("#progress button,#menu nav button"))+e.dataset.go===Tt?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current");pl.forEach((e,t)=>{e.inert=Tt!==t,e.classList.toggle("current",t===Tt)}),Tt!==0&&Tt!==6&&(cn.style.cursor=""),re("#counter span").textContent=Mh(Tt),re("#scroll span").textContent=Tt===6?Ge.up:Ge.scroll,wn(re("#scroll"),Tt===6?Ge.up:Ge.next+" \xB7 "+Ge.nav[Tt+1]),re("#scroll").classList.toggle("back",Tt===6),wn(re("#counter"),Tt===6?Ge.up:Ge.next),cn.dataset.chapter=pl[Tt].id,re(".contact").dataset.book={1:"live",2:"touch",5:"web"}[Tt]||"other",cn.style.setProperty("--brand",Tt?1:0)}re("#counter").onclick=re("#scroll").onclick=()=>Sl(Tt===6?0:Tt+1);re(".menu").onclick=()=>{lr(),re("#menu").showModal()};Ut(".close").forEach(n=>n.onclick=()=>n.closest("dialog").close());Ut("dialog").forEach(n=>{n.addEventListener("click",e=>{e.target===n&&n!==_n&&n.close()}),n.onclose=()=>{_t=!0}});function lr(){re("#options").hidden=!0,re("#lang").setAttribute("aria-expanded","false")}re("#lang").onclick=()=>{let n=re("#options");n.hidden=!n.hidden,re("#lang").setAttribute("aria-expanded",!n.hidden)};document.addEventListener("pointerdown",n=>{n.target.closest(".language")||lr()});function If(n){en=n,Ge=lh[en],document.documentElement.lang=en,document.title=Ge.title,re("#lang").textContent=en.toUpperCase(),wn(re("#lang"),Ge.language+" \xB7 "+en.toUpperCase()),Ut("[data-i]").forEach(e=>e.innerHTML=Ge[e.dataset.i]),Ut("[data-label]").forEach(e=>wn(e,Ge[e.dataset.label])),Ut("#options button").forEach(e=>e.hidden=e.lang===en),sr&&(re("#pan p").textContent=Hf()),re(".menu span").textContent=Ge.menu,u_(),Of(Tn),yl(),Sh(),wh(),lr()}Ut("#options button").forEach(n=>n.onclick=()=>{if(If(n.lang),location.protocol!=="file:"){let e=new URL(location.href);e.searchParams.set("lang",en),history.replaceState(null,"",e)}});function $r(n){Ui=(n+hl.length)%hl.length;let e=Ge.galleryNames[Ui],t=re("figure img");t.src=Ml(hl[Ui]),t.alt=e,re("figcaption span").textContent=Mh(Ui)+" / "+String(hl.length).padStart(2,"0")+"   \xB7   "+e}re("#galleryButton").onclick=()=>{$r(0),re("#gallery").showModal()};re("#forward").onclick=()=>$r(Ui+1);re("#back").onclick=()=>$r(Ui-1);re("figure img").onclick=re("#forward").onclick;var Lf;re("#gallery").addEventListener("touchstart",n=>Lf=n.touches[0].clientX,{passive:!0});re("#gallery").addEventListener("touchend",n=>{let e=n.changedTouches[0].clientX-Lf;Math.abs(e)>44&&$r(Ui-Math.sign(e))},{passive:!0});var Df="pranarta7@gmail.com",Oi=re("#topic"),vl=re("#message");function Nf(){let n=encodeURIComponent(vl.value),e=encodeURIComponent("Pranarta \xB7 "+Oi.selectedOptions[0].textContent);re("#wa").href="https://wa.me/34638454719?text="+n,re("#email").href="mailto:"+Df+"?subject="+e+"&body="+n}var Uf={},Ff=()=>en+Oi.value+(Oi.value==="live"?Tn:"");vl.oninput=()=>{Uf[Ff()]=vl.value,Nf()};Oi.onchange=()=>{let n=Oi.value==="live"?Ge.sets[Tn].request:Ge.prefill[Oi.value];vl.value=Uf[Ff()]??n,Nf()};re("#body .session-open").onclick=()=>{let n=re("#session");n.showModal(),n.scrollTop=0};Ut("[data-book]").forEach(n=>n.onclick=()=>{gl(),Oi.value=n.dataset.book,Oi.onchange(),re("#booking").showModal()});re("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(Df)}catch{let n=document.createRange();n.selectNodeContents(re(".email span"));let e=getSelection();if(e.removeAllRanges(),e.addRange(n),!document.execCommand("copy"))return}re("#copy").textContent=Ge.copied,setTimeout(()=>re("#copy").textContent=Ge.copy,1800)};function Sh(){let n=nr?Ge.separate:Ge.layers;re("#model").setAttribute("aria-pressed",nr),re(".assemble").textContent=n,wn(re("#model"),n)}var tn=re("#model"),ln;tn.onclick=n=>{if(ln?.moved&&n.detail){ln=null;return}nr=!nr,Sh()};tn.onpointerdown=n=>{n.button!==0||Sn.matches||(ln={id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1},tn.setPointerCapture(n.pointerId))};tn.onpointermove=n=>{if(Sn.matches||n.pointerType==="touch"&&!ln)return;let e=tn.getBoundingClientRect(),t=ls((n.clientX-e.left)/e.width),i=ls((n.clientY-e.top)/e.height);if(tn.style.setProperty("--mx",(.5-i)*21+"deg"),tn.style.setProperty("--my",(t-.5)*29+"deg"),ln?.id===n.pointerId&&n.buttons){let s=n.clientX-ln.x;if(Math.abs(s)>9&&(ln.moved=!0),ln.moved){let r=ls((nr?0:1)-s/(e.width*.356));ln.spread=r,tn.style.setProperty("--split",r),tn.classList.add("sliding")}}};function d_(n){if(n.pointerId!==ln?.id)return;n.type==="pointerup"&&ln.moved&&(nr=ln.spread<.5),tn.style.removeProperty("--split"),tn.classList.remove("sliding"),Sh();for(let t of["--mx","--my"])tn.style.removeProperty(t);let e=ln;setTimeout(()=>{e===ln&&(ln=null)},160)}tn.onpointerup=tn.onpointercancel=d_;tn.onpointerleave=()=>{for(let n of["--mx","--my"])tn.style.removeProperty(n)};var f_=re(".layer.lines svg");for(let n=0;n<15;n++){let e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d","M-5 "+(92+n*3.6)+" C110 "+(72+n*3.5)+", 166 "+(292-n*4)+", 279 "+(185+n*2.7)+" S419 "+(105+n*2.3)+", 490 "+(68+n*4.9)),e.style.opacity=.16+.72*Math.sin(n/15*Math.PI),f_.append(e)}function Of(n){Tn=n;let e=Ge.sets[Tn];re("#concert h2").innerHTML=e.title,re("#concert p").textContent=e.copy,Ut("#live img").forEach((t,i)=>t.classList.toggle("active",i===Tn)),Ut("[data-set]").forEach((t,i)=>{t.setAttribute("aria-pressed",i===Tn),t.textContent=Ge.sets[i].name}),Th()}Ut("[data-set]").forEach(n=>n.onclick=()=>{let e=!it.paused&&wt===Ge.sets[Tn].track;Tn!==+n.dataset.set&&(Of(+n.dataset.set),e&&us(Ge.sets[Tn].track))});re(".live-listen").onclick=()=>us(Ge.sets[Tn].track);re("#orb").onclick=()=>us(Math.max(wt,0));var Ni=[["Saffron\u2019s Wind","saffrons-wind","1:18"],["Before Visiting","before-visiting","1:10"],["Vacuum Master","vacuum-master","1:20"]],it=new Audio;it.preload="none";it.volume=.68;var wt=-1,Di,Qs,fl,nn=document.createElement("input");nn.type="range";nn.min=0;nn.max=1e3;nn.hidden=!0;function bh(n){if(nn.value=n,nn.style.setProperty("--played",+nn.value/10+"%"),it.duration){let e=Math.round(it.duration*+nn.value/1e3);nn.setAttribute("aria-valuetext",Math.floor(e/60)+":"+String(e%60).padStart(2,"0")+" / "+Ni[Math.max(0,wt)][2])}}var _f=Ni.map(([n,e,t],i)=>{let s=document.createElement("button");return s.innerHTML='<svg viewBox="0 0 24 24"><use href="#play"/></svg>'+n+"<small>"+t+"</small>",s.onclick=()=>us(i),re(".tracks").append(s),s});re(".tracks").append(nn);[5,10,19,12,24,16,8,14,20,11,5].forEach((n,e)=>{let t=document.createElement("i");t.style.cssText="--bar:"+n+"px;--delay:-"+e*.27+"s",re("#meter").append(t)});function us(n){if(ds(),oh(),!it.paused&&wt===n){it.pause();return}if(!Qs&&(location.protocol!=="file:"||window.embedded)&&(window.AudioContext||window.webkitAudioContext))try{Qs=new(window.AudioContext||window.webkitAudioContext);let e=Qs.createMediaElementSource(it);Di=Qs.createAnalyser(),Di.fftSize=256,fl=new Uint8Array(Di.frequencyBinCount),e.connect(Di),Di.connect(Qs.destination)}catch{Di=null}Qs?.resume().catch(()=>{}),wt!==n&&(wt=n,it.src=Ml("audio/"+Ni[n][1]+".mp3"),bh(0)),it.play().catch(()=>{it.error&&(re("#listentext").textContent="SoundCloud \u2197",re("#listen").onclick=()=>window.open("https://soundcloud.com/pranarta","_blank","noopener"))})}function Th(){let n=!it.paused;re("#nextTrack").hidden=!n,re("#listen").setAttribute("aria-pressed",n),re("#listentext").textContent=n?Ni[wt][0]:Ge.listen,wn(re("#listen"),(n?Ge.stop:Ge.listen)+" \xB7 "+Ni[Math.max(0,wt)][0]),_f.forEach((r,a)=>{let o=wt===a&&n;r.classList.toggle("on",o),r.querySelector("use").setAttribute("href",o?"#pause":"#play"),wn(r,(o?Ge.stop:Ge.listen)+" \xB7 "+Ni[a][0])});let e=re(".live-listen"),t=re("#orb"),i=Ge.sets[Tn].track,s=n&&wt===i;for(let[r,a,o]of[[e,s,i],[t,n,Math.max(0,wt)]])r.querySelector("use").setAttribute("href",a?"#pause":"#play"),r.setAttribute("aria-pressed",a),wn(r,(a?Ge.pause:Ge.listen)+" \xB7 "+Ni[o][0]);e.querySelector("span").textContent=s?Ge.pause:Ge.sample,nn.hidden=wt<0,wt>=0&&(_f[wt].after(nn),wn(nn,Ni[wt][0])),_t=!0}it.onpause=it.onplay=Th;it.ontimeupdate=()=>{it.duration&&bh(it.currentTime/it.duration*1e3)};nn.oninput=()=>{it.duration&&(it.currentTime=+nn.value*it.duration/1e3,bh(nn.value))};it.onended=()=>{wt<2?us(wt+1):(wt=-1,Th())};re("#listen").onclick=()=>us(Math.max(0,wt));re("#nextTrack").onclick=()=>us((wt+1)%3);var os=xt.map((n,e)=>{let t=document.createElement("button");return re("#notes").append(t),t.onclick=i=>{i.detail===0&&hs(e)},t.onpointerdown=i=>{i.button===0&&zf(i,e,!0)},t.onpointermove=i=>kf(i),t.onpointerup=t.onpointercancel=i=>Vf(i),t});function _l(n,e=0){let t=hn[n]+e;return(en==="en"?["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"]:["Do","Do\u266F","R\xE9","R\xE9\u266F","Mi","Fa","Fa\u266F","Sol","Sol\u266F","La","La\u266F","Si"])[t%12].replace(en==="es"?"\xE9":"~","e")+(Math.floor(t/12)-1)}function wh(){os.forEach((n,e)=>{n.textContent=_l(e),wn(n,_l(e))}),re("#names").setAttribute("aria-pressed",Fi),re("#names").textContent=Fi?Ge.hide:Ge.names,re("#notes").classList.toggle("sr-only",!Fi)}re("#names").onclick=()=>{Fi=!Fi,wh(),_t=!0};function hs(n,e=.83,t=!1){!t&&ui.length&&ds(),it.paused||it.pause(),tf(hn[n],e,xt[n].x),Mt?.hit(n,e),tr=n,gh=performance.now(),re("#echo").textContent=_l(n),os[n].classList.add("playing"),clearTimeout(os[n].release),os[n].release=setTimeout(()=>os[n].classList.remove("playing"),360),_t=!0}function yl(){re("#demo span").textContent=ui.length?Ge.enddemo:Ge.demo,re("#demo use").setAttribute("href",ui.length?"#pause":"#play")}function ds(){ui.forEach(clearTimeout),ui=[],oh(),yl()}re("#demo").onclick=()=>{if(ui.length)return ds();it.pause();let n=[[0,0,.91],[2,6,.58],[3,7,.64],[4,3,.78],[6,8,.69],[7,2,.61],[8,1,.86],[11,8,.51],[12,0,.83],[14,6,.61],[15,7,.72],[16,8,.74],[18,10,.64],[19,1,.55],[20,12,.71],[22,11,.83],[24,3,.68],[24,0,.87]];hs(0,.91,!0),ui=n.slice(1).map(([e,t,i])=>setTimeout(()=>hs(t,i,!0),e*247)),ui.push(setTimeout(()=>{ui=[],yl()},8200)),yl()};var ir=new Map;function Bf(n,e,t=!1){let[i,s]=yh(e);return .93*Jo(n,e,i,s,Mt?Mt.diameter():sr.offsetWidth,t)}function zf(n,e,t){let i=_n.open;i&&hs(e,Bf(n,e));let s=n.clientX,r=n.clientY;ir.set(n.pointerId,{x:s,y:r,lastX:s,lastY:r,i:e,drag:!1,glide:t,instant:i}),n.currentTarget.setPointerCapture(n.pointerId)}Bn.onpointerdown=n=>{if(n.button!==0||!Mt||Bi()!==_n)return;let e=Mt.hitTest(n.clientX,n.clientY);e<0||zf(n,e,Fi)};var yf=0;function kf(n){if(Bi()!==_n)return;let{clientX:e,clientY:t}=n,i=ir.get(n.pointerId);if(i?.glide){let s=Mt?Mt.hitTest(e,t,!0):os.indexOf(document.elementFromPoint(e,t));s>=0&&s!==i.i&&(i.i=s,hs(s,Bf(n,s,!0)));return}if(Mt){if(i)Math.hypot(e-i.x,t-i.y)>7&&(i.drag=!0),i.drag&&(Mt.rotate(e-i.lastX,t-i.lastY),i.lastX=e,i.lastY=t,_t=!0,Bn.style.cursor="grabbing");else if(n.pointerType!=="touch"&&performance.now()-yf>48){yf=performance.now();let s=Mt.hitTest(e,t);Mt.hover(s),Bn.style.cursor=s<0?"default":"pointer"}}}Bn.onpointermove=kf;Bn.onpointerleave=()=>Mt?.hover(-1);function Vf(n){let e=ir.get(n.pointerId);e&&(!e.instant&&!e.drag&&n.type!=="pointercancel"&&hs(e.i),e.drag&&Mt?.rest(),ir.delete(n.pointerId),Bn.style.cursor="pointer")}Bn.onpointerup=Bn.onpointercancel=Vf;document.addEventListener("visibilitychange",()=>{document.hidden?(ds(),it.pause()):_t=!0});addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.target.matches("input,textarea,select"))return;let e=n.key;if(_n.open&&!$n.active()&&!n.repeat){let t=["Space","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","KeyQ","KeyW","KeyE"].indexOf(n.code);if(t===0&&n.target.closest("button:not(.close),a"))return;t>=0&&(n.preventDefault(),hs(t));return}if(Bi()){re("#gallery").open&&["ArrowLeft","ArrowRight"].includes(e)&&$r(Ui+(e==="ArrowRight"?1:-1));return}if(e==="Escape"){lr(),ds(),it.pause();return}if(["PageUp","PageDown","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(e)){if(n.preventDefault(),n.repeat)return;Sl(e==="Home"?0:e==="End"?6:(On?on:Tt)+(["PageDown","ArrowDown","ArrowRight"].includes(e)?1:-1))}});var Kn,Mf=0,Gf=()=>{Kn=null,Nt?.rest(),cn.style.cursor="",_t=!0};cn.addEventListener("pointerdown",n=>{!Nt||n.button||n.target.closest("button,a,input")||Kn||![0,6].includes(Tt)||Nt.hover(n.clientX,n.clientY,!0)&&(cn.setPointerCapture(n.pointerId),Kn={id:n.pointerId,x:n.clientX,y:n.clientY},cn.style.cursor="grabbing",_t=!0)});cn.addEventListener("pointermove",n=>{if(!Nt)return;let e=n.clientX,t=n.clientY;!Sn.matches&&n.pointerType!=="touch"&&Nt.point(e,t),Kn?.id===n.pointerId?(Nt.rotate(e-Kn.x,t-Kn.y),Kn.x=e,Kn.y=t,_t=!0):!Kn&&[0,6].includes(Tt)&&n.pointerType!=="touch"&&performance.now()-Mf>50&&(Mf=performance.now(),cn.style.cursor=Nt.hover(e,t)?"grab":"")});for(let n of["pointerup","pointercancel","lostpointercapture"])cn.addEventListener(n,e=>{e.pointerId===Kn?.id&&Gf()});cn.addEventListener("pointerleave",()=>{Nt?.leave(),cn.style.cursor=""});var Sf=Ut(".picture"),p_=re("#fallback"),er=re("#echo"),sr;function Hf(){return{fr:"Touchez les notes pour entendre le m\xE9tal r\xE9sonner. Composez une m\xE9lodie avec les treize notes du handpan.",en:"Tap a note to hear it ring. Play a melody across all thirteen tone fields.",es:"Toca una nota para escucharla. Crea una melod\xEDa con las trece notas del handpan."}[en]}function Wf(){Mt=null,document.body.classList.add("flat-player"),sr=re("#imprint"),sr.onload=()=>{_t=!0},Fi=!0,wh(),_t=!0,re("#names").hidden=!0,re("#pan p").textContent=Hf(),$n.active()&&$n.resize()}function m_(){if(fh(),!(Mt||sr))try{Mt=Xd(Bn)}catch{Wf()}}Bn.addEventListener("webglcontextlost",n=>{n.preventDefault(),Wf()});function Xf(){if(!_n.open&&!$n.active()){if(location.hash==="#studio"||location.hash==="#solo")try{history.replaceState(null,"",location.pathname+location.search+"#musique")}catch{}cs=vt,xl=0,window.scrollTo(0,vt*or())}_t=!0,rr=-1,jr()}var $n=gf({canvas:Bn,scene:()=>Mt,noteName:_l,onLeave:Xf});function qf(){ds(),it.pause(),lr(),clearTimeout(ml),On=bn=!1,ar=!1,ir.clear(),Gf(),vt=qt=on=cs=Math.round(vt),Eh(vt),window.scrollTo(0,vt*or()),m_()}function Ah(){$n.active()||(qf(),$n.open(en))}function g_(){_n.open||$n.active()||(qf(),_n.showModal(),Mt?.studio(!1),_t=!0,jr())}_n.addEventListener("close",()=>{ds(),ir.clear(),Mt?.reset(),tr=-1,er.style.opacity=0,Xf()});Ut("#openStudio,[data-studio]").forEach(n=>n.onclick=Ah);function jr(){if(xf=cn.clientWidth,vf=cn.clientHeight,Af=xf/vf<=1.01,$n.active()){$n.resize();return}_n.open?Mt?.size():Nt?.size(),_t=!0,rr=-1,!ar&&!On&&!Bi()&&Math.abs(qt-Math.round(qt))<.007&&window.scrollTo(0,Math.round(qt)*or())}function yh(n){if(Mt)return Mt.project(n);let e=sr.getBoundingClientRect(),t=xt[n];return[e.x+e.width*(.5+t.x*.48),e.y+e.height*(.5-t.y*.48)]}function Eh(n){let e=Math.round(n);xh.size&&n>.02&&Ef(Math.ceil(n)),e!==Tt&&Pf(e),cn.style.setProperty("--fraction",(n+1)/7);let t=Sn.matches||!Nt;for(let l=0;l<7;l++){let h=pl[l],u=n-l,d=Math.abs(u),f=t?+(e===l):1-dl(l===0?.025:.135,l===0?.33:l===1?.362:.48,d);bn&&l===1&&(f=0),h.style.opacity=f,h.style.visibility=f>.001?"visible":"hidden";let g=u*u*92;h.style.transform=t||f===0?"none":"perspective(1000px) translate3d(0,"+-u*105+"px,"+(l===0?u*375:u*g*8)+"px) rotateY("+u*g*.68+"deg)"}let i=(l,h,u,d)=>dl(l,h,n)*(1-dl(u,d,n)),s=bn?0:i(.189,.546,1.34,1.72),r=i(bn?.168:1.32,bn?.56:1.758,2.25,2.746),a=i(3.35,3.795,4.14,4.734);Sf.forEach((l,h)=>{let u=n-[1,2,4][h],d=t?+(e===[1,2,4][h]):[s,r,a][h];if(l.style.opacity=d,l.style.visibility=d>.001?"visible":"hidden",d>.001){let f=bn&&h===1?(n-2)*.34:u;l.style.setProperty("--scale",t?"1":1.002+Math.min(.69,Math.abs(f))*.369),l.style.setProperty("--translation",t?"0%":f*(h===0?-5:5)+"%")}}),Kr.style.visibility=Sf.some(l=>l.style.opacity==="1")?"hidden":"";let o=t?+(e===3):i(2.23,2.74,3.31,3.91);re("#stageMusic").style.opacity=o,re("#evening").style.opacity=!Nt&&e===6?1:0,p_.style.opacity=Nt?1:+(e===0),re("#mistPoster").hidden=e!==0;let c=ls((n-4.52)*2.65);re("#model").style.transform=t||c>=1?"none":"scale("+(c*.84+.16)+") rotateY("+(1-c)*-55+"deg) rotateZ("+(1-c)*-13+"deg)",rr=n}var bf=performance.now(),ul=0,Tf=0;function Yf(n){if(requestAnimationFrame(Yf),document.hidden||$n.active())return;let e=Math.abs(vt-qt);if(!_t&&e<1e-5&&(tr<0||n-gh>2300)&&(Sn.matches||Bi()&&!_n.open||!_n.open&&(!Nt||[1,2,4].includes(vt))||n-Tf<1e3/(Af?30:60)-1))return;Tf=n;let t=Math.min(.09,(n-bf)*.001);if(bf=n,_n.open){if(Mt?.render(1,mh,t,Sn.matches),os.forEach((r,a)=>{let[o,c]=yh(a);r.style.left=o+"px",r.style.top=c+"px"}),tr>=0){let r=(n-gh)*.001,[a,o]=yh(tr);er.style.left=a+"px",er.style.top=o-27-38*r+"px",er.style.opacity=Fi?0:1-dl(.09,.98,r),r>1&&(tr=-1,er.style.left=er.style.top="0px")}_t=!1;return}let i=8.5;if(Sn.matches||(mh+=t),Sn.matches||!Nt)vt=qt,On=!1,bn=!1;else if(On){let r=ls((n-Cf)/_h);vt=vh+(on-vh)*r*r*(3-2*r),(r>=1||Math.abs(on-vt)<1e-5)&&(vt=on,On=!1,bn=!1)}else if(e<.001)vt=qt;else{let r=(qt-vt)*(1-Math.exp(-i*t));vt+=Math.sign(r)*Math.min(Math.abs(r),t*4.25)}let s=Sn.matches||!Nt?Math.round(vt):vt;if((rr!==s||_t)&&Eh(s),Di&&!it.paused){Di.getByteFrequencyData(fl);let r=0;for(let a=1;a<37;a++)r+=fl[a];ul+=(r/7380-ul)*.22}else ul*=.91;Nt?.render(s,mh,t,Sn.matches,ul,wt,!it.paused&&!Sn.matches?fl:null),_t=!1}"scrollRestoration"in history&&(history.scrollRestoration="manual");var x_=new URL(location.href).searchParams.get("lang"),wf=navigator.language.slice(0,2),v_=["fr","es"].includes(wf)?wf:"en";If([x_,location.pathname.slice(1),window.embedded?"fr":v_].find(n=>["fr","en","es"].includes(n)));function Zf(){Nt=null,document.body.classList.add("no-gl"),Kr.classList.remove("loaded"),_t=!0,rr=-1}function Jf(){try{Nt=Wd(Kr,Ml,()=>{_t=!0}),Nt.choose(1),document.body.classList.remove("no-gl")}catch(n){console.warn("2D",n.message),Zf()}}Jf();Kr.addEventListener("webglcontextlost",n=>{n.preventDefault(),Zf()});Kr.addEventListener("webglcontextrestored",()=>{Jf(),jr()});jr();addEventListener("resize",jr);function Kf(){let n=location.hash.toLowerCase();if(n==="#handpan"){location.replace(re(".play-pan").href);return}let e={"#concerts":1,"#massage":2,"#musique":3,"#music":3,"#studio":3,"#solo":3,"#tom":4,"#design":5,"#web":5,"#contact":6};Object.hasOwn(e,n)&&(vt=qt=on=cs=e[n],On=bn=!1,_t=!0,window.scrollTo(0,vt*or()),Eh(vt),n==="#solo"&&g_(),n==="#studio"&&Ah())}Kf();addEventListener("hashchange",Kf);Sn.addEventListener("change",()=>{_t=!0,rr=-1});requestAnimationFrame(Yf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
