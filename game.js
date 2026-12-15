var $p=0,Mf=1,Qp=2;var lr=1,jp=2,ho=3,Us=0,Mn=1,xn=2,us=0,uo=1,zi=2,Ef=3,Sf=4,e0=5;var cr=100,t0=101,n0=102,i0=103,s0=104,r0=200,o0=201,a0=202,l0=203,Tf=204,wf=205,c0=206,h0=207,u0=208,f0=209,d0=210,p0=211,m0=212,g0=213,x0=214,yc=0,_c=1,Mc=2,Jr=3,Ec=4,Sc=5,Tc=6,wc=7,bf=0,v0=1,y0=2,ki=0,Va=1,Wa=2,qa=3,hr=4,Xa=5,Ya=6,Za=7;var Af=300,ur=301,fo=302,po=303,th=304,mi=1e3,di=1001,bc=1002,Pn=1003,_0=1004;var Ja=1005;var mn=1006,nh=1007;var Gi=1008;var jn=1009,Rf=1010,Cf=1011,mo=1012,ih=1013,Ri=1014,Bn=1015,jt=1016,sh=1017,rh=1018,fr=1020,If=35902,Pf=35899,Nf=1021,Df=1022,Tn=1023,rs=1026,fs=1027,ds=1028,oh=1029,ei=1030,ah=1031;var lh=1033,Ka=33776,$a=33777,Qa=33778,ja=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37488,xh=37489,el=37490,vh=37491,yh=37808,_h=37809,Mh=37810,Eh=37811,Sh=37812,Th=37813,wh=37814,bh=37815,Ah=37816,Rh=37817,Ch=37818,Ih=37819,Ph=37820,Nh=37821,Dh=36492,Lh=36494,Uh=36495,Fh=36283,Oh=36284,tl=36285,Bh=36286;var aa=2300,Ac=2301,xc=2302,af=2303,lf=2400,cf=2401,hf=2402;var M0=3200,Lf=3201;var Hh=0,E0=1,ps="",_n="srgb",ri="srgb-linear",la="linear",qt="srgb";var vc=7680;var S0=519,T0=512,w0=513,b0=514,Uf=515,A0=516,R0=517,Ff=518,Of=519,Bf=35044;var Hf="300 es",pi=2e3,Kr=2001;function Dx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=$r("canvas");return i.style.display="block",i}var op={},Qr=null;function ca(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function I0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=I0(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=I0(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function na(...i){let e=i.join(" ");e in op||(op[e]=!0,ht(...i))}function P0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var N0={[yc]:yc,[Mc]:Tc,[Ec]:Ec,[Jr]:Sc,[_c]:_c,[Tc]:Mc,[wc]:wc,[Sc]:Jr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,ia=Math.PI/180,er=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function zf(i,e){return(i%e+e)%e}function Ux(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fx(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function Ox(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function Bx(i,e=1){return e-Math.abs(zf(i,e*2)-e)}function Hx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gx(i,e){return i+Math.random()*(e-i)}function Vx(i){return i*(.5-Math.random())}function Wx(i){i!==void 0&&(ap=i);let e=ap+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qx(i){return i*ia}function Xx(i){return i*er}function Yx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jx(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(l*h,a*f,a*u,l*c);break;case"YZY":i.set(a*u,l*h,a*f,l*c);break;case"ZXZ":i.set(a*f,a*u,l*h,l*c);break;case"XZX":i.set(l*h,a*m,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*m,l*c);break;case"ZYZ":i.set(a*m,a*d,l*h,l*c);break;default:ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(i,e){if(e.constructor===Float32Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vf(i,e){if(e.constructor===Float32Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kh={DEG2RAD:ia,RAD2DEG:er,generateUUID:ms,clamp:Dt,euclideanModulo:zf,mapLinear:Ux,inverseLerp:Fx,lerp:sa,damp:Ox,pingpong:Bx,smoothstep:Hx,smootherstep:zx,randInt:kx,randFloat:Gx,randFloatSpread:Vx,seededRandom:Wx,degToRad:qx,radToDeg:Xx,isPowerOfTwo:Yx,ceilPowerOfTwo:Zx,floorPowerOfTwo:kf,setQuaternionFromProperEuler:Jx,normalize:Vf,denormalize:Gf},Jf=class Jf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jf.prototype.isVector2=!0;var ue=Jf,Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||a!==u||c!==d||h!==m){let g=a*u+c*d+h*m+f*_;g<0&&(u=-u,d=-d,m=-m,_=-_,g=-g);let v=1-l;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);v=Math.sin(v*S)/T,l=Math.sin(l*S)/T,a=a*v+u*l,c=c*v+d*l,h=h*v+m*l,f=f*v+_*l}else{a=a*v+u*l,c=c*v+d*l,h=h*v+m*l,f=f*v+_*l;let S=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=S,c*=S,h*=S,f*=S}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=l*m+h*f+a*d-c*u,e[t+1]=a*m+h*u+c*f-l*d,e[t+2]=c*m+h*d+l*u-a*f,e[t+3]=h*m-l*f-a*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=a(n/2),d=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],f=t[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,t=Math.sin(t*c)/h,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kf=class Kf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),h=2*(l*t-r*s),f=2*(r*n-o*t);return this.x=t+a*c+o*f-l*h,this.y=n+a*h+l*c-r*f,this.z=s+a*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uu.copy(this).projectOnVector(e),this.sub(Uu)}reflect(e){return this.sub(Uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kf.prototype.isVector3=!0;var R=Kf,Uu=new R,lp=new Kt,$f=class $f{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],g=s[3],v=s[6],S=s[1],T=s[4],E=s[7],N=s[2],P=s[5],M=s[8];return r[0]=o*_+l*S+a*N,r[3]=o*g+l*T+a*P,r[6]=o*v+l*E+a*M,r[1]=c*_+h*S+f*N,r[4]=c*g+h*T+f*P,r[7]=c*v+h*E+f*M,r[2]=u*_+d*S+m*N,r[5]=u*g+d*T+m*P,r[8]=u*v+d*E+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],f=h*o-l*c,u=l*a-h*r,d=c*r-o*a,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(l*n-s*o)*_,e[3]=u*_,e[4]=(h*t-s*a)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(n*a-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fu.makeScale(e,t)),this}rotate(e){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fu.makeRotation(-e)),this}translate(e,t){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$f.prototype.isMatrix3=!0;var bt=$f,Fu=new bt,cp=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let i={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ri]:{primaries:e,whitePoint:n,transfer:la,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var Ot=Kx();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=$r("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ou(s[o].image)):r.push(Ou(s[o]))}else r=Ou(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var Qx=0,Bu=new R,Fn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=mn,o=Gi,l=Tn,a=jn,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=ms(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Af;Fn.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],h=a[4],f=a[8],u=a[1],d=a[5],m=a[9],_=a[2],g=a[6],v=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(d+1)/2,N=(v+1)/2,P=(h+u)/4,M=(f+_)/4,A=(m+g)/4;return T>E&&T>N?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=P/n,r=M/n):E>N?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=P/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=M/r,s=A/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var rn=Qf,Cc=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var eh=class eh{constructor(e,t,n,s,r,o,l,a,c,h,f,u,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,h,f,u,d,m,_,g)}set(e,t,n,s,r,o,l,a,c,h,f,u,d,m,_,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=l,v[13]=a,v[2]=c,v[6]=h,v[10]=f,v[14]=u,v[3]=d,v[7]=m,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=l*h,_=l*f;t[0]=a*h,t[4]=-a*f,t[8]=c,t[1]=d+m*c,t[5]=u-_*c,t[9]=-l*a,t[2]=_-u*c,t[6]=m+d*c,t[10]=o*a}else if(e.order==="YXZ"){let u=a*h,d=a*f,m=c*h,_=c*f;t[0]=u+_*l,t[4]=m*l-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-l,t[2]=d*l-m,t[6]=_+u*l,t[10]=o*a}else if(e.order==="ZXY"){let u=a*h,d=a*f,m=c*h,_=c*f;t[0]=u-_*l,t[4]=-o*f,t[8]=m+d*l,t[1]=d+m*l,t[5]=o*h,t[9]=_-u*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=l*h,_=l*f;t[0]=a*h,t[4]=m*c-d,t[8]=u*c+_,t[1]=a*f,t[5]=_*c+u,t[9]=d*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let u=o*a,d=o*c,m=l*a,_=l*c;t[0]=a*h,t[4]=_-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-_*f}else if(e.order==="XZY"){let u=o*a,d=o*c,m=l*a,_=l*c;t[0]=a*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=l*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jx,e,ev)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ss.crossVectors(n,ii),Ss.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ss.crossVectors(n,ii)),Ss.normalize(),kl.crossVectors(ii,Ss),s[0]=Ss.x,s[4]=kl.x,s[8]=ii.x,s[1]=Ss.y,s[5]=kl.y,s[9]=ii.y,s[2]=Ss.z,s[6]=kl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],g=n[10],v=n[14],S=n[3],T=n[7],E=n[11],N=n[15],P=s[0],M=s[4],A=s[8],H=s[12],F=s[1],z=s[5],q=s[9],J=s[13],O=s[2],$=s[6],Q=s[10],K=s[14],ge=s[3],j=s[7],fe=s[11],pe=s[15];return r[0]=o*P+l*F+a*O+c*ge,r[4]=o*M+l*z+a*$+c*j,r[8]=o*A+l*q+a*Q+c*fe,r[12]=o*H+l*J+a*K+c*pe,r[1]=h*P+f*F+u*O+d*ge,r[5]=h*M+f*z+u*$+d*j,r[9]=h*A+f*q+u*Q+d*fe,r[13]=h*H+f*J+u*K+d*pe,r[2]=m*P+_*F+g*O+v*ge,r[6]=m*M+_*z+g*$+v*j,r[10]=m*A+_*q+g*Q+v*fe,r[14]=m*H+_*J+g*K+v*pe,r[3]=S*P+T*F+E*O+N*ge,r[7]=S*M+T*z+E*$+N*j,r[11]=S*A+T*q+E*Q+N*fe,r[15]=S*H+T*J+E*K+N*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],_=e[7],g=e[11],v=e[15],S=a*d-c*u,T=l*d-c*f,E=l*u-a*f,N=o*d-c*h,P=o*u-a*h,M=o*f-l*h;return t*(_*S-g*T+v*E)-n*(m*S-g*N+v*P)+s*(m*T-_*N+v*M)-r*(m*E-_*P+g*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],h=e[10];return t*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],_=e[13],g=e[14],v=e[15],S=t*l-n*o,T=t*a-s*o,E=t*c-r*o,N=n*a-s*l,P=n*c-r*l,M=s*c-r*a,A=h*_-f*m,H=h*g-u*m,F=h*v-d*m,z=f*g-u*_,q=f*v-d*_,J=u*v-d*g,O=S*J-T*q+E*z+N*F-P*H+M*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/O;return e[0]=(l*J-a*q+c*z)*$,e[1]=(s*q-n*J-r*z)*$,e[2]=(_*M-g*P+v*N)*$,e[3]=(u*P-f*M-d*N)*$,e[4]=(a*F-o*J-c*H)*$,e[5]=(t*J-s*F+r*H)*$,e[6]=(g*E-m*M-v*T)*$,e[7]=(h*M-u*E+d*T)*$,e[8]=(o*q-l*F+c*A)*$,e[9]=(n*F-t*q-r*A)*$,e[10]=(m*P-_*E+v*S)*$,e[11]=(f*E-h*P-d*S)*$,e[12]=(l*H-o*z-a*A)*$,e[13]=(t*z-n*H+s*A)*$,e[14]=(_*T-m*N-g*S)*$,e[15]=(h*N-f*T+u*S)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,f=l+l,u=r*c,d=r*h,m=r*f,_=o*h,g=o*f,v=l*f,S=a*c,T=a*h,E=a*f,N=n.x,P=n.y,M=n.z;return s[0]=(1-(_+v))*N,s[1]=(d+E)*N,s[2]=(m-T)*N,s[3]=0,s[4]=(d-E)*P,s[5]=(1-(u+v))*P,s[6]=(g+S)*P,s[7]=0,s[8]=(m+T)*M,s[9]=(g-S)*M,s[10]=(1-(u+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),l=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/l,f=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,t.setFromRotationMatrix(Mi),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=pi,a=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,_;if(a)m=r/(o-r),_=o*r/(o-r);else if(l===pi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Kr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=pi,a=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,_;if(a)m=1/(o-r),_=o/(o-r);else if(l===pi)m=-2/(o-r),_=-(o+r)/(o-r);else if(l===Kr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};eh.prototype.isMatrix4=!0;var Nt=eh,Cr=new R,Mi=new Nt,jx=new R(0,0,0),ev=new R(1,1,1),Ss=new R,kl=new R,ii=new R,up=new Nt,fp=new Kt,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fp.setFromEuler(this),this.setFromQuaternion(fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,dp=new R,Ir=new Kt,Ki=new Nt,Gl=new R,qo=new R,nv=new R,iv=new Kt,pp=new R(1,0,0),mp=new R(0,1,0),gp=new R(0,0,1),xp={type:"added"},sv={type:"removed"},Pr={type:"childadded",child:null},Hu={type:"childremoved",child:null},gn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new gi,n=new Kt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new bt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return dp.copy(e).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gl.copy(e):Gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(qo,Gl,this.up):Ki.lookAt(Gl,qo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),Hu.child=e,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];r(e.shapes,f)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new R(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),v=this._getHandJoint(c,_);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=zf(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zu(o,r,e+1/3),this.g=zu(o,r,e),this.b=zu(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=D0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Ot.workingToColorSpace(Un.copy(this),e),Math.round(Dt(Un.r*255,0,255))*65536+Math.round(Dt(Un.g*255,0,255))*256+Math.round(Dt(Un.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=h<=.5?f/(o+l):f/(2-o-l),o){case n:a=(s-r)/f+(s<r?6:0);break;case s:a=(r-n)/f+2;break;case r:a=(n-s)/f+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=_n){Ot.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Vl);let n=sa(Ts.h,Vl.h,t),s=sa(Ts.s,Vl.s,t),r=sa(Ts.l,Vl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ze;Ze.NAMES=D0;var ua=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fa=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new R,$i=new R,ku=new R,Qi=new R,Nr=new R,Dr=new R,vp=new R,Gu=new R,Vu=new R,Wu=new R,qu=new rn,Xu=new rn,Yu=new rn,ns=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),$i.subVectors(n,t),ku.subVectors(e,t);let o=Ei.dot(Ei),l=Ei.dot($i),a=Ei.dot(ku),c=$i.dot($i),h=$i.dot(ku),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*a-l*h)*u,m=(o*h-l*a)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,Qi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Qi.x),a.addScaledVector(o,Qi.y),a.addScaledVector(l,Qi.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return qu.setScalar(0),Xu.setScalar(0),Yu.setScalar(0),qu.fromBufferAttribute(e,t),Xu.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qu,r.x),o.addScaledVector(Xu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),$i.subVectors(e,t),Ei.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ei.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Nr.subVectors(s,n),Dr.subVectors(r,n),Gu.subVectors(e,n);let a=Nr.dot(Gu),c=Dr.dot(Gu);if(a<=0&&c<=0)return t.copy(n);Vu.subVectors(e,s);let h=Nr.dot(Vu),f=Dr.dot(Vu);if(h>=0&&f<=h)return t.copy(s);let u=a*f-h*c;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),t.copy(n).addScaledVector(Nr,o);Wu.subVectors(e,r);let d=Nr.dot(Wu),m=Dr.dot(Wu);if(m>=0&&d<=m)return t.copy(r);let _=d*c-a*m;if(_<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Dr,l);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return vp.subVectors(r,s),l=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(vp,l);let v=1/(g+_+u);return o=_*v,l=u*v,t.copy(n).addScaledVector(Nr,o).addScaledVector(Dr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),ql.subVectors(this.max,Xo),Lr.subVectors(e.a,Xo),Ur.subVectors(e.b,Xo),Fr.subVectors(e.c,Xo),ws.subVectors(Ur,Lr),bs.subVectors(Fr,Ur),Ks.subVectors(Lr,Fr);let t=[0,-ws.z,ws.y,0,-bs.z,bs.y,0,-Ks.z,Ks.y,ws.z,0,-ws.x,bs.z,0,-bs.x,Ks.z,0,-Ks.x,-ws.y,ws.x,0,-bs.y,bs.x,0,-Ks.y,Ks.x,0];return!Zu(t,Lr,Ur,Fr,ql)||(t=[1,0,0,0,1,0,0,0,1],!Zu(t,Lr,Ur,Fr,ql))?!1:(Xl.crossVectors(ws,bs),t=[Xl.x,Xl.y,Xl.z],Zu(t,Lr,Ur,Fr,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new R,new R,new R,new R,new R,new R,new R,new R],Si=new R,Wl=new On,Lr=new R,Ur=new R,Fr=new R,ws=new R,bs=new R,Ks=new R,Xo=new R,ql=new R,Xl=new R,$s=new R;function Zu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let l=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),a=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var is=ov();function ov(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function av(i){Math.abs(i)>65504&&ht("DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),is.floatView[0]=i;let e=is.uint32View[0],t=e>>23&511;return is.baseTable[t]+((e&8388607)>>is.shiftTable[t])}function lv(i){let e=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[e]+(i&1023)]+is.exponentTable[e],is.floatView[0]}var Ge=class{static toHalfFloat(e){return av(e)}static fromHalfFloat(e){return lv(e)}},yn=new R,Yl=new ue,cv=0,cn=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.array)}};var da=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hv=new On,Yo=new R,Ju=new R,Bi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Ju)),this.expandByPoint(Yo.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uv=0,fi=new Nt,Ku=new gn,Or=new R,si=new On,Zo=new On,Cn=new R,kt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dx(e)?pa:da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Zo.setFromBufferAttribute(l),this.morphTargetsRelative?(Cn.addVectors(si.min,Zo.min),si.expandByPoint(Cn),Cn.addVectors(si.max,Zo.max),si.expandByPoint(Cn)):(si.expandByPoint(Zo.min),si.expandByPoint(Zo.max))}si.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Cn.fromBufferAttribute(l,c),a&&(Or.fromBufferAttribute(e,c),Cn.add(Or)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new R,a[H]=new R;let h=new R,f=new R,u=new R,d=new ue,m=new ue,_=new ue,g=new R,v=new R;function S(H,F,z){c[H]=c[F]=c[z]=1,h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,F),u.fromBufferAttribute(n,z),d.fromBufferAttribute(r,H),m.fromBufferAttribute(r,F),_.fromBufferAttribute(r,z),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let q=1/(m.x*_.y-_.x*m.y);isFinite(q)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(q),v.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(q),l[H].add(g),l[F].add(g),l[z].add(g),a[H].add(v),a[F].add(v),a[z].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let H=0,F=T.length;H<F;++H){let z=T[H],q=z.start,J=z.count;for(let O=q,$=q+J;O<$;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new R,N=new R,P=new R,M=new R;function A(H){P.fromBufferAttribute(s,H),M.copy(P);let F=l[H];E.copy(F),E.sub(P.multiplyScalar(P.dot(F))).normalize(),N.crossVectors(M,F);let q=N.dot(a[H])<0?-1:1;o.setXYZW(H,E.x,E.y,E.z,q)}for(let H=0,F=n.count;H<F;++H)c[H]&&A(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,l=new R,a=new R,c=new R,h=new R,f=new R;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(h),a.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(a.length*h),d=0,m=0;for(let _=0,g=a.length;_<g;_++){l.isInterleavedBufferAttribute?d=a[_]*l.data.stride+l.offset:d=a[_]*h;for(let v=0;v<h;v++)u[m++]=c[d++]}return new cn(u,h,f)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);a.push(d)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[a]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new R,no=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?zh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.data.array)}},$u=new R,fv=new R,dv=new bt,$n=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$u.subVectors(n,t).cross(fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dv.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pv=0,wi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=uo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=wf,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qn=class extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Jo=new R,Hr=new R,zr=new R,kr=new ue,Ko=new ue,L0=new Nt,Zl=new R,$o=new R,Jl=new R,_p=new ue,Qu=new ue,Mp=new ue,oi=class extends gn{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ma(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new no(n,3,0,!1)),Br.setAttribute("uv",new no(n,2,3,!1))}this.geometry=Br,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),L0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Kl(Zl.set(-.5,-.5,0),zr,o,Hr,s,r),Kl($o.set(.5,-.5,0),zr,o,Hr,s,r),Kl(Jl.set(.5,.5,0),zr,o,Hr,s,r),_p.set(0,0),Qu.set(1,0),Mp.set(1,1);let l=e.ray.intersectTriangle(Zl,$o,Jl,!1,Jo);if(l===null&&(Kl($o.set(-.5,.5,0),zr,o,Hr,s,r),Qu.set(0,1),l=e.ray.intersectTriangle(Zl,Jl,$o,!1,Jo),l===null))return;let a=e.ray.origin.distanceTo(Jo);a<e.near||a>e.far||t.push({distance:a,point:Jo.clone(),uv:ns.getInterpolation(Jo,Zl,$o,Jl,_p,Qu,Mp,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Kl(i,e,t,n,s,r){kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*kr.x-s*kr.y,Ko.y=s*kr.x+r*kr.y):Ko.copy(kr),i.copy(e),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(L0)}var es=new R,ju=new R,$l=new R,Ql=new R,tr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ju.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Ql.copy(this.origin).sub(ju);let r=e.distanceTo(t)*.5,o=-this.direction.dot($l),l=Ql.dot(this.direction),a=-Ql.dot($l),c=Ql.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*a-l,u=o*l-a,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*l)+u*(o*f+u+2*a)+c}else u=r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;else u=-r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;else u<=-m?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-a),r),d=u*(u+2*a)+c):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-a),r),d=-f*f+u*(u+2*a)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),d=-f*f+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ju).addScaledVector($l,u),d}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(e.min.z-u.z)*f,a=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,a=(e.min.z-u.z)*f),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,v=n.x-o.x,S=n.y-o.y,T=n.z-o.z,E=Math.abs(a),N=Math.abs(c),P=Math.abs(h),M,A,H,F,z,q,J,O,$,Q,K,ge;if(E>=N&&E>=P?(H=a,q=f,$=m,ge=v,a>=0?(M=c,A=h,F=u,z=d,J=_,O=g,Q=S,K=T):(M=h,A=c,F=d,z=u,J=g,O=_,Q=T,K=S)):N>=P?(H=c,q=u,$=_,ge=S,c>=0?(M=h,A=a,F=d,z=f,J=g,O=m,Q=T,K=v):(M=a,A=h,F=f,z=d,J=m,O=g,Q=v,K=T)):(H=h,q=d,$=g,ge=T,h>=0?(M=a,A=c,F=f,z=u,J=m,O=_,Q=v,K=S):(M=c,A=a,F=u,z=f,J=_,O=m,Q=S,K=v)),H===0)return null;let j=M/H,fe=A/H,pe=1/H,Be=F-j*q,et=z-fe*q,re=J-j*$,Ie=O-fe*$,qe=Q-j*ge,it=K-fe*ge,ve=qe*Ie-it*re,te=Be*it-et*qe,Le=re*et-Ie*Be;if(s){if(ve<0||te<0||Le<0)return null}else if((ve<0||te<0||Le<0)&&(ve>0||te>0||Le>0))return null;let Ee=ve+te+Le;if(Ee===0)return null;let Qe=pe*(ve*q+te*$+Le*ge);return(Ee>0?Qe<0:Qe>0)?null:this.at(Qe/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ep=new Nt,Qs=new tr,jl=new Bi,Sp=new R,ec=new R,tc=new R,nc=new R,ef=new R,ic=new R,Tp=new R,sc=new R,ee=class extends gn{constructor(e=new kt,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){ic.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],f=r[a];h!==0&&(ef.fromBufferAttribute(f,e),o?ic.addScaledVector(ef,h):ic.addScaledVector(ef.sub(t),h))}t.add(ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(jl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(jl,Sp)===null||Qs.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(Ep.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Ep),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],v=o[g.materialIndex],S=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=S,N=T;E<N;E+=3){let P=l.getX(E),M=l.getX(E+1),A=l.getX(E+2);s=rc(this,v,e,n,c,h,f,P,M,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,v=_;g<v;g+=3){let S=l.getX(g),T=l.getX(g+1),E=l.getX(g+2);s=rc(this,o,e,n,c,h,f,S,T,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],v=o[g.materialIndex],S=Math.max(g.start,d.start),T=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let E=S,N=T;E<N;E+=3){let P=E,M=E+1,A=E+2;s=rc(this,v,e,n,c,h,f,P,M,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,v=_;g<v;g+=3){let S=g,T=g+1,E=g+2;s=rc(this,o,e,n,c,h,f,S,T,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function mv(i,e,t,n,s,r,o,l){let a;if(e.side===Mn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Us,l),a===null)return null;sc.copy(l),sc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sc);return c<t.near||c>t.far?null:{distance:c,point:sc.clone(),object:i}}function rc(i,e,t,n,s,r,o,l,a,c){i.getVertexPosition(l,ec),i.getVertexPosition(a,tc),i.getVertexPosition(c,nc);let h=mv(i,e,t,n,ec,tc,nc,Tp);if(h){let f=new R;ns.getBarycoord(Tp,ec,tc,nc,f),s&&(h.uv=ns.getInterpolatedAttribute(s,l,a,c,f,new ue)),r&&(h.uv1=ns.getInterpolatedAttribute(r,l,a,c,f,new ue)),o&&(h.normal=ns.getInterpolatedAttribute(o,l,a,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new R,materialIndex:0};ns.getNormal(ec,tc,nc,u.normal),h.face=u,h.barycoord=f}return h}var nr=class extends Fn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Pn,h=Pn,f,u){super(null,o,l,a,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Nt,wp=new Nt,oc=[],bp=new On,gv=new Nt,Qo=new ee,jo=new Bi,Hi=class extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),bp.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),jo.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),wp.multiplyMatrices(n,Gr),Qo.matrixWorld=wp,Qo.raycast(e,oc);for(let o=0,l=oc.length;o<l;o++){let a=oc[o];a.instanceId=r,a.object=this,t.push(a)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,ds,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new Bi,xv=new ue(.5,.5),ac=new R,Rs=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],g=r[10],v=r[11],S=r[12],T=r[13],E=r[14],N=r[15];if(s[0].setComponents(c-o,d-h,v-m,N-S).normalize(),s[1].setComponents(c+o,d+h,v+m,N+S).normalize(),s[2].setComponents(c+l,d+f,v+_,N+T).normalize(),s[3].setComponents(c-l,d-f,v-_,N-T).normalize(),n)s[4].setComponents(a,u,g,E).normalize(),s[5].setComponents(c-a,d-u,v-g,N-E).normalize();else if(s[4].setComponents(c-a,d-u,v-g,N-E).normalize(),t===pi)s[5].setComponents(c+a,d+u,v+g,N+E).normalize();else if(t===Kr)s[5].setComponents(a,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=xv.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ap=new Nt,Pc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Ap,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ir=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nc=new R,Dc=new R,Rp=new Nt,ea=new tr,lc=new Bi,tf=new R,Cp=new R,Lc=class extends gn{constructor(e=new kt,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nc.fromBufferAttribute(t,s-1),Dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nc.distanceTo(Dc);e.setAttribute("lineDistance",new ft(n,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Rp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(Rp);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let v=h.getX(_),S=h.getX(_+1),T=cc(this,e,ea,a,v,S,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),v=cc(this,e,ea,a,_,g,m-1);v&&t.push(v)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=c){let v=cc(this,e,ea,a,_,_+1,_);v&&t.push(v)}if(this.isLineLoop){let _=cc(this,e,ea,a,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function cc(i,e,t,n,s,r,o){let l=i.geometry.attributes.position;if(Nc.fromBufferAttribute(l,s),Dc.fromBufferAttribute(l,r),t.distanceSqToSegment(Nc,Dc,tf,Cp)>n)return;tf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tf);if(!(c<e.near||c>e.far))return{distance:c,point:Cp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ip=new R,Pp=new R,io=class extends Lc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ip.fromBufferAttribute(t,s),Pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ip.distanceTo(Pp);e.setAttribute("lineDistance",new ft(n,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Nt,uf=new tr,hc=new Bi,uc=new R,sr=class extends gn{constructor(e=new kt,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Np.copy(s).invert(),uf.copy(e.ray).applyMatrix4(Np);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,_=d;m<_;m++){let g=c.getX(m);uc.fromBufferAttribute(f,g),Dp(uc,g,a,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,_=d;m<_;m++)uc.fromBufferAttribute(f,m),Dp(uc,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Dp(i,e,t,n,s,r,o){let l=uf.distanceSqToPoint(i);if(l<t){let a=new R;uf.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ga=class extends Fn{constructor(e=[],t=ur,n,s,r,o,l,a,c,h){super(e,t,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends Fn{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends Fn{constructor(e,t,n=Ri,s,r,o,l=Pn,a=Pn,c,h=rs,f=1){if(h!==rs&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends os{constructor(e,t=Ri,n=ur,s,r,o=Pn,l=Pn,a,c=rs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rt=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function m(_,g,v,S,T,E,N,P,M,A,H){let F=E/M,z=N/A,q=E/2,J=N/2,O=P/2,$=M+1,Q=A+1,K=0,ge=0,j=new R;for(let fe=0;fe<Q;fe++){let pe=fe*z-J;for(let Be=0;Be<$;Be++){let et=Be*F-q;j[_]=et*S,j[g]=pe*T,j[v]=O,c.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[v]=P>0?1:-1,h.push(j.x,j.y,j.z),f.push(Be/M),f.push(1-fe/A),K+=1}}for(let fe=0;fe<A;fe++)for(let pe=0;pe<M;pe++){let Be=u+pe+$*fe,et=u+pe+$*(fe+1),re=u+(pe+1)+$*(fe+1),Ie=u+(pe+1)+$*fe;a.push(Be,et,Ie),a.push(et,re,Ie),ge+=6}l.addGroup(d,ge,H),d+=ge,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},nn=class i extends kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,_=s+1,g=new R,v=new R;for(let S=0;S<=m;S++){let T=0,E=0,N=0,P=0;if(S<=n){let H=S/n,F=H*Math.PI/2;E=-h-e*Math.cos(F),N=e*Math.sin(F),P=-e*Math.cos(F),T=H*f}else if(S<=n+r){let H=(S-n)/r;E=-h+H*t,N=e,P=0,T=f+H*u}else{let H=(S-n-r)/n,F=H*Math.PI/2;E=h+e*Math.sin(F),N=e*Math.cos(F),P=e*Math.sin(F),T=f+u+H*f}let M=Math.max(0,Math.min(1,T/d)),A=0;S===0?A=.5/s:S===m&&(A=-.5/s);for(let H=0;H<=s;H++){let F=H/s,z=F*Math.PI*2,q=Math.sin(z),J=Math.cos(z);v.x=-N*J,v.y=E,v.z=N*q,l.push(v.x,v.y,v.z),g.set(-N*J,P,N*q),g.normalize(),a.push(g.x,g.y,g.z),c.push(F+A,M)}if(S>0){let H=(S-1)*_;for(let F=0;F<s;F++){let z=H+F,q=H+F+1,J=S*_+F,O=S*_+F+1;o.push(z,q,J),o.push(q,O,J)}}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ya=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new R,h=new ue;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,a.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],g=n/2,v=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function S(){let E=new R,N=new R,P=0,M=(t-e)/n;for(let A=0;A<=r;A++){let H=[],F=A/r,z=F*(t-e)+e;for(let q=0;q<=s;q++){let J=q/s,O=J*a+l,$=Math.sin(O),Q=Math.cos(O);N.x=z*$,N.y=-F*n+g,N.z=z*Q,f.push(N.x,N.y,N.z),E.set($,M,Q).normalize(),u.push(E.x,E.y,E.z),d.push(J,1-F),H.push(m++)}_.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let F=_[H][A],z=_[H+1][A],q=_[H+1][A+1],J=_[H][A+1];(e>0||H!==0)&&(h.push(F,z,J),P+=3),(t>0||H!==r-1)&&(h.push(z,q,J),P+=3)}c.addGroup(v,P,0),v+=P}function T(E){let N=m,P=new ue,M=new R,A=0,H=E===!0?e:t,F=E===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*F,0),u.push(0,F,0),d.push(.5,.5),m++;let z=m;for(let q=0;q<=s;q++){let O=q/s*a+l,$=Math.cos(O),Q=Math.sin(O);M.x=H*Q,M.y=g*F,M.z=H*$,f.push(M.x,M.y,M.z),u.push(0,F,0),P.x=$*.5+.5,P.y=Q*.5*F+.5,d.push(P.x,P.y),m++}for(let q=0;q<s;q++){let J=N+q,O=z+q;E===!0?h.push(O,O+1,J):h.push(O+1,O,J),A+=3}c.addGroup(v,A,E===!0?1:2),v+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class i extends kt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(S){let T=new R,E=new R,N=new R;for(let P=0;P<t.length;P+=3)d(t[P+0],T),d(t[P+1],E),d(t[P+2],N),a(T,E,N,S)}function a(S,T,E,N){let P=N+1,M=[];for(let A=0;A<=P;A++){M[A]=[];let H=S.clone().lerp(E,A/P),F=T.clone().lerp(E,A/P),z=P-A;for(let q=0;q<=z;q++)q===0&&A===P?M[A][q]=H:M[A][q]=H.clone().lerp(F,q/z)}for(let A=0;A<P;A++)for(let H=0;H<2*(P-A)-1;H++){let F=Math.floor(H/2);H%2===0?(u(M[A][F+1]),u(M[A+1][F]),u(M[A][F])):(u(M[A][F+1]),u(M[A+1][F+1]),u(M[A+1][F]))}}function c(S){let T=new R;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(S),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function h(){let S=new R;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let E=g(S)/2/Math.PI+.5,N=v(S)/Math.PI+.5;o.push(E,1-N)}m(),f()}function f(){for(let S=0;S<o.length;S+=6){let T=o[S+0],E=o[S+2],N=o[S+4],P=Math.max(T,E,N),M=Math.min(T,E,N);P>.9&&M<.1&&(T<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,T){let E=S*3;T.x=e[E+0],T.y=e[E+1],T.z=e[E+2]}function m(){let S=new R,T=new R,E=new R,N=new R,P=new ue,M=new ue,A=new ue;for(let H=0,F=0;H<r.length;H+=9,F+=6){S.set(r[H+0],r[H+1],r[H+2]),T.set(r[H+3],r[H+4],r[H+5]),E.set(r[H+6],r[H+7],r[H+8]),P.set(o[F+0],o[F+1]),M.set(o[F+2],o[F+3]),A.set(o[F+4],o[F+5]),N.copy(S).add(T).add(E).divideScalar(3);let z=g(N);_(P,F+0,S,z),_(M,F+2,T,z),_(A,F+4,E,z)}}function _(S,T,E,N){N<0&&S.x===1&&(o[T]=S.x-1),E.x===0&&E.z===0&&(o[T]=N/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new ue:new R);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],l=new R,a=new Nt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(Dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=a-this.aX,d=c-this.aY;a=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uc=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wf(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,f){let u=(o-r)/c-(l-r)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+f)+(a-l)/f;u*=h,d*=h,s(o,l,u,d)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var Lp=new R,Up=new R,nf=new Wf,sf=new Wf,rf=new Wf,Fc=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),c=Up);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Lp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),nf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,g),sf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,g),rf.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),sf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),rf.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(nf.calc(a),sf.calc(a),rf.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function vv(i,e){let t=1-i;return t*t*e}function yv(i,e){return 2*(1-i)*i*e}function _v(i,e){return i*i*e}function ra(i,e,t,n){return vv(i,e)+yv(i,t)+_v(i,n)}function Mv(i,e){let t=1-i;return t*t*t*e}function Ev(i,e){let t=1-i;return 3*t*t*i*e}function Sv(i,e){return 3*(1-i)*i*i*e}function Tv(i,e){return i*i*i*e}function oa(i,e,t,n,s){return Mv(i,e)+Ev(i,t)+Sv(i,n)+Tv(i,s)}var Ma=class extends qn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(oa(e,s.x,r.x,o.x,l.x),oa(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends qn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(oa(e,s.x,r.x,o.x,l.x),oa(e,s.y,r.y,o.y,l.y),oa(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends qn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends qn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends qn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends qn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y),ra(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(l,a.x,c.x,h.x,f.x),Fp(l,a.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Fc,CubicBezierCurve:Ma,CubicBezierCurve3:Oc,EllipseCurve:so,LineCurve:Ea,LineCurve3:Bc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ta,SplineCurve:wa}),zc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rr=class extends zc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sa(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Ma(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new so(e,t,n,s,r,o,l,a);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xn=class extends rr{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rr().fromJSON(s))}return this}};function wv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=U0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Iv(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let h=l,f=a;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<l&&(l=d),m<a&&(a=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-l,f-a),c=c!==0?32767/c:0}return ba(r,o,t,l,a,c,0),o}function U0(i,e,t,n,s){let r;if(s===kv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Op(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Op(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(Ra(r),r=r.next),r}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ro(t,t.next)||ln(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Uv(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Av(i,n,s,r):bv(i)){e.push(a.i,i.i,c.i),Ra(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Rv(or(i),e),ba(i,e,t,n,s,r,2)):o===2&&Cv(i,e,t,n,s,r):ba(or(i),e,t,n,s,r,1);break}}}function bv(i){let e=i.prev,t=i,n=i.next;if(ln(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(l,a,c),u=Math.max(s,r,o),d=Math.max(l,a,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ta(s,l,r,a,o,c,m.x,m.y)&&ln(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Av(i,e,t,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(l,a,c),m=Math.min(h,f,u),_=Math.max(l,a,c),g=Math.max(h,f,u),v=ff(d,m,e,t,n),S=ff(_,g,e,t,n),T=i.prevZ,E=i.nextZ;for(;T&&T.z>=v&&E&&E.z<=S;){if(T.x>=d&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&ta(l,h,a,f,c,u,T.x,T.y)&&ln(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&ta(l,h,a,f,c,u,E.x,E.y)&&ln(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=v;){if(T.x>=d&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&ta(l,h,a,f,c,u,T.x,T.y)&&ln(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=S;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&ta(l,h,a,f,c,u,E.x,E.y)&&ln(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Rv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ro(n,s)&&O0(n,t,t.next,s)&&Aa(n,s)&&Aa(s,n)&&(e.push(n.i,t.i,s.i),Ra(t),Ra(t.next),t=i=s),t=t.next}while(t!==i);return or(t)}function Cv(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Bv(o,l)){let a=B0(o,l);o=or(o,o.next),a=or(a,a.next),ba(o,e,t,n,s,r,0),ba(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Iv(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=U0(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Ov(c))}s.sort(Pv);for(let r=0;r<s.length;r++)t=Nv(s[r],t);return t}function Pv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nv(i,e){let t=Dv(i,e);if(!t)return e;let n=B0(t,i);return or(n,n.next),or(t,t.next)}function Dv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ro(i,t))return t;do{if(ro(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&F0(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Aa(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Lv(o,t)))&&(o=t,h=f)}t=t.next}while(t!==l);return o}function Lv(i,e){return ln(i.prev,i,e.prev)<0&&ln(e.next,i,i.next)<0}function Uv(i,e,t,n){let s=i;do s.z===0&&(s.z=ff(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ff(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ov(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function F0(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function ta(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&F0(i,e,t,n,s,r,o,l)}function Bv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hv(i,e)&&(Aa(i,e)&&Aa(e,i)&&zv(i,e)&&(ln(i.prev,i,e.prev)||ln(i,e.prev,e))||ro(i,e)&&ln(i.prev,i,i.next)>0&&ln(e.prev,e,e.next)>0)}function ln(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ro(i,e){return i.x===e.x&&i.y===e.y}function O0(i,e,t,n){let s=dc(ln(i,e,t)),r=dc(ln(i,e,n)),o=dc(ln(t,n,i)),l=dc(ln(t,n,e));return!!(s!==r&&o!==l||s===0&&fc(i,t,e)||r===0&&fc(i,n,e)||o===0&&fc(t,i,n)||l===0&&fc(t,e,n))}function fc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dc(i){return i>0?1:i<0?-1:0}function Hv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&O0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Aa(i,e){return ln(i.prev,i,i.next)<0?ln(i,e,i.next)>=0&&ln(i,i.prev,e)>=0:ln(i,e,i.prev)<0||ln(i,i.next,e)<0}function zv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function B0(i,e){let t=df(i.i,i.x,i.y),n=df(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Op(i,e,t,n){let s=df(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function df(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pf=class{static triangulate(e,t,n=2){return wv(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bp(e),Hp(n,e);let o=e.length;t.forEach(Bp);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Hp(n,t[a]);let l=pf.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var as=class i extends kt{constructor(e=new Xn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Gv,T,E=!1,N,P,M,A;if(v){T=v.getSpacedPoints(h),E=!0,u=!1;let ae=v.isCatmullRomCurve3?v.closed:!1;N=v.computeFrenetFrames(h,ae),P=new R,M=new R,A=new R}u||(g=0,d=0,m=0,_=0);let H=l.extractPoints(c),F=H.shape,z=H.holes;if(!Ti.isClockWise(F)){F=F.reverse();for(let ae=0,de=z.length;ae<de;ae++){let xe=z[ae];Ti.isClockWise(xe)&&(z[ae]=xe.reverse())}}function J(ae){let xe=10000000000000001e-36,De=ae[0];for(let be=1;be<=ae.length;be++){let st=be%ae.length,tt=ae[st],vt=tt.x-De.x,Tt=tt.y-De.y,St=vt*vt+Tt*Tt,k=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(De.x),Math.abs(De.y)),Ut=xe*k*k;if(St<=Ut){ae.splice(st,1),be--;continue}De=tt}}J(F),z.forEach(J);let O=z.length,$=F;for(let ae=0;ae<O;ae++){let de=z[ae];F=F.concat(de)}function Q(ae,de,xe){return de||Mt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(de,xe)}let K=F.length;function ge(ae,de,xe){let De,be,st,tt=ae.x-de.x,vt=ae.y-de.y,Tt=xe.x-ae.x,St=xe.y-ae.y,k=tt*tt+vt*vt,Ut=tt*St-vt*Tt;if(Math.abs(Ut)>Number.EPSILON){let ot=Math.sqrt(k),wt=Math.sqrt(Tt*Tt+St*St),Me=de.x-vt/ot,yt=de.y+tt/ot,$e=xe.x-St/wt,pt=xe.y+Tt/wt,L=(($e-Me)*St-(pt-yt)*Tt)/(tt*St-vt*Tt);De=Me+tt*L-ae.x,be=yt+vt*L-ae.y;let w=De*De+be*be;if(w<=2)return new ue(De,be);st=Math.sqrt(w/2)}else{let ot=!1;tt>Number.EPSILON?Tt>Number.EPSILON&&(ot=!0):tt<-Number.EPSILON?Tt<-Number.EPSILON&&(ot=!0):Math.sign(vt)===Math.sign(St)&&(ot=!0),ot?(De=-vt,be=tt,st=Math.sqrt(k)):(De=tt,be=vt,st=Math.sqrt(k/2))}return new ue(De/st,be/st)}let j=[];for(let ae=0,de=$.length,xe=de-1,De=ae+1;ae<de;ae++,xe++,De++)xe===de&&(xe=0),De===de&&(De=0),j[ae]=ge($[ae],$[xe],$[De]);let fe=[],pe,Be=j.concat();for(let ae=0,de=O;ae<de;ae++){let xe=z[ae];pe=[];for(let De=0,be=xe.length,st=be-1,tt=De+1;De<be;De++,st++,tt++)st===be&&(st=0),tt===be&&(tt=0),pe[De]=ge(xe[De],xe[st],xe[tt]);fe.push(pe),Be=Be.concat(pe)}let et;if(g===0)et=Ti.triangulateShape($,z);else{let ae=[],de=[];for(let xe=0;xe<g;xe++){let De=xe/g,be=d*Math.cos(De*Math.PI/2),st=m*Math.sin(De*Math.PI/2)+_;for(let tt=0,vt=$.length;tt<vt;tt++){let Tt=Q($[tt],j[tt],st);te(Tt.x,Tt.y,-be),De===0&&ae.push(Tt)}for(let tt=0,vt=O;tt<vt;tt++){let Tt=z[tt];pe=fe[tt];let St=[];for(let k=0,Ut=Tt.length;k<Ut;k++){let ot=Q(Tt[k],pe[k],st);te(ot.x,ot.y,-be),De===0&&St.push(ot)}De===0&&de.push(St)}}et=Ti.triangulateShape(ae,de)}let re=et.length,Ie=m+_;for(let ae=0;ae<K;ae++){let de=u?Q(F[ae],Be[ae],Ie):F[ae];E?(M.copy(N.normals[0]).multiplyScalar(de.x),P.copy(N.binormals[0]).multiplyScalar(de.y),A.copy(T[0]).add(M).add(P),te(A.x,A.y,A.z)):te(de.x,de.y,0)}for(let ae=1;ae<=h;ae++)for(let de=0;de<K;de++){let xe=u?Q(F[de],Be[de],Ie):F[de];E?(M.copy(N.normals[ae]).multiplyScalar(xe.x),P.copy(N.binormals[ae]).multiplyScalar(xe.y),A.copy(T[ae]).add(M).add(P),te(A.x,A.y,A.z)):te(xe.x,xe.y,f/h*ae)}for(let ae=g-1;ae>=0;ae--){let de=ae/g,xe=d*Math.cos(de*Math.PI/2),De=m*Math.sin(de*Math.PI/2)+_;for(let be=0,st=$.length;be<st;be++){let tt=Q($[be],j[be],De);te(tt.x,tt.y,f+xe)}for(let be=0,st=z.length;be<st;be++){let tt=z[be];pe=fe[be];for(let vt=0,Tt=tt.length;vt<Tt;vt++){let St=Q(tt[vt],pe[vt],De);E?te(St.x,St.y+T[h-1].y,T[h-1].x+xe):te(St.x,St.y,f+xe)}}}qe(),it();function qe(){let ae=s.length/3;if(u){let de=0,xe=K*de;for(let De=0;De<re;De++){let be=et[De];Le(be[2]+xe,be[1]+xe,be[0]+xe)}de=h+g*2,xe=K*de;for(let De=0;De<re;De++){let be=et[De];Le(be[0]+xe,be[1]+xe,be[2]+xe)}}else{for(let de=0;de<re;de++){let xe=et[de];Le(xe[2],xe[1],xe[0])}for(let de=0;de<re;de++){let xe=et[de];Le(xe[0]+K*h,xe[1]+K*h,xe[2]+K*h)}}n.addGroup(ae,s.length/3-ae,0)}function it(){let ae=s.length/3,de=0;ve($,de),de+=$.length;for(let xe=0,De=z.length;xe<De;xe++){let be=z[xe];ve(be,de),de+=be.length}n.addGroup(ae,s.length/3-ae,1)}function ve(ae,de){let xe=ae.length;for(;--xe>=0;){let De=xe,be=xe-1;be<0&&(be=ae.length-1);for(let st=0,tt=h+g*2;st<tt;st++){let vt=K*st,Tt=K*(st+1),St=de+De+vt,k=de+be+vt,Ut=de+be+Tt,ot=de+De+Tt;Ee(St,k,Ut,ot)}}}function te(ae,de,xe){a.push(ae),a.push(de),a.push(xe)}function Le(ae,de,xe){Qe(ae),Qe(de),Qe(xe);let De=s.length/3,be=S.generateTopUV(n,s,De-3,De-2,De-1);Ve(be[0]),Ve(be[1]),Ve(be[2])}function Ee(ae,de,xe,De){Qe(ae),Qe(de),Qe(De),Qe(de),Qe(xe),Qe(De);let be=s.length/3,st=S.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);Ve(st[0]),Ve(st[1]),Ve(st[3]),Ve(st[1]),Ve(st[2]),Ve(st[3])}function Qe(ae){s.push(a[ae*3+0]),s.push(a[ae*3+1]),s.push(a[ae*3+2])}function Ve(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hc[s.type]().fromJSON(s)),new i(n,e.options)}},Gv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(l,a),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new ue(o,1-a),new ue(c,1-f),new ue(u,1-m),new ue(_,1-v)]:[new ue(l,1-a),new ue(h,1-f),new ue(d,1-m),new ue(g,1-v)]}};function Vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ca=class i extends _a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ls=class i extends kt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Dt(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/t,f=new R,u=new ue,d=new R,m=new R,_=new R,g=0,v=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,v=e[S+1].y-e[S].y,d.x=v*1,d.y=-g,d.z=v*0,_.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:g=e[S+1].x-e[S].x,v=e[S+1].y-e[S].y,d.x=v*1,d.y=-g,d.z=v*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),a.push(d.x,d.y,d.z),_.copy(m)}for(let S=0;S<=t;S++){let T=n+S*h*s,E=Math.sin(T),N=Math.cos(T);for(let P=0;P<=e.length-1;P++){f.x=e[P].x*E,f.y=e[P].y,f.z=e[P].x*N,o.push(f.x,f.y,f.z),u.x=S/t,u.y=P/(e.length-1),l.push(u.x,u.y);let M=a[3*P+0]*E,A=a[3*P+1],H=a[3*P+0]*N;c.push(M,A,H)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let E=T+S*e.length,N=E,P=E+e.length,M=E+e.length+1,A=E+1;r.push(N,P,A),r.push(M,A,P)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(l,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var li=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,f=e/l,u=t/a,d=[],m=[],_=[],g=[];for(let v=0;v<h;v++){let S=v*u-o;for(let T=0;T<c;T++){let E=T*f-r;m.push(E,-S,0),_.push(0,0,1),g.push(T/l),g.push(1-v/a)}}for(let v=0;v<a;v++)for(let S=0;S<l;S++){let T=S+c*v,E=S+c*(v+1),N=S+1+c*(v+1),P=S+1+c*v;d.push(T,E,P),d.push(E,N,P)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cs=class i extends kt{constructor(e=new Xn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;Ti.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,v=m.length;g<v;g++){let S=m[g];Ti.isClockWise(S)===!0&&(m[g]=S.reverse())}let _=Ti.triangulateShape(d,m);for(let g=0,v=m.length;g<v;g++){let S=m[g];d=d.concat(S)}for(let g=0,v=d.length;g<v;g++){let S=d[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,v=_.length;g<v;g++){let S=_[g],T=S[0]+f,E=S[1]+f,N=S[2]+f;n.push(T,E,N),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Wv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var At=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],f=new R,u=new R,d=[],m=[],_=[],g=[];for(let v=0;v<=n;v++){let S=[],T=v/n,E=o+T*l,N=e*Math.cos(E),P=Math.sqrt(e*e-N*N),M=0;v===0&&o===0?M=.5/t:v===n&&a===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let H=A/t,F=s+H*r;f.x=-P*Math.cos(F),f.y=N,f.z=P*Math.sin(F),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(H+M,1-T),S.push(c++)}h.push(S)}for(let v=0;v<n;v++)for(let S=0;S<t;S++){let T=h[v][S+1],E=h[v][S],N=h[v+1][S],P=h[v+1][S+1];(v!==0||o>0)&&d.push(T,E,P),(v!==n-1||a<Math.PI)&&d.push(E,N,P)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ia=class i extends _a{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yn=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],f=[],u=new R,d=new R,m=new R;for(let _=0;_<=n;_++){let g=o+_/n*l;for(let v=0;v<=s;v++){let S=v/s*r;d.x=(e+t*Math.cos(g))*Math.cos(S),d.y=(e+t*Math.cos(g))*Math.sin(S),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(v/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let v=(s+1)*_+g-1,S=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,E=(s+1)*_+g;a.push(v,S,E),a.push(S,T,E)}this.setIndex(a),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pa=class i extends kt{constructor(e=new Ta(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new R,a=new R,c=new ue,h=new R,f=[],u=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function _(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),S(),v()}function g(T){h=e.getPointAt(T/t,h);let E=o.normals[T],N=o.binormals[T];for(let P=0;P<=s;P++){let M=P/s*Math.PI*2,A=Math.sin(M),H=-Math.cos(M);a.x=H*E.x+A*N.x,a.y=H*E.y+A*N.y,a.z=H*E.z+A*N.z,a.normalize(),u.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,f.push(l.x,l.y,l.z)}}function v(){for(let T=1;T<=t;T++)for(let E=1;E<=s;E++){let N=(s+1)*(T-1)+(E-1),P=(s+1)*T+(E-1),M=(s+1)*T+E,A=(s+1)*(T-1)+E;m.push(N,P,A),m.push(P,M,A)}}function S(){for(let T=0;T<=t;T++)for(let E=0;E<=s;E++)c.x=T/t,c.y=E/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zp(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zp(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function zp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var gs={clone:dr,merge:Hn},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ao=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends Ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case cf:r=e,l=2*t-n;break;case hf:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,a=2*n-t;break;case hf:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,v=-u*g+2*u*_-u*m,S=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,T=(-1-d)*g+(1.5+d)*_+.5*m,E=d*g-d*_;for(let N=0;N!==l;++N)r[N]=v*o[h+N]+S*o[c+N]+T*o[a+N]+E*o[f+N];return r}},Vc=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==l;++u)r[u]=o[c+u]*f+o[a+u]*h;return r}},Wc=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qc=class extends Ps{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==l;++g)r[g]=o[c+g]*_+o[a+g]*m;return r}let u=l*2,d=e-1;for(let m=0;m!==l;++m){let _=o[c+m],g=o[a+m],v=d*u+m*2,S=f[v],T=f[v+1],E=e*u+m*2,N=h[E],P=h[E+1],M=Jv(n,t,S,N,s);r[m]=H0(M,_,T,P,g)}return r}};function H0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=H0(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Zv(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(t,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pc(e.settings)&&(n.settings={inTangents:Vr(e.settings.inTangents,Array),outTangents:Vr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break;case af:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return af}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pc(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pc(this.settings)&&(Gp(this.settings.inTangents,e),Gp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Mt("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Mt("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Lx(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Mt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)a=!0;else{let f=l*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[u+m]||_!==t[d+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let f=l*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ac;var Ns=class extends ci{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=aa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Xc.prototype.ValueTypeName="color";var Yc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Yc.prototype.ValueTypeName="number";var Zc=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Kt.slerpFlat(r,0,o,c-l,o,c,a);return r}},Na=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ci{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=aa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Jc.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Kc=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new Kc,hs=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={},mf=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ts[e]!==void 0){ts[e].push({onLoad:t,onProgress:n,onError:s});return}ts[e]=[],ts[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ht("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ts[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,_=0,g=new ReadableStream({start(v){S();function S(){f.read().then(({done:T,value:E})=>{if(T)v.close();else{_+=E.byteLength;let N=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let P=0,M=h.length;P<M;P++){let A=h[P];A.onProgress&&A.onProgress(N)}v.enqueue(E),S()}},T=>{v.error(T)})}}});return new Response(g)}else throw new mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Zr.add(`file:${e}`,c);let h=ts[e];delete ts[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ts[e];if(h===void 0)throw this.manager.itemError(e),c;delete ts[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,$c=class extends hs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Wr.get(o);f===void 0&&(f=[],Wr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let l=$r("img");function a(){h(),t&&t(this);let f=Wr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Zr.remove(`image:${e}`);let u=Wr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Zr.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var La=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new nr,l=new Da(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(a){let c;try{c=r.parse(a)}catch(h){s!==void 0?s(h):Mt(h);return}r._applyTexData(o,c),t&&t(o,c)},n,s),o}createDataTexture(e){let t=new nr;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:di,e.wrapT=t.wrapT!==void 0?t.wrapT:di,e.magFilter=t.magFilter!==void 0?t.magFilter:mn,e.minFilter=t.minFilter!==void 0?t.minFilter:mn,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Gi),t.mipmapCount===1&&(e.minFilter=mn),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Ua=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=new Fn,o=new $c(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},lo=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fa=class extends lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},of=new Nt,Wp=new R,qp=new R,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){of.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(of,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=new R,gc=new Kt,Fi=new R,Ba=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mc,gc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new R,Xp=new ue,Yp=new ue,In=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,Xp,Yp),t.subVectors(Yp,Xp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gf=class extends Oa{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ha=class extends lo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var ar=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends Oa{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qr=-90,Xr=1,Ls=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(qr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new In(qr,Xr,e,t);r.layers=this.layers,this.add(r);let o=new In(qr,Xr,e,t);o.layers=this.layers,this.add(o);let l=new In(qr,Xr,e,t);l.layers=this.layers,this.add(l);let a=new In(qr,Xr,e,t);a.layers=this.layers,this.add(a);let c=new In(qr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qc=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},za=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Kv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Kv(){this._document.hidden===!1&&this.reset()}var Xf="\\[\\]\\.:\\/",$v=new RegExp("["+Xf+"]","g"),Yf="[^"+Xf+"]",Qv="[^"+Xf.replace("\\.","")+"]",jv=/((?:WC+[\/:])*)/.source.replace("WC",Yf),ey=/(WCOD+)?/.source.replace("WCOD",Qv),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yf),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yf),iy=new RegExp("^"+jv+ey+ty+ny+"$"),sy=["material","materials","bones","map"],vf=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($v,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=vf;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var Zp=new Nt,ka=class{constructor(e,t,n=0,s=1/0){this.ray=new tr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(e,t=!0,n=[]){return yf(e,this,n,t),n.sort(Jp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yf(e[s],this,n,t);return n.sort(Jp),n}};function Jp(i,e){return i.distance-e.distance}function yf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)yf(r[o],e,t,!0)}}var jf=class jf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};jf.prototype.isMatrix2=!0;var _f=jf,Kp=new ue,jc=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ga=class{constructor(){this.type="ShapePath",this.color=new Ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new rr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(a,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let m=c[u],_=c[d];m.y>a.y!=_.y>a.y&&a.x<(_.x-m.x)*(a.y-m.y)/(_.y-m.y)+m.x&&(h=!h)}return h}function t(a,c){let h=c.getCenter(new ue);if(e(h,a))return h;let f=h.y,u=[],d=a.length;for(let m=0;m<d;m++){let _=a[m],g=a[(m+1)%d];if(_.y>f!=g.y>f){let v=_.x+(f-_.y)*(g.x-_.x)/(g.y-_.y);u.push(v)}}return u.length>1&&(u.sort((m,_)=>m-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ht('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(a=>a!==0):(a=>(a&1)!==0),r=[];for(let a of this.subPaths){let c=a.getPoints();if(c.length<3)continue;let h=Ti.area(c);if(h===0)continue;let f=new jc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:a,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((a,c)=>c.absArea-a.absArea);for(let a=0;a<r.length;a++){let c=r[a],h=0;for(let f=a-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let a of r)a.exclude||(a.role=a.container===null||a.container.role==="hole"?"outer":"hole");let o=[],l=new Map;for(let a of r){if(a.exclude||a.role!=="outer")continue;let c=new Xn;c.curves=a.subPath.curves,o.push(c),l.set(a,c)}for(let a of r){if(a.exclude||a.role!=="hole")continue;let c=l.get(a.container);if(!c)continue;let h=new rr;h.curves=a.subPath.curves,c.holes.push(h)}return o}};function Zf(i,e,t,n){let s=ry(n);switch(t){case Nf:return i*e;case ds:return i*e/s.components*s.byteLength;case oh:return i*e/s.components*s.byteLength;case ei:return i*e*2/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Df:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case fh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(e,8)/2;case dh:case ph:case gh:case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:case el:case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dh:case Lh:case Uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ry(i){switch(i){case jn:case Rf:return{byteLength:1,components:1};case mo:case Cf:case jt:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Ri:case ih:case Bn:return{byteLength:4,components:1};case If:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hy(i){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(a,u),i.bufferData(a,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,a,c){let h=a.array,f=a.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var uy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xy=`#ifdef USE_AOMAP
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
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yy=`#ifdef USE_BATCHING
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
#endif`,_y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,My=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,wy=`#ifdef USE_BUMPMAP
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ly=`#define PI 3.141592653589793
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
} // validated`,Uy=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$y=`#ifdef USE_GRADIENTMAP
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
}`,Qy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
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
#endif`,l_=`uniform sampler2D dfgLUT;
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
}`,c_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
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
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform float backgroundBlurriness;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,F1=`#define TOON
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
}`,O1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:uy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:xy,aomap_pars_fragment:vy,batching_pars_vertex:yy,batching_vertex:_y,begin_vertex:My,beginnormal_vertex:Ey,bsdfs:Sy,iridescence_fragment:Ty,bumpmap_pars_fragment:wy,clipping_planes_fragment:by,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Ry,clipping_planes_vertex:Cy,color_fragment:Iy,color_pars_fragment:Py,color_pars_vertex:Ny,color_vertex:Dy,common:Ly,defaultnormal_vertex:Uy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:Hy,colorspace_fragment:zy,colorspace_pars_fragment:ky,envmap_fragment:Gy,envmap_common_pars_fragment:Vy,envmap_pars_fragment:Wy,envmap_pars_vertex:qy,envmap_physical_pars_fragment:n_,envmap_vertex:Xy,fog_vertex:Yy,fog_pars_vertex:Zy,fog_fragment:Jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:$y,lightmap_pars_fragment:Qy,lights_lambert_fragment:jy,lights_lambert_pars_fragment:e_,lights_pars_begin:t_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:a_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:h_,lights_fragment_end:u_,lightprobes_pars_fragment:f_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:x_,map_pars_fragment:v_,map_particle_fragment:y_,map_particle_pars_fragment:__,metalnessmap_fragment:M_,metalnessmap_pars_fragment:E_,morphinstance_vertex:S_,morphcolor_vertex:T_,morphnormal_vertex:w_,morphtarget_pars_vertex:b_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:I_,normal_pars_vertex:P_,normal_vertex:N_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:O_,opaque_fragment:B_,packing:H_,premultiplied_alpha_fragment:z_,project_vertex:k_,dithering_fragment:G_,dithering_pars_fragment:V_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:Y_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:$_,skinning_vertex:Q_,skinnormal_vertex:j_,specularmap_fragment:e1,specularmap_pars_fragment:t1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:s1,transmission_pars_fragment:r1,uv_pars_fragment:o1,uv_pars_vertex:a1,uv_vertex:l1,worldpos_vertex:c1,background_vert:h1,background_frag:u1,backgroundCube_vert:f1,backgroundCube_frag:d1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:x1,distance_vert:v1,distance_frag:y1,equirect_vert:_1,equirect_frag:M1,linedashed_vert:E1,linedashed_frag:S1,meshbasic_vert:T1,meshbasic_frag:w1,meshlambert_vert:b1,meshlambert_frag:A1,meshmatcap_vert:R1,meshmatcap_frag:C1,meshnormal_vert:I1,meshnormal_frag:P1,meshphong_vert:N1,meshphong_frag:D1,meshphysical_vert:L1,meshphysical_frag:U1,meshtoon_vert:F1,meshtoon_frag:O1,points_vert:B1,points_frag:H1,shadow_vert:z1,shadow_frag:k1,sprite_vert:G1,sprite_frag:V1},Je={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Wi={basic:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Hn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Hn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Hn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Hn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Hn([Je.points,Je.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Hn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Hn([Je.common,Je.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Hn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Hn([Je.sprite,Je.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Hn([Je.common,Je.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Hn([Je.lights,Je.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Wi.physical={uniforms:Hn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Gh={r:0,b:0,g:0},W1=new Nt,cm=new bt;cm.set(-1,0,0,0,1,0,0,0,1);function q1(i,e,t,n,s,r){let o=new Ze(0),l=s===!0?0:1,a,c,h=null,f=0,u=null;function d(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let E=S.backgroundBlurriness>0;T=e.get(T,E)}return T}function m(S){let T=!1,E=d(S);E===null?g(o,l):E&&E.isColor&&(g(E,1),T=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,T){let E=d(T);E&&E.isCubeTexture?(c===void 0&&(c=new ee(new rt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:dr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cm),c.material.toneMapped=Ot.getTransfer(E.colorSpace)!==qt,(h!==E||f!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(a===void 0&&(a=new ee(new li(2,2),new dn({name:"BackgroundMaterial",uniforms:dr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=E,a.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,a.material.toneMapped=Ot.getTransfer(E.colorSpace)!==qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),a.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,h=E,f=E.version,u=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function g(S,T){S.getRGB(Gh,qf(i)),t.buffers.color.setClear(Gh.r,Gh.g,Gh.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(o,l)},render:m,addToRenderList:_,dispose:v}}function X1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(z,q,J,O,$){let Q=!1,K=f(z,O,J,q);r!==K&&(r=K,c(r.object)),Q=d(z,O,J,$),Q&&m(z,O,J,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,E(z,q,J,O),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function a(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function f(z,q,J,O){let $=O.wireframe===!0,Q=n[q.id];Q===void 0&&(Q={},n[q.id]=Q);let K=z.isInstancedMesh===!0?z.id:0,ge=Q[K];ge===void 0&&(ge={},Q[K]=ge);let j=ge[J.id];j===void 0&&(j={},ge[J.id]=j);let fe=j[$];return fe===void 0&&(fe=u(a()),j[$]=fe),fe}function u(z){let q=[],J=[],O=[];for(let $=0;$<t;$++)q[$]=0,J[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:J,attributeDivisors:O,object:z,attributes:{},index:null}}function d(z,q,J,O){let $=r.attributes,Q=q.attributes,K=0,ge=J.getAttributes();for(let j in ge)if(ge[j].location>=0){let pe=$[j],Be=Q[j];if(Be===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(Be=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(Be=z.instanceColor)),pe===void 0||pe.attribute!==Be||Be&&pe.data!==Be.data)return!0;K++}return r.attributesNum!==K||r.index!==O}function m(z,q,J,O){let $={},Q=q.attributes,K=0,ge=J.getAttributes();for(let j in ge)if(ge[j].location>=0){let pe=Q[j];pe===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(pe=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(pe=z.instanceColor));let Be={};Be.attribute=pe,pe&&pe.data&&(Be.data=pe.data),$[j]=Be,K++}r.attributes=$,r.attributesNum=K,r.index=O}function _(){let z=r.newAttributes;for(let q=0,J=z.length;q<J;q++)z[q]=0}function g(z){v(z,0)}function v(z,q){let J=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;J[z]=1,O[z]===0&&(i.enableVertexAttribArray(z),O[z]=1),$[z]!==q&&(i.vertexAttribDivisor(z,q),$[z]=q)}function S(){let z=r.newAttributes,q=r.enabledAttributes;for(let J=0,O=q.length;J<O;J++)q[J]!==z[J]&&(i.disableVertexAttribArray(J),q[J]=0)}function T(z,q,J,O,$,Q,K){K===!0?i.vertexAttribIPointer(z,q,J,$,Q):i.vertexAttribPointer(z,q,J,O,$,Q)}function E(z,q,J,O){_();let $=O.attributes,Q=J.getAttributes(),K=q.defaultAttributeValues;for(let ge in Q){let j=Q[ge];if(j.location>=0){let fe=$[ge];if(fe===void 0&&(ge==="instanceMatrix"&&z.instanceMatrix&&(fe=z.instanceMatrix),ge==="instanceColor"&&z.instanceColor&&(fe=z.instanceColor)),fe!==void 0){let pe=fe.normalized,Be=fe.itemSize,et=e.get(fe);if(et===void 0)continue;let re=et.buffer,Ie=et.type,qe=et.bytesPerElement,it=Ie===i.INT||Ie===i.UNSIGNED_INT||fe.gpuType===ih;if(fe.isInterleavedBufferAttribute){let ve=fe.data,te=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Le=fe.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ee=0;Ee<j.locationSize;Ee++)v(j.location+Ee,ve.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ee=0;Ee<j.locationSize;Ee++)g(j.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Ee=0;Ee<j.locationSize;Ee++)T(j.location+Ee,Be/j.locationSize,Ie,pe,te*qe,(Le+Be/j.locationSize*Ee)*qe,it)}else{if(fe.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)v(j.location+ve,fe.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ve=0;ve<j.locationSize;ve++)g(j.location+ve);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ve=0;ve<j.locationSize;ve++)T(j.location+ve,Be/j.locationSize,Ie,pe,Be*qe,Be/j.locationSize*ve*qe,it)}}else if(K!==void 0){let pe=K[ge];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(j.location,pe);break;case 3:i.vertexAttrib3fv(j.location,pe);break;case 4:i.vertexAttrib4fv(j.location,pe);break;default:i.vertexAttrib1fv(j.location,pe)}}}}S()}function N(){H();for(let z in n){let q=n[z];for(let J in q){let O=q[J];for(let $ in O){let Q=O[$];for(let K in Q)h(Q[K].object),delete Q[K];delete O[$]}}delete n[z]}}function P(z){if(n[z.id]===void 0)return;let q=n[z.id];for(let J in q){let O=q[J];for(let $ in O){let Q=O[$];for(let K in Q)h(Q[K].object),delete Q[K];delete O[$]}}delete n[z.id]}function M(z){for(let q in n){let J=n[q];for(let O in J){let $=J[O];if($[z.id]===void 0)continue;let Q=$[z.id];for(let K in Q)h(Q[K].object),delete Q[K];delete $[z.id]}}}function A(z){for(let q in n){let J=n[q],O=z.isInstancedMesh===!0?z.id:0,$=J[O];if($!==void 0){for(let Q in $){let K=$[Q];for(let ge in K)h(K[ge].object),delete K[ge];delete $[Q]}delete J[O],Object.keys(J).length===0&&delete n[q]}}}function H(){F(),o=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:F,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfObject:A,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Y1(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),t.update(c,n,h))}function l(a,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Z1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Tn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let A=M===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==jn&&M!==Bn&&!A&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:N,samples:P}}function J1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,l=new bt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,v=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,T=S*4,E=v.clippingState||null;a.value=E,E=h(m,u,T,d);for(let N=0;N!==T;++N)E[N]=t[N];v.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=a.value,m!==!0||g===null){let v=d+_*4,S=u.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<v)&&(g=new Float32Array(v));for(let T=0,E=d;T!==_;++T,E+=4)o.copy(f[T]).applyMatrix4(S,l),o.normal.toArray(g,E),g[E+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var pr=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:us});r.uniforms.tEquirect.value=t;let o=new ee(s,r),l=t.minFilter;return t.minFilter===Gi&&(t.minFilter=mn),new Ls(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},k0=256,K1=3,$1=20,hm=256,um=16,Q1=3,j1=new R,eM=new Ze,xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new ee(new rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=j1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,d=a.autoClearDepth,m=a.autoClearStencil,_=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(e.background=a.getClearColor(eM));let g=new Ls(n,s,h);return g.position.copy(l),g.update(a,e),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,kf(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===fo?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=G0(e,!1,!1),n=Math.log2(e)-K1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=G0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===fo?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=nM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/um);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Q1)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(hm*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function G0(i,e,t){return new pr(i,{minFilter:Gi,generateMipmaps:e,type:jt,colorSpace:ri,depthBuffer:t})}function sl(i,e,t){return new dn({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Mn,blending:us,depthTest:!1,depthWrite:!1})}function tM(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`)}function nM(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function iM(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$1}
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
	`)}function V0(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===po||d===th)if(e.has(u)){let m=e.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new pr(m.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===po||d===th,_=d===ur||d===fo;if(m||_){let g=t.get(u),v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return m&&S&&S.height>0||_&&S&&a(S)?(n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,d){return d===po?u.mapping=ur:d===th&&(u.mapping=fo),u}function a(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&na("WebGLRenderer: "+n+" extension not supported."),s}}}function oM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(m){let _=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let S=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?pa:da,E=new T(Math.ceil(S/3)*6,1),N=E.array;if(_!==null){let M=_.array;v=_.version;for(let A=0,H=0;A<S;A+=3){let F=M[A+0],z=M[A+1],q=M[A+2];N[H++]=F,N[H++]=z,N[H++]=z,N[H++]=q,N[H++]=q,N[H++]=F}}else{v=g.version;for(let M=0,A=0;M<S;M+=3){let H=M+0,F=M+1,z=M+2;N[A++]=H,N[A++]=F,N[A++]=F,N[A++]=z,N[A++]=z,N[A++]=H}}E.version=v;let P=r.get(m);P&&e.remove(P),r.set(m,E)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function aM(i,e,t){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function lM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cM(i,e,t){let n=new WeakMap,s=new rn;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let H=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let E=l.attributes.position.count*T,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let P=new Float32Array(E*N*4*f),M=new ha(P,E,N,f);M.type=Bn,M.needsUpdate=!0;let A=T*4;for(let F=0;F<f;F++){let z=g[F],q=v[F],J=S[F],O=E*N*4*F;for(let $=0;$<z.count;$++){let Q=$*A;d===!0&&(s.fromBufferAttribute(z,$),P[O+Q+0]=s.x,P[O+Q+1]=s.y,P[O+Q+2]=s.z,P[O+Q+3]=0),m===!0&&(s.fromBufferAttribute(q,$),P[O+Q+4]=s.x,P[O+Q+5]=s.y,P[O+Q+6]=s.z,P[O+Q+7]=0),_===!0&&(s.fromBufferAttribute(J,$),P[O+Q+8]=s.x,P[O+Q+9]=s.y,P[O+Q+10]=s.z,P[O+Q+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new ue(E,N)},n.set(l,u),l.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}var uM={[Va]:"LINEAR_TONE_MAPPING",[Wa]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[Ya]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function fM(i,e,t,n,s,r){let o=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new kt;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let f=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ee(h,f),d=new ar(-1,1,1,-1,0,1),m=null,_=null,g=!1,v,S=null,T=[],E=!1;this.setSize=function(N,P){o.setSize(N,P),l!==null&&l.setSize(N,P),a!==null&&a.setSize(N,P);for(let M=0;M<T.length;M++){let A=T[M];A.setSize&&A.setSize(N,P)}},this.setEffects=function(N){T=N,E=T.length>0&&T[0].isRenderPass===!0;let P=o.width,M=o.height;T.length>0&&l===null&&(l=new hn(P,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}),a=new hn(P,M,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&T.some(H=>H.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new os(P,M),r===!0&&(c.format=fs,c.type=fr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let H=0;H<T.length;H++){let F=T[H];F.setSize&&F.setSize(P,M),A&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(N,P){if(g||N.toneMapping===ki&&T.length===0)return!1;if(S=P,P!==null){let M=P.width,A=P.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return E===!1&&N.setRenderTarget(o),v=N.toneMapping,N.toneMapping=ki,!0},this.hasRenderPass=function(){return E},this.end=function(N,P){N.toneMapping=v,g=!0;let M=o,A=l;for(let H=0;H<T.length;H++){let F=T[H];F.enabled!==!1&&(F.render(N,A,M,P),F.needsSwap!==!1&&(M=A,A=A===l?a:l))}if(m!==N.outputColorSpace||_!==N.toneMapping){m=N.outputColorSpace,_=N.toneMapping,f.defines={},Ot.getTransfer(m)===qt&&(f.defines.SRGB_TRANSFER="");let H=uM[_];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,N.setRenderTarget(S),N.render(u,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h.dispose(),f.dispose()}}var fm=new Fn,dm=new os(1,1),pm=new xa(1),mm=new ha,gm=new Ic,xm=new ga,q0=[],X0=[],Y0=new Float32Array(16),Z0=new Float32Array(9),J0=new Float32Array(4);function vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qh(i,e){let t=X0[e];t===void 0&&(t=new Int32Array(e),X0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function xM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,n))return;J0.set(n),i.uniformMatrix2fv(this.addr,!1,J0),bn(t,n)}}function vM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,n))return;Z0.set(n),i.uniformMatrix3fv(this.addr,!1,Z0),bn(t,n)}}function yM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),bn(t,n)}}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Xh(i){return i.version===0&&(i.compareFunction=Of,i.needsUpdate=!0),i}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xh(dm):r=fm,t.setTexture2D(e||r,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gm,s)}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xh(pm):r=xm,t.setTextureCube(e||r,s)}function PM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mm,s)}function NM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return vM;case 35676:return yM;case 5124:case 35670:return _M;case 35667:case 35671:return MM;case 35668:case 35672:return EM;case 35669:case 35673:return SM;case 5125:return TM;case 36294:return wM;case 36295:return bM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}function DM(i,e){i.uniform1fv(this.addr,e)}function LM(i,e){let t=vo(e,this.size,2);i.uniform2fv(this.addr,t)}function UM(i,e){let t=vo(e,this.size,3);i.uniform3fv(this.addr,t)}function FM(i,e){let t=vo(e,this.size,4);i.uniform4fv(this.addr,t)}function OM(i,e){let t=vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BM(i,e){let t=vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function HM(i,e){let t=vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zM(i,e){i.uniform1iv(this.addr,e)}function kM(i,e){i.uniform2iv(this.addr,e)}function GM(i,e){i.uniform3iv(this.addr,e)}function VM(i,e){i.uniform4iv(this.addr,e)}function WM(i,e){i.uniform1uiv(this.addr,e)}function qM(i,e){i.uniform2uiv(this.addr,e)}function XM(i,e){i.uniform3uiv(this.addr,e)}function YM(i,e){i.uniform4uiv(this.addr,e)}function ZM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xh(dm):o=fm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function JM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gm,r[o])}function KM(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xh(pm):o=xm;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function $M(i,e,t){let n=this.cache,s=e.length,r=qh(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mm,r[o])}function QM(i){switch(i){case 5126:return DM;case 35664:return LM;case 35665:return UM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return HM;case 5124:case 35670:return zM;case 35667:case 35671:return kM;case 35668:case 35672:return GM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return qM;case 36295:return XM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return $M}}var nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=NM(t.type)}},id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QM(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function K0(i,e){i.seq.push(e),i.map[e.id]=e}function jM(i,e,t){let n=i.name,s=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),o=ed.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){K0(t,c===void 0?new nd(l,i,e):new id(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new sd(l),K0(t,f)),t=f}}}var go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);jM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eE=37297,tE=0;function nE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Q0=new bt;function iE(i){Ot._getMatrix(Q0,Ot.workingColorSpace,i);let e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nE(i.getShaderSource(e),l)}else return r}function sE(i,e){let t=iE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rE={[Va]:"Linear",[Wa]:"Reinhard",[qa]:"Cineon",[hr]:"ACESFilmic",[Ya]:"AgX",[Za]:"Neutral",[Xa]:"Custom"};function oE(i,e){let t=rE[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new R;function aE(){Ot.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function cE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function il(i){return i!==""}function em(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uE=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(uE,fE)}function fE(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rd(t)}var dE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(i){return i.replace(dE,pE)}function pE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var mE={[lr]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function gE(i){return mE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xE={[fo]:"ENVMAP_MODE_REFRACTION"};function vE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yE={[bf]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[y0]:"ENVMAP_BLENDING_ADD"};function _E(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yE[i.combine]||"ENVMAP_BLENDING_NONE"}function ME(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=gE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vE(t),f=_E(t),u=lE(t),d=cE(r),m=s.createProgram(),_,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(il).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(il).join(`
`),g.length>0&&(g+=`
`)):(_=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),g=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Lt.tonemapping_pars_fragment:"",t.toneMapping!==ki?oE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,sE("linearToOutputTexel",t.outputColorSpace),aE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(il).join(`
`)),o=rd(o),o=em(o,t),o=tm(o,t),l=rd(l),l=em(l,t),l=tm(l,t),o=nm(o),l=nm(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=v+_+o,T=v+g+l,E=$0(s,s.VERTEX_SHADER,S),N=$0(s,s.FRAGMENT_SHADER,T);s.attachShader(m,E),s.attachShader(m,N),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(F){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m)||"",q=s.getShaderInfoLog(E)||"",J=s.getShaderInfoLog(N)||"",O=z.trim(),$=q.trim(),Q=J.trim(),K=!0,ge=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,N);else{let j=j0(s,E,"vertex"),fe=j0(s,N,"fragment");Mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+O+`
`+j+`
`+fe)}else O!==""?ht("WebGLProgram: Program Info Log:",O):($===""||Q==="")&&(ge=!1);ge&&(F.diagnostics={runnable:K,programLog:O,vertexShader:{log:$,prefix:_},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(E),s.deleteShader(N),M=new go(s,m),A=hE(s,m)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(m,eE)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tE++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=N,this}var EE=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=EE++,this.code=e,this.usedTimes=0}};function SE(i){return i===ei||i===el||i===tl}function TE(i,e,t,n,s,r){let o=new eo,l=new od,a=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return a.add(M),M===0?"uv":`uv${M}`}function m(M,A,H,F,z,q){let J=F.fog,O=z.geometry,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,Q=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,K=e.get(M.envMap||$,Q),ge=u[M.type],j=n.precision;M.precision!==null&&(j=n.getMaxPrecision(M.precision),j!==M.precision&&ht("WebGLProgram.getParameters:",M.precision,"not supported, using",j,"instead."));let fe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=fe!==void 0?fe.length:0,Be=0;O.morphAttributes.position!==void 0&&(Be=1),O.morphAttributes.normal!==void 0&&(Be=2),O.morphAttributes.color!==void 0&&(Be=3);let et,re,Ie,qe;if(ge){let Xe=Wi[ge];et=Xe.vertexShader,re=Xe.fragmentShader}else{et=M.vertexShader,re=M.fragmentShader;let Xe=l.getVertexShaderStage(M),Xt=l.getFragmentShaderStage(M);l.update(M,Xe,Xt),Ie=Xe.id,qe=Xt.id}let it=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),te=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,Ee=!!M.map,Qe=!!M.matcap,Ve=!!K,ae=Ve&&K.isPMREMTexture===!0,de=!!M.aoMap,xe=!!M.lightMap,De=!!M.bumpMap&&M.wireframe===!1,be=!!M.normalMap,st=!!M.displacementMap,tt=!!M.emissiveMap,vt=!!M.metalnessMap,Tt=!!M.roughnessMap,St=M.anisotropy>0,k=M.clearcoat>0,Ut=M.diffuseRoughness>0,ot=M.dispersion>0,wt=M.retroreflectivity>0,Me=M.iridescence>0,yt=M.sheen>0,$e=M.transmission>0,pt=St&&!!M.anisotropyMap,L=k&&!!M.clearcoatMap,w=k&&!!M.clearcoatNormalMap,Z=k&&!!M.clearcoatRoughnessMap,we=Ut&&!!M.diffuseRoughnessMap,me=Me&&!!M.iridescenceMap,Ue=Me&&!!M.iridescenceThicknessMap,ke=yt&&!!M.sheenColorMap,oe=yt&&!!M.sheenRoughnessMap,ce=!!M.specularMap,Fe=!!M.specularColorMap,B=!!M.specularIntensityMap,le=$e&&!!M.transmissionMap,ne=$e&&!!M.thicknessMap,He=!!M.gradientMap,Ae=!!M.alphaMap,Oe=M.alphaTest>0,at=!!M.alphaHash,Ct=!!M.extensions,Re=ki;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Re=i.toneMapping);let ct=ae?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Rt={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:re,defines:M.defines,customVertexShaderID:Ie,customFragmentShaderID:qe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:j,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:te,instancingColor:te&&z.instanceColor!==null,instancingMorph:te&&z.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ee,matcap:Qe,envMap:Ve,envMapMode:Ve&&K.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:de,lightMap:xe,bumpMap:De,normalMap:be,displacementMap:st,emissiveMap:tt,normalMapObjectSpace:be&&M.normalMapType===E0,normalMapTangentSpace:be&&M.normalMapType===Hh,packedNormalMap:be&&M.normalMapType===Hh&&SE(M.normalMap.format),metalnessMap:vt,roughnessMap:Tt,anisotropy:St,anisotropyMap:pt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ut,diffuseRoughnessMap:we,dispersion:ot,retroreflection:wt,iridescence:Me,iridescenceMap:me,iridescenceThicknessMap:Ue,sheen:yt,sheenColorMap:ke,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Fe,specularIntensityMap:B,transmission:$e,transmissionMap:le,thicknessMap:ne,gradientMap:He,opaque:M.transparent===!1&&M.blending===uo&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Oe,alphaHash:at,combine:M.combine,mapUv:Ee&&d(M.map.channel),aoMapUv:de&&d(M.aoMap.channel),lightMapUv:xe&&d(M.lightMap.channel),bumpMapUv:De&&d(M.bumpMap.channel),normalMapUv:be&&d(M.normalMap.channel),displacementMapUv:st&&d(M.displacementMap.channel),emissiveMapUv:tt&&d(M.emissiveMap.channel),metalnessMapUv:vt&&d(M.metalnessMap.channel),roughnessMapUv:Tt&&d(M.roughnessMap.channel),anisotropyMapUv:pt&&d(M.anisotropyMap.channel),clearcoatMapUv:L&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(M.sheenRoughnessMap.channel),specularMapUv:ce&&d(M.specularMap.channel),specularColorMapUv:Fe&&d(M.specularColorMap.channel),specularIntensityMapUv:B&&d(M.specularIntensityMap.channel),transmissionMapUv:le&&d(M.transmissionMap.channel),thicknessMapUv:ne&&d(M.thicknessMap.channel),alphaMapUv:Ae&&d(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(be||St),vertexNormals:!!O.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Ee||Ae),fog:!!J,useFog:M.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||O.attributes.normal===void 0&&be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:q.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ee&&M.map.isVideoTexture===!0&&Ot.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:tt&&M.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&M.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Rt.vertexUv1s=a.has(1),Rt.vertexUv2s=a.has(2),Rt.vertexUv3s=a.has(3),a.clear(),Rt}function _(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let H in M.defines)A.push(H),A.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(g(A,M),v(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function g(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapPMREM),M.push(A.envMapMaxLod),M.push(A.envMapSize),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.diffuseRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.numSunLights),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numSunLightShadows),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.numLightProbeGrids),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function v(M,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function S(M){let A=u[M.type],H;if(A){let F=Wi[A];H=gs.clone(F.uniforms)}else H=M.uniforms;return H}function T(M,A){let H=h.get(A);return H!==void 0?++H.usedTimes:(H=new ME(i,A,M,s),c.push(H),h.set(A,H)),H}function E(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function N(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:N,programs:c,dispose:P}}function wE(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,m,_,g,v){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:v},i[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=m,S.materialVariant=o(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=g,S.group=v),e++,S}function a(u,d,m,_,g,v,S){S.reversedDepth===!0&&(g=-g);let T=l(u,d,m,_,g,v);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(u,d,m,_,g,v){let S=l(u,d,m,_,g,v);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||bE),n.length>1&&n.sort(d||sm),s.length>1&&s.sort(d||sm)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:h}}function AE(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rm,i.set(n,[o])):s>=r.length?(o=new rm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function RE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ze};break;case"SpotLight":t={position:new R,direction:new R,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function CE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var IE=0;function PE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function NE(i){let e=new RE,t=CE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Nt,o=new Nt;function l(c){let h=0,f=0,u=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let d=0,m=0,_=0,g=0,v=0,S=0,T=0,E=0,N=0,P=0,M=0,A=0,H=0,F=0;c.sort(PE);for(let q=0,J=c.length;q<J;q++){let O=c[q],$=O.color,Q=O.intensity,K=O.distance,ge=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ei?ge=O.shadow.map.texture:ge=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=$.r*Q,f+=$.g*Q,u+=$.b*Q;else if(O.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(O.sh.coefficients[j],Q);F++}else if(O.isSunLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let fe=O.shadow,pe=t.get(O);pe.shadowIntensity=fe.intensity,pe.shadowBias=fe.bias,pe.shadowNormalBias=fe.normalBias,pe.shadowRadius=fe.radius,pe.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[m]=pe,n.sunShadowMap[m]=ge;let Be=fe.getViewportCount();for(let et=0;et<Be;et++)n.sunShadowMatrix[_+et]=fe.getMatrix(et),n.sunShadowCascade[_+et]=fe._cascadeData[et];_+=Be,m++}n.sun[d]=j,d++}else if(O.isDirectionalLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let fe=O.shadow,pe=t.get(O);pe.shadowIntensity=fe.intensity,pe.shadowBias=fe.bias,pe.shadowNormalBias=fe.normalBias,pe.shadowRadius=fe.radius,pe.shadowMapSize=fe.mapSize,n.directionalShadow[g]=pe,n.directionalShadowMap[g]=ge,n.directionalShadowMatrix[g]=O.shadow.matrix,N++}n.directional[g]=j,g++}else if(O.isSpotLight){let j=e.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy($).multiplyScalar(Q),j.distance=K,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,n.spot[S]=j;let fe=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,fe.updateMatrices(O),O.castShadow&&H++),n.spotLightMatrix[S]=fe.matrix,O.castShadow){let pe=t.get(O);pe.shadowIntensity=fe.intensity,pe.shadowBias=fe.bias,pe.shadowNormalBias=fe.normalBias,pe.shadowRadius=fe.radius,pe.shadowMapSize=fe.mapSize,n.spotShadow[S]=pe,n.spotShadowMap[S]=ge,M++}S++}else if(O.isRectAreaLight){let j=e.get(O);j.color.copy($).multiplyScalar(Q),j.halfWidth.set(O.width*.5,0,0),j.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=j,T++}else if(O.isPointLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let fe=O.shadow,pe=t.get(O);pe.shadowIntensity=fe.intensity,pe.shadowBias=fe.bias,pe.shadowNormalBias=fe.normalBias,pe.shadowRadius=fe.radius,pe.shadowMapSize=fe.mapSize,pe.shadowCameraNear=fe.camera.near,pe.shadowCameraFar=fe.camera.far,n.pointShadow[v]=pe,n.pointShadowMap[v]=ge,n.pointShadowMatrix[v]=O.shadow.matrix,P++}n.point[v]=j,v++}else if(O.isHemisphereLight){let j=e.get(O);j.skyColor.copy(O.color).multiplyScalar(Q),j.groundColor.copy(O.groundColor).multiplyScalar(Q),n.hemi[E]=j,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let z=n.hash;(z.sunLength!==d||z.directionalLength!==g||z.pointLength!==v||z.spotLength!==S||z.rectAreaLength!==T||z.hemiLength!==E||z.numSunShadows!==m||z.numDirectionalShadows!==N||z.numPointShadows!==P||z.numSpotShadows!==M||z.numSpotMaps!==A||z.numLightProbes!==F)&&(n.sun.length=d,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=v,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=F,z.sunLength=d,z.directionalLength=g,z.pointLength=v,z.spotLength=S,z.rectAreaLength=T,z.hemiLength=E,z.numSunShadows=m,z.numDirectionalShadows=N,z.numPointShadows=P,z.numSpotShadows=M,z.numSpotMaps=A,z.numLightProbes=F,n.version=IE++)}function a(c,h){let f=0,u=0,d=0,m=0,_=0,g=0,v=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let E=c[S];if(E.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(v),f++}else if(E.isDirectionalLight){let N=n.directional[u];N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(v),u++}else if(E.isSpotLight){let N=n.spot[m];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),N.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(v),m++}else if(E.isRectAreaLight){let N=n.rectArea[_];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),o.identity(),r.copy(E.matrixWorld),r.premultiply(v),o.extractRotation(r),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(E.matrixWorld),N.position.applyMatrix4(v),d++}else if(E.isHemisphereLight){let N=n.hemi[g];N.direction.setFromMatrixPosition(E.matrixWorld),N.direction.transformDirection(v),g++}}}return{setup:l,setupView:a,state:n}}function om(i){let e=new NE(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function a(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function DE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new om(i),e.set(s,[l])):r>=o.length?(l=new om(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UE=`uniform sampler2D shadow_pass;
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
}`,FE=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],OE=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],am=new Nt,nl=new R,td=new R;function BE(i,e,t){let n=new Rs,s=new ue,r=new ue,o=new rn,l=new ao,a=new kc,c={},h=t.maxTextureSize,f={[Us]:Mn,[Mn]:Us,[xn]:xn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:LE,fragmentShader:UE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let v=this.type;this.render=function(P,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;this.type===jp&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let H=i.getRenderTarget(),F=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),q=i.state;q.setBlending(us),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let J=v!==this.type;J&&M.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach($=>$.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,$=P.length;O<$;O++){let Q=P[O],K=Q.shadow;if(K===void 0){ht("WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ge=K.getFrameExtents();s.multiply(ge),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,K.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=j,K.map===null||J===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ho){if(Q.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new hn(s.x,s.y,{format:ei,type:jt,minFilter:mn,magFilter:mn,generateMipmaps:!1}),K.map.texture.name=Q.name+".shadowMap",K.map.depthTexture=new os(s.x,s.y,Bn),K.map.depthTexture.name=Q.name+".shadowMapDepth",K.map.depthTexture.format=rs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn}else Q.isPointLight?(K.map=new pr(s.x),K.map.depthTexture=new xa(s.x,Ri)):(K.map=new hn(s.x,s.y),K.map.depthTexture=new os(s.x,s.y,Ri)),K.map.depthTexture.name=Q.name+".shadowMap",K.map.depthTexture.format=rs,this.type===lr?(K.map.depthTexture.compareFunction=j?Ff:Uf,K.map.depthTexture.minFilter=mn,K.map.depthTexture.magFilter=mn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let fe=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Q.isPointLight!==!0&&K.updateMatrices(Q,A);let pe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Be=0;Be<fe;Be++){let et=K.getCamera(Be);if(Q.isPointLight){let re=K.camera,Ie=K.matrix,qe=Q.distance||re.far;qe!==re.far&&(re.far=qe,re.updateProjectionMatrix()),nl.setFromMatrixPosition(Q.matrixWorld),re.position.copy(nl),td.copy(re.position),td.add(FE[Be]),re.up.copy(OE[Be]),re.lookAt(td),re.updateMatrixWorld(),Ie.makeTranslation(-nl.x,-nl.y,-nl.z),am.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),K._frustum.setFromProjectionMatrix(am,re.coordinateSystem,re.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(K.map),i.clear());let re=K.getViewport(Be);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),q.viewport(o)}n=K.getFrustum(Be),E(M,A,et,Q,pe,this.type)}K.isPointLightShadow!==!0&&this.type===ho&&S(K,A),K.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(H,F,z)};function S(P,M){let A=e.update(_);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new hn(s.x,s.y,{format:ei,type:jt}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(M,null,A,u,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(M,null,A,d,_,null)}function T(P,M,A,H){let F=null,z=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)F=z;else if(F=A.isPointLight===!0?a:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let q=F.uuid,J=M.uuid,O=c[q];O===void 0&&(O={},c[q]=O);let $=O[J];$===void 0&&($=F.clone(),O[J]=$,M.addEventListener("dispose",N)),F=$}if(F.visible=M.visible,F.wireframe=M.wireframe,H===ho?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:f[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,A.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let q=i.properties.get(F);q.light=A}return F}function E(P,M,A,H,F,z){if(P.visible===!1)return;if(P.layers.test(F)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&z===ho)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let O=e.update(P),$=P.material;if(Array.isArray($)){let Q=O.groups;for(let K=0,ge=Q.length;K<ge;K++){let j=Q[K],fe=$[j.materialIndex];if(fe&&fe.visible){let pe=T(P,fe,H,z);P.onBeforeShadow(i,P,M,A,O,pe,j),i.renderBufferDirect(A,null,O,pe,P,j),P.onAfterShadow(i,P,M,A,O,pe,j)}}}else if($.visible){let Q=T(P,$,H,z);P.onBeforeShadow(i,P,M,A,O,Q,null),i.renderBufferDirect(A,null,O,Q,P,null),P.onAfterShadow(i,P,M,A,O,Q,null)}}let J=P.children;for(let O=0,$=J.length;O<$;O++)E(J[O],M,A,H,F,z)}function N(P){P.target.removeEventListener("dispose",N);for(let A in c){let H=c[A],F=P.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function HE(i,e){function t(){let B=!1,le=new rn,ne=null,He=new rn(0,0,0,0);return{setMask:function(Ae){ne!==Ae&&!B&&(i.colorMask(Ae,Ae,Ae,Ae),ne=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,Oe,at,Ct,Re){Re===!0&&(Ae*=Ct,Oe*=Ct,at*=Ct),le.set(Ae,Oe,at,Ct),He.equals(le)===!1&&(i.clearColor(Ae,Oe,at,Ct),He.copy(le))},reset:function(){B=!1,ne=null,He.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,ne=null,He=null,Ae=null;return{setReversed:function(Oe){if(le!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),le=Oe;let Ct=Ae;Ae=null,this.setClear(Ct)}},getReversed:function(){return le},setTest:function(Oe){Oe?ve(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Oe){ne!==Oe&&!B&&(i.depthMask(Oe),ne=Oe)},setFunc:function(Oe){if(le&&(Oe=N0[Oe]),He!==Oe){switch(Oe){case yc:i.depthFunc(i.NEVER);break;case _c:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=Oe}},setLocked:function(Oe){B=Oe},setClear:function(Oe){Ae!==Oe&&(Ae=Oe,le&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){B=!1,ne=null,He=null,Ae=null,le=!1}}}function s(){let B=!1,le=null,ne=null,He=null,Ae=null,Oe=null,at=null,Ct=null,Re=null;return{setTest:function(ct){B||(ct?ve(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ct){le!==ct&&!B&&(i.stencilMask(ct),le=ct)},setFunc:function(ct,Rt,Xe){(ne!==ct||He!==Rt||Ae!==Xe)&&(i.stencilFunc(ct,Rt,Xe),ne=ct,He=Rt,Ae=Xe)},setOp:function(ct,Rt,Xe){(Oe!==ct||at!==Rt||Ct!==Xe)&&(i.stencilOp(ct,Rt,Xe),Oe=ct,at=Rt,Ct=Xe)},setLocked:function(ct){B=ct},setClear:function(ct){Re!==ct&&(i.clearStencil(ct),Re=ct)},reset:function(){B=!1,le=null,ne=null,He=null,Ae=null,Oe=null,at=null,Ct=null,Re=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,g=!1,v=null,S=null,T=null,E=null,N=null,P=null,M=null,A=new Ze(0,0,0),H=0,F=!1,z=null,q=null,J=null,O=null,$=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ge=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=ge>=1):j.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=ge>=2);let fe=null,pe={},Be=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),re=new rn().fromArray(Be),Ie=new rn().fromArray(et);function qe(B,le,ne,He){let Ae=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(B,Oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<ne;at++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(le+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Oe}let it={};it[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Jr),De(!1),be(Mf),ve(i.CULL_FACE),de(us);function ve(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function te(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Le(B,le){return u[B]!==le?(i.bindFramebuffer(B,le),u[B]=le,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ee(B,le){let ne=m,He=!1;if(B){ne=d.get(le),ne===void 0&&(ne=[],d.set(le,ne));let Ae=B.textures;if(ne.length!==Ae.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,at=Ae.length;Oe<at;Oe++)ne[Oe]=i.COLOR_ATTACHMENT0+Oe;ne.length=Ae.length,He=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,He=!0);He&&i.drawBuffers(ne)}function Qe(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let Ve={[cr]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[n0]:i.FUNC_REVERSE_SUBTRACT};Ve[i0]=i.MIN,Ve[s0]=i.MAX;let ae={[r0]:i.ZERO,[o0]:i.ONE,[a0]:i.SRC_COLOR,[Tf]:i.SRC_ALPHA,[d0]:i.SRC_ALPHA_SATURATE,[u0]:i.DST_COLOR,[c0]:i.DST_ALPHA,[l0]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[f0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[p0]:i.CONSTANT_COLOR,[m0]:i.ONE_MINUS_CONSTANT_COLOR,[g0]:i.CONSTANT_ALPHA,[x0]:i.ONE_MINUS_CONSTANT_ALPHA};function de(B,le,ne,He,Ae,Oe,at,Ct,Re,ct){if(B===us){g===!0&&(te(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),B!==e0){if(B!==v||ct!==F){if((S!==cr||N!==cr)&&(i.blendEquation(i.FUNC_ADD),S=cr,N=cr),ct)switch(B){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",B);break}else switch(B){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",B);break}T=null,E=null,P=null,M=null,A.set(0,0,0),H=0,v=B,F=ct}return}Ae=Ae||le,Oe=Oe||ne,at=at||He,(le!==S||Ae!==N)&&(i.blendEquationSeparate(Ve[le],Ve[Ae]),S=le,N=Ae),(ne!==T||He!==E||Oe!==P||at!==M)&&(i.blendFuncSeparate(ae[ne],ae[He],ae[Oe],ae[at]),T=ne,E=He,P=Oe,M=at),(Ct.equals(A)===!1||Re!==H)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Re),A.copy(Ct),H=Re),v=B,F=!1}function xe(B,le){B.side===xn?te(i.CULL_FACE):ve(i.CULL_FACE);let ne=B.side===Mn;le&&(ne=!ne),De(ne),B.blending===uo&&B.transparent===!1?de(us):de(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let He=B.stencilWrite;l.setTest(He),He&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(B){z!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),z=B)}function be(B){B!==$p?(ve(i.CULL_FACE),B!==q&&(B===Mf?i.cullFace(i.BACK):B===Qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),q=B}function st(B){B!==J&&(K&&i.lineWidth(B),J=B)}function tt(B,le,ne){B?(ve(i.POLYGON_OFFSET_FILL),(O!==le||$!==ne)&&(O=le,$=ne,o.getReversed()&&(le=-le,ne=-ne),i.polygonOffset(le,ne))):te(i.POLYGON_OFFSET_FILL)}function vt(B){B?ve(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Tt(B){B===void 0&&(B=i.TEXTURE0+Q-1),fe!==B&&(i.activeTexture(B),fe=B)}function St(B,le,ne){ne===void 0&&(fe===null?ne=i.TEXTURE0+Q-1:ne=fe);let He=pe[ne];He===void 0&&(He={type:void 0,texture:void 0},pe[ne]=He),(He.type!==B||He.texture!==le)&&(fe!==ne&&(i.activeTexture(ne),fe=ne),i.bindTexture(B,le||it[B]),He.type=B,He.texture=le)}function k(){let B=pe[fe];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function wt(){try{i.texSubImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function Me(){try{i.texSubImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function pt(){try{i.texStorage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function L(){try{i.texStorage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function w(){try{i.texImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function we(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function me(B,le){f[B]!==le&&(i.pixelStorei(B,le),f[B]=le)}function Ue(B){re.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),re.copy(B))}function ke(B){Ie.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ie.copy(B))}function oe(B,le){let ne=c.get(le);ne===void 0&&(ne=new WeakMap,c.set(le,ne));let He=ne.get(B);He===void 0&&(He=i.getUniformBlockIndex(le,B.name),i.uniformBlockBinding(le,He,He),ne.set(B,He))}function ce(B,le,ne){let Ae=c.get(le).get(B);a[Ae]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ne),a[Ae]=ne)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},fe=null,pe={},u={},a={},d=new WeakMap,m=[],_=null,g=!1,v=null,S=null,T=null,E=null,N=null,P=null,M=null,A=new Ze(0,0,0),H=0,F=!1,z=null,q=null,J=null,O=null,$=null,re.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ve,disable:te,bindFramebuffer:Le,drawBuffers:Ee,useProgram:Qe,setBlending:de,setMaterial:xe,setFlipSided:De,setCullFace:be,setLineWidth:st,setPolygonOffset:tt,setScissorTest:vt,activeTexture:Tt,bindTexture:St,unbindTexture:k,compressedTexImage2D:Ut,compressedTexImage3D:ot,texImage2D:w,texImage3D:Z,pixelStorei:me,getParameter:we,updateUBOMapping:oe,uniformBlockBinding:ce,texStorage2D:pt,texStorage3D:L,texSubImage2D:wt,texSubImage3D:Me,compressedTexSubImage2D:yt,compressedTexSubImage3D:$e,scissor:Ue,viewport:ke,reset:Fe}}function zE(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,w){return g?new OffscreenCanvas(L,w):$r("canvas")}function S(L,w,Z){let we=1,me=pt(L);if((me.width>Z||me.height>Z)&&(we=Z/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ue=Math.floor(we*me.width),ke=Math.floor(we*me.height);u===void 0&&(u=v(Ue,ke));let oe=w?v(Ue,ke):u;return oe.width=Ue,oe.height=ke,oe.getContext("2d").drawImage(L,0,0,Ue,ke),ht("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ue+"x"+ke+")."),oe}else return"data"in L&&ht("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function T(L){return L.generateMipmaps}function E(L){i.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(L,w,Z,we,me,Ue=!1){if(L!==null){if(i[L]!==void 0)return i[L];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ke;we&&(ke=e.get("EXT_texture_norm16"),ke||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&ke&&(oe=ke.R16_EXT),Z===i.SHORT&&ke&&(oe=ke.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&ke&&(oe=ke.RG16_EXT),Z===i.SHORT&&ke&&(oe=ke.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&ke&&(oe=ke.RGB16_EXT),Z===i.SHORT&&ke&&(oe=ke.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),w===i.RGBA){let ce=Ue?la:Ot.getTransfer(me);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=ce===qt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ke&&(oe=ke.RGBA16_EXT),Z===i.SHORT&&ke&&(oe=ke.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(L,w){let Z;return L?w===null||w===Ri||w===fr?Z=i.DEPTH24_STENCIL8:w===Bn?Z=i.DEPTH32F_STENCIL8:w===mo&&(Z=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ri||w===fr?Z=i.DEPTH_COMPONENT24:w===Bn?Z=i.DEPTH_COMPONENT32F:w===mo&&(Z=i.DEPTH_COMPONENT16),Z}function A(L,w){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pn&&L.minFilter!==mn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function H(L){let w=new WeakRef(L);n.get(L).__ref=w,m.add(w),_.register(L,w,w)}function F(L){let w=n.get(L).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function z(L){J(L.target)}function q(L){O(L.target)}function J(L){L.removeEventListener("dispose",z),F(L),Q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",q),F(L),ge(L)}function $(){for(let L of m){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):J(w))}m.clear(),f.clear()}function Q(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Z=L.source,we=d.get(Z);if(we){let me=we[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&K(L),Object.keys(we).length===0&&d.delete(Z)}n.remove(L)}function K(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let Z=L.source,we=d.get(Z);delete we[w.__cacheKey],o.memory.textures--}function ge(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&J(Z),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let Ue=0;Ue<w.__webglFramebuffer[me].length;Ue++)i.deleteFramebuffer(w.__webglFramebuffer[me][Ue]);else i.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)i.deleteFramebuffer(w.__webglFramebuffer[me]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let we=L.textures;for(let me=0,Ue=we.length;me<Ue;me++){let ke=n.get(we[me]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),o.memory.textures--),n.remove(we[me])}n.remove(L)}let j=0;function fe(){j=0}function pe(){return j}function Be(L){j=L}function et(){let L=j;return L>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,L}function re(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Ie(L,w){let Z=n.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let we=L.image;if(we===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Z,L,w);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function qe(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){xe(Z,L,w);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function it(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){xe(Z,L,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function ve(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){De(Z,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let te={[mi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},Le={[Pn]:i.NEAREST,[_0]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ee={[T0]:i.NEVER,[Of]:i.ALWAYS,[w0]:i.LESS,[Uf]:i.LEQUAL,[b0]:i.EQUAL,[Ff]:i.GEQUAL,[A0]:i.GREATER,[R0]:i.NOTEQUAL};function Qe(L,w){if(w.type===Bn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===mn||w.magFilter===nh||w.magFilter===Ja||w.magFilter===Gi||w.minFilter===mn||w.minFilter===nh||w.minFilter===Ja||w.minFilter===Gi)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,te[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,te[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,te[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Le[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Le[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==Ja&&w.minFilter!==Gi||w.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ve(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",z),H(w));let we=w.source,me=d.get(we);me===void 0&&(me={},d.set(we,me));let Ue=re(w);if(Ue!==L.__cacheKey){me[Ue]===void 0&&(me[Ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),me[Ue].usedTimes++;let ke=me[L.__cacheKey];ke!==void 0&&(me[L.__cacheKey].usedTimes--,ke.usedTimes===0&&K(w)),L.__cacheKey=Ue,L.__webglTexture=me[Ue].texture}return Z}function ae(L,w,Z){return Math.floor(Math.floor(L/Z)/w)}function de(L,w,Z,we){let Ue=L.updateRanges;if(Ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,we,w.data);else{Ue.sort((B,le)=>B.start-le.start);let ke=0;for(let B=1;B<Ue.length;B++){let le=Ue[ke],ne=Ue[B],He=le.start+le.count,Ae=ae(ne.start,w.width,4),Oe=ae(le.start,w.width,4);ne.start<=He+1&&Ae===Oe&&ae(ne.start+ne.count-1,w.width,4)===Ae?le.count=Math.max(le.count,ne.start+ne.count-le.start):(++ke,Ue[ke]=ne)}Ue.length=ke+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let B=0,le=Ue.length;B<le;B++){let ne=Ue[B],He=Math.floor(ne.start/4),Ae=Math.ceil(ne.count/4),Oe=He%w.width,at=Math.floor(He/w.width),Ct=Ae,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,at),t.texSubImage2D(i.TEXTURE_2D,0,Oe,at,Ct,Re,Z,we,w.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function xe(L,w,Z){let we=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(we=i.TEXTURE_3D);let me=Ve(L,w),Ue=w.source;t.bindTexture(we,L.__webglTexture,i.TEXTURE0+Z);let ke=n.get(Ue);if(Ue.version!==ke.__version||me===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Re=Ot.getPrimaries(Ot.workingColorSpace),ct=w.colorSpace===ps?null:Ot.getPrimaries(w.colorSpace),Rt=w.colorSpace===ps||Re===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ce=S(w.image,!1,s.maxTextureSize);ce=$e(w,ce);let Fe=r.convert(w.format,w.colorSpace),B=r.convert(w.type),le=P(w.internalFormat,Fe,B,w.normalized,w.colorSpace,w.isVideoTexture);Qe(we,w);let ne,He=w.mipmaps,Ae=w.isVideoTexture!==!0,Oe=ke.__version===void 0||me===!0,at=Ue.dataReady,Ct=A(w,ce);if(w.isDepthTexture)le=M(w.format===fs,w.type),Oe&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,Fe,B,null));else if(w.isDataTexture)if(He.length>0){Ae&&Oe&&t.texStorage2D(i.TEXTURE_2D,Ct,le,He[0].width,He[0].height);for(let Re=0,ct=He.length;Re<ct;Re++)ne=He[Re],Ae?at&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ne.width,ne.height,Fe,B,ne.data):t.texImage2D(i.TEXTURE_2D,Re,le,ne.width,ne.height,0,Fe,B,ne.data);w.generateMipmaps=!1}else Ae?(Oe&&t.texStorage2D(i.TEXTURE_2D,Ct,le,ce.width,ce.height),at&&de(w,ce,Fe,B)):t.texImage2D(i.TEXTURE_2D,0,le,ce.width,ce.height,0,Fe,B,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,le,He[0].width,He[0].height,ce.depth);for(let Re=0,ct=He.length;Re<ct;Re++)if(ne=He[Re],w.format!==Tn)if(Fe!==null)if(Ae){if(at)if(w.layerUpdates.size>0){let Rt=Zf(ne.width,ne.height,w.format,w.type);for(let Xe of w.layerUpdates){let Xt=ne.data.subarray(Xe*Rt/ne.data.BYTES_PER_ELEMENT,(Xe+1)*Rt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Xe,ne.width,ne.height,1,Fe,Xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ne.width,ne.height,ce.depth,Fe,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,le,ne.width,ne.height,ce.depth,0,ne.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?at&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ne.width,ne.height,ce.depth,Fe,B,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,le,ne.width,ne.height,ce.depth,0,Fe,B,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&Oe&&t.texStorage2D(i.TEXTURE_2D,Ct,le,He[0].width,He[0].height);for(let Re=0,ct=He.length;Re<ct;Re++)ne=He[Re],w.format!==Tn?Fe!==null?Ae?at&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,ne.width,ne.height,Fe,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,le,ne.width,ne.height,0,ne.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?at&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ne.width,ne.height,Fe,B,ne.data):t.texImage2D(i.TEXTURE_2D,Re,le,ne.width,ne.height,0,Fe,B,ne.data)}else if(w.isDataArrayTexture)if(Ae){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,le,ce.width,ce.height,ce.depth),at)if(w.layerUpdates.size>0){let Re=Zf(ce.width,ce.height,w.format,w.type);for(let ct of w.layerUpdates){let Rt=ce.data.subarray(ct*Re/ce.data.BYTES_PER_ELEMENT,(ct+1)*Re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ce.width,ce.height,1,Fe,B,Rt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Fe,B,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ce.width,ce.height,ce.depth,0,Fe,B,ce.data);else if(w.isData3DTexture)Ae?(Oe&&t.texStorage3D(i.TEXTURE_3D,Ct,le,ce.width,ce.height,ce.depth),at&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Fe,B,ce.data)):t.texImage3D(i.TEXTURE_3D,0,le,ce.width,ce.height,ce.depth,0,Fe,B,ce.data);else if(w.isFramebufferTexture){if(Oe)if(Ae)t.texStorage2D(i.TEXTURE_2D,Ct,le,ce.width,ce.height);else{let Re=ce.width,ct=ce.height;for(let Rt=0;Rt<Ct;Rt++)t.texImage2D(i.TEXTURE_2D,Rt,le,Re,ct,0,Fe,B,null),Re>>=1,ct>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),ce.parentNode!==Re){Re.appendChild(ce),f.add(w),Re.onpaint=ct=>{let Rt=ct.changedElements;for(let Xe of f)Rt.includes(Xe.image)&&(Xe.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let Rt=i.RGBA,Xe=i.RGBA,Xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,Xe,Xt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ae&&Oe){let Re=pt(He[0]);t.texStorage2D(i.TEXTURE_2D,Ct,le,Re.width,Re.height)}for(let Re=0,ct=He.length;Re<ct;Re++)ne=He[Re],Ae?at&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Fe,B,ne):t.texImage2D(i.TEXTURE_2D,Re,le,Fe,B,ne);w.generateMipmaps=!1}else if(Ae){if(Oe){let Re=pt(ce);t.texStorage2D(i.TEXTURE_2D,Ct,le,Re.width,Re.height)}at&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,B,ce)}else t.texImage2D(i.TEXTURE_2D,0,le,Fe,B,ce);T(w)&&w.mipmapsAutoUpdate===!0&&E(we),ke.__version=Ue.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function De(L,w,Z){if(w.image.length!==6)return;let we=Ve(L,w),me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let Ue=n.get(me);if(me.version!==Ue.__version||we===!0){t.activeTexture(i.TEXTURE0+Z);let ke=Ot.getPrimaries(Ot.workingColorSpace),oe=w.colorSpace===ps?null:Ot.getPrimaries(w.colorSpace),ce=w.colorSpace===ps||ke===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,le=[];for(let Xe=0;Xe<6;Xe++)!Fe&&!B?le[Xe]=S(w.image[Xe],!0,s.maxCubemapSize):le[Xe]=B?w.image[Xe].image:w.image[Xe],le[Xe]=$e(w,le[Xe]);let ne=le[0],He=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),Oe=P(w.internalFormat,He,Ae,w.normalized,w.colorSpace),at=w.isVideoTexture!==!0,Ct=Ue.__version===void 0||we===!0,Re=me.dataReady,ct=A(w,ne);Qe(i.TEXTURE_CUBE_MAP,w);let Rt;if(w.isDepthTexture){if(Oe=M(w.format===fs,w.type),Ct)if(at)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,ne.width,ne.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Oe,ne.width,ne.height,0,He,Ae,null)}else if(Fe){at&&Ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,ne.width,ne.height);for(let Xe=0;Xe<6;Xe++){Rt=le[Xe].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let vn=Rt[Xt];w.format!==Tn?He!==null?at?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt,0,0,vn.width,vn.height,He,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt,Oe,vn.width,vn.height,0,vn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt,0,0,vn.width,vn.height,He,Ae,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt,Oe,vn.width,vn.height,0,He,Ae,vn.data)}}}else{if(Rt=w.mipmaps,at&&Ct){Rt.length>0&&ct++;let Xe=pt(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Oe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(B){at?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,le[Xe].width,le[Xe].height,He,Ae,le[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Oe,le[Xe].width,le[Xe].height,0,He,Ae,le[Xe].data);for(let Xt=0;Xt<Rt.length;Xt++){let Di=Rt[Xt].image[Xe].image;at?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt+1,0,0,Di.width,Di.height,He,Ae,Di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt+1,Oe,Di.width,Di.height,0,He,Ae,Di.data)}}else{at?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,He,Ae,le[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Oe,He,Ae,le[Xe]);for(let Xt=0;Xt<Rt.length;Xt++){let vn=Rt[Xt];at?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt+1,0,0,He,Ae,vn.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Xt+1,Oe,He,Ae,vn.image[Xe])}}}T(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Ue.__version=me.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function be(L,w,Z,we,me,Ue){let ke=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),ce=P(Z.internalFormat,ke,oe,Z.normalized,Z.colorSpace),Fe=n.get(w),B=n.get(Z);if(B.__renderTarget=w,!Fe.__hasExternalTextures){let le=Math.max(1,w.width>>Ue),ne=Math.max(1,w.height>>Ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ue,ce,le,ne,w.depth,0,ke,oe,null):t.texImage2D(me,Ue,ce,le,ne,0,ke,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Me(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,me,B.__webglTexture,0,wt(w)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,me,B.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(L,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let we=w.depthTexture,me=we&&we.isDepthTexture?we.type:null,Ue=M(w.stencilBuffer,me),ke=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),Ue,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),Ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,L)}else{let we=w.textures;for(let me=0;me<we.length;me++){let Ue=we[me],ke=r.convert(Ue.format,Ue.colorSpace),oe=r.convert(Ue.type),ce=P(Ue.internalFormat,ke,oe,Ue.normalized,Ue.colorSpace);Me(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),ce,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(L,w,Z){let we=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(w.depthTexture);me.__renderTarget=w;let Ue=we?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||Ue.width!==w.width||Ue.height!==w.height)&&(Ue.width=w.width,Ue.height=w.height,w.depthTexture.needsUpdate=!0),we?ve(w.depthTexture,0):Ie(w.depthTexture,0);let ke=me.__webglTexture,oe=wt(w),ce=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Fe=w.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===rs)Me(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ce,ke,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ce,ke,0);else if(w.depthTexture.format===fs)Me(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ce,ke,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ce,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(L){let w=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let we=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),we){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=we}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let we=0;we<6;we++)tt(w.__webglFramebuffer[we],L,we);else L.texture.mipmaps.length>0?tt(w.__webglFramebuffer[0],L,0):tt(w.__webglFramebuffer,L,0);else if(Z){w.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[we]),w.__webglDepthbuffer[we]===void 0)w.__webglDepthbuffer[we]=i.createRenderbuffer(),st(w.__webglDepthbuffer[we],L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=w.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ue)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(L,w,Z){let we=n.get(L);w!==void 0&&be(we.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&vt(L)}function St(L){let w=L.texture,Z=n.get(L),we=n.get(w);L.addEventListener("dispose",q),H(L);let me=L.textures,Ue=L.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=w.version,o.memory.textures++),Ue){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let ce=0;ce<w.mipmaps.length;ce++)Z.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ke)for(let oe=0,ce=me.length;oe<ce;oe++){let Fe=n.get(me[oe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Me(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<me.length;oe++){let ce=me[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);let Fe=r.convert(ce.format,ce.colorSpace),B=r.convert(ce.type),le=P(ce.internalFormat,Fe,B,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),ne=wt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,le,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),st(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)be(Z.__webglFramebuffer[oe][ce],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else be(Z.__webglFramebuffer[oe],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);T(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let oe=0,ce=me.length;oe<ce;oe++){let Fe=me[oe],B=n.get(Fe),le=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,B.__webglTexture),Qe(le,Fe),be(Z.__webglFramebuffer,L,Fe,i.COLOR_ATTACHMENT0+oe,le,0),T(Fe)&&E(le)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,we.__webglTexture),Qe(oe,w),w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)be(Z.__webglFramebuffer[ce],L,w,i.COLOR_ATTACHMENT0,oe,ce);else be(Z.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,oe,0);T(w)?E(oe):w.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&vt(L)}function k(L){let w=L.textures;for(let Z=0,we=w.length;Z<we;Z++){let me=w[Z];if(T(me)&&me.mipmapsAutoUpdate===!0){let Ue=N(L),ke=n.get(me).__webglTexture;t.bindTexture(Ue,ke),E(Ue),t.unbindTexture()}}}let Ut=[];function ot(L){if(L.samples>0){if(Me(L)===!1){let w=L.textures,Z=L.width,we=L.height,me=i.COLOR_BUFFER_BIT,Ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(L),oe=w.length>1;if(oe)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);let B=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,we,0,0,Z,we,me,i.NEAREST),a===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ut.push(Ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);let B=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function $e(L,w){let Z=L.colorSpace,we=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==ri&&Z!==ps&&(Ot.getTransfer(Z)===qt?(we!==Tn||me!==jn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",Z)),w}function pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=fe,this.getTextureUnits=pe,this.setTextureUnits=Be,this.setTexture2D=Ie,this.setTexture2DArray=qe,this.setTexture3D=it,this.setTextureCube=ve,this.rebindTextures=Tt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Me,this.dispose=$}function kE(i,e){function t(n,s=ps){let r,o=Ot.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rf)return i.BYTE;if(n===Cf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Nf)return i.ALPHA;if(n===Df)return i.RGB;if(n===Tn)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===ds)return i.RED;if(n===oh)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===Ka||n===$a||n===Qa||n===ja)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===el||n===vh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gh)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===el)return r.COMPRESSED_RG11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yh||n===_h||n===Mh||n===Eh||n===Sh||n===Th||n===wh||n===bh||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_h)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Th)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ch)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ph)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dh||n===Lh||n===Uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dh)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Oh||n===tl||n===Bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var GE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VE=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:GE,fragmentShader:VE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new ld,v={},S=t.getContextAttributes(),T=null,E=null,N=[],P=[],M=new ue,A=null,H=null,F=new In;F.viewport=new rn;let z=new In;z.viewport=new rn;let q=[F,z],J=new Qc,O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ie=N[re];return Ie===void 0&&(Ie=new to,N[re]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(re){let Ie=N[re];return Ie===void 0&&(Ie=new to,N[re]=Ie),Ie.getGripSpace()},this.getHand=function(re){let Ie=N[re];return Ie===void 0&&(Ie=new to,N[re]=Ie),Ie.getHandSpace()};function Q(re){let Ie=P.indexOf(re.inputSource);if(Ie===-1)return;let qe=N[Ie];qe!==void 0&&(qe.update(re.inputSource,re.frame,c||o),qe.dispatchEvent({type:re.type,data:re.inputSource}))}function K(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ge);for(let re=0;re<N.length;re++){let Ie=P[re];Ie!==null&&(P[re]=null,N[re].disconnect(Ie))}O=null,$=null,g.reset();for(let re in v)delete v[re];if(e.setRenderTarget(T),d=null,u=null,f=null,s=null,E=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),H!==null){let re=H.camera;re.fov=H.fov,re.zoom=H.zoom,re.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){l=re,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ge),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let qe=null,it=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,qe=S.stencil?fs:rs,it=S.stencil?fr:Ri);let te={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new hn(u.textureWidth,u.textureHeight,{format:Tn,type:jn,depthTexture:new os(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,qe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let qe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,qe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new hn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ge(re){for(let Ie=0;Ie<re.removed.length;Ie++){let qe=re.removed[Ie],it=P.indexOf(qe);it>=0&&(P[it]=null,N[it].disconnect(qe))}for(let Ie=0;Ie<re.added.length;Ie++){let qe=re.added[Ie],it=P.indexOf(qe);if(it===-1){for(let te=0;te<N.length;te++)if(te>=P.length){P.push(qe),it=te;break}else if(P[te]===null){P[te]=qe,it=te;break}if(it===-1)break}let ve=N[it];ve&&ve.connect(qe)}}function j(re,Ie){Ie===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ie.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ie=re.near,qe=re.far;g.texture!==null&&(g.depthNear>0&&(Ie=g.depthNear),g.depthFar>0&&(qe=g.depthFar)),J.near=z.near=F.near=Ie,J.far=z.far=F.far=qe,(O!==J.near||$!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),O=J.near,$=J.far),J.layers.mask=re.layers.mask|6,F.layers.mask=J.layers.mask&-5,z.layers.mask=J.layers.mask&-3;let it=re.parent,ve=J.cameras;j(J,it);for(let te=0;te<ve.length;te++)j(ve[te],it);J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&re.isPerspectiveCamera&&(H={camera:re,fov:re.fov,zoom:re.zoom}),fe(re,J,it)};function fe(re,Ie,qe){qe===null?re.matrix.copy(Ie.matrixWorld):(re.matrix.copy(qe.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ie.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ie.projectionMatrix),re.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=er*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(re){a=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(J)},this.getCameraTexture=function(re){return v[re]};let pe=null;function Be(re,Ie){if(h=Ie.getViewerPose(c||o),m=Ie,h!==null){let qe=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let it=!1;qe.length!==J.cameras.length&&(J.cameras.length=0,it=!0);for(let Ee=0;Ee<qe.length;Ee++){let Qe=qe[Ee],Ve=null;if(d!==null)Ve=d.getViewport(Qe);else{let de=f.getViewSubImage(u,Qe);Ve=de.viewport,Ee===0&&(e.setRenderTargetTextures(E,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(E))}let ae=q[Ee];ae===void 0&&(ae=new In,ae.layers.enable(Ee),ae.viewport=new rn,q[Ee]=ae),ae.matrix.fromArray(Qe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Qe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ee===0&&(J.matrix.copy(ae.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),it===!0&&J.cameras.push(ae)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ee=f.getDepthInformation(qe[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ee=0;Ee<qe.length;Ee++){let Qe=qe[Ee].camera;if(Qe){let Ve=v[Qe];Ve||(Ve=new va,v[Qe]=Ve);let ae=f.getCameraImage(Qe);Ve.sourceTexture=ae}}}}for(let qe=0;qe<N.length;qe++){let it=P[qe],ve=N[qe];it!==null&&ve!==void 0&&ve.update(it,Ie,c||o)}pe&&pe(re,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),m=null}let et=new lm;et.setAnimationLoop(Be),this.setAnimationLoop=function(re){pe=re},this.dispose=function(){}}},WE=new Nt,vm=new bt;vm.set(-1,0,0,0,1,0,0,0,1);function qE(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,qf(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,S,T,E){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),f(g,v)):v.isMeshPhongMaterial?(r(g,v),h(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),u(g,v),v.isMeshPhysicalMaterial&&d(g,v,E)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),_(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?a(g,v,S,T):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Mn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Mn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let S=e.get(v),T=S.envMap,E=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(WE.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vm),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function a(g,v,S,T){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*S,g.scale.value=T*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function f(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function u(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function d(g,v,S){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Mn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function _(g,v){let S=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XE(i,e,t,n){let s={},r={};function o(S,T){let E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function l(S,T){let E=s[S.id];E===void 0&&(m(S),E=a(S),s[S.id]=E,S.addEventListener("dispose",g));let N=T.program;n.updateUBOMapping(S,N);let P=e.render.frame;r[S.id]!==P&&(c(S),r[S.id]=P)}function a(S){let T=i.createBuffer(),E=S.__size,N=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,N),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],E=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let P=0,M=E.length;P<M;P++){let A=E[P];if(Array.isArray(A))for(let H=0,F=A.length;H<F;H++)h(A[H],P,H,N);else h(A,P,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,E,N){if(u(S,T,E,N)===!0){let P=S.__offset,M=S.value;if(Array.isArray(M)){let A=0;for(let H=0;H<M.length;H++){let F=M[H],z=_(F,!0);f(F,S.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,S.__data)}}function f(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function u(S,T,E,N){let P=S.value,M=T+"_"+E;if(Array.isArray(P)){N[M]===void 0&&(N[M]=[]);let A=N[M],H=!1;for(let F=0;F<P.length;F++)d(P[F],A,F)===!0&&(H=!0);return H}return d(P,N,M)}function d(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{let N=T[E];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(N.equals(S)===!1)return N.copy(S),!0}}return!1}function m(S){let T=S.uniforms,E=0,N=16;for(let M=0,A=T.length;M<A;M++){let H=Array.isArray(T[M])?T[M]:[T[M]];for(let F=0,z=H.length;F<z;F++){let q=H[F],J=Array.isArray(q.value)?q.value:[q.value],O=Array.isArray(T[M])||Array.isArray(q.value),$=E;for(let K=0,ge=J.length;K<ge;K++){let j=J[K],fe=_(j,O),pe=E%N,Be=pe%fe.boundary,et=pe+Be;E+=Be,et!==0&&N-et<fe.storage&&(E+=N-et),K===0&&($=E),E+=fe.storage}let Q=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Q((E-$)/Float32Array.BYTES_PER_ELEMENT),q.__offset=$}}let P=E%N;return P>0&&(E+=N-P),S.__size=E,S.__cache={},this}function _(S,T){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:l,dispose:v}}var YE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function ZE(){return Vi===null&&(Vi=new nr(YE,16,16,ei,jt),Vi.name="DFG_LUT",Vi.minFilter=mn,Vi.magFilter=mn,Vi.wrapS=di,Vi.wrapT=di,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Wh=class{constructor(e={}){let{canvas:t=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,g=new Set([lh,ah,oh]),v=new Set([jn,Ri,mo,fr,sh,rh]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},N=null,P=null,M=[],A=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,z=!1,q=null,J=null,O=null,$=null;this._outputColorSpace=_n;let Q=0,K=0,ge=null,j=-1,fe=null,pe=new rn,Be=new rn,et=null,re=new Ze(0),Ie=0,qe=t.width,it=t.height,ve=1,te=null,Le=null,Ee=new rn(0,0,qe,it),Qe=new rn(0,0,qe,it),Ve=!1,ae=new Rs,de=new Pc,xe=!1,De=!1,be=new Nt,st=new R,tt=new rn,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function St(){return ge===null?ve:1}let k=n;function Ut(p,y){return t.getContext(p,y)}let ot,wt,Me,yt,$e,pt,L,w,Z,we,me,Ue,ke,oe,ce,Fe,B,le,ne,He,Ae,Oe,at;try{let p={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Rt,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),k===null){let y="webgl2";if(k=Ut(y,p),k===null)throw Ut(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(p){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Mt("WebGLRenderer: "+p.message),p}function Ct(){ot=new rM(k),ot.init(),Ae=new kE(k,ot),wt=new Z1(k,ot,e,Ae),Me=new HE(k,ot),wt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),J=k.createFramebuffer(),O=k.createFramebuffer(),$=k.createFramebuffer(),yt=new lM(k),$e=new wE,pt=new zE(k,ot,Me,$e,wt,Ae,yt),L=new sM(F),w=new hy(k),Oe=new X1(k,w),Z=new oM(k,w,yt,Oe),we=new hM(k,Z,w,Oe,yt),le=new cM(k,wt,pt),ce=new J1($e),me=new TE(F,L,ot,wt,Oe,ce),Ue=new qE(F,$e),ke=new AE,oe=new DE(ot),B=new q1(F,L,Me,we,m,a),Fe=new BE(F,we,wt),at=new XE(k,yt,wt,Me),ne=new Y1(k,ot,yt),He=new aM(k,ot,yt),yt.programs=me.programs,F.capabilities=wt,F.extensions=ot,F.properties=$e,F.renderLists=ke,F.shadowMap=Fe,F.state=Me,F.info=yt}_!==jn&&(H=new fM(_,t.width,t.height,l,s,r));let Re=new cd(F,k);this.xr=Re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let p=ot.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=ot.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(p){p!==void 0&&(ve=p,this.setSize(qe,it,!1))},this.getSize=function(p){return p.set(qe,it)},this.setSize=function(p,y,b=!0){if(Re.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=p,it=y,t.width=Math.floor(p*ve),t.height=Math.floor(y*ve),b===!0&&(t.style.width=p+"px",t.style.height=y+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,p,y)},this.getDrawingBufferSize=function(p){return p.set(qe*ve,it*ve).floor()},this.setDrawingBufferSize=function(p,y,b){qe=p,it=y,ve=b,t.width=Math.floor(p*b),t.height=Math.floor(y*b),this.setViewport(0,0,p,y)},this.setEffects=function(p){if(_===jn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let y=0;y<p.length;y++)if(p[y].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(pe)},this.getViewport=function(p){return p.copy(Ee)},this.setViewport=function(p,y,b,C){p.isVector4?Ee.set(p.x,p.y,p.z,p.w):Ee.set(p,y,b,C),Me.viewport(pe.copy(Ee).multiplyScalar(St()).round())},this.getScissor=function(p){return p.copy(Qe)},this.setScissor=function(p,y,b,C){p.isVector4?Qe.set(p.x,p.y,p.z,p.w):Qe.set(p,y,b,C),Me.scissor(Be.copy(Qe).multiplyScalar(St()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(p){Me.setScissorTest(Ve=p)},this.setOpaqueSort=function(p){te=p},this.setTransparentSort=function(p){Le=p},this.getClearColor=function(p){return p.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(p=!0,y=!0,b=!0){let C=0;if(p){let U=!1;if(ge!==null){let D=ge.texture.format;U=g.has(D)}if(U){let D=ge.texture.type,X=v.has(D),G=B.getClearColor(),W=B.getClearAlpha(),Y=G.r,he=G.g,ie=G.b;X?(S[0]=Y,S[1]=he,S[2]=ie,S[3]=W,k.clearBufferuiv(k.COLOR,0,S)):(T[0]=Y,T[1]=he,T[2]=ie,T[3]=W,k.clearBufferiv(k.COLOR,0,T))}else C|=k.COLOR_BUFFER_BIT}y&&(C|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),b&&(C|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&k.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),q=p},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Rt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),B.dispose(),ke.dispose(),oe.dispose(),pt.dispose(),$e.dispose(),L.dispose(),we.dispose(),Z.dispose(),Oe.dispose(),at.dispose(),me.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ko),Re.removeEventListener("sessionend",Nl),Ji.stop()};function ct(p){p.preventDefault(),ca("WebGLRenderer: Context Lost."),z=!0}function Rt(){ca("WebGLRenderer: Context Restored."),z=!1;let p=yt.autoReset,y=Fe.enabled,b=Fe.autoUpdate,C=Fe.needsUpdate,U=Fe.type;Ct(),yt.autoReset=p,Fe.enabled=y,Fe.autoUpdate=b,Fe.needsUpdate=C,Fe.type=U}function Xe(p){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Xt(p){let y=p.target;y.removeEventListener("dispose",Xt),vn(y)}function vn(p){Di(p),$e.remove(p)}function Di(p){let y=$e.get(p).programs;y!==void 0&&(y.forEach(function(b){me.releaseProgram(b)}),p.isShaderMaterial&&me.releaseShaderCache(p))}this.renderBufferDirect=function(p,y,b,C,U,D){y===null&&(y=vt);let X=U.isMesh&&U.matrixWorld.determinantAffine()<0,G=Ol(p,y,b,C,U);Me.setMaterial(C,X);let W=b.index,Y=1;if(C.wireframe===!0){if(W=Z.getWireframeAttribute(b),W===void 0)return;Y=2}let he=b.drawRange,ie=b.attributes.position,se=he.start*Y,_e=(he.start+he.count)*Y;D!==null&&(se=Math.max(se,D.start*Y),_e=Math.min(_e,(D.start+D.count)*Y)),W!==null?(se=Math.max(se,0),_e=Math.min(_e,W.count)):ie!=null&&(se=Math.max(se,0),_e=Math.min(_e,ie.count));let Se=_e-se;if(Se<0||Se===1/0)return;Oe.setup(U,C,G,b,W);let Te,ze=ne;if(W!==null&&(Te=w.get(W),ze=He,ze.setIndex(Te)),U.isMesh)C.wireframe===!0?(Me.setLineWidth(C.wireframeLinewidth*St()),ze.setMode(k.LINES)):ze.setMode(k.TRIANGLES);else if(U.isLine){let dt=C.linewidth;dt===void 0&&(dt=1),Me.setLineWidth(dt*St()),U.isLineSegments?ze.setMode(k.LINES):U.isLineLoop?ze.setMode(k.LINE_LOOP):ze.setMode(k.LINE_STRIP)}else U.isPoints?ze.setMode(k.POINTS):U.isSprite&&ze.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))ze.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let dt=U._multiDrawStarts,ye=U._multiDrawCounts,_t=U._multiDrawCount,Pe=W?w.get(W).bytesPerElement:1,We=$e.get(C).currentProgram.getUniforms();for(let Ye=0;Ye<_t;Ye++)We.setValue(k,"_gl_DrawID",Ye),ze.render(dt[Ye]/Pe,ye[Ye])}else if(U.isInstancedMesh)ze.renderInstances(se,Se,U.count);else if(b.isInstancedBufferGeometry){let dt=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,ye=Math.min(b.instanceCount,dt);ze.renderInstances(se,Se,ye)}else ze.render(se,Se)};function Pl(p,y,b,C){q!==null&&p.isNodeMaterial&&q.setObject(C,p),xe===!0&&ce.setState(p,b,!1),p.transparent===!0&&p.side===xn&&p.forceSinglePass===!1?(p.side=Mn,p.needsUpdate=!0,Li(p,y,C),p.side=Us,p.needsUpdate=!0,Li(p,y,C),p.side=xn):Li(p,y,C)}this.compile=function(p,y,b=null){b===null&&(b=p),q!==null&&q.renderStart(p,y,b),P=oe.get(b),P.init(y),A.push(P),b.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(P.pushLight(U),U.castShadow&&P.pushShadow(U))}),p!==b&&p.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(P.pushLight(U),U.castShadow&&P.pushShadow(U))}),P.setupLights(),q!==null&&q.updateLights(P.state.lightsArray),De=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,De),xe===!0&&ce.setGlobalState(this.clippingPlanes,y),q!==null&&Fe.render(P.state.shadowsArray,b,y);let C=new Set;return p.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let D=U.material;if(D)if(Array.isArray(D))for(let X=0;X<D.length;X++){let G=D[X];Pl(G,b,y,U),C.add(G)}else Pl(D,b,y,U),C.add(D)}),P=A.pop(),q!==null&&q.renderEnd(),C},this.compileAsync=function(p,y,b=null){let C=this.compile(p,y,b);return new Promise(U=>{function D(){if(C.forEach(function(X){let W=$e.get(X).currentProgram;(W===void 0||W.isReady())&&C.delete(X)}),C.size===0){U(p);return}setTimeout(D,10)}ot.get("KHR_parallel_shader_compile")!==null?D():setTimeout(D,10)})};let zo=null;function Lu(p){zo&&zo(p)}function ko(){Ji.stop()}function Nl(){Ji.start()}let Ji=new lm;Ji.setAnimationLoop(Lu),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(p){zo=p,Re.setAnimationLoop(p),p===null?Ji.stop():Ji.start()},Re.addEventListener("sessionstart",ko),Re.addEventListener("sessionend",Nl),this.render=function(p,y){if(y!==void 0&&y.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;q!==null&&q.renderStart(p,y);let b=Re.enabled===!0&&Re.isPresenting===!0,C=H!==null&&(ge===null||b)&&H.begin(F,ge);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(y),y=Re.getCamera()),p.isScene===!0&&p.onBeforeRender(F,p,y,ge),P=oe.get(p,A.length),P.init(y),P.state.textureUnits=pt.getTextureUnits(),A.push(P),be.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?de.setFromArrayCamera(y):ae.setFromProjectionMatrix(be,pi,y.reversedDepth),De=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,De),N=ke.get(p,M.length),N.init(),M.push(N),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let X=F.xr.getDepthSensingMesh();X!==null&&Go(X,y,-1/0,F.sortObjects)}Go(p,y,0,F.sortObjects),N.finish(),q!==null&&q.updateLights(P.state.lightsArray),F.sortObjects===!0&&N.sort(te,Le),Tt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Tt&&B.addToRenderList(N,p),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ce.beginShadows();let U=P.state.shadowsArray;if(Fe.render(U,p,y),xe===!0&&ce.endShadows(),(C&&H.hasRenderPass())===!1){let X=N.opaque,G=N.transmissive;if(P.setupLights(),y.isArrayCamera){let W=y.cameras;if(G.length>0)for(let Y=0,he=W.length;Y<he;Y++){let ie=W[Y];Dl(X,G,p,ie)}Tt&&B.render(p);for(let Y=0,he=W.length;Y<he;Y++){let ie=W[Y];Vo(N,p,ie,ie.viewport)}}else G.length>0&&Dl(X,G,p,y),Tt&&B.render(p),Vo(N,p,y)}ge!==null&&K===0&&(pt.updateMultisampleRenderTarget(ge),pt.updateRenderTargetMipmap(ge)),C&&H.end(F),p.isScene===!0&&p.onAfterRender(F,p,y),Oe.resetDefaultState(),j=-1,fe=null,A.pop(),A.length>0?(P=A[A.length-1],pt.setTextureUnits(P.state.textureUnits),xe===!0&&ce.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,M.pop(),M.length>0?N=M[M.length-1]:N=null,q!==null&&q.renderEnd()};function Go(p,y,b,C){if(p.visible===!1)return;if(p.layers.test(y.layers)){if(p.isGroup)b=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(y);else if(p.isLight)P.pushLight(p),p.castShadow&&P.pushShadow(p);else if(p.isSprite){let X=y.isArrayCamera?de:ae;if(!p.frustumCulled||p.intersectsFrustum(X)){C&&tt.setFromMatrixPosition(p.matrixWorld).applyMatrix4(be);let G=we.update(p),W=p.material;W.visible&&N.push(p,G,W,b,tt.z,null,y)}}else if(p.isMesh||p.isLine||p.isPoints){let X=y.isArrayCamera?de:ae;if(!p.frustumCulled||p.intersectsFrustum(X)){let G=we.update(p),W=p.material;if(C&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),tt.copy(p.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),tt.copy(G.boundingSphere.center)),tt.applyMatrix4(p.matrixWorld).applyMatrix4(be)),Array.isArray(W)){let Y=G.groups;for(let he=0,ie=Y.length;he<ie;he++){let se=Y[he],_e=W[se.materialIndex];_e&&_e.visible&&N.push(p,G,_e,b,tt.z,se,y)}}else W.visible&&N.push(p,G,W,b,tt.z,null,y)}}}let D=p.children;for(let X=0,G=D.length;X<G;X++)Go(D[X],y,b,C)}function Vo(p,y,b,C){let{opaque:U,transmissive:D,transparent:X}=p;P.setupLightsView(b),xe===!0&&ce.setGlobalState(F.clippingPlanes,b),C&&Me.viewport(pe.copy(C)),U.length>0&&Ys(U,y,b),D.length>0&&Ys(D,y,b),X.length>0&&Ys(X,y,b),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Dl(p,y,b,C){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[C.id]===void 0){let se=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[C.id]=new hn(1,1,{generateMipmaps:!0,type:se?jt:jn,minFilter:Gi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let D=P.state.transmissionRenderTarget[C.id],X=C.viewport||pe;D.setSize(X.z*F.transmissionResolutionScale,X.w*F.transmissionResolutionScale);let G=F.getRenderTarget(),W=F.getActiveCubeFace(),Y=F.getActiveMipmapLevel();F.setRenderTarget(D),F.getClearColor(re),Ie=F.getClearAlpha(),Ie<1&&F.setClearColor(16777215,.5),F.clear(),Tt&&B.render(b);let he=F.toneMapping;F.toneMapping=ki;let ie=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),P.setupLightsView(C),xe===!0&&ce.setGlobalState(F.clippingPlanes,C),Ys(p,b,C),pt.updateMultisampleRenderTarget(D),pt.updateRenderTargetMipmap(D),ot.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let _e=0,Se=y.length;_e<Se;_e++){let Te=y[_e],{object:ze,geometry:dt,material:ye,group:_t}=Te;if(ye.side===xn&&ze.layers.test(C.layers)){let Pe=ye.side;ye.side=Mn,ye.needsUpdate=!0,Ll(ze,b,C,dt,ye,_t),ye.side=Pe,ye.needsUpdate=!0,se=!0}}se===!0&&(pt.updateMultisampleRenderTarget(D),pt.updateRenderTargetMipmap(D))}F.setRenderTarget(G,W,Y),F.setClearColor(re,Ie),ie!==void 0&&(C.viewport=ie),F.toneMapping=he}function Ys(p,y,b){let C=y.isScene===!0?y.overrideMaterial:null;for(let U=0,D=p.length;U<D;U++){let X=p[U],{object:G,geometry:W,group:Y}=X,he=X.material;he.allowOverride===!0&&C!==null&&(he=C),G.layers.test(b.layers)&&Ll(G,y,b,W,he,Y)}}function Ll(p,y,b,C,U,D){q!==null&&U.isNodeMaterial&&q.setObject(p,U),p.onBeforeRender(F,y,b,C,U,D),p.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),U.onBeforeRender(F,y,b,C,p,D),U.transparent===!0&&U.side===xn&&U.forceSinglePass===!1?(U.side=Mn,U.needsUpdate=!0,F.renderBufferDirect(b,y,C,U,p,D),U.side=Us,U.needsUpdate=!0,F.renderBufferDirect(b,y,C,U,p,D),U.side=xn):F.renderBufferDirect(b,y,C,U,p,D),p.onAfterRender(F,y,b,C,U,D)}function Ul(p){let y=0;for(let b of p)b.texture!==null&&y++;return y}function Li(p,y,b){y.isScene!==!0&&(y=vt);let C=$e.get(p),U=P.state.lights,D=P.state.shadowsArray,X=U.state.version,G=me.getParameters(p,U.state,D,y,b,P.state.lightProbeGridArray),W=me.getProgramCacheKey(G),Y=C.programs;C.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?y.environment:null,C.fog=y.fog;let he=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;C.envMap=L.get(p.envMap||C.environment,he),C.envMapRotation=C.environment!==null&&p.envMap===null?y.environmentRotation:p.envMapRotation,Y===void 0&&(p.addEventListener("dispose",Xt),Y=new Map,C.programs=Y,C.programVariants=new Map);let ie=Y.get(W);if(ie!==void 0){if(C.currentProgram===ie&&C.lightsStateVersion===X)return Zs(p,G),ie}else G.uniforms=me.getUniforms(p),q!==null&&p.isNodeMaterial&&q.build(p,b,G),p.onBeforeCompile(G,F),ie=me.acquireProgram(G,W),Y.set(W,ie),C.uniforms=G.uniforms;let se=C.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(se.clippingPlanes=ce.uniform),Zs(p,G),C.needsLights=Kn(p),C.lightsStateVersion=X,C.needsLights&&(se.ambientLightColor.value=U.state.ambient,se.lightProbe.value=U.state.probe,se.sunLights.value=U.state.sun,se.sunLightShadows.value=U.state.sunShadow,se.directionalLights.value=U.state.directional,se.directionalLightShadows.value=U.state.directionalShadow,se.spotLights.value=U.state.spot,se.spotLightShadows.value=U.state.spotShadow,se.rectAreaLights.value=U.state.rectArea,se.ltc_1.value=U.state.rectAreaLTC1,se.ltc_2.value=U.state.rectAreaLTC2,se.pointLights.value=U.state.point,se.pointLightShadows.value=U.state.pointShadow,se.hemisphereLights.value=U.state.hemi,se.sunShadowMatrix.value=U.state.sunShadowMatrix,se.sunShadowCascade.value=U.state.sunShadowCascade,se.directionalShadowMatrix.value=U.state.directionalShadowMatrix,se.spotLightMatrix.value=U.state.spotLightMatrix,se.spotLightMap.value=U.state.spotLightMap,se.pointShadowMatrix.value=U.state.pointShadowMatrix),C.numLightProbeGrids=Ul(P.state.lightProbeGridArray),C.currentProgram=ie,C.uniformsList=null,ie}function br(p,y,b,C,U){let D=$e.get(p),X=D.currentProgram.id+","+C+","+U,G=D.programVariants.get(X);return G===void 0?(G=Li(p,y,b),D.programVariants.set(X,G)):(D.currentProgram=G,D.uniformsList=null,D.outputColorSpace=C,D.toneMapping=U),G}function Fl(p){if(p.uniformsList===null){let y=p.currentProgram.getUniforms();p.uniformsList=go.seqWithValue(y.seq,p.uniforms)}return p.uniformsList}function Zs(p,y){let b=$e.get(p);b.outputColorSpace=y.outputColorSpace,b.batching=y.batching,b.batchingColor=y.batchingColor,b.instancing=y.instancing,b.instancingColor=y.instancingColor,b.instancingMorph=y.instancingMorph,b.skinning=y.skinning,b.morphTargets=y.morphTargets,b.morphNormals=y.morphNormals,b.morphColors=y.morphColors,b.morphTargetsCount=y.morphTargetsCount,b.numClippingPlanes=y.numClippingPlanes,b.numIntersection=y.numClipIntersection,b.vertexAlphas=y.vertexAlphas,b.vertexTangents=y.vertexTangents,b.toneMapping=y.toneMapping}function Ol(p,y,b,C,U){y.isScene!==!0&&(y=vt),pt.resetTextureUnits();let D=y.fog,X=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?y.environment:null,G=ge===null?F.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Ot.workingColorSpace,W=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Y=L.get(C.envMap||X,W),he=C.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,ie=!!b.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),se=!!b.morphAttributes.position,_e=!!b.morphAttributes.normal,Se=!!b.morphAttributes.color,Te=ki;C.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Te=F.toneMapping);let ze=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,dt=ze!==void 0?ze.length:0,ye=$e.get(C),_t=P.state.lights;if(xe===!0&&(De===!0||p!==fe)){let Et=p===fe&&C.id===j;ce.setState(C,p,Et)}let Pe=!1,We=!1;C.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==_t.state.version||U.isBatchedMesh&&ye.batching===!1||!U.isBatchedMesh&&ye.batching===!0||U.isBatchedMesh&&ye.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&ye.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&ye.instancing===!1||!U.isInstancedMesh&&ye.instancing===!0||U.isSkinnedMesh&&ye.skinning===!1||!U.isSkinnedMesh&&ye.skinning===!0||U.isInstancedMesh&&ye.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ye.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ye.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ye.instancingMorph===!1&&U.morphTexture!==null||ye.envMap!==Y||C.fog===!0&&ye.fog!==D||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==ce.numPlanes||ye.numIntersection!==ce.numIntersection)||ye.vertexAlphas!==he||ye.vertexTangents!==ie||ye.morphTargets!==se||ye.morphNormals!==_e||ye.morphColors!==Se||ye.morphTargetsCount!==dt||ye.numLightProbeGrids!==Ul(P.state.lightProbeGridArray)?Pe=!0:(ye.outputColorSpace!==G||ye.toneMapping!==Te)&&(We=!0):(Pe=!0,ye.__version=C.version);let Ye=ye.currentProgram;(Pe===!0||We===!0)&&(Ye=We===!0?br(C,y,U,G,Te):Li(C,y,U),q&&C.isNodeMaterial&&q.onUpdateProgram(C,Ye,ye));let Wt=!1,It=!1,gt=!1,je=Ye.getUniforms(),Ft=ye.uniforms;if(Me.useProgram(Ye.program)&&(Wt=!0,It=!0,gt=!0),C.id!==j&&(j=C.id,It=!0),Wt||fe!==p){Me.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),je.setValue(k,"projectionMatrix",p.projectionMatrix),je.setValue(k,"viewMatrix",p.matrixWorldInverse);let Jt=je.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,st.setFromMatrixPosition(p.matrixWorld)),wt.logarithmicDepthBuffer&&je.setValue(k,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&je.setValue(k,"isOrthographic",p.isOrthographicCamera===!0),fe!==p&&(fe=p,It=!0,gt=!0)}if(ye.needsLights&&(_t.state.sunShadowMap.length>0&&je.setValue(k,"sunShadowMap",_t.state.sunShadowMap,pt),_t.state.directionalShadowMap.length>0&&je.setValue(k,"directionalShadowMap",_t.state.directionalShadowMap,pt),_t.state.spotShadowMap.length>0&&je.setValue(k,"spotShadowMap",_t.state.spotShadowMap,pt),_t.state.pointShadowMap.length>0&&je.setValue(k,"pointShadowMap",_t.state.pointShadowMap,pt)),U.isSkinnedMesh){je.setOptional(k,U,"bindMatrix"),je.setOptional(k,U,"bindMatrixInverse");let Et=U.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),je.setValue(k,"boneTexture",Et.boneTexture,pt))}U.isBatchedMesh&&(je.setOptional(k,U,"batchingTexture"),je.setValue(k,"batchingTexture",U._matricesTexture,pt),je.setOptional(k,U,"batchingIdTexture"),je.setValue(k,"batchingIdTexture",U._indirectTexture,pt),je.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&je.setValue(k,"batchingColorTexture",U._colorsTexture,pt));let en=b.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&le.update(U,b,Ye),(It||ye.receiveShadow!==U.receiveShadow)&&(ye.receiveShadow=U.receiveShadow,je.setValue(k,"receiveShadow",U.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&y.environment!==null&&(Ft.envMapIntensity.value=y.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=ZE()),It){if(je.setValue(k,"toneMappingExposure",F.toneMappingExposure),ye.needsLights&&Rn(Ft,gt),D&&C.fog===!0&&Ue.refreshFogUniforms(Ft,D),Ue.refreshMaterialUniforms(Ft,C,ve,it,P.state.transmissionRenderTarget[p.id]),ye.needsLights&&ye.numLightProbeGrids>0){let Et=E,Jt=0;for(let Dn of P.state.lightProbeGridArray)Dn.texture!==null&&(Et.textures[Jt]=Dn.texture,Et.min[Jt]=Dn.boundingBox.min,Et.max[Jt]=Dn.boundingBox.max,Et.resolution[Jt]=Dn.resolution,Jt++);for(let Dn in Et)Et[Dn].length=Jt;Ft.probesSH.value=Et.textures,Ft.probesMin.value=Et.min,Ft.probesMax.value=Et.max,Ft.probesResolution.value=Et.resolution}go.upload(k,Fl(ye),Ft,pt)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(go.upload(k,Fl(ye),Ft,pt),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&je.setValue(k,"center",U.center),je.setValue(k,"modelViewMatrix",U.modelViewMatrix),je.setValue(k,"normalMatrix",U.normalMatrix),je.setValue(k,"modelMatrix",U.matrixWorld),C.uniformsGroups!==void 0){let Et=C.uniformsGroups;for(let Jt=0,Dn=Et.length;Jt<Dn;Jt++){let Es=Et[Jt];at.update(Es,Ye),at.bind(Es,Ye)}}return Ye}function Rn(p,y){p.ambientLightColor.needsUpdate=y,p.lightProbe.needsUpdate=y,p.sunLights.needsUpdate=y,p.sunLightShadows.needsUpdate=y,p.directionalLights.needsUpdate=y,p.directionalLightShadows.needsUpdate=y,p.pointLights.needsUpdate=y,p.pointLightShadows.needsUpdate=y,p.spotLights.needsUpdate=y,p.spotLightShadows.needsUpdate=y,p.rectAreaLights.needsUpdate=y,p.hemisphereLights.needsUpdate=y}function Kn(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(p,y,b){let C=$e.get(p);C.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),$e.get(p.texture).__webglTexture=y,$e.get(p.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:b,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,y){let b=$e.get(p);b.__webglFramebuffer=y,b.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(p,y=0,b=0){ge=p,Q=y,K=b;let C=null,U=!1,D=!1;if(p){let G=$e.get(p);if(G.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(k.FRAMEBUFFER,G.__webglFramebuffer),pe.copy(p.viewport),Be.copy(p.scissor),et=p.scissorTest,Me.viewport(pe),Me.scissor(Be),Me.setScissorTest(et),j=-1;return}else if(G.__webglFramebuffer===void 0)pt.setupRenderTarget(p);else if(G.__hasExternalTextures)pt.rebindTextures(p,$e.get(p.texture).__webglTexture,$e.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let he=p.depthTexture;if(G.__boundDepthTexture!==he){if(he!==null&&$e.has(he)&&(p.width!==he.image.width||p.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(p)}}let W=p.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(D=!0);let Y=$e.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(Y[y])?C=Y[y][b]:C=Y[y],U=!0):p.samples>0&&pt.useMultisampledRTT(p)===!1?C=$e.get(p).__webglMultisampledFramebuffer:Array.isArray(Y)?C=Y[b]:C=Y,pe.copy(p.viewport),Be.copy(p.scissor),et=p.scissorTest}else pe.copy(Ee).multiplyScalar(ve).floor(),Be.copy(Qe).multiplyScalar(ve).floor(),et=Ve;if(b!==0&&(C=J),Me.bindFramebuffer(k.FRAMEBUFFER,C)&&Me.drawBuffers(p,C),Me.viewport(pe),Me.scissor(Be),Me.setScissorTest(et),U){let G=$e.get(p.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+y,G.__webglTexture,b)}else if(D){let G=y;for(let W=0;W<p.textures.length;W++){let Y=$e.get(p.textures[W]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+W,Y.__webglTexture,b,G)}}else if(p!==null&&b!==0){let G=$e.get(p.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,G.__webglTexture,b)}j=-1};function x(p){let y=$e.get(p);return(y.__readFormat!==p.format||y.__readType!==p.type)&&(y.__readFormat=p.format,y.__readType=p.type,y.__formatReadable=wt.textureFormatReadable(p.format),y.__typeReadable=wt.textureTypeReadable(p.type)),y}this.readRenderTargetPixels=function(p,y,b,C,U,D,X,G=0){if(!(p&&p.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=$e.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&X!==void 0&&(W=W[X],Array.isArray(W)&&(W=W[0])),W){Me.bindFramebuffer(k.FRAMEBUFFER,W);try{let Y=p.textures[G],he=Y.format,ie=Y.type;p.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+G);let se=x(Y);if(se.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=p.width-C&&b>=0&&b<=p.height-U&&k.readPixels(y,b,C,U,Ae.convert(he),Ae.convert(ie),D)}finally{let Y=ge!==null?$e.get(ge).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,Y)}}},this.readRenderTargetPixelsAsync=async function(p,y,b,C,U,D,X,G=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W=$e.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&X!==void 0&&(W=W[X],Array.isArray(W)&&(W=W[0])),W)if(y>=0&&y<=p.width-C&&b>=0&&b<=p.height-U){Me.bindFramebuffer(k.FRAMEBUFFER,W);let Y=p.textures[G],he=Y.format,ie=Y.type;p.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+G);let se=x(Y);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.bufferData(k.PIXEL_PACK_BUFFER,D.byteLength,k.STREAM_READ),k.readPixels(y,b,C,U,Ae.convert(he),Ae.convert(ie),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Se=ge!==null?$e.get(ge).__webglFramebuffer:null;Me.bindFramebuffer(k.FRAMEBUFFER,Se);let Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await P0(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,D),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_e),k.deleteSync(Te),D}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,y=null,b=0){let C=Math.pow(2,-b),U=Math.floor(p.image.width*C),D=Math.floor(p.image.height*C),X=y!==null?y.x:0,G=y!==null?y.y:0;pt.setTexture2D(p,0),k.copyTexSubImage2D(k.TEXTURE_2D,b,0,0,X,G,U,D),Me.unbindTexture()},this.copyTextureToTexture=function(p,y,b=null,C=null,U=0,D=0){let X,G,W,Y,he,ie,se,_e,Se,Te=p.isCompressedTexture?p.mipmaps[D]:p.image;if(b!==null)X=b.max.x-b.min.x,G=b.max.y-b.min.y,W=b.isBox3?b.max.z-b.min.z:1,Y=b.min.x,he=b.min.y,ie=b.isBox3?b.min.z:0;else{let je=Math.pow(2,-U);X=Math.floor(Te.width*je),G=Math.floor(Te.height*je),p.isDataArrayTexture?W=Te.depth:p.isData3DTexture?W=Math.floor(Te.depth*je):W=1,Y=0,he=0,ie=0}C!==null?(se=C.x,_e=C.y,Se=C.z):(se=0,_e=0,Se=0);let ze=Ae.convert(y.format),dt=Ae.convert(y.type),ye;y.isData3DTexture?(pt.setTexture3D(y,0),ye=k.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(pt.setTexture2DArray(y,0),ye=k.TEXTURE_2D_ARRAY):(pt.setTexture2D(y,0),ye=k.TEXTURE_2D),Me.activeTexture(k.TEXTURE0),Me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,y.flipY),Me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),Me.pixelStorei(k.UNPACK_ALIGNMENT,y.unpackAlignment);let _t=Me.getParameter(k.UNPACK_ROW_LENGTH),Pe=Me.getParameter(k.UNPACK_IMAGE_HEIGHT),We=Me.getParameter(k.UNPACK_SKIP_PIXELS),Ye=Me.getParameter(k.UNPACK_SKIP_ROWS),Wt=Me.getParameter(k.UNPACK_SKIP_IMAGES);Me.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,Y),Me.pixelStorei(k.UNPACK_SKIP_ROWS,he),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let It=p.isDataArrayTexture||p.isData3DTexture,gt=y.isDataArrayTexture||y.isData3DTexture;if(p.isDepthTexture){let je=$e.get(p),Ft=$e.get(y),en=$e.get(je.__renderTarget),Et=$e.get(Ft.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Jt=0;Jt<W;Jt++)It&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(p).__webglTexture,U,ie+Jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(y).__webglTexture,D,Se+Jt)),k.blitFramebuffer(Y,he,Y+X,he+G,se,_e,se+X,_e+G,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(U!==0||p.isRenderTargetTexture||$e.has(p)){let je=$e.get(p),Ft=$e.get(y);Me.bindFramebuffer(k.READ_FRAMEBUFFER,O),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let en=0;en<W;en++)It?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.__webglTexture,U,ie+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,je.__webglTexture,U),gt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,D,Se+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,D),U!==0?k.blitFramebuffer(Y,he,Y+X,he+G,se,_e,se+X,_e+G,k.COLOR_BUFFER_BIT,k.NEAREST):gt?k.copyTexSubImage3D(ye,D,se,_e,Se+en,Y,he,X,G):k.copyTexSubImage2D(ye,D,se,_e,Y,he,X,G);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gt?p.isDataTexture||p.isData3DTexture?k.texSubImage3D(ye,D,se,_e,Se,X,G,W,ze,dt,Te.data):y.isCompressedArrayTexture?k.compressedTexSubImage3D(ye,D,se,_e,Se,X,G,W,ze,Te.data):k.texSubImage3D(ye,D,se,_e,Se,X,G,W,ze,dt,Te):p.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,D,se,_e,X,G,ze,dt,Te.data):p.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,D,se,_e,Te.width,Te.height,ze,Te.data):k.texSubImage2D(k.TEXTURE_2D,D,se,_e,X,G,ze,dt,Te);Me.pixelStorei(k.UNPACK_ROW_LENGTH,_t),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,We),Me.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,Wt),D===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&k.generateMipmap(ye),Me.unbindTexture()},this.initRenderTarget=function(p){$e.get(p).__webglFramebuffer===void 0&&pt.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?pt.setTextureCube(p,0):p.isData3DTexture?pt.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?pt.setTexture2DArray(p,0):pt.setTexture2D(p,0),Me.unbindTexture()},this.resetState=function(){Q=0,K=0,ge=null,Me.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var yo=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){let s=[],r=JE(e,t,this.data,n);for(let o=0,l=r.length;o<l;o++)s.push(...r[o].toShapes());return s}};function JE(i,e,t,n){let s=Array.from(i),r=e/t.resolution,o=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,l=[],a=0,c=0;(n=="rtl"||n=="tb")&&s.reverse();for(let h=0;h<s.length;h++){let f=s[h];if(f===`
`)a=0,c-=o;else{let u=KE(f,r,a,c,t);n=="tb"?(a=0,c+=t.ascender*r):a+=u.offsetX,l.push(u.path)}}return l}function KE(i,e,t,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new Ga,l,a,c,h,f,u,d,m;if(r.o){let _=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let g=0,v=_.length;g<v;)switch(_[g++]){case"m":l=_[g++]*e+t,a=_[g++]*e+n,o.moveTo(l,a);break;case"l":l=_[g++]*e+t,a=_[g++]*e+n,o.lineTo(l,a);break;case"q":c=_[g++]*e+t,h=_[g++]*e+n,f=_[g++]*e+t,u=_[g++]*e+n,o.quadraticCurveTo(f,u,c,h);break;case"b":c=_[g++]*e+t,h=_[g++]*e+n,f=_[g++]*e+t,u=_[g++]*e+n,d=_[g++]*e+t,m=_[g++]*e+n,o.bezierCurveTo(f,u,d,m,c,h);break}}return{offsetX:r.ha*e,path:o}}var rl=class i extends as{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(e){let t=e.options;return t.font=new yo(t.font.data),new i(t.text,t)}};function Fs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new kt;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}a.setIndex(f)}for(let h in r){let f=ym(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let m=ym(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function ym(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new cn(o,t,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=a/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let _=h.getComponent(u,m);l.setComponent(u+f,m,_)}}else o.set(h.array,a);a+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var _m={glyphs:{S:{x_min:0,x_max:826,ha:915,o:"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},M:{x_min:0,x_max:1019,ha:1135,o:"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},C:{x_min:0,x_max:970.828125,ha:1043,o:"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},R:{x_min:0,x_max:836.109375,ha:947,o:"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},I:{x_min:41,x_max:249,ha:365,o:"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},A:{x_min:0,x_max:966.671875,ha:1069,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var Gt=(i,e)=>i+Math.random()*(e-i),Yh=class{constructor(){this.ctx=null,this.muted=!1}ensure(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.8;let n=this.comp=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,this.master.connect(n).connect(t.destination),this.crowdBus=t.createGain(),this.crowdBus.connect(this.master);let s=t.sampleRate*2;this.white=t.createBuffer(1,s,t.sampleRate),this.pink=t.createBuffer(1,s,t.sampleRate);let r=this.white.getChannelData(0),o=this.pink.getChannelData(0),l=0,a=0,c=0,h=0,f=0,u=0,d=0;for(let m=0;m<s;m++){let _=Math.random()*2-1;r[m]=_,l=.99886*l+_*.0555179,a=.99332*a+_*.0750759,c=.969*c+_*.153852,h=.8665*h+_*.3104856,f=.55*f+_*.5329522,u=-.7616*u-_*.016898,o[m]=(l+a+c+h+f+u+d+_*.5362)*.11,d=_*.115926}}return this.ctx.state==="suspended"&&this.ctx.resume(),this.radioWanted!==void 0&&this.radioOn!==this.radioWanted&&this.setRadio(this.radioWanted),!0}get ready(){return!!this.ctx&&this.ctx.state==="running"}setMuted(e){this.muted=e,this.ctx&&(this.master.gain.setTargetAtTime(e?0:.8,this.ctx.currentTime,.03),this.radio&&this.radio.hiss.gain.setTargetAtTime(this.radioOn&&!e?.02:0,this.ctx.currentTime,.1))}setRadio(e){if(this.radioWanted=e,!this.ctx)return;let t=this.ctx;if(!this.radio){let n=t.createBiquadFilter();n.type="highpass",n.frequency.value=450;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=2600;let r=t.createWaveShaper(),o=new Float32Array(1024);for(let f=0;f<1024;f++)o[f]=Math.tanh((f/1023*2-1)*3);r.curve=o;let l=t.createGain();l.gain.value=1.3,n.connect(s).connect(r).connect(l).connect(this.comp);let a=t.createBufferSource();a.buffer=this.white,a.loop=!0;let c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=3200,c.Q.value=.5;let h=t.createGain();h.gain.value=0,a.connect(c).connect(h).connect(this.comp),a.start(),this.radio={input:n,hiss:h}}this.master.disconnect(),this.master.connect(e?this.radio.input:this.comp),this.radio.hiss.gain.setTargetAtTime(e&&!this.muted?.02:0,t.currentTime,.2),this.radioOn=e}restoreCrowd(){if(!this.ctx)return;let e=this.crowdBus.gain;e.cancelScheduledValues(this.ctx.currentTime),e.setTargetAtTime(1,this.ctx.currentTime,.4)}drone(e,t){if(!this.ctx)return;let n=this.ctx,s=n.currentTime;if(this.drones=this.drones||{},t&&!this.drones[e]){let r=n.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(e==="ac"?.14:.18,s+1.5),r.connect(this.master);let o=[],l=(a,c,h)=>{let f=n.createBufferSource();f.buffer=this.pink,f.loop=!0;let u=n.createBiquadFilter();u.type="bandpass",u.frequency.value=a,u.Q.value=c;let d=n.createGain();return d.gain.value=h,f.connect(u).connect(d).connect(r),f.start(),o.push(f),u};if(e==="ac"){let a=n.createOscillator();a.type="sawtooth",a.frequency.value=60;let c=n.createBiquadFilter();c.type="lowpass",c.frequency.value=160,a.connect(c).connect(r),a.start(),o.push(a),l(520,.7,1.2)}else{let a=l(380,1.4,2),c=n.createOscillator();c.frequency.value=.13;let h=n.createGain();h.gain.value=220,c.connect(h).connect(a.frequency),c.start(),o.push(c)}this.drones[e]={g:r,nodes:o}}else if(!t&&this.drones[e]){let r=this.drones[e];delete this.drones[e],r.g.gain.setTargetAtTime(1e-4,s,.3),setTimeout(()=>{r.nodes.forEach(o=>o.stop()),r.g.disconnect()},1600)}}note(e){if(!this.ready)return;let t=this.ctx.currentTime;this._tone({t0:t,freq:e,dur:1.4,gain:.35,attack:.003}),this._tone({t0:t,freq:e*2,dur:.6,gain:.1,attack:.003}),this._tone({t0:t,freq:e*4,dur:.22,gain:.07,attack:.002})}sadTrombone(){if(!this.ready)return;let e=this.ctx,t=e.currentTime+.1;[[293.66,.38],[277.18,.38],[261.63,.38],[246.94,1.3]].reduce((n,[s,r],o)=>{let l=e.createOscillator();if(l.type="sawtooth",l.frequency.setValueAtTime(s,n),o===3){let h=e.createOscillator();h.frequency.value=5.5;let f=e.createGain();f.gain.value=6,h.connect(f).connect(l.frequency),h.start(n),h.stop(n+r)}let a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(500,n),a.frequency.linearRampToValueAtTime(1400,n+.12),a.frequency.linearRampToValueAtTime(600,n+r);let c=e.createGain();return c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.16,n+.05),c.gain.setValueAtTime(.16,n+r-.08),c.gain.exponentialRampToValueAtTime(1e-4,n+r),l.connect(a).connect(c).connect(this.master),l.start(n),l.stop(n+r+.02),n+r},t)}rcWhine(){if(!this.ready)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(380,t),n.frequency.linearRampToValueAtTime(620,t+.4);let s=e.createOscillator();s.frequency.value=9;let r=e.createGain();r.gain.value=25,s.connect(r).connect(n.frequency);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1800;let l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(.05,t+.1),l.gain.setValueAtTime(.05,t+1.6),l.gain.exponentialRampToValueAtTime(1e-4,t+2.2),n.connect(o).connect(l).connect(this.master),n.start(t),s.start(t),n.stop(t+2.3),s.stop(t+2.3)}clank(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:620,dur:.35,type:"triangle",gain:.14,attack:.001}),this._tone({t0:e,freq:1395,dur:.25,gain:.08,attack:.001}),this._noise({t0:e,dur:.05,type:"highpass",freq:2e3,gain:.2,attack:.001})}_noise({t0:e,dur:t,type:n="bandpass",freq:s=1e3,freqEnd:r,Q:o=1,gain:l=.5,attack:a=.005,pink:c=!1,dest:h}){let f=this.ctx,u=f.createBufferSource();u.buffer=c?this.pink:this.white,u.loop=!0;let d=f.createBiquadFilter();d.type=n,d.frequency.setValueAtTime(s,e),r&&d.frequency.exponentialRampToValueAtTime(r,e+t),d.Q.value=o;let m=f.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.exponentialRampToValueAtTime(Math.max(l,2e-4),e+a),m.gain.exponentialRampToValueAtTime(1e-4,e+t),u.connect(d).connect(m).connect(h||this.master),u.start(e,Math.random()*1.5),u.stop(e+t+.05)}_tone({t0:e,freq:t,freqEnd:n,dur:s,type:r="sine",gain:o=.4,attack:l=.004,dest:a}){let c=this.ctx,h=c.createOscillator();h.type=r,h.frequency.setValueAtTime(t,e),n&&h.frequency.exponentialRampToValueAtTime(n,e+s);let f=c.createGain();return f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(o,e+l),f.gain.exponentialRampToValueAtTime(1e-4,e+s),h.connect(f).connect(a||this.master),h.start(e),h.stop(e+s+.05),h}whoosh(e){if(!this.ready)return;let t=this.ctx.currentTime;this._noise({t0:t,dur:.3,freq:300,freqEnd:1200+e*1400,Q:.9,gain:.18+.3*e,attack:.09})}hit(e){if(!this.ready)return;let t=this.ctx.currentTime;this._tone({t0:t,freq:160,freqEnd:50,dur:.24,gain:.9}),this._noise({t0:t,dur:.07,type:"highpass",freq:1800,gain:.9,attack:.001}),this._noise({t0:t,dur:.2,type:"lowpass",freq:900,freqEnd:200,gain:.6,attack:.002});for(let n=0;n<6;n++)this._noise({t0:t+Gt(.01,.12),dur:Gt(.02,.05),freq:Gt(1500,4500),Q:3,gain:Gt(.15,.35),attack:.001});e&&this._tone({t0:t,freq:240,freqEnd:80,dur:.3,type:"square",gain:.12})}shatter(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:110,freqEnd:35,dur:.55,gain:1}),this._noise({t0:e,dur:.6,type:"lowpass",freq:1400,freqEnd:250,gain:.7,attack:.002});for(let t=0;t<18;t++)this._noise({t0:e+Gt(0,.45),dur:Gt(.03,.1),freq:Gt(700,4200),Q:2,gain:Gt(.2,.55),attack:.001})}bounce(e,t=!1){if(!this.ready)return;let n=this.ctx.currentTime,s=Math.min(.35,e*.04);if(t){this._tone({t0:n,freq:140,freqEnd:62,dur:.16,gain:s*1.6}),this._tone({t0:n,freq:410,freqEnd:300,dur:.05,gain:s*.4});return}this._tone({t0:n,freq:210,freqEnd:110,dur:.08,gain:s}),this._noise({t0:n,dur:.06,type:"lowpass",freq:500,gain:s*.8,attack:.001})}cheer(e=1,t=2.2){if(!this.ready)return;let n=this.ctx,s=n.currentTime,r=[[380,.5],[850,.45],[1700,.3],[2900,.15]];for(let[a,c]of r)this._noise({t0:s,dur:t,freq:a*Gt(.9,1.1),Q:1.3,gain:c*e,attack:.25,pink:!0,dest:this.crowdBus});let o=Math.round(t*28*e);for(let a=0;a<o;a++)this._noise({t0:s+Gt(.05,t*.85),dur:Gt(.015,.035),type:"highpass",freq:Gt(1200,2200),Q:.7,gain:Gt(.04,.12)*e,attack:.001,dest:this.crowdBus});let l=Math.round(1+e*3);for(let a=0;a<l;a++){let c=s+Gt(.05,.7),h=Gt(.6,1.1),f=Gt(520,820),u=n.createOscillator();u.type="triangle",u.frequency.setValueAtTime(f,c),u.frequency.exponentialRampToValueAtTime(f*1.6,c+h*.45),u.frequency.exponentialRampToValueAtTime(f*1.2,c+h);let d=n.createOscillator();d.frequency.value=Gt(5,7);let m=n.createGain();m.gain.value=14,d.connect(m).connect(u.frequency);let _=n.createGain();_.gain.setValueAtTime(1e-4,c),_.gain.exponentialRampToValueAtTime(.035*e,c+.12),_.gain.exponentialRampToValueAtTime(1e-4,c+h),u.connect(_).connect(this.crowdBus),u.start(c),d.start(c),u.stop(c+h+.05),d.stop(c+h+.05)}}silenceCrowd(e){if(!this.ctx)return;let t=this.crowdBus.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(0,n,.04),t.setTargetAtTime(1,n+e,.6)}tempt(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:155.6,dur:.9,type:"triangle",gain:.12,attack:.08}),this._tone({t0:e,freq:164.8,dur:.9,type:"triangle",gain:.1,attack:.08}),this._tone({t0:e+.05,freq:622,freqEnd:587,dur:.6,gain:.04,attack:.05})}temptThrow(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:70,freqEnd:50,dur:.8,type:"sawtooth",gain:.12,attack:.1})}feed(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:320,freqEnd:55,dur:.45,gain:.6}),this._tone({t0:e,freq:46,freqEnd:38,dur:2.4,type:"sawtooth",gain:.22,attack:.3}),this._noise({t0:e,dur:1.2,type:"lowpass",freq:600,freqEnd:120,gain:.35,attack:.05})}glass(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:120,freqEnd:45,dur:.35,gain:.9}),this._noise({t0:e,dur:.3,type:"highpass",freq:2400,gain:.8,attack:.001});for(let t=0;t<16;t++)this._tone({t0:e+Gt(0,.35),freq:Gt(2400,7e3),dur:Gt(.05,.3),gain:Gt(.03,.09),attack:.001})}restraint(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:784,dur:.9,gain:.13,attack:.01}),this._tone({t0:e+.09,freq:1046.5,dur:1,gain:.12,attack:.01}),this._tone({t0:e+.18,freq:1318.5,dur:1.1,gain:.1,attack:.01})}sunrise(){if(!this.ready)return;let e=this.ctx,t=e.currentTime;this._tone({t0:t,freq:90,freqEnd:40,dur:.7,gain:1}),this._noise({t0:t,dur:2.2,type:"highpass",freq:5e3,gain:.25,attack:.02});let n=e.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(300,t),n.frequency.exponentialRampToValueAtTime(5e3,t+.9),n.connect(this.master);for(let s of[130.8,196,261.6,329.6,392,523.3])for(let r of[-4,4]){let o=e.createOscillator();o.type="sawtooth",o.frequency.value=s,o.detune.value=r;let l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(.045,t+.5),l.gain.setValueAtTime(.045,t+1.4),l.gain.exponentialRampToValueAtTime(1e-4,t+2.6),o.connect(l).connect(n),o.start(t),o.stop(t+2.7)}}ramOn(){if(!this.ready)return;let e=this.ctx.currentTime;[880,1320,1760,2640].forEach((t,n)=>this._tone({t0:e+n*.07,freq:t,dur:.09,type:"square",gain:.06,attack:.002}))}swish(){if(!this.ready)return;let e=this.ctx.currentTime;this._noise({t0:e,dur:.35,freq:4200,freqEnd:1600,Q:.8,gain:.35,attack:.03}),this._noise({t0:e+.05,dur:.25,freq:2600,freqEnd:1200,Q:1.2,gain:.2,attack:.02})}buzzer(){if(!this.ready)return;let e=this.ctx.currentTime+.15;for(let t of[233,277,349])this._tone({t0:e,freq:t,dur:1.1,type:"square",gain:.07,attack:.01})}sunHit(){if(!this.ready)return;let e=this.ctx.currentTime;this._tone({t0:e,freq:520,freqEnd:260,dur:.25,gain:.5}),this._tone({t0:e+.15,freq:70,freqEnd:55,dur:1.2,type:"sawtooth",gain:.22,attack:.2}),this._tone({t0:e+.15,freq:74,freqEnd:52,dur:1.2,type:"sawtooth",gain:.18,attack:.2})}swarm(e=10){if(!this.ready)return;let t=this.ctx,n=t.currentTime+.2,s=t.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.55,n+1.8),s.gain.setValueAtTime(.55,n+e-3),s.gain.exponentialRampToValueAtTime(1e-4,n+e);let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1100,r.Q.value=.6,r.connect(s),s.connect(this.master);for(let o=0;o<12;o++){let l=t.createOscillator();l.type="sawtooth",l.frequency.value=Gt(160,300);let a=t.createGain();a.gain.value=.035;let c=t.createOscillator();c.frequency.value=Gt(14,40);let h=t.createGain();h.gain.value=.03,c.connect(h).connect(a.gain),l.connect(a).connect(r),l.start(n),c.start(n),l.stop(n+e+.1),c.stop(n+e+.1)}this._noise({t0:n,dur:e,freq:3200,Q:.6,gain:.25,attack:2,dest:s})}tick(){if(!this.ready)return;let e=this.ctx.currentTime;this._noise({t0:e,dur:.02,type:"highpass",freq:3e3,gain:.07,attack:.001})}splat(e){if(!this.ready)return;let t=this.ctx.currentTime,n=e?1:.7;this._noise({t0:t,dur:.25,type:"lowpass",freq:1400,freqEnd:300,gain:.7*n,attack:.003}),this._tone({t0:t,freq:180,freqEnd:70,dur:.22,gain:.5*n});for(let s=0;s<(e?8:4);s++)this._noise({t0:t+Gt(.02,.2),dur:Gt(.03,.08),freq:Gt(400,1400),Q:4,gain:Gt(.1,.25),attack:.002})}chime(){if(!this.ready)return;let e=this.ctx.currentTime;[659.25,523.25,392,523.25].forEach((t,n)=>this._tone({t0:e+n*.32,freq:t,dur:.6,type:"triangle",gain:.12,attack:.01}))}boo(){if(!this.ready)return;let e=this.ctx.currentTime;for(let[t,n]of[[260,.5],[520,.3],[780,.12]])this._noise({t0:e,dur:1.8,freq:t,freqEnd:t*.8,Q:3,gain:n,attack:.25,pink:!0,dest:this.crowdBus})}grumble(e=.5){if(!this.ready)return;let t=this.ctx.currentTime,n=2+Math.round(e*4);for(let s=0;s<n;s++){let r=Gt(95,140)*(1-e*.3);this._tone({t0:t+s*.09,freq:r,freqEnd:r*.8,dur:.12,type:"sawtooth",gain:.08+e*.06,attack:.01})}}_organ(e,t,n,s=.2){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s,e+.02),o.gain.setValueAtTime(s,e+Math.max(.03,n-.08)),o.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(this.master);let l=r.createOscillator();l.frequency.value=6.2;let a=r.createGain();a.gain.value=s*.15,l.connect(a).connect(o.gain),l.start(e),l.stop(e+n+.05);for(let[c,h]of[[1,.55],[2,.32],[3,.16],[4,.08],[6,.04]]){let f=r.createOscillator();f.frequency.value=t*c;let u=r.createGain();u.gain.value=h,f.connect(u).connect(o),f.start(e),f.stop(e+n+.05)}}organNote(e,t=.7,n=.2){this.ready&&this._organ(this.ctx.currentTime+.01,e,t,n)}kazoo(){if(!this.ready)return;let e=this.ctx,t=e.currentTime+.01,n=[196,220,247,294,330,392][Math.floor(Math.random()*6)],s=e.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(n*.94,t),s.frequency.exponentialRampToValueAtTime(n,t+.06),s.frequency.setValueAtTime(n,t+.3),s.frequency.exponentialRampToValueAtTime(n*.9,t+.42);let r=e.createOscillator();r.frequency.value=7;let o=e.createGain();o.gain.value=n*.025,r.connect(o).connect(s.frequency);let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1300,l.Q.value=2.5;let a=e.createBiquadFilter();a.type="peaking",a.frequency.value=600,a.gain.value=8;let c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(.35,t+.03),c.gain.setValueAtTime(.35,t+.34),c.gain.exponentialRampToValueAtTime(1e-4,t+.45),s.connect(l).connect(a).connect(c).connect(this.master),s.start(t),r.start(t),s.stop(t+.5),r.stop(t+.5)}eggCrack(){if(!this.ready)return;let e=this.ctx.currentTime;for(let t=0;t<4;t++)this._noise({t0:e+t*.012,dur:.03,type:"highpass",freq:2500+t*400,gain:.35,attack:.001});this._noise({t0:e+.03,dur:.18,type:"lowpass",freq:700,freqEnd:250,gain:.35,attack:.004})}peep(){if(!this.ready)return;let e=this.ctx.currentTime,t=Gt(2600,3400);this._tone({t0:e,freq:t,freqEnd:t*1.25,dur:.09,gain:.07,attack:.005}),Math.random()<.5&&this._tone({t0:e+.13,freq:t*1.05,freqEnd:t*1.3,dur:.08,gain:.06,attack:.005})}hatch(){if(!this.ready)return;let e=this.ctx.currentTime;for(let t=0;t<3;t++)this._noise({t0:e+t*.05,dur:.025,type:"highpass",freq:3e3,gain:.25,attack:.001});setTimeout(()=>this.peep(),220)}jarBreak(){if(!this.ready)return;let e=this.ctx.currentTime;this._noise({t0:e,dur:.05,type:"highpass",freq:3e3,gain:.6,attack:.001});for(let t=0;t<7;t++)this._tone({t0:e+Gt(.01,.25),freq:Gt(2800,6500),dur:Gt(.05,.16),gain:Gt(.04,.09),type:"triangle",attack:.002});this._noise({t0:e+.02,dur:.3,type:"lowpass",freq:500,freqEnd:150,gain:.3,attack:.01})}clop(e){if(!this.ready)return;let t=this.ctx.currentTime,n=e?900:760;this._tone({t0:t,freq:n,freqEnd:n*.6,dur:.07,gain:.12,type:"triangle",attack:.001}),this._noise({t0:t,dur:.04,freq:1800,Q:2,gain:.08,attack:.001})}mower(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime;if(e&&!this.mowerNodes){let s=t.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.09,n+.8);let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=700,s.connect(this.master),r.connect(s);let o=t.createOscillator();o.type="sawtooth",o.frequency.value=38;let l=t.createOscillator();l.type="square",l.frequency.value=76.5;let a=t.createGain();a.gain.value=.35;let c=t.createOscillator();c.frequency.value=9;let h=t.createGain();h.gain.value=.5;let f=t.createGain();f.gain.value=.6,c.connect(h).connect(f.gain),o.connect(f),l.connect(a).connect(f),f.connect(r),[o,l,c].forEach(u=>u.start(n)),this.mowerNodes={g:s,nodes:[o,l,c]}}else if(!e&&this.mowerNodes){let s=this.mowerNodes;this.mowerNodes=null,s.g.gain.cancelScheduledValues(n),s.g.gain.setTargetAtTime(1e-4,n,.3),setTimeout(()=>{s.nodes.forEach(r=>r.stop()),s.g.disconnect()},1500)}}chitter(){if(!this.ready)return;let e=this.ctx.currentTime;for(let t=0;t<6;t++)this._tone({t0:e+t*.055,freq:Gt(1500,2300),freqEnd:Gt(900,1300),dur:.045,gain:.07,type:"square",attack:.003})}rain(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime;if(e&&!this.rainNodes){let s=t.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.32,n+2.5),s.connect(this.master);let r=t.createBufferSource();r.buffer=this.pink,r.loop=!0;let o=t.createBiquadFilter();o.type="highpass",o.frequency.value=400;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=5200,r.connect(o).connect(l).connect(s),r.start(n),this.rainNodes={g:s,src:r}}else if(!e&&this.rainNodes){let s=this.rainNodes;this.rainNodes=null,s.g.gain.cancelScheduledValues(n),s.g.gain.setTargetAtTime(1e-4,n,.8),setTimeout(()=>{s.src.stop(),s.g.disconnect()},4e3)}}ooh(){if(!this.ready)return;let e=this.ctx.currentTime;for(let[t,n]of[[340,.4],[680,.18]])this._noise({t0:e,dur:2.2,freq:t,freqEnd:t*1.25,Q:4,gain:n,attack:.6,pink:!0,dest:this.crowdBus})}mwah(){if(!this.ready)return;let e=this.ctx.currentTime;this._noise({t0:e,dur:.06,type:"highpass",freq:2500,gain:.25,attack:.002}),this._tone({t0:e+.02,freq:420,freqEnd:300,dur:.22,gain:.12,type:"triangle",attack:.01})}organ(){if(!this.ready)return;let e=this.ctx,t=e.currentTime+.15,n=[[392,.13],[523.25,.13],[659.25,.13],[784,.26],[0,.05],[659.25,.13],[784,.65]],s=e.createGain();s.gain.value=.2;let r=e.createOscillator();r.frequency.value=6.5;let o=e.createGain();o.gain.value=.05,r.connect(o).connect(s.gain),s.connect(this.master),r.start(t);let l=t;for(let[a,c]of n)a&&[[1,.5],[2,.3],[3,.14],[4,.07]].forEach(([h,f])=>this._tone({t0:l,freq:a*h,dur:c+.05,gain:f,attack:.01,dest:s})),l+=c;r.stop(l+.2)}rebuild(){if(!this.ready)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(42,t),n.frequency.exponentialRampToValueAtTime(68,t+1.8);let s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(180,t),s.frequency.exponentialRampToValueAtTime(520,t+1.8);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.3,t+1.5),r.gain.exponentialRampToValueAtTime(1e-4,t+2.1),n.connect(s).connect(r).connect(this.master),n.start(t),n.stop(t+2.2),this._noise({t0:t,dur:1.9,freq:200,freqEnd:1600,Q:1,gain:.2,attack:1.6}),this._tone({t0:t+1.75,freq:90,freqEnd:40,dur:.5,gain:.7})}};var _o={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},QE=new ar(-1,1,1,-1,0,1),ud=class extends kt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},jE=new ud,Os=class{constructor(e){this._mesh=new ee(jE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mo=class extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gs.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Os(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ol=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zh=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mo(_o),this.copyPass.material.blending=us,this.timer=new za}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ol!==void 0&&(o instanceof ol?n=!0:o instanceof Zh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kh=class extends hi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Mm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Eo=class i extends hi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new hn(r,o,{type:jt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new hn(r,o,{type:jt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let l=Mm;this.highPassUniforms=gs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gs.clone(_o.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,premultipliedAlpha:!0,blending:zi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new bi,this._fsQuad=new Os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let l=t[o],a=o+1<e?t[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new dn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Eo.BlurDirectionX=new ue(1,0);Eo.BlurDirectionY=new ue(0,1);var al={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $h=class extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=gs.clone(al.uniforms),this.material=new oo({name:al.name,uniforms:this.uniforms,vertexShader:al.vertexShader,fragmentShader:al.fragmentShader}),this._fsQuad=new Os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Va?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xi=Uint8Array,So=Uint16Array,eS=Int32Array,Em=new xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sm=new xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tS=new xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tm=function(i,e){for(var t=new So(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new eS(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},wm=Tm(Em,2),bm=wm.b,nS=wm.r;bm[28]=258,nS[258]=28;var Am=Tm(Sm,0),iS=Am.b,WR=Am.r,pd=new So(32768);for(Yt=0;Yt<32768;++Yt)xs=(Yt&43690)>>1|(Yt&21845)<<1,xs=(xs&52428)>>2|(xs&13107)<<2,xs=(xs&61680)>>4|(xs&3855)<<4,pd[Yt]=((xs&65280)>>8|(xs&255)<<8)>>1;var xs,Yt,ll=(function(i,e,t){for(var n=i.length,s=0,r=new So(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new So(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var l;if(t){l=new So(1<<e);var a=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=o[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)l[pd[f]>>a]=c}else for(l=new So(n),s=0;s<n;++s)i[s]&&(l[s]=pd[o[i[s]-1]++]>>15-i[s]);return l}),cl=new xi(288);for(Yt=0;Yt<144;++Yt)cl[Yt]=8;var Yt;for(Yt=144;Yt<256;++Yt)cl[Yt]=9;var Yt;for(Yt=256;Yt<280;++Yt)cl[Yt]=7;var Yt;for(Yt=280;Yt<288;++Yt)cl[Yt]=8;var Yt,Rm=new xi(32);for(Yt=0;Yt<32;++Yt)Rm[Yt]=5;var Yt;var sS=ll(cl,9,1);var rS=ll(Rm,5,1),fd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ci=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},dd=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},oS=function(i){return(i+7)/8|0},aS=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new xi(i.subarray(e,t))};var lS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ii=function(i,e,t){var n=new Error(e||lS[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ii),!t)throw n;return n},cS=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new xi(0);var o=!t,l=o||e.i!=2,a=e.i;o&&(t=new xi(s*3));var c=function(Ee){var Qe=t.length;if(Ee>Qe){var Ve=new xi(Math.max(Qe*2,Ee));Ve.set(t),t=Ve}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,m=e.d,_=e.m,g=e.n,v=s*8;do{if(!d){h=Ci(i,f,1);var S=Ci(i,f+1,3);if(f+=3,S)if(S==1)d=sS,m=rS,_=9,g=5;else if(S==2){var P=Ci(i,f,31)+257,M=Ci(i,f+10,15)+4,A=P+Ci(i,f+5,31)+1;f+=14;for(var H=new xi(A),F=new xi(19),z=0;z<M;++z)F[tS[z]]=Ci(i,f+z*3,7);f+=M*3;for(var q=fd(F),J=(1<<q)-1,O=ll(F,q,1),z=0;z<A;){var $=O[Ci(i,f,J)];f+=$&15;var T=$>>4;if(T<16)H[z++]=T;else{var Q=0,K=0;for(T==16?(K=3+Ci(i,f,3),f+=2,Q=H[z-1]):T==17?(K=3+Ci(i,f,7),f+=3):T==18&&(K=11+Ci(i,f,127),f+=7);K--;)H[z++]=Q}}var ge=H.subarray(0,P),j=H.subarray(P);_=fd(ge),g=fd(j),d=ll(ge,_,1),m=ll(j,g,1)}else Ii(1);else{var T=oS(f)+4,E=i[T-4]|i[T-3]<<8,N=T+E;if(N>s){a&&Ii(0);break}l&&c(u+E),t.set(i.subarray(T,N),u),e.b=u+=E,e.p=f=N*8,e.f=h;continue}if(f>v){a&&Ii(0);break}}l&&c(u+131072);for(var fe=(1<<_)-1,pe=(1<<g)-1,Be=f;;Be=f){var Q=d[dd(i,f)&fe],et=Q>>4;if(f+=Q&15,f>v){a&&Ii(0);break}if(Q||Ii(2),et<256)t[u++]=et;else if(et==256){Be=f,d=null;break}else{var re=et-254;if(et>264){var z=et-257,Ie=Em[z];re=Ci(i,f,(1<<Ie)-1)+bm[z],f+=Ie}var qe=m[dd(i,f)&pe],it=qe>>4;qe||Ii(3),f+=qe&15;var j=iS[it];if(it>3){var Ie=Sm[it];j+=dd(i,f)&(1<<Ie)-1,f+=Ie}if(f>v){a&&Ii(0);break}l&&c(u+131072);var ve=u+re;if(u<j){var te=r-j,Le=Math.min(j,ve);for(te+u<0&&Ii(3);u<Le;++u)t[u]=n[te+u]}for(;u<ve;++u)t[u]=t[u-j]}}e.l=d,e.p=Be,e.b=u,e.f=h,d&&(h=1,e.m=_,e.d=m,e.n=g)}while(!h);return u!=t.length&&o?aS(t,0,u):t.subarray(0,u)};var hS=new xi(0);var uS=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Ii(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Ii(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function To(i,e){return cS(i.subarray(uS(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var fS=typeof TextDecoder<"u"&&new TextDecoder,dS=0;try{fS.decode(hS,{stream:!0}),dS=1}catch{}var Qh=class extends La{constructor(e){super(e),this.type=jt,this.outputFormat=Tn,this.part=0}parse(e){let H=Math.pow(2.7182818,2.2),F=null,z=null;function q(x,p){let y=0;for(let C=0;C<65536;++C)(C==0||x[C>>3]&1<<(C&7))&&(p[y++]=C);let b=y-1;for(;y<65536;)p[y++]=0;return b}function J(x){for(let p=0;p<16384;p++)x[p]={},x[p].len=0,x[p].lit=0,x[p].p=null}let O={l:0,c:0,lc:0};function $(x,p,y,b,C){for(;y<x;)p=p<<8|Fe(b,C),y+=8;y-=x,O.l=p>>y&(1<<x)-1,O.c=p,O.lc=y}let Q=new Array(59);function K(x){for(let y=0;y<=58;++y)Q[y]=0;for(let y=0;y<65537;++y)Q[x[y]]+=1;let p=0;for(let y=58;y>0;--y){let b=p+Q[y]>>1;Q[y]=p,p=b}for(let y=0;y<65537;++y){let b=x[y];b>0&&(x[y]=b|Q[b]++<<6)}}function ge(x,p,y,b,C,U){let D=p,X=0,G=0;for(;b<=C;b++){if(D.value-p.value>y)return!1;$(6,X,G,x,D);let W=O.l;if(X=O.c,G=O.lc,U[b]=W,W==63){if(D.value-p.value>y)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");$(8,X,G,x,D);let Y=O.l+6;if(X=O.c,G=O.lc,b+Y>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Y--;)U[b++]=0;b--}else if(W>=59){let Y=W-59+2;if(b+Y>C+1)throw new Error("THREE.EXRLoader: Something wrong with hufUnpackEncTable");for(;Y--;)U[b++]=0;b--}}K(U)}function j(x){return x&63}function fe(x){return x>>6}function pe(x,p,y,b){for(;p<=y;p++){let C=fe(x[p]),U=j(x[p]);if(C>>U)throw new Error("THREE.EXRLoader: Invalid table entry");if(U>14){let D=b[C>>U-14];if(D.len)throw new Error("THREE.EXRLoader: Invalid table entry");if(D.lit++,D.p){let X=D.p;D.p=new Array(D.lit);for(let G=0;G<D.lit-1;++G)D.p[G]=X[G]}else D.p=new Array(1);D.p[D.lit-1]=p}else if(U){let D=0;for(let X=1<<14-U;X>0;X--){let G=b[(C<<14-U)+D];if(G.len||G.p)throw new Error("THREE.EXRLoader: Invalid table entry");G.len=U,G.lit=p,D++}}}return!0}let Be={c:0,lc:0};function et(x,p,y,b){x=x<<8|Fe(y,b),p+=8,Be.c=x,Be.lc=p}let re={c:0,lc:0};function Ie(x,p,y,b,C,U,D,X,G){if(x==p){b<8&&(et(y,b,C,U),y=Be.c,b=Be.lc),b-=8;let W=y>>b;if(W=new Uint8Array([W])[0],X.value+W>G)return!1;let Y=D[X.value-1];for(;W-- >0;)D[X.value++]=Y}else if(X.value<G)D[X.value++]=x;else return!1;re.c=y,re.lc=b}function qe(x){return x&65535}function it(x){let p=qe(x);return p>32767?p-65536:p}let ve={a:0,b:0};function te(x,p){let y=it(x),C=it(p),U=y+(C&1)+(C>>1),D=U,X=U-C;ve.a=D,ve.b=X}function Le(x,p){let y=qe(x),b=qe(p),C=y-(b>>1)&65535,U=b+C-32768&65535;ve.a=U,ve.b=C}function Ee(x,p,y,b,C,U,D){let X=D<16384,G=y>C?C:y,W=1,Y,he;for(;W<=G;)W<<=1;for(W>>=1,Y=W,W>>=1;W>=1;){he=0;let ie=he+U*(C-Y),se=U*W,_e=U*Y,Se=b*W,Te=b*Y,ze,dt,ye,_t;for(;he<=ie;he+=_e){let Pe=he,We=he+b*(y-Y);for(;Pe<=We;Pe+=Te){let Ye=Pe+Se,Wt=Pe+se,It=Wt+Se;X?(te(x[Pe+p],x[Wt+p]),ze=ve.a,ye=ve.b,te(x[Ye+p],x[It+p]),dt=ve.a,_t=ve.b,te(ze,dt),x[Pe+p]=ve.a,x[Ye+p]=ve.b,te(ye,_t),x[Wt+p]=ve.a,x[It+p]=ve.b):(Le(x[Pe+p],x[Wt+p]),ze=ve.a,ye=ve.b,Le(x[Ye+p],x[It+p]),dt=ve.a,_t=ve.b,Le(ze,dt),x[Pe+p]=ve.a,x[Ye+p]=ve.b,Le(ye,_t),x[Wt+p]=ve.a,x[It+p]=ve.b)}if(y&W){let Ye=Pe+se;X?te(x[Pe+p],x[Ye+p]):Le(x[Pe+p],x[Ye+p]),ze=ve.a,x[Ye+p]=ve.b,x[Pe+p]=ze}}if(C&W){let Pe=he,We=he+b*(y-Y);for(;Pe<=We;Pe+=Te){let Ye=Pe+Se;X?te(x[Pe+p],x[Ye+p]):Le(x[Pe+p],x[Ye+p]),ze=ve.a,x[Ye+p]=ve.b,x[Pe+p]=ze}}Y=W,W>>=1}return he}function Qe(x,p,y,b,C,U,D,X,G){let W=0,Y=0,he=D,ie=Math.trunc(b.value+(C+7)/8);for(;b.value<ie;)for(et(W,Y,y,b),W=Be.c,Y=Be.lc;Y>=14;){let _e=W>>Y-14&16383,Se=p[_e];if(Se.len)Y-=Se.len,Ie(Se.lit,U,W,Y,y,b,X,G,he),W=re.c,Y=re.lc;else{if(!Se.p)throw new Error("THREE.EXRLoader: hufDecode issues");let Te;for(Te=0;Te<Se.lit;Te++){let ze=j(x[Se.p[Te]]);for(;Y<ze&&b.value<ie;)et(W,Y,y,b),W=Be.c,Y=Be.lc;if(Y>=ze&&fe(x[Se.p[Te]])==(W>>Y-ze&(1<<ze)-1)){Y-=ze,Ie(Se.p[Te],U,W,Y,y,b,X,G,he),W=re.c,Y=re.lc;break}}if(Te==Se.lit)throw new Error("THREE.EXRLoader: hufDecode issues")}}let se=8-C&7;for(W>>=se,Y-=se;Y>0;){let _e=p[W<<14-Y&16383];if(_e.len)Y-=_e.len,Ie(_e.lit,U,W,Y,y,b,X,G,he),W=re.c,Y=re.lc;else throw new Error("THREE.EXRLoader: hufDecode issues")}return!0}function Ve(x,p,y,b,C,U){let D={value:0},X=y.value,G=ce(p,y),W=ce(p,y);y.value+=4;let Y=ce(p,y);if(y.value+=4,G<0||G>=65537||W<0||W>=65537)throw new Error("THREE.EXRLoader: Something wrong with HUF_ENCSIZE");let he=new Array(65537),ie=new Array(16384);J(ie);let se=b-(y.value-X);if(ge(x,y,se,G,W,he),Y>8*(b-(y.value-X)))throw new Error("THREE.EXRLoader: Something wrong with hufUncompress");pe(he,G,W,ie),Qe(he,ie,x,y,Y,W,U,C,D)}function ae(x,p,y){for(let b=0;b<y;++b)p[b]=x[p[b]]}function de(x){for(let p=1;p<x.length;p++){let y=x[p-1]+x[p]-128;x[p]=y}}function xe(x,p){let y=0,b=Math.floor((x.length+1)/2),C=0,U=x.length-1;for(;!(C>U||(p[C++]=x[y++],C>U));)p[C++]=x[b++]}function De(x){let p=x.byteLength,y=new Array,b=0,C=new DataView(x);for(;p>0;){let U=C.getInt8(b++);if(U<0){let D=-U;p-=D+1;for(let X=0;X<D;X++)y.push(C.getUint8(b++))}else{let D=U;p-=2;let X=C.getUint8(b++);for(let G=0;G<D+1;G++)y.push(X)}}return y}function be(x,p,y,b,C,U){let D=new DataView(U.buffer),X=y[x.idx[0]].width,G=y[x.idx[0]].height,W=3,Y=Math.floor(X/8),he=Math.ceil(X/8),ie=Math.ceil(G/8),se=X-(he-1)*8,_e=G-(ie-1)*8,Se={value:0},Te=new Array(W),ze=new Array(W),dt=new Array(W),ye=new Array(W),_t=new Array(W);for(let We=0;We<W;++We)_t[We]=p[x.idx[We]],Te[We]=We<1?0:Te[We-1]+he*ie,ze[We]=new Float32Array(64),dt[We]=new Uint16Array(64),ye[We]=new Uint16Array(he*64);for(let We=0;We<ie;++We){let Ye=8;We==ie-1&&(Ye=_e);let Wt=8;for(let gt=0;gt<he;++gt){gt==he-1&&(Wt=se);for(let je=0;je<W;++je)dt[je].fill(0),dt[je][0]=C[Te[je]++],tt(Se,b,dt[je]),vt(dt[je],ze[je]),Tt(ze[je]);W==3&&St(ze);for(let je=0;je<W;++je)wt(ze[je],ye[je],gt*64)}let It=0;for(let gt=0;gt<W;++gt){let je=y[x.idx[gt]].type;for(let Ft=8*We;Ft<8*We+Ye;++Ft){It=_t[gt][Ft];for(let en=0;en<Y;++en){let Et=en*64+(Ft&7)*8;D.setUint16(It+0*je,ye[gt][Et+0],!0),D.setUint16(It+2*je,ye[gt][Et+1],!0),D.setUint16(It+4*je,ye[gt][Et+2],!0),D.setUint16(It+6*je,ye[gt][Et+3],!0),D.setUint16(It+8*je,ye[gt][Et+4],!0),D.setUint16(It+10*je,ye[gt][Et+5],!0),D.setUint16(It+12*je,ye[gt][Et+6],!0),D.setUint16(It+14*je,ye[gt][Et+7],!0),It+=16*je}}if(Y!=he)for(let Ft=8*We;Ft<8*We+Ye;++Ft){let en=_t[gt][Ft]+8*Y*2*je,Et=Y*64+(Ft&7)*8;for(let Jt=0;Jt<Wt;++Jt)D.setUint16(en+Jt*2*je,ye[gt][Et+Jt],!0)}}}let Pe=new Uint16Array(X);D=new DataView(U.buffer);for(let We=0;We<W;++We){y[x.idx[We]].decoded=!0;let Ye=y[x.idx[We]].type;if(y[We].type==2)for(let Wt=0;Wt<G;++Wt){let It=_t[We][Wt];for(let gt=0;gt<X;++gt)Pe[gt]=D.getUint16(It+gt*2*Ye,!0);for(let gt=0;gt<X;++gt)D.setFloat32(It+gt*2*Ye,Ge.fromHalfFloat(Pe[gt]),!0)}}}function st(x,p,y,b,C,U){let D=new DataView(U.buffer),X=y[x],G=X.width,W=X.height,Y=Math.ceil(G/8),he=Math.ceil(W/8),ie=Math.floor(G/8),se=G-(Y-1)*8,_e=W-(he-1)*8,Se={value:0},Te=0,ze=new Float32Array(64),dt=new Uint16Array(64),ye=new Uint16Array(Y*64);for(let _t=0;_t<he;++_t){let Pe=8;_t==he-1&&(Pe=_e);for(let We=0;We<Y;++We)dt.fill(0),dt[0]=C[Te++],tt(Se,b,dt),vt(dt,ze),Tt(ze),wt(ze,ye,We*64);for(let We=8*_t;We<8*_t+Pe;++We){let Ye=p[x][We];for(let Wt=0;Wt<ie;++Wt){let It=Wt*64+(We&7)*8;for(let gt=0;gt<8;++gt)D.setUint16(Ye+gt*2*X.type,ye[It+gt],!0);Ye+=16*X.type}if(Y!=ie){let Wt=ie*64+(We&7)*8;for(let It=0;It<se;++It)D.setUint16(Ye+It*2*X.type,ye[Wt+It],!0)}}}X.decoded=!0}function tt(x,p,y){let b,C=1;for(;C<64;)b=p[x.value],b==65280?C=64:b>>8==255?C+=b&255:(y[C]=b,C++),x.value++}function vt(x,p){p[0]=Ge.fromHalfFloat(x[0]),p[1]=Ge.fromHalfFloat(x[1]),p[2]=Ge.fromHalfFloat(x[5]),p[3]=Ge.fromHalfFloat(x[6]),p[4]=Ge.fromHalfFloat(x[14]),p[5]=Ge.fromHalfFloat(x[15]),p[6]=Ge.fromHalfFloat(x[27]),p[7]=Ge.fromHalfFloat(x[28]),p[8]=Ge.fromHalfFloat(x[2]),p[9]=Ge.fromHalfFloat(x[4]),p[10]=Ge.fromHalfFloat(x[7]),p[11]=Ge.fromHalfFloat(x[13]),p[12]=Ge.fromHalfFloat(x[16]),p[13]=Ge.fromHalfFloat(x[26]),p[14]=Ge.fromHalfFloat(x[29]),p[15]=Ge.fromHalfFloat(x[42]),p[16]=Ge.fromHalfFloat(x[3]),p[17]=Ge.fromHalfFloat(x[8]),p[18]=Ge.fromHalfFloat(x[12]),p[19]=Ge.fromHalfFloat(x[17]),p[20]=Ge.fromHalfFloat(x[25]),p[21]=Ge.fromHalfFloat(x[30]),p[22]=Ge.fromHalfFloat(x[41]),p[23]=Ge.fromHalfFloat(x[43]),p[24]=Ge.fromHalfFloat(x[9]),p[25]=Ge.fromHalfFloat(x[11]),p[26]=Ge.fromHalfFloat(x[18]),p[27]=Ge.fromHalfFloat(x[24]),p[28]=Ge.fromHalfFloat(x[31]),p[29]=Ge.fromHalfFloat(x[40]),p[30]=Ge.fromHalfFloat(x[44]),p[31]=Ge.fromHalfFloat(x[53]),p[32]=Ge.fromHalfFloat(x[10]),p[33]=Ge.fromHalfFloat(x[19]),p[34]=Ge.fromHalfFloat(x[23]),p[35]=Ge.fromHalfFloat(x[32]),p[36]=Ge.fromHalfFloat(x[39]),p[37]=Ge.fromHalfFloat(x[45]),p[38]=Ge.fromHalfFloat(x[52]),p[39]=Ge.fromHalfFloat(x[54]),p[40]=Ge.fromHalfFloat(x[20]),p[41]=Ge.fromHalfFloat(x[22]),p[42]=Ge.fromHalfFloat(x[33]),p[43]=Ge.fromHalfFloat(x[38]),p[44]=Ge.fromHalfFloat(x[46]),p[45]=Ge.fromHalfFloat(x[51]),p[46]=Ge.fromHalfFloat(x[55]),p[47]=Ge.fromHalfFloat(x[60]),p[48]=Ge.fromHalfFloat(x[21]),p[49]=Ge.fromHalfFloat(x[34]),p[50]=Ge.fromHalfFloat(x[37]),p[51]=Ge.fromHalfFloat(x[47]),p[52]=Ge.fromHalfFloat(x[50]),p[53]=Ge.fromHalfFloat(x[56]),p[54]=Ge.fromHalfFloat(x[59]),p[55]=Ge.fromHalfFloat(x[61]),p[56]=Ge.fromHalfFloat(x[35]),p[57]=Ge.fromHalfFloat(x[36]),p[58]=Ge.fromHalfFloat(x[48]),p[59]=Ge.fromHalfFloat(x[49]),p[60]=Ge.fromHalfFloat(x[57]),p[61]=Ge.fromHalfFloat(x[58]),p[62]=Ge.fromHalfFloat(x[62]),p[63]=Ge.fromHalfFloat(x[63])}function Tt(x){let p=.5*Math.cos(.7853975),y=.5*Math.cos(3.14159/16),b=.5*Math.cos(3.14159/8),C=.5*Math.cos(3*3.14159/16),U=.5*Math.cos(5*3.14159/16),D=.5*Math.cos(3*3.14159/8),X=.5*Math.cos(7*3.14159/16),G=new Array(4),W=new Array(4),Y=new Array(4),he=new Array(4);for(let ie=0;ie<8;++ie){let se=ie*8;G[0]=b*x[se+2],G[1]=D*x[se+2],G[2]=b*x[se+6],G[3]=D*x[se+6],W[0]=y*x[se+1]+C*x[se+3]+U*x[se+5]+X*x[se+7],W[1]=C*x[se+1]-X*x[se+3]-y*x[se+5]-U*x[se+7],W[2]=U*x[se+1]-y*x[se+3]+X*x[se+5]+C*x[se+7],W[3]=X*x[se+1]-U*x[se+3]+C*x[se+5]-y*x[se+7],Y[0]=p*(x[se+0]+x[se+4]),Y[3]=p*(x[se+0]-x[se+4]),Y[1]=G[0]+G[3],Y[2]=G[1]-G[2],he[0]=Y[0]+Y[1],he[1]=Y[3]+Y[2],he[2]=Y[3]-Y[2],he[3]=Y[0]-Y[1],x[se+0]=he[0]+W[0],x[se+1]=he[1]+W[1],x[se+2]=he[2]+W[2],x[se+3]=he[3]+W[3],x[se+4]=he[3]-W[3],x[se+5]=he[2]-W[2],x[se+6]=he[1]-W[1],x[se+7]=he[0]-W[0]}for(let ie=0;ie<8;++ie)G[0]=b*x[16+ie],G[1]=D*x[16+ie],G[2]=b*x[48+ie],G[3]=D*x[48+ie],W[0]=y*x[8+ie]+C*x[24+ie]+U*x[40+ie]+X*x[56+ie],W[1]=C*x[8+ie]-X*x[24+ie]-y*x[40+ie]-U*x[56+ie],W[2]=U*x[8+ie]-y*x[24+ie]+X*x[40+ie]+C*x[56+ie],W[3]=X*x[8+ie]-U*x[24+ie]+C*x[40+ie]-y*x[56+ie],Y[0]=p*(x[ie]+x[32+ie]),Y[3]=p*(x[ie]-x[32+ie]),Y[1]=G[0]+G[3],Y[2]=G[1]-G[2],he[0]=Y[0]+Y[1],he[1]=Y[3]+Y[2],he[2]=Y[3]-Y[2],he[3]=Y[0]-Y[1],x[0+ie]=he[0]+W[0],x[8+ie]=he[1]+W[1],x[16+ie]=he[2]+W[2],x[24+ie]=he[3]+W[3],x[32+ie]=he[3]-W[3],x[40+ie]=he[2]-W[2],x[48+ie]=he[1]-W[1],x[56+ie]=he[0]-W[0]}function St(x){for(let p=0;p<64;++p){let y=x[0][p],b=x[1][p],C=x[2][p];x[0][p]=y+1.5747*C,x[1][p]=y-.1873*b-.4682*C,x[2][p]=y+1.8556*b}}let k=new Float32Array(1),Ut=new Uint32Array(k.buffer);function ot(x){k[0]=x;let p=Ut[0],y=p>>>16&32768,b=p&2147483647;if(b>=1199570944)return y|(b>2139095040?32256:31744);if(b<947912704)return k[0]=Math.abs(x)+.5,y|Ut[0]-1056964608;let C=b+4095+(b>>>13&1);return y|C-939524096>>>13}function wt(x,p,y){if(z===null){z=new Uint16Array(65536);for(let b=1;b<65536;++b){if((b&31744)===31744)continue;let C=Ge.fromHalfFloat(b),U=Math.abs(C),D=U<=1?Math.pow(U,2.2):Math.pow(H,U-1);z[b]=ot(C<0?-D:D)}}for(let b=0;b<64;++b)p[y+b]=z[ot(x[b])]}function Me(x){return new DataView(x.array.buffer,x.offset.value,x.size)}function yt(x){let p=x.viewer.buffer.slice(x.offset.value,x.offset.value+x.size),y=new Uint8Array(De(p)),b=new Uint8Array(y.length);return de(y),xe(y,b),new DataView(b.buffer)}function $e(x){let p=x.array.slice(x.offset.value,x.offset.value+x.size),y=To(p),b=new Uint8Array(y.length);return de(y),xe(y,b),new DataView(b.buffer)}function pt(x){let p=x.viewer,y={value:x.offset.value},b=new Uint16Array(x.columns*x.lines*(x.inputChannels.length*x.type)),C=new Uint8Array(8192),U=0,D=new Array(x.inputChannels.length);for(let _e=0,Se=x.inputChannels.length;_e<Se;_e++)D[_e]={},D[_e].start=U,D[_e].end=D[_e].start,D[_e].nx=x.columns,D[_e].ny=x.lines,D[_e].size=x.type,U+=D[_e].nx*D[_e].ny*D[_e].size;let X=Ae(p,y),G=Ae(p,y);if(G>=8192)throw new Error("THREE.EXRLoader: Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(X<=G)for(let _e=0;_e<G-X+1;_e++)C[_e+X]=B(p,y);let W=new Uint16Array(65536),Y=q(C,W),he=ce(p,y);Ve(x.array,p,y,he,b,U);for(let _e=0;_e<x.inputChannels.length;++_e){let Se=D[_e];for(let Te=0;Te<D[_e].size;++Te)Ee(b,Se.start+Te,Se.nx,Se.size,Se.ny,Se.nx*Se.size,Y)}ae(W,b,U);let ie=0,se=new Uint8Array(b.buffer.byteLength);for(let _e=0;_e<x.lines;_e++)for(let Se=0;Se<x.inputChannels.length;Se++){let Te=D[Se],ze=Te.nx*Te.size,dt=new Uint8Array(b.buffer,Te.end*2,ze*2);se.set(dt,ie),ie+=ze*2,Te.end+=ze}return new DataView(se.buffer)}function L(x){let p=x.array.slice(x.offset.value,x.offset.value+x.size),y=To(p),b=x.inputChannels.length*x.lines*x.columns*x.totalBytes,C=new ArrayBuffer(b),U=new DataView(C),D=0,X=0,G=new Array(4);for(let W=0;W<x.lines;W++)for(let Y=0;Y<x.inputChannels.length;Y++){let he=0;switch(x.inputChannels[Y].pixelType){case 1:G[0]=D,G[1]=G[0]+x.columns,D=G[1]+x.columns;for(let se=0;se<x.columns;++se){let _e=y[G[0]++]<<8|y[G[1]++];he+=_e,U.setUint16(X,he,!0),X+=2}break;case 2:G[0]=D,G[1]=G[0]+x.columns,G[2]=G[1]+x.columns,D=G[2]+x.columns;for(let se=0;se<x.columns;++se){let _e=y[G[0]++]<<24|y[G[1]++]<<16|y[G[2]++]<<8;he+=_e,U.setUint32(X,he,!0),X+=4}break}}return U}function w(x){let p=x.array,y=x.offset.value,b=x.columns,C=x.lines,U=x.inputChannels,D=x.totalBytes,X=Rn.compression==="B44A_COMPRESSION",G=new Uint8Array(C*b*D),W=new Uint16Array(16),Y=0;for(let he=0;he<U.length;he++){let ie=U[he],se=ie.pixelType*2,_e=Math.ceil(b/ie.xSampling),Se=Math.ceil(C/ie.ySampling),Te=ie.xSampling===1&&ie.ySampling===1;if(ie.pixelType!==1){for(let ye=0;ye<Se;ye++)if(Te){let _t=ye*b*D+Y*b;for(let Pe=0;Pe<_e*se;Pe++)G[_t+Pe]=p[y++]}else y+=_e*se;Y+=se;continue}let ze=Math.ceil(_e/4),dt=Math.ceil(Se/4);for(let ye=0;ye<dt;ye++)for(let _t=0;_t<ze;_t++){if(X&&p[y+2]>=52){let Pe=p[y]<<8|p[y+1],We=Pe&32768?Pe&32767:~Pe&65535;W.fill(We),y+=3}else{let Pe=p[y]<<8|p[y+1],We=p[y+2]>>2,Ye=32<<We,Wt=Pe+((p[y+2]<<4|p[y+3]>>4)&63)*(1<<We)-Ye&65535,It=Wt+((p[y+3]<<2|p[y+4]>>6)&63)*(1<<We)-Ye&65535,gt=It+(p[y+4]&63)*(1<<We)-Ye&65535,je=Pe+(p[y+5]>>2&63)*(1<<We)-Ye&65535,Ft=Wt+((p[y+5]<<4|p[y+6]>>4)&63)*(1<<We)-Ye&65535,en=It+((p[y+6]<<2|p[y+7]>>6)&63)*(1<<We)-Ye&65535,Et=gt+(p[y+7]&63)*(1<<We)-Ye&65535,Jt=je+(p[y+8]>>2&63)*(1<<We)-Ye&65535,Dn=Ft+((p[y+8]<<4|p[y+9]>>4)&63)*(1<<We)-Ye&65535,Es=en+((p[y+9]<<2|p[y+10]>>6)&63)*(1<<We)-Ye&65535,Ui=Et+(p[y+10]&63)*(1<<We)-Ye&65535,Js=Jt+(p[y+11]>>2&63)*(1<<We)-Ye&65535,Bl=Dn+((p[y+11]<<4|p[y+12]>>4)&63)*(1<<We)-Ye&65535,Hl=Es+((p[y+12]<<2|p[y+13]>>6)&63)*(1<<We)-Ye&65535,zl=Ui+(p[y+13]&63)*(1<<We)-Ye&65535,Wo=[Pe,je,Jt,Js,Wt,Ft,Dn,Bl,It,en,Es,Hl,gt,Et,Ui,zl];for(let Ar=0;Ar<16;Ar++)W[Ar]=Wo[Ar]&32768?Wo[Ar]&32767:~Wo[Ar]&65535;y+=14}if(ie.pLinear){if(F===null){F=new Uint16Array(65536);for(let Pe=0;Pe<65536;Pe++)if((Pe&31744)===31744||Pe>32768)F[Pe]=0;else{let We=Ge.fromHalfFloat(Pe);F[Pe]=We<=0?0:Ge.toHalfFloat(8*Math.log(We))}}for(let Pe=0;Pe<16;Pe++)W[Pe]=F[W[Pe]]}for(let Pe=0;Pe<4;Pe++){let We=ye*4+Pe;if(!(We>=Se))for(let Ye=0;Ye<4;Ye++){let Wt=_t*4+Ye;if(Wt>=_e)continue;let It=W[Pe*4+Ye];for(let gt=0;gt<ie.ySampling;gt++){let je=We*ie.ySampling+gt;if(!(je>=C))for(let Ft=0;Ft<ie.xSampling;Ft++){let en=Wt*ie.xSampling+Ft;if(en>=b)continue;let Et=je*b*D+Y*b+en*2;G[Et]=It&255,G[Et+1]=It>>8&255}}}}}Y+=2}return new DataView(G.buffer)}function Z(x){let p=x.viewer,y={value:x.offset.value},b=new Uint8Array(x.columns*x.lines*(x.inputChannels.length*x.type*2)),C={version:le(p,y),unknownUncompressedSize:le(p,y),unknownCompressedSize:le(p,y),acCompressedSize:le(p,y),dcCompressedSize:le(p,y),rleCompressedSize:le(p,y),rleUncompressedSize:le(p,y),rleRawSize:le(p,y),totalAcUncompressedCount:le(p,y),totalDcUncompressedCount:le(p,y),acCompression:le(p,y)};if(C.version<2)throw new Error("THREE.EXRLoader: "+Rn.compression+" version "+C.version+" is unsupported");let U=new Array,D=Ae(p,y)-2;for(;D>0;){let Se=we(p.buffer,y),Te=B(p,y),ze=Te>>2&3,dt=(Te>>4)-1,ye=new Int8Array([dt])[0],_t=B(p,y);U.push({name:Se,index:ye,type:_t,compression:ze}),D-=Se.length+3}let X=Rn.channels,G=new Array(x.inputChannels.length);for(let Se=0;Se<x.inputChannels.length;++Se){let Te=G[Se]={},ze=X[Se];Te.name=ze.name,Te.compression=0,Te.decoded=!1,Te.type=ze.pixelType,Te.pLinear=ze.pLinear,Te.width=x.columns,Te.height=x.lines}let W={idx:new Array(3)};for(let Se=0;Se<x.inputChannels.length;++Se){let Te=G[Se],ze=Te.name.lastIndexOf("."),dt=ze>=0?Te.name.substring(ze+1):Te.name;for(let ye=0;ye<U.length;++ye){let _t=U[ye];dt===_t.name&&Te.type===_t.type&&(Te.compression=_t.compression,_t.index>=0&&(W.idx[_t.index]=Se),Te.offset=Se)}}let Y,he,ie;if(C.acCompressedSize>0)switch(C.acCompression){case 0:Y=new Uint16Array(C.totalAcUncompressedCount),Ve(x.array,p,y,C.acCompressedSize,Y,C.totalAcUncompressedCount);break;case 1:let Se=x.array.slice(y.value,y.value+C.totalAcUncompressedCount),Te=To(Se);Y=new Uint16Array(Te.buffer),y.value+=C.totalAcUncompressedCount;break}if(C.dcCompressedSize>0){let Se={array:x.array,offset:y,size:C.dcCompressedSize};he=new Uint16Array($e(Se).buffer),y.value+=C.dcCompressedSize}if(C.rleRawSize>0){let Se=x.array.slice(y.value,y.value+C.rleCompressedSize),Te=To(Se);ie=De(Te.buffer),y.value+=C.rleCompressedSize}let se=0,_e=new Array(G.length);for(let Se=0;Se<_e.length;++Se)_e[Se]=new Array;for(let Se=0;Se<x.lines;++Se)for(let Te=0;Te<G.length;++Te)_e[Te].push(se),se+=G[Te].width*x.type*2;W.idx[0]!==void 0&&G[W.idx[0]]&&be(W,_e,G,Y,he,b);for(let Se=0;Se<G.length;++Se){let Te=G[Se];if(!Te.decoded)switch(Te.compression){case 2:let ze=0,dt=0;for(let ye=0;ye<x.lines;++ye){let _t=_e[Se][ze];for(let Pe=0;Pe<Te.width;++Pe){for(let We=0;We<2*Te.type;++We)b[_t++]=ie[dt+We*Te.width*Te.height];dt++}ze++}break;case 1:st(Se,_e,G,Y,he,b);break;default:throw new Error("THREE.EXRLoader: unsupported channel compression")}}return new DataView(b.buffer)}function we(x,p){let y=new Uint8Array(x),b=0;for(;y[p.value+b]!=0;)b+=1;let C=new TextDecoder().decode(y.slice(p.value,p.value+b));return p.value=p.value+b+1,C}function me(x,p,y){let b=new TextDecoder().decode(new Uint8Array(x).slice(p.value,p.value+y));return p.value=p.value+y,b}function Ue(x,p){let y=oe(x,p),b=ce(x,p);return[y,b]}function ke(x,p){let y=ce(x,p),b=ce(x,p);return[y,b]}function oe(x,p){let y=x.getInt32(p.value,!0);return p.value=p.value+4,y}function ce(x,p){let y=x.getUint32(p.value,!0);return p.value=p.value+4,y}function Fe(x,p){let y=x[p.value];return p.value=p.value+1,y}function B(x,p){let y=x.getUint8(p.value);return p.value=p.value+1,y}let le=function(x,p){let y=Number(x.getBigInt64(p.value,!0));return p.value+=8,y};function ne(x,p){let y=x.getFloat32(p.value,!0);return p.value+=4,y}function He(x,p){return Ge.toHalfFloat(ne(x,p))}function Ae(x,p){let y=x.getUint16(p.value,!0);return p.value+=2,y}function Oe(x,p){return Ge.fromHalfFloat(Ae(x,p))}function at(x,p,y,b){let C=y.value,U=[];for(;y.value<C+b-1;){let D=we(p,y),X=oe(x,y),G=B(x,y);y.value+=3;let W=oe(x,y),Y=oe(x,y);U.push({name:D,pixelType:X,pLinear:G,xSampling:W,ySampling:Y})}return y.value+=1,U}function Ct(x,p){let y=ne(x,p),b=ne(x,p),C=ne(x,p),U=ne(x,p),D=ne(x,p),X=ne(x,p),G=ne(x,p),W=ne(x,p);return{redX:y,redY:b,greenX:C,greenY:U,blueX:D,blueY:X,whiteX:G,whiteY:W}}function Re(x,p){let y=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],b=B(x,p);return y[b]}function ct(x,p){let y=oe(x,p),b=oe(x,p),C=oe(x,p),U=oe(x,p);return{xMin:y,yMin:b,xMax:C,yMax:U}}function Rt(x,p){let y=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],b=B(x,p);return y[b]}function Xe(x,p){let y=["ENVMAP_LATLONG","ENVMAP_CUBE"],b=B(x,p);return y[b]}function Xt(x,p){let y=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],b=["ROUND_DOWN","ROUND_UP"],C=ce(x,p),U=ce(x,p),D=B(x,p);return{xSize:C,ySize:U,levelMode:y[D&15],roundingMode:b[D>>4]}}function vn(x,p){let y=ne(x,p),b=ne(x,p);return[y,b]}function Di(x,p){let y=ne(x,p),b=ne(x,p),C=ne(x,p);return[y,b,C]}function Pl(x,p,y,b,C){if(b==="string"||b==="stringvector"||b==="iccProfile")return me(p,y,C);if(b==="chlist")return at(x,p,y,C);if(b==="chromaticities")return Ct(x,y);if(b==="compression")return Re(x,y);if(b==="box2i")return ct(x,y);if(b==="envmap")return Xe(x,y);if(b==="tiledesc")return Xt(x,y);if(b==="lineOrder")return Rt(x,y);if(b==="float")return ne(x,y);if(b==="v2f")return vn(x,y);if(b==="v3f")return Di(x,y);if(b==="int")return oe(x,y);if(b==="rational")return Ue(x,y);if(b==="timecode")return ke(x,y);if(b==="preview"||b==="deepImageState"||b==="idmanifest")return y.value+=C,"skipped";y.value+=C}function zo(x,p){let y=Math.log2(x);return p=="ROUND_DOWN"?Math.floor(y):Math.ceil(y)}function Lu(x,p,y){let b=0;switch(x.levelMode){case"ONE_LEVEL":b=1;break;case"MIPMAP_LEVELS":b=zo(Math.max(p,y),x.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return b}function ko(x,p,y,b){let C=new Array(x);for(let U=0;U<x;U++){let D=1<<U,X=p/D|0;b=="ROUND_UP"&&X*D<p&&(X+=1);let G=Math.max(X,1);C[U]=(G+y-1)/y|0}return C}function Nl(){let x=this,p=x.offset,y={value:0};for(let b=0;b<x.tileCount;b++){let C=oe(x.viewer,p),U=oe(x.viewer,p);p.value+=8,x.size=ce(x.viewer,p);let D=C*x.blockWidth,X=U*x.blockHeight;x.columns=D+x.blockWidth>x.width?x.width-D:x.blockWidth,x.lines=X+x.blockHeight>x.height?x.height-X:x.blockHeight;let G=x.columns*x.totalBytes,Y=x.size<x.lines*G?x.uncompress(x):Me(x);p.value+=x.size;for(let he=0;he<x.lines;he++){let ie=he*x.columns*x.totalBytes;for(let se=0;se<x.inputChannels.length;se++){let _e=Rn.channels[se].name,Se=x.channelByteOffsets[_e]*x.columns,Te=x.decodeChannels[_e];if(Te===void 0)continue;y.value=ie+Se;let ze=(x.height-(1+X+he))*x.outLineWidth;for(let dt=0;dt<x.columns;dt++){let ye=ze+(dt+D)*x.outputChannels+Te;x.byteArray[ye]=x.getter(Y,y)}}}}}function Ji(){let x=this,p=x.offset,y={value:0};for(let b=0;b<x.height/x.blockHeight;b++){let C=oe(x.viewer,p)-Rn.dataWindow.yMin;x.size=ce(x.viewer,p),x.lines=C+x.blockHeight>x.height?x.height-C:x.blockHeight;let U=x.columns*x.totalBytes,X=x.size<x.lines*U?x.uncompress(x):Me(x);p.value+=x.size;for(let G=0;G<x.lines;G++){let W=C+G,Y=G*U,he=(x.height-1-W)*x.outLineWidth;for(let ie=0;ie<x.inputChannels.length;ie++){let se=Rn.channels[ie].name,_e=x.channelByteOffsets[se]*x.columns,Se=x.decodeChannels[se];if(Se!==void 0){y.value=Y+_e;for(let Te=0;Te<x.columns;Te++){let ze=he+Te*x.outputChannels+Se;x.byteArray[ze]=x.getter(X,y)}}}}}}function Go(){let x=this,p=x.chunkOffsets,y={value:0};for(let b=0;b<p.length;b++){let C={value:p[b]};C.value+=4;let U=oe(x.viewer,C)-Rn.dataWindow.yMin;x.size=ce(x.viewer,C),x.lines=U+x.blockHeight>x.height?x.height-U:x.blockHeight;let D=x.columns*x.totalBytes,X=x.size<x.lines*D,G=x.offset;x.offset=C;let W=X?x.uncompress(x):Me(x);x.offset=G;for(let Y=0;Y<x.lines;Y++){let he=U+Y,ie=Y*D,se=(x.height-1-he)*x.outLineWidth;for(let _e=0;_e<x.inputChannels.length;_e++){let Se=Rn.channels[_e].name,Te=x.channelByteOffsets[Se]*x.columns,ze=x.decodeChannels[Se];if(ze!==void 0){y.value=ie+Te;for(let dt=0;dt<x.columns;dt++){let ye=se+dt*x.outputChannels+ze;x.byteArray[ye]=x.getter(W,y)}}}}}}function Vo(x,p,y,b){if(y===0)return null;let C=x.slice(p,p+y);switch(b){case"NO_COMPRESSION":return new DataView(C.buffer,C.byteOffset,C.byteLength);case"RLE_COMPRESSION":{let U=new Uint8Array(De(C.buffer.slice(C.byteOffset,C.byteOffset+C.byteLength))),D=new Uint8Array(U.length);return de(U),xe(U,D),new DataView(D.buffer)}case"ZIPS_COMPRESSION":{let U=To(C),D=new Uint8Array(U.length);return de(U),xe(U,D),new DataView(D.buffer)}default:throw new Error("THREE.EXRLoader: "+b+" is unsupported for deep data")}}function Dl(){let x=this,p=x.chunkOffsets,y=x.width,b=x.height,C=x.deepChannels,U=Rn.compression,D=x.multiPart,X=x.decodeChannels,G=x.outputChannels,W=x.byteArray instanceof Uint16Array,Y=-1;for(let he=0;he<C.length;he++)if(C[he].name==="A"){Y=he;break}for(let he=0;he<p.length;he++){let ie={value:p[he]};D&&(ie.value+=4);let se=oe(x.viewer,ie)-Rn.dataWindow.yMin,_e=le(x.viewer,ie),Se=le(x.viewer,ie);le(x.viewer,ie);let Te=Vo(x.array,ie.value,_e,U);if(ie.value+=_e,Te===null)continue;let ze=new Uint32Array(y);for(let Ye=0;Ye<y;Ye++)ze[Ye]=Te.getUint32(Ye*4,!0);let dt=ze[y-1];if(dt===0){ie.value+=Se;continue}let ye=Vo(x.array,ie.value,Se,U),_t=[],Pe=0;for(let Ye=0;Ye<C.length;Ye++)_t.push(Pe),Pe+=dt*C[Ye].bytesPerSample;let We=(b-1-se)*x.outLineWidth;for(let Ye=0;Ye<y;Ye++){let Wt=Ye===0?0:ze[Ye-1],gt=ze[Ye]-Wt;if(gt===0)continue;let je=new Float32Array(G),Ft=0;for(let Et=0;Et<gt;Et++){let Jt=Wt+Et,Dn=1-Ft;if(Dn<=0)break;let Es=1;if(Y>=0){let Ui=C[Y].bytesPerSample,Js=_t[Y]+Jt*Ui;Es=Ui===2?Ge.fromHalfFloat(ye.getUint16(Js,!0)):ye.getFloat32(Js,!0)}for(let Ui=0;Ui<C.length;Ui++){let Js=C[Ui],Bl=X[Js.name];if(Bl===void 0)continue;let Hl=Js.bytesPerSample,zl=_t[Ui]+Jt*Hl,Wo=Hl===2?Ge.fromHalfFloat(ye.getUint16(zl,!0)):ye.getFloat32(zl,!0);je[Bl]+=Wo*Dn}Ft+=Es*Dn}X.A!==void 0&&(je[X.A]=Ft);let en=We+Ye*G;for(let Et=0;Et<G;Et++)x.byteArray[en+Et]=W?Ge.toHalfFloat(je[Et]):je[Et]}}}function Ys(x,p,y){let b={},C=!1;for(;;){let U=we(p,y);if(U==="")break;C=!0;let D=we(p,y),X=ce(x,y),G=Pl(x,p,y,D,X);G===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${D}'.`):b[U]=G}return C?b:null}function Ll(x,p,y){if(x.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");let b=x.getUint8(4),C=x.getUint8(5),U={singleTile:!!(C&2),longName:!!(C&4),deepFormat:!!(C&8),multiPart:!!(C&16)};y.value=8;let D=[];if(U.multiPart){for(;;){let X=Ys(x,p,y);if(X===null)break;X.version=b,X.spec=U,D.push(X)}if(D.length===0)throw new Error("THREE.EXRLoader: No valid part headers found.")}else{let X=Ys(x,p,y);X.version=b,X.spec=U,D.push(X)}return D}function Ul(x,p,y,b,C,U){let D={size:0,viewer:p,array:y,offset:b,width:x.dataWindow.xMax-x.dataWindow.xMin+1,height:x.dataWindow.yMax-x.dataWindow.yMin+1,inputChannels:x.channels,channelByteOffsets:{},shouldExpand:!1,yCbCr:!1,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:ri};switch(x.compression){case"NO_COMPRESSION":D.blockHeight=1,D.uncompress=Me;break;case"RLE_COMPRESSION":D.blockHeight=1,D.uncompress=yt;break;case"ZIPS_COMPRESSION":D.blockHeight=1,D.uncompress=$e;break;case"ZIP_COMPRESSION":D.blockHeight=16,D.uncompress=$e;break;case"PIZ_COMPRESSION":D.blockHeight=32,D.uncompress=pt;break;case"PXR24_COMPRESSION":D.blockHeight=16,D.uncompress=L;break;case"B44_COMPRESSION":case"B44A_COMPRESSION":D.blockHeight=32,D.uncompress=w;break;case"DWAA_COMPRESSION":D.blockHeight=32,D.uncompress=Z;break;case"DWAB_COMPRESSION":D.blockHeight=256,D.uncompress=Z;break;default:throw new Error("THREE.EXRLoader: "+x.compression+" is unsupported")}let X={};for(let ie of x.channels)switch(ie.name){case"BY":case"RY":case"Y":case"R":case"G":case"B":case"A":X[ie.name]=!0,D.type=ie.pixelType}let G=!1,W=!1;if(X.Y&&X.RY&&X.BY)D.outputChannels=4,D.yCbCr=!0;else if(X.R&&X.G&&X.B)D.outputChannels=4;else if(X.Y)D.outputChannels=1;else throw new Error("THREE.EXRLoader: file contains unsupported data channels.");switch(D.outputChannels){case 4:U==Tn?(G=!X.A,D.format=Tn,D.colorSpace=ri,D.outputChannels=4,D.decodeChannels={R:0,G:1,B:2,A:3}):U==ei?(D.format=ei,D.colorSpace=ri,D.outputChannels=2,D.decodeChannels={R:0,G:1}):U==ds?(D.format=ds,D.colorSpace=ri,D.outputChannels=1,D.decodeChannels={R:0}):W=!0;break;case 1:U==Tn?(G=!0,D.format=Tn,D.colorSpace=ri,D.outputChannels=4,D.shouldExpand=!0,D.decodeChannels={Y:0}):U==ei?(D.format=ei,D.colorSpace=ri,D.outputChannels=2,D.shouldExpand=!0,D.decodeChannels={Y:0}):U==ds?(D.format=ds,D.colorSpace=ri,D.outputChannels=1,D.decodeChannels={Y:0}):W=!0;break;default:W=!0}if(W)throw new Error("THREE.EXRLoader: invalid output format for specified file.");if(D.yCbCr&&(D.format=Tn,D.outputChannels=4,D.decodeChannels={Y:0,RY:1,BY:2},G=!0),D.type==1)switch(C){case Bn:D.getter=Oe;break;case jt:D.getter=Ae;break}else if(D.type==2)switch(C){case Bn:D.getter=ne;break;case jt:D.getter=He}else throw new Error("THREE.EXRLoader: unsupported pixelType "+D.type+" for "+x.compression+".");D.columns=D.width;let Y=D.width*D.height*D.outputChannels;switch(C){case Bn:D.byteArray=new Float32Array(Y),G&&D.byteArray.fill(1,0,Y);break;case jt:D.byteArray=new Uint16Array(Y),G&&D.byteArray.fill(15360,0,Y);break;default:console.error("THREE.EXRLoader: unsupported type: ",C);break}let he=0;for(let ie of x.channels)D.decodeChannels[ie.name]!==void 0&&(D.channelByteOffsets[ie.name]=he),he+=ie.pixelType*2;if(D.totalBytes=he,D.outLineWidth=D.width*D.outputChannels,x.spec.deepFormat){D.deepChannels=[];let ie=0;for(let se of x.channels){let _e=se.pixelType===0?4:se.pixelType*2;D.deepChannels.push({name:se.name,pixelType:se.pixelType,bytesPerSample:_e}),ie+=_e}D.deepBytesPerSample=ie,D.chunkOffsets=x._chunkOffsets,D.multiPart=x.spec.multiPart,D.decode=Dl.bind(D)}else if(x.spec.singleTile){D.blockHeight=x.tiles.ySize,D.blockWidth=x.tiles.xSize;let ie=Lu(x.tiles,D.width,D.height),se=ko(ie,D.width,x.tiles.xSize,x.tiles.roundingMode),_e=ko(ie,D.height,x.tiles.ySize,x.tiles.roundingMode);D.tileCount=se[0]*_e[0];for(let Se=0;Se<ie;Se++)for(let Te=0;Te<_e[Se];Te++)for(let ze=0;ze<se[Se];ze++)le(p,b);D.decode=Nl.bind(D)}else if(x.spec.multiPart)D.blockWidth=D.width,D.chunkOffsets=x._chunkOffsets,D.decode=Go.bind(D);else{D.blockWidth=D.width;let ie=Math.ceil(D.height/D.blockHeight);for(let se=0;se<ie;se++)le(p,b);D.decode=Ji.bind(D)}return D}let Li={value:0},br=new DataView(e),Fl=new Uint8Array(e),Zs=Ll(br,e,Li),Ol=Math.max(0,Math.min(this.part,Zs.length-1)),Rn=Zs[Ol];if(Rn.spec.multiPart||Rn.spec.deepFormat)for(let x=0;x<Zs.length;x++){let p=Zs[x].chunkCount;if(x===Ol){Rn._chunkOffsets=[];for(let y=0;y<p;y++)Rn._chunkOffsets.push(le(br,Li))}else for(let y=0;y<p;y++)le(br,Li)}let Kn=Ul(Rn,br,Fl,Li,this.type,this.outputFormat);if(Kn.decode(),Kn.shouldExpand){let x=Kn.byteArray;if(this.outputFormat==Tn)for(let p=0;p<x.length;p+=4)x[p+2]=x[p+1]=x[p];else if(this.outputFormat==ei)for(let p=0;p<x.length;p+=2)x[p+1]=x[p]}if(Kn.yCbCr){let x=Kn.byteArray,p=Kn.width*Kn.height;if(this.type===jt)for(let y=0;y<p;y++){let b=y*4,C=Ge.fromHalfFloat(x[b]),U=Ge.fromHalfFloat(x[b+1]),D=Ge.fromHalfFloat(x[b+2]),X=(1+U)*C,G=(1+D)*C,W=(C-X*.2126-G*.0722)/.7152;x[b]=Ge.toHalfFloat(Math.max(0,X)),x[b+1]=Ge.toHalfFloat(Math.max(0,W)),x[b+2]=Ge.toHalfFloat(Math.max(0,G))}else for(let y=0;y<p;y++){let b=y*4,C=x[b],U=x[b+1],D=x[b+2],X=(1+U)*C,G=(1+D)*C;x[b]=Math.max(0,X),x[b+1]=Math.max(0,(C-X*.2126-G*.0722)/.7152),x[b+2]=Math.max(0,G)}}return{header:Rn,width:Kn.width,height:Kn.height,data:Kn.byteArray,format:Kn.format,colorSpace:Kn.colorSpace,type:this.type,minFilter:mn,magFilter:mn,generateMipmaps:!1,flipY:!1}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}setPart(e){return this.part=e,this}};var Cm="./assets/",pS=new Ua,Im=[];function Pm(i,e,{srgb:t=!1,repeat:n=[1,1]}={}){let s;Im.push(new Promise(o=>s=o));let r=pS.load(Cm+"tex/"+e,()=>s(),void 0,()=>s());return r.wrapS=r.wrapT=mi,r.repeat.set(n[0],n[1]),r.anisotropy=Math.min(16,i.capabilities.getMaxAnisotropy()),t&&(r.colorSpace=_n),r}var Nm=()=>Promise.all(Im.splice(0));function Dm(i,e=1){let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*2);for(let r=0;r<t.count;r++){let o=Math.abs(n.getX(r)),l=Math.abs(n.getY(r)),a=Math.abs(n.getZ(r)),c,h;o>=l&&o>=a?[c,h]=[t.getZ(r),t.getY(r)]:l>=a?[c,h]=[t.getX(r),t.getZ(r)]:[c,h]=[t.getX(r),t.getY(r)],s[r*2]=c*e,s[r*2+1]=h*e}return i.setAttribute("uv",new cn(s,2)),i}function Lm(i,e){let t=new xo(i),n={hdri:null,rt:null};new Qh().load(Cm+"env/night.exr",o=>{o.mapping=po,n.hdri=o,e.environment||(e.environment=t.fromEquirectangular(o).texture)});let s=new pr(256,{type:jt}),r=new Ls(.3,400,s);return n.capture=(o,l=[])=>{r.position.copy(o);let a=l.map(h=>h.visible);l.forEach(h=>h.visible=!1),r.update(i,e),l.forEach((h,f)=>h.visible=a[f]);let c=t.fromCubemap(s.texture);n.rt&&n.rt.dispose(),n.rt=c,e.environment=c.texture},n}var mS={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ue(1,1)},uVig:{value:.3}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform vec2 uRes; uniform float uVig; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - 0.5) * vec2(1.0, 0.82);
      c.rgb *= mix(1.0 - uVig, 1.0, smoothstep(0.78, 0.18, length(d)));
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb += vec3(-0.010, 0.002, 0.016) * (1.0 - l) + vec3(0.016, 0.006, -0.012) * l;
      c.rgb += (hash(floor(vUv * uRes) + fract(uTime * 7.0) * 97.0) - 0.5) * 0.022;
      gl_FragColor = c;
    }`};function Um(i,e,t){let n=i.getDrawingBufferSize(new ue),s=new hn(n.x,n.y,{type:jt,samples:4}),r=new Jh(i,s);r.addPass(new Kh(e,t));let o=new Eo(new ue(n.x,n.y),.32,.4,1.6);r.addPass(o),r.addPass(new $h);let l=new Mo(mS);return r.addPass(l),{composer:r,bloom:o,grade:l,setSize(a,c){r.setPixelRatio(i.getPixelRatio()),r.setSize(a,c),l.uniforms.uRes.value.set(a*i.getPixelRatio(),c*i.getPixelRatio())},render(a=1/60){l.uniforms.uTime.value+=a,r.render(a)}}}var hl=(i,e)=>i+Math.random()*(e-i),mr=i=>i[Math.floor(Math.random()*i.length)];function Hm({scene:i,T:e,WORD_Z:t,WALL_R:n,SPAN:s,softDot:r,state:o}){let l={rows:16,r0:n+1,dr:1.05,y0:1.1,dy:.55},a={rows:12,r0:31.4,dr:1,y0:15.7,dy:.72},c=te=>l.r0+te*l.dr,h=te=>l.y0+te*l.dy,f=te=>a.r0+te*a.dr,u=te=>a.y0+te*a.dy,d=c(l.rows-1)+.525,m=d+.7,_=h(l.rows-1),g=13.9,v=d-.25,S=f(a.rows-1)+.525,T={r0:33.6,y0:25.2,r1:45,y1:27.6},E=(te,Le,Ee,Qe=new R)=>Qe.set(Math.sin(te)*Le,Ee,t-Math.cos(te)*Le);function N(te,Le,Ee,Qe,Ve=140,ae=s,de=!0){let xe=[],De=[],be=[],st=[],tt=Math.hypot(Ee-te,Qe-Le),vt=new R,Tt=new R,St=new R,k=new R,Ut=new R,ot=new R;for(let yt=0;yt<=Ve;yt++){let $e=-ae+yt/Ve*ae*2;E($e,te,Le,vt),E($e,Ee,Qe,Tt),E($e+.001,te,Le,St),Ut.subVectors(St,vt).normalize(),ot.subVectors(Tt,vt).normalize(),k.crossVectors(Ut,ot).normalize();let pt=P.set(-Math.sin($e),0,Math.cos($e));(k.y<-.01||Math.abs(k.y)<=.01&&k.dot(pt)<0===de)&&k.negate();let L=$e*(te+Ee)*.5;if(xe.push(vt.x,vt.y,vt.z,Tt.x,Tt.y,Tt.z),De.push(k.x,k.y,k.z,k.x,k.y,k.z),be.push(L,0,L,tt),yt<Ve){let w=yt*2;st.push(w,w+1,w+2,w+1,w+3,w+2)}}let wt=new kt;wt.setAttribute("position",new ft(xe,3)),wt.setAttribute("normal",new ft(De,3)),wt.setAttribute("uv",new ft(be,2)),wt.setIndex(st);let Me=wt.index.array;for(let yt=0;yt<Me.length;yt+=3){let $e=P.fromBufferAttribute(wt.attributes.position,Me[yt]),pt=Ut.fromBufferAttribute(wt.attributes.position,Me[yt+1]).sub($e),L=ot.fromBufferAttribute(wt.attributes.position,Me[yt+2]).sub($e);if(pt.cross(L).dot(k.fromBufferAttribute(wt.attributes.normal,Me[yt]))<0){let Z=Me[yt+1];Me[yt+1]=Me[yt+2],Me[yt+2]=Z}}return wt}let P=new R,M=(te,Le,{cast:Ee=!1,receive:Qe=!0}={})=>{let Ve=new ee(te,Le);return Ve.castShadow=Ee,Ve.receiveShadow=Qe,i.add(Ve),Ve},A={repeat:[.25,.25]},H=new Ne({color:12170928,map:e("concrete_c.jpg",{srgb:!0,...A}),normalMap:e("concrete_n.jpg",A),roughnessMap:e("concrete_r.jpg",A),roughness:1}),F=H.clone();F.color.set(7170662);let z={repeat:[.8,.8]},q=new Ne({color:1324634,normalMap:e("fabric_n.jpg",z),roughnessMap:e("fabric_r.jpg",z),roughness:1,side:xn}),J=new Ne({color:10133930,roughness:.3,metalness:.9}),O=new Ne({color:2764341,roughness:.5,metalness:.7}),$=new Ne({color:15249946,roughness:.6});{let te=[N(n+.02,0,n+.02,l.y0,140,s,!0)];te.push(N(n+.02,l.y0,c(0)-.525,l.y0));for(let Le=0;Le<l.rows;Le++){let Ee=c(Le);Le>0&&te.push(N(Ee-.525,h(Le-1),Ee-.525,h(Le))),te.push(N(Ee-.525,h(Le),Ee+.525,h(Le)))}te.push(N(d,_,m,_)),M(Fs(te),H)}{let te=M(N(n,0,n,1.4,160),q);te.castShadow=!0;let Le=M(new Yn(n,.06,8,160,s*2),J);Le.rotation.x=Math.PI/2,Le.rotation.z=-Math.PI/2-s,Le.position.set(0,1.42,t)}let Q={low:[],up:[]};for(let te=1;te<12;te++)Q.low.push(-s+te/12*s*2);for(let te=1;te<16;te++)Q.up.push(-s+te/16*s*2);let K=(te,Le,Ee)=>Ee.some(Qe=>Math.abs((te-Qe)*Le)<.62);{let te=new rt(.95,1,.52),Le=new rt(.95,.02,.05),Ee=new Ht(.025,.025,1,8),Qe=[],Ve=[],ae=[],de=[],xe=new Nt,De=new Kt,be=new R,st=new R,tt=(St,k,Ut,ot,wt)=>{for(let Me of St){De.setFromAxisAngle(jh,-Me);for(let yt=0;yt<k;yt++){let $e=Ut(yt);yt>0&&(E(Me,$e-.525-.26,ot(yt-1)+wt/4,st),Qe.push(xe.compose(st,De,be.set(1,wt/2,1)).clone()),E(Me,$e-.525-.5,ot(yt-1)+wt/2+.01,st),Ve.push(xe.compose(st,De,be.set(1,1,1)).clone())),E(Me,$e-.5,ot(yt)+.01,st),Ve.push(xe.compose(st,De,be.set(1,1,1)).clone()),yt%2===0&&(E(Me,$e,ot(yt)+.5,st),ae.push(xe.compose(st,De,be.set(1,1,1)).clone()))}de.push([E(Me,Ut(0),ot(0)+1),E(Me,Ut(k-1),ot(k-1)+1)])}};tt(Q.low,l.rows,c,h,l.dy),tt(Q.up,a.rows,f,u,a.dy);let vt=(St,k,Ut)=>{let ot=new Hi(St,k,Ut.length);return Ut.forEach((wt,Me)=>ot.setMatrixAt(Me,wt)),ot.receiveShadow=!0,i.add(ot),ot};vt(te,H,Qe),vt(Le,$,Ve),vt(Ee,J,ae);let Tt=de.map(([St,k])=>{let Ut=new Ht(.03,.03,St.distanceTo(k),8);Ut.translate(0,St.distanceTo(k)/2,0);let ot=k.clone().sub(St).normalize();return Ut.applyQuaternion(new Kt().setFromUnitVectors(jh,ot)),Ut.translate(St.x,St.y,St.z),Ut});M(Fs(Tt),J)}{let te=xS(1024,256,(Ee,Qe,Ve)=>{Ee.fillStyle="#0c0e12",Ee.fillRect(0,0,Qe,Ve);for(let ae=0;ae<4;ae++){let de=ae*256+10,xe=Ee.createLinearGradient(0,20,0,Ve-20);xe.addColorStop(0,"#f6d9a8"),xe.addColorStop(.6,"#c99a62"),xe.addColorStop(1,"#5a3d22"),Ee.fillStyle=xe,Ee.fillRect(de,24,236,Ve-48);for(let De=0;De<4+Math.floor(Math.random()*4);De++){let be=de+20+Math.random()*196;Ee.fillStyle=`rgba(30,20,14,${.55+Math.random()*.3})`,Ee.beginPath(),Ee.arc(be,130+Math.random()*30,13,0,7),Ee.fill(),Ee.fillRect(be-20,148+Math.random()*20,40,90)}Ee.fillStyle="rgba(255,255,255,0.06)",Ee.fillRect(de,24,236,40),Ee.fillStyle="#16181d",Ee.fillRect(de+116,24,4,Ve-48)}});te.wrapS=mi,te.repeat.set(1/10,1/4.3);let Le=new Ne({map:te,emissiveMap:te,emissive:16777215,emissiveIntensity:.9,roughness:.08,metalness:.2});M(N(m,_,m,g,160),Le),M(N(v,g,m+.6,g,160),F),M(N(v,g,v,g+.25,160),F)}let ge=new dn({uniforms:{uTime:{value:0},uPulse:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; uniform float uPulse; varying vec2 vUv;
      void main(){
        vec2 cell = floor(vec2(vUv.x * 14.0, vUv.y * 30.0));
        vec2 f = fract(vec2(vUv.x * 14.0, vUv.y * 30.0));
        float led = smoothstep(0.5, 0.25, length(f - 0.5));
        float x = vUv.x * 0.25 - uTime * 0.35;
        vec3 navy = vec3(0.02, 0.05, 0.22), red = vec3(0.6, 0.03, 0.04), white = vec3(0.9);
        float band1 = step(0.5, fract(x));
        float chev = step(0.5, fract(x * 3.0 + abs(vUv.y - 0.5) * 2.0));
        vec3 c = mix(navy, red, band1);
        c = mix(c, white * 0.6, chev * 0.35);
        c += uPulse * vec3(1.0, 0.8, 0.3) * step(0.5, fract(uTime * 6.0));
        gl_FragColor = vec4(c * (0.35 + led * 1.9), 1.0);
      }`});M(N(v,g+.25,v,g+1.35,200),ge,{receive:!1}),M(N(v,g+1.35,v,g+1.6,160),F);{let te=M(new Yn(v+.2,.035,6,200,s*2),J);te.rotation.x=Math.PI/2,te.rotation.z=-Math.PI/2-s,te.position.set(0,g+2.4,t)}{let te=[N(v,g+1.6,f(0)-.525,g+1.6),N(f(0)-.525,g+1.6,f(0)-.525,u(0))];for(let Le=0;Le<a.rows;Le++){let Ee=f(Le);Le>0&&te.push(N(Ee-.525,u(Le-1),Ee-.525,u(Le))),te.push(N(Ee-.525,u(Le),Ee+.525,u(Le)))}te.push(N(S,u(a.rows-1),S,T.y1+.2)),M(Fs(te),H)}let j=new Ne({color:16777215,emissive:16773592,emissiveIntensity:6,roughness:.4}),fe=[];{M(N(T.r0,T.y0,T.r1,T.y1,140),O);let te=M(N(T.r0,T.y0-.02,T.r1,T.y1-.02,140,s,!1),O);te.material=O.clone(),te.material.side=Mn,M(N(T.r0,T.y0-.8,T.r0,T.y0+.1,160),O);let Le=new Ht(.22,.22,T.y1-u(a.rows-1),10);for(let ae=0;ae<=10;ae++){let de=new ee(Le,O);E(-s+ae/10*s*2,S-.4,(T.y1+u(a.rows-1))/2,de.position),i.add(de)}let Ee=new rt(1.6,.55,.25),Qe=new rt(1.75,.7,.2),Ve=26;for(let ae=0;ae<Ve;ae++){let de=-s+(ae+.5)/Ve*s*2,xe=new mt;E(de,T.r0-.25,T.y0-.55,xe.position),xe.rotation.y=-de,xe.rotation.x=-.35;let De=new ee(Qe,O);De.position.z=-.05;let be=new ee(Ee,j);xe.add(De,be),i.add(xe);let st=new oi(new Qn({map:r,color:16771524,transparent:!0,opacity:.16,blending:zi,depthWrite:!1,fog:!1}));st.scale.set(3.2,3.2,1),E(de,T.r0-.7,T.y0-.6,st.position),i.add(st),fe.push(st)}}{let te=new Ne({color:2304051,roughness:.9}),Le=new ee(new Ht(75,75,14,64,1,!0,-1.1,2.2),te);Le.material.side=Mn,Le.position.set(0,7,t+6),i.add(Le);for(let Ee of[-.9,-.3,.3,.9]){let Qe=Math.sin(Ee)*72,Ve=t+6+Math.cos(Ee)*72,ae=new ee(new Ht(.4,.7,30,8),O);ae.position.set(Qe,15,Ve);let de=new ee(new rt(7,4,.5),j);de.position.set(Qe,31,Ve),de.lookAt(0,0,t),i.add(ae,de)}}let pe=[],Be=new ue(0,t+10),et=(te,Le,Ee,Qe,Ve)=>{let ae=.68/te;for(let de=-s+.4/te;de<=s-.4/te;de+=ae){if(K(de,te,Ee))continue;let xe=E(de,te-.1,Le),De=Math.atan2(Be.x-xe.x,Be.y-xe.z);pe.push({p:xe,face:De,phi:de,deck:Qe,row:Ve})}};for(let te=0;te<l.rows;te++)et(c(te),h(te),Q.low,0,te);for(let te=0;te<a.rows;te++)et(f(te),u(te),Q.up,1,te);{let te=new rt(.48,.06,.42).translate(0,.5,-.12),Le=new rt(.48,.5,.05).rotateX(-.12).translate(0,.84,-.35),Ee=new rt(.04,.5,.36).translate(.24,.25,-.15),Qe=Ee.clone().translate(-.48,0,0),Ve=Fs([te,Le,Ee,Qe]),ae=new Ne({color:1719674,roughness:.38,normalMap:e("plastic_n.jpg"),roughnessMap:e("plastic_r.jpg")}),de=new Hi(Ve,ae,pe.length),xe=new Nt,De=new Kt;pe.forEach((be,st)=>{De.setFromAxisAngle(jh,be.face),de.setMatrixAt(st,xe.compose(be.p,De,gS))}),de.castShadow=!0,de.receiveShadow=!0,i.add(de)}let re=vS(i,pe,o),Ie=(te,Le)=>{ge.uniforms.uTime.value=te,ge.uniforms.uPulse.value=Math.max(0,ge.uniforms.uPulse.value-Le*1.5),re.update(te,Le)},qe=()=>ge.uniforms.uPulse.value=1;function it(te,Le,Ee){let Qe=Le-t,Ve=Math.hypot(te,Qe);return Ve<n||Qe>0||Math.abs(Math.atan2(te,-Qe))>s?null:Ee>g+1.2&&Ve>v?Ve<f(0)-.525?g+1.6:u(Fm(Math.floor((Ve-(a.r0-.525))/a.dr),0,a.rows-1)):Ve<c(0)-.525?l.y0:Ve>d?_:h(Fm(Math.floor((Ve-(l.r0-.525))/l.dr),0,l.rows-1))}let ve=[{R:m,y0:_,y1:g},{R:S,y0:g,y1:T.y1}];return{crowd:re,update:Ie,pulse:qe,floorAt:it,walls:ve,glows:fe,ROOF:T,FASCIA_R:v,SUITE_Y1:g}}var jh=new R(0,1,0),gS=new R(1,1,1),Fm=(i,e,t)=>Math.max(e,Math.min(t,i));function xS(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Is(n);return s.colorSpace=_n,s}function Om(i){let e=i?12:7,t=[],n=(a,c,h)=>{a.deleteAttribute("uv");let f=a.attributes.position.count,u=new Float32Array(f*2);for(let d=0;d<f;d++)u[d*2]=c,u[d*2+1]=h;a.setAttribute("aBC",new cn(u,2)),t.push((a.index,a))},s=(a,c=e)=>new At(a,c,Math.max(4,Math.round(c*.7))),r=(a,c,h,f=e)=>new Ht(a,c,h,f,1);for(let a of[-1,1]){let c=a<0;n(new nn(.05,.13,2,i?8:5).rotateX(Math.PI/2).translate(.12*a,.05,.05),c?8:9,5),n(r(.064,.052,.52).translate(.12*a,.36,0),c?8:9,2),n(s(.068).translate(.12*a,.62,0),c?8:9,2),n(r(.09,.072,.5).translate(.12*a,.87,0),c?6:7,2),n(s(.08).translate(.235*a,1.775,0),c?2:3,1),n(r(.058,.05,.33).translate(.25*a,1.625,0),c?2:3,1),n(s(.049,i?8:5).translate(.255*a,1.46,0),c?4:5,7),n(r(.047,.04,.3).translate(.255*a,1.31,0),c?4:5,7),n(s(.05,i?8:5).scale(.75,1.15,.5).translate(.255*a,1.1,0),c?4:5,0),i&&(n(s(.028,6).scale(.45,1,.75).translate(.105*a,2.04,-.005),1,0),n(new At(.014,6,4).translate(.04*a,2.07,.102),1,6),n(new rt(.038,.01,.012).translate(.04*a,2.098,.104),1,12))}n(s(1).scale(.2,.13,.14).translate(0,1.1,0),10,2);let o=[[.17,1.06],[.18,1.2],[.17,1.33],[.19,1.48],[.214,1.62],[.22,1.72],[.19,1.81],[.1,1.86],[.001,1.875]].map(([a,c])=>new ue(a,c));n(new ls(o,i?14:8).scale(1,1,.62),0,1),n(r(.052,.058,.13).translate(0,1.9,0),1,0),n(s(.115).scale(.92,1.1,1).translate(0,2.05,.005),1,0),n(s(.09).scale(.85,.7,.9).translate(0,1.97,.03),1,0),i?(n(new Ai(.02,.05,6).rotateX(Math.PI/2).translate(0,2.03,.12),1,0),n(new rt(.045,.009,.01).translate(0,1.985,.11),1,6)):(n(new rt(.03,.012,.01).translate(-.04,2.07,.1),1,6),n(new rt(.03,.012,.01).translate(.04,2.07,.1),1,6)),n(new At(.126,e,Math.round(e*.6),0,Math.PI*2,0,1.3).scale(.96,1.05,1.06).translate(0,2.06,-.014),1,3),n(new nn(.1,.2,2,i?8:5).scale(1.15,1,.55).translate(0,1.92,-.08),1,10),n(new At(.13,e,Math.round(e*.6),0,Math.PI*2,0,1.45).translate(0,2.065,-.006),1,4),n(new rt(.19,.012,.13).rotateX(.12).translate(0,2.1,.15),1,4),n(r(.04,.032,.12,i?10:6).translate(.255,1.08,.05),5,8),n(new rt(.11,.24,.05).translate(.255,.97,0),5,11),n(new rt(.035,.13,.035).translate(.255,.8,0),5,11);let l=Fs(t.map(a=>(a.index,a)));return l.computeBoundingSphere(),l}var Bm=`
attribute vec2 aBC;
attribute vec4 iA; // skin rgb, hair style (0 bald, 1 short, 2 long)
attribute vec4 iB; // shirt rgb, wears a cap
attribute vec4 iC; // pants rgb, long sleeves
attribute vec4 iD; // hair rgb, prop (0 none, 1 cup, 2 foam finger)
attribute vec4 iE; // cap rgb, mood (how easily they get going)
attribute vec4 iF; // phase, tempo, angle around the bowl, unused
uniform float uTime; uniform float uExcite; uniform float uStand; uniform float uWave; uniform float uCalm;
varying vec3 vFanCol; varying float vFanRough;
mat3 rX(float a){ float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 rY(float a){ float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 rZ(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }
void fanPose(in vec3 P, in vec3 N, out vec3 oP, out vec3 oN) {
  float bone = aBC.x, cls = aBC.y;
  float t = uTime, ph = iF.x, rate = iF.y, phi = iF.z, mood = iE.w;
  float vis = 1.0;
  if (abs(cls - 3.0) < 0.5) vis = step(0.5, iA.w);
  else if (abs(cls - 10.0) < 0.5) vis = step(1.5, iA.w);
  else if (abs(cls - 4.0) < 0.5) vis = iB.w;
  else if (abs(cls - 8.0) < 0.5) vis = 1.0 - step(0.5, abs(iD.w - 1.0));
  else if (abs(cls - 11.0) < 0.5) vis = 1.0 - step(0.5, abs(iD.w - 2.0));

  float E = clamp(uExcite, 0.0, 1.5) * (1.0 - uCalm);
  float w = uWave * pow(max(0.0, cos(phi * 2.4 - t * 2.6)), 10.0);
  float cheer = smoothstep(0.3 + mood * 0.7, 0.55 + mood * 0.7, E);
  float clap = smoothstep(0.05, 0.22, E) * (1.0 - cheer);
  float standE = smoothstep(0.8 + mood * 0.45, 1.05 + mood * 0.45, E);
  float stand = clamp(max(max(uStand, w), standE), 0.0, 1.0);
  float up = clamp(max(max(cheer, w), uStand * 0.85), 0.0, 1.0);
  float idle = 1.0 - max(clap, up);
  float bounce = cheer * max(0.0, sin(t * 7.0 * rate + ph)) * 0.09 * (0.4 + stand);

  vec3 p = P, n = N;
  float sd = (bone == 2.0 || bone == 4.0 || bone == 6.0 || bone == 8.0) ? -1.0 : 1.0;
  if (bone > 5.5 && bone < 9.5) {
    vec3 hip = vec3(0.12 * sd, 1.12, 0.0), knee = vec3(0.12 * sd, 0.62, 0.0);
    float ta = mix(-1.5708, 0.0, stand);
    float sa = mix(1.5708, 0.0, stand) + 0.12 * (1.0 - stand) * sin(t * 0.4 * rate + ph * 2.0);
    if (bone > 7.5) { mat3 R = rX(sa); p = R * (p - knee) + knee; n = R * n; }
    mat3 R2 = rY(sd * 0.14 * (1.0 - stand)) * rX(ta);
    p = R2 * (p - hip) + hip; n = R2 * n;
  }
  if (bone > 1.5 && bone < 5.5) {
    vec3 sh = vec3(0.24 * sd, 1.775, 0.0), el = vec3(0.255 * sd, 1.46, 0.0);
    float osc = sin(t * 10.0 * rate + ph);
    float rx = mix(-0.5, -0.08, stand), rz = 0.1, ef = mix(0.95, 0.15, stand);
    rx = mix(rx, -0.95, clap); rz = mix(rz, -0.36 + 0.16 * osc, clap); ef = mix(ef, 1.5, clap);
    float pump = 0.25 * sin(t * 6.0 * rate + ph) * cheer;
    rx = mix(rx, -2.85 + pump, up); rz = mix(rz, 0.36, up); ef = mix(ef, 0.25, up);
    if (bone > 3.5) { mat3 R = rX(-ef); p = R * (p - el) + el; n = R * n; }
    mat3 R2 = rZ(sd * rz) * rX(rx);
    p = R2 * (p - sh) + sh; n = R2 * n;
  }
  if (bone > 0.5 && bone < 1.5) {
    vec3 nk = vec3(0.0, 1.86, 0.0);
    float yaw = 0.45 * sin(t * 0.17 * rate + ph * 1.3) * idle + 0.12 * sin(t * 0.05 + ph);
    float pitch = -0.04 + 0.06 * sin(t * 0.23 + ph) - 0.28 * up;
    mat3 R = rY(yaw) * rX(pitch); p = R * (p - nk) + nk; n = R * n;
  }
  if (bone < 5.5) {
    vec3 sp = vec3(0.0, 1.12, 0.0);
    float lean = mix(0.1, 0.02, stand) + 0.06 * clap - 0.08 * up + 0.04 * sin(t * 0.3 + ph) * idle;
    mat3 R = rY(0.1 * sin(t * 0.11 * rate + ph) * idle) * rX(lean);
    p = R * (p - sp) + sp; n = R * n;
  }
  p += mix(vec3(0.0, -0.5, -0.05), vec3(0.0, 0.0, 0.17), stand) + vec3(0.0, bounce, 0.0);
  if (vis < 0.5) p = vec3(0.0, 1.0, 0.0);
  oP = p; oN = n;

  vec3 col = vec3(1.0); float rough = 0.85;
  if (cls < 0.5) { col = iA.rgb; rough = 0.5; }
  else if (cls < 1.5) col = iB.rgb;
  else if (cls < 2.5) col = iC.rgb;
  else if (cls < 3.5) { col = iD.rgb; rough = 0.6; }
  else if (cls < 4.5) col = iE.rgb;
  else if (cls < 5.5) { col = vec3(0.05); rough = 0.5; }
  else if (cls < 6.5) { col = vec3(0.015); rough = 0.3; }
  else if (cls < 7.5) { col = mix(iA.rgb, iB.rgb, iC.w); rough = mix(0.5, 0.85, iC.w); }
  else if (cls < 8.5) { col = vec3(0.8, 0.06, 0.05); rough = 0.35; }
  else if (cls < 10.5) { col = iD.rgb; rough = 0.6; }
  else if (cls < 11.5) { col = iE.rgb; rough = 0.7; }
  else col = iD.rgb * 0.7;
  vFanCol = col; vFanRough = rough;
}
`;function vS(i,e,t){let n={uTime:{value:0},uExcite:{value:0},uStand:{value:0},uWave:{value:0},uCalm:{value:0}},s=new Ne({roughness:.85,metalness:0});s.onBeforeCompile=E=>{Object.assign(E.uniforms,n),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
`+Bm).replace("#include <beginnormal_vertex>",`vec3 fanP; vec3 objectNormal; fanPose(position, normal, fanP, objectNormal);
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`).replace("#include <begin_vertex>","vec3 transformed = fanP;"),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFanCol; varying float vFanRough;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vFanCol;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = vFanRough;`)},s.customProgramCacheKey=()=>"fan";let r=new ao({depthPacking:Lf});r.onBeforeCompile=E=>{Object.assign(E.uniforms,n),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
`+Bm).replace("#include <begin_vertex>","vec3 fanP, fanN; fanPose(position, normal, fanP, fanN); vec3 transformed = fanP;")},r.customProgramCacheKey=()=>"fan-depth";let o=E=>new Ze(E),l=["#f3d0b0","#e8b98f","#d9a074","#c68642","#a86b3c","#8d5524","#6b4226","#4f3020","#3b2219","#f7dcc4"].map(o),a=["#1b2a4a","#1b2a4a","#b3202e","#f2f2ee","#1b2a4a"].map(o),c=["#4a4f57","#111214","#2f6b3a","#e3c23a","#d9772b","#7ab4e0","#c96f9a","#5b3f8a","#9a9a96","#e6e1d4","#8a1c1c","#2b5aa8"].map(o),h=["#2c3e60","#34465f","#3d4f6e","#232a36","#a58c62","#1e1e1e","#6b6b6b","#4b5a73"].map(o),f=["#120d0a","#1e140e","#3b2618","#5a3a22","#7a5532","#b8925a","#9a9a9a","#d0c8bc","#7a3a1e"].map(o),u=["#1b2a4a","#1b2a4a","#b3202e","#f2f2ee","#111214"].map(o),d=(E,N)=>{let P=N.length,M=new Float32Array(P*4),A=new Float32Array(P*4),H=new Float32Array(P*4),F=new Float32Array(P*4),z=new Float32Array(P*4),q=new Float32Array(P*4),J=new Hi(E,s,P),O=new Nt,$=new Kt,Q=new R;return N.forEach((K,ge)=>{let fe=Math.random()<.06?hl(.7,.8):hl(.93,1.06);$.setFromAxisAngle(jh,K.face+hl(-.12,.12)),J.setMatrixAt(ge,O.compose(K.p,$,Q.set(fe,fe,fe)));let pe=Math.random()<.08?0:Math.random()<.35?2:1,Be=mr(l),et=Math.random()<.55?mr(a):mr(c),re=Math.random()<.12,Ie=mr(re?f.slice(6,8):f.slice(0,6).concat([f[8]])),qe=Math.random()<.3?1:0,it=Math.random()<.08?1:Math.random()<.05?2:0;M.set([Be.r,Be.g,Be.b,pe],ge*4),A.set([et.r,et.g,et.b,qe],ge*4);let ve=mr(h);H.set([ve.r,ve.g,ve.b,Math.random()<.35?1:0],ge*4),F.set([Ie.r,Ie.g,Ie.b,it],ge*4);let te=mr(u);z.set([te.r,te.g,te.b,Math.random()],ge*4),q.set([hl(0,6.283),hl(.8,1.25),K.phi,0],ge*4)}),E.setAttribute("iA",new ai(M,4)),E.setAttribute("iB",new ai(A,4)),E.setAttribute("iC",new ai(H,4)),E.setAttribute("iD",new ai(F,4)),E.setAttribute("iE",new ai(z,4)),E.setAttribute("iF",new ai(q,4)),J.customDepthMaterial=r,J.castShadow=!0,J.receiveShadow=!0,J.computeBoundingSphere(),J.boundingSphere.radius+=3,i.add(J),J},m=e.filter(E=>Math.random()<(E.deck?.84:.9)),_=m.filter(E=>E.deck===0&&E.row<10),g=m.filter(E=>!(E.deck===0&&E.row<10)),v=d(Om(!0),_),S=d(Om(!1),g),T={level:0,hold:0,stand:0,wave:0,meshes:[v,S],count:m.length,uniforms:n};return T.seats=m.map(E=>({x:E.p.x,y:E.p.y+.4,z:E.p.z})),T.update=(E,N)=>{T.hold>0?T.hold-=N:T.level*=Math.exp(-1.6*N),t.hush>0&&(T.level=0),n.uTime.value=E,n.uExcite.value=T.level,n.uStand.value=T.stand||0,n.uWave.value=T.wave||0,n.uCalm.value+=((t.hush>0?1:0)-n.uCalm.value)*Math.min(1,N*3)},T.excite=(E,N)=>{t.hush>0||(T.level=Math.max(T.level,E),T.hold=Math.max(T.hold,N))},T}var Vd=new URLSearchParams(location.search).has("test"),yS="RACISM",md=2.3,_S=.7,MS=.1,ES=.05,zm=.2,xt=-6,kn=1.15,Ni=1.9,Eg=.24,Oo=18,Tl=.2,SS=34,TS=3,bd=.96,Co=12.3,Ad=1.31,Rd={fastball:{name:"Fastball",fingers:1,speed:34,bx:0,by:0,nx:1,ny:1},changeup:{name:"Changeup",fingers:4,speed:23,bx:.6,by:-.8,nx:1,ny:1},curveball:{name:"Curveball",fingers:2,speed:26,bx:-.35,by:-2.4,nx:1,ny:1},slider:{name:"Slider",fingers:3,speed:30,bx:-1.4,by:-.4,nx:2,ny:1},sinker:{name:"Sinker",fingers:5,speed:32,bx:.9,by:-1.2,nx:1,ny:1},racist:{name:"Racist pitch",tempt:!0}},wS=["fastball","changeup","curveball","slider","sinker"],I={t:0,phase:"play",phaseT:0,charging:!1,chargeT:0,power:0,heldAppear:1,shake:0,call:"fastball",callsSinceOffer:0,busy:!1,frozen:!1,frozenAt:0,tempt:null,maxHp:TS,wordScale:1,wordScaleGoal:1,hush:0,word:"RACISM",straight:!1,hoops:!1},An={throws:0,hits:0,demolished:0,restraint:0},V=(i,e)=>i+Math.random()*(e-i),En=(i,e,t)=>Math.max(e,Math.min(t,i)),Vs=i=>1-Math.pow(1-i,3),Zi=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,an=i=>i[Math.floor(Math.random()*i.length)],on=new R,Sn=new R,Mr=new Kt,u3=new Nt,Sr=new R(0,1,0),Sg=document.getElementById("scene"),ui=new Wh({canvas:Sg,antialias:!0,preserveDrawingBuffer:Vd});ui.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ui.shadowMap.enabled=!0;ui.shadowMap.type=lr;ui.toneMapping=hr;ui.toneMappingExposure=1;var nt=new fa,bS=new Ze(1909299);nt.fog=new ua(bS,55,240);var sn=new In(50,1,.05,400);nt.add(sn);var au=new R,Cd=new R(0,2.3,xt),Ce=new Yh,Wd=Um(ui,nt,sn),AS=Lm(ui,nt);nt.environmentIntensity=.85;var Zn=(i,e)=>Pm(ui,i,e);function ti(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Is(s);return n&&(r.colorSpace=_n),r.anisotropy=ui.capabilities.getMaxAnisotropy(),r}function lu(i,e,t,n,s,r){for(let o=0;o<n;o++)i.fillStyle=Math.random()<.5?s:r,i.fillRect(Math.random()*e,Math.random()*t,V(1,3),V(1,3))}var Ho=ti(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Tg,wg,km={top:new Ze(197903),mid:new Ze(922672),glow:new Ze(3816021),fog:new Ze(1909299)},Gm={top:new Ze(2057174),mid:new Ze(7320319),glow:new Ze(16770979),fog:new Ze(12178410)};{let i=Tg=new ee(new At(220,32,16),new dn({side:Mn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ze(395808)},mid:{value:new Ze(2763356)},glow:{value:new Ze(15172430)},fogc:{value:nt.fog.color}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform vec3 top; uniform vec3 mid; uniform vec3 glow; uniform vec3 fogc; varying vec3 vP;
        void main(){
          float h = vP.y;
          vec3 c = mix(fogc, glow, smoothstep(-0.02, 0.06, h));
          c = mix(c, mid, smoothstep(0.06, 0.32, h));
          c = mix(c, top, smoothstep(0.32, 0.85, h));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));nt.add(i);let e=400,t=new Float32Array(e*3);for(let s=0;s<e;s++){let r=V(.3,1),o=V(0,Math.PI*2),l=Math.sqrt(1-r*r);t.set([Math.cos(o)*l*200,r*200,Math.sin(o)*l*200],s*3)}let n=new kt;n.setAttribute("position",new cn(t,3)),nt.add(wg=new sr(n,new Cs({size:1.6,sizeAttenuation:!1,color:16777215,transparent:!0,opacity:.7,fog:!1,depthWrite:!1})))}var _u=new Fa(9414360,2371612,.45);nt.add(_u);var ni=new co(16774374,3);ni.position.set(11,28,xt+26);ni.target.position.set(0,1,xt);ni.castShadow=!0;ni.shadow.mapSize.set(4096,4096);ni.shadow.radius=3;Object.assign(ni.shadow.camera,{left:-34,right:34,top:26,bottom:-14,near:1,far:110});ni.shadow.bias=-4e-4;ni.shadow.normalBias=.03;nt.add(ni,ni.target);var cu=new co(16769728,1.3);cu.position.set(-6,26,xt-34);cu.target.position.set(0,2,xt);nt.add(cu,cu.target);{let i=ti(256,256,(u,d,m)=>{for(let _=0;_<8;_++)u.fillStyle=_%2?"#2d6a2a":"#367a31",u.fillRect(0,_*m/8,d,m/8);lu(u,d,m,4e3,"rgba(255,255,255,0.05)","rgba(0,0,0,0.08)")});i.wrapS=i.wrapT=mi,i.repeat.set(14,14),i.center.set(.5,.5),i.rotation=Math.PI/4;let e={repeat:[70,70]},t=new Ne({map:Zn("grass_c.jpg",{srgb:!0,...e}),normalMap:Zn("grass_n.jpg",e),roughnessMap:Zn("grass_r.jpg",e),normalScale:new ue(.8,.8),roughness:1});t.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec2 gp = vGW.xz - vec2(0.0, ${(xt+Ni/2+1.6).toFixed(3)});
        float b1 = step(0.5, fract((gp.x + gp.y) / 4.2));
        float b2 = step(0.5, fract((gp.x - gp.y) / 4.2));
        diffuseColor.rgb *= 0.86 + 0.2 * mix(b1, b2, 0.5) + 0.06 * (b1 * b2);`)};let n=new ee(new li(260,260),t);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,nt.add(n);let s=ti(256,256,(u,d,m)=>{u.fillStyle="#9b6a43",u.fillRect(0,0,d,m),lu(u,d,m,6e3,"rgba(255,230,200,0.10)","rgba(60,30,10,0.14)")});s.wrapS=s.wrapT=mi,s.repeat.set(3,3);let r=new ee(new ya(6,96),new Ne({map:Zn("clay_c.jpg",{srgb:!0,repeat:[3.2,3.2]}),normalMap:Zn("clay_n.jpg",{repeat:[3.2,3.2]}),roughnessMap:Zn("clay_r.jpg",{repeat:[3.2,3.2]}),normalScale:new ue(1,1),roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(0,.012,xt+.8),r.receiveShadow=!0,nt.add(r);let o=new Ne({color:16052712,roughness:.9}),l=xt+Ni/2+1.6,a=new Xn;[[-.32,0],[.32,0],[.32,.32],[0,.62],[-.32,.32]].forEach(([u,d],m)=>m?a.lineTo(u,d):a.moveTo(u,d));let c=new ee(new cs(a),o);c.rotation.x=-Math.PI/2,c.position.set(0,.022,l),c.receiveShadow=!0,nt.add(c);let h=(u,d,m,_,g=.09)=>{let v=new ee(new rt(m,.01,g),o);v.position.set(u,.02,d),v.rotation.y=_,v.receiveShadow=!0,nt.add(v)},f=70;h(f/2*Math.SQRT1_2,l+f/2*Math.SQRT1_2,f,-Math.PI/4),h(-f/2*Math.SQRT1_2,l+f/2*Math.SQRT1_2,f,Math.PI/4);for(let u of[-1,1]){let d=u*1.05,m=l+.2;h(d,m-1.1,1,0),h(d,m+1.1,1,0),h(d-.5,m,2.2,Math.PI/2),h(d+.5,m,2.2,Math.PI/2)}}var Io=Hm({scene:nt,T:Zn,WORD_Z:xt,WALL_R:Co,SPAN:Ad,softDot:Ho,state:I}),fn=Io.crowd,dl=new yo(_m),No=new Ze(11567952),RS=new Ze(3023900),CS=new Ze(3883040),IS=new Ze(14704762),PS=new bi({color:1511692,side:xn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),bg=new Ca(1,0);function Vm(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s].x,l=t[s].y,a=t[r].x,c=t[r].y;l>e!=c>e&&i<(a-o)*(e-l)/(c-l)+o&&(n=!n)}return n}function ys(i,e,t){for(let n of i.polys)if(Vm(e,t,n.outer)&&!n.holes.some(s=>Vm(e,t,s)))return!0;return!1}var Ag={repeat:[.42,.42]},Wm=Zn("bronze_r.jpg",Ag),NS=Zn("bronze_n.jpg",Ag),Jn=new mt;Jn.position.set(0,kn+Eg,xt);nt.add(Jn);var zt=[],hu=0;{let i=md/dl.data.resolution,e=0,t=[];for(let n of yS){let s=new rl(n,{font:dl,size:md,depth:_S,curveSegments:10,bevelEnabled:!0,bevelThickness:MS,bevelSize:ES,bevelSegments:3});s.computeBoundingBox();let r=s.boundingBox.getCenter(new R),o=s.boundingBox.getSize(new R);s.translate(-r.x,-r.y,-r.z);let l=dl.generateShapes(n,md).map(a=>{let c=a.extractPoints(10),h=f=>new ue(f.x-r.x,f.y-r.y);return{outer:c.shape.map(h),holes:c.holes.map(f=>f.map(h))}});t.push({ch:n,geo:s,c:r,size:o,polys:l,pen:e}),e+=dl.data.glyphs[n].ha*i+zm}hu=e-zm,t.forEach((n,s)=>{let r=new Ne({color:No.clone(),roughnessMap:Wm,normalMap:NS,normalScale:new ue(.28,.28),roughness:.55,metalness:.95,emissive:new Ze(0)}),o=new Ne({color:No.clone(),roughnessMap:Wm,roughness:.75,metalness:.95,flatShading:!0}),l=new ee(n.geo,r);l.castShadow=!0,l.receiveShadow=!0;let a=new R(n.pen+n.c.x-hu/2,n.c.y,0);l.position.copy(a),Jn.add(l);let c={index:s,ch:n.ch,mesh:l,mat:r,chunkMat:o,rest:a,size:n.size,polys:n.polys,front:n.size.z/2};c.samples=[];let h=.3;for(let f=-n.size.x/2;f<=n.size.x/2;f+=h)for(let u=-n.size.y/2;u<=n.size.y/2;u+=h)for(let d of[-.16,.16]){let m=f+V(-.05,.05),_=u+V(-.05,.05);if(!ys(c,m,_))continue;let g=V(.17,.24);c.samples.push({p:new R(m,_,d+V(-.04,.04)),scale:new R(g*V(.8,1.25),g*V(.8,1.25),g*V(.8,1.25)),q:new Kt().setFromEuler(new gi(V(0,6.3),V(0,6.3),V(0,6.3)))})}qd(c),zt.push(c)})}function qd(i){if(i.alive=!0,i.hp=I.maxHp,i.tiltX=0,i.tiltZ=0,i.squash=1,i.recoil=0,i.recoilV=0,i.wobble=0,i.flash=0,i.chunks=[],i.cracks)for(let e of i.cracks)i.mesh.remove(e),e.geometry.dispose();i.cracks=[],i.base=(i.base||new Ze).copy(No),i.mat.color.copy(No),i.chunkMat.color.copy(No),i.mesh.visible=!0}function DS(i){let e=1-Math.max(i.hp,0)/I.maxHp;i.base.copy(No).lerp(RS,e*.6),i.chunkMat.color.copy(i.base)}var uu,Bo,gl=hu+1.3,yi=new On(new R(-gl/2-.12,0,xt-Ni/2-.12),new R(gl/2+.12,kn,xt+Ni/2+.12));{let i=ti(512,256,(r,o,l)=>{r.fillStyle="#d9d3c7",r.fillRect(0,0,o,l),r.strokeStyle="rgba(120,110,100,0.22)";for(let a=0;a<9;a++){r.lineWidth=V(.5,2),r.beginPath();let c=V(0,o),h=0;for(r.moveTo(c,h);h<l;)c+=V(-18,18),h+=V(8,20),r.lineTo(c,h);r.stroke()}lu(r,o,l,2500,"rgba(255,255,255,0.12)","rgba(0,0,0,0.05)")}),e=new Ne({map:Zn("marble_c.jpg",{srgb:!0}),normalMap:Zn("marble_n.jpg"),roughnessMap:Zn("marble_r.jpg"),normalScale:new ue(.5,.5),roughness:.8,metalness:0}),t=(r,o,l,a)=>{let c=new ee(Dm(new rt(r,o,l),.22),e);c.position.set(0,a,xt),c.castShadow=c.receiveShadow=!0,nt.add(c)};t(gl,kn,Ni,kn/2),t(gl+.24,.12,Ni+.24,kn-.06),t(gl+.3,.18,Ni+.3,.09),uu=ti(1024,256,(r,o,l)=>{let a=r.createLinearGradient(0,0,o,l);a.addColorStop(0,"#8a6a2c"),a.addColorStop(.5,"#c9a352"),a.addColorStop(1,"#7a5a22"),r.fillStyle=a,r.fillRect(0,0,o,l),r.strokeStyle="rgba(60,40,10,0.8)",r.lineWidth=8,r.strokeRect(14,14,o-28,l-28),r.textAlign="center",r.fillStyle="#3a2808",r.font='bold 76px Georgia, "Times New Roman", serif',r.fillText("THE CONCEPT OF RACISM",o/2,128),r.font='italic 40px Georgia, "Times New Roman", serif',r.fillText("Please throw baseballs.",o/2,196)}),Bo=new Ne({map:uu,roughness:.32,metalness:.85});let s=new ee(new li(3.6,.9),Bo);s.position.set(0,kn*.48,xt+Ni/2+.006),nt.add(s)}var LS=new At(Tl,32,16),US=new Ne({color:16775920,map:Zn("leather_c.jpg",{srgb:!0,repeat:[3,1.5]}),roughnessMap:Zn("leather_r.jpg",{repeat:[3,1.5]}),normalMap:Zn("leather_n.jpg",{repeat:[3,1.5]}),normalScale:new ue(.5,.5),roughness:1}),FS=new Ne({color:13115434,roughness:.6}),OS=(()=>{let t=2*Math.sqrt(.21);class n extends qn{getPoint(r,o=new R){let l=r*Math.PI*2;return o.set(.7*Math.cos(l)+.3*Math.cos(3*l),.7*Math.sin(l)-.3*Math.sin(3*l),t*Math.sin(2*l)).multiplyScalar(Tl*1.01)}}return new Pa(new n,160,Tl*.045,5,!0)})(),BS=[new Ne({color:1927994,roughness:.6}),new Ne({color:1184276,roughness:.4}),new Ne({color:14199098,roughness:.3,metalness:.85})],HS=(()=>{let i=[[],[],[]],e=new rt(.3,.085,.01),t=new rt(.05,.044,.008),n=new rt(.27,.014,.012),s=18,r=new Nt,o=new Kt,l=new Kt;for(let a=0;a<s;a++){let c=1-(a+.5)/s*2,h=Math.sqrt(1-c*c),f=a*2.39996,u=new R(Math.cos(f)*h,c,Math.sin(f)*h);o.setFromUnitVectors(new R(0,0,1),u).multiply(l.setFromAxisAngle(new R(0,0,1),Math.random()*Math.PI*2)),r.compose(u.clone().multiplyScalar(.165),o,new R(1,1,1)),i[0].push(e.clone().applyMatrix4(r));for(let d=0;d<4;d++)i[1].push(t.clone().translate(-.105+d*.07,.008,.009).applyMatrix4(r));i[2].push(n.clone().translate(0,-.036,0).applyMatrix4(r))}return i.map(a=>Fs(a))})();function Rg(){return I.evt?.name==="twosandwich"?"sandwich2":I.evt?.name==="sandwich"?"sandwich":I.evt?.name==="egg"?"egg":I.evt?.name==="honey"?"honey":I.evt?.name==="catcher"&&Yi.mode==="ready"?"catcher":I.word==="R"?"r":I.ram?"ram":I.hoops?"hoop":"normal"}function Cg(i){if(i==="egg")return ix();if(i==="honey")return lx();if(i==="catcher")return fx();if(i==="sandwich")return ng(1);if(i==="sandwich2"){let e=ng(2);return e.scale.setScalar(2),e}return i==="r"?Pg():i==="ram"?Ig():i==="hoop"?Dg():wl()}function Ig(){let i=new mt;return HS.forEach((e,t)=>{let n=new ee(e,BS[t]);n.castShadow=t===0,i.add(n)}),i}var zS=(()=>{let i=new rl("R",{font:dl,size:.5,depth:.14,curveSegments:6,bevelEnabled:!0,bevelThickness:.03,bevelSize:.015,bevelSegments:2});return i.center(),i})(),kS=new Ne({color:15986402,roughness:.5,emissive:2754054});function Pg(){let i=new mt,e=new ee(zS,kS);return e.castShadow=!0,i.add(e),i}var Ng=.26,GS=new Ne({roughness:.75,map:ti(512,256,(i,e,t)=>{i.fillStyle="#d4601f",i.fillRect(0,0,e,t),lu(i,e,t,14e3,"rgba(255,190,140,0.12)","rgba(70,20,0,0.2)"),i.strokeStyle="#1b0f08",i.lineWidth=5;let n=s=>{i.beginPath();for(let r=0;r<=64;r++){let[o,l]=s(r/64);r?i.lineTo(o,l):i.moveTo(o,l)}i.stroke()};n(s=>[s*e,t/2]);for(let s of[.25,.75])n(r=>[s*e,r*t]);for(let s of[0,.5,1])for(let r of[-1,1])n(o=>[(s+r*.11*Math.sin(Math.PI*o))*e,o*t])})}),VS=new At(Ng,32,16);function Dg(){let i=new mt,e=new ee(VS,GS);return e.castShadow=!0,i.add(e),i}var WS=new Ne({color:4867120,roughness:.95,emissive:1443342}),qS=new Ne({color:2230280,roughness:.9});function wl(i=!1){let e=new mt,t=new ee(LS,i?WS:US);return t.castShadow=!0,e.add(t,new ee(OS,i?qS:FS)),e}var Gn=new mt,zn={normal:wl(),murky:wl(!0),ram:Ig(),r:Pg(),hoop:Dg()};for(let i in zn)zn[i].traverse(e=>e.castShadow=!1),Gn.add(zn[i]);function _s(){let i=I.call==="racist"?"murky":Rg();for(let e in zn)zn[e].visible=e===i;Gn.scale.setScalar(I.word==="CM"?.55*Dd*2:.55)}sn.add(Gn);Gn.scale.setScalar(.55);var Lg=new R(.5,-.42,-1.6),Ug=new R(.64,-.22,-1.45),Ws=[],Vn=[],xl=[],Bt=i=>document.getElementById(i);function Cl(){Bt("s-throws").textContent=An.throws,Bt("s-hits").textContent=An.hits,Bt("s-demo").textContent=An.demolished,Bt("s-restraint").textContent=An.restraint}function Mu(i,e,t,n=""){let s=document.createElement("div");s.className="pop "+n,s.textContent=i,s.style.left=e+"px",s.style.top=t+"px",Bt("pops").appendChild(s),setTimeout(()=>s.remove(),1200)}function _i(i,e,t=""){let n=on.copy(e).project(sn);Mu(i,(n.x+1)/2*window.innerWidth,(1-n.y)/2*window.innerHeight,t)}function un(i,e,t=2600){let n=Bt("banner");n.querySelector(".big").textContent=i,n.querySelector(".small").textContent=e||"",n.classList.remove("show"),n.offsetWidth,n.classList.add("show"),clearTimeout(un.t),un.t=setTimeout(()=>n.classList.remove("show"),t)}Bt("mute").addEventListener("click",i=>{i.stopPropagation(),Ce.setMuted(!Ce.muted),Bt("mute").textContent=Ce.muted?"SOUND: OFF":"SOUND: ON"});var Eu=new ue(0,.1),vr=new ka,qm=new $n(new R(0,0,1),0);function XS(i){let e=i%2;return e<.8?e/.8:e<1.2?1:1-(e-1.2)/.8}function Fg(i,e){vr.setFromCamera(i,sn);let t=zt.filter(s=>s.alive).map(s=>s.mesh);pn.visible&&I.sunT>.6&&t.push(du);let n=vr.intersectObjects(t,!1)[0];return n?e.copy(n.point):(qm.constant=-(xt+.45),vr.ray.intersectPlane(qm,e)?e:e.copy(vr.ray.direction).multiplyScalar(20).add(vr.ray.origin))}function Og(i){Eu.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1)}Sg.addEventListener("pointerdown",i=>{if(i.preventDefault(),Ce.ensure(),!(I.frozen||I.busy)){if(I.word==="AI")return Mu("AUTOPILOT ENGAGED",i.clientX,i.clientY,"good");if(i.pointerType==="mouse"&&i.button===2)return Tu();i.button!==0&&i.pointerType==="mouse"||(Og(i),!(I.heldAppear<.6)&&(I.charging=!0,I.chargeT=0,document.body.classList.add("charging")))}});window.addEventListener("pointermove",Og);var Bg=()=>{I.charging&&(I.charging=!1,document.body.classList.remove("charging"),yr(I.power))};window.addEventListener("pointerup",Bg);window.addEventListener("pointercancel",Bg);window.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(I.frozen&&(i.key==="Enter"||i.key===" "))return Xd();(i.key==="s"||i.key==="S")&&(Ce.ensure(),Tu())});Bt("shake").addEventListener("pointerdown",i=>{i.stopPropagation(),Ce.ensure()});Bt("shake").addEventListener("click",i=>{i.stopPropagation(),Tu()});Bt("reflect").addEventListener("pointerdown",i=>{i.preventDefault(),Xd()});var pl=Bt("sign");function Su(){let i=Rd[I.call];Bt("pitch-name").textContent=i.name,Bt("fingers").innerHTML=i.tempt?"":"<i></i>".repeat(i.fingers),pl.classList.toggle("tempt",!!i.tempt),pl.classList.remove("flip"),pl.offsetWidth,pl.classList.add("flip"),_s()}function fu(i=!0){if(i&&An.throws>=2&&I.callsSinceOffer>=3&&I.word!=="AI"&&(Math.random()<.35||I.callsSinceOffer>=7))I.call="racist",I.callsSinceOffer=0,Ce.tempt();else{let t;do t=an(wS);while(t===I.call);I.call=t,I.callsSinceOffer++}Su()}function Tu(){if(!(I.charging||I.busy||I.frozen||I.word==="AI"))if(I.call==="racist"){An.restraint++,Cl();let i=pl.getBoundingClientRect();Mu("RESTRAINT +1",i.left+i.width/2,i.top-18,"good"),Ce.restraint(),Ce.cheer(.35,1.4),fn.excite(.45,.5),fu(!1)}else fu(!0)}function yr(i,e){Gn.updateMatrixWorld(!0);let t=Gn.getWorldPosition(new R);if(An.throws++,Cl(),I.heldAppear=0,I.power=0,I.call==="racist")return rT(t,i);let n=e?e.clone():Fg(Eu,new R),{vel:s,brk:r,P:o}=Hg(i,n,t),l=I.word==="RC";l&&s.copy(n).sub(t).normalize().multiplyScalar(Gg);let a=I.word==="CM",c=Rg(),h=Cg(c);a&&h.scale.setScalar(Dd),h.quaternion.random(),h.position.copy(t),nt.add(h);let f=new R().crossVectors(s,Sr).normalize(),u={fastball:f,changeup:f.clone().multiplyScalar(-1),curveball:f.clone().negate(),slider:Sr.clone(),sinker:f.clone().negate().add(Sr).normalize()}[I.call];Ws.push({mesh:h,pos:t,vel:s,live:!0,heater:i>=bd,spinAxis:u,spin:I.call==="changeup"?12:45,spent:0,age:0,t:0,brk:r,pitch:I.call,rest:!1,kind:c,r:({hoop:Ng,sandwich:ig,sandwich2:ig*2,egg:lw,honey:Cw,catcher:qw}[c]||Tl)*(a?Dd:1),dmgMul:c==="sandwich2"?2:1,straight:I.straight,prevCz:1/0,rc:l,prevY:t.y,wasLive:!0,didHit:!1}),yb(Ws[Ws.length-1]),Ce.whoosh(i*(o.speed/SS)),DT(o,i,l),fu(!0)}function Hg(i,e,t){let n=I.straight?{...Rd[I.call],bx:0,by:0}:Rd[I.call],s=e.clone().sub(t),r=s.length()/n.speed,o=new R(s.x,0,s.z).normalize(),l=new R().crossVectors(o,Sr).normalize(),a=n.bx*(n.nx+1)*(n.nx+2)/(r*r),c=n.by*(n.ny+1)*(n.ny+2)/(r*r),h=s.addScaledVector(l,-n.bx).addScaledVector(Sr,-n.by).multiplyScalar(1/r);return I.straight||(h.y+=.5*Oo*r),h.multiplyScalar(.36+.64*i),{vel:h,brk:{T:r,right:l,kx:a,ky:c,nx:n.nx,ny:n.ny},P:n}}var Bs=new R;function bl(i,e,t,n,s,r){let o=En(i.x,n.min.x,n.max.x),l=En(i.y,n.min.y,n.max.y),a=En(i.z,n.min.z,n.max.z),c=i.x-o,h=i.y-l,f=i.z-a,u=c*c+h*h+f*f;if(u>t*t)return null;let d;if(u>1e-10){let _=Math.sqrt(u);Bs.set(c/_,h/_,f/_),d=t-_}else{let _=[[i.x-n.min.x,-1,0,0],[n.max.x-i.x,1,0,0],[n.max.y-i.y,0,1,0],[i.z-n.min.z,0,0,-1],[n.max.z-i.z,0,0,1]].sort((g,v)=>g[0]-v[0])[0];Bs.set(_[1],_[2],_[3]),d=_[0]+t}i.addScaledVector(Bs,d);let m=e.dot(Bs);return m<0&&(e.addScaledVector(Bs,-(1+s)*m),Sn.copy(Bs).multiplyScalar(e.dot(Bs)),e.sub(Sn).multiplyScalar(r).add(Sn)),Bs}function YS(i){for(let e of zt){if(!e.alive)continue;let t=e.mesh.worldToLocal(on.copy(i.pos)),n=i.r;if(Math.abs(t.x)>e.size.x/2+n||Math.abs(t.y)>e.size.y/2+n||Math.abs(t.z)>e.size.z/2+n)continue;let s=n*.8;if(ys(e,t.x,t.y)||ys(e,t.x+s,t.y)||ys(e,t.x-s,t.y)||ys(e,t.x,t.y+s)||ys(e,t.x,t.y-s))return KS(e,i,t.clone()),!0}return!1}function ZS(i){let e=zt[2];if(!e.alive)return;let t=e.mesh.worldToLocal(Sn.copy(i.pos)),n=Math.abs(t.x)<e.size.x/2&&Math.abs(t.y)<e.size.y/2;i.prevCz>0&&t.z<=0&&n&&JS(e),i.prevCz=t.z}function JS(i){let e=i.mesh.getWorldPosition(new R);Ce.swish(),Ce.cheer(.8,2),fn.excite(.9,.8),I.hoops?_i("SWISH! +2",e,"big"):(I.hoops=!0,Ce.buzzer(),un("SWISH!","Now it's basketball.",2600),_s())}function KS(i,e,t){$S(i,e,t),_b(i,e,t)}function $S(i,e,t){e.didHit=!0;let n=e.vel.length(),s=e.vel.clone();e.live=!1;let r=new R(t.x,t.y,i.front),o=i.mesh.localToWorld(r.clone()),l=new R(0,0,1).transformDirection(i.mesh.matrixWorld);e.pos.copy(o).addScaledVector(l,e.r+.03);let a=e.vel.dot(l);if(a<0&&e.vel.addScaledVector(l,-1.35*a),e.vel.multiplyScalar(.55),e.vel.x+=V(-1.5,1.5),e.vel.y+=V(.5,2.5),n<6){Ce.bounce(n);return}if(An.hits++,Cl(),I.word==="C"&&i.ch==="C"&&!e.heater)return NT(i,r,o);let c=(e.heater?2:1)*(e.dmgMul||1)*(Nn("francis")?2:1);if(LT(i,i.hp-c<=0),Qw(o),i.hp-=c,Ce.hit(e.heater),aw(i),Xs(o,7,1),I.shake=Math.max(I.shake,e.heater?.06:.03),i.hp>0){QS(i,r.x,r.y,e.heater?1.35:1),i.tiltZ+=V(-.08,.08)*(e.heater?1.6:1),i.tiltX-=V(.03,.07),i.squash*=.94,i.recoilV-=n*.14,i.wobble=.22,i.flash=1,DS(i),jS(i,o,l,e.heater?12:8),Ce.cheer(.45,1.6),fn.excite(.5,.6);let h=Al()||$g()?" ":{ram:an(["+16 GB!","DDR5!","MORE RAM!"]),r:"R!",hoop:an(["BRICK!","OFF THE RIM!","BOARDS!"]),sandwich:"SPLAT!",sandwich2:"SPLAT!"}[e.kind];_i(h||(e.heater?e.pitch==="fastball"?"HEATER!":"MAX POWER!":an(["CRACK!","THWACK!","DENT!","BONK!"])),o,e.heater?"hot":"")}else zg(i,o,s)}function QS(i,e,t,n){let s=i.front+.004,r=[],o=(u,d,m,_,g,v)=>{let S=m-u,T=_-d,E=Math.hypot(S,T)||1,N=-T/E,P=S/E,M=[u+N*g/2,d+P*g/2],A=[u-N*g/2,d-P*g/2],H=[m+N*v/2,_+P*v/2],F=[m-N*v/2,_-P*v/2];r.push(...M,s,...A,s,...H,s,...A,s,...F,s,...H,s)},l=(u,d,m,_,g)=>{for(let v=0;v<g;v++){m+=V(-.55,.55);let S=V(.1,.22)*n,T=u+Math.cos(m)*S,E=d+Math.sin(m)*S;if(!ys(i,T,E))break;let N=_*.72;o(u,d,T,E,_,N),Math.random()<.3&&N>.012&&l(T,E,m+(Math.random()<.5?-1:1)*V(.6,1.1),N*.8,2),u=T,d=E,_=N}},a=Math.round(V(4,6)*n);for(let u=0;u<a;u++)l(e,t,u/a*Math.PI*2+V(-.4,.4),.055*n,Math.round(V(3,6)));let c=.075*n;for(let u=0;u<10;u++){let d=u/10*Math.PI*2,m=(u+1)/10*Math.PI*2;r.push(e,t,s,e+Math.cos(d)*c,t+Math.sin(d)*c,s,e+Math.cos(m)*c,t+Math.sin(m)*c,s)}let h=new kt;h.setAttribute("position",new ft(r,3));let f=new ee(h,PS);i.mesh.add(f),i.cracks.push(f)}function jS(i,e,t,n){for(let s=0;s<n;s++){let r=new ee(bg,i.chunkMat),o=V(.04,.085);r.scale.set(o*V(.7,1.3),o*V(.7,1.3),o*V(.7,1.3)),r.position.copy(e),r.quaternion.setFromEuler(new gi(V(0,6),V(0,6),V(0,6))),r.castShadow=!0,nt.add(r);let l=t.clone().multiplyScalar(V(1.5,4.5)).add(new R(V(-2.5,2.5),V(1,4),V(-1,1)));Vn.push({mesh:r,vel:l,ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(15),r:o,life:V(4,7),kind:"chip",sleeping:!1,baseScale:r.scale.clone()})}}function Id(i,e,t,n=.4,s=.32){let r=new oi(new Qn({map:Ho,color:e,transparent:!0,opacity:n,depthWrite:!1}));r.position.copy(i),r.scale.setScalar(t),nt.add(r),xl.push({sp:r,vel:new R,life:0,max:s,grow:-t*.7,base:t,op:n})}function Xs(i,e,t,n=13218959){for(let s=0;s<e;s++){let r=new oi(new Qn({map:Ho,color:n,transparent:!0,opacity:.5,depthWrite:!1}));r.position.copy(i).add(new R(V(-.15,.15),V(-.15,.15),V(0,.2))),r.scale.setScalar(.3*t),nt.add(r),xl.push({sp:r,vel:new R(V(-1,1),V(.3,1.4),V(-.3,1)).multiplyScalar(t),life:0,max:V(.7,1.1),grow:V(1.2,1.8)*t})}}function zg(i,e,t){i.alive=!1,i.mesh.visible=!1,i.mesh.updateMatrixWorld(!0);let n=i.mesh.getWorldQuaternion(new Kt);for(let s of i.samples){let r=new ee(bg,i.chunkMat);r.scale.copy(s.scale).multiplyScalar(I.wordScale),r.quaternion.copy(n).multiply(s.q),r.position.copy(s.p).applyMatrix4(i.mesh.matrixWorld),r.castShadow=!0,r.receiveShadow=!0,nt.add(r);let o=r.position.clone().sub(e),l=o.length();o.normalize();let a=o.multiplyScalar(V(2,7)*(1.4-Math.min(l,1.4)*.5)).addScaledVector(t,.16).add(new R(0,V(1.5,4.5),0)),c={mesh:r,vel:a,ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(V(4,12)),r:(s.scale.x+s.scale.y+s.scale.z)/3,kind:"chunk",letter:i,smp:s,sleeping:!1};Vn.push(c),i.chunks.push(c)}Xs(e,16,1.8),Ce.shatter(),Ce.cheer(1,2.6),fn.excite(1,1.5),I.shake=Math.max(I.shake,.14),_i("SHATTERED!",e,"big"),Yd(),zt.every(s=>!s.alive)&&eT()}function eT(){An.demolished++,Cl(),I.phase="demolished",I.phaseT=0,fn.excite(1.6,3.5),setTimeout(()=>{Ce.organ(),Ce.cheer(1.5,3.5)},250),I.shake=.25,un("DEMOLISHED!",An.demolished===1?"You knocked down the concept of racism.":`That's ${An.demolished} times now.`,3e3)}function tT(){I.phase="rebuilding",I.phaseT=0,Ce.rebuild();for(let i of zt)for(let e of i.chunks)e.sleeping=!0,e.rebuild={from:e.mesh.position.clone(),fromQ:e.mesh.quaternion.clone(),t:-V(0,.6)-i.index*.07,dur:V(1,1.35)}}function nT(){for(let i of zt){for(let e of i.chunks)nt.remove(e.mesh),Vn.splice(Vn.indexOf(e),1);qd(i),i.flash=1,i.wobble=.3}I.phase="play",Yd(),_i("IT'S BACK.",new R(0,kn+Eg+2.6,xt),"big"),un("It keeps coming back.","Keep throwing.",2800)}var iT=["It came right back at you.","That only made it bigger.","It fed on that one."],sT=["Throwing racism at racism only makes more of it.","You can't knock it down by becoming it.","The promise was a lie. Next time, shake it off."],Xm=(i,e,t,n,s)=>s.set((1-n)*(1-n)*i.x+2*(1-n)*n*e.x+n*n*t.x,(1-n)*(1-n)*i.y+2*(1-n)*n*e.y+n*n*t.y,(1-n)*(1-n)*i.z+2*(1-n)*n*e.z+n*n*t.z);function rT(i){I.busy=!0,I.heldAppear=-10;let e=wl(!0);e.position.copy(i),nt.add(e),Jn.updateMatrixWorld(!0);let t=Jn.localToWorld(new R(0,.85,0)),n=i.clone().lerp(t,.5).add(new R(V(-3,3),3,0));I.tempt={mesh:e,stage:"out",t:0,from:i.clone(),ctrl:n,to:t},Ce.whoosh(.8),Ce.temptThrow()}function oT(i){let e=I.tempt;if(!e)return;e.t+=i;let t=e.mesh;if(e.stage==="out"){let n=Math.min(e.t/.65,1);Xm(e.from,e.ctrl,e.to,n*n,t.position),t.rotateY(i*30),Id(t.position,2759956,.35,.55,.6),n>=1&&(t.visible=!1,aT(e.to),Object.assign(e,{stage:"inside",t:0}))}else if(e.stage==="inside"){if(e.t>.55){sn.updateMatrixWorld(!0);let n=sn.localToWorld(new R(0,0,-.45)),s=e.to.clone().lerp(n,.5).add(new R(V(-1,1)>0?4:-4,2.2,0));Object.assign(e,{stage:"back",t:0,from:e.to.clone(),ctrl:s,to:n}),t.visible=!0,t.scale.setScalar(1.6),Ce.whoosh(1)}}else if(e.stage==="back"){let n=Math.min(e.t/.75,1);Xm(e.from,e.ctrl,e.to,n*n*n,t.position),t.scale.setScalar(1.6+n*.8),t.rotateX(i*25),Id(t.position,2759956,.5,.55,.6),n>=1&&(nt.remove(t),I.tempt=null,lT())}}function aT(i){I.maxHp=Math.min(I.maxHp+1,7),I.wordScaleGoal=Math.min(I.wordScaleGoal*1.13,1.55);for(let e of zt){for(let t of e.chunks){nt.remove(t.mesh);let n=Vn.indexOf(t);n>=0&&Vn.splice(n,1)}qd(e),e.feed=1.6,e.wobble=.15}I.phase="play",Yd(),I.feedPulse=.9,I.hush=9,fn.level=0,fn.hold=0,Ce.silenceCrowd(9),Ce.feed(),Xs(i,14,2,2760728),I.shake=Math.max(I.shake,.12),rp(!1),_i("IT GREW.",i.clone().add(new R(0,2.2*I.wordScaleGoal,0)),"dark")}function lT(){Ce.glass(),I.shake=.3;let i=Bt("crack"),e=Math.min(window.devicePixelRatio||1,2),t=window.innerWidth,n=window.innerHeight;i.width=t*e,i.height=n*e;let s=i.getContext("2d");s.scale(e,e);let r=t*V(.4,.6),o=n*V(.42,.58),l=Math.hypot(t,n),a=[16,46,95,170,280,430,640,950,1400].filter(u=>u<l*1.1),c=15,h=[];for(let u=0;u<c;u++){let d=u/c*Math.PI*2+V(-.14,.14);h.push(a.map(m=>[r+Math.cos(d+V(-.06,.06))*m*V(.85,1.15),o+Math.sin(d+V(-.06,.06))*m*V(.85,1.15)]))}let f=u=>{for(let[d,m]of[[3.2,"rgba(0,0,0,0.35)"],[1.2,"rgba(255,255,255,0.85)"]])s.lineWidth=d,s.strokeStyle=m,s.beginPath(),u.forEach(([_,g],v)=>v?s.lineTo(_,g):s.moveTo(_,g)),s.stroke()};s.lineCap=s.lineJoin="round",s.fillStyle="rgba(255,255,255,0.18)",s.beginPath(),s.arc(r,o,22,0,Math.PI*2),s.fill(),h.forEach(u=>f([[r,o],...u.slice(0,Math.floor(V(4,u.length+1)))]));for(let u=1;u<Math.min(6,a.length);u++)for(let d=0;d<c;d++){if(Math.random()<.3)continue;let m=h[d][u],_=h[(d+1)%c][u];f([m,[(m[0]+_[0])/2+V(-8,8),(m[1]+_[1])/2+V(-8,8)],_])}i.classList.add("show"),setTimeout(cT,380)}function cT(){I.frozen=!0,I.frozenAt=performance.now(),I.charging=!1,document.body.classList.remove("charging"),ni.intensity=1.1,Bt("reflect-head").textContent=an(iT),Bt("reflect-body").textContent=an(sT),Bt("reflect").classList.add("show"),document.body.classList.add("frozen")}function Xd(){!I.frozen||performance.now()-I.frozenAt<900||(I.frozen=!1,I.busy=!1,Bt("reflect").classList.remove("show"),Bt("crack").classList.remove("show"),document.body.classList.remove("frozen"),I.heldAppear=0,fu(!1))}var pn=new mt,Pd=6,hT=new Ze(16765498),uT=new Ze(16730652),du,ks,Nd=new mt;{let e=(f,u={})=>new bi({color:f,fog:!1,...u});du=new ee(new At(6,40,24),e(16765498)),pn.add(du);let t=e(16755999,{side:xn});for(let f=0;f<18;f++){let u=f/18*Math.PI*2,d=new Xn;d.moveTo(-1,0),d.lineTo(1,0),d.lineTo(0,f%2?3:4.6),d.closePath();let m=new ee(new cs(d),t);m.rotation.z=u-Math.PI/2,m.position.set(Math.cos(u)*(6+.2),Math.sin(u)*(6+.2),-.6),Nd.add(m)}pn.add(Nd);let n=e(789522),s=new Xn;s.moveTo(-1.75,.8),s.lineTo(1.75,.8),s.bezierCurveTo(1.75,-.6,1.05,-1.35,0,-1.35),s.bezierCurveTo(-1.05,-1.35,-1.75,-.6,-1.75,.8);let r=new cs(s,16),o=new Xn;o.moveTo(-.9,.5),o.lineTo(-.45,.5),o.lineTo(-1.05,-.5),o.lineTo(-1.35,-.5),o.closePath();let l=e(16777215,{transparent:!0,opacity:.55});for(let f of[-1,1]){let u=new ee(r,n);u.position.set(f*1.95,.9,6+.05),pn.add(u);let d=new ee(new cs(o),l);d.position.set(f*1.95,.9,6+.07),pn.add(d)}let a=new ee(new rt(8.2,.42,.05),n);a.position.set(0,1.72,6+.05),pn.add(a);let c=Math.PI*.75;ks=new ee(new Yn(2.1,.24,8,32,c),n),ks.rotation.z=-Math.PI/2-c/2,ks.position.set(0,.2,6+.02),pn.add(ks);let h=new oi(new Qn({map:Ho,color:16769674,transparent:!0,opacity:.9,blending:zi,depthWrite:!1,fog:!1}));h.scale.set(48,48,1),h.position.z=-2,pn.add(h),pn.position.set(0,-30,xt-75),pn.visible=!1,nt.add(pn)}I.sunT=0;I.sunUp=!1;I.ram=!1;var fT=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);function Yd(){let i=zt.filter(s=>s.alive).map(s=>s.ch).join(""),e=I.word;I.word=i,i==="CIS"&&e!=="CIS"&&(Ce.ramOn(),un("CIS","Every pitch flies straight now.",2400)),I.straight=i==="CIS",i==="R"&&e!=="R"&&(Ce.ramOn(),un("R","Your ball is an R now.",2400)),i!==e&&($m[e]?.exit?.(),$m[i]?.enter?.(),_s());let t=i==="RA";if(t&&!I.sunUp){I.sunUp=!0,I.sunT=0,I.shake=Math.max(I.shake,.22),Ce.sunrise(),Ce.cheer(1.4,3),fn.excite(1.4,2.5);let s=Bt("flash");s.classList.remove("go"),s.offsetWidth,s.classList.add("go"),un("RA!","The sun god rises.",2800)}else!t&&I.sunUp&&(I.sunUp=!1);let n=i==="RAM";n!==I.ram&&(I.ram=n,n&&(Ce.ramOn(),un("RAM","Now throwing: memory.",2400)),_s())}function dT(i){I.sunUp?I.sunT=Math.min(1,I.sunT+i/.85):I.sunT=Math.max(0,I.sunT-i/1.8);let e=I.sunUp?fT(I.sunT):Zi(I.sunT),t=En(e,0,1);pn.visible=I.sunT>0,pn.visible&&(pn.position.y=-30+e*58,pn.lookAt(sn.position),Nd.rotation.z+=i*.5),I.sunAnger=Math.max(0,(I.sunAnger||0)-i/9);let n=Math.min(1,I.sunAnger*3);du.material.color.copy(hT).lerp(uT,n);let s=Math.PI*.75;n>.5?(ks.rotation.z=Math.PI/2-s/2,ks.position.y=-2.7):(ks.rotation.z=-Math.PI/2-s/2,ks.position.y=.2);let r=Tg.material.uniforms;for(let o of["top","mid","glow"])r[o].value.copy(km[o]).lerp(Gm[o],t);nt.fog.color.copy(km.fog).lerp(Gm.fog,t),wg.material.opacity=.7*(1-t),ni.intensity=3+t*1,_u.intensity=.45+t*.9}function pT(i){if(i.pos.distanceTo(pn.position)>Pd+i.r)return;let t=Sn.copy(i.pos).sub(pn.position).normalize();i.pos.copy(pn.position).addScaledVector(t,Pd+i.r+.01);let n=i.vel.dot(t);n<0&&i.vel.addScaledVector(t,-1.4*n),i.live=!1,i.didHit=!0,!I.plague&&(I.sunAnger=1,Ce.sunHit(),_i("YOU HIT RA.",pn.position,"dark"),setTimeout(xT,700))}var wu=520,Po=new Hi(new nn(.055,.24,3,6).rotateX(Math.PI/2),new Ne({color:6117922,roughness:.7}),wu),mT=new li(.26,.09).rotateX(-Math.PI/2).translate(.13,.03,-.02),Hs=new Hi(mT,new Ne({color:14208928,transparent:!0,opacity:.6,side:xn,depthWrite:!1}),wu*2);for(let i of[Po,Hs])i.frustumCulled=!1,i.visible=!1,nt.add(i);var kg=Array.from({length:wu},()=>({p:new R,v:new R,off:new R,delay:0,phase:V(0,6.28),flap:V(38,55)})),Pi=new Nt,eu=new Kt,gd=new R,Ym=new Kt,Zm=new R(0,0,1),ul=new R,xd=new R,gT='<svg viewBox="0 0 64 40" width="64" height="40"><g fill="none" stroke="#2c2a12" stroke-width="2.2" stroke-linecap="round"><path d="M22 24 L11 8 L3 31"/><path d="M27 25 L21 37"/><path d="M35 25 L39 37"/><path d="M52 13 Q58 3 63 5"/><path d="M52 13 Q61 9 63 14"/></g><ellipse cx="31" cy="21" rx="20" ry="7" fill="#6f6a2c"/><ellipse cx="51" cy="16" rx="7" ry="6" fill="#5c5823"/><circle cx="54" cy="14" r="1.9" fill="#111"/><path d="M13 17 Q31 2 47 14 Q30 11 13 17Z" fill="rgba(225,215,165,.6)" stroke="#5c5823"/></svg>';function xT(){I.plague={t:0,landed:0,nextLand:1.6};for(let i of kg)i.p.copy(pn.position).add(on.randomDirection().multiplyScalar(Pd*V(.6,1))),i.v.set(0,0,0),i.off.set(V(-2.2,2.2),V(-1.2,1.2),-V(1.3,4.5)),i.delay=V(0,1.1);Po.visible=Hs.visible=!0,Ce.swarm(10),fn.excite(1.3,6),un("LOCUSTS!","Never hit the sun god.",3200)}function vT(i){let e=I.plague;if(!e)return;e.t+=i;let t=e.t>8;sn.updateMatrixWorld(!0);for(let n=0;n<wu;n++){let s=kg[n];if(e.t<s.delay){Pi.makeScale(0,0,0),Po.setMatrixAt(n,Pi),Hs.setMatrixAt(n*2,Pi),Hs.setMatrixAt(n*2+1,Pi);continue}t?xd.copy(s.p).add(on.set(Math.sin(s.phase)*20,30,-20)):(on.copy(s.off),on.x+=Math.sin(e.t*3+s.phase)*.35,on.y+=Math.cos(e.t*2.6+s.phase)*.25,xd.copy(sn.localToWorld(on)));let r=s.p.distanceTo(sn.position),o=r>6?46:9;ul.copy(xd).sub(s.p).normalize().multiplyScalar(o),ul.x+=V(-6,6),ul.y+=V(-6,6),ul.z+=V(-6,6),s.v.lerp(ul,1-Math.exp(-(r>6?3:6)*i)),s.p.addScaledVector(s.v,i);let l=En(r/9,.4,5);eu.setFromRotationMatrix(Pi.lookAt(s.p,Sn.copy(s.p).add(s.v),Sr)),Pi.compose(s.p,eu,gd.setScalar(l)),Po.setMatrixAt(n,Pi);let a=Math.sin(e.t*s.flap+s.phase)*.9;Pi.compose(s.p,Mr.copy(eu).multiply(Ym.setFromAxisAngle(Zm,a)),gd.setScalar(l)),Hs.setMatrixAt(n*2,Pi),Pi.compose(s.p,Mr.copy(eu).multiply(Ym.setFromAxisAngle(Zm,Math.PI-a)),gd.setScalar(l)),Hs.setMatrixAt(n*2+1,Pi)}if(Po.instanceMatrix.needsUpdate=!0,Hs.instanceMatrix.needsUpdate=!0,!t&&e.t>e.nextLand&&e.landed<70){e.nextLand=e.t+V(.03,.09),e.landed++;let n=document.createElement("div");n.className="bug",n.innerHTML=gT,n.style.left=V(-2,98)+"vw",n.style.top=V(-2,96)+"vh",n.style.setProperty("--r",V(0,360)+"deg"),n.style.setProperty("--s",V(.8,1.8)),n.style.animationDelay="0s, "+V(0,.4)+"s",Bt("bugs").appendChild(n),Ce.tick(),I.shake=Math.max(I.shake,.03)}if(e.t>1.6&&!t&&(I.shake=Math.max(I.shake,.02)),t&&!e.left){e.left=!0;for(let n of Bt("bugs").children)n.style.setProperty("--dx",V(-60,60)+"vw"),n.style.setProperty("--dy",-V(40,90)+"vh"),n.classList.add("off");setTimeout(()=>Bt("bugs").innerHTML="",1400)}e.t>11&&(I.plague=null,Po.visible=Hs.visible=!1)}var Gg=11,Dd=.15,qs=()=>new R,vs=()=>Ce.ramOn(),qi=(i,e)=>Bt(i).classList.toggle("on",e),Vg=170,vl=new kt;vl.setAttribute("position",new cn(new Float32Array(Vg*3),3));var bu=new sr(vl,new Cs({map:Ho,color:10354628,size:8,sizeAttenuation:!1,transparent:!0,opacity:1,depthWrite:!1,blending:zi}));bu.frustumCulled=!1;bu.visible=!1;nt.add(bu);var vd=qs(),yd=qs(),fl=qs();function yT(){let i=I.word==="AIM"&&!I.busy&&!I.frozen&&I.call!=="racist"&&I.heldAppear>.9;if(bu.visible=i,!i)return;Gn.updateMatrixWorld(!0),Gn.getWorldPosition(vd),Fg(Eu,yd);let{vel:e,brk:t}=Hg(I.charging?I.power:1,yd,vd);fl.copy(e);let n=vd.clone(),s=vl.attributes.position.array,r=0,o=0,l=.005;for(;r<Vg;r++){s[r*3]=n.x,s[r*3+1]=n.y,s[r*3+2]=n.z;for(let a=0;a<2;a++)o+=l,fl.y-=Oo*l,fl.addScaledVector(t.right,t.kx*Math.pow(Math.min(o/t.T,1.8),t.nx)*l),fl.y+=t.ky*Math.pow(Math.min(o/t.T,1.8),t.ny)*l,n.addScaledVector(fl,l);if(n.y<0||n.z<yd.z-.05){r++;break}}vl.setDrawRange(0,r),vl.attributes.position.needsUpdate=!0}var Jm=new $n(new R(0,0,1),0),_T=qs();function MT(i){return Jm.constant=-(xt+.45),i.pos.z<xt+.7?null:(vr.setFromCamera(Eu,sn),vr.ray.intersectPlane(Jm,_T))}var Qt=new mt;Qt.ready=!1;Qt.k=0;var zs=.5,Wg=new On;{let i=new Ne({color:14702108,roughness:.4,metalness:.6}),e=new Ne({color:16053488,roughness:.3}),t=new Ne({color:13115434,roughness:.5}),n=new Ne({color:5593958,roughness:.5,metalness:.6}),s=new ee(new Yn(zs,.035,8,40).rotateX(Math.PI/2),i);s.castShadow=!0;let r=new ee(new rt(1.9,1.25,.06),e);r.position.set(0,.45,-.62),r.castShadow=!0;let o=(u,d,m,_)=>{let g=new ee(new rt(u,d,.02),t);g.position.set(m,_,-.585),Qt.add(g)};o(.62,.04,0,.42),o(.62,.04,0,.06),o(.04,.4,-.29,.24),o(.04,.4,.29,.24);let l=new ee(new rt(.1,.05,.6),i);l.position.set(0,0,-.31);let a=new ee(new Ht(.07,.07,1,10),n);a.name="pole";let c=[];for(let u=0;u<14;u++){let d=u/14*Math.PI*2,m=(u+1.5)/14*Math.PI*2;c.push(Math.cos(d)*zs,0,Math.sin(d)*zs,Math.cos(m)*.3,-.5,Math.sin(m)*.3),c.push(Math.cos(m)*zs,0,Math.sin(m)*zs,Math.cos(d+.3)*.3,-.5,Math.sin(d+.3)*.3)}let h=new kt;h.setAttribute("position",new ft(c,3));let f=new io(h,new ir({color:16777215,transparent:!0,opacity:.85}));f.name="net",Qt.add(s,r,l,a,f),Qt.visible=!1,nt.add(Qt)}var Zd=i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375,Ld=qs();function ET(){let i=(zt[1].rest.x+zt[2].rest.x)/2*I.wordScaleGoal;Ld.set(i,kn+4.3,xt+.5);let e=Qt.getObjectByName("pole"),t=-.175,n=kn-Ld.y;e.scale.y=t-n,e.position.set(0,(t+n)/2,-.72)}function ST(i){let e=I.word==="RIM";if(Qt.k=En(Qt.k+(e?i/.9:-i/.7),0,1),Qt.visible=Qt.k>0,Qt.ready=e&&Qt.k>=1,!Qt.visible)return;let t=e?1-Zd(Qt.k):1-Zi(Qt.k);Qt.position.copy(Ld).add(on.set(0,t*24,0));let n=Qt.getObjectByName("net");Qt.netSwish=Math.max(0,(Qt.netSwish||0)-i*2.5),n.scale.y=1+Math.sin(Qt.netSwish*18)*.25*Qt.netSwish,Wg.setFromCenterAndSize(on.copy(Qt.position).add(Sn.set(0,.45,-.62)),Sn.set(1.9,1.25,.06))}function TT(i){let e=Qt.position;bl(i.pos,i.vel,i.r,Wg,.55,.9)&&(i.live&&_i("OFF THE GLASS!",i.pos),i.live=!1,i.didHit=!0,i.touched=!0);let t=i.pos.x-e.x,n=i.pos.z-e.z,s=Math.hypot(t,n);if(s>1e-4){let r=on.set(e.x+t/s*zs,e.y,e.z+n/s*zs),o=i.pos.distanceTo(r);if(o<i.r+.035){let l=Sn.copy(i.pos).sub(r).divideScalar(o||1);i.pos.copy(r).addScaledVector(l,i.r+.036);let a=i.vel.dot(l);a<0&&(i.vel.addScaledVector(l,-1.6*a),-a>1&&Ce.clank()),i.live=!1,i.didHit=!0,i.touched=!0}}i.prevY>e.y&&i.pos.y<=e.y&&s<zs-i.r*.5&&(I.points=(I.points||0)+2,Qt.netSwish=1,Ce.swish(),Ce.cheer(.9,2),fn.excite(1,.8),_i(i.touched?`BUCKET! ${I.points} PTS`:`NOTHING BUT NET! ${I.points} PTS`,e,"big"),i.didHit=!0,i.touched=!0),i.prevY=i.pos.y}var Ud=1600,pu=new kt;{let i=new Float32Array(Ud*3);for(let e=0;e<Ud;e++)i.set([V(-24,24),V(0,18),V(xt-24,xt+30)],e*3);pu.setAttribute("position",new cn(i,3))}var Do=new sr(pu,new Cs({map:Ho,color:16777215,size:.16,transparent:!0,opacity:0,depthWrite:!1}));Do.frustumCulled=!1;Do.visible=!1;nt.add(Do);function wT(i){if(I.acK=En((I.acK||0)+(I.word==="AC"?i/2.5:-i/1.5),0,1),Do.visible=I.acK>.01,Do.material.opacity=.9*I.acK,Bt("frost").style.opacity=(I.acK*.95).toFixed(3),!Do.visible)return;let e=pu.attributes.position.array;for(let t=0;t<Ud;t++)e[t*3+1]-=(1+t%7*.18)*i,e[t*3]+=Math.sin(I.t*.8+t)*.4*i,e[t*3+1]<0&&(e[t*3+1]=18);pu.attributes.position.needsUpdate=!0,I.word==="AC"&&(I.breathT=(I.breathT||0)+i,I.breathT>3.2&&(I.breathT=0,sn.updateMatrixWorld(!0),Xs(sn.localToWorld(qs().set(0,-.32,-.9)),4,.45,15266559)))}var bT=["Here's the windup... and the {p}!","Set, and a {p} on the way.","The {p}... here it comes.","Checks the sign: {p}."],AT=["Right on the screws! The {l} is rattled.","Smacked the {l}! What a pitch.","Square on the {l}, and it's wobbling, folks."],RT=["The {l} is GONE! I have never seen anything like it.","Down goes the {l}! Down goes the {l}!","Folks, the {l} has left the building."],CT=["Way outside. Ball one.","In the dirt, and the plinth takes another one.","High and wide. The crowd groans.","Just missed! So close."];function Jd(i){if(I.word!=="AM")return;let e=Bt("radio-text");e.textContent=i,e.classList.remove("type"),e.offsetWidth,e.classList.add("type")}var Km=4198400;function Au(...i){if(I.word!=="ASM")return;let e=Bt("asm-lines");for(let t of i){let n=document.createElement("div");n.textContent="0x"+Km.toString(16).toUpperCase().padStart(8,"0")+"  "+t,Km+=Math.floor(V(2,7)),e.appendChild(n)}for(;e.children.length>16;)e.firstChild.remove()}var IT=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5],PT="CDEFGABCDEFGABC";function NT(i,e,t){let n=En(Math.round((e.y+i.size.y/2)/i.size.y*14),0,14);Ce.note(IT[n]),i.flash=.6,i.wobble=.12,_i(PT[n]+(n>=7?"'":""),t,"good")}var Lo=new Ha(16773328,0,40,.22,.6,0);Lo.position.set(0,16,xt+6);nt.add(Lo,Lo.target);function DT(i,e,t){t&&(Ce.rcWhine(),Mu("STEER IT!",window.innerWidth/2,window.innerHeight*.6,"good")),Jd(an(bT).replaceAll("{p}",i.name.toLowerCase())),Au(`mov   eax, ${Math.round(e*100)}        ; power`,`call  throw_${I.call}`)}function LT(i,e){Jd(an(e?RT:AT).replaceAll("{l}",i.ch)),Au(e?`call  shatter          ; ${i.ch} is gone`:`dec   byte [${i.ch}.hp]`)}function UT(){Jd(an(CT)),Au("jmp   .miss")}var $m={AIM:{enter:()=>(vs(),un("AIM","Aim assist enabled.",2400))},RC:{enter:()=>(vs(),un("RC","Remote control. Steer it in flight.",2400))},AI:{enter:()=>{vs(),un("AI","Sit back. It's got this.",2600),I.autoT=-1.5,I.call="fastball",Su()}},CM:{enter:()=>(vs(),un("CM","The ball is one centimeter now.",2400))},RIM:{enter:()=>{ET(),vs(),un("RIM","Hoop incoming.",2200),setTimeout(()=>Ce.bounce(9,!0),450)}},AC:{enter:()=>{vs(),un("AC","Someone cranked the air conditioning.",2600),Ce.drone("ac",!0)},exit:()=>Ce.drone("ac",!1)},AM:{enter:()=>{Ce.setRadio(!0),un("AM","Now on AM radio.",2400),qi("radio",!0),Bt("radio-text").textContent="...and we're back, live from the ballpark."},exit:()=>{Ce.setRadio(!1),qi("radio",!1)}},ASM:{enter:()=>{vs(),document.body.classList.add("asm"),qi("asm",!0),Bt("asm-lines").innerHTML="",Au("section .text","global  _start","_start:","call  load_racism","cmp   [letters], 3"),un("ASM","Compiling to assembly.",2400)},exit:()=>{document.body.classList.remove("asm"),qi("asm",!1)}},RACI:{enter:()=>{vs(),un("RACI","Let's align on ownership.",2400),qi("raci",!0)},exit:()=>qi("raci",!1)},ISM:{enter:()=>{Ce.sadTrombone(),qi("bubble",!0)},exit:()=>qi("bubble",!1)},I:{enter:()=>{for(let i of fn.meshes)i.visible=!1;Ce.silenceCrowd(1e5),Ce.drone("wind",!0),qi("alone",!0)},exit:()=>{for(let i of fn.meshes)i.visible=!0;Ce.restoreCrowd(),Ce.drone("wind",!1),qi("alone",!1)}},C:{enter:()=>(vs(),un("C","Play it softly.",2400))}};function FT(i){let e=I.word;if(yT(),ST(i),wT(i),e==="AI"&&!I.busy&&!I.frozen&&I.phase==="play"){I.autoT+=i;let r=zt.filter(o=>o.alive);if(I.autoT>1.3&&r.length){I.autoT=0;let o=an(r),l=an(o.samples);I.call="fastball",I.heldAppear=1,yr(1,o.mesh.localToWorld(qs().set(l.p.x,l.p.y,o.front)))}}let t=e==="ISM",n=zt.filter(r=>r.alive),s=n.reduce((r,o)=>r+o.rest.x,0)/Math.max(n.length,1);for(let r of zt){let o=1-Math.exp(-3*i);r.mScale=(r.mScale??1)+((t?.55:1)-(r.mScale??1))*o,r.mOff=(r.mOff||0)+((t?(s-r.rest.x)*.45:0)-(r.mOff||0))*o,r.blush=(r.blush||0)+((t?1:0)-(r.blush||0))*o}if(t){let r=Jn.localToWorld(qs().set(s,1.6,0)).project(sn),o=Bt("bubble");o.style.left=(r.x+1)/2*window.innerWidth+"px",o.style.top=(1-r.y)/2*window.innerHeight+"px"}I.iK=En((I.iK||0)+(e==="I"?i/2:-i/1),0,1),I.iK>0?(ni.intensity*=1-.75*I.iK,_u.intensity*=1-.7*I.iK,Lo.intensity=3.2*I.iK,zt[3].mesh.getWorldPosition(Lo.target.position)):Lo.intensity=0}var Uo={sandwich:{title:"SANDWICH MODE",sub:"",dur:25},twosandwich:{title:"TWO SANDWICHES MODE",sub:"",dur:25},francis:{title:"DISCOUNT FRANCIS",sub:"Who knows.",dur:22},mayor:{title:"I LOVE YOU MAYOR STINGRAY",sub:"We all love him.",dur:22},wouter:{title:"WOUTER DE BACKER",sub:"He hates his name.",dur:40}};I.evt=null;I.evtNext=V(30,45);I.evtLast=null;var Nn=i=>I.evt?.name===i;function qg(i,e={}){I.evt&&Il();let t=Uo[i];I.evt={name:i,t:0,dur:t.dur,...e},I.evtLast=i,un(t.title,t.sub,2800),Bt("evt-name").textContent=t.title,Bt("evt").classList.add("on"),Ms[i].enter(),_s()}function Il(){let i=I.evt;i&&(I.evt=null,Ms[i.name].exit(),Bt("evt").classList.remove("on"),I.evtNext=V(40,75),_s())}function OT(i){if(I.frozen||I.busy)return;let e=I.evt;e?(e.t+=i,Bt("evt-time").textContent=Math.max(0,Math.ceil(e.dur-e.t)),e.t>=e.dur&&Il()):(I.evtNext-=i,I.evtNext<=0&&qg(an(Object.keys(Uo).filter(t=>t!==I.evtLast&&(!Uo[t].ok||Uo[t].ok())))));for(let t in Ms)Ms[t].update?.(i)}var wr=new Xn;wr.moveTo(-.2,-.19);wr.lineTo(.2,-.19);wr.lineTo(.2,.06);wr.bezierCurveTo(.26,.2,.12,.25,0,.23);wr.bezierCurveTo(-.12,.25,-.26,.2,-.2,.06);wr.closePath();var Qm=new as(wr,{depth:.045,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2,curveSegments:10}).rotateX(-Math.PI/2).translate(0,-.0225,.02),jm=[new Ne({color:15783578,roughness:.95}),new Ne({color:11562284,roughness:.8})],Kd=(i,e,t)=>{let n=new Xn;for(let s=0;s<=72;s++){let r=s/72*Math.PI*2,o=i+Math.sin(r*e)*t;s?n.lineTo(Math.cos(r)*o,Math.sin(r)*o):n.moveTo(Math.cos(r)*o,Math.sin(r)*o)}return new as(n,{depth:.01,bevelEnabled:!1}).rotateX(-Math.PI/2)},BT=Kd(.25,14,.025),HT=Kd(.21,7,.012),zT=new rt(.36,.014,.36),eg=new Ht(.085,.085,.022,20),kT=new Ne({color:6993983,roughness:.7}),GT=new Ne({color:15307166,roughness:.6}),VT=new Ne({color:16041008,roughness:.5}),tg=new Ne({color:14236203,roughness:.4});function ng(i=1){let e=new mt,t=0,n=(s,r,o,l=0,a=0,c=0)=>{let h=new ee(s,r);return h.position.set(a,t+o/2,c),h.rotation.y=l,h.castShadow=!0,e.add(h),h};n(Qm,jm,.069),t+=.069;for(let s=0;s<i;s++)n(zT,VT,.014,Math.PI/4),t+=.014,n(HT,GT,.01,V(0,6)),t+=.01,n(BT,kT,.01,V(0,6)),t+=.01,n(eg,tg,.022,0,.08,.03),n(eg,tg,.022,0,-.08,-.04),t+=.022,n(Qm,jm,.069),t+=.069;for(let s of e.children)s.position.y-=t/2;return e}var ig=.22;for(let i of["sandwich","sandwich2"])zn[i]=Cg(i),zn[i].scale.setScalar(i==="sandwich2"?1.15:.85),zn[i].traverse(e=>e.castShadow=!1),zn[i].visible=!1,Gn.add(zn[i]);var sg=["and friends to eat eggs said","festival egg said the life continue to","eat egg age of only the","reincarnation hopes the child to","eat 1sixty longevity"];function rg(i,e){let t=on.copy(e).project(sn),n=document.createElement("div");n.className="pop wrap",n.textContent=i,n.style.left=En((t.x+1)/2*window.innerWidth,120,window.innerWidth-120)+"px",n.style.top=En((1-t.y)/2*window.innerHeight,80,window.innerHeight-160)+"px",Bt("pops").appendChild(n),setTimeout(()=>n.remove(),2600)}function WT(i){i.splatted=!0,i.rest=!0,i.mesh.visible=!1,i.mesh.updateMatrixWorld(!0);let e=i.kind==="sandwich2",t=new R,n=new Kt,s=new R;for(let o of i.mesh.children){o.matrixWorld.decompose(t,n,s);let l=new ee(o.geometry,o.material);l.position.copy(t),l.quaternion.copy(n),l.scale.copy(s),l.castShadow=!0,nt.add(l),o.geometry.boundingBox||o.geometry.computeBoundingBox();let a=(o.geometry.boundingBox.max.y-o.geometry.boundingBox.min.y)/2,c=i.vel.clone().multiplyScalar(.35).add(new R(V(-2.5,2.5),V(1.5,4.5),V(-2,2)).multiplyScalar(e?1.5:1));Vn.push({mesh:l,vel:c,ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(V(3,9)),r:Math.max(.012,a*s.y),kind:"food",sleeping:!1})}Xs(i.pos,e?14:7,e?1.6:1,16773576),Ce.splat(e);let r=i.pos.clone();rg(an(sg),r),e&&setTimeout(()=>rg(an(sg),r.add(Sn.set(0,.9,0))),280)}var Zt=new mt;Zt.k=0;Zt.fall=0;Zt.fallT=99;{let i=ti(256,512,n=>{let s=(r,o,l,a,c,h=10)=>{n.fillStyle=c,n.beginPath(),n.roundRect(r,o,l,a,h),n.fill()};n.lineJoin="round",s(84,466,40,30,"#2a2420",8),s(132,466,40,30,"#2a2420",8),s(86,296,84,176,"#c9b48a",8),n.fillStyle="#a8946a",n.fillRect(126,310,4,160),s(40,162,28,140,"#2f8f8a",12),s(188,162,28,140,"#2f8f8a",12),n.fillStyle="#d9a27a",n.beginPath(),n.arc(54,312,15,0,7),n.arc(202,312,15,0,7),n.fill(),s(62,150,132,160,"#38a39d",18),n.fillStyle="#2a7e79",n.beginPath(),n.moveTo(108,150),n.lineTo(128,182),n.lineTo(148,150),n.fill(),n.fillStyle="#d9a27a",n.fillRect(114,128,28,26),n.beginPath(),n.arc(128,96,50,0,7),n.fill(),n.fillStyle="#5a3a22",n.beginPath(),n.arc(128,84,50,Math.PI*1.05,Math.PI*1.95),n.fill(),n.fillStyle="#222",n.beginPath(),n.arc(110,98,5,0,7),n.arc(146,98,5,0,7),n.fill(),n.strokeStyle="#7a3a2a",n.lineWidth=4,n.beginPath(),n.arc(128,112,16,.2,Math.PI-.2),n.stroke(),s(140,196,46,22,"#ffffff",3),n.fillStyle="#111",n.font="bold 11px system-ui, sans-serif",n.textAlign="center",n.fillText("FRANCIS",163,211),n.fillStyle="#ff7a1a",n.beginPath();for(let r=0;r<24;r++){let o=r/24*Math.PI*2,l=r%2?30:40;n.lineTo(96+Math.cos(o)*l,236+Math.sin(o)*l)}n.fill(),n.fillStyle="#fff",n.font="bold 12px system-ui, sans-serif",n.fillText("DISCOUNT",96,240)}),e=new ee(new li(1.1,2.2),new Ne({map:i,alphaTest:.5,side:xn,roughness:.95}));e.position.y=1.1,e.castShadow=!0;let t=new ee(new rt(.06,1.2,.02),new Ne({color:9071168}));t.position.set(0,.6,-.25),t.rotation.x=-.4,Zt.add(e,t),Zt.visible=!1,nt.add(Zt)}var qT=ti(256,128,(i,e,t)=>{i.fillStyle="#d8232a",i.beginPath(),i.moveTo(40,8),i.lineTo(e-8,8),i.lineTo(e-8,t-8),i.lineTo(40,t-8),i.lineTo(8,t/2),i.closePath(),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(34,t/2,8,0,7),i.fill(),i.font="bold 50px system-ui, sans-serif",i.textAlign="center",i.fillText("50% OFF",148,82)}),_d=[],XT=4.6,YT=xt+3.2,$t=new mt;$t.k=0;$t.dodge=0;var Fd,Od=(()=>{let i=new Xn;i.moveTo(0,.55),i.quadraticCurveTo(.45,.45,.95,-.05),i.quadraticCurveTo(.45,-.35,0,-.45),i.quadraticCurveTo(-.45,-.35,-.95,-.05),i.quadraticCurveTo(-.45,.45,0,.55);let e=new as(i,{depth:.08,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:3,curveSegments:16}).rotateX(-Math.PI/2).translate(0,-.04,0);return Fd=e.attributes.position.array.slice(),e})();{let i=new Ne({color:8364984,roughness:.6,emissive:2307135,side:xn}),e=new Ne({color:16777215}),t=new Ne({color:1118481,roughness:.4}),n=new Ne({color:13115434,roughness:.5}),s=new Ne({color:14856762,roughness:.3,metalness:.6});$t.add(new ee(Od,i));for(let u of[-1,1]){let d=new ee(new At(.07,16,12),e);d.position.set(u*.15,.09,-.3);let m=new ee(new At(.035,12,10),t);m.position.set(u*.15,.11,-.36),$t.add(d,m)}let r=new ee(new Yn(.08,.012,6,16,Math.PI),t);r.rotation.set(-Math.PI/2-.3,0,Math.PI),r.position.set(0,.07,-.42);let o=new ee(new Ht(.025,.004,1.1,8),i);o.rotation.x=Math.PI/2,o.position.set(0,0,.98);let l=new ee(new Ht(.2,.2,.025,24),t);l.position.set(0,.11,-.05);let a=new ee(new Ht(.13,.13,.24,24),t);a.position.set(0,.24,-.05);let c=new ee(new Ht(.133,.133,.05,24),n);c.position.set(0,.15,-.05);let h=new ee(new rt(.11,.014,1.25),n);h.rotation.y=.75,h.position.y=.085;let f=new ee(new Ht(.06,.06,.015,16),s);f.position.set(.18,.1,.14),$t.add(r,o,l,a,c,h,f),$t.traverse(u=>u.castShadow=!0),$t.scale.setScalar(1.7),$t.visible=!1,nt.add($t)}var $d=ti(64,64,i=>{i.fillStyle="#fff",i.beginPath(),i.moveTo(32,56),i.bezierCurveTo(4,36,4,10,20,10),i.bezierCurveTo(28,10,32,18,32,22),i.bezierCurveTo(32,18,36,10,44,10),i.bezierCurveTo(60,10,60,36,32,56),i.fill()}),Tr=[],Er=new R,og=new Kt,ZT=new Kt,JT=new Kt,KT=new R(1,0,0),$T=new R(0,1,0),Xg=new R(0,0,1),ag=new R,ut=new mt;ut.k=0;ut.anger=0;ut.leaving=0;var mu=new Ne({color:14726282,roughness:.7}),QT=new Ze(14726282),jT=new Ze(14168618),Yg=[],vi,Zg;{let i=new Ne({color:5991308,roughness:.8}),e=new Ne({color:3092278,roughness:.8}),t=new Ne({color:1709074});for(let a of[-1,1]){let c=new ee(new nn(.09,.5,4,8),e);c.position.set(a*.12,.35,0),ut.add(c);let h=new mt;h.position.set(a*.32,1.18,0);let f=new ee(new nn(.07,.42,4,8),i);f.position.y=-.24;let u=new ee(new At(.09,12,10),mu);u.position.y=-.5,h.add(f,u),h.userData.sx=a,Yg.push(h),ut.add(h)}let n=new ee(new nn(.24,.42,4,12),i);n.position.y=1;let s=new ee(new At(.2,20,16),mu);s.position.y=1.62;let r=new ee(new At(.205,20,12,0,Math.PI*2,0,Math.PI/2.4),t);r.position.y=1.64,ut.add(n,s,r);for(let a of[-1,1]){let c=new ee(new At(.025,8,6),t);c.position.set(a*.07,1.65,.18),ut.add(c)}Zg=[-1,1].map(a=>{let c=new ee(new rt(.11,.025,.02),t);return c.position.set(a*.075,1.71,.185),c.userData.sx=a,ut.add(c),c});let o=new ee(new Yn(.05,.01,6,12,Math.PI),t);o.position.set(0,1.53,.185),ut.add(o);let l=ti(256,160,(a,c,h)=>{a.fillStyle="#fff",a.fillRect(0,0,c,h),a.fillStyle="#d8232a",a.fillRect(0,0,c,54),a.fillStyle="#fff",a.textAlign="center",a.font="bold 34px system-ui, sans-serif",a.fillText("HELLO",c/2,38),a.fillStyle="#222",a.font="16px system-ui, sans-serif",a.fillText("my name is",c/2,76),a.font='bold 30px "Comic Sans MS", "Marker Felt", system-ui, sans-serif',a.fillText("WOUTER",c/2,112),a.fillText("DE BACKER",c/2,146)});vi=new ee(new li(.4,.25),new Ne({map:l,roughness:.8,side:xn})),vi.position.set(.08,1.12,.25),ut.add(vi),ut.traverse(a=>a.castShadow=!0),ut.visible=!1,ut.scale.setScalar(1.25),nt.add(ut)}var lg=-4.8,ew=xt+3,Jg=ti(1024,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#8a6a2c"),n.addColorStop(.5,"#c9a352"),n.addColorStop(1,"#7a5a22"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="rgba(60,40,10,0.8)",i.lineWidth=8,i.strokeRect(14,14,e-28,t-28),i.textAlign="center",i.fillStyle="#3a2808",i.font='bold 96px Georgia, "Times New Roman", serif',i.fillText("WOUTER DE BACKER",e/2,160)});function Kg(i,e){!Al()||ut.leaving||(ut.anger=Math.min(1,ut.anger+i),ut.jolt=1,Ce.grumble(ut.anger),e&&_i("WOUTER DE BACKER",e,"big"))}var Ms={sandwich:{enter(){},exit(){}},twosandwich:{enter(){},exit(){}},francis:{enter(){Zt.visible=!0,Zt.k=0,Zt.fallT=99,Ce.chime();for(let i of zt){let e=new oi(new Qn({map:qT,transparent:!0}));e.scale.set(.9,.45,1),e.position.set(i.size.x*.3,i.size.y*.42,i.front+.1),i.mesh.add(e),_d.push(e)}},exit(){for(let i of _d)i.parent?.remove(i),i.material.dispose();_d.length=0},update(i){if(Zt.k=En(Zt.k+(Nn("francis")?i/.8:-i/.8),0,1),Zt.visible=Zt.k>0,!Zt.visible)return;Zt.position.set(XT+(1-Vs(Zt.k))*12,0,YT),Zt.rotation.y=-.35,Zt.fallT+=i;let e=Zt.fallT<.35?Zd(Zt.fallT/.35):Zt.fallT<1.8?1:1-Vs(En((Zt.fallT-1.8)/.4,0,1));Zt.rotation.x=-e*(Math.PI/2-.05)}},mayor:{enter(){$t.visible=!0,$t.k=0,$t.t0=I.t,fn.excite(1.3,Uo.mayor.dur),Ce.cheer(1.4,3.5),Ce.organ()},exit(){},update(i){if($t.k=En($t.k+(Nn("mayor")?i/2:-i/1.5),0,1),$t.visible=$t.k>0,!$t.visible)return;let e=I.t-($t.t0||0);$t.dodge=Math.max(0,$t.dodge-i*.8);let t=on.set(Math.sin(e*.6)*4.6,4.7+Math.sin(e*1.2)*.45+$t.dodge*2.5,xt+3+Math.cos(e*.6)*1.4),n=Sn.set(0,22,xt-40);ag.copy(Er),Er.lerpVectors(n,t,Zi($t.k)),$t.position.copy(Er);let s=on.copy(Er).sub(ag);s.lengthSq()>1e-8&&($t.heading=Math.atan2(-s.x,-s.z)),og.setFromAxisAngle(KT,.6).multiply(ZT.setFromAxisAngle($T,$t.heading||0)).multiply(JT.setFromAxisAngle(Xg,Math.sin(e*.6)*.4)),$t.quaternion.copy(og);let r=Od.attributes.position;for(let o=0;o<r.count;o++){let l=Fd[o*3],a=Math.abs(l);r.array[o*3+1]=Fd[o*3+1]+Math.sin(e*5-a*1.6)*.14*Math.pow(a,1.4)}if(r.needsUpdate=!0,Od.computeVertexNormals(),Nn("mayor")){for(I.heartT=(I.heartT||0)+i;I.heartT>.07&&Tr.length<160;){I.heartT-=.07;let o=an(fn.seats),l=new oi(new Qn({map:$d,color:an([16731533,16722779,16748472]),transparent:!0,depthWrite:!1}));l.position.set(o.x,o.y+1.2,o.z),l.scale.setScalar(.5),nt.add(l),Tr.push({sp:l,life:0,vy:V(1.2,2.2)})}I.cheerT=(I.cheerT||0)+i,I.cheerT>4&&(I.cheerT=0,Ce.cheer(.9,2.5))}}},wouter:{enter(){ut.visible=!0,ut.k=0,ut.anger=0,ut.leaving=0,vi.visible=!0,Bo.map=Jg,Ce.grumble(.2)},exit(){Bo.map=uu,ut.leaving||(ut.leaving=.001)},update(i){if(!ut.visible)return;ut.k=Math.min(1,ut.k+i/1.2);let e=I.t;Al()&&!ut.leaving&&(ut.anger=Math.min(1,ut.anger+i*.012));let t=ut.anger;ut.jolt=Math.max(0,(ut.jolt||0)-i*3),mu.color.copy(QT).lerp(jT,t),mu.emissive.setRGB(t*.25,0,0);for(let r of Zg)r.rotation.z=r.userData.sx*(.25+t*.4);for(let r of Yg)r.rotation.z=r.userData.sx*(.2+t*1.9)+Math.sin(e*(8+t*14)+r.userData.sx)*t*.5;if(t>=1&&!ut.leaving&&Al()){ut.leaving=.001,vi.updateMatrixWorld(!0);let r=vi.getWorldPosition(new R),o=new ee(vi.geometry,vi.material);o.position.copy(r),o.castShadow=!0,nt.add(o),Vn.push({mesh:o,vel:new R(V(-1,1),3.5,V(.5,2)),ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(8),r:.02,kind:"food",sleeping:!1}),vi.visible=!1,Ce.grumble(1),setTimeout(()=>Nn("wouter")&&Il(),2500)}let n=lg+(1-Vs(ut.k))*-10;ut.leaving?(ut.leaving+=i,n=lg-Zi(Math.min(ut.leaving/2.5,1))*12,ut.rotation.y=-Math.PI/2,ut.leaving>2.5&&(ut.visible=!1)):ut.rotation.y=.3+Math.sin(e*1.3)*.2*t;let s=Math.abs(Math.sin(e*(ut.leaving?9:3+t*6)))*(.05+t*.12);ut.position.set(n+Math.sin(e*40)*ut.jolt*.06,s,ew),t>.15&&Math.random()<i*t*10&&Xs(ut.localToWorld(on.set(V(-.1,.1),1.88,0)),1,.7,16777215)}}};function tw(i){for(let e=Tr.length-1;e>=0;e--){let t=Tr[e];t.life+=i,t.sp.position.y+=t.vy*i,t.sp.position.x+=Math.sin(t.life*3+e)*i*.3,t.sp.material.opacity=1-t.life/2.2,t.life>2.2&&(nt.remove(t.sp),t.sp.material.dispose(),Tr.splice(e,1))}}var nw=new R;function iw(i){if(Zt.visible&&Zt.k>.95&&Zt.fallT>2.2){let e=i.pos.x-Zt.position.x,t=i.pos.z-Zt.position.z;Math.abs(e)<.55+i.r&&Math.abs(t)<.12+i.r&&i.pos.y<2.2&&(Zt.fallT=0,i.vel.z=Math.abs(i.vel.z)*.4,i.vel.x*=.5,i.live=!1,i.didHit=!0,Ce.bounce(8))}$t.visible&&Nn("mayor")&&i.live&&!i.booed&&i.pos.distanceTo(Er)<2.6&&(i.booed=!0,$t.dodge=1,fn.level=0,fn.hold=0,Ce.boo(),_i("BOO!",nw.copy(Er).add(Sn.set(0,1.5,0)),"big")),ut.visible&&!ut.leaving&&i.live&&i.pos.distanceTo(Sn.set(ut.position.x,1,ut.position.z))<.55+i.r&&(i.vel.multiplyScalar(-.3),i.live=!1,i.didHit=!0,Kg(.25,null))}Object.assign(Uo,{egg:{title:"EGG MODE",sub:"",dur:25},honey:{title:"HONEY MODE",sub:"",dur:22},catcher:{title:"THROW THE CATCHER",sub:"",dur:32},otherwouter:{title:"WOUTER DE BACKER",sub:"He loves his name.",dur:30},stretch:{title:"SEVENTH-INNING STRETCH",sub:"",dur:20},rain:{title:"RAIN DELAY",sub:"",dur:26},kisscam:{title:"KISS CAM",sub:"",dur:20,ok:()=>wx().length>0}});var Al=()=>Nn("wouter")||Nn("otherwouter")&&!!I.evt.both,$g=()=>Nn("otherwouter")||Nn("wouter")&&!!I.evt.both,Ru=(i,e,t=0)=>i>yi.min.x-t&&i<yi.max.x+t&&e>yi.min.z-t&&e<yi.max.z+t,gu=(i,e)=>Ru(i,e)?kn:0,Cu=(i,e,t)=>{let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t},sw=new Set(["egg","catcher","honey","sandwich","sandwich2"]);function xu(){return Ws.filter(i=>i.rest&&i.mesh.visible&&!i.stuck&&!i.carried&&!i.pushed&&!i.hoarded&&!i.flying&&!sw.has(i.kind)&&!Ru(i.pos.x,i.pos.z)&&Math.abs(i.pos.x)<12.5&&i.pos.z<7&&i.pos.y<3&&Io.floorAt(i.pos.x,i.pos.z,i.pos.y)===null)}function rw(i,e,t,n,s){let r=0,o=1,l=t-i,a=n-e,c=[-l,l,-a,a],h=[i-s.x0,s.x1-i,e-s.z0,s.z1-e];for(let f=0;f<4;f++)if(Math.abs(c[f])<1e-9){if(h[f]<0)return!1}else{let u=h[f]/c[f];if(c[f]<0){if(u>o)return!1;u>r&&(r=u)}else{if(u<r)return!1;u<o&&(o=u)}}return r<o-1e-6}function Rl(i,e,t=.45){for(let n of[t,.05]){let s={x0:yi.min.x-n,x1:yi.max.x+n,z0:yi.min.z-n,z1:yi.max.z+n},r=.06,o=[],l=i;if(i.x>s.x0&&i.x<s.x1&&i.z>s.z0&&i.z<s.z1){let u=[i.x-s.x0,s.x1-i.x,i.z-s.z0,s.z1-i.z],d=Math.min(...u),m=new R(i.x,0,i.z);d===u[0]?m.x=s.x0-r:d===u[1]?m.x=s.x1+r:d===u[2]?m.z=s.z0-r:m.z=s.z1+r,o.push(m),l=m}let a=[[s.x0-r,s.z0-r],[s.x1+r,s.z0-r],[s.x1+r,s.z1+r],[s.x0-r,s.z1+r]].map(([u,d])=>new R(u,0,d)),c=[[]];for(let u of a)c.push([u]);for(let u=0;u<4;u++)c.push([a[u],a[(u+1)%4]],[a[(u+1)%4],a[u]]);let h=null,f=1/0;for(let u of c){let d=[l,...u,e],m=!0,_=0;for(let g=0;g<d.length-1;g++){if(rw(d[g].x,d[g].z,d[g+1].x,d[g+1].z,s)){m=!1;break}_+=Math.hypot(d[g+1].x-d[g].x,d[g+1].z-d[g].z)}m&&_<f&&(f=_,h=u)}if(h)return[...o,...h.map(u=>u.clone()),new R(e.x,0,e.z)]}return[new R(e.x,0,e.z)]}function yl(i,e,t,n){if(!e.length)return!0;let s=e[0],r=s.x-i.position.x,o=s.z-i.position.z,l=Math.hypot(r,o),a=t*n;return l<=a?(i.position.x=s.x,i.position.z=s.z,e.shift()):(i.position.x+=r/l*a,i.position.z+=o/l*a),l>.001&&(i.rotation.y=Cu(i.rotation.y,Math.atan2(r,o),1-Math.exp(-9*n))),!e.length}var Md=(()=>{let i=[];for(let e=0;e<9;e++){let t=3.4-e*.42;if(t<=0)break;for(let n=0;;n++){let s=.22*Math.sqrt(n);if(s>t)break;let r=n*2.39996+e*1.3;i.push({x:Math.cos(r)*s,y:.2+e*.3,z:Math.sin(r)*s,key:s+e*.42})}}return i.sort((e,t)=>e.key-t.key)})();function Qg(i,e,t=new R){let n=Md[Math.min(e,Md.length-1)];return t.set(i.x+n.x,n.y,i.z+n.z),e>=Md.length&&t.add(Sn.set(V(-.3,.3),V(0,.3),V(-.3,.3))),t}var tu=[];function jg(i,e,t=0){i.flying={from:i.pos.clone(),to:e.clone(),t:-t},i.rest=!0,tu.push(i)}function ow(i){for(let e=tu.length-1;e>=0;e--){let t=tu[e],n=t.flying;n.t+=i;let s=En(n.t/.55,0,1);t.pos.lerpVectors(n.from,n.to,Zi(s)),t.pos.y+=Math.sin(Math.PI*s)*.8,t.mesh.position.copy(t.pos),s>=1&&(t.flying=null,tu.splice(e,1))}}function aw(i){i.ch==="A"?Ce.organNote(440):i.ch==="C"?Ce.organNote(523.25):Ce.kazoo()}var lw=.17,Iu=[];for(let i=0;i<=18;i++){let e=i/18*Math.PI,t=-Math.cos(e);Iu.push(new ue(Math.max(1e-4,Math.sin(e)*(.76-.1*t)*.2),t*.21))}var cw=new ls(Iu,24),ex=new ls(Iu.slice(0,11),24),tx=new ls(Iu.slice(10),24),Qd=[16249315,14924171,15918799].map(i=>new Ne({color:i,roughness:.55})),hw=Qd.map(i=>{let e=i.clone();return e.side=xn,e}),nx=i=>hw[Math.max(0,Qd.indexOf(i.mesh.children[0]?.material))];function ix(){let i=new mt,e=new ee(cw,an(Qd));return e.castShadow=!0,i.add(e),i}var uw=(i,e,t)=>{let n=new Xn;for(let s=0;s<=60;s++){let r=s/60*Math.PI*2,o=i+Math.sin(r*e+i*7)*t+Math.sin(r*3)*t*.6;s?n.lineTo(Math.cos(r)*o,Math.sin(r)*o):n.moveTo(Math.cos(r)*o,Math.sin(r)*o)}return new cs(n)},fw=uw(.2,5,.035),cg=new Ne({color:16513002,roughness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),dw=new At(.075,16,10),pw=new Ne({color:16756242,roughness:.22,emissive:3808768}),mw=new nn(.025,.14,4,6).translate(0,-.1,0);function gw(i,e,t){if(e.cracked=!0,e.rest=!0,e.live=!1,e.vel.set(0,0,0),e.mesh.visible=!1,i.alive){let s=new mt;s.position.set(t.x,t.y,i.front+.012),s.rotation.z=V(0,6.28);let r=new ee(fw,cg),o=new ee(dw,pw);o.scale.set(1,1,.45),o.position.set(V(-.04,.04),V(-.04,.04),.012);let l=new ee(mw,cg);l.position.set(V(-.08,.08),-.15,.004),l.rotation.z=-s.rotation.z,s.add(r,o,l),i.mesh.add(s),(i.decals||(i.decals=[])).push(s)}let n=nx(e);for(let s=0;s<3;s++){let r=new ee(s?ex:tx,n);r.scale.setScalar(V(.45,.75)),r.position.copy(e.pos),r.castShadow=!0,nt.add(r),Vn.push({mesh:r,vel:new R(V(-1.5,1.5),V(1,3),V(.3,2)),ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(7),r:.04,kind:"shell",sleeping:!1})}Xs(e.pos,4,.7,16765786),Ce.eggCrack()}var jd=[];function xw(i){for(let e of jd)if(!(e.cracked||e.hatched||!e.rest||e.flying)&&(e.hatchT===void 0&&(e.hatchT=-V(1.2,2.6)),e.hatchT+=i,e.hatchT>0&&(e.baseQ||(e.baseQ=e.mesh.quaternion.clone()),e.mesh.quaternion.copy(e.baseQ).premultiply(Mr.setFromAxisAngle(Xg,Math.sin(e.hatchT*38)*.16*Math.min(1,e.hatchT)))),e.hatchT>1.1)){e.hatched=!0,e.mesh.visible=!1;let t=e.pos.y-e.r,n=nx(e),s=new ee(ex,n);s.position.set(e.pos.x,t+.17,e.pos.z),s.castShadow=!0,nt.add(s);let r=new ee(tx,n);r.position.set(e.pos.x,t+.2,e.pos.z),r.castShadow=!0,nt.add(r),Vn.push({mesh:r,vel:new R(V(-.8,.8),2.4,V(-.8,.8)),ang:new R(V(-1,1),0,V(-1,1)).multiplyScalar(6),r:.04,kind:"shell",sleeping:!1}),bw(e.pos.x+V(-.05,.05),t,e.pos.z+.12),Ce.hatch()}}var Ed=new Ne({color:16766528,roughness:.85}),hg=new Ne({color:16747036,roughness:.6}),vw=new Ne({color:1118481,roughness:.3}),yw=new At(.11,14,10),_w=new At(.075,12,10),Mw=new Ai(.022,.05,8).rotateX(Math.PI/2),Ew=new At(.012,6,5),Sw=new At(.05,8,6),Tw=new Ht(.008,.008,.06,4),_l=[];function ww(){let i=new mt,e=new mt;i.add(e);let t=new ee(yw,Ed);t.position.y=.14,t.scale.set(1,.9,1.1);let n=new mt;n.position.set(0,.25,.06);let s=new ee(_w,Ed),r=new ee(Mw,hg);r.position.set(0,-.005,.085),n.add(s,r);for(let o of[-1,1]){let l=new ee(Ew,vw);l.position.set(o*.035,.02,.062),n.add(l);let a=new ee(Sw,Ed);a.position.set(o*.1,.14,-.01),a.scale.set(.4,.8,1.2),e.add(a);let c=new ee(Tw,hg);c.position.set(o*.04,.03,0),e.add(c)}return e.add(t,n),i.traverse(o=>o.castShadow=!0),i.userData={inner:e,head:n},i}function bw(i,e,t){let n=ww();n.position.set(i,e,t),n.rotation.y=V(0,6.28),nt.add(n),_l.push({g:n,vy:0,wait:V(.4,1.2),target:null,phase:V(0,6),pecking:!1})}function Aw(i){let e=i.g.position;for(let t=0;t<12;t++){let n=e.x+V(-3,3),s=e.z+V(-3,3);if(!(Math.abs(n)>10.5||s>6||s<xt-11)&&!(Math.hypot(n,s-xt)>Co-.6&&s<xt)&&!(e.y<.5&&Ru(n,s,.15)))return new R(n,0,s)}return null}function Rw(i){let e=I.t;for(let t of _l){let n=t.g,{inner:s,head:r}=n.userData,o=gu(n.position.x,n.position.z);if((n.position.y>o+.001||t.vy>0)&&(t.vy-=Oo*i,n.position.y+=t.vy*i,n.position.y<=o&&(n.position.y=o,t.vy=0)),t.wait>0){t.wait-=i,s.position.y*=.8,r.rotation.x=t.pecking?Math.max(0,Math.sin(e*11+t.phase))*.9:r.rotation.x*.85,t.wait<=0&&(t.target=Aw(t));continue}if(!t.target){t.wait=V(.5,2);continue}let l=t.target.x-n.position.x,a=t.target.z-n.position.z,c=Math.hypot(l,a);if(c<.05){t.target=null,t.wait=V(.6,3.5),t.pecking=Math.random()<.6;continue}let h=Math.min(.75*i,c),f=n.position.x+l/c*h,u=n.position.z+a/c*h;if(n.position.y<.5&&Ru(f,u,.1)){t.target=null,t.wait=V(.2,.8);continue}n.position.x=f,n.position.z=u,n.rotation.y=Cu(n.rotation.y,Math.atan2(l,a),1-Math.exp(-8*i)),s.position.y=Math.abs(Math.sin(e*14+t.phase))*.03,r.rotation.x*=.85}_l.length&&(I.peepT=(I.peepT??1)-i,I.peepT<=0&&(Ce.peep(),I.peepT=Math.max(.25,V(.6,3)/Math.sqrt(_l.length))))}var Cw=.2,sx=new Ne({color:15266805,roughness:.05,metalness:.1,transparent:!0,opacity:.32}),rx=new Ne({color:14716940,roughness:.18,emissive:3808256}),ox=new Ne({color:12092974,roughness:.4,metalness:.5}),ep=ti(256,64,(i,e,t)=>{i.fillStyle="#efe9dc",i.fillRect(0,0,e,t),i.strokeStyle="#222",i.lineWidth=3,i.strokeRect(6,6,e-12,t-12),i.fillStyle="#1a1a1a",i.font='bold 38px "Marker Felt", "Comic Sans MS", sans-serif',i.textAlign="center",i.fillText("HONEY",e/2,46)});ep.wrapS=mi;ep.repeat.x=2;var Iw=new Ne({map:ep,roughness:.8}),Pw=new Ht(.128,.128,.24,20),Nw=new Ht(.145,.145,.3,20),ax=new Ht(.152,.152,.06,20),Dw=new Ht(.148,.148,.11,20,1,!0);function lx(){let i=new mt,e=new ee(Pw,rx);e.position.y=-.025;let t=new ee(Nw,sx),n=new ee(ax,ox);n.position.y=.175;let s=new ee(Dw,Iw);return s.position.y=-.02,i.add(e,t,n,s),i.traverse(r=>r.castShadow=!0),i}var Lw=new Ia(.05),Uw=Kd(.34,7,.06),Fw=new Ne({color:14256650,roughness:.08,emissive:3151360,transparent:!0,opacity:.9}),cx=[];function Ow(i){i.splatted=!0,i.rest=!0,i.mesh.visible=!1;let e=i.pos.clone();for(let n=0;n<9;n++){let s=new ee(Lw,sx);s.position.copy(e),s.scale.setScalar(V(.6,1.4)),nt.add(s),Vn.push({mesh:s,vel:i.vel.clone().multiplyScalar(.2).add(new R(V(-2.5,2.5),V(1,4),V(-2,2))),ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(9),r:.03,kind:"glass",sleeping:!1})}let t=new ee(ax,ox);if(t.position.copy(e),t.castShadow=!0,nt.add(t),Vn.push({mesh:t,vel:new R(V(-1.5,1.5),V(2,4),V(-1,1)),ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(8),r:.03,kind:"glass",sleeping:!1}),!i.honeyL){let n=new ee(Uw,Fw);n.position.set(e.x,gu(e.x,e.z)+.016,e.z),n.rotation.y=V(0,6.28),n.scale.setScalar(.2),n.receiveShadow=!0,nt.add(n),cx.push({m:n,t:0,goal:V(.9,1.5)})}Xs(e,5,.8,16762970),Ce.jarBreak()}var Bw=new Ne({color:15242766,roughness:.1,metalness:.05,emissive:2757120,transparent:!0,opacity:.55,depthWrite:!1}),Hw=new nn(.035,.22,4,8).translate(0,-.145,0);function zw(i){if(i.honey||!i.alive)return;let e=new ee(i.mesh.geometry,Bw);e.scale.set(1.025,1.02,1.12),i.mesh.add(e);let t=[];for(let n=0;n<6;n++){let s=V(-i.size.x/2+.1,i.size.x/2-.1),r=null;for(let l=-i.size.y/2;l<i.size.y/2;l+=.04)if(ys(i,s,l)){r=l;break}if(r===null)continue;let o=new ee(Hw,rx);o.position.set(s,r+.03,V(-.2,.25)),o.scale.y=.01,o.userData.goal=V(.5,1.6),i.mesh.add(o),t.push(o)}i.honey={coat:e,drips:t,t:0}}function kw(i){if(i.honey){i.mesh.remove(i.honey.coat);for(let e of i.honey.drips)i.mesh.remove(e);i.honey=null}if(i.decals){for(let e of i.decals)i.mesh.remove(e);i.decals.length=0}i.hat&&np(i,new R(V(-1,1),.5,V(.2,1.2)))}var Gw=new Set(["normal","ram","r","hoop"]),Ml=[];function Vw(i,e,t){e.stuck=i,e.live=!1,e.rest=!0,e.vel.set(0,0,0),e.spin=0,e.anchor=new R(t.x,t.y,i.front+e.r*.6),Ml.push(e)}function Ww(){for(let i=Ml.length-1;i>=0;i--){let e=Ml[i],t=e.stuck;if(!t.alive){e.stuck=null,e.rest=!1,e.live=!1,e.age=0,e.vel.set(V(-1,1),V(0,1),V(.3,1.5)),Ml.splice(i,1);continue}e.pos.copy(t.mesh.localToWorld(on.copy(e.anchor))),e.mesh.position.copy(e.pos)}}var qw=.34,nu=new Ne({color:13224388,roughness:.8}),Fo=new Ne({color:2043738,roughness:.55}),Bd=new Ne({color:1381914,roughness:.4,metalness:.5}),hx=new Ne({color:9063202,roughness:.7}),ug=new Ne({color:13012578,roughness:.7});function ux(){let i=new mt;for(let e=0;e<4;e++){let t=new ee(new rt(.22,.018,.02),Bd);t.position.y=-.09+e*.06,i.add(t)}for(let e of[-1,1]){let t=new ee(new rt(.018,.24,.02),Bd);t.position.x=e*.06,i.add(t)}return i}function Xw(){let i=new mt,e=new mt;i.add(e);let t=new mt;e.add(t);let n=new ee(new nn(.19,.3,4,10),nu);n.position.y=.3;let s=new ee(new rt(.36,.44,.08),Fo);s.position.set(0,.33,.17);let r=new mt;r.position.y=.72;let o=new ee(new At(.16,16,12),Fo),l=new ee(new At(.135,12,10),ug);l.position.z=.04;let a=ux();a.position.z=.17,r.add(o,l,a),t.add(n,s,r);let c=[-1,1].map(f=>{let u=new mt;u.position.set(f*.25,.5,0);let d=new ee(new nn(.065,.36,4,8),nu);d.position.y=-.22;let m=new ee(new At(f<0?.13:.06,12,8),f<0?hx:ug);return m.position.y=-.47,f<0&&m.scale.set(1,1.1,.55),u.add(d,m),t.add(u),u}),h=[-1,1].map(f=>{let u=new mt;u.position.set(f*.11,0,0);let d=new ee(new nn(.08,.3,4,8),nu);d.position.y=-.21;let m=new mt;m.position.y=-.42;let _=new ee(new rt(.15,.38,.14),Fo);_.position.set(0,-.2,.03);let g=new ee(new rt(.12,.07,.24),Bd);return g.position.set(0,-.42,.06),m.add(_,g),u.add(d,m),e.add(u),{hip:u,knee:m}});return i.traverse(f=>f.castShadow=!0),i.userData={hips:e,torso:t,arms:c,legs:h,pose:{hipY:.88,torso:0,thigh:[0,0],knee:[0,0],arm:[0,0],armZ:[.12,.12],splay:0}},i}var iu={stand:{hipY:.88,torso:0,thigh:[0,0],knee:[0,0],arm:[0,0],armZ:[.12,.12],splay:0},squat:{hipY:.48,torso:.3,thigh:[-1.45,-1.45],knee:[1.7,1.7],arm:[-1.3,-.5],armZ:[.2,.35],splay:.42},curl:{hipY:.36,torso:.95,thigh:[-2.3,-2.3],knee:[2.5,2.5],arm:[-1.9,-1.9],armZ:[.4,.4],splay:.1}};function Yw(i,e=1){let t=Math.sin(i);return{hipY:.86+Math.abs(Math.cos(i))*.03,torso:.08*e,thigh:[t*.5*e,-t*.5*e],knee:[Math.max(0,-t)*.8*e,Math.max(0,t)*.8*e],arm:[-t*.45*e,t*.45*e],armZ:[.12,.12],splay:0}}function ml(i,e,t){let n=i.userData.pose,s=(o,l)=>o+(l-o)*t;n.hipY=s(n.hipY,e.hipY),n.torso=s(n.torso,e.torso),n.splay=s(n.splay,e.splay);for(let o=0;o<2;o++)n.thigh[o]=s(n.thigh[o],e.thigh[o]),n.knee[o]=s(n.knee[o],e.knee[o]),n.arm[o]=s(n.arm[o],e.arm[o]),n.armZ[o]=s(n.armZ[o],e.armZ[o]);let r=i.userData;r.hips.position.y=n.hipY,r.torso.rotation.x=n.torso,r.legs.forEach((o,l)=>{o.hip.rotation.x=n.thigh[l],o.hip.rotation.z=(l?1:-1)*n.splay,o.knee.rotation.x=n.knee[l]}),r.arms.forEach((o,l)=>{o.rotation.x=n.arm[l],o.rotation.z=(l?1:-1)*n.armZ[l]})}function fx(){let i=new mt,e=new ee(new At(.3,20,14),nu),t=new ee(new At(.15,14,10),Fo);t.position.set(0,.2,.17);let n=ux();n.position.set(0,.19,.32),n.scale.setScalar(.85);let s=new ee(new rt(.3,.2,.07),Fo);s.position.set(0,0,.27);for(let o of[-1,1]){let l=new ee(new rt(.13,.3,.09),Fo);l.position.set(o*.11,-.13,.25),l.rotation.x=.35,i.add(l)}let r=new ee(new At(.12,12,8),hx);return r.scale.set(1,1.1,.55),r.position.set(.25,.08,.12),i.add(e,t,n,s,r),i.traverse(o=>o.castShadow=!0),i}var El=new R(0,0,xt+Ni/2+1.05),wo=new R(-14,0,xt+4),Yi={fig:Xw(),mode:"away",path:[],t:0,ph:0,vy:0};Yi.fig.visible=!1;nt.add(Yi.fig);function Sl(i){let e=Yi;e.path=Rl(e.fig.position,i,.4),e.dest=i}function Zw(i){let e=Yi,t=e.fig;if(e.mode==="away")return;let n=Nn("catcher");if(e.mode==="thrown"){let r=e.ball;(r.rest||!r.live&&r.age>3&&r.vel.length()<1.5)&&(r.rest=!0,r.vel.set(0,0,0),r.mesh.visible=!1,t.visible=!0,t.position.set(En(r.pos.x,-11,11),gu(r.pos.x,r.pos.z),r.pos.z),t.rotation.y=Math.atan2(El.x-t.position.x,El.z-t.position.z),ml(t,iu.curl,1),e.mode="rising",e.t=0,Ce.bounce(4));return}let s=gu(t.position.x,t.position.z);if((t.position.y>s+.001||e.vy>0)&&(e.vy-=Oo*i,t.position.y+=e.vy*i,t.position.y<=s&&(t.position.y=s,e.vy=0)),e.t+=i,e.mode==="rising"){ml(t,iu.stand,1-Math.exp(-4*i)),e.t>1&&(e.mode="walking",Sl(n?El:wo));return}if(e.mode==="walking"||e.mode==="enter"||e.mode==="leave"){e.mode==="walking"&&!n&&e.dest!==wo&&Sl(wo);let r=e.mode==="enter"?3.4:1.8;e.ph+=i*r*4.2,ml(t,Yw(e.ph,Math.min(1.3,r/1.8)),1-Math.exp(-12*i)),yl(t,e.path,r,i)&&(e.dest===wo?(e.mode="away",t.visible=!1):(e.mode="settle",e.t=0));return}(e.mode==="settle"||e.mode==="ready")&&(t.rotation.y=Cu(t.rotation.y,0,1-Math.exp(-8*i)),ml(t,iu.squat,1-Math.exp(-7*i)),e.mode==="settle"&&e.t>.5&&(e.mode="ready",_s()),n||(e.mode="leave",Sl(wo),_s()))}var lt=new mt;lt.k=0;lt.joy=0;lt.on=!1;lt.leaving=0;var Hd=new Ne({color:1578e4,roughness:.7}),Jw=new Ze(1578e4),Kw=new Ze(16748446),dx=[];{let i=new Ne({color:4165466,roughness:.85}),e=new Ne({color:10127970,roughness:.8}),t=new Ne({color:14268506,roughness:.8}),n=new Ne({color:1709074});for(let h of[-1,1]){let f=new ee(new nn(.09,.5,4,8),e);f.position.set(h*.12,.35,0),lt.add(f);let u=new mt;u.position.set(h*.32,1.18,0);let d=new ee(new nn(.07,.42,4,8),i);d.position.y=-.24;let m=new ee(new At(.085,12,10),Hd);m.position.y=-.5,u.add(d,m),u.userData.sx=h,dx.push(u),lt.add(u)}let s=new ee(new nn(.24,.42,4,12),i);s.position.y=1;let r=new ee(new At(.2,20,16),Hd);r.position.y=1.62;let o=new ee(new At(.21,20,12,0,Math.PI*2,0,Math.PI/2.6),t);o.position.y=1.65,lt.add(s,r,o);for(let h of[-1,1]){let f=new ee(new At(.022,8,6),n);f.position.set(h*.07,1.66,.185);let u=new ee(new Yn(.048,.008,6,16),n);u.position.set(h*.072,1.66,.195),lt.add(f,u)}let l=new ee(new rt(.05,.01,.01),n);l.position.set(0,1.67,.2);let a=new ee(new Yn(.06,.012,6,12,Math.PI),n);a.rotation.z=Math.PI,a.position.set(0,1.56,.185),lt.add(l,a);let c=new ee(vi.geometry,vi.material);c.position.copy(vi.position),lt.add(c),lt.traverse(h=>h.castShadow=!0),lt.scale.setScalar(1.35),lt.visible=!1,nt.add(lt)}var fg=4.8,dg=xt+3;function px(){lt.visible=!0,lt.on=!0,lt.k=0,lt.joy=0,lt.leaving=0,Bo.map=Jg,Ce.note(659.25)}function mx(){!lt.visible||!lt.on||(lt.on=!1,lt.leaving=.001,Bo.map=uu)}function gx(i){lt.on&&(lt.joy=Math.min(1,lt.joy+i),lt.jolt=1,lt.point=1.3,Ce.note(an([523.25,659.25,784])))}function $w(i){if(!lt.visible)return;let e=I.t;lt.k=Math.min(1,lt.k+i/1.2),lt.on&&(lt.joy=Math.min(1,lt.joy+i*.015));let t=lt.joy;lt.jolt=Math.max(0,(lt.jolt||0)-i*2.5),lt.point=Math.max(0,(lt.point||0)-i),Hd.color.copy(Jw).lerp(Kw,t*.45);for(let r of dx){let o=r.userData.sx;o>0&&lt.point>0?r.rotation.set(-1.25,0,-.75):r.rotation.set(0,0,o*(.25+t*2.3)+Math.sin(e*8+o)*.35*t)}let n;lt.leaving?(lt.leaving+=i,n=fg+Zi(Math.min(lt.leaving/2.5,1))*12,lt.rotation.y=Math.PI/2,lt.leaving>2.5&&(lt.visible=!1)):(n=fg+(1-Vs(lt.k))*10,lt.rotation.y=-.3+Math.sin(e*1.1)*.15*t);let s=Math.abs(Math.sin(e*(lt.leaving?9:4+t*5)))*(.03+t*.16)+lt.jolt*.12;if(lt.position.set(n,s,dg),lt.on&&t>.35&&Math.random()<i*t*3){let r=new oi(new Qn({map:$d,color:an([16731533,16722779,16748472]),transparent:!0,depthWrite:!1}));r.position.set(n+V(-.3,.3),2.5+s,dg),r.scale.setScalar(.35),nt.add(r),Tr.push({sp:r,life:0,vy:V(.8,1.4)})}}function Qw(i){let e=Al(),t=$g();!e&&!t||(e&&Kg(.17,null),t&&gx(.17),_i("WOUTER DE BACKER",i.clone().add(Sn.set(0,.8,0)),"big"))}var Vt=new mt;Vt.on=!1;Vt.dir=1;Vt.ph=0;var xx=[],bo,Ao;{let i=new Ne({color:8014378,roughness:.8}),e=new Ne({color:2365198,roughness:.9}),t=new Ne({color:5123866,roughness:.8}),n=new ee(new nn(.36,1.05,6,14),i);n.rotation.z=Math.PI/2,n.position.y=1.32;let s=new ee(new rt(.3,.8,.3),i);s.position.set(.78,1.72,0),s.rotation.z=-.55;let r=new ee(new rt(.08,.84,.08),e);r.position.set(.66,1.82,0),r.rotation.z=-.55,Ao=new mt,Ao.position.set(1.06,2.02,0);let o=new ee(new rt(.62,.27,.25),i);o.rotation.z=-.55,o.position.set(.15,-.08,0);let l=new ee(new rt(.2,.22,.23),t);l.position.set(.38,-.25,0),l.rotation.z=-.55,Ao.add(o,l);for(let c of[-1,1]){let h=new ee(new Ai(.045,.14,6),i);h.position.set(-.08,.14,c*.07);let f=new ee(new At(.028,8,6),e);f.position.set(.02,0,c*.13),Ao.add(h,f)}bo=new mt,bo.position.set(-.88,1.5,0);let a=new ee(new Ht(.05,.1,.85,8).translate(0,-.42,0),e);bo.add(a),bo.rotation.z=-.35,Vt.add(n,s,r,Ao,bo);for(let[c,h]of[[.58,.2],[.58,-.2],[-.58,.2],[-.58,-.2]]){let f=new mt;f.position.set(c,1.15,h);let u=new ee(new nn(.075,.85,4,8),i);u.position.y=-.52;let d=new ee(new rt(.15,.1,.16),e);d.position.y=-1.08,f.add(u,d),Vt.add(f),xx.push(f)}Vt.traverse(c=>c.castShadow=!0),Vt.visible=!1,nt.add(Vt)}var jw=xt+4.4,zd=new On;function vx(){Vt.on=!0,Vt.visible=!0,Vt.dir=Math.random()<.5?1:-1,Vt.position.set(-15.5*Vt.dir,0,jw+V(-.4,.8)),Vt.rotation.y=Vt.dir>0?0:Math.PI,Vt.ph=0,Vt.lastStep=0}function eb(i){if(!Vt.on)return;Vt.position.x+=Vt.dir*1.35*i,Vt.ph+=i*4.4;let e=Vt.ph;xx.forEach((s,r)=>s.rotation.z=Math.sin(e+(r===0||r===3?0:Math.PI))*.36),Vt.position.y=Math.abs(Math.sin(e))*.035,Ao.rotation.z=Math.sin(e*2)*.05,bo.rotation.x=Math.sin(e*.7)*.25;let t=Math.floor(e/Math.PI);t!==Vt.lastStep&&(Vt.lastStep=t,Ce.clop(t%2===0));let n=Vt.position.x;zd.min.set(n+(Vt.dir>0?-.95:-1.4),.7,Vt.position.z-.36),zd.max.set(n+(Vt.dir>0?1.4:.95),2.3,Vt.position.z+.36),Math.abs(n)>15.6&&(Vt.on=!1,Vt.visible=!1)}var Pt=new mt;Pt.on=!1;Pt.path=[];Pt.carry=[];var kd=[];{let i=new Ne({color:13115434,roughness:.45,metalness:.2}),e=new Ne({color:1579034,roughness:.8}),t=new Ne({color:10133672,roughness:.4,metalness:.7}),n=new Ne({color:4025146,roughness:.85}),s=new Ne({color:11565136,roughness:.7}),r=new Ne({color:15260864,roughness:.7}),o=(l,a,c,h,f,u=0,d=0,m=0)=>{let _=new ee(l,a);return _.position.set(c,h,f),_.rotation.set(u,d,m),Pt.add(_),_};o(new rt(1.55,.18,.75),t,0,.26,.5),o(new rt(.95,.42,1.25),i,0,.6,-.15),o(new rt(.85,.28,.5),i,0,.78,.35),o(new rt(.52,.12,.46),e,0,.88,-.42),o(new rt(.52,.42,.08),e,0,1.1,-.66),o(new Ht(.03,.03,.55,8),e,0,1.08,.12,-.5),o(new Yn(.15,.025,6,16),e,0,1.32,.24,-1);for(let l of[-1,1])kd.push(o(new Ht(.32,.32,.2,18),e,l*.58,.32,-.45,0,0,Math.PI/2)),kd.push(o(new Ht(.19,.19,.16,14),e,l*.48,.19,.38,0,0,Math.PI/2));o(new nn(.2,.36,4,10),n,0,1.28,-.42),o(new At(.14,14,10),s,0,1.78,-.38),o(new At(.145,14,8,0,Math.PI*2,0,Math.PI/2),r,0,1.82,-.38),o(new rt(.22,.02,.16),r,0,1.83,-.22);for(let l of[-1,1])o(new nn(.055,.42,4,8),n,l*.17,1.33,-.15,-1.1,0,l*.2);Pt.traverse(l=>l.castShadow=!0),Pt.visible=!1,nt.add(Pt)}var vu=new R(-8.7,0,xt+1.4);I.heapN=0;function yx(){Pt.on=!0,Pt.visible=!0,Pt.carry=[],Pt.phase="mow",Pt.position.set(-15,0,-.2+xt+6),Pt.rotation.y=Math.PI/2;let i=(t,n)=>new R(t,0,n),e=xt;Pt.path=[i(10.5,e+5.8),i(10.5,e+4.4),i(-10.5,e+4.4),i(-10.5,e+3),i(10.5,e+3),i(10.5,e+1.75),i(-10.5,e+1.75),i(-10.4,e-1.95),i(10.3,e-1.95),i(10.3,e-3.35),i(-10,e-3.35),i(vu.x,vu.z-2.4)],Ce.mower(!0)}function tb(i){if(!Pt.on)return;let e=yl(Pt,Pt.path,Pt.phase==="face"?0:5.5,i);for(let t of kd)t.rotation.x+=i*9;if(Pt.updateMatrixWorld(),Pt.phase==="mow"){for(let t of xu()){let n=Pt.worldToLocal(on.copy(t.pos));Math.abs(n.x)<.8&&n.z>.3&&n.z<1.3&&(t.pushed=!0,Pt.carry.push(t))}e&&(Pt.phase="face",Pt.t=0)}else Pt.phase==="face"?(Pt.rotation.y=Cu(Pt.rotation.y,0,1-Math.exp(-6*i)),Pt.t+=i,Pt.t>.8&&(Pt.carry.forEach((t,n)=>{t.pushed=!1,t.heaped=!0,jg(t,Qg(vu,I.heapN++),n*.015)}),Pt.carry=[],Pt.phase="leave",Pt.path=[new R(-15.5,0,vu.z-2.4)])):Pt.phase==="leave"&&e&&(Pt.on=!1,Pt.visible=!1,Ce.mower(!1));Pt.carry.forEach((t,n)=>{let s=Math.floor(n/15),r=n%15,o=Math.floor(r/5),l=r%5;on.set((l-2)*.3+s%2*.15,.2+s*.32,1+o*.36+s%2*.18),t.pos.copy(Pt.localToWorld(on)),t.mesh.position.copy(t.pos)})}var Ke=new mt;Ke.on=!1;var _x=[],Ro;{let i=new Ne({color:8093060,roughness:.9}),e=new Ne({color:2302759,roughness:.9}),t=new Ne({color:14211286,roughness:.9}),n=new ee(new nn(.16,.32,4,10),i);n.rotation.x=Math.PI/2,n.position.y=.27;let s=new ee(new At(.14,14,10),i);s.position.set(0,.33,.3);let r=new ee(new Ai(.07,.16,10).rotateX(Math.PI/2),t);r.position.set(0,.3,.45);let o=new ee(new At(.025,8,6),e);o.position.set(0,.3,.53);let l=new ee(new rt(.27,.06,.1),e);l.position.set(0,.36,.38),Ke.add(n,s,r,o,l);for(let a of[-1,1]){let c=new ee(new Ai(.045,.1,6),e);c.position.set(a*.08,.46,.27);let h=new ee(new At(.018,6,5),t);h.position.set(a*.06,.37,.42),Ke.add(c,h)}Ro=new mt,Ro.position.set(0,.3,-.28),Ro.rotation.x=-.7;for(let a=0;a<6;a++){let c=new ee(new Ht(.068,.072,.09,10),a%2?e:i);c.rotation.x=Math.PI/2,c.position.z=-.045-a*.09,Ro.add(c)}Ke.add(Ro);for(let[a,c]of[[.1,.15],[-.1,.15],[.1,-.15],[-.1,-.15]]){let h=new mt;h.position.set(a,.2,c);let f=new ee(new nn(.04,.12,4,6),e);f.position.y=-.1,h.add(f),Ke.add(h),_x.push(h)}Ke.traverse(a=>a.castShadow=!0),Ke.visible=!1,nt.add(Ke)}var su=new R(11.3,0,xt-2.4),tp=new R(13.8,0,xt-2.9);I.hoardN=0;function Mx(){Ke.on=!0,Ke.visible=!0,Ke.position.copy(tp),Ke.mode="seek",Ke.ball=null,Ke.count=0,Ke.quota=3+Math.floor(Math.random()*4),Ke.path=[],Ce.chitter()}function nb(){let i=xu().filter(n=>n.pos.distanceTo(su)>3.6);if(!i.length||Ke.count>=Ke.quota){Ke.mode="leave",Ke.path=Rl(Ke.position,tp,.3);return}let e=i[0],t=1/0;for(let n of i){let s=n.pos.distanceToSquared(Ke.position);s<t&&(t=s,e=n)}Ke.target=e,Ke.mode="go",Ke.path=Rl(Ke.position,e.pos,.3)}function ib(){let i=Ke.ball;i&&(i.carried=!1,i.rest=!1,i.live=!1,i.age=0,i.vel.set(V(-1,1),2,V(-1,1)),Ke.ball=null)}function sb(i){if(!Ke.on)return;let e=Ke.mode==="flee",t=Ke.mode==="go"||Ke.mode==="back"||Ke.mode==="leave"||e;if(Ke.mode==="seek")nb();else if(Ke.mode==="go"){let s=Ke.target;!s.rest||s.pushed||s.carried||s.hoarded||s.flying?Ke.mode="seek":yl(Ke,Ke.path,2.6,i)&&(Ke.mode="grab",Ke.t=0,s.carried=!0,Ke.ball=s,Ce.chitter())}else if(Ke.mode==="grab")Ke.t+=i,Ke.t>.4&&(Ke.mode="back",Ke.path=Rl(Ke.position,su,.3));else if(Ke.mode==="back"){if(yl(Ke,Ke.path,2.6,i)){let s=Ke.ball;Ke.ball=null,s.carried=!1,s.hoarded=!0,jg(s,Qg(su,I.hoardN++,new R).lerp(su,.35).setY(.2+Math.floor(I.hoardN/12)*.25)),Ke.count++,Ke.mode="seek"}}else(Ke.mode==="leave"||e)&&yl(Ke,Ke.path,e?5:2.6,i)&&(Ke.on=!1,Ke.visible=!1);let n=I.t;_x.forEach((s,r)=>s.rotation.x=t?Math.sin(n*(e?26:16)+(r===0||r===3?0:Math.PI))*.6:0),Ro.rotation.y=Math.sin(n*5)*.3,Ke.position.y=t?Math.abs(Math.sin(n*16))*.02:0,Ke.ball&&(Ke.updateMatrixWorld(),Ke.ball.pos.copy(Ke.localToWorld(on.set(0,.32,.55+Ke.ball.r*.5))),Ke.ball.mesh.position.copy(Ke.ball.pos))}var rb=["top","bowler","party","beanie","cap","chef","propeller"],ob=ti(128,128,(i,e,t)=>{for(let n=0;n<8;n++)i.fillStyle=n%2?"#2a9df4":"#ffd23a",i.fillRect(0,n*t/8,e,t/8);for(let n=0;n<30;n++)i.fillStyle=an(["#ff4d8d","#ffffff","#5ad16a"]),i.beginPath(),i.arc(V(0,e),V(0,t),4,0,7),i.fill()});function ab(i){let e=new mt,t=(r,o=.7)=>new Ne({color:r,roughness:o}),n=(r,o,l=0,a=0,c=0)=>{let h=new ee(r,o);return h.position.set(a,l,c),e.add(h),h},s=(r,o,l=1)=>{let a=n(new At(r,18,10,0,Math.PI*2,0,Math.PI/2),t(o),0);return a.scale.y=l,a};if(i==="top")n(new Ht(.36,.36,.03,24),t(1315860,.5),.015),n(new Ht(.22,.24,.46,24),t(1315860,.5),.26),n(new Ht(.245,.245,.07,24),t(9050658),.07);else if(i==="bowler")n(new Ht(.33,.33,.03,24),t(3810840,.5),.015),s(.22,3810840,1.1),n(new Ht(.225,.225,.05,24),t(1708560),.04);else if(i==="party")n(new Ai(.19,.55,24),new Ne({map:ob,roughness:.6}),.275),n(new At(.06,10,8),t(16731533),.56);else if(i==="beanie")s(.25,14170156,1.05),n(new Yn(.24,.045,8,24).rotateX(Math.PI/2),t(11545122),.03),n(new At(.08,10,8),t(16052712),.28);else if(i==="cap")s(.23,1989288,.85),n(new rt(.3,.025,.24),t(1989288),.02,0,.3),n(new At(.025,8,6),t(1989288),.2);else if(i==="chef")n(new Ht(.22,.22,.14,24),t(16777215,.9),.07),n(new At(.28,18,12),t(16777215,.9),.3).scale.set(1,.7,1);else{let r=[14170156,16765498,2792948,5951850];for(let l=0;l<4;l++)n(new At(.23,8,8,l*Math.PI/2,Math.PI/2,0,Math.PI/2),t(r[l]),0).scale.y=.85;n(new Ht(.012,.012,.12,6),t(8947848),.25);let o=new mt;o.position.y=.31;for(let l of[0,Math.PI/2]){let a=new ee(new rt(.34,.012,.06),t(14170156));a.rotation.y=l,o.add(a)}e.add(o),e.userData.prop=o}return e.traverse(r=>r.castShadow=!0),e}function lb(i){if(i.hatSpot)return i.hatSpot;let e={x:0,y:-1/0};for(let t=-i.size.x/2+.12;t<=i.size.x/2-.12;t+=.08)for(let n=i.size.y/2;n>-i.size.y/2;n-=.02)if(ys(i,t,n)){(n>e.y+.02||Math.abs(n-e.y)<=.02&&Math.abs(t)<Math.abs(e.x))&&(e={x:t,y:n});break}return i.hatSpot=e}function Ex(i){if(!i||!i.alive||i.hat)return;let e=lb(i),t=ab(an(rb));t.position.set(e.x,e.y+6,0),t.rotation.y=V(-.4,.4),t.scale.setScalar(1.5),t.userData.fall=0,t.userData.y0=e.y,i.mesh.add(t),i.hat=t}function np(i,e){let t=i.hat;t&&(i.hat=null,nt.attach(t),Vn.push({mesh:t,vel:e.clone().multiplyScalar(.35).add(new R(V(-.5,.5),3,0)),ang:new R(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(7),r:.1,kind:"hat",sleeping:!1}),Ce.bounce(5))}function cb(i){for(let e of zt){let t=e.hat;if(!t)continue;let n=t.userData;if(n.fall<1){let s=n.fall;n.fall=Math.min(1,n.fall+i/.9),t.position.y=n.y0+(1-Zd(n.fall))*6,t.rotation.y+=i*4*(1-n.fall),s<.364&&n.fall>=.364&&Ce.bounce(3)}n.prop&&(n.prop.rotation.y+=i*14)}}I.stretchK=0;var ip=1500,Sx=[];for(let i=0;i<ip;i++)Sx.push([V(-18,18),V(0,16),V(-14,7)]);var xr=new Float32Array(ip*6),sp=new kt;sp.setAttribute("position",new cn(xr,3));var Tx=new ir({color:11188428,transparent:!0,opacity:0,depthWrite:!1}),Pu=new io(sp,Tx);Pu.frustumCulled=!1;Pu.visible=!1;nt.add(Pu);var hb=new Ze(3817544);I.rainK=0;I.tarpP=0;var Xi=new mt;Xi.visible=!1;nt.add(Xi);var ub=new Ne({color:2973619,roughness:.55,metalness:.05,side:xn}),gr=null,ru=1,pg=3,yu=new On;function fb(){gr&&(Xi.remove(gr),gr.geometry.dispose()),Jn.updateMatrixWorld(!0);let i=zt.filter(d=>d.alive).map(d=>new On().setFromObject(d.mesh)),e=yi.min.x-.1;ru=yi.max.x+.1-e;let n=xt+Ni/2+.16,s=xt-Ni/2-.16,r=xt+.5,o=xt-.5;for(let d of i)r=Math.max(r,d.max.z+.12),o=Math.min(o,d.min.z-.12);r=Math.min(r,n-.15),o=Math.max(o,s+.15);let l=80,a=20,c=[];for(let d=0;d<=l;d++){let m=e+d/l*ru,_=kn+.3;for(let g of i)m>g.min.x-.12&&m<g.max.x+.12&&(_=Math.max(_,g.max.y+.12));c.push(_)}for(let d=0;d<4;d++)c=c.map((m,_)=>(c[Math.max(0,_-1)]+2*m+c[Math.min(l,_+1)])/4);pg=Math.max(...c);let h=[];for(let d=0;d<=l;d++){let m=d/l*ru,_=c[d];for(let g=0;g<=a;g++){let v=g/a,S,T;if(v<.3){let E=v/.3;T=n+(r-n)*E,S=kn+.02+(_-kn)*Math.sin(E*Math.PI/2)}else if(v<.7){let E=(v-.3)/.4;T=r+(o-r)*E,S=_+Math.sin(E*Math.PI)*.05}else{let E=(v-.7)/.3;T=o+(s-o)*E,S=_-(_-kn-.02)*(1-Math.cos(E*Math.PI/2))}S+=Math.sin(m*6+g*.9)*.025,h.push(m,S,T)}}let f=[];for(let d=0;d<l;d++)for(let m=0;m<a;m++){let _=d*(a+1)+m,g=_+a+1;f.push(_,g,_+1,g,g+1,_+1)}let u=new kt;u.setAttribute("position",new ft(h,3)),u.setIndex(f),u.computeVertexNormals(),gr=new ee(u,ub),gr.castShadow=!0,gr.receiveShadow=!0,Xi.add(gr),Xi.position.set(e,0,0),yu.min.set(e,kn,s),yu.max.set(e,pg+.05,n)}function db(i){let e=Nn("rain");I.rainK=En(I.rainK+(e?i/2:-i/2.5),0,1);let t=I.rainK;if(fn.wave=t,Pu.visible=t>0,t>0){Tx.opacity=.5*t;for(let s=0;s<ip;s++){let r=Sx[s];r[1]-=21*i,r[0]-=1.6*i,r[1]<0&&(r[1]+=16,r[0]=V(-18,18),r[2]=V(-14,7));let o=s*6;xr[o]=r[0],xr[o+1]=r[1],xr[o+2]=r[2],xr[o+3]=r[0]+.04,xr[o+4]=r[1]+.5,xr[o+5]=r[2]}sp.attributes.position.needsUpdate=!0,ni.intensity*=1-.5*t,_u.intensity*=1-.3*t,nt.fog.color.lerp(hb,.55*t)}let n=e&&I.evt.t>1.5;if(I.tarpP=En(I.tarpP+(n?i/3.5:-i/2.5),0,1),Xi.visible=I.tarpP>.001,Xi.visible){let s=Zi(I.tarpP);Xi.scale.x=Math.max(.001,s),yu.max.x=Xi.position.x+ru*s}}function wx(){let i=[];for(let e=0;e<zt.length-1;e++)zt[e].alive&&zt[e+1].alive&&i.push(e);return i}var bx=new hn(640,360),Sd=new In(30,16/9,.1,200),pb=(i,e,t,n)=>{i.beginPath(),i.moveTo(e,t+n*.35),i.bezierCurveTo(e-n*.9,t-n*.25,e-n*.4,t-n*.95,e,t-n*.45),i.bezierCurveTo(e+n*.4,t-n*.95,e+n*.9,t-n*.25,e,t+n*.35),i.closePath()},mb=ti(1024,576,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#ff2b5b",i.lineWidth=18,i.strokeRect(9,9,e-18,t-18);for(let n=0;n<14;n++){let s=n/13;for(let[r,o]of[[30+s*(e-60),26],[30+s*(e-60),t-26]])i.fillStyle=n%2?"#ff8fb8":"#ff2b5b",pb(i,r,o+6,26),i.fill()}i.fillStyle="#ff2b5b",i.beginPath(),i.roundRect(e/2-150,t-112,300,70,35),i.fill(),i.fillStyle="#ffffff",i.font="bold 48px system-ui, sans-serif",i.textAlign="center",i.fillText("KISS CAM",e/2,t-60)}),Gs=new mt,Nu=document.createElement("canvas");Nu.width=1024;Nu.height=576;var Du=new Is(Nu);Du.colorSpace=_n;var mg="";function gb(){let i=`${An.throws}|${An.hits}|${An.demolished}|${An.restraint}`;if(i===mg)return;mg=i;let e=Nu.getContext("2d");e.clearRect(0,0,1024,576),e.fillStyle="rgba(8,12,24,0.82)",e.fillRect(40,470,700,70),e.fillStyle="#c8202a",e.fillRect(40,470,110,70),e.fillStyle="#fff",e.font="bold 38px system-ui, sans-serif",e.textAlign="center",e.fillText("LIVE",95,518),e.textAlign="left",e.font="bold 32px system-ui, sans-serif",e.fillText(`THROWS ${An.throws}   HITS ${An.hits}   DEMOLISHED ${An.demolished}`,172,517),Du.needsUpdate=!0}var Ax=new bi({map:Du,transparent:!0,fog:!1});{let i=new Ne({color:1382172,roughness:.5,metalness:.5}),e=new ee(new rt(9,5.4,.5),i);e.castShadow=!0;let t=new ee(new li(8.3,4.67),new bi({map:bx.texture,fog:!1}));t.position.z=.26;let n=new ee(new li(8.3,4.67),Ax);n.position.z=.27,Gs.add(e,t,n);for(let s of[-1,1]){let r=new ee(new rt(.3,.3,2.4),i);r.position.set(s*3.2,1.8,-1.4),Gs.add(r)}Gs.scale.setScalar(1.25),nt.add(Gs)}var Td=new In(30,16/9,.1,300),xb=0;I.jumboK=0;var _r=new R;function vb(i){let e=Nn("kisscam"),t=sn.aspect<1,n=t?0:.4,s=27.6;Gs.position.set(Math.sin(n)*s,t?19.2:18.4,xt-Math.cos(n)*s),Gs.rotation.y=-n,Ax.map=I.kiss&&e?mb:Du,gb();let r=I.kiss;if(!r)return;let{a:o,b:l}=r,a=e?I.evt.t:99;(!o.alive||!l.alive)&&(r.broken=!0),r.broken||!e||a>15?r.p=Math.max(0,r.p-i/2.5):a>3&&(r.p=Math.min(1,r.p+i/6));let c=Zi(r.p),h=l.rest.x-l.size.x/2-(o.rest.x+o.size.x/2),f=Math.max(.02,h/2+.04)*c;if(o.kLean=-.3*c,l.kLean=.3*c,o.kOff=f,l.kOff=-f,e&&!r.kissed&&r.p>=1){r.kissed=!0,r.blush=1,Ce.mwah(),Ce.cheer(1.4,3.5),fn.excite(1.3,3),Jn.localToWorld(_r.set((o.rest.x+l.rest.x)/2,o.rest.y+o.size.y/2,.5));for(let u=0;u<16;u++){let d=new oi(new Qn({map:$d,color:an([16731533,16722779,16748472]),transparent:!0,depthWrite:!1}));d.position.copy(_r).add(on.set(V(-.6,.6),V(-.2,.4),V(0,.3))),d.scale.setScalar(V(.25,.45)),nt.add(d),Tr.push({sp:d,life:V(0,.6),vy:V(.8,1.8)})}}e&&!r.kissed&&a>3&&(r.oohT-=i,r.oohT<=0&&(r.oohT=2.3,Ce.ooh(),fn.excite(.35,1.2))),r.blush=Math.max(0,(r.blush||0)-i/6),o.kissBlush=l.kissBlush=r.blush,r.p<=0&&(r.broken||!e)&&(o.kLean=l.kLean=o.kOff=l.kOff=0,o.kissBlush=l.kissBlush=0,e||(I.kiss=null)),r.broken&&e&&I.evt.t>1&&Il()}function Rx(){if(xb++%2&&!Vd)return;let i=I.kiss,e=I.t,t=Td;i&&Nn("kisscam")?(Jn.localToWorld(_r.set((i.a.rest.x+i.b.rest.x)/2,i.a.rest.y,0)),Sd.position.copy(_r).add(on.set(Math.sin(e*.7)*.12,.3+Math.sin(e*1.1)*.05,5.4)),Sd.lookAt(_r.x,_r.y+.1,_r.z),t=Sd):(Td.position.set(-7.5+Math.sin(e*.13)*.6,2.4+Math.sin(e*.21)*.15,xt+7.5),Td.lookAt(.8,2.4,xt)),Gs.visible=!1,ui.setRenderTarget(bx),ui.render(nt,t),ui.setRenderTarget(null),Gs.visible=!0}Object.assign(Ms,{egg:{enter(){},exit(){}},honey:{enter(){},exit(){}},catcher:{enter(){let i=Yi;i.mode==="away"?(i.fig.visible=!0,i.fig.position.copy(wo),ml(i.fig,iu.stand,1),i.mode="enter",Sl(El)):(i.mode==="walking"||i.mode==="leave")&&(i.mode="walking",Sl(El))},exit(){}},otherwouter:{enter(){I.evt.both===void 0&&(I.evt.both=Math.random()<.35),px(),I.evt.both&&(Cx(),un("WOUTER DE BACKER","Both of them.",2800))},exit(){mx(),ut.visible&&!ut.leaving&&Ix()}},stretch:{enter(){I.waltzN=0,I.waltzT=.3,fn.excite(.6,3),Ce.cheer(.8,2.5)},exit(){}},rain:{enter(){fb(),I.tarpP=0,Ce.rain(!0)},exit(){Ce.rain(!1)}},kisscam:{enter(){let i=an(wx());I.kiss={a:zt[i],b:zt[i+1],p:0,kissed:!1,oohT:.5,blush:0},Ce.ooh(),fn.excite(.35,3)},exit(){}}});var Cx=Ms.wouter.enter,Ix=Ms.wouter.exit;Ms.wouter.enter=function(){I.evt.both===void 0&&(I.evt.both=Math.random()<.35),Cx(),I.evt.both&&(px(),un("WOUTER DE BACKER","Both of them.",2800))};Ms.wouter.exit=function(){Ix(),mx()};function yb(i){i.kind==="egg"&&jd.push(i),i.kind==="catcher"&&(Yi.mode="thrown",Yi.ball=i,Yi.fig.visible=!1,_s())}function _b(i,e,t){if(i.hat&&i.hat.userData.fall>=1&&t.y>i.hatSpot.y-.45&&Math.abs(t.x-i.hatSpot.x)<.6&&np(i,Sn.set(V(-1,1),2,-3)),e.kind==="egg"&&!e.cracked)return gw(i,e,t);if(e.kind==="honey"){e.honeyL=i,zw(i);return}i.alive&&i.honey&&Gw.has(e.kind)&&!e.stuck&&Vw(i,e,t)}var wd=new R;function gg(i,e,t){let n=i.pos.distanceTo(e);if(n>t+i.r||n<1e-6)return!1;let s=Sn.copy(i.pos).sub(e).divideScalar(n),r=i.vel.dot(s);return r<0&&i.vel.addScaledVector(s,-1.4*r),i.pos.copy(e).addScaledVector(s,t+i.r),i.live=!1,Ce.bounce(i.vel.length()),!0}function Mb(i){Xi.visible&&bl(i.pos,i.vel,i.r,yu,.25,.7)&&(i.live=!1,Ce.bounce(i.vel.length())),Vt.on&&bl(i.pos,i.vel,i.r,zd,.4,.8)&&(i.live=!1,Ce.bounce(i.vel.length())),Pt.on&&gg(i,wd.copy(Pt.position).setY(.75),.95),Ke.on&&gg(i,wd.copy(Ke.position).setY(.28),.32)&&(ib(),Ke.mode="flee",Ke.path=Rl(Ke.position,tp,.3),Ce.chitter()),lt.visible&&!lt.leaving&&i.live&&i.pos.distanceTo(Sn.set(lt.position.x,1.25,lt.position.z))<.65+i.r&&(i.vel.multiplyScalar(-.3),i.live=!1,i.didHit=!0,gx(.25));for(let e of zt){let t=e.hat;!t||!e.alive||t.userData.fall<1||!i.live||i.pos.distanceTo(t.localToWorld(wd.set(0,.17,0)))<.42+i.r&&np(e,i.vel)}}for(let[i,e]of[["egg",ix],["honey",lx],["catcher",fx]])zn[i]=e(),zn[i].traverse(t=>t.castShadow=!1),zn[i].visible=!1,i==="egg"&&zn[i].scale.setScalar(1.05),i==="catcher"&&zn[i].scale.setScalar(.75),Gn.add(zn[i]);I.hatCD=V(25,50);I.horseCD=V(70,130);I.mowCD=V(50,80);I.coonCD=V(40,75);function Eb(i){if(!I.busy){if(I.hatCD-=i,I.hatCD<=0){I.hatCD=V(45,90);let e=zt.filter(t=>t.alive&&!t.hat);e.length&&!Nn("rain")&&I.phase!=="rebuilding"&&Ex(an(e))}I.horseCD-=i,I.horseCD<=0&&!Vt.on&&(vx(),I.horseCD=V(150,260)),I.mowCD-=i,I.mowCD<=0&&!Pt.on&&(I.mowCD=4,xu().filter(e=>!e.heaped).length>=14&&!Nn("rain")&&(yx(),I.mowCD=V(150,240))),I.coonCD-=i,I.coonCD<=0&&!Ke.on&&(I.coonCD=5,xu().length>=4&&(Mx(),I.coonCD=V(70,140)))}}function Sb(i){for(let t of zt)!t.alive&&(t.honey||t.hat||t.decals?.length)&&kw(t);for(let t of zt){if(!t.honey)continue;t.honey.t+=i;let n=Vs(Math.min(t.honey.t/4,1));for(let s of t.honey.drips)s.scale.y=Math.max(.01,s.userData.goal*n*(1+Math.sin(I.t*1.3+s.position.x*5)*.06))}for(let t of cx)t.t>=1||(t.t=Math.min(1,t.t+i/1.2),t.m.scale.setScalar(.2+(t.goal-.2)*Vs(t.t)));Ww(),xw(i),Rw(i),ow(i),Zw(i),$w(i),eb(i),tb(i),sb(i),cb(i),db(i),vb(i),I.stretchK=En(I.stretchK+(Nn("stretch")?i/1.6:-i/1.2),0,1);let e=Zi(I.stretchK);if(fn.stand=e,zt.forEach((t,n)=>t.stretch=1+.45*e*(.8+.2*Math.sin(I.t*.9+n*.7))),Nn("stretch"))for(I.waltzT+=i;I.waltzT>=.42;){I.waltzT-=.42;let t=I.waltzN++,n=Math.floor(t/3)%2===0;t%3===0?Ce.organNote(n?110:130.81,.38,.22):(Ce.organNote(440,.28,.1),Ce.organNote(523.25,.28,.1))}Eb(i)}var xg=new Nt,vg=new Kt,yg=new R;function Px(i){if(i=Math.min(i,1/30),I.frozen)return;I.t+=i;let e=I.t;Jn.rotation.y=Math.sin(e*.45)*.035,I.wordScale+=(I.wordScaleGoal-I.wordScale)*(1-Math.exp(-4*i));let t=I.feedPulse>0?Math.sin(I.feedPulse*14)*.04*I.feedPulse:0;I.feedPulse=Math.max(0,(I.feedPulse||0)-i),Jn.scale.setScalar(I.wordScale*(1+t)),I.hush=Math.max(0,I.hush-i),zt.forEach((l,a)=>{if(!l.alive)return;l.recoilV+=(-60*l.recoil-7*l.recoilV)*i,l.recoil+=l.recoilV*i,l.wobble*=Math.exp(-3*i),l.flash*=Math.exp(-7*i);let c=l.mesh,h=l.mScale??1,f=l.stretch||1;c.position.set(l.rest.x+(l.mOff||0)+(l.kOff||0),l.rest.y+Math.sin(e*1.7+a*.8)*.05-(1-h)*l.size.y/2+(f-1)*h*l.size.y/2,l.rest.z+l.recoil),c.rotation.set(l.tiltX+Math.sin(e*21)*l.wobble*.4,Math.sin(e*17)*l.wobble,l.tiltZ+(l.kLean||0)),c.scale.set(h/Math.sqrt(l.squash),h*l.squash*f,h),l.feed=Math.max(0,(l.feed||0)-i*.5),l.mat.color.copy(l.base).lerp(CS,Math.min(l.feed,1)*.75).lerp(IS,Math.max(l.blush||0,l.kissBlush||0)*.55),l.mat.emissive.setRGB(l.flash*.9+l.feed*.05,l.flash*.45+l.feed*.05,l.flash*.2)}),nt.updateMatrixWorld(),I.charging&&(I.chargeT+=i,I.power=XS(I.chargeT)),I.heldAppear=Math.min(1,I.heldAppear+i/.35),Gn.visible=I.heldAppear>.02,Gn.position.lerpVectors(Lg,Ug,I.charging?Vs(I.power):0),Gn.position.y-=(1-Vs(I.heldAppear))*.6,I.charging&&I.power>=bd&&(Gn.position.x+=Math.sin(e*70)*.006),Gn.rotation.y+=i*.6;let n=Bt("fill");n.style.width=(I.power*100).toFixed(1)+"%",n.classList.toggle("max",I.power>=bd);let s=4,r=i/s;for(let l=Ws.length-1;l>=0;l--){let a=Ws[l];if(a.rest)continue;a.age+=i;let c=a.r;a.rc&&(a.age>6||!a.live)&&(a.rc=!1);let h=a.rc?MT(a):null;for(let u=0;u<s;u++){if(h&&a.vel.lerp(Sn.copy(h).sub(a.pos).normalize().multiplyScalar(Gg),1-Math.exp(-6*r)),a.straight&&(!a.live||a.pos.z<xt-4||a.age>2.5)&&(a.straight=!1),!a.straight&&!a.rc&&(a.vel.y-=Oo*r),a.live&&!a.straight&&!a.rc){a.t+=r;let v=a.brk,S=v.kx*Math.pow(Math.min(a.t/v.T,1.8),v.nx),T=v.ky*Math.pow(Math.min(a.t/v.T,1.8),v.ny);a.vel.addScaledVector(v.right,S*r),a.vel.y+=T*r}if(a.pos.addScaledVector(a.vel,r),a.live&&Mb(a),a.live&&YS(a))continue;a.live&&ZS(a),a.live&&pn.visible&&I.sunT>.6&&pT(a),Qt.ready&&TT(a),(I.evt||Zt.visible||ut.visible)&&iw(a),bl(a.pos,a.vel,c,yi,a.kind==="hoop"?.7:.4,.85)&&(a.live&&Ce.bounce(a.vel.length(),a.kind==="hoop"),a.live=!1);let d=Io.floorAt(a.pos.x,a.pos.z,a.pos.y)??0;if(a.pos.y<d+c){let v=-a.vel.y;a.pos.y=d+c,v>.8?(a.vel.y=v*(a.kind==="hoop"?.74:.42),a.vel.x*=a.kind==="hoop"?.92:.8,a.vel.z*=a.kind==="hoop"?.92:.8,v>(a.kind==="hoop"?1.2:2.5)&&Ce.bounce(v,a.kind==="hoop")):(a.vel.y=0,a.vel.x*=1-1.2*r,a.vel.z*=1-1.2*r),a.live=!1}let m=a.pos.x,_=a.pos.z-xt,g=Math.hypot(m,_);if(_<0&&Math.abs(Math.atan2(m,-_))<Ad){for(let v of Io.walls)if(a.pos.y>v.y0&&a.pos.y<v.y1&&g>v.R-c&&g<v.R+.4){let S=-m/g,T=-_/g,E=a.vel.x*S+a.vel.z*T;E<0&&(a.vel.x-=1.5*E*S,a.vel.z-=1.5*E*T),a.pos.x=-S*(v.R-c),a.pos.z=xt-T*(v.R-c),a.live=!1}}if(_<0&&g>Co-c&&g<Co+.6&&a.pos.y<1.4+c&&Math.abs(Math.atan2(m,-_))<Ad){let v=-m/g,S=-_/g,T=a.vel.x*v+a.vel.z*S;T<0&&(a.vel.x-=1.5*T*v,a.vel.z-=1.5*T*S),a.pos.x=-v*(Co-c),a.pos.z=xt-S*(Co-c),a.live=!1}}if(a.mesh.position.copy(a.pos),(a.kind==="sandwich"||a.kind==="sandwich2")&&!a.live&&!a.splatted){WT(a);continue}if(a.kind==="honey"&&!a.live&&!a.splatted){Ow(a);continue}a.wasLive&&!a.live&&!a.didHit&&UT(a),a.wasLive=a.live;let f=Math.hypot(a.vel.x,a.vel.z);if(a.pos.y<=c+.01&&f>.05&&a.kind!=="r"&&(a.spinAxis.set(a.vel.z,0,-a.vel.x).normalize(),a.spin=f/c),a.mesh.rotateOnWorldAxis(a.spinAxis,a.spin*i),a.live&&a.age>.03&&Id(a.pos,16777215,.12),!a.live&&f<.06&&Math.abs(a.vel.y)<.05&&a.age>1){let u=a.pos.y<=(Io.floorAt(a.pos.x,a.pos.z,a.pos.y)??0)+c+.02,d=Math.abs(a.pos.y-(kn+c))<.03;(u||d)&&(a.rest=!0,a.vel.set(0,0,0))}}oT(i),Jn.updateMatrixWorld(),Jn.getWorldQuaternion(vg);let o=0;for(let l=Vn.length-1;l>=0;l--){let a=Vn[l],c=a.mesh;if(a.rebuild){let h=a.rebuild;h.t+=i;let f=En(h.t/h.dur,0,1);if(f<1&&o++,h.t<0)continue;let u=Zi(f);xg.compose(a.letter.rest,Mr.identity(),Sn.set(1,1,1)).premultiply(Jn.matrixWorld),yg.copy(a.smp.p).applyMatrix4(xg),c.position.lerpVectors(h.from,yg,u),c.position.y+=Math.sin(Math.PI*u)*1.4,c.quaternion.slerpQuaternions(h.fromQ,Mr.copy(vg).multiply(a.smp.q),u);continue}if(!a.sleeping){a.vel.y-=Oo*i,c.position.addScaledVector(a.vel,i);let h=a.ang.length();h>1e-4&&(Mr.setFromAxisAngle(on.copy(a.ang).divideScalar(h),h*i),c.quaternion.premultiply(Mr));let f=!1;c.position.y<a.r&&(c.position.y=a.r,a.vel.y<0&&(a.vel.y*=-.3),a.vel.x*=.7,a.vel.z*=.7,a.ang.multiplyScalar(.6),f=!0);let u=bl(c.position,a.vel,a.r,yi,.25,.7);u&&u.y>.6&&(a.ang.multiplyScalar(.6),f=!0),f&&a.vel.lengthSq()<.12&&(a.sleeping=!0,a.vel.set(0,0,0))}a.kind==="chip"&&(a.life-=i,a.life<.5&&c.scale.copy(a.baseScale).multiplyScalar(Math.max(a.life/.5,.001)),a.life<=0&&(nt.remove(c),Vn.splice(l,1)))}for(let l=xl.length-1;l>=0;l--){let a=xl[l];a.life+=i;let c=a.life/a.max;a.sp.position.addScaledVector(a.vel,i),a.vel.multiplyScalar(Math.exp(-2*i)),a.sp.scale.setScalar((a.base??.3)+c*a.grow),a.sp.material.opacity=(a.op??.5)*(1-c),c>=1&&(nt.remove(a.sp),a.sp.material.dispose(),xl.splice(l,1))}I.phaseT+=i,I.phase==="demolished"&&I.phaseT>3.6&&tT(),I.phase==="rebuilding"&&I.phaseT>.5&&o===0&&nT(),Io.update(e,i),dT(i),vT(i),FT(i),OT(i),tw(i),Sb(i),au.lerp(Gd,1-Math.exp(-2*i)),I.shake*=Math.exp(-6*i),sn.position.copy(au).add(on.set(V(-1,1),V(-1,1),0).multiplyScalar(I.shake)),sn.lookAt(Cd)}var Gd=new R,_g=!1;function rp(i){let e=window.innerWidth,t=window.innerHeight;ui.setSize(e,t),Wd.setSize(e,t);let n=e/t;sn.aspect=n,sn.fov=n<1?62:50,sn.updateProjectionMatrix();let s=hu*I.wordScaleGoal/2+(n<1?1:1.6),r=Math.min(1,n*.9);Lg.set(.5*r,n<1?-.66:-.42,-1.6),Ug.set(.64*r,n<1?-.46:-.22,-1.45);let o=Math.max(14,s/(Math.tan(kh.degToRad(sn.fov/2))*n));Gd.set(0,1.8+(I.wordScaleGoal-1)*1.5,xt+o),(!_g||i!==!1)&&au.copy(Gd),_g=!0,Cd.y=2.3+(I.wordScaleGoal-1)*1.6,sn.position.copy(au),sn.lookAt(Cd)}window.addEventListener("resize",rp);rp();Cl();Su();var ou=performance.now();function Tb(){AS.capture(new R(0,3.2,xt+4.5),[Jn,Gn])}Nm().then(()=>setTimeout(Tb,50));var Mg=1/60;function Nx(i){Mg=Math.min((i-ou)/1e3,.1),Px((i-ou)/1e3),ou=i,Rx(),Wd.render(Mg),requestAnimationFrame(Nx)}Vd?window.__bvr={step(i=1,e=1/60){for(let t=0;t<i;t++)Px(e)},render(){Rx(),Wd.render(1/60)},throwAtLetter(i,e=1,t=0,n){n&&(I.call=n);let s=zt[i],r=s.samples.reduce((l,a)=>Math.hypot(a.p.x,a.p.y-t)<Math.hypot(l.p.x,l.p.y-t)?a:l),o=s.mesh.localToWorld(new R(r.p.x,r.p.y,s.front));I.heldAppear=1,yr(e,o)},charge(i){I.charging=!0,I.power=i,I.chargeT=i*.8},call(i){I.call=i,Su()},shakeOff:Tu,setWord(i){let e=0,t=[];zt.forEach((n,s)=>{n.ch===i[e]?e++:t.push(s)}),window.__bvr.killLetters(t)},get word(){return I.word},hoop:()=>Qt,throwAtLocal(i,e,t,n=.85){let s=zt[i];I.heldAppear=1,yr(n,s.mesh.localToWorld(new R(e,t,s.front)))},dropAt(i,e,t){let n=wl();nt.add(n);let s=new R(i,e,t);Ws.push({mesh:n,pos:s,vel:new R,live:!1,heater:!1,spinAxis:Sr.clone(),spin:0,age:0,t:0,brk:null,rest:!1,kind:"normal",r:Tl,straight:!1,prevCz:1/0,rc:!1,prevY:e,wasLive:!1,didHit:!0})},throwAtSun(i=1){I.heldAppear=1,yr(i,pn.position.clone())},get plague(){return I.plague},startEvent:(i,e)=>qg(i,e),throwAt(i,e,t,n=.85){I.heldAppear=1,yr(n,new R(i,e,t))},spawnHat:i=>Ex(zt[i]),startHorse:()=>vx(),startMower:()=>yx(),startRaccoon:()=>Mx(),crowdCount:()=>fn.count,extras:()=>({chicks:_l,catcherMan:Yi,mower:Pt,coon:Ke,horse:Vt,otherW:lt,stuckBalls:Ml,eggBalls:jd,kiss:I.kiss,tarpP:I.tarpP,heapN:I.heapN,hoardN:I.hoardN}),endEvent:()=>Il(),get evt(){return I.evt},wouter:()=>ut,mayorPos:()=>Er,throwThrough(i,e=1){let t=zt[i];I.heldAppear=1,yr(e,t.mesh.localToWorld(new R(0,0,t.front)))},killLetters(i){for(let e of i){let t=zt[e];t.alive&&(t.hp=0,zg(t,t.mesh.getWorldPosition(new R),new R(0,0,-20)))}},resume(){I.frozenAt=0,Xd()},balls:Ws,state:I,stats:An,letters:zt}:requestAnimationFrame(i=>{ou=i,Nx(i)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
