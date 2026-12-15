var Ad="170";var Ox=0,Yp=1,Fx=2;var gl=1,Bx=2,Ji=3,Ii=0,Pn=1,$e=2,Pi=0,io=1,Ts=2,$p=3,Kp=4,zx=5,hr=100,kx=101,Hx=102,Vx=103,Gx=104,Wx=200,Xx=201,qx=202,Yx=203,ou=204,au=205,$x=206,Kx=207,Zx=208,Jx=209,jx=210,Qx=211,t_=212,e_=213,n_=214,cu=0,lu=1,hu=2,ao=3,uu=4,du=5,fu=6,pu=7,dg=0,i_=1,s_=2,Es=0,Rd=1,Cd=2,Pd=3,Ra=4,r_=5,Id=6,Ld=7,Zp="attached",o_="detached",fg=300,co=301,lo=302,mu=303,gu=304,xl=306,fr=1e3,ji=1001,pa=1002,pn=1003,Dd=1004;var Qr=1005;var Cn=1006,ca=1007;var Ci=1008;var es=1009,pg=1010,mg=1011,ma=1012,Nd=1013,pr=1014,fi=1015,xi=1016,Ud=1017,Od=1018,ho=1020,gg=35902,xg=1021,_g=1022,qn=1023,yg=1024,vg=1025,so=1026,uo=1027,Fd=1028,Bd=1029,Mg=1030,zd=1031;var kd=1033,Pc=33776,Ic=33777,Lc=33778,Dc=33779,xu=35840,_u=35841,yu=35842,vu=35843,Mu=36196,Su=37492,bu=37496,Eu=37808,Tu=37809,wu=37810,Au=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Du=37817,Nu=37818,Uu=37819,Ou=37820,Fu=37821,Nc=36492,Bu=36494,zu=36495,Sg=36283,ku=36284,Hu=36285,Vu=36286,a_=2200,c_=2201,l_=2202,fo=2300,po=2301,Th=2302,to=2400,eo=2401,Uc=2402,Hd=2500,h_=2501,bg=0,_l=1,Ca=2,u_=3200,d_=3201;var Eg=0,f_=1,Ss="",sn="srgb",gn="srgb-linear",yl="linear",_e="srgb";var Br=7680;var Jp=519,p_=512,m_=513,g_=514,Tg=515,x_=516,__=517,y_=518,v_=519,Gu=35044;var jp="300 es",Qi=2e3,Oc=2001,ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,la=Math.PI/180,mo=180/Math.PI;function pi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function rn(r,t,e){return Math.max(t,Math.min(e,r))}function Vd(r,t){return(r%t+t)%t}function M_(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function S_(r,t,e){return r!==t?(e-r)/(t-r):0}function ha(r,t,e){return(1-e)*r+e*t}function b_(r,t,e,n){return ha(r,t,1-Math.exp(-e*n))}function E_(r,t=1){return t-Math.abs(Vd(r,t*2)-t)}function T_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function w_(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function A_(r,t){return r+Math.floor(Math.random()*(t-r+1))}function R_(r,t){return r+Math.random()*(t-r)}function C_(r){return r*(.5-Math.random())}function P_(r){r!==void 0&&(Qp=r);let t=Qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I_(r){return r*la}function L_(r){return r*mo}function D_(r){return(r&r-1)===0&&r!==0}function N_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function U_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function O_(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Se(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ae={DEG2RAD:la,RAD2DEG:mo,generateUUID:pi,clamp:rn,euclideanModulo:Vd,mapLinear:M_,inverseLerp:S_,lerp:ha,damp:b_,pingpong:E_,smoothstep:T_,smootherstep:w_,randInt:A_,randFloat:R_,randFloatSpread:C_,seededRandom:P_,degToRad:I_,radToDeg:L_,isPowerOfTwo:D_,ceilPowerOfTwo:N_,floorPowerOfTwo:U_,setQuaternionFromProperEuler:O_,normalize:Se,denormalize:di},rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],v=i[4],_=i[7],R=i[2],w=i[5],C=i[8];return s[0]=o*x+a*y+c*R,s[3]=o*g+a*v+c*w,s[6]=o*p+a*_+c*C,s[1]=l*x+h*y+u*R,s[4]=l*g+h*v+u*w,s[7]=l*p+h*_+u*C,s[2]=d*x+f*y+m*R,s[5]=d*g+f*v+m*w,s[8]=d*p+f*_+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wh.makeScale(t,e)),this}rotate(t){return this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new Vt;function wg(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ga(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function F_(){let r=ga("canvas");return r.style.display="block",r}var tm={};function oa(r){r in tm||(tm[r]=!0,console.warn(r))}function B_(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function z_(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function k_(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ss?yl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ts(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ro(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var em=[.64,.33,.3,.6,.15,.06],nm=[.2126,.7152,.0722],im=[.3127,.329],sm=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[gn]:{primaries:em,whitePoint:im,transfer:yl,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:nm,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:em,whitePoint:im,transfer:_e,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:nm,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var zr,Wu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zr===void 0&&(zr=ga("canvas")),zr.width=t.width,zr.height=t.height;let n=zr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ts(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H_=0,Fc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ah(i[o].image)):s.push(Ah(i[o]))}else s=Ah(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ah(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V_=0,on=class r extends ns{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ji,i=ji,s=Cn,o=Ci,a=qn,c=es,l=r.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=pi(),this.name="",this.source=new Fc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=fg;on.DEFAULT_ANISOTROPY=1;var ie=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(f+1)/2,R=(p+1)/2,w=(h+d)/4,C=(u+x)/4,A=(m+g)/4;return v>_&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=C/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=A/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=C/s,i=A/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xu=class extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bc=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qu=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var re=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),w=Math.atan2(R,p*y);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R}let _=a*y;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new T,om=new re,Yn=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),ic.subVectors(this.max,jo),kr.subVectors(t.a,jo),Hr.subVectors(t.b,jo),Vr.subVectors(t.c,jo),gs.subVectors(Hr,kr),xs.subVectors(Vr,Hr),ir.subVectors(kr,Vr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-ir.z,ir.y,gs.z,0,-gs.x,xs.z,0,-xs.x,ir.z,0,-ir.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-ir.y,ir.x,0];return!Ch(e,kr,Hr,Vr,ic)||(e=[1,0,0,0,1,0,0,0,1],!Ch(e,kr,Hr,Vr,ic))?!1:(sc.crossVectors(gs,xs),e=[sc.x,sc.y,sc.z],Ch(e,kr,Hr,Vr,ic))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xi=[new T,new T,new T,new T,new T,new T,new T,new T],ci=new T,nc=new Yn,kr=new T,Hr=new T,Vr=new T,gs=new T,xs=new T,ir=new T,jo=new T,ic=new T,sc=new T,sr=new T;function Ch(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){sr.fromArray(r,s);let a=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),c=t.dot(sr),l=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var G_=new Yn,Qo=new T,Ph=new T,bn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):G_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(Ph)),this.expandByPoint(Qo.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new T,Ih=new T,rc=new T,_s=new T,Lh=new T,oc=new T,Dh=new T,mr=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ih.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(Ih);let s=t.distanceTo(e)*.5,o=-this.direction.dot(rc),a=_s.dot(this.direction),c=-_s.dot(rc),l=_s.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ih).addScaledVector(rc,d),f}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),i=qi.dot(qi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,i,s){Lh.subVectors(e,t),oc.subVectors(n,t),Dh.crossVectors(Lh,oc);let o=this.direction.dot(Dh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,t);let c=a*this.direction.dot(oc.crossVectors(_s,oc));if(c<0)return null;let l=a*this.direction.dot(Lh.cross(_s));if(l<0||c+l>o)return null;let h=-a*_s.dot(Dh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Gr.setFromMatrixColumn(t,0).length(),s=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W_,t,X_)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ys.crossVectors(n,Nn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ys.crossVectors(n,Nn)),ys.normalize(),ac.crossVectors(Nn,ys),i[0]=ys.x,i[4]=ac.x,i[8]=Nn.x,i[1]=ys.y,i[5]=ac.y,i[9]=Nn.y,i[2]=ys.z,i[6]=ac.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],R=n[15],w=i[0],C=i[4],A=i[8],S=i[12],M=i[1],I=i[5],O=i[9],F=i[13],V=i[2],X=i[6],z=i[10],j=i[14],G=i[3],tt=i[7],ht=i[11],_t=i[15];return s[0]=o*w+a*M+c*V+l*G,s[4]=o*C+a*I+c*X+l*tt,s[8]=o*A+a*O+c*z+l*ht,s[12]=o*S+a*F+c*j+l*_t,s[1]=h*w+u*M+d*V+f*G,s[5]=h*C+u*I+d*X+f*tt,s[9]=h*A+u*O+d*z+f*ht,s[13]=h*S+u*F+d*j+f*_t,s[2]=m*w+x*M+g*V+p*G,s[6]=m*C+x*I+g*X+p*tt,s[10]=m*A+x*O+g*z+p*ht,s[14]=m*S+x*F+g*j+p*_t,s[3]=y*w+v*M+_*V+R*G,s[7]=y*C+v*I+_*X+R*tt,s[11]=y*A+v*O+_*z+R*ht,s[15]=y*S+v*F+_*j+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+x*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+g*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,R=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,w=e*y+n*v+i*_+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=y*C,t[1]=(x*d*s-u*g*s-x*i*f+n*g*f+u*i*p-n*d*p)*C,t[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*p+n*c*p)*C,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*C,t[4]=v*C,t[5]=(h*g*s-m*d*s+m*i*f-e*g*f-h*i*p+e*d*p)*C,t[6]=(m*c*s-o*g*s-m*i*l+e*g*l+o*i*p-e*c*p)*C,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*C,t[8]=_*C,t[9]=(m*u*s-h*x*s-m*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(o*x*s-m*a*s+m*n*l-e*x*l-o*n*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*g+e*u*g)*C,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,y=c*l,v=c*h,_=c*u,R=n.x,w=n.y,C=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+_)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+p))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+v)*C,i[9]=(g-y)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Gr.set(i[0],i[1],i[2]).length(),o=Gr.set(i[4],i[5],i[6]).length(),a=Gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],li.copy(this);let l=1/s,h=1/o,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Qi){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(a===Qi)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Oc)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Qi){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*l,f=(n+i)*h,m,x;if(a===Qi)m=(o+s)*u,x=-2*u;else if(a===Oc)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gr=new T,li=new Lt,W_=new T(0,0,0),X_=new T(1,1,1),ys=new T,ac=new T,Nn=new T,am=new Lt,cm=new re,$n=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return am.makeRotationFromQuaternion(t),this.setFromRotationMatrix(am,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q_=0,lm=new T,Wr=new re,Yi=new Lt,cc=new T,ta=new T,Y_=new T,$_=new re,hm=new T(1,0,0),um=new T(0,1,0),dm=new T(0,0,1),fm={type:"added"},K_={type:"removed"},Xr={type:"childadded",child:null},Nh={type:"childremoved",child:null},De=class r extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new T,e=new $n,n=new re,i=new T(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Vt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(hm,t)}rotateY(t){return this.rotateOnAxis(um,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return lm.copy(t).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hm,t)}translateY(t){return this.translateOnAxis(um,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cc.copy(t):cc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ta,cc,this.up):Yi.lookAt(cc,ta,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),Wr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K_),Nh.child=t,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fm),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,Y_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,$_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};De.DEFAULT_UP=new T(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new T,$i=new T,Uh=new T,Ki=new T,qr=new T,Yr=new T,pm=new T,Oh=new T,Fh=new T,Bh=new T,zh=new ie,kh=new ie,Hh=new ie,ur=class r{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){hi.subVectors(i,e),$i.subVectors(n,e),Uh.subVectors(t,e);let o=hi.dot(hi),a=hi.dot($i),c=hi.dot(Uh),l=$i.dot($i),h=$i.dot(Uh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return zh.setScalar(0),kh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),Hh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(zh,s.x),o.addScaledVector(kh,s.y),o.addScaledVector(Hh,s.z),o}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),$i.subVectors(t,e),hi.cross($i).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),hi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;qr.subVectors(i,n),Yr.subVectors(s,n),Oh.subVectors(t,n);let c=qr.dot(Oh),l=Yr.dot(Oh);if(c<=0&&l<=0)return e.copy(n);Fh.subVectors(t,i);let h=qr.dot(Fh),u=Yr.dot(Fh);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(qr,o);Bh.subVectors(t,s);let f=qr.dot(Bh),m=Yr.dot(Bh);if(m>=0&&f<=m)return e.copy(s);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Yr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return pm.subVectors(s,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(pm,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},lc={h:0,s:0,l:0};function Vh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Vd(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Vh(o,s,t+1/3),this.g=Vh(o,s,t),this.b=Vh(o,s,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Ag[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Qt.fromWorkingColorSpace(fn.copy(this),t),Math.round(rn(fn.r*255,0,255))*65536+Math.round(rn(fn.g*255,0,255))*256+Math.round(rn(fn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,i=fn.g,s=fn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=sn){Qt.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,i=fn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(lc);let n=ha(vs.h,lc.h,e),i=ha(vs.s,lc.s,e),s=ha(vs.l,lc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ct;ct.NAMES=Ag;var Z_=0,mn=class extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=pi(),this.name="",this.blending=io,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ou&&(n.blendSrc=this.blendSrc),this.blendDst!==au&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ke=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=dg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new T,hc=new rt,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hc.fromBufferAttribute(this,e),hc.applyMatrix3(t),this.setXY(e,hc.x,hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gu&&(t.usage=this.usage),t}};var zc=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kc=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},J_=0,Xn=new Lt,Gh=new De,$r=new T,Un=new Yn,ea=new Yn,nn=new T,Xt=class r extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wg(t)?kc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Un.min,ea.min),Un.expandByPoint(nn),nn.addVectors(Un.max,ea.max),Un.expandByPoint(nn)):(Un.expandByPoint(ea.min),Un.expandByPoint(ea.max))}Un.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)nn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&($r.fromBufferAttribute(t,l),nn.add($r)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new T,c[A]=new T;let l=new T,h=new T,u=new T,d=new rt,f=new rt,m=new rt,x=new T,g=new T;function p(A,S,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[A].add(x),a[S].add(x),a[M].add(x),c[A].add(g),c[S].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let M=y[A],I=M.start,O=M.count;for(let F=I,V=I+O;F<V;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new T,_=new T,R=new T,w=new T;function C(A){R.fromBufferAttribute(i,A),w.copy(R);let S=a[A];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(w,S);let I=_.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,S=y.length;A<S;++A){let M=y[A],I=M.start,O=M.count;for(let F=I,V=I+O;F<V;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,s=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mm=new Lt,rr=new mr,uc=new bn,gm=new T,dc=new T,fc=new T,pc=new T,Wh=new T,mc=new T,xm=new T,gc=new T,Ut=class extends De{constructor(t=new Xt,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){mc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Wh.fromBufferAttribute(u,t),o?mc.addScaledVector(Wh,h):mc.addScaledVector(Wh.sub(e),h))}e.add(mc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),rr.copy(t.ray).recast(t.near),!(uc.containsPoint(rr.origin)===!1&&(rr.intersectSphere(uc,gm)===null||rr.origin.distanceToSquared(gm)>(t.far-t.near)**2))&&(mm.copy(s).invert(),rr.copy(t.ray).applyMatrix4(mm),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=v;_<R;_+=3){let w=a.getX(_),C=a.getX(_+1),A=a.getX(_+2);i=xc(this,p,t,n,l,h,u,w,C,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=xc(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=v;_<R;_+=3){let w=_,C=_+1,A=_+2;i=xc(this,p,t,n,l,h,u,w,C,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;i=xc(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function j_(r,t,e,n,i,s,o,a){let c;if(t.side===Pn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Ii,a),c===null)return null;gc.copy(a),gc.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(gc);return l<e.near||l>e.far?null:{distance:l,point:gc.clone(),object:r}}function xc(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,dc),r.getVertexPosition(c,fc),r.getVertexPosition(l,pc);let h=j_(r,t,e,n,dc,fc,pc,xm);if(h){let u=new T;ur.getBarycoord(xm,dc,fc,pc,u),i&&(h.uv=ur.getInterpolatedAttribute(i,a,c,l,u,new rt)),s&&(h.uv1=ur.getInterpolatedAttribute(s,a,c,l,u,new rt)),o&&(h.normal=ur.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};ur.getNormal(dc,fc,pc,d.normal),h.face=d,h.barycoord=u}return h}var _a=class r extends Xt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function m(x,g,p,y,v,_,R,w,C,A,S){let M=_/C,I=R/A,O=_/2,F=R/2,V=w/2,X=C+1,z=A+1,j=0,G=0,tt=new T;for(let ht=0;ht<z;ht++){let _t=ht*I-F;for(let Dt=0;Dt<X;Dt++){let oe=Dt*M-O;tt[x]=oe*y,tt[g]=_t*v,tt[p]=V,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[p]=w>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Dt/C),u.push(1-ht/A),j+=1}}for(let ht=0;ht<A;ht++)for(let _t=0;_t<C;_t++){let Dt=d+_t+X*ht,oe=d+_t+X*(ht+1),q=d+(_t+1)+X*(ht+1),et=d+(_t+1)+X*ht;c.push(Dt,oe,et),c.push(oe,q,et),G+=6}a.addGroup(f,G,S),f+=G,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function go(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Mn(r){let t={};for(let e=0;e<r.length;e++){let n=go(r[e]);for(let i in n)t[i]=n[i]}return t}function Q_(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Rg(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Ls={clone:go,merge:Mn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends mn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=go(t.uniforms),this.uniformsGroups=Q_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hc=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new T,_m=new rt,ym=new rt,We=class extends Hc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,_m,ym),e.subVectors(ym,_m)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,Zr=1,Yu=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new We(Kr,Zr,t,e);i.layers=this.layers,this.add(i);let s=new We(Kr,Zr,t,e);s.layers=this.layers,this.add(s);let o=new We(Kr,Zr,t,e);o.layers=this.layers,this.add(o);let a=new We(Kr,Zr,t,e);a.layers=this.layers,this.add(a);let c=new We(Kr,Zr,t,e);c.layers=this.layers,this.add(c);let l=new We(Kr,Zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vc=class extends on{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:co,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$u=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Vc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _a(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Pi});s.uniforms.tEquirect.value=e;let o=new Ut(i,s),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Cn),new Yu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Xh=new T,ny=new T,iy=new Vt,ui=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Xh.subVectors(n,e).cross(ny.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||iy.getNormalMatrix(t),i=this.coplanarPoint(Xh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new bn,_c=new T,gr=class{constructor(t=new ui,e=new ui,n=new ui,i=new ui,s=new ui,o=new ui){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-s,d-l,g-f,_-p).normalize(),n[1].setComponents(c+s,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+m,_+y).normalize(),n[3].setComponents(c-o,d-h,g-m,_-y).normalize(),n[4].setComponents(c-a,d-u,g-x,_-v).normalize(),e===Qi)n[5].setComponents(c+a,d+u,g+x,_+v).normalize();else if(e===Oc)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_c.x=i.normal.x>0?t.max.x:t.min.x,_c.y=i.normal.y>0?t.max.y:t.min.y,_c.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cg(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function sy(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Gc=class r extends Xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*u-s;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;f.push(v,_,w),f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oy=`#ifdef USE_ALPHAHASH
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
#endif`,ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uy=`#ifdef USE_AOMAP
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
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fy=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,my=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_y=`#ifdef USE_IRIDESCENCE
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
#endif`,yy=`#ifdef USE_BUMPMAP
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ry=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Cy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Py=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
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
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zy=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Jy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,iv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pv=`#if defined( USE_POINTS_UV )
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
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,Rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Gv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`#include <common>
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
}`,uM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dM=`#define DISTANCE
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
}`,fM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`uniform float scale;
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
}`,xM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,yM=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,MM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,SM=`#define MATCAP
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
}`,bM=`#define MATCAP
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
}`,EM=`#define NORMAL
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
}`,TM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wM=`#define PHONG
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
}`,AM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,RM=`#define STANDARD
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
}`,CM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,PM=`#define TOON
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
}`,IM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,LM=`uniform float size;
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,UM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,OM=`uniform float rotation;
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
}`,FM=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:ry,alphahash_pars_fragment:oy,alphamap_fragment:ay,alphamap_pars_fragment:cy,alphatest_fragment:ly,alphatest_pars_fragment:hy,aomap_fragment:uy,aomap_pars_fragment:dy,batching_pars_vertex:fy,batching_vertex:py,begin_vertex:my,beginnormal_vertex:gy,bsdfs:xy,iridescence_fragment:_y,bumpmap_pars_fragment:yy,clipping_planes_fragment:vy,clipping_planes_pars_fragment:My,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:by,color_fragment:Ey,color_pars_fragment:Ty,color_pars_vertex:wy,color_vertex:Ay,common:Ry,cube_uv_reflection_fragment:Cy,defaultnormal_vertex:Py,displacementmap_pars_vertex:Iy,displacementmap_vertex:Ly,emissivemap_fragment:Dy,emissivemap_pars_fragment:Ny,colorspace_fragment:Uy,colorspace_pars_fragment:Oy,envmap_fragment:Fy,envmap_common_pars_fragment:By,envmap_pars_fragment:zy,envmap_pars_vertex:ky,envmap_physical_pars_fragment:Jy,envmap_vertex:Hy,fog_vertex:Vy,fog_pars_vertex:Gy,fog_fragment:Wy,fog_pars_fragment:Xy,gradientmap_pars_fragment:qy,lightmap_pars_fragment:Yy,lights_lambert_fragment:$y,lights_lambert_pars_fragment:Ky,lights_pars_begin:Zy,lights_toon_fragment:jy,lights_toon_pars_fragment:Qy,lights_phong_fragment:tv,lights_phong_pars_fragment:ev,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:cv,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:hv,map_fragment:uv,map_pars_fragment:dv,map_particle_fragment:fv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:xv,morphcolor_vertex:_v,morphnormal_vertex:yv,morphtarget_pars_vertex:vv,morphtarget_vertex:Mv,normal_fragment_begin:Sv,normal_fragment_maps:bv,normal_pars_fragment:Ev,normal_pars_vertex:Tv,normal_vertex:wv,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:Rv,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Iv,opaque_fragment:Lv,packing:Dv,premultiplied_alpha_fragment:Nv,project_vertex:Uv,dithering_fragment:Ov,dithering_pars_fragment:Fv,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Gv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:qv,skinnormal_vertex:Yv,specularmap_fragment:$v,specularmap_pars_fragment:Kv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:jv,transmission_pars_fragment:Qv,uv_pars_fragment:tM,uv_pars_vertex:eM,uv_vertex:nM,worldpos_vertex:iM,background_vert:sM,background_frag:rM,backgroundCube_vert:oM,backgroundCube_frag:aM,cube_vert:cM,cube_frag:lM,depth_vert:hM,depth_frag:uM,distanceRGBA_vert:dM,distanceRGBA_frag:fM,equirect_vert:pM,equirect_frag:mM,linedashed_vert:gM,linedashed_frag:xM,meshbasic_vert:_M,meshbasic_frag:yM,meshlambert_vert:vM,meshlambert_frag:MM,meshmatcap_vert:SM,meshmatcap_frag:bM,meshnormal_vert:EM,meshnormal_frag:TM,meshphong_vert:wM,meshphong_frag:AM,meshphysical_vert:RM,meshphysical_frag:CM,meshtoon_vert:PM,meshtoon_frag:IM,points_vert:LM,points_frag:DM,shadow_vert:NM,shadow_frag:UM,sprite_vert:OM,sprite_frag:FM},lt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ri={basic:{uniforms:Mn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Mn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Mn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Mn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Mn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Mn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Mn([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Mn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Mn([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Mn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Mn([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Mn([lt.common,lt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Mn([lt.lights,lt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ri.physical={uniforms:Mn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var yc={r:0,b:0,g:0},ar=new $n,BM=new Lt;function zM(r,t,e,n,i,s,o){let a=new ct(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===xl)?(h===void 0&&(h=new Ut(new _a(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:go(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ar.copy(v.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(BM.makeRotationFromEuler(ar)),h.material.toneMapped=Qt.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new Gc(2,2),new Fe({name:"BackgroundMaterial",uniforms:go(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(yc,Rg(r)),n.buffers.color.setClear(yc.r,yc.g,yc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function kM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,I,O,F,V){let X=!1,z=u(F,O,I);s!==z&&(s=z,l(s.object)),X=f(M,F,O,V),X&&m(M,F,O,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(M,I,O,F),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,I,O){let F=O.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let X=V[I.id];X===void 0&&(X={},V[I.id]=X);let z=X[F];return z===void 0&&(z=d(c()),X[F]=z),z}function d(M){let I=[],O=[],F=[];for(let V=0;V<e;V++)I[V]=0,O[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,I,O,F){let V=s.attributes,X=I.attributes,z=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let ht=V[G],_t=X[G];if(_t===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function m(M,I,O,F){let V={},X=I.attributes,z=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let ht=X[G];ht===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),V[G]=_t,z++}s.attributes=V,s.attributesNum=z,s.index=F}function x(){let M=s.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let O=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;O[M]=1,F[M]===0&&(r.enableVertexAttribArray(M),F[M]=1),V[M]!==I&&(r.vertexAttribDivisor(M,I),V[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let O=0,F=I.length;O<F;O++)I[O]!==M[O]&&(r.disableVertexAttribArray(O),I[O]=0)}function v(M,I,O,F,V,X,z){z===!0?r.vertexAttribIPointer(M,I,O,V,X):r.vertexAttribPointer(M,I,O,F,V,X)}function _(M,I,O,F){x();let V=F.attributes,X=O.getAttributes(),z=I.defaultAttributeValues;for(let j in X){let G=X[j];if(G.location>=0){let tt=V[j];if(tt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){let ht=tt.normalized,_t=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let oe=Dt.buffer,q=Dt.type,et=Dt.bytesPerElement,pt=q===r.INT||q===r.UNSIGNED_INT||tt.gpuType===Nd;if(tt.isInterleavedBufferAttribute){let nt=tt.data,St=nt.stride,yt=tt.offset;if(nt.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let wt=0;wt<G.locationSize;wt++)v(G.location+wt,_t/G.locationSize,q,ht,St*et,(yt+_t/G.locationSize*wt)*et,pt)}else{if(tt.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let nt=0;nt<G.locationSize;nt++)v(G.location+nt,_t/G.locationSize,q,ht,_t*et,_t/G.locationSize*nt*et,pt)}}else if(z!==void 0){let ht=z[j];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(G.location,ht);break;case 3:r.vertexAttrib3fv(G.location,ht);break;case 4:r.vertexAttrib4fv(G.location,ht);break;default:r.vertexAttrib1fv(G.location,ht)}}}}y()}function R(){A();for(let M in n){let I=n[M];for(let O in I){let F=I[O];for(let V in F)h(F[V].object),delete F[V];delete I[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let F=I[O];for(let V in F)h(F[V].object),delete F[V];delete I[O]}delete n[M.id]}function C(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let F=O[M.id];for(let V in F)h(F[V].object),delete F[V];delete O[M.id]}}function A(){S(),o=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function HM(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function VM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==qn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==es&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fi&&!A)}function c(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function GM(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ui,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{let y=s?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(m,d,v,f);for(let R=0;R!==v;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function WM(r){let t=new WeakMap;function e(o,a){return a===mu?o.mapping=co:a===gu&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mu||a===gu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $u(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ws=class extends Hc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},no=4,vm=[.125,.215,.35,.446,.526,.582],dr=20,qh=new ws,Mm=new ct,Yh=null,$h=0,Kh=0,Zh=!1,lr=(1+Math.sqrt(5))/2,Jr=1/lr,Sm=[new T(-lr,Jr,0),new T(lr,Jr,0),new T(-Jr,0,lr),new T(Jr,0,lr),new T(0,lr,-Jr),new T(0,lr,Jr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Wc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Yh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yh,$h,Kh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===co||t.mapping===lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:xi,format:qn,colorSpace:gn,depthBuffer:!1},i=bm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=XM(s)),this._blurMaterial=qM(s,t,e)}return i}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,qh)}_sceneToCubeUV(t,e,n,i){let a=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mm),h.toneMapping=Es,h.autoClear=!1;let f=new ke({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new Ut(new _a,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Mm),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;vc(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===co||t.mapping===lo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;vc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Sm[(i-s-1)%Sm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ut(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):dr;g>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let p=[],y=0;for(let C=0;C<dr;++C){let A=C/x,S=Math.exp(-A*A/2);p.push(S),C===0?y+=S:C<g&&(y+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let _=this._sizeLods[i],R=3*_*(i>v-no?i-v+no:0),w=4*(this._cubeSize-_);vc(e,R,w,3*_,2*_),c.setRenderTarget(e),c.render(u,qh)}};function XM(r){let t=[],e=[],n=[],i=r,s=r-no+1+vm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-no?c=vm[o-r+no-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,A=w>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];y.set(S,x*m*w),v.set(d,g*m*w);let M=[w,w,w,w,w,w];_.set(M,p*m*w)}let R=new Xt;R.setAttribute("position",new Ft(y,x)),R.setAttribute("uv",new Ft(v,g)),R.setAttribute("faceIndex",new Ft(_,p)),t.push(R),i>no&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bm(r,t,e){let n=new Sn(r,t,e);return n.texture.mapping=xl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function qM(r,t,e){let n=new Float32Array(dr),i=new T(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Em(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Tm(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function YM(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mu||c===gu,h=c===co||c===lo;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Wc(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Wc(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $M(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&oa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function KM(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let R=y[v+0],w=y[v+1],C=y[v+2];d.push(R,w,w,C,C,R)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let R=v+0,w=v+1,C=v+2;d.push(R,w,w,C,C,R)}}else return;let g=new(wg(d)?kc:zc)(d,1);g.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ZM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function JM(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function jM(r,t,e){let n=new WeakMap,i=new ie;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*R*4*u),C=new Bc(w,_,R,u);C.type=fi,C.needsUpdate=!0;let A=v*4;for(let M=0;M<u;M++){let I=g[M],O=p[M],F=y[M],V=_*R*4*M;for(let X=0;X<I.count;X++){let z=X*A;f===!0&&(i.fromBufferAttribute(I,X),w[V+z+0]=i.x,w[V+z+1]=i.y,w[V+z+2]=i.z,w[V+z+3]=0),m===!0&&(i.fromBufferAttribute(O,X),w[V+z+4]=i.x,w[V+z+5]=i.y,w[V+z+6]=i.z,w[V+z+7]=0),x===!0&&(i.fromBufferAttribute(F,X),w[V+z+8]=i.x,w[V+z+9]=i.y,w[V+z+10]=i.z,w[V+z+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new rt(_,R)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function QM(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Xc=class extends on{constructor(t,e,n,i,s,o,a,c,l,h=so){if(h!==so&&h!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===so&&(n=pr),n===void 0&&h===uo&&(n=ho),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pg=new on,wm=new Xc(1,1),Ig=new Bc,Lg=new qu,Dg=new Vc,Am=[],Rm=[],Cm=new Float32Array(16),Pm=new Float32Array(9),Im=new Float32Array(4);function To(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Am[i];if(s===void 0&&(s=new Float32Array(i),Am[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ke(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ze(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function vl(r,t){let e=Rm[t];e===void 0&&(e=new Int32Array(t),Rm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function tS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function eS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2fv(this.addr,t),Ze(e,t)}}function nS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;r.uniform3fv(this.addr,t),Ze(e,t)}}function iS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4fv(this.addr,t),Ze(e,t)}}function sS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Im.set(n),r.uniformMatrix2fv(this.addr,!1,Im),Ze(e,n)}}function rS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Pm.set(n),r.uniformMatrix3fv(this.addr,!1,Pm),Ze(e,n)}}function oS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;Cm.set(n),r.uniformMatrix4fv(this.addr,!1,Cm),Ze(e,n)}}function aS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function cS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2iv(this.addr,t),Ze(e,t)}}function lS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3iv(this.addr,t),Ze(e,t)}}function hS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4iv(this.addr,t),Ze(e,t)}}function uS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function dS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2uiv(this.addr,t),Ze(e,t)}}function fS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3uiv(this.addr,t),Ze(e,t)}}function pS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4uiv(this.addr,t),Ze(e,t)}}function mS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(wm.compareFunction=Tg,s=wm):s=Pg,e.setTexture2D(t||s,i)}function gS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lg,i)}function xS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dg,i)}function _S(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ig,i)}function yS(r){switch(r){case 5126:return tS;case 35664:return eS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return cS;case 35668:case 35672:return lS;case 35669:case 35673:return hS;case 5125:return uS;case 36294:return dS;case 36295:return fS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return _S}}function vS(r,t){r.uniform1fv(this.addr,t)}function MS(r,t){let e=To(t,this.size,2);r.uniform2fv(this.addr,e)}function SS(r,t){let e=To(t,this.size,3);r.uniform3fv(this.addr,e)}function bS(r,t){let e=To(t,this.size,4);r.uniform4fv(this.addr,e)}function ES(r,t){let e=To(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function TS(r,t){let e=To(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function wS(r,t){let e=To(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function AS(r,t){r.uniform1iv(this.addr,t)}function RS(r,t){r.uniform2iv(this.addr,t)}function CS(r,t){r.uniform3iv(this.addr,t)}function PS(r,t){r.uniform4iv(this.addr,t)}function IS(r,t){r.uniform1uiv(this.addr,t)}function LS(r,t){r.uniform2uiv(this.addr,t)}function DS(r,t){r.uniform3uiv(this.addr,t)}function NS(r,t){r.uniform4uiv(this.addr,t)}function US(r,t,e){let n=this.cache,i=t.length,s=vl(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Pg,s[o])}function OS(r,t,e){let n=this.cache,i=t.length,s=vl(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Lg,s[o])}function FS(r,t,e){let n=this.cache,i=t.length,s=vl(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Dg,s[o])}function BS(r,t,e){let n=this.cache,i=t.length,s=vl(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ig,s[o])}function zS(r){switch(r){case 5126:return vS;case 35664:return MS;case 35665:return SS;case 35666:return bS;case 35674:return ES;case 35675:return TS;case 35676:return wS;case 5124:case 35670:return AS;case 35667:case 35671:return RS;case 35668:case 35672:return CS;case 35669:case 35673:return PS;case 5125:return IS;case 36294:return LS;case 36295:return DS;case 36296:return NS;case 35678:case 36198:case 36298:case 36306:case 35682:return US;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return BS}}var Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yS(e.type)}},Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zS(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Lm(r,t){r.seq.push(t),r.map[t.id]=t}function kS(r,t,e){let n=r.name,i=n.length;for(Jh.lastIndex=0;;){let s=Jh.exec(n),o=Jh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lm(e,l===void 0?new Ku(a,r,t):new Zu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Ju(a),Lm(e,u)),e=u}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);kS(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Dm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var HS=37297,VS=0;function GS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nm=new Vt;function WS(r){Qt._getMatrix(Nm,Qt.workingColorSpace,r);let t=`mat3( ${Nm.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(r)){case yl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Um(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+GS(r.getShaderSource(t),o)}else return i}function XS(r,t){let e=WS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qS(r,t){let e;switch(t){case Rd:e="Linear";break;case Cd:e="Reinhard";break;case Pd:e="Cineon";break;case Ra:e="ACESFilmic";break;case Id:e="AgX";break;case Ld:e="Neutral";break;case r_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new T;function YS(){Qt.getLuminanceCoefficients(Mc);let r=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $S(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function KS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function aa(r){return r!==""}function Om(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(r){return r.replace(JS,QS)}var jS=new Map;function QS(r,t){let e=Ht[t];if(e===void 0){let n=jS.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ju(e)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(r){return r.replace(t1,e1)}function e1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zm(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Bx?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function i1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case co:case lo:t="ENVMAP_TYPE_CUBE";break;case xl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case lo:t="ENVMAP_MODE_REFRACTION";break}return t}function r1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case dg:t="ENVMAP_BLENDING_MULTIPLY";break;case i_:t="ENVMAP_BLENDING_MIX";break;case s_:t="ENVMAP_BLENDING_ADD";break}return t}function o1(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function a1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=n1(e),l=i1(e),h=s1(e),u=r1(e),d=o1(e),f=$S(e),m=KS(s),x=i.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(aa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(g=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Es?qS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,XS("linearToOutputTexel",e.outputColorSpace),YS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=ju(o),o=Om(o,e),o=Fm(o,e),a=ju(a),a=Om(a,e),a=Fm(a,e),o=Bm(o),a=Bm(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,R=Dm(i,i.VERTEX_SHADER,v),w=Dm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,R),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(I){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(w).trim(),X=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,R,w);else{let j=Um(i,R,"vertex"),G=Um(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+j+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||V==="")&&(z=!1);z&&(I.diagnostics={runnable:X,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(R),i.deleteShader(w),A=new oo(i,x),S=ZS(i,x)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,HS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=VS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var c1=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}};function l1(r,t,e,n,i,s,o){let a=new xa,c=new Qu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,O,F){let V=O.fog,X=F.geometry,z=S.isMeshStandardMaterial?O.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),G=j&&j.mapping===xl?j.image.height:null,tt=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=ht!==void 0?ht.length:0,Dt=0;X.morphAttributes.position!==void 0&&(Dt=1),X.morphAttributes.normal!==void 0&&(Dt=2),X.morphAttributes.color!==void 0&&(Dt=3);let oe,q,et,pt;if(tt){let Me=Ri[tt];oe=Me.vertexShader,q=Me.fragmentShader}else oe=S.vertexShader,q=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),pt=c.getFragmentShaderID(S);let nt=r.getRenderTarget(),St=r.state.buffers.depth.getReversed(),yt=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,ce=!!S.map,zt=!!S.matcap,me=!!j,D=!!S.aoMap,hn=!!S.lightMap,Jt=!!S.bumpMap,jt=!!S.normalMap,Ct=!!S.displacementMap,ve=!!S.emissiveMap,Rt=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,B=S.clearcoat>0,$=S.dispersion>0,Z=S.iridescence>0,Y=S.sheen>0,Mt=S.transmission>0,at=b&&!!S.anisotropyMap,ut=B&&!!S.clearcoatMap,Kt=B&&!!S.clearcoatNormalMap,Q=B&&!!S.clearcoatRoughnessMap,gt=Z&&!!S.iridescenceMap,It=Z&&!!S.iridescenceThicknessMap,Nt=Y&&!!S.sheenColorMap,xt=Y&&!!S.sheenRoughnessMap,ne=!!S.specularMap,Ot=!!S.specularColorMap,he=!!S.specularIntensityMap,L=Mt&&!!S.transmissionMap,ot=Mt&&!!S.thicknessMap,W=!!S.gradientMap,K=!!S.alphaMap,mt=S.alphaTest>0,dt=!!S.alphaHash,Yt=!!S.extensions,He=Es;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(He=r.toneMapping);let un={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:q,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:yt,instancingColor:yt&&F.instanceColor!==null,instancingMorph:yt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?r.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:gn,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:zt,envMap:me,envMapMode:me&&j.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:hn,bumpMap:Jt,normalMap:jt,displacementMap:d&&Ct,emissiveMap:ve,normalMapObjectSpace:jt&&S.normalMapType===f_,normalMapTangentSpace:jt&&S.normalMapType===Eg,metalnessMap:Rt,roughnessMap:P,anisotropy:b,anisotropyMap:at,clearcoat:B,clearcoatMap:ut,clearcoatNormalMap:Kt,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:Y,sheenColorMap:Nt,sheenRoughnessMap:xt,specularMap:ne,specularColorMap:Ot,specularIntensityMap:he,transmission:Mt,transmissionMap:L,thicknessMap:ot,gradientMap:W,opaque:S.transparent===!1&&S.blending===io&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:dt,combine:S.combine,mapUv:ce&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:hn&&x(S.lightMap.channel),bumpMapUv:Jt&&x(S.bumpMap.channel),normalMapUv:jt&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:ve&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:at&&x(S.anisotropyMap.channel),clearcoatMapUv:ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:Ot&&x(S.specularColorMap.channel),specularIntensityMapUv:he&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ot&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(jt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(ce||K),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:He,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$e,flipSided:S.side===Pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return un.vertexUv1s=l.has(1),un.vertexUv2s=l.has(2),un.vertexUv3s=l.has(3),l.clear(),un}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=m[S.type],I;if(M){let O=Ri[M];I=Ls.clone(O.uniforms)}else I=S.uniforms;return I}function R(S,M){let I;for(let O=0,F=h.length;O<F;O++){let V=h[O];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new a1(r,M,S,s),h.push(I)),I}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:A}}function h1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function u1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function km(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Hm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||u1),n.length>1&&n.sort(d||km),i.length>1&&i.sort(d||km)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function d1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Hm,r.set(n,[o])):i>=s.length?(o=new Hm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function f1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new ct};break;case"SpotLight":e={position:new T,direction:new T,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new T,halfWidth:new T,halfHeight:new T};break}return r[t.id]=e,e}}}function p1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var m1=0;function g1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function x1(r){let t=new f1,e=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let i=new T,s=new Lt,o=new Lt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,R=0,w=0,C=0;l.sort(g1);for(let S=0,M=l.length;S<M;S++){let I=l[S],O=I.color,F=I.intensity,V=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],F);C++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=z,f++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(O).multiplyScalar(F),z.distance=V,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[x]=z;let j=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,j.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(O).multiplyScalar(F),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=z,g++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=z,m++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(F),z.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=z,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=C,n.version=m1++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Vm(r){let t=new x1(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function _1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Vm(r),t.set(i,[a])):s>=o.length?(a=new Vm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ed=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=u_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nd=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M1(r,t,e){let n=new gr,i=new rt,s=new rt,o=new ie,a=new ed({depthPacking:d_}),c=new nd,l={},h=e.maxTextureSize,u={[Ii]:Pn,[Pn]:Ii,[$e]:$e},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:y1,fragmentShader:v1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Xt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(w,C,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Pi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Ji&&this.type===Ji,V=p===Ji&&this.type!==Ji;for(let X=0,z=w.length;X<z;X++){let j=w[X],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let tt=G.getFrameExtents();if(i.multiply(tt),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||F===!0||V===!0){let _t=this.type!==Ji?{minFilter:pn,magFilter:pn}:{};G.map!==null&&G.map.dispose(),G.map=new Sn(i.x,i.y,_t),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let ht=G.getViewportCount();for(let _t=0;_t<ht;_t++){let Dt=G.getViewport(_t);o.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),O.viewport(o),G.updateMatrices(j,_t),n=G.getFrustum(),_(C,A,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Ji&&y(G,A),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,M,I)};function y(w,C){let A=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Sn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(C,null,A,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(C,null,A,f,x,null)}function v(w,C,A,S){let M=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?c:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=M.uuid,F=C.uuid,V=l[O];V===void 0&&(V={},l[O]=V);let X=V[F];X===void 0&&(X=M.clone(),V[F]=X,C.addEventListener("dispose",R)),M=X}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Ji?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=r.properties.get(M);O.light=A}return M}function _(w,C,A,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ji)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let X=F.groups;for(let z=0,j=X.length;z<j;z++){let G=X[z],tt=V[G.materialIndex];if(tt&&tt.visible){let ht=v(w,tt,S,M);w.onBeforeShadow(r,w,C,A,F,ht,G),r.renderBufferDirect(A,null,F,ht,w,G),w.onAfterShadow(r,w,C,A,F,ht,G)}}}else if(V.visible){let X=v(w,V,S,M);w.onBeforeShadow(r,w,C,A,F,X,null),r.renderBufferDirect(A,null,F,X,w,null),w.onAfterShadow(r,w,C,A,F,X,null)}}let O=w.children;for(let F=0,V=O.length;F<V;F++)_(O[F],C,A,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(let A in l){let S=l[A],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var S1={[cu]:lu,[hu]:fu,[uu]:pu,[ao]:du,[lu]:cu,[fu]:hu,[pu]:uu,[du]:ao};function b1(r,t){function e(){let L=!1,ot=new ie,W=null,K=new ie(0,0,0,0);return{setMask:function(mt){W!==mt&&!L&&(r.colorMask(mt,mt,mt,mt),W=mt)},setLocked:function(mt){L=mt},setClear:function(mt,dt,Yt,He,un){un===!0&&(mt*=He,dt*=He,Yt*=He),ot.set(mt,dt,Yt,He),K.equals(ot)===!1&&(r.clearColor(mt,dt,Yt,He),K.copy(ot))},reset:function(){L=!1,W=null,K.set(-1,0,0,0)}}}function n(){let L=!1,ot=!1,W=null,K=null,mt=null;return{setReversed:function(dt){if(ot!==dt){let Yt=t.get("EXT_clip_control");ot?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let He=mt;mt=null,this.setClear(He)}ot=dt},getReversed:function(){return ot},setTest:function(dt){dt?nt(r.DEPTH_TEST):St(r.DEPTH_TEST)},setMask:function(dt){W!==dt&&!L&&(r.depthMask(dt),W=dt)},setFunc:function(dt){if(ot&&(dt=S1[dt]),K!==dt){switch(dt){case cu:r.depthFunc(r.NEVER);break;case lu:r.depthFunc(r.ALWAYS);break;case hu:r.depthFunc(r.LESS);break;case ao:r.depthFunc(r.LEQUAL);break;case uu:r.depthFunc(r.EQUAL);break;case du:r.depthFunc(r.GEQUAL);break;case fu:r.depthFunc(r.GREATER);break;case pu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=dt}},setLocked:function(dt){L=dt},setClear:function(dt){mt!==dt&&(ot&&(dt=1-dt),r.clearDepth(dt),mt=dt)},reset:function(){L=!1,W=null,K=null,mt=null,ot=!1}}}function i(){let L=!1,ot=null,W=null,K=null,mt=null,dt=null,Yt=null,He=null,un=null;return{setTest:function(Me){L||(Me?nt(r.STENCIL_TEST):St(r.STENCIL_TEST))},setMask:function(Me){ot!==Me&&!L&&(r.stencilMask(Me),ot=Me)},setFunc:function(Me,oi,Gi){(W!==Me||K!==oi||mt!==Gi)&&(r.stencilFunc(Me,oi,Gi),W=Me,K=oi,mt=Gi)},setOp:function(Me,oi,Gi){(dt!==Me||Yt!==oi||He!==Gi)&&(r.stencilOp(Me,oi,Gi),dt=Me,Yt=oi,He=Gi)},setLocked:function(Me){L=Me},setClear:function(Me){un!==Me&&(r.clearStencil(Me),un=Me)},reset:function(){L=!1,ot=null,W=null,K=null,mt=null,dt=null,Yt=null,He=null,un=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,R=null,w=null,C=new ct(0,0,0),A=0,S=!1,M=null,I=null,O=null,F=null,V=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=j>=2);let tt=null,ht={},_t=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),oe=new ie().fromArray(_t),q=new ie().fromArray(Dt);function et(L,ot,W,K){let mt=new Uint8Array(4),dt=r.createTexture();r.bindTexture(L,dt),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Yt=0;Yt<W;Yt++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(ot+Yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return dt}let pt={};pt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),pt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(r.DEPTH_TEST),o.setFunc(ao),Jt(!1),jt(Yp),nt(r.CULL_FACE),D(Pi);function nt(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function St(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function yt(L,ot){return u[L]!==ot?(r.bindFramebuffer(L,ot),u[L]=ot,L===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),L===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function wt(L,ot){let W=f,K=!1;if(L){W=d.get(ot),W===void 0&&(W=[],d.set(ot,W));let mt=L.textures;if(W.length!==mt.length||W[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Yt=mt.length;dt<Yt;dt++)W[dt]=r.COLOR_ATTACHMENT0+dt;W.length=mt.length,K=!0}}else W[0]!==r.BACK&&(W[0]=r.BACK,K=!0);K&&r.drawBuffers(W)}function ce(L){return m!==L?(r.useProgram(L),m=L,!0):!1}let zt={[hr]:r.FUNC_ADD,[kx]:r.FUNC_SUBTRACT,[Hx]:r.FUNC_REVERSE_SUBTRACT};zt[Vx]=r.MIN,zt[Gx]=r.MAX;let me={[Wx]:r.ZERO,[Xx]:r.ONE,[qx]:r.SRC_COLOR,[ou]:r.SRC_ALPHA,[jx]:r.SRC_ALPHA_SATURATE,[Zx]:r.DST_COLOR,[$x]:r.DST_ALPHA,[Yx]:r.ONE_MINUS_SRC_COLOR,[au]:r.ONE_MINUS_SRC_ALPHA,[Jx]:r.ONE_MINUS_DST_COLOR,[Kx]:r.ONE_MINUS_DST_ALPHA,[Qx]:r.CONSTANT_COLOR,[t_]:r.ONE_MINUS_CONSTANT_COLOR,[e_]:r.CONSTANT_ALPHA,[n_]:r.ONE_MINUS_CONSTANT_ALPHA};function D(L,ot,W,K,mt,dt,Yt,He,un,Me){if(L===Pi){x===!0&&(St(r.BLEND),x=!1);return}if(x===!1&&(nt(r.BLEND),x=!0),L!==zx){if(L!==g||Me!==S){if((p!==hr||_!==hr)&&(r.blendEquation(r.FUNC_ADD),p=hr,_=hr),Me)switch(L){case io:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ts:r.blendFunc(r.ONE,r.ONE);break;case $p:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kp:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case io:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ts:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case $p:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kp:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,v=null,R=null,w=null,C.set(0,0,0),A=0,g=L,S=Me}return}mt=mt||ot,dt=dt||W,Yt=Yt||K,(ot!==p||mt!==_)&&(r.blendEquationSeparate(zt[ot],zt[mt]),p=ot,_=mt),(W!==y||K!==v||dt!==R||Yt!==w)&&(r.blendFuncSeparate(me[W],me[K],me[dt],me[Yt]),y=W,v=K,R=dt,w=Yt),(He.equals(C)===!1||un!==A)&&(r.blendColor(He.r,He.g,He.b,un),C.copy(He),A=un),g=L,S=!1}function hn(L,ot){L.side===$e?St(r.CULL_FACE):nt(r.CULL_FACE);let W=L.side===Pn;ot&&(W=!W),Jt(W),L.blending===io&&L.transparent===!1?D(Pi):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let K=L.stencilWrite;a.setTest(K),K&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?nt(r.SAMPLE_ALPHA_TO_COVERAGE):St(r.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(L){M!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),M=L)}function jt(L){L!==Ox?(nt(r.CULL_FACE),L!==I&&(L===Yp?r.cullFace(r.BACK):L===Fx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):St(r.CULL_FACE),I=L}function Ct(L){L!==O&&(z&&r.lineWidth(L),O=L)}function ve(L,ot,W){L?(nt(r.POLYGON_OFFSET_FILL),(F!==ot||V!==W)&&(r.polygonOffset(ot,W),F=ot,V=W)):St(r.POLYGON_OFFSET_FILL)}function Rt(L){L?nt(r.SCISSOR_TEST):St(r.SCISSOR_TEST)}function P(L){L===void 0&&(L=r.TEXTURE0+X-1),tt!==L&&(r.activeTexture(L),tt=L)}function b(L,ot,W){W===void 0&&(tt===null?W=r.TEXTURE0+X-1:W=tt);let K=ht[W];K===void 0&&(K={type:void 0,texture:void 0},ht[W]=K),(K.type!==L||K.texture!==ot)&&(tt!==W&&(r.activeTexture(W),tt=W),r.bindTexture(L,ot||pt[L]),K.type=L,K.texture=ot)}function B(){let L=ht[tt];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Nt(L){oe.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),oe.copy(L))}function xt(L){q.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function ne(L,ot){let W=l.get(ot);W===void 0&&(W=new WeakMap,l.set(ot,W));let K=W.get(L);K===void 0&&(K=r.getUniformBlockIndex(ot,L.name),W.set(L,K))}function Ot(L,ot){let K=l.get(ot).get(L);c.get(ot)!==K&&(r.uniformBlockBinding(ot,K,L.__bindingPointIndex),c.set(ot,K))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,ht={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,R=null,w=null,C=new ct(0,0,0),A=0,S=!1,M=null,I=null,O=null,F=null,V=null,oe.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:St,bindFramebuffer:yt,drawBuffers:wt,useProgram:ce,setBlending:D,setMaterial:hn,setFlipSided:Jt,setCullFace:jt,setLineWidth:Ct,setPolygonOffset:ve,setScissorTest:Rt,activeTexture:P,bindTexture:b,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:gt,texImage3D:It,updateUBOMapping:ne,uniformBlockBinding:Ot,texStorage2D:Kt,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:Nt,viewport:xt,reset:he}}function Gm(r,t,e,n){let i=E1(n);switch(e){case xg:return r*t;case yg:return r*t;case vg:return r*t*2;case Fd:return r*t/i.components*i.byteLength;case Bd:return r*t/i.components*i.byteLength;case Mg:return r*t*2/i.components*i.byteLength;case zd:return r*t*2/i.components*i.byteLength;case _g:return r*t*3/i.components*i.byteLength;case qn:return r*t*4/i.components*i.byteLength;case kd:return r*t*4/i.components*i.byteLength;case Pc:case Ic:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Dc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _u:case vu:return Math.max(r,16)*Math.max(t,8)/4;case xu:case yu:return Math.max(r,8)*Math.max(t,8)/2;case Mu:case Su:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case bu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case wu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Au:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Lu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Du:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Uu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ou:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Fu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Bu:case zu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Sg:case ku:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Hu:case Vu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E1(r){switch(r){case es:case pg:return{byteLength:1,components:1};case ma:case mg:case xi:return{byteLength:2,components:1};case Ud:case Od:return{byteLength:2,components:4};case pr:case Nd:case fi:return{byteLength:4,components:1};case gg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function T1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):ga("canvas")}function x(P,b,B){let $=1,Z=Rt(P);if((Z.width>B||Z.height>B)&&($=B/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor($*Z.width),Mt=Math.floor($*Z.height);u===void 0&&(u=m(Y,Mt));let at=b?m(Y,Mt):u;return at.width=Y,at.height=Mt,at.getContext("2d").drawImage(P,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+Mt+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,b,B,$,Z=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=b;if(b===r.RED&&(B===r.FLOAT&&(Y=r.R32F),B===r.HALF_FLOAT&&(Y=r.R16F),B===r.UNSIGNED_BYTE&&(Y=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.R8UI),B===r.UNSIGNED_SHORT&&(Y=r.R16UI),B===r.UNSIGNED_INT&&(Y=r.R32UI),B===r.BYTE&&(Y=r.R8I),B===r.SHORT&&(Y=r.R16I),B===r.INT&&(Y=r.R32I)),b===r.RG&&(B===r.FLOAT&&(Y=r.RG32F),B===r.HALF_FLOAT&&(Y=r.RG16F),B===r.UNSIGNED_BYTE&&(Y=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RG8UI),B===r.UNSIGNED_SHORT&&(Y=r.RG16UI),B===r.UNSIGNED_INT&&(Y=r.RG32UI),B===r.BYTE&&(Y=r.RG8I),B===r.SHORT&&(Y=r.RG16I),B===r.INT&&(Y=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),B===r.UNSIGNED_INT&&(Y=r.RGB32UI),B===r.BYTE&&(Y=r.RGB8I),B===r.SHORT&&(Y=r.RGB16I),B===r.INT&&(Y=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),B===r.UNSIGNED_INT&&(Y=r.RGBA32UI),B===r.BYTE&&(Y=r.RGBA8I),B===r.SHORT&&(Y=r.RGBA16I),B===r.INT&&(Y=r.RGBA32I)),b===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),b===r.RGBA){let Mt=Z?yl:Qt.getTransfer($);B===r.FLOAT&&(Y=r.RGBA32F),B===r.HALF_FLOAT&&(Y=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Y=Mt===_e?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(P,b){let B;return P?b===null||b===pr||b===ho?B=r.DEPTH24_STENCIL8:b===fi?B=r.DEPTH32F_STENCIL8:b===ma&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pr||b===ho?B=r.DEPTH_COMPONENT24:b===fi?B=r.DEPTH_COMPONENT32F:b===ma&&(B=r.DEPTH_COMPONENT16),B}function R(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){let b=P.target;b.removeEventListener("dispose",w),A(b),b.isVideoTexture&&h.delete(b)}function C(P){let b=P.target;b.removeEventListener("dispose",C),M(b)}function A(P){let b=n.get(P);if(b.__webglInit===void 0)return;let B=P.source,$=d.get(B);if($){let Z=$[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(P),Object.keys($).length===0&&d.delete(B)}n.remove(P)}function S(P){let b=n.get(P);r.deleteTexture(b.__webglTexture);let B=P.source,$=d.get(B);delete $[b.__cacheKey],o.memory.textures--}function M(P){let b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let Z=0;Z<b.__webglFramebuffer[$].length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[$][Z]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=P.textures;for(let $=0,Z=B.length;$<Z;$++){let Y=n.get(B[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(P)}let I=0;function O(){I=0}function F(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function V(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function X(P,b){let B=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,P,b);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function z(P,b){let B=n.get(P);if(P.version>0&&B.__version!==P.version){q(B,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function j(P,b){let B=n.get(P);if(P.version>0&&B.__version!==P.version){q(B,P,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function G(P,b){let B=n.get(P);if(P.version>0&&B.__version!==P.version){et(B,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}let tt={[fr]:r.REPEAT,[ji]:r.CLAMP_TO_EDGE,[pa]:r.MIRRORED_REPEAT},ht={[pn]:r.NEAREST,[Dd]:r.NEAREST_MIPMAP_NEAREST,[Qr]:r.NEAREST_MIPMAP_LINEAR,[Cn]:r.LINEAR,[ca]:r.LINEAR_MIPMAP_NEAREST,[Ci]:r.LINEAR_MIPMAP_LINEAR},_t={[p_]:r.NEVER,[v_]:r.ALWAYS,[m_]:r.LESS,[Tg]:r.LEQUAL,[g_]:r.EQUAL,[y_]:r.GEQUAL,[x_]:r.GREATER,[__]:r.NOTEQUAL};function Dt(P,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===ca||b.magFilter===Qr||b.magFilter===Ci||b.minFilter===Cn||b.minFilter===ca||b.minFilter===Qr||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,tt[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,tt[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,tt[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ht[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Qr&&b.minFilter!==Ci||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function oe(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));let $=b.source,Z=d.get($);Z===void 0&&(Z={},d.set($,Z));let Y=V(b);if(Y!==P.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[Y].usedTimes++;let Mt=Z[P.__cacheKey];Mt!==void 0&&(Z[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),P.__cacheKey=Y,P.__webglTexture=Z[Y].texture}return B}function q(P,b,B){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);let Z=oe(P,b),Y=b.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+B);let Mt=n.get(Y);if(Y.version!==Mt.__version||Z===!0){e.activeTexture(r.TEXTURE0+B);let at=Qt.getPrimaries(Qt.workingColorSpace),ut=b.colorSpace===Ss?null:Qt.getPrimaries(b.colorSpace),Kt=b.colorSpace===Ss||at===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Q=x(b.image,!1,i.maxTextureSize);Q=ve(b,Q);let gt=s.convert(b.format,b.colorSpace),It=s.convert(b.type),Nt=v(b.internalFormat,gt,It,b.colorSpace,b.isVideoTexture);Dt($,b);let xt,ne=b.mipmaps,Ot=b.isVideoTexture!==!0,he=Mt.__version===void 0||Z===!0,L=Y.dataReady,ot=R(b,Q);if(b.isDepthTexture)Nt=_(b.format===uo,b.type),he&&(Ot?e.texStorage2D(r.TEXTURE_2D,1,Nt,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,Nt,Q.width,Q.height,0,gt,It,null));else if(b.isDataTexture)if(ne.length>0){Ot&&he&&e.texStorage2D(r.TEXTURE_2D,ot,Nt,ne[0].width,ne[0].height);for(let W=0,K=ne.length;W<K;W++)xt=ne[W],Ot?L&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,xt.width,xt.height,gt,It,xt.data):e.texImage2D(r.TEXTURE_2D,W,Nt,xt.width,xt.height,0,gt,It,xt.data);b.generateMipmaps=!1}else Ot?(he&&e.texStorage2D(r.TEXTURE_2D,ot,Nt,Q.width,Q.height),L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Q.width,Q.height,gt,It,Q.data)):e.texImage2D(r.TEXTURE_2D,0,Nt,Q.width,Q.height,0,gt,It,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Nt,ne[0].width,ne[0].height,Q.depth);for(let W=0,K=ne.length;W<K;W++)if(xt=ne[W],b.format!==qn)if(gt!==null)if(Ot){if(L)if(b.layerUpdates.size>0){let mt=Gm(xt.width,xt.height,b.format,b.type);for(let dt of b.layerUpdates){let Yt=xt.data.subarray(dt*mt/xt.data.BYTES_PER_ELEMENT,(dt+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,dt,xt.width,xt.height,1,gt,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,Q.depth,gt,xt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,W,Nt,xt.width,xt.height,Q.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,xt.width,xt.height,Q.depth,gt,It,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,W,Nt,xt.width,xt.height,Q.depth,0,gt,It,xt.data)}else{Ot&&he&&e.texStorage2D(r.TEXTURE_2D,ot,Nt,ne[0].width,ne[0].height);for(let W=0,K=ne.length;W<K;W++)xt=ne[W],b.format!==qn?gt!==null?Ot?L&&e.compressedTexSubImage2D(r.TEXTURE_2D,W,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,W,Nt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,xt.width,xt.height,gt,It,xt.data):e.texImage2D(r.TEXTURE_2D,W,Nt,xt.width,xt.height,0,gt,It,xt.data)}else if(b.isDataArrayTexture)if(Ot){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Nt,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){let W=Gm(Q.width,Q.height,b.format,b.type);for(let K of b.layerUpdates){let mt=Q.data.subarray(K*W/Q.data.BYTES_PER_ELEMENT,(K+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,gt,It,mt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Nt,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(b.isData3DTexture)Ot?(he&&e.texStorage3D(r.TEXTURE_3D,ot,Nt,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,It,Q.data)):e.texImage3D(r.TEXTURE_3D,0,Nt,Q.width,Q.height,Q.depth,0,gt,It,Q.data);else if(b.isFramebufferTexture){if(he)if(Ot)e.texStorage2D(r.TEXTURE_2D,ot,Nt,Q.width,Q.height);else{let W=Q.width,K=Q.height;for(let mt=0;mt<ot;mt++)e.texImage2D(r.TEXTURE_2D,mt,Nt,W,K,0,gt,It,null),W>>=1,K>>=1}}else if(ne.length>0){if(Ot&&he){let W=Rt(ne[0]);e.texStorage2D(r.TEXTURE_2D,ot,Nt,W.width,W.height)}for(let W=0,K=ne.length;W<K;W++)xt=ne[W],Ot?L&&e.texSubImage2D(r.TEXTURE_2D,W,0,0,gt,It,xt):e.texImage2D(r.TEXTURE_2D,W,Nt,gt,It,xt);b.generateMipmaps=!1}else if(Ot){if(he){let W=Rt(Q);e.texStorage2D(r.TEXTURE_2D,ot,Nt,W.width,W.height)}L&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,It,Q)}else e.texImage2D(r.TEXTURE_2D,0,Nt,gt,It,Q);g(b)&&p($),Mt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function et(P,b,B){if(b.image.length!==6)return;let $=oe(P,b),Z=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+B);let Y=n.get(Z);if(Z.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+B);let Mt=Qt.getPrimaries(Qt.workingColorSpace),at=b.colorSpace===Ss?null:Qt.getPrimaries(b.colorSpace),ut=b.colorSpace===Ss||Mt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Kt&&!Q?gt[K]=x(b.image[K],!0,i.maxCubemapSize):gt[K]=Q?b.image[K].image:b.image[K],gt[K]=ve(b,gt[K]);let It=gt[0],Nt=s.convert(b.format,b.colorSpace),xt=s.convert(b.type),ne=v(b.internalFormat,Nt,xt,b.colorSpace),Ot=b.isVideoTexture!==!0,he=Y.__version===void 0||$===!0,L=Z.dataReady,ot=R(b,It);Dt(r.TEXTURE_CUBE_MAP,b);let W;if(Kt){Ot&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,ne,It.width,It.height);for(let K=0;K<6;K++){W=gt[K].mipmaps;for(let mt=0;mt<W.length;mt++){let dt=W[mt];b.format!==qn?Nt!==null?Ot?L&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,dt.width,dt.height,Nt,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,ne,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,dt.width,dt.height,Nt,xt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,ne,dt.width,dt.height,0,Nt,xt,dt.data)}}}else{if(W=b.mipmaps,Ot&&he){W.length>0&&ot++;let K=Rt(gt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,ne,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Nt,xt,gt[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ne,gt[K].width,gt[K].height,0,Nt,xt,gt[K].data);for(let mt=0;mt<W.length;mt++){let Yt=W[mt].image[K].image;Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Yt.width,Yt.height,Nt,xt,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,ne,Yt.width,Yt.height,0,Nt,xt,Yt.data)}}else{Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Nt,xt,gt[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ne,Nt,xt,gt[K]);for(let mt=0;mt<W.length;mt++){let dt=W[mt];Ot?L&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Nt,xt,dt.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,ne,Nt,xt,dt.image[K])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),Y.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function pt(P,b,B,$,Z,Y){let Mt=s.convert(B.format,B.colorSpace),at=s.convert(B.type),ut=v(B.internalFormat,Mt,at,B.colorSpace),Kt=n.get(b),Q=n.get(B);if(Q.__renderTarget=b,!Kt.__hasExternalTextures){let gt=Math.max(1,b.width>>Y),It=Math.max(1,b.height>>Y);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,Y,ut,gt,It,b.depth,0,Mt,at,null):e.texImage2D(Z,Y,ut,gt,It,0,Mt,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,Z,Q.__webglTexture,0,Jt(b)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,Z,Q.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function nt(P,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){let $=b.depthTexture,Z=$&&$.isDepthTexture?$.type:null,Y=_(b.stencilBuffer,Z),Mt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=Jt(b);jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at,Y,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,at,Y,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Y,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,P)}else{let $=b.textures;for(let Z=0;Z<$.length;Z++){let Y=$[Z],Mt=s.convert(Y.format,Y.colorSpace),at=s.convert(Y.type),ut=v(Y.internalFormat,Mt,at,Y.colorSpace),Kt=Jt(b);B&&jt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,ut,b.width,b.height):jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Kt,ut,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ut,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let Z=$.__webglTexture,Y=Jt(b);if(b.depthTexture.format===so)jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(b.depthTexture.format===uo)jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function yt(P){let b=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");St(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),nt(b.__webglDepthbuffer[$],P,!1);else{let Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),nt(b.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,Z)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function wt(P,b,B){let $=n.get(P);b!==void 0&&pt($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&yt(P)}function ce(P){let b=P.texture,B=n.get(P),$=n.get(b);P.addEventListener("dispose",C);let Z=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[at]=[];for(let ut=0;ut<b.mipmaps.length;ut++)B.__webglFramebuffer[at][ut]=r.createFramebuffer()}else B.__webglFramebuffer[at]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)B.__webglFramebuffer[at]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let at=0,ut=Z.length;at<ut;at++){let Kt=n.get(Z[at]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&jt(P)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let at=0;at<Z.length;at++){let ut=Z[at];B.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[at]);let Kt=s.convert(ut.format,ut.colorSpace),Q=s.convert(ut.type),gt=v(ut.internalFormat,Kt,Q,ut.colorSpace,P.isXRRenderTarget===!0),It=Jt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,gt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,B.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),nt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(r.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)pt(B.__webglFramebuffer[at][ut],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else pt(B.__webglFramebuffer[at],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let at=0,ut=Z.length;at<ut;at++){let Kt=Z[at],Q=n.get(Kt);e.bindTexture(r.TEXTURE_2D,Q.__webglTexture),Dt(r.TEXTURE_2D,Kt),pt(B.__webglFramebuffer,P,Kt,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,0),g(Kt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),Dt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let ut=0;ut<b.mipmaps.length;ut++)pt(B.__webglFramebuffer[ut],P,b,r.COLOR_ATTACHMENT0,at,ut);else pt(B.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,at,0);g(b)&&p(at),e.unbindTexture()}P.depthBuffer&&yt(P)}function zt(P){let b=P.textures;for(let B=0,$=b.length;B<$;B++){let Z=b[B];if(g(Z)){let Y=y(P),Mt=n.get(Z).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}let me=[],D=[];function hn(P){if(P.samples>0){if(jt(P)===!1){let b=P.textures,B=P.width,$=P.height,Z=r.COLOR_BUFFER_BIT,Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(P),at=b.length>1;if(at)for(let ut=0;ut<b.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);let Kt=n.get(b[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Kt,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,Z,r.NEAREST),c===!0&&(me.length=0,D.length=0,me.push(r.COLOR_ATTACHMENT0+ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(me.push(Y),D.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<b.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);let Kt=n.get(b[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,Kt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Jt(P){return Math.min(i.maxSamples,P.samples)}function jt(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function ve(P,b){let B=P.colorSpace,$=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==gn&&B!==Ss&&(Qt.getTransfer(B)===_e?($!==qn||Z!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=wt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=jt}function w1(r,t){function e(n,i=Ss){let s,o=Qt.getTransfer(i);if(n===es)return r.UNSIGNED_BYTE;if(n===Ud)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Od)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gg)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===pg)return r.BYTE;if(n===mg)return r.SHORT;if(n===ma)return r.UNSIGNED_SHORT;if(n===Nd)return r.INT;if(n===pr)return r.UNSIGNED_INT;if(n===fi)return r.FLOAT;if(n===xi)return r.HALF_FLOAT;if(n===xg)return r.ALPHA;if(n===_g)return r.RGB;if(n===qn)return r.RGBA;if(n===yg)return r.LUMINANCE;if(n===vg)return r.LUMINANCE_ALPHA;if(n===so)return r.DEPTH_COMPONENT;if(n===uo)return r.DEPTH_STENCIL;if(n===Fd)return r.RED;if(n===Bd)return r.RED_INTEGER;if(n===Mg)return r.RG;if(n===zd)return r.RG_INTEGER;if(n===kd)return r.RGBA_INTEGER;if(n===Pc||n===Ic||n===Lc||n===Dc)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xu||n===_u||n===yu||n===vu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_u)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mu||n===Su||n===bu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mu||n===Su)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eu||n===Tu||n===wu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Uu||n===Ou||n===Fu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Eu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Au)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ru)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Iu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Du)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Bu||n===zu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Nc)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sg||n===ku||n===Hu||n===Vu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Nc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var id=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new on,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Gc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends ns{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new sd,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],R=new rt,w=null,C=new We;C.viewport=new ie;let A=new We;A.viewport=new ie;let S=[C,A],M=new id,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=v[q];return et===void 0&&(et=new ua,v[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=v[q];return et===void 0&&(et=new ua,v[q]=et),et.getGripSpace()},this.getHand=function(q){let et=v[q];return et===void 0&&(et=new ua,v[q]=et),et.getHandSpace()};function F(q){let et=_.indexOf(q.inputSource);if(et===-1)return;let pt=v[et];pt!==void 0&&(pt.update(q.inputSource,q.frame,l||o),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",X);for(let q=0;q<v.length;q++){let et=_[q];et!==null&&(_[q]=null,v[q].disconnect(et))}I=null,O=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:es,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,pt=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?uo:so,pt=g.stencil?ho:pr);let St={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(St),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:qn,type:es,depthTexture:new Xc(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(q){for(let et=0;et<q.removed.length;et++){let pt=q.removed[et],nt=_.indexOf(pt);nt>=0&&(_[nt]=null,v[nt].disconnect(pt))}for(let et=0;et<q.added.length;et++){let pt=q.added[et],nt=_.indexOf(pt);if(nt===-1){for(let yt=0;yt<v.length;yt++)if(yt>=_.length){_.push(pt),nt=yt;break}else if(_[yt]===null){_[yt]=pt,nt=yt;break}if(nt===-1)break}let St=v[nt];St&&St.connect(pt)}}let z=new T,j=new T;function G(q,et,pt){z.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(pt.matrixWorld);let nt=z.distanceTo(j),St=et.projectionMatrix.elements,yt=pt.projectionMatrix.elements,wt=St[14]/(St[10]-1),ce=St[14]/(St[10]+1),zt=(St[9]+1)/St[5],me=(St[9]-1)/St[5],D=(St[8]-1)/St[0],hn=(yt[8]+1)/yt[0],Jt=wt*D,jt=wt*hn,Ct=nt/(-D+hn),ve=Ct*-D;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ve),q.translateZ(Ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),St[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Rt=wt+Ct,P=ce+Ct,b=Jt-ve,B=jt+(nt-ve),$=zt*ce/P*Rt,Z=me*ce/P*Rt;q.projectionMatrix.makePerspective(b,B,$,Z,Rt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,pt=q.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),M.near=A.near=C.near=et,M.far=A.far=C.far=pt,(I!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,O=M.far),C.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,M.layers.mask=C.layers.mask|A.layers.mask;let nt=q.parent,St=M.cameras;tt(M,nt);for(let yt=0;yt<St.length;yt++)tt(St[yt],nt);St.length===2?G(M,C,A):M.projectionMatrix.copy(C.projectionMatrix),ht(q,M,nt)};function ht(q,et,pt){pt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=mo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _t=null;function Dt(q,et){if(h=et.getViewerPose(l||o),m=et,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let nt=!1;pt.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let yt=0;yt<pt.length;yt++){let wt=pt[yt],ce=null;if(f!==null)ce=f.getViewport(wt);else{let me=u.getViewSubImage(d,wt);ce=me.viewport,yt===0&&(t.setRenderTargetTextures(y,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(y))}let zt=S[yt];zt===void 0&&(zt=new We,zt.layers.enable(yt),zt.viewport=new ie,S[yt]=zt),zt.matrix.fromArray(wt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(wt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ce.x,ce.y,ce.width,ce.height),yt===0&&(M.matrix.copy(zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(zt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")){let yt=u.getDepthInformation(pt[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,i.renderState)}}for(let pt=0;pt<v.length;pt++){let nt=_[pt],St=v[pt];nt!==null&&St!==void 0&&St.update(nt,et,l||o)}_t&&_t(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let oe=new Cg;oe.setAnimationLoop(Dt),this.setAnimationLoop=function(q){_t=q},this.dispose=function(){}}},cr=new $n,P1=new Lt;function I1(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rg(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),g.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(cr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L1(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let R=v.program;n.updateUBOMapping(y,R);let w=t.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let _=r.createBuffer(),R=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],_=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,C=_.length;w<C;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=A.length;S<M;S++){let I=A[S];if(f(I,w,S,R)===!0){let O=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],V=0;for(let X=0;X<F.length;X++){let z=F[X],j=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,O+V,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,v,_,R){let w=y.value,C=v+"_"+_;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let A=R[C];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return R[C]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function m(y){let v=y.uniforms,_=0,R=16;for(let C=0,A=v.length;C<A;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,I=S.length;M<I;M++){let O=S[M],F=Array.isArray(O.value)?O.value:[O.value];for(let V=0,X=F.length;V<X;V++){let z=F[V],j=x(z),G=_%R,tt=G%j.boundary,ht=G+tt;_+=tt,ht!==0&&R-ht<j.storage&&(_+=R-ht),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=j.storage}}}let w=_%R;return w>0&&(_+=R-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var xo=class{constructor(t={}){let{canvas:e=F_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Es,this.toneMappingExposure=1;let _=this,R=!1,w=0,C=0,A=null,S=-1,M=null,I=new ie,O=new ie,F=null,V=new ct(0),X=0,z=e.width,j=e.height,G=1,tt=null,ht=null,_t=new ie(0,0,z,j),Dt=new ie(0,0,z,j),oe=!1,q=new gr,et=!1,pt=!1,nt=new Lt,St=new Lt,yt=new T,wt=new ie,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function me(){return A===null?G:1}let D=n;function hn(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ad}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),D===null){let N="webgl2";if(D=hn(N,E),D===null)throw hn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Jt,jt,Ct,ve,Rt,P,b,B,$,Z,Y,Mt,at,ut,Kt,Q,gt,It,Nt,xt,ne,Ot,he,L;function ot(){Jt=new $M(D),Jt.init(),Ot=new w1(D,Jt),jt=new VM(D,Jt,t,Ot),Ct=new b1(D,Jt),jt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),ve=new JM(D),Rt=new h1,P=new T1(D,Jt,Ct,Rt,jt,Ot,ve),b=new WM(_),B=new YM(_),$=new sy(D),he=new kM(D,$),Z=new KM(D,$,ve,he),Y=new QM(D,Z,$,ve),Nt=new jM(D,jt,P),Q=new GM(Rt),Mt=new l1(_,b,B,Jt,jt,he,Q),at=new I1(_,Rt),ut=new d1,Kt=new _1(Jt),It=new zM(_,b,B,Ct,Y,f,c),gt=new M1(_,Y,jt),L=new L1(D,ve,jt,Ct),xt=new HM(D,Jt,ve),ne=new ZM(D,Jt,ve),ve.programs=Mt.programs,_.capabilities=jt,_.extensions=Jt,_.properties=Rt,_.renderLists=ut,_.shadowMap=gt,_.state=Ct,_.info=ve}ot();let W=new rd(_,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Jt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Jt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(z,j,!1))},this.getSize=function(E){return E.set(z,j)},this.setSize=function(E,N,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,j=N,e.width=Math.floor(E*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(z*G,j*G).floor()},this.setDrawingBufferSize=function(E,N,k){z=E,j=N,G=k,e.width=Math.floor(E*k),e.height=Math.floor(N*k),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,N,k,H){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,N,k,H),Ct.viewport(I.copy(_t).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,N,k,H){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,N,k,H),Ct.scissor(O.copy(Dt).multiplyScalar(G).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Ct.setScissorTest(oe=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,N=!0,k=!0){let H=0;if(E){let U=!1;if(A!==null){let it=A.texture.format;U=it===kd||it===zd||it===Bd}if(U){let it=A.texture.type,ft=it===es||it===pr||it===ma||it===ho||it===Ud||it===Od,bt=It.getClearColor(),Et=It.getClearAlpha(),kt=bt.r,$t=bt.g,Tt=bt.b;ft?(m[0]=kt,m[1]=$t,m[2]=Tt,m[3]=Et,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=kt,x[1]=$t,x[2]=Tt,x[3]=Et,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ut.dispose(),Kt.dispose(),Rt.dispose(),b.dispose(),B.dispose(),Y.dispose(),he.dispose(),L.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",zp),W.removeEventListener("sessionend",kp),nr.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ve.autoReset,N=gt.enabled,k=gt.autoUpdate,H=gt.needsUpdate,U=gt.type;ot(),ve.autoReset=E,gt.enabled=N,gt.autoUpdate=k,gt.needsUpdate=H,gt.type=U}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){let N=E.target;N.removeEventListener("dispose",Yt),He(N)}function He(E){un(E),Rt.remove(E)}function un(E){let N=Rt.get(E).programs;N!==void 0&&(N.forEach(function(k){Mt.releaseProgram(k)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,k,H,U,it){N===null&&(N=ce);let ft=U.isMesh&&U.matrixWorld.determinant()<0,bt=Dx(E,N,k,H,U);Ct.setMaterial(H,ft);let Et=k.index,kt=1;if(H.wireframe===!0){if(Et=Z.getWireframeAttribute(k),Et===void 0)return;kt=2}let $t=k.drawRange,Tt=k.attributes.position,ue=$t.start*kt,Le=($t.start+$t.count)*kt;it!==null&&(ue=Math.max(ue,it.start*kt),Le=Math.min(Le,(it.start+it.count)*kt)),Et!==null?(ue=Math.max(ue,0),Le=Math.min(Le,Et.count)):Tt!=null&&(ue=Math.max(ue,0),Le=Math.min(Le,Tt.count));let Ue=Le-ue;if(Ue<0||Ue===1/0)return;he.setup(U,H,bt,k,Et);let Rn,ge=xt;if(Et!==null&&(Rn=$.get(Et),ge=ne,ge.setIndex(Rn)),U.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*me()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(U.isLine){let At=H.linewidth;At===void 0&&(At=1),Ct.setLineWidth(At*me()),U.isLineSegments?ge.setMode(D.LINES):U.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else U.isPoints?ge.setMode(D.POINTS):U.isSprite&&ge.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ge.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))ge.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let At=U._multiDrawStarts,Wi=U._multiDrawCounts,xe=U._multiDrawCount,ai=Et?$.get(Et).bytesPerElement:1,Fr=Rt.get(H).currentProgram.getUniforms();for(let Dn=0;Dn<xe;Dn++)Fr.setValue(D,"_gl_DrawID",Dn),ge.render(At[Dn]/ai,Wi[Dn])}else if(U.isInstancedMesh)ge.renderInstances(ue,Ue,U.count);else if(k.isInstancedBufferGeometry){let At=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Wi=Math.min(k.instanceCount,At);ge.renderInstances(ue,Ue,Wi)}else ge.render(ue,Ue)};function Me(E,N,k){E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,ec(E,N,k),E.side=Ii,E.needsUpdate=!0,ec(E,N,k),E.side=$e):ec(E,N,k)}this.compile=function(E,N,k=null){k===null&&(k=E),p=Kt.get(k),p.init(N),v.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==k&&E.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let bt=it[ft];Me(bt,k,U),H.add(bt)}else Me(it,k,U),H.add(it)}),v.pop(),p=null,H},this.compileAsync=function(E,N,k=null){let H=this.compile(E,N,k);return new Promise(U=>{function it(){if(H.forEach(function(ft){Rt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){U(E);return}setTimeout(it,10)}Jt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let oi=null;function Gi(E){oi&&oi(E)}function zp(){nr.stop()}function kp(){nr.start()}let nr=new Cg;nr.setAnimationLoop(Gi),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(E){oi=E,W.setAnimationLoop(E),E===null?nr.stop():nr.start()},W.addEventListener("sessionstart",zp),W.addEventListener("sessionend",kp),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,A),p=Kt.get(E,v.length),p.init(N),v.push(p),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(St),pt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,pt),g=ut.get(E,y.length),g.init(),y.push(g),W.enabled===!0&&W.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&Eh(it,N,-1/0,_.sortObjects)}Eh(E,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(tt,ht),zt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,zt&&It.addToRenderList(g,E),this.info.render.frame++,et===!0&&Q.beginShadows();let k=p.state.shadowsArray;gt.render(k,E,N),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){let it=N.cameras;if(U.length>0)for(let ft=0,bt=it.length;ft<bt;ft++){let Et=it[ft];Vp(H,U,E,Et)}zt&&It.render(E);for(let ft=0,bt=it.length;ft<bt;ft++){let Et=it[ft];Hp(g,E,Et,Et.viewport)}}else U.length>0&&Vp(H,U,E,N),zt&&It.render(E),Hp(g,E,N);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(_,E,N),he.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],et===!0&&Q.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Eh(E,N,k,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){H&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let ft=Y.update(E),bt=E.material;bt.visible&&g.push(E,ft,bt,k,wt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){let ft=Y.update(E),bt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),wt.copy(ft.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(bt)){let Et=ft.groups;for(let kt=0,$t=Et.length;kt<$t;kt++){let Tt=Et[kt],ue=bt[Tt.materialIndex];ue&&ue.visible&&g.push(E,ft,ue,k,wt.z,Tt)}}else bt.visible&&g.push(E,ft,bt,k,wt.z,null)}}let it=E.children;for(let ft=0,bt=it.length;ft<bt;ft++)Eh(it[ft],N,k,H)}function Hp(E,N,k,H){let U=E.opaque,it=E.transmissive,ft=E.transparent;p.setupLightsView(k),et===!0&&Q.setGlobalState(_.clippingPlanes,k),H&&Ct.viewport(I.copy(H)),U.length>0&&tc(U,N,k),it.length>0&&tc(it,N,k),ft.length>0&&tc(ft,N,k),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Vp(E,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Sn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?xi:es,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let it=p.state.transmissionRenderTarget[H.id],ft=H.viewport||I;it.setSize(ft.z,ft.w);let bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),zt&&It.render(k);let Et=_.toneMapping;_.toneMapping=Es;let kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),et===!0&&Q.setGlobalState(_.clippingPlanes,H),tc(E,k,H),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Tt=0,ue=N.length;Tt<ue;Tt++){let Le=N[Tt],Ue=Le.object,Rn=Le.geometry,ge=Le.material,At=Le.group;if(ge.side===$e&&Ue.layers.test(H.layers)){let Wi=ge.side;ge.side=Pn,ge.needsUpdate=!0,Gp(Ue,k,H,Rn,ge,At),ge.side=Wi,ge.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}_.setRenderTarget(bt),_.setClearColor(V,X),kt!==void 0&&(H.viewport=kt),_.toneMapping=Et}function tc(E,N,k){let H=N.isScene===!0?N.overrideMaterial:null;for(let U=0,it=E.length;U<it;U++){let ft=E[U],bt=ft.object,Et=ft.geometry,kt=H===null?ft.material:H,$t=ft.group;bt.layers.test(k.layers)&&Gp(bt,N,k,Et,kt,$t)}}function Gp(E,N,k,H,U,it){E.onBeforeRender(_,N,k,H,U,it),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(_,N,k,H,E,it),U.transparent===!0&&U.side===$e&&U.forceSinglePass===!1?(U.side=Pn,U.needsUpdate=!0,_.renderBufferDirect(k,N,H,U,E,it),U.side=Ii,U.needsUpdate=!0,_.renderBufferDirect(k,N,H,U,E,it),U.side=$e):_.renderBufferDirect(k,N,H,U,E,it),E.onAfterRender(_,N,k,H,U,it)}function ec(E,N,k){N.isScene!==!0&&(N=ce);let H=Rt.get(E),U=p.state.lights,it=p.state.shadowsArray,ft=U.state.version,bt=Mt.getParameters(E,U.state,it,N,k),Et=Mt.getProgramCacheKey(bt),kt=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?B:b).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Yt),kt=new Map,H.programs=kt);let $t=kt.get(Et);if($t!==void 0){if(H.currentProgram===$t&&H.lightsStateVersion===ft)return Xp(E,bt),$t}else bt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(bt,_),$t=Mt.acquireProgram(bt,Et),kt.set(Et,$t),H.uniforms=bt.uniforms;let Tt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),Xp(E,bt),H.needsLights=Ux(E),H.lightsStateVersion=ft,H.needsLights&&(Tt.ambientLightColor.value=U.state.ambient,Tt.lightProbe.value=U.state.probe,Tt.directionalLights.value=U.state.directional,Tt.directionalLightShadows.value=U.state.directionalShadow,Tt.spotLights.value=U.state.spot,Tt.spotLightShadows.value=U.state.spotShadow,Tt.rectAreaLights.value=U.state.rectArea,Tt.ltc_1.value=U.state.rectAreaLTC1,Tt.ltc_2.value=U.state.rectAreaLTC2,Tt.pointLights.value=U.state.point,Tt.pointLightShadows.value=U.state.pointShadow,Tt.hemisphereLights.value=U.state.hemi,Tt.directionalShadowMap.value=U.state.directionalShadowMap,Tt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Tt.spotShadowMap.value=U.state.spotShadowMap,Tt.spotLightMatrix.value=U.state.spotLightMatrix,Tt.spotLightMap.value=U.state.spotLightMap,Tt.pointShadowMap.value=U.state.pointShadowMap,Tt.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=$t,H.uniformsList=null,$t}function Wp(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=oo.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Xp(E,N){let k=Rt.get(E);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Dx(E,N,k,H,U){N.isScene!==!0&&(N=ce),P.resetTextureUnits();let it=N.fog,ft=H.isMeshStandardMaterial?N.environment:null,bt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn,Et=(H.isMeshStandardMaterial?B:b).get(H.envMap||ft),kt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,$t=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!k.morphAttributes.position,ue=!!k.morphAttributes.normal,Le=!!k.morphAttributes.color,Ue=Es;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ue=_.toneMapping);let Rn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=Rn!==void 0?Rn.length:0,At=Rt.get(H),Wi=p.state.lights;if(et===!0&&(pt===!0||E!==M)){let Wn=E===M&&H.id===S;Q.setState(H,E,Wn)}let xe=!1;H.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Wi.state.version||At.outputColorSpace!==bt||U.isBatchedMesh&&At.batching===!1||!U.isBatchedMesh&&At.batching===!0||U.isBatchedMesh&&At.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&At.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&At.instancing===!1||!U.isInstancedMesh&&At.instancing===!0||U.isSkinnedMesh&&At.skinning===!1||!U.isSkinnedMesh&&At.skinning===!0||U.isInstancedMesh&&At.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&At.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&At.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&At.instancingMorph===!1&&U.morphTexture!==null||At.envMap!==Et||H.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==$t||At.morphTargets!==Tt||At.morphNormals!==ue||At.morphColors!==Le||At.toneMapping!==Ue||At.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,At.__version=H.version);let ai=At.currentProgram;xe===!0&&(ai=ec(H,N,U));let Fr=!1,Dn=!1,Zo=!1,Oe=ai.getUniforms(),Ai=At.uniforms;if(Ct.useProgram(ai.program)&&(Fr=!0,Dn=!0,Zo=!0),H.id!==S&&(S=H.id,Dn=!0),Fr||M!==E){Ct.buffers.depth.getReversed()?(nt.copy(E.projectionMatrix),z_(nt),k_(nt),Oe.setValue(D,"projectionMatrix",nt)):Oe.setValue(D,"projectionMatrix",E.projectionMatrix),Oe.setValue(D,"viewMatrix",E.matrixWorldInverse);let ps=Oe.map.cameraPosition;ps!==void 0&&ps.setValue(D,yt.setFromMatrixPosition(E.matrixWorld)),jt.logarithmicDepthBuffer&&Oe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Oe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Dn=!0,Zo=!0)}if(U.isSkinnedMesh){Oe.setOptional(D,U,"bindMatrix"),Oe.setOptional(D,U,"bindMatrixInverse");let Wn=U.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Oe.setValue(D,"boneTexture",Wn.boneTexture,P))}U.isBatchedMesh&&(Oe.setOptional(D,U,"batchingTexture"),Oe.setValue(D,"batchingTexture",U._matricesTexture,P),Oe.setOptional(D,U,"batchingIdTexture"),Oe.setValue(D,"batchingIdTexture",U._indirectTexture,P),Oe.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&Oe.setValue(D,"batchingColorTexture",U._colorsTexture,P));let Jo=k.morphAttributes;if((Jo.position!==void 0||Jo.normal!==void 0||Jo.color!==void 0)&&Nt.update(U,k,ai),(Dn||At.receiveShadow!==U.receiveShadow)&&(At.receiveShadow=U.receiveShadow,Oe.setValue(D,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ai.envMap.value=Et,Ai.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Ai.envMapIntensity.value=N.environmentIntensity),Dn&&(Oe.setValue(D,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&Nx(Ai,Zo),it&&H.fog===!0&&at.refreshFogUniforms(Ai,it),at.refreshMaterialUniforms(Ai,H,G,j,p.state.transmissionRenderTarget[E.id]),oo.upload(D,Wp(At),Ai,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(oo.upload(D,Wp(At),Ai,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Oe.setValue(D,"center",U.center),Oe.setValue(D,"modelViewMatrix",U.modelViewMatrix),Oe.setValue(D,"normalMatrix",U.normalMatrix),Oe.setValue(D,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Wn=H.uniformsGroups;for(let ps=0,ms=Wn.length;ps<ms;ps++){let qp=Wn[ps];L.update(qp,ai),L.bind(qp,ai)}}return ai}function Nx(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Ux(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,N,k){Rt.get(E.texture).__webglTexture=N,Rt.get(E.depthTexture).__webglTexture=k;let H=Rt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let k=Rt.get(E);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,k=0){A=E,w=N,C=k;let H=!0,U=null,it=!1,ft=!1;if(E){let Et=Rt.get(E);if(Et.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Et.__hasExternalTextures)P.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Tt=E.depthTexture;if(Et.__boundDepthTexture!==Tt){if(Tt!==null&&Rt.has(Tt)&&(E.width!==Tt.image.width||E.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(ft=!0);let $t=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[N])?U=$t[N][k]:U=$t[N],it=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?U=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?U=$t[k]:U=$t,I.copy(E.viewport),O.copy(E.scissor),F=E.scissorTest}else I.copy(_t).multiplyScalar(G).floor(),O.copy(Dt).multiplyScalar(G).floor(),F=oe;if(Ct.bindFramebuffer(D.FRAMEBUFFER,U)&&H&&Ct.drawBuffers(E,U),Ct.viewport(I),Ct.scissor(O),Ct.setScissorTest(F),it){let Et=Rt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Et.__webglTexture,k)}else if(ft){let Et=Rt.get(E.texture),kt=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.__webglTexture,k||0,kt)}S=-1},this.readRenderTargetPixels=function(E,N,k,H,U,it,ft){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){Ct.bindFramebuffer(D.FRAMEBUFFER,bt);try{let Et=E.texture,kt=Et.format,$t=Et.type;if(!jt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&k>=0&&k<=E.height-U&&D.readPixels(N,k,H,U,Ot.convert(kt),Ot.convert($t),it)}finally{let Et=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,N,k,H,U,it,ft){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ft!==void 0&&(bt=bt[ft]),bt){let Et=E.texture,kt=Et.format,$t=Et.type;if(!jt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-H&&k>=0&&k<=E.height-U){Ct.bindFramebuffer(D.FRAMEBUFFER,bt);let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),D.readPixels(N,k,H,U,Ot.convert(kt),Ot.convert($t),0);let ue=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,ue);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await B_(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(Tt),D.deleteSync(Le),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,k=0){E.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let H=Math.pow(2,-k),U=Math.floor(E.image.width*H),it=Math.floor(E.image.height*H),ft=N!==null?N.x:0,bt=N!==null?N.y:0;P.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,ft,bt,U,it),Ct.unbindTexture()},this.copyTextureToTexture=function(E,N,k=null,H=null,U=0){E.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],N=arguments[2],U=arguments[3]||0,k=null);let it,ft,bt,Et,kt,$t,Tt,ue,Le,Ue=E.isCompressedTexture?E.mipmaps[U]:E.image;k!==null?(it=k.max.x-k.min.x,ft=k.max.y-k.min.y,bt=k.isBox3?k.max.z-k.min.z:1,Et=k.min.x,kt=k.min.y,$t=k.isBox3?k.min.z:0):(it=Ue.width,ft=Ue.height,bt=Ue.depth||1,Et=0,kt=0,$t=0),H!==null?(Tt=H.x,ue=H.y,Le=H.z):(Tt=0,ue=0,Le=0);let Rn=Ot.convert(N.format),ge=Ot.convert(N.type),At;N.isData3DTexture?(P.setTexture3D(N,0),At=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),At=D.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),At=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Wi=D.getParameter(D.UNPACK_ROW_LENGTH),xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ai=D.getParameter(D.UNPACK_SKIP_PIXELS),Fr=D.getParameter(D.UNPACK_SKIP_ROWS),Dn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Et),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$t);let Zo=E.isDataArrayTexture||E.isData3DTexture,Oe=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ai=Rt.get(E),Jo=Rt.get(N),Wn=Rt.get(Ai.__renderTarget),ps=Rt.get(Jo.__renderTarget);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let ms=0;ms<bt;ms++)Zo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,U,$t+ms),E.isDepthTexture?(Oe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,U,Le+ms),D.blitFramebuffer(Et,kt,it,ft,Tt,ue,it,ft,D.DEPTH_BUFFER_BIT,D.NEAREST)):Oe?D.copyTexSubImage3D(At,U,Tt,ue,Le+ms,Et,kt,it,ft):D.copyTexSubImage2D(At,U,Tt,ue,Le+ms,Et,kt,it,ft);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Oe?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(At,U,Tt,ue,Le,it,ft,bt,Rn,ge,Ue.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(At,U,Tt,ue,Le,it,ft,bt,Rn,Ue.data):D.texSubImage3D(At,U,Tt,ue,Le,it,ft,bt,Rn,ge,Ue):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,Tt,ue,it,ft,Rn,ge,Ue.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,Tt,ue,Ue.width,Ue.height,Rn,Ue.data):D.texSubImage2D(D.TEXTURE_2D,U,Tt,ue,it,ft,Rn,ge,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,Wi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ai),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dn),U===0&&N.generateMipmaps&&D.generateMipmap(At),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,N,k=null,H=null,U=0){return E.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,E=arguments[2],N=arguments[3],U=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,k,H,U)},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){w=0,C=0,A=null,Ct.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}},qc=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _o=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new T,va=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wm=new T,Xm=new ie,qm=new ie,D1=new T,Ym=new Lt,Sc=new T,jh=new bn,$m=new Lt,Qh=new mr,Yc=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zp,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sc),this.boundingBox.expandByPoint(Sc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sc),this.boundingSphere.expandByPoint(Sc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(i),t.ray.intersectsSphere(jh)!==!1&&($m.copy(i).invert(),Qh.copy(t.ray).applyMatrix4($m),!(this.boundingBox!==null&&Qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Xm.fromBufferAttribute(i.attributes.skinIndex,t),qm.fromBufferAttribute(i.attributes.skinWeight,t),Wm.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=qm.getComponent(s);if(o!==0){let a=Xm.getComponent(s);Ym.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(D1.copy(Wm).applyMatrix4(Ym),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ma=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},$c=class extends on{constructor(t=null,e=1,n=1,i,s,o,a,c,l=pn,h=pn,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Km=new Lt,N1=new Lt,Kc=class r{constructor(t=[],e=[]){this.uuid=pi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Lt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:N1;Km.multiplyMatrices(a,e[s]),Km.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $c(e,t,t,qn,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ma),this.bones.push(o),this.boneInverses.push(new Lt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},xr=class extends Ft{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Lt,Zm=new Lt,bc=[],Jm=new Yn,U1=new Lt,na=new Ut,ia=new bn,Zc=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Jm.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Jm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),ia.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,jr),Zm.multiplyMatrices(n,jr),na.matrixWorld=Zm,na.raycast(t,bc);for(let o=0,a=bc.length;o<a;o++){let c=bc[o];c.instanceId=s,c.object=this,e.push(c)}bc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $c(new Float32Array(i*this.count),i,this.count,Fd,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _r=class extends mn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jc=new T,jc=new T,jm=new Lt,sa=new mr,Ec=new bn,tu=new T,Qm=new T,yo=class extends De{constructor(t=new Xt,e=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Jc.fromBufferAttribute(e,i-1),jc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jc.distanceTo(jc);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=s,t.ray.intersectsSphere(Ec)===!1)return;jm.copy(i).invert(),sa.copy(t.ray).applyMatrix4(jm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Tc(this,t,sa,c,p,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Tc(this,t,sa,c,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Tc(this,t,sa,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Tc(this,t,sa,c,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Tc(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(Jc.fromBufferAttribute(o,i),jc.fromBufferAttribute(o,s),e.distanceSqToSegment(Jc,jc,tu,Qm)>n)return;tu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(tu);if(!(c<t.near||c>t.far))return{distance:c,point:Qm.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var tg=new T,eg=new T,vo=class extends yo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tg.fromBufferAttribute(e,i),eg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tg.distanceTo(eg);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qc=class extends yo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Kn=class extends mn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ng=new Lt,od=new mr,wc=new bn,Ac=new T,En=class extends De{constructor(t=new Xt,e=new Kn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(i),wc.radius+=s,t.ray.intersectsSphere(wc)===!1)return;ng.copy(i).invert(),od.copy(t.ray).applyMatrix4(ng);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Ac.fromBufferAttribute(u,g),ig(Ac,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ac.fromBufferAttribute(u,m),ig(Ac,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ig(r,t,e,n,i,s,o){let a=od.distanceSqToPoint(r);if(a<e){let c=new T;od.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends on{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new rt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,i=[],s=[],o=[],a=new T,c=new Lt;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new T)}s[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(rn(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},tl=class extends mi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ad=class extends tl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Rc=new T,eu=new Wd,nu=new Wd,iu=new Wd,yr=class extends mi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new T){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Rc.subVectors(i[0],i[1]).add(i[0]),l=Rc);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Rc.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),eu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),nu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),iu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),iu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(eu.calc(c),nu.calc(c),iu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sg(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function O1(r,t){let e=1-r;return e*e*t}function F1(r,t){return 2*(1-r)*r*t}function B1(r,t){return r*r*t}function da(r,t,e,n){return O1(r,t)+F1(r,e)+B1(r,n)}function z1(r,t){let e=1-r;return e*e*e*t}function k1(r,t){let e=1-r;return 3*e*e*r*t}function H1(r,t){return 3*(1-r)*r*r*t}function V1(r,t){return r*r*r*t}function fa(r,t,e,n,i){return z1(r,t)+k1(r,e)+H1(r,n)+V1(r,i)}var cd=class extends mi{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fa(t,i.x,s.x,o.x,a.x),fa(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ld=class extends mi{constructor(t=new T,e=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new T){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fa(t,i.x,s.x,o.x,a.x),fa(t,i.y,s.y,o.y,a.y),fa(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hd=class extends mi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ud=class extends mi{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dd=class extends mi{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(da(t,i.x,s.x,o.x),da(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends mi{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(da(t,i.x,s.x,o.x),da(t,i.y,s.y,o.y),da(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fd=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sg(a,c.x,l.x,h.x,u.x),sg(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},G1=Object.freeze({__proto__:null,ArcCurve:ad,CatmullRomCurve3:yr,CubicBezierCurve:cd,CubicBezierCurve3:ld,EllipseCurve:tl,LineCurve:hd,LineCurve3:ud,QuadraticBezierCurve:dd,QuadraticBezierCurve3:el,SplineCurve:fd});var nl=class r extends Xt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new T,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class r extends Xt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function y(){let _=new T,R=new T,w=0,C=(e-t)/n;for(let A=0;A<=s;A++){let S=[],M=A/s,I=M*(e-t)+t;for(let O=0;O<=i;O++){let F=O/i,V=F*c+a,X=Math.sin(V),z=Math.cos(V);R.x=I*X,R.y=-M*n+g,R.z=I*z,u.push(R.x,R.y,R.z),_.set(X,C,z).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-M),S.push(m++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){let M=x[S][A],I=x[S+1][A],O=x[S+1][A+1],F=x[S][A+1];(t>0||S!==0)&&(h.push(M,I,F),w+=3),(e>0||S!==s-1)&&(h.push(I,O,F),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){let R=m,w=new rt,C=new T,A=0,S=_===!0?t:e,M=_===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let I=m;for(let O=0;O<=i;O++){let V=O/i*c+a,X=Math.cos(V),z=Math.sin(V);C.x=S*z,C.y=g*M,C.z=S*X,u.push(C.x,C.y,C.z),d.push(0,M,0),w.x=X*.5+.5,w.y=z*.5*M+.5,f.push(w.x,w.y),m++}for(let O=0;O<i;O++){let F=R+O,V=I+O;_===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class r extends gi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class r extends Xt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(s.slice(),3)),this.setAttribute("uv",new Gt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new T,_=new T,R=new T;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],_),f(e[w+2],R),c(v,_,R,y)}function c(y,v,_,R){let w=R+1,C=[];for(let A=0;A<=w;A++){C[A]=[];let S=y.clone().lerp(_,A/w),M=v.clone().lerp(_,A/w),I=w-A;for(let O=0;O<=I;O++)O===0&&A===w?C[A][O]=S:C[A][O]=S.clone().lerp(M,O/I)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){let M=Math.floor(S/2);S%2===0?(d(C[A][M+1]),d(C[A+1][M]),d(C[A][M])):(d(C[A][M+1]),d(C[A+1][M+1]),d(C[A+1][M]))}}function l(y){let v=new T;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let y=new T;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(_,1-R)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],R=o[y+4],w=Math.max(v,_,R),C=Math.min(v,_,R);w>.9&&C<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new T,v=new T,_=new T,R=new T,w=new rt,C=new rt,A=new rt;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),w.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),R.copy(y).add(v).add(_).divideScalar(3);let I=g(R);x(w,M+0,y,I),x(C,M+2,v,I),x(A,M+4,_,I)}}function x(y,v,_,R){R<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},il=class r extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ea=class r extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},sl=class r extends ba{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},rl=class r extends Xt{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/i,f=new T,m=new rt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,_=y+n+1,R=y+n+2,w=y+1;a.push(v,_,w),a.push(_,R,w)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var As=class r extends Xt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new T,d=new T,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let w=R/e;u.x=-t*Math.cos(i+w*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+w*s)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(v,_,w),(p!==n-1||c<Math.PI)&&f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Gt(m,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ol=class r extends Xt{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*s,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var al=class r extends Xt{constructor(t=new el(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,c=new T,l=new rt,h=new T,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function x(){for(let v=0;v<e;v++)g(v);g(s===!1?e:0),y(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],R=o.binormals[v];for(let w=0;w<=i;w++){let C=w/i*Math.PI*2,A=Math.sin(C),S=-Math.cos(C);c.x=S*_.x+A*R.x,c.y=S*_.y+A*R.y,c.z=S*_.z+A*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){let R=(i+1)*(v-1)+(_-1),w=(i+1)*v+(_-1),C=(i+1)*v+_,A=(i+1)*(v-1)+_;m.push(R,w,A),m.push(w,C,A)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)l.x=v/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new G1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cl=class extends Fe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Be=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eg,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends Be{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Cc(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function W1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function X1(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function rg(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Ng(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pd=class extends Rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:to,endingEnd:to}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case eo:s=t,a=2*e-n;break;case Uc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eo:o=t,c=2*n-e;break;case Uc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+y*o[l+R]+v*o[c+R]+_*o[u+R];return s}},ll=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},md=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cc(e,this.TimeBufferType),this.values=Cc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cc(t.times,Array),values:Cc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case Th:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&W1(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Th,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=po;var Cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=fo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Zn{};hl.prototype.ValueTypeName="color";var is=class extends Zn{};is.prototype.ValueTypeName="number";var gd=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)re.slerpFlat(s,0,o,l-a,o,l,c);return s}},Li=class extends Zn{InterpolantFactoryMethodLinear(t){return new gd(this.times,this.values,this.getValueSize(),t)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=fo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Zn{};Di.prototype.ValueTypeName="vector";var Mr=class{constructor(t="",e=-1,n=[],i=Hd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=pi(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Y1(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=X1(c);c=rg(c,1,h),l=rg(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new is(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];Ng(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new is(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+e[u].name+"]";n(Di,f+".position",d,"pos",i),n(Li,f+".quaternion",d,"rot",i),n(Di,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function q1(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return hl;case"quaternion":return Li;case"bool":case"boolean":return Cs;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Y1(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=q1(r.type);if(r.times===void 0){let e=[],n=[];Ng(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var bs={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},xd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},$1=new xd,ss=class{constructor(t){this.manager=t!==void 0?t:$1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},_d=class extends Error{constructor(t,e){super(t),this.response=e}},Ta=class extends ss{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=bs.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Zi[t]!==void 0){Zi[t].push({onLoad:e,onProgress:n,onError:i});return}Zi[t]=[],Zi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Zi[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let w=0,C=h.length;w<C;w++){let A=h[w];A.onProgress&&A.onProgress(R)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new _d(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{bs.add(t,l);let h=Zi[t];delete Zi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Zi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Zi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var yd=class extends ss{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=bs.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;let a=ga("img");function c(){h(),bs.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}};var Mo=class extends ss{constructor(t){super(t)}load(t,e,n,i){let s=new on,o=new yd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},So=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ul=class extends So{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},su=new Lt,og=new T,ag=new T,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;og.setFromMatrixPosition(t.matrixWorld),e.position.copy(og),ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ag),e.updateMatrixWorld(),su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vd=class extends wa{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=mo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},dl=class extends So{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new vd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},cg=new Lt,ra=new T,ru=new T,Md=class extends wa{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ra.setFromMatrixPosition(t.matrixWorld),n.position.copy(ra),ru.copy(n.position),ru.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ru),n.updateMatrixWorld(),i.makeTranslation(-ra.x,-ra.y,-ra.z),cg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cg)}},bo=class extends So{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Sd=class extends wa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fl=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Is=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var pl=class extends ss{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=bs.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return bs.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),bs.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});bs.add(t,c),s.manager.itemStart(t)}};var Eo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=lg();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function lg(){return performance.now()}var bd=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){re.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;re.multiplyQuaternionsFlat(t,o,t,e,t,n),re.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Xd="\\[\\]\\.:\\/",K1=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",Z1="[^"+Xd.replace("\\.","")+"]",J1=/((?:WC+[\/:])*)/.source.replace("WC",qd),j1=/(WCOD+)?/.source.replace("WCOD",Z1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),eb=new RegExp("^"+J1+j1+Q1+tb+"$"),nb=["material","materials","bones","map"],Ed=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=eb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);nb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Ed;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Td=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),c={endingStart:to,endingEnd:to};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=c_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case h_:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Hd:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===l_;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===a_){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=eo,i.endingEnd=eo):(t?i.endingStart=this.zeroSlopeAtStart?eo:to:i.endingStart=Uc,e?i.endingEnd=this.zeroSlopeAtEnd?eo:to:i.endingEnd=Uc)}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}},ib=new Float32Array(1),Aa=class extends ns{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;m=new bd(be.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new ll(new Float32Array(2),new Float32Array(2),1,ib),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Mr.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Hd),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Td(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Mr.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var hg=new Lt,ml=class{constructor(t,e,n=0,i=1/0){this.ray=new mr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hg),this}intersectObject(t,e=!0,n=[]){return wd(t,this,n,e),n.sort(ug),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)wd(t[i],this,n,e);return n.sort(ug),n}};function ug(r,t){return r.distance-t.distance}function wd(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)wd(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);var Ml=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,s){return t[0]*e+t[1]*n+t[2]*i+t[3]*s}noise(t,e){let n,i,s,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,d=c-u,f=l-u,m=t-d,x=e-f,g,p;m>x?(g=1,p=0):(g=0,p=1);let y=m-g+h,v=x-p+h,_=m-1+2*h,R=x-1+2*h,w=c&255,C=l&255,A=this.perm[w+this.perm[C]]%12,S=this.perm[w+g+this.perm[C+p]]%12,M=this.perm[w+1+this.perm[C+1]]%12,I=.5-m*m-x*x;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[A],m,x));let O=.5-y*y-v*v;O<0?i=0:(O*=O,i=O*O*this.dot(this.grad3[S],y,v));let F=.5-_*_-R*R;return F<0?s=0:(F*=F,s=F*F*this.dot(this.grad3[M],_,R)),70*(n+i+s)}noise3d(t,e,n){let i,s,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),d=Math.floor(n+l),f=1/6,m=(h+u+d)*f,x=h-m,g=u-m,p=d-m,y=t-x,v=e-g,_=n-p,R,w,C,A,S,M;y>=v?v>=_?(R=1,w=0,C=0,A=1,S=1,M=0):y>=_?(R=1,w=0,C=0,A=1,S=0,M=1):(R=0,w=0,C=1,A=1,S=0,M=1):v<_?(R=0,w=0,C=1,A=0,S=1,M=1):y<_?(R=0,w=1,C=0,A=0,S=1,M=1):(R=0,w=1,C=0,A=1,S=1,M=0);let I=y-R+f,O=v-w+f,F=_-C+f,V=y-A+2*f,X=v-S+2*f,z=_-M+2*f,j=y-1+3*f,G=v-1+3*f,tt=_-1+3*f,ht=h&255,_t=u&255,Dt=d&255,oe=this.perm[ht+this.perm[_t+this.perm[Dt]]]%12,q=this.perm[ht+R+this.perm[_t+w+this.perm[Dt+C]]]%12,et=this.perm[ht+A+this.perm[_t+S+this.perm[Dt+M]]]%12,pt=this.perm[ht+1+this.perm[_t+1+this.perm[Dt+1]]]%12,nt=.6-y*y-v*v-_*_;nt<0?i=0:(nt*=nt,i=nt*nt*this.dot3(this.grad3[oe],y,v,_));let St=.6-I*I-O*O-F*F;St<0?s=0:(St*=St,s=St*St*this.dot3(this.grad3[q],I,O,F));let yt=.6-V*V-X*X-z*z;yt<0?o=0:(yt*=yt,o=yt*yt*this.dot3(this.grad3[et],V,X,z));let wt=.6-j*j-G*G-tt*tt;return wt<0?a=0:(wt*=wt,a=wt*wt*this.dot3(this.grad3[pt],j,G,tt)),32*(i+s+o+a)}noise4d(t,e,n,i){let s=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,d,f,m,x=(t+e+n+i)*c,g=Math.floor(t+x),p=Math.floor(e+x),y=Math.floor(n+x),v=Math.floor(i+x),_=(g+p+y+v)*l,R=g-_,w=p-_,C=y-_,A=v-_,S=t-R,M=e-w,I=n-C,O=i-A,F=S>M?32:0,V=S>I?16:0,X=M>I?8:0,z=S>O?4:0,j=M>O?2:0,G=I>O?1:0,tt=F+V+X+z+j+G,ht=o[tt][0]>=3?1:0,_t=o[tt][1]>=3?1:0,Dt=o[tt][2]>=3?1:0,oe=o[tt][3]>=3?1:0,q=o[tt][0]>=2?1:0,et=o[tt][1]>=2?1:0,pt=o[tt][2]>=2?1:0,nt=o[tt][3]>=2?1:0,St=o[tt][0]>=1?1:0,yt=o[tt][1]>=1?1:0,wt=o[tt][2]>=1?1:0,ce=o[tt][3]>=1?1:0,zt=S-ht+l,me=M-_t+l,D=I-Dt+l,hn=O-oe+l,Jt=S-q+2*l,jt=M-et+2*l,Ct=I-pt+2*l,ve=O-nt+2*l,Rt=S-St+3*l,P=M-yt+3*l,b=I-wt+3*l,B=O-ce+3*l,$=S-1+4*l,Z=M-1+4*l,Y=I-1+4*l,Mt=O-1+4*l,at=g&255,ut=p&255,Kt=y&255,Q=v&255,gt=a[at+a[ut+a[Kt+a[Q]]]]%32,It=a[at+ht+a[ut+_t+a[Kt+Dt+a[Q+oe]]]]%32,Nt=a[at+q+a[ut+et+a[Kt+pt+a[Q+nt]]]]%32,xt=a[at+St+a[ut+yt+a[Kt+wt+a[Q+ce]]]]%32,ne=a[at+1+a[ut+1+a[Kt+1+a[Q+1]]]]%32,Ot=.6-S*S-M*M-I*I-O*O;Ot<0?h=0:(Ot*=Ot,h=Ot*Ot*this.dot4(s[gt],S,M,I,O));let he=.6-zt*zt-me*me-D*D-hn*hn;he<0?u=0:(he*=he,u=he*he*this.dot4(s[It],zt,me,D,hn));let L=.6-Jt*Jt-jt*jt-Ct*Ct-ve*ve;L<0?d=0:(L*=L,d=L*L*this.dot4(s[Nt],Jt,jt,Ct,ve));let ot=.6-Rt*Rt-P*P-b*b-B*B;ot<0?f=0:(ot*=ot,f=ot*ot*this.dot4(s[xt],Rt,P,b,B));let W=.6-$*$-Z*Z-Y*Y-Mt*Mt;return W<0?m=0:(W*=W,m=W*W*this.dot4(s[ne],$,Z,Y,Mt)),27*(h+u+d+f+m)}};var wl=60,Ve=wl/2,Tn=.5,Fi=wl/Tn,Ie=Fi+1,an=Ie*Ie,Ee=new Float32Array(Ie*an),wo;function Yd(r){return()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Jd=["tunnels","hive","guts"],sb=(r,t,e,n,i)=>r.noise3d(t*i,e*i,n*i)+.4*r.noise3d(t*i*2.5,e*i*2.5,n*i*2.5)+.12*r.noise3d(t*i*7,e*i*7,n*i*7);function rb(r,t,e,n){let i=s=>Math.hypot(r.noise3d(t*.035+s,e*.045,n*.035),r.noise3d(t*.035,e*.045+s,n*.035-s))-.3;return Math.min(i(0),i(37))*.8+.06*r.noise3d(t*.3,e*.3,n*.3)}var Ds=9,Ni=Math.ceil(wl/Ds)+2,Ui;function ob(r,t,e,n){let i=Math.floor((t+Ve)/Ds),s=Math.floor((e+Ve)/Ds),o=Math.floor((n+Ve)/Ds),a=1e9,c=0;for(let l=o-1;l<=o+1;l++)for(let h=s-1;h<=s+1;h++)for(let u=i-1;u<=i+1;u++){let d=((l+1)*Ni+h+1)*Ni+u+1,f=d*4;if(f<0||f>=Ui.length)continue;let m=t-Ui[f],x=e-Ui[f+1],g=n-Ui[f+2],p=Math.sqrt(m*m+x*x+g*g)-Ui[f+3];p<a&&(a=p)}return a*.15+.25*r.noise3d(t*.12,e*.12,n*.12)+.06*r.noise3d(t*.4,e*.4,n*.4)}function ab(r){Ui=new Float32Array(Ni*Ni*Ni*4);for(let t=0;t<Ni;t++)for(let e=0;e<Ni;e++)for(let n=0;n<Ni;n++){let i=((t*Ni+e)*Ni+n)*4;Ui[i]=(n-1+.2+r()*.6)*Ds-Ve,Ui[i+1]=(e-1+.2+r()*.6)*Ds-Ve,Ui[i+2]=(t-1+.2+r()*.6)*Ds-Ve,Ui[i+3]=Ds*(.5+r()*.25)}}function cb(r,t,e,n){return sb(r,t+7*r.noise3d(t*.03+11,e*.03,n*.03),e+7*r.noise3d(t*.03,e*.03+23,n*.03),n+7*r.noise3d(t*.03,e*.03,n*.03+31),.035)-.05}var Ug=new Float32Array(Ie*an);function lb(){for(let r of[1,Ie,an]){Ug.set(Ee);for(let t=0;t<Ee.length;t++){let e=0,n=0;for(let i=-2;i<=2;i++){let s=t+i*r;s<0||s>=Ee.length||Math.floor(s/(r*Ie))!==Math.floor(t/(r*Ie))||(e+=Ug[s],n++)}Ee[t]=e/n}}}function hb(r,t){let e=wo=new Ml({random:Yd(r)});t==="hive"&&ab(Yd(r+3));let n={tunnels:rb,hive:ob,guts:cb}[t],i=0;for(let s=0;s<Ie;s++)for(let o=0;o<Ie;o++)for(let a=0;a<Ie;a++,i++){let c=a*Tn-Ve,l=o*Tn-Ve,h=s*Tn-Ve,u=n(e,c,l,h),d=Math.max(Math.abs(c),Math.abs(l),Math.abs(h))-(Ve-6);d>0&&(u+=d*.6);let f=Math.hypot(c,l,h);f<10&&(u-=(10-f)*.12),Ee[i]=u}return lb(),db(e,Yd(r+7)),ub()}function ub(){let r=new Uint8Array(Ee.length),t=new Int32Array(Ee.length),e=0,n=(s,o)=>{let a=c=>{!r[c]&&Ee[c]>0===o&&(r[c]=1,t[e++]=c)};for(a(s);e;){let c=t[--e],l=c%Ie,h=(c/Ie|0)%Ie,u=c/an|0;l>0&&a(c-1),l<Fi&&a(c+1),h>0&&a(c-Ie),h<Fi&&a(c+Ie),u>0&&a(c-an),u<Fi&&a(c+an)}};n(0,!0),n(Fi/2*(1+Ie+an),!1);let i={rock:0,air:0};for(let s=0;s<Ee.length;s++)r[s]||(Ee[s]>0?(Ee[s]=-.3,i.rock++):(Ee[s]=.3,i.air++));return i}function db(r,t){let n=new T,i=new T,s=new T,o=new T,a=new T,c=(l,h,u,d,f)=>{let m=g=>Math.max(0,Math.floor((g-d+Ve)/Tn)),x=g=>Math.min(Fi,Math.ceil((g+d+Ve)/Tn));for(let g=m(u);g<=x(u);g++)for(let p=m(h);p<=x(h);p++)for(let y=m(l);y<=x(l);y++){let v=y*Tn-Ve,_=p*Tn-Ve,R=g*Tn-Ve,w=f(v,_,R)+.22*r.noise3d(v*1.3,_*1.3,R*1.3),C=y+Ie*p+an*g;-w*.35>Ee[C]&&(Ee[C]=-w*.35)}};for(let l=0,h=0;l<Math.round(320*(wl/80)**3)&&h<8e3;h++){if(n.set(t()*2-1,t()*2-1,t()*2-1).multiplyScalar(Ve-8),n.length()<12||qt(n.x,n.y,n.z)>-.1)continue;i.set(t()*2-1,t()*2-1,t()*2-1).normalize();let u=Je(n,i,15);if(!(u<0)&&(n.addScaledVector(i,u),!(Ge(n,s,.6).lengthSq()<.5)))if(l++,t()<.3){let d=1+t()*2.2;o.copy(n).addScaledVector(s,d*.25),c(o.x,o.y,o.z,d+1,(f,m,x)=>Math.hypot(f-o.x,(m-o.y)*1.3,x-o.z)-d)}else{let d=s.y<-.5,f=d?3+t()*6:2+t()*4.5,m=d?.5+t()*.7:.7+t()*1.1;i.set(t()-.5,t()-.5,t()-.5).multiplyScalar(d?.3:.9).add(s).normalize(),o.copy(n).addScaledVector(s,-m),a.copy(n).addScaledVector(i,f);let x=a.clone().sub(o),g=x.lengthSq(),p=o.x,y=o.y,v=o.z;c((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2,f/2+m+1.5,(_,R,w)=>{let C=Math.min(1,Math.max(0,((_-p)*x.x+(R-y)*x.y+(w-v)*x.z)/g));return Math.hypot(_-p-x.x*C,R-y-x.y*C,w-v-x.z*C)-m*(1-C)})}}}function qt(r,t,e){if(r=(r+Ve)/Tn,t=(t+Ve)/Tn,e=(e+Ve)/Tn,!(r>=0&&t>=0&&e>=0&&r<Fi&&t<Fi&&e<Fi))return 2;let n=r|0,i=t|0,s=e|0,o=r-n,a=t-i,c=e-s,l=n+Ie*i+an*s,h=Ee[l]+(Ee[l+1]-Ee[l])*o,u=Ee[l+Ie]+(Ee[l+Ie+1]-Ee[l+Ie])*o,d=Ee[l+an]+(Ee[l+an+1]-Ee[l+an])*o,f=Ee[l+an+Ie]+(Ee[l+an+Ie+1]-Ee[l+an+Ie])*o,m=h+(u-h)*a,x=d+(f-d)*a;return m+(x-m)*c}var Oi=new T;function Al(r,t){return Oi.set(qt(r.x+t,r.y,r.z)-qt(r.x-t,r.y,r.z),qt(r.x,r.y+t,r.z)-qt(r.x,r.y-t,r.z),qt(r.x,r.y,r.z+t)-qt(r.x,r.y,r.z-t)).divideScalar(2*t)}function Ge(r,t,e=.5){return t.copy(Al(r,e)).negate().normalize()}function Fg(r){let t=qt(r.x,r.y,r.z);if(t<-.8)return 9;let e=Al(r,.25).length();return e>1e-4?-t/e:-t*4}var Zd=(r,t,e)=>{let n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)};function Jn(r){return Zd(.25,.5,wo.noise3d(r.x*.07+90,r.y*.07,r.z*.07))}function ze(r){let t=r.x,e=r.y,n=r.z;for(let a=0;a<6;a++){let c=qt(r.x,r.y,r.z);if(Math.abs(c)<.001)break;Al(r,.25);let l=Oi.lengthSq();if(l<1e-8)break;Oi.multiplyScalar(-c/l),Oi.lengthSq()>1&&Oi.normalize(),r.add(Oi)}let i=r.x-t,s=r.y-e,o=r.z-n;return Math.abs(qt(r.x,r.y,r.z))<.02&&i*i+s*s+o*o<2.25&&fb(r)?!0:(r.set(t,e,n),!1)}function fb(r){Al(r,.25);let t=Oi.length();if(t<1e-6)return!1;for(let e of[.2,.4,.6])if(qt(r.x+Oi.x/t*e,r.y+Oi.y/t*e,r.z+Oi.z/t*e)>0)return!0;return!1}var rs=new T;function Je(r,t,e,n){let s=qt(r.x,r.y,r.z)<=0;for(let o=.25;o<=e;o+=.25){rs.copy(r).addScaledVector(t,o);let a=qt(rs.x,rs.y,rs.z)>0;if(a&&s&&!(n&&n(rs))){let c=o-.25,l=o;for(let h=0;h<8;h++){let u=(c+l)/2;rs.copy(r).addScaledVector(t,u),qt(rs.x,rs.y,rs.z)>0?l=u:c=u}return l}s=!a}return-1}var zn={cam:new T,target:new T,radius:3.5},kn={p:new T,n:new T(0,1,0),r:{value:0}},Bg={value:2};function jd(r){Bg.value=r}var Sl=new T,Og=new T;function Rl(r){Sl.subVectors(zn.target,zn.cam);let t=Math.min(1,Math.max(0,Og.subVectors(r,zn.cam).dot(Sl)/Sl.lengthSq()));return r.distanceTo(Og.copy(zn.cam).addScaledVector(Sl,t))<zn.radius*(1-t)}function Bi(r,t,e,n=!0){return r.onBeforeCompile=i=>{i.uniforms.uCutCam={value:zn.cam},i.uniforms.uHoleP={value:kn.p},i.uniforms.uHoleN={value:kn.n},i.uniforms.uHoleR=kn.r,i.uniforms.uCutTarget={value:zn.target},i.uniforms.uCutR={value:zn.radius},i.uniforms.uDither=Bg,i.vertexShader=`varying vec3 vCutW;
`+i.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec4 cutW = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        cutW = instanceMatrix * cutW;
      #endif
      vCutW = (modelMatrix * cutW).xyz;`),i.fragmentShader=`uniform vec3 uCutCam, uCutTarget, uHoleP, uHoleN; uniform float uCutR, uDither, uHoleR; varying vec3 vCutW;
      float bayer4(vec2 p) {
        const float m[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
        ivec2 i = ivec2(mod(p, 4.0));
        return (m[i.x + i.y * 4] + .5) / 16.;
      }
      `+i.fragmentShader.replace("#include <clipping_planes_fragment>",`
      vec3 cutAB = uCutTarget - uCutCam;
      float cutT = clamp(dot(vCutW - uCutCam, cutAB) / dot(cutAB, cutAB), 0.0, 1.0);
      float cutR = uCutR * (1.0 - cutT);
      float cutD = distance(vCutW, uCutCam + cutAB * cutT);
      float cutVis = clamp((cutD - cutR * .35) / (cutR * .65 + 1e-4), 0.0, 1.0);     // 0 in the core, gradual fade to cone edge
      cutVis = min(cutVis, clamp((distance(vCutW, uCutCam) - .6) / 1.4, 0.0, 1.0));  // near the camera
      ${n?"if (cutVis < bayer4(floor(gl_FragCoord.xy / uDither))) discard;":""}   // 1px cells in PS1 mode, 2px on hi-dpi
      ${t&&n?`if (uHoleR > 0.) {   // the cave surface over the burrow shaft
        vec3 hd = vCutW - uHoleP; float hh = dot(hd, uHoleN);
        if (hh < .6 && hh > -1.5 && length(hd - uHoleN * hh) < uHoleR) discard;   // just the surface: the shaft mesh is the inside
      }`:""}
      #include <clipping_planes_fragment>`).replace("#include <dithering_fragment>",t?`#include <dithering_fragment>
if (!gl_FrontFacing) gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);`:"#include <dithering_fragment>"),e?.(i)},r}var pb=`
  float rHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float rNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(rHash(i), rHash(i + vec3(1, 0, 0)), f.x), mix(rHash(i + vec3(0, 1, 0)), rHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(rHash(i + vec3(0, 0, 1)), rHash(i + vec3(1, 0, 1)), f.x), mix(rHash(i + vec3(0, 1, 1)), rHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float rFbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 3; i++) { s += a * rNoise(p); p = p * 2.03 + 17.1; a *= .57; } return s; }
  // Height for bumps: fine grit plus sharp-bottomed cracks.
  float rockH(vec3 p) { return rFbm(p * 2.4) * .55 + (1. - abs(rNoise(p * 1.3) * 2. - 1.)) * .45 + rNoise(p * 9.) * .08; }
`,_i=32,In={a:{value:Array.from({length:_i},()=>new ie)},b:{value:Array.from({length:_i},()=>new ie)},n:{value:Array.from({length:_i},()=>new T)},c:{value:Array.from({length:_i},()=>new T)},count:{value:0},next:0},bl=new ct;function zg(r,t,e,n,i){let s=In.next++%_i;In.a.value[s].set(r.x,r.y,r.z,n),In.b.value[s].set(e.x,e.y,e.z,Math.random()*100),In.n.value[s].copy(t),bl.set(i).offsetHSL((Math.random()-.5)*.06,(Math.random()-.5)*.25,(Math.random()-.5)*.12),In.c.value[s].set(bl.r,bl.g,bl.b),In.count.value=Math.min(_i,In.next)}var mb=`
  uniform vec4 uSplatA[${_i}], uSplatB[${_i}];
  uniform vec3 uSplatN[${_i}], uSplatC[${_i}];
  uniform int uSplatCount;
  float splatMask(vec3 p, vec3 wn, int i) {
    vec3 d = p - uSplatA[i].xyz; float s = uSplatA[i].w;
    if (dot(d, d) > s * s * 25.) return 0.;
    vec3 n = uSplatN[i];
    // Skip rock facing away from the splat (the far side of a thin wall, a ceiling above).
    float face = dot(wn, n);
    if (face < -.15) return 0.;
    // Unfold the rock onto the splat's plane: height off the plane (a wall the goo runs into, a bump it
    // runs over) counts as extra distance outward. Streaks then carry on up a wall and end there with their
    // drop, instead of painting a stripe straight up the wall that ends in a hard line.
    float hn = dot(d, n);
    vec3 tg = d - n * hn;
    float tl = length(tg);
    vec3 du = tl > 1e-4 ? tg * (1. + abs(hn) / tl) : tg;
    if (dot(du, du) > s * s * 14.) return 0.;              // longest streak + its end drop reach ~3.6 s
    // A floor or ledge right under the splat, through the rock, isn't reached: depth may grow only as fast as
    // the distance out (a wall rising), and fades out rather than stopping in a line.
    float lim = .4 * s + .4 + tl;
    float keep = smoothstep(-.15, .25, face) * smoothstep(lim, lim * .8, abs(hn));
    vec3 u = uSplatB[i].xyz, v = cross(n, u); float seed = uSplatB[i].w;
    vec2 q = vec2(dot(du, u), dot(du, v)) / s;
    float ang = atan(q.y, q.x);
    float edge = .5 + .14 * sin(ang * 5. + seed) + .08 * sin(ang * 13. + seed * 3.) + .25 * max(0., cos(ang));
    // Returns a puffy height 0..1 (domed blobs), not just coverage, so it can be shaded as thick goo.
    float m = smoothstep(edge, edge - .3, length(q));
    for (int k = 0; k < 4; k++) {                          // chunky clumps around the middle
      float fk = float(k), a = rHash(vec3(seed, fk, 7.)) * 6.283, rr = .3 + .3 * rHash(vec3(seed, fk, 8.));
      float cr = .16 + .14 * rHash(vec3(seed, fk, 9.));
      m = max(m, smoothstep(cr, cr * .2, length(q - rr * vec2(cos(a), sin(a)))));
    }
    for (int k = 0; k < 6; k++) {                          // thick streaks flung along the hit, ending in fat drops
      float fk = float(k);
      float off = (rHash(vec3(seed, fk, 1.)) - .5) * 1.4;
      float len = 1. + rHash(vec3(seed, fk, 2.)) * 1.8;
      float w = .09 + .12 * rHash(vec3(seed, fk, 3.));
      float t = q.x / len;
      // The streak runs right into its end drop (t to 1.08), so it never ends in a square cut-off.
      if (t > 0. && t < 1.08) { float width = w * (1. - t * .6); m = max(m, smoothstep(width, width * .1, abs(q.y - off * t)) * .8); }
      m = max(m, smoothstep(w * 2.2, w * .4, length(q - vec2(len * 1.08, off * 1.08))));
    }
    return m * keep;
  }
`,os=32,Bn={a:{value:Array.from({length:os},()=>new ie)},b:{value:Array.from({length:os},()=>new ie)},n:{value:Array.from({length:os},()=>new T)},count:{value:0},next:0,color:{value:new ct(8060714)}},Pa={value:0};function kg(r,t,e,n){let i=-1;if(Bn.count.value<os)i=Bn.count.value++;else{let s=0,o=-1;for(let a=0;a<os;a++){let c=Bn.b.value[a],l=Pa.value-c.x;if(l>=c.y){i=a;break}l>o&&(o=l,s=a)}i<0&&(i=s)}Bn.a.value[i].set(r.x,r.y,r.z,e),Bn.b.value[i].set(Pa.value,n,Math.random()*100,0),Bn.n.value[i].copy(t)}var Hg=(r,t)=>1-Ae.smoothstep(r,t*.35,t),gb=`
  uniform vec4 uAcidA[${os}], uAcidB[${os}];
  uniform vec3 uAcidN[${os}], uAcidC;
  uniform int uAcidCount;
  uniform float uTime;
  // Pool coverage, bubble height, and radial fraction (0 center .. 1 rim) at p, unfolded onto the puddle's plane.
  vec3 acidMask(vec3 p, vec3 wn, int i) {
    float age = max(0., uTime - uAcidB[i].x), life = max(uAcidB[i].y, 1e-3);
    float gt = clamp(age / .09, 0., 1.);
    float tFade = smoothstep(life * .35, life, age);
    float shrink = mix(1., .25, tFade * tFade);
    vec3 d = p - uAcidA[i].xyz; float s = uAcidA[i].w * mix(.12, 1., gt * (2. - gt)) * shrink;
    if (dot(d, d) > s * s * 4.) return vec3(0);
    vec3 n = uAcidN[i];
    float face = dot(wn, n);
    if (face < -.15) return vec3(0);
    float hn = dot(d, n); vec3 tg = d - n * hn; float tl = length(tg);
    vec3 du = tl > 1e-4 ? tg * (1. + abs(hn) / tl) : tg;
    float keep = smoothstep(-.15, .25, face) * smoothstep(.6 * s, .4 * s, abs(hn));
    vec3 u = normalize(cross(n, abs(n.y) < .9 ? vec3(0, 1, 0) : vec3(1, 0, 0))), v = cross(n, u);
    vec2 q = vec2(dot(du, u), dot(du, v)); float seed = uAcidB[i].z;
    float ang = atan(q.y, q.x);
    float edge = s * (.8 + .08 * sin(ang * 3. + seed) + .07 * sin(ang * 5. + seed * 1.3) + .05 * sin(ang * 11. + seed * 2.));   // uneven, not a clover
    float rDist = length(q);
    float pool = smoothstep(edge, edge * .68, rDist) * keep;
    if (pool <= 0.) return vec3(0);
    // Bubbles: about half the cells hold one that swells from nothing and pops, each on its own slow cycle.
    vec2 g = q / .28, c = floor(g), f = fract(g) - .5;
    float h1 = rHash(vec3(c, seed)), h2 = rHash(vec3(c, seed + 3.));
    float ph = fract(uTime * (.2 + .3 * h2) + h1);
    float r = .33 * ph * (.5 + .5 * h1);
    float bl = length(f - (vec2(h1, h2) - .5) * .3) / max(r, 1e-3);
    float bub = h2 > .45 && bl < 1. ? sqrt(1. - bl * bl) * smoothstep(1., .85, ph) : 0.;
    return vec3(pool, bub * smoothstep(.2, .6, pool), clamp(rDist / max(edge, 1e-4), 0., 1.));
  }
`;function Vg(r){r.uniforms.uAcidA=Bn.a,r.uniforms.uAcidB=Bn.b,r.uniforms.uAcidN=Bn.n,r.uniforms.uAcidC=Bn.color,r.uniforms.uAcidCount=Bn.count,r.uniforms.uTime=Pa,r.uniforms.uBump={value:.3},r.uniforms.uSplatA=In.a,r.uniforms.uSplatB=In.b,r.uniforms.uSplatN=In.n,r.uniforms.uSplatC=In.c,r.uniforms.uSplatCount=In.count,r.fragmentShader=`uniform float uBump;
`+pb+mb+gb+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rp = vCutW;
      // Big patches (stone type, strata, rust, wetness) are baked into vertex colors; here only the fine grime.
      float h0 = rockH(rp);
      diffuseColor.rgb *= mix(.5, 1.2, rFbm(rp * 1.1 + 40.)) * mix(.45, 1.15, smoothstep(.2, .8, h0));   // grime, dirt in cracks
      float goo = 0.;
      vec3 wn = normalize((vec4(vNormal, 0.) * viewMatrix).xyz);   // surface normal in world space
      for (int i = 0; i < ${_i}; i++) {
        if (i >= uSplatCount) break;
        float m = splatMask(rp, wn, i);
        if (m > goo) { goo = m; diffuseColor.rgb = mix(diffuseColor.rgb, uSplatC[i] * (.45 + .75 * m), min(1., m * 3.) * .96); }   // dark rims, juicy middles
      }
      float acidGlow = 0.;
      for (int i = 0; i < ${os}; i++) {
        if (i >= uAcidCount) break;
        vec3 am = acidMask(rp, wn, i);
        if (am.x <= 0.) continue;
        // Fading out slowly from outside in: outer rim dithers and softens first as the puddle shrinks inward.
        float age = max(0., uTime - uAcidB[i].x), life = max(uAcidB[i].y, 1e-3);
        float tFade = smoothstep(life * .35, life, age);
        float localFade = clamp(1. - tFade * (.55 + .85 * am.z), 0., 1.);
        if (localFade < bayer4(floor(gl_FragCoord.xy / uDither) + float(i) * 1.7)) continue;
        float a = am.x * smoothstep(0., .45, localFade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uAcidC * (.5 + .5 * am.y), a * .9);
        goo = max(goo, a * .3 + am.y * .7 * localFade);    // glossy, and bubbles bulge through the goo bump below
        acidGlow = max(acidGlow, a * (.4 + .6 * am.y));
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, .28, vColor.a);   // vertex alpha = wetness
      roughnessFactor = mix(roughnessFactor, .12, goo);         // fresh splats are glossy`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      totalEmissiveRadiance += uAcidC * acidGlow * .3;         // acid glows faintly so it reads in the dark`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (gl_FrontFacing) {
        float e = .04;
        vec3 gW = vec3(rockH(rp + vec3(e, 0, 0)) - h0, rockH(rp + vec3(0, e, 0)) - h0, rockH(rp + vec3(0, 0, e)) - h0) / e;
        vec3 gV = (viewMatrix * vec4(gW, 0.)).xyz;
        normal = normalize(normal - uBump * (gV - normal * dot(gV, normal)));
      }
      // Splats bulge: bump the normal from the goo height using screen-space derivatives (same idea as three's bump map).
      {
        vec3 sx = normalize(dFdx(-vViewPosition)), sy = normalize(dFdy(-vViewPosition));
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        vec3 grad = sign(det) * (dFdx(goo) * r1 + dFdy(goo) * r2) * 6.;
        normal = normalize(abs(det) * normal - grad);
      }`)}var Cl=Bi(new Be({vertexColors:!0,roughness:.92,metalness:.05,side:$e}),!0,Vg),Tl=Bi(new Be({vertexColors:!0,roughness:.92,metalness:.05}),!1,Vg,!1);{let r=Tl.customProgramCacheKey;Tl.customProgramCacheKey=function(){return r.call(this)+"|solid"}}var xb=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function _b(r){let t=Fi,e=t*t,n=new Int32Array(t*e).fill(-1),i=[],s=[],o=new Float32Array(8);for(let f=0;f<t;f++)for(let m=0;m<t;m++)for(let x=0;x<t;x++){let g=0;for(let R=0;R<8;R++)o[R]=Ee[x+(R&1)+Ie*(m+(R>>1&1))+an*(f+(R>>2))],o[R]>0&&(g|=1<<R);if(g===0||g===255)continue;let p=0,y=0,v=0,_=0;for(let[R,w]of xb){if(o[R]>0==o[w]>0)continue;let C=o[R]/(o[R]-o[w]);p+=(R&1)+((w&1)-(R&1))*C,y+=(R>>1&1)+((w>>1&1)-(R>>1&1))*C,v+=(R>>2)+((w>>2)-(R>>2))*C,_++}n[x+t*m+e*f]=i.length/3,i.push((x+p/_)*Tn-Ve,(m+y/_)*Tn-Ve,(f+v/_)*Tn-Ve)}let a=[1,Ie,an],c=[1,t,e],l=[0,0,0];for(let f=0;f<t;f++)for(let m=0;m<t;m++)for(let x=0;x<t;x++){l[0]=x,l[1]=m,l[2]=f;let g=x+Ie*m+an*f,p=x+t*m+e*f;for(let y=0;y<3;y++){let v=(y+1)%3,_=(y+2)%3;if(l[v]<1||l[_]<1)continue;let R=Ee[g]>0;if(R===Ee[g+a[y]]>0)continue;let w=n[p],C=n[p-c[v]],A=n[p-c[v]-c[_]],S=n[p-c[_]];R?s.push(w,C,A,w,A,S):s.push(w,A,C,w,S,A)}}let h=new Xt;h.setAttribute("position",new Gt(i,3)),h.setIndex(s),h.computeVertexNormals();let u=h.attributes.normal.array,d=new Float32Array(i.length/3*4);Gg=r;for(let f=0;f<i.length;f+=3){let m=Math.min(1,Math.max(.08,-qt(i[f]+u[f]*1.6,i[f+1]+u[f+1]*1.6,i[f+2]+u[f+2]*1.6)*1.8));Ao(i[f],i[f+1],i[f+2],u[f+1],m,d,f/3*4)}return h.setAttribute("color",new Ft(d,4)),h}var yb=new ct(.72,.76,.68),vb=new ct(1.2,.78,.58),Mb=new ct(1,.9,.78),$d=new ct,El=new ct,Gg;function Ao(r,t,e,n,i,s,o){let{rock:a,moss:c,bias:l}=Gg,h=.7+.6*(Math.sin(r*12.99+t*78.23+e*37.72)*43758.55%1+1)%1;$d.lerpColors(Mb,yb,Zd(-.2,.3,wo.noise3d(r*.05,t*.05,e*.05))),$d.lerp(vb,Zd(.2,.55,wo.noise3d(r*.09+50,t*.09,e*.09)));let u=.5+.5*Math.sin(t*2.6+wo.noise3d(r*.2,t*.2,e*.2)*3.5),d=Jn({x:r,y:t,z:e}),f=(n-l)*2+(l<.3?wo.noise3d(r*.12+20,t*.12,e*.12)*(.3-l)*2:0);El.lerpColors(a,c,Math.min(1,Math.max(0,f))).multiply($d).multiplyScalar(i*h*(.72+.4*u)*(1-.45*d)),s[o]=El.r,s[o+1]=El.g,s[o+2]=El.b,s[o+3]=d}var Kd=[{rock:3813154,moss:3885081,bias:.3,fog:395014,sky:5922888},{rock:3354655,moss:4876826,bias:-.1,fog:329733,sky:5926976},{rock:2306090,moss:3108944,bias:-.4,fog:198663,sky:4092008},{rock:2892340,moss:6961784,bias:-.2,fog:459792,sky:6310008},{rock:3808282,moss:8006182,bias:-.5,fog:656131,sky:7356480}];function Qd(r){let t=Math.min(Kd.length-1,Math.max(0,r-1)),e=Kd[Math.floor(t)],n=Kd[Math.ceil(t)],i=t%1,s=o=>new ct(e[o]).lerp(new ct(n[o]),i);return{rock:s("rock"),moss:s("moss"),bias:e.bias+(n.bias-e.bias)*i,fog:s("fog"),sky:s("sky")}}function Wg(r,t,e=1){let n=hb(r,t);In.count.value=In.next=0,Bn.count.value=Bn.next=0;let i=_b(Qd(e)),s=new pe,o=new Ut(i,Cl);return o.receiveShadow=!0,s.add(o),s.userData.removed=n,s}var Sb={splash:["splash_01.ogg","splash_02.ogg","splash_03.ogg","splash_04.ogg","splash_05.ogg","splash_09.ogg","splash_10.ogg"],splashLight:["splash_09.ogg","splash_10.ogg","splash_02.ogg","splash_03.ogg"],slime:["slime_01.ogg","slime_02.ogg","slime_03.ogg","slime_04.ogg","slime_12.ogg","slime1.wav","slime2.wav","slime3.wav"],bubble:["bubble_01.ogg","bubble_02.ogg","bubble_03.ogg"],bite:["bite-small.wav","bite-small2.wav","bite-small3.wav"],swing:["swing.wav","swing2.wav","swing3.wav"],chitin:["wood-small.wav","metal-small1.wav","metal-small2.wav"],stone:["Fantozzi-StoneL1.ogg","Fantozzi-StoneL2.ogg","Fantozzi-StoneL3.ogg","Fantozzi-StoneR1.ogg","Fantozzi-StoneR2.ogg","Fantozzi-StoneR3.ogg"],slide:["Fantozzi-SandL1.ogg","Fantozzi-SandL2.ogg","Fantozzi-SandL3.ogg","Fantozzi-SandR1.ogg","Fantozzi-SandR2.ogg","Fantozzi-SandR3.ogg"],stones:["sfx100v2_stones_01.ogg","sfx100v2_stones_02.ogg","sfx100v2_stones_03.ogg"],hiss:["shade1.wav","shade2.wav"],worm:["worm_squish_01.wav","worm_squish_02.wav","worm_squish_03.wav","worm_squish_04.wav","worm_squish_06.wav","worm_squish_07.wav","worm_squish_08.wav"],burrow:["burrow.wav"],crystal:["bottle.wav"],drip:["bubble_02.ogg","splash_09.ogg"]},bb=["audio/music/Home.mp3","audio/music/Ams.mp3","audio/music/Tingle.mp3"],Pl=new T,tf=new T(1,0,0),Il=new T,ef=class{constructor(){this.ctx=null,this.buffers={},this.loading=!1,this.ready=!1,this.cool={},this.dripT=2,this.ambStarted=!1,this.sfxVol=.8,this.musicVol=.6,this.musicEl=null,this.musicQueue=[],this.musicIdx=-1,this.musicPlaying=!1,this.lastTrack=""}shuffleTracks(){let t=[...bb];for(let e=t.length-1;e>0;e--){let n=Math.random()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}t.length>1&&t[0]===this.lastTrack&&([t[0],t[t.length-1]]=[t[t.length-1],t[0]]),this.musicQueue=t,this.musicIdx=0}musicGain(){return Ae.clamp(this.musicVol*.72,0,1)}ensureMusic(){if(!this.musicEl){let t=this.musicEl=new Audio;t.preload="auto",t.volume=this.musicGain(),t.addEventListener("ended",()=>this.nextTrack()),t.addEventListener("playing",()=>{this.musicPlaying=!0}),t.addEventListener("pause",()=>{t.ended||(this.musicPlaying=!1)}),this.shuffleTracks(),t.src=this.musicQueue[0],this.lastTrack=this.musicQueue[0]}return this.musicEl}nextTrack(){let t=this.ensureMusic();this.musicIdx++,this.musicIdx>=this.musicQueue.length&&this.shuffleTracks();let e=this.musicQueue[this.musicIdx];this.lastTrack=e,t.src=e,t.volume=this.musicGain(),t.play().catch(()=>{})}startMusic(){let t=this.ensureMusic();t.volume=this.musicGain(),t.paused&&t.play().catch(()=>{})}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t,n=this.comp=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=5,n.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(n),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(n),this.dry=e.createGain(),this.dry.gain.value=.88,this.dry.connect(this.sfxBus);let i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=2300;let s=this.wet=e.createGain();s.gain.value=.62;let o=this.rev=e.createConvolver();o.buffer=this.buildCaveIR(e,2.7),o.connect(i),i.connect(s),s.connect(this.sfxBus);let a=this.musicRev=e.createConvolver();a.buffer=o.buffer;let c=e.createGain();c.gain.value=.7,a.connect(c),c.connect(this.musicBus),this.loadAll()}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startMusic()}setVolumes(t,e){if(this.sfxVol=Math.max(0,Math.min(1,t??.8)),this.musicVol=Math.max(0,Math.min(1,e??.6)),this.musicEl&&(this.musicEl.volume=this.musicGain()),!this.ctx)return;let n=this.ctx.currentTime;this.sfxBus?.gain.setTargetAtTime(this.sfxVol,n,.03),this.musicBus?.gain.setTargetAtTime(this.musicVol,n,.03)}buildCaveIR(t,e){let n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),o=[[.032,.55],[.068,.42],[.115,.32],[.178,.24],[.26,.16]];for(let a=0;a<2;a++){let c=s.getChannelData(a);for(let l=0;l<i;l++){let h=l/n;c[l]=(Math.random()*2-1)*Math.exp(-h*2.1)*.35}for(let[l,h]of o){let u=Math.floor((l+(a?.007:0))*n);for(let d=0;d<220&&u+d<i;d++)c[u+d]+=(Math.random()*2-1)*h*(1-d/220)}}return s}async loadAll(){if(this.loading)return;this.loading=!0;let t=[];for(let[e,n]of Object.entries(Sb)){this.buffers[e]=[];for(let i of n)t.push(fetch(`audio/${i}`).then(s=>s.arrayBuffer()).then(s=>this.ctx.decodeAudioData(s)).then(s=>this.buffers[e].push(s)).catch(()=>{}))}await Promise.all(t),this.ready=!0,this.startAmbience()}startAmbience(){if(this.ambStarted||!this.ctx)return;this.ambStarted=!0;let t=this.ctx,e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),s=0;for(let l=0;l<e;l++)s=(s+.04*(Math.random()*2-1))*.995,i[l]=s*2.5;let o=t.createBufferSource();o.buffer=n,o.loop=!0;let a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=92,a.Q.value=.65;let c=t.createGain();c.gain.value=.07,o.connect(a),a.connect(c),c.connect(this.musicBus),c.connect(this.musicRev),o.start()}setListener(t,e){Pl.copy(t),e&&tf.copy(e)}can(t,e){let n=performance.now()*.001;return(this.cool[t]??0)>n?!1:(this.cool[t]=n+e,!0)}play(t,{pos:e=null,vol:n=.3,rate:i=1,jitter:s=.12,wet:o=.45,dry:a=.9,maxDist:c=28,lp:l=0,hp:h=0}={}){if(!this.ctx||this.ctx.state!=="running")return;let u=this.buffers[t];if(!u?.length)return;let d=1,f=0;if(e){Il.subVectors(e,Pl);let _=Il.length();if(_>c)return;d=Math.pow(1-_/c,1.4),f=Ae.clamp(Il.dot(tf)/Math.max(2,_),-.85,.85),o=Math.min(1,o+_/c*.35)}let m=this.ctx,x=m.createBufferSource();x.buffer=u[Math.random()*u.length|0],x.playbackRate.value=Math.max(.25,i*(1+(Math.random()*2-1)*s));let g=x;if(h>0){let _=m.createBiquadFilter();_.type="highpass",_.frequency.value=h,g.connect(_),g=_}if(l>0){let _=m.createBiquadFilter();_.type="lowpass",_.frequency.value=l,g.connect(_),g=_}let p=m.createStereoPanner();p.pan.value=f;let y=m.createGain();y.gain.value=n*d*a;let v=m.createGain();v.gain.value=n*d*o,g.connect(p),p.connect(y),p.connect(v),y.connect(this.dry),v.connect(this.rev),x.start()}synthThud(t,e,n,i,s=.65,o=0,a=900){if(!this.ctx||this.ctx.state!=="running")return;let c=this.ctx,l=c.currentTime,h=c.createOscillator(),u=c.createGain();h.type="triangle",h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(i,l+.008),u.gain.exponentialRampToValueAtTime(5e-4,l+n);let d=c.createGain();if(d.gain.value=s,h.connect(u),u.connect(this.dry),u.connect(d),d.connect(this.rev),h.start(l),h.stop(l+n+.02),o>0){let f=Math.floor(c.sampleRate*Math.min(.35,n)),m=c.createBuffer(1,f,c.sampleRate),x=m.getChannelData(0);for(let _=0;_<f;_++)x[_]=(Math.random()*2-1)*Math.exp(-_/(f*.35));let g=c.createBufferSource();g.buffer=m;let p=c.createBiquadFilter();p.type="lowpass",p.frequency.value=a;let y=c.createGain();y.gain.value=o;let v=c.createGain();v.gain.value=s,g.connect(p),p.connect(y),y.connect(this.dry),y.connect(v),v.connect(this.rev),g.start(l)}}step(t,e=0,n=1,i=!1){if(!this.ctx||this.ctx.state!=="running")return;let s=t.distanceTo(Pl);if(s>18)return;let o=i?"pstep":"estep";if(!this.can(o,i?.065:.1))return;let a=Math.pow(1-s/18,1.4);e>.25?this.play("splashLight",{pos:t,vol:(.068+.052*e)*Math.min(1.2,n)*a,rate:1.25/Math.sqrt(n),jitter:.2,wet:.58,dry:.82,hp:420,lp:5500}):this.play("stone",{pos:t,vol:(i?.054:.04+.02*Math.min(1.4,n))*a,rate:(i?2.15:1.55)/Math.sqrt(n),jitter:.14,wet:.38,dry:.68,hp:i?620:420,lp:4400})}land(t,e,n=0){if(!this.ctx||this.ctx.state!=="running")return;let i=Ae.clamp((t-2.2)/9,0,1);if(n>.25&&this.play("splash",{pos:e,vol:.18+i*.38,rate:1.1-i*.35,jitter:.12,wet:.65+i*.35}),i<=.05){this.step(e,n,1.3,!0);return}this.synthThud(110-i*25,28,.28+i*.35,.32+i*.45,.85+i*.3,.22*i,1200),this.play("chitin",{pos:e,vol:.18+i*.28,rate:.55-i*.15,jitter:.1,wet:.95,lp:1500})}stab(){this.can("atk",.08)&&this.play("swing",{vol:.28,rate:1.7,jitter:.12,wet:.38,hp:500})}swipe(){this.play("swing",{vol:.42,rate:.82,jitter:.08,wet:.62}),this.synthThud(220,75,.14,.18,.55,.08,2200)}plunge(){this.play("swing",{vol:.35,rate:1.15,jitter:.08,wet:.65})}leap(t=.5){this.play("slide",{vol:.2+t*.16,rate:1.45-t*.25,jitter:.1,wet:.48,hp:380,lp:4200}),this.play("stones",{vol:.18+t*.22,rate:1.2-t*.22,jitter:.14,wet:.68,hp:240})}hit(t,e="mite"){if(e==="planarian"){this.play("worm",{pos:t,vol:.28,rate:1.28,jitter:.14,wet:.52});return}this.play(e==="ram"||e==="brine"?"bite":"slime",{pos:t,vol:.32,rate:e==="mite"?1.35:.9,jitter:.15,wet:.55})}kill(t,e="mite"){if(e==="planarian"){this.play("worm",{pos:t,vol:.4,rate:1.02,jitter:.14,wet:.65});return}this.play("slime",{pos:t,vol:.36,rate:1.15,jitter:.15,wet:.65}),(e==="mite"||e==="ram")&&this.play("bite",{pos:t,vol:.24,rate:.85,jitter:.15,wet:.6})}pop(t){this.can("pop",.04)&&(this.play("bubble",{pos:t,vol:.36,rate:1.05,jitter:.22,wet:.7}),this.play("slime",{pos:t,vol:.28,rate:1.25,jitter:.2,wet:.65}))}claw(t){this.play("bite",{pos:t,vol:.34,rate:.72,jitter:.12,wet:.65}),this.play("hiss",{pos:t,vol:.2,rate:1.25,jitter:.12,wet:.75})}spit(t){this.play("slime",{pos:t,vol:.26,rate:1.4,jitter:.15,wet:.65}),this.play("hiss",{pos:t,vol:.16,rate:1.35,jitter:.1,wet:.7})}acid(t){this.can("acid",.07)&&this.play("bubble",{pos:t,vol:.18,rate:1.3,jitter:.2,wet:.6})}hurt(){this.synthThud(140,42,.22,.35,.6,.18,1600),this.play("bite",{vol:.32,rate:.75,jitter:.1,wet:.5})}nestHit(t){this.can("nestHit",.06)&&(this.play("bite",{pos:t,vol:.34,rate:.68,jitter:.1,wet:.7}),this.play("slime",{pos:t,vol:.28,rate:.85,jitter:.14,wet:.65}))}crystalHit(t,e=!1){this.play("crystal",{pos:t,vol:e?.42:.3,rate:e?1.35:1.75,jitter:.12,wet:.88,hp:500}),this.synthThud(e?1320:1850,e?1980:1200,e?.28:.12,e?.14:.09,.85),e&&this.synthThud(880,1760,.42,.12,.9)}charge(){this.can("chg",.2)&&this.play("chitin",{vol:.12,rate:.72,jitter:.08,wet:.45})}chargeReady(){this.synthThud(960,1420,.06,.08,.4)}uiHover(){!this.ctx||this.ctx.state!=="running"||!this.can("uiHover",.045)||this.synthThud(1180,860,.022,.04,.18)}ui(t="click"){let e=t==="slider"?"uiSlider":"ui";if(this.can(e,t==="slider"?.04:.035)){if(t==="slider"){this.synthThud(1040,780,.016,.038,.12);return}if(t==="back"||t==="pause"){this.synthThud(540,320,.055,.1,.28),this.play("chitin",{vol:.06,rate:1.45,jitter:.06,wet:.2});return}if(t==="toggleOn"||t==="resume"){this.synthThud(620,960,.055,.1,.3),this.play("chitin",{vol:.06,rate:1.85,jitter:.06,wet:.2});return}if(t==="toggleOff"){this.synthThud(580,380,.05,.09,.24),this.play("chitin",{vol:.055,rate:1.3,jitter:.06,wet:.2});return}if(t==="start"){this.synthThud(280,140,.24,.22,.75,.06,1100),this.synthThud(540,820,.18,.1,.65),this.play("chitin",{vol:.12,rate:.9,jitter:.05,wet:.6});return}this.synthThud(820,480,.042,.095,.25),this.play("chitin",{vol:.075,rate:1.75,jitter:.08,wet:.2})}}buff(){this.synthThud(220,440,.45,.18,.9)}tut(){this.synthThud(660,990,.14,.08,.5)}death(){this.synthThud(110,26,.65,.42,.9,.24,900),this.play("slime",{vol:.35,rate:.65,jitter:.08,wet:.8})}burrow(t){this.play("burrow",{pos:t,vol:.55,rate:.68,jitter:.05,wet:.95,maxDist:45,lp:1200}),this.synthThud(75,24,.9,.4,.95,.25,650)}roll(t){this.play("chitin",{pos:t,vol:.22,rate:.65,jitter:.1,wet:.6})}tick(t){if(!(!this.ctx||this.ctx.state!=="running")&&(this.dripT-=t)<=0){this.dripT=2.2+Math.random()*4.5;let e=Il.copy(Pl).addScaledVector(tf,(Math.random()-.5)*18);e.z+=(Math.random()-.5)*18,this.play("drip",{pos:e,vol:.12,rate:1.25,jitter:.3,wet:.92,maxDist:28})}}},vt=new ef;function nf(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new Xt,l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Xg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Xg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Xg(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ft(o,e,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function sf(r,t){if(t===bg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ca||t===_l){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Ca)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Ll=class extends ss{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new uf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Tf(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Is.extractUrlBase(t);o=Is.resolveURL(l,this.path)}else o=Is.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Ta(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Zg){try{o[te.KHR_BINARY_GLTF]=new wf(t)}catch(u){i&&i(u);return}s=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Df(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case te.KHR_MATERIALS_UNLIT:o[u]=new lf;break;case te.KHR_DRACO_MESH_COMPRESSION:o[u]=new Af(s,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[u]=new Rf;break;case te.KHR_MESH_QUANTIZATION:o[u]=new Cf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function Eb(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cf=class{constructor(t){this.parser=t,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,h=new ct(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new fl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bo(h),l.distance=u;break;case"spot":l=new dl(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,as(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},lf=class{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return ke}extendParams(t,e,n){let i=[];t.color=new ct(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],gn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,sn))}return Promise.all(i)}},hf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},uf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new rt(a,a)}return Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ff=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new ct(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,sn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},gf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ct().setRGB(a[0],a[1],a[2],gn),Promise.all(s)}},xf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new ct().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,sn)),Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Mf=class{constructor(t){this.parser=t,this.name=te.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Sf=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},bf=class{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Ef=class{constructor(t){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Tf=class{constructor(t){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new Lt,g=new T,p=new re,y=new T(1,1,1),v=new Zc(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(g,p,y));for(let _ in c)if(_==="_COLOR_0"){let R=c[_];v.instanceColor=new xr(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);De.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Zg="glTF",Ia=12,qg={JSON:1313821514,BIN:5130562},wf=class{constructor(t){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Zg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ia,s=new DataView(t,Ia),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===qg.JSON){let l=new Uint8Array(t,Ia+o,a);this.content=n.decode(l)}else if(c===qg.BIN){let l=Ia+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Af=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=If[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=If[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Ro[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,gn,d)})})}},Rf=class{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Cf=class{constructor(){this.name=te.KHR_MESH_QUANTIZATION}},Dl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,m=t*l,x=m-l,g=-2*f+3*d,p=f-d,y=1-g,v=p-d+u;for(let _=0;_!==a;_++){let R=o[x+_+a],w=o[x+_+c]*h,C=o[m+_+a],A=o[m+_]*h;s[_]=y*R+v*w+g*C+p*A}return s}},Tb=new re,Pf=class extends Dl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return Tb.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yg={9728:pn,9729:Cn,9984:Dd,9985:ca,9986:Qr,9987:Ci},$g={33071:ji,33648:pa,10497:fr},rf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},If={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wb={CUBICSPLINE:void 0,LINEAR:po,STEP:fo},of={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ab(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),r.DefaultMaterial}function Sr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function as(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Rb(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Cb(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pb(r){let t,e=r.extensions&&r.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+af(e.attributes):t=r.indices+":"+af(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+af(r.targets[n]);return t}function af(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Lf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ib(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lb=new Lt,Df=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Eb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Mo(this.options.manager):this.textureLoader=new pl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ta(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Sr(s,a,i),as(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Is.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=rf[i.type],a=Ro[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ft(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=rf[i.type],l=Ro[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=e.cache.get(y);v||(x=new l(a,p*f,i.count*f/h),v=new ya(x,f/h),e.cache.add(y,v)),g=new va(v,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new Ft(x,c,m);if(i.sparse!==void 0){let p=rf.SCALAR,y=Ro[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,R=new y(o[1],v,i.sparse.count*p),w=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,A=R.length;C<A;C++){let S=R[C];if(g.setX(S,w[C*c]),c>=2&&g.setY(S,w[C*c+1]),c>=3&&g.setZ(S,w[C*c+2]),c>=4&&g.setW(S,w[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Yg[d.magFilter]||Cn,h.minFilter=Yg[d.minFilter]||Ci,h.wrapS=$g[d.wrapS]||fr,h.wrapT=$g[d.wrapT]||fr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==Cn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(x){let g=new on(x);g.needsUpdate=!0,d(g)}),e.load(Is.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),as(u,o),u.userData.mimeType=o.mimeType||Ib(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Kn,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _r,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Be}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},c=s.extensions||{},l=[];if(c[te.KHR_MATERIALS_UNLIT]){let u=i[te.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],gn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,sn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=$e);let h=s.alphaMode||of.OPAQUE;if(h===of.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===of.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ke&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new rt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ke&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ke){let u=s.emissiveFactor;a.emissive=new ct().setRGB(u[0],u[1],u[2],gn)}return s.emissiveTexture!==void 0&&o!==ke&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,sn)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),as(u,s),e.associations.set(u,{materials:t}),s.extensions&&Sr(i,u,s),u})}createUniqueName(t){let e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Kg(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=Pb(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[te.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Kg(new Xt,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Ab(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,y=l[f];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Yc(x,y):new Ut(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===jn.TRIANGLE_STRIP?p.geometry=sf(p.geometry,_l):g.mode===jn.TRIANGLE_FAN&&(p.geometry=sf(p.geometry,Ca));else if(g.mode===jn.LINES)p=new vo(x,y);else if(g.mode===jn.LINE_STRIP)p=new yo(x,y);else if(g.mode===jn.LINE_LOOP)p=new Qc(x,y);else if(g.mode===jn.POINTS)p=new En(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cb(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),as(p,s),g.extensions&&Sr(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&Sr(i,u[0],s),u[0];let d=new pe;s.extensions&&Sr(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new We(Ae.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ws(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),as(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Lt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Kc(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let _=d[y],R=f[y],w=m[y],C=x[y],A=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=n._createAnimationTracks(_,R,w,C,A);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new Mr(s,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Lb)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Ma:l.length>1?h=new pe:l.length===1?h=l[0]:h=new De,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),as(h,s),s.extensions&&Sr(n,h,s),s.matrix!==void 0){let u=new Lt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new pe;n.name&&(s.name=i.createUniqueName(n.name)),as(s,n),n.extensions&&Sr(e,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof mn||d instanceof on)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,c=[];Ns[s.path]===Ns.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ns[s.path]){case Ns.weights:l=is;break;case Ns.rotation:l=Li;break;case Ns.position:case Ns.scale:l=Di;break;default:switch(n.itemSize){case 1:l=is;break;case 2:case 3:default:l=Di;break}break}let h=i.interpolation!==void 0?wb[i.interpolation]:po,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Ns[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Lf(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Li?Pf:Dl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Db(r,t,e){let n=t.attributes,i=new Yn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),a.normalized){let h=Lf(Ro[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new T,c=new T;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Lf(Ro[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Kg(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=If[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Qt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qt.workingColorSpace}" not supported.`),as(r,t),Db(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Rb(r,t.targets,e):r})}function Jg(r){let t=new Map,e=new Map,n=r.clone();return jg(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function jg(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)jg(r.children[n],t.children[n],e)}var xn={};async function Qg(){let r=new Ll;r.register(t=>(t.textureLoader=new Mo(t.options.manager).setCrossOrigin(t.options.crossOrigin),{name:"img_textures"})),await Promise.all(["player","beetle","pillram","brinegaroon","nest"].map(async t=>{try{xn[t]=await r.loadAsync(`models/${t}.glb`)}catch(e){console.warn(`models/${t}.glb not loaded, using the placeholder`,e)}}))}function La(r){let t=Jg(r.scene);return t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.frustumCulled=!1)}),t}var t0=(r,t)=>r.animations.find(e=>e.name.endsWith("_"+t)),Da=(r,t)=>r.getObjectByName(be.sanitizeNodeName(t));var Nf="bugcaves.log",e0=()=>({time:0,dist:0,floor:0,wall:0,ceiling:0,air:0,idle:0,combat:0,quiet:0,strikes:{stab:0,swipe:0,plunge:0},landed:0,hits:0,leaps:0,kills:{},nestHits:0,nestsKilled:0,nestsTotal:0,crystals:0,powers:{},dmgTaken:0,healed:0,hatched:0,enemySum:0,enemySamples:0,enemyMax:0,fpsSum:0,fpsSamples:0,firstNestHit:null,burrowOpenAt:null,depthReached:1}),Te={run:null,depth:null,runStart:0,sampleT:0,show:!1,startRun(){this.run=e0(),this.runStart=Date.now()},startDepth(r,t,e,n=0){this.depth={...e0(),depth:r,style:t,buffs:[...e],nestsTotal:n,depthReached:r},this.run&&(this.run.depthReached=Math.max(this.run.depthReached,r),this.run.nestsTotal+=n)},add(r,t=1){!this.depth||!this.run||(this.depth[r]+=t,this.run[r]+=t)},kill(r){if(!(!this.depth||!this.run))for(let t of[this.depth,this.run])t.kills[r]=(t.kills[r]??0)+1},power(r){if(!(!this.depth||!this.run))for(let t of[this.depth,this.run])t.powers[r]=(t.powers[r]??0)+1},strike(r){!this.depth||!this.run||(this.depth.strikes[r]++,this.run.strikes[r]++)},mark(r){this.depth&&this.depth[r]===null&&(this.depth[r]=+this.depth.time.toFixed(1))},tick(r,t,e,n){if(!(!this.depth||!this.run||r<=0)){for(let i of[this.depth,this.run]){i.time+=r,i.dist+=n;let s=t.c.attached?t.c.up.y>.5?"floor":t.c.up.y<-.5?"ceiling":"wall":"air";i[s]+=r,t.c.attached&&n/r<.5&&(i.idle+=r);let o=1/0;for(let a of e)o=Math.min(o,a.c.pos.distanceTo(t.c.pos));o<8?i.combat+=r:o>20&&(i.quiet+=r)}if((this.sampleT-=r)<=0){this.sampleT=1;let i=Math.round(1/Math.max(r,1e-4));for(let s of[this.depth,this.run])s.enemySum+=e.length,s.enemySamples++,s.enemyMax=Math.max(s.enemyMax,e.length),s.fpsSum+=i,s.fpsSamples++}}},summary(r){if(!r)return{};let t=Math.max(r.time,.001),e=o=>Math.round(o/t*100)+"%",n=r.strikes.stab+r.strikes.swipe+r.strikes.plunge,i=Object.values(r.kills).reduce((o,a)=>o+a,0),s=["mite","planarian","ram","brine"].filter(o=>r.kills[o]).map(o=>`${o} ${r.kills[o]}`).join(", ")||"none";return{time:`${t.toFixed(0)}s`,distance:`${r.dist.toFixed(0)} (${(r.dist/t).toFixed(1)}/s)`,surfaces:`floor ${e(r.floor)} \xB7 wall ${e(r.wall)} \xB7 ceiling ${e(r.ceiling)} \xB7 air ${e(r.air)}`,idle:e(r.idle),combat:e(r.combat),quiet:e(r.quiet),strikes:`${n} (stab ${r.strikes.stab} \xB7 swipe ${r.strikes.swipe} \xB7 plunge ${r.strikes.plunge})`,accuracy:n?Math.round(r.landed/n*100)+"%":"-",kills:`${i} (${s})`,killsPerMin:(i/t*60).toFixed(1),leaps:r.leaps,enemies:`avg ${(r.enemySum/Math.max(1,r.enemySamples)).toFixed(1)} \xB7 max ${r.enemyMax} \xB7 hatched ${r.hatched}`,nests:`${r.nestsKilled}/${r.nestsTotal} killed \xB7 ${r.nestHits} hits`+(r.firstNestHit!==null?` \xB7 first hit @ ${r.firstNestHit}s`:""),burrowOpen:r.burrowOpenAt===null?"-":`${r.burrowOpenAt}s`,damage:`took ${r.dmgTaken.toFixed(0)} \xB7 healed ${r.healed.toFixed(0)}`,crystals:`${r.crystals}`,avgFps:r.fpsSamples?`${Math.round(r.fpsSum/r.fpsSamples)} fps`:"-"}},log(r){if(!this.depth||r==="restart"&&this.depth.time<1)return;let t={at:new Date().toISOString(),end:r,depth:this.depth.depth,depthReached:this.run?.depthReached??this.depth.depth,style:this.depth.style,buffs:this.depth.buffs,...this.summary(this.depth)};r!=="descend"&&(t.run=this.summary(this.run));let e=this.saved();e.push(t),localStorage.setItem(Nf,JSON.stringify(e.slice(-100)))},saved(){try{return JSON.parse(localStorage.getItem(Nf))||[]}catch{return[]}},download(){let r=document.createElement("a");r.href=URL.createObjectURL(new Blob([JSON.stringify(this.saved(),null,2)],{type:"application/json"})),r.download="skewer-stats.json",r.click()},clear(){localStorage.removeItem(Nf)},panel(){if(!this.depth||!this.run)return"";let r=this.summary(this.depth),t=this.summary(this.run),e=this.depth.buffs?.length?this.depth.buffs.join(", "):"none",n=(i,s=i)=>`${s.padEnd(13)}${String(r[i]).padEnd(46)}${t[i]}`;return[`DEPTH ${this.depth.depth} (${this.depth.style.toUpperCase()}) \xB7 BUFFS: ${e} \xB7 SAVED RUNS: ${this.saved().length}`,`${"".padEnd(13)}${"THIS DEPTH".padEnd(46)}WHOLE RUN`,...["time","distance","surfaces","idle","combat","quiet","strikes","accuracy","kills","killsPerMin","leaps","enemies","nests","burrowOpen","damage","crystals","avgFps"].map(i=>n(i))].join(`
`)}};var Ub=1.7,Ob=1.8,n0=1.6,Fb=1.6,Bb=(r,t)=>{if(qt(r.x-t.x*1.2,r.y-t.y*1.2,r.z-t.z*1.2)<=0||qt(r.x-t.x*2.5,r.y-t.y*2.5,r.z-t.z*2.5)<=0||qt(r.x+t.x*2.5,r.y+t.y*2.5,r.z+t.z*2.5)>=0)return!1;let e=new T(1,0,0).projectOnPlane(t).normalize(),n=new T,i=new T;e.lengthSq()<.5&&e.set(0,0,1).projectOnPlane(t).normalize();for(let s=0;s<8;s++)if(n.copy(e).applyAxisAngle(t,s*Math.PI/4).multiplyScalar(2.2).add(r).addScaledVector(t,.5),!ze(n)||Math.abs(n.sub(r).dot(t))>.45||Ge(n.add(r),i,.6).dot(t)<.85)return!1;return!0},zb=r=>[[0,0],[2,0],[-2,0],[0,2],[0,-2]].every(([t,e])=>Jn({x:r.x+t,y:r.y,z:r.z+e})===0),c0=new T(0,1,0),Qn=new T,kb=Bi(new Be({color:3810336,roughness:.6,flatShading:!0}),!1),Of=Bi(new Be({color:13152352,emissive:16762928,emissiveIntensity:.5,roughness:.2}),!1),Hb=Bi(new Be({color:5194536,emissive:2365446,emissiveIntensity:.25,roughness:.8,side:$e}),!1),Vb=Bi(new Be({color:15251512,emissive:16754712,emissiveIntensity:.65,roughness:.2}),!1),i0=new Ea(1,1);function Gb(){let r=[],t=new As(1,12,6,0,Math.PI*2,Math.PI*.56,Math.PI*.44);t.deleteAttribute("uv"),r.push(t);let e=7;for(let n=0;n<e;n++){let i=(n+.15*Math.sin(n*3.1))/e*Math.PI*2,s=.55+n*7%5*.18,o=.22+n*3%3*.06,a=new Xt,c=[],l=[],h=Math.cos(i),u=Math.sin(i),d=-u,f=h,m=4;for(let x=0;x<=m;x++){let g=x/m,p=.92+Math.sin(g*2.2)*.32+g*s*.35,y=-.15+Math.sin(g*1.4)*.28-g*g*(.35+s*.45),v=o*(1-g*.75)*(x===m?.15:1);if(c.push(h*p-d*v,y,u*p-f*v,h*p+d*v,y,u*p+f*v),x<m){let _=x*2;l.push(_,_+2,_+1,_+1,_+2,_+3)}}a.setAttribute("position",new Gt(c,3)),a.setIndex(l),a.computeVertexNormals(),r.push(a)}return nf(r)}var Wb=Gb(),Xb=new Ea(.11,0),qb=6,Yb=45,s0=.6,Uf=5,$b=.09,Kb=.08,l0={value:0},Zb=r=>Bi(new ke({color:new ct(1,.62,.1),toneMapped:!1}),!1,t=>{t.uniforms.uTT=l0,t.uniforms.uReach=r,t.vertexShader=`attribute float along, rad; uniform float uTT, uReach; varying float vBright, vAlong;
`+t.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float pulse = pow(max(0., sin(along * .45 + uTT * 3.)), 10.);   // moves toward along = 0, the nest
    transformed += normal * rad * pulse * 1.4;
    transformed -= normal * rad * (1. - clamp((uReach - along) / 1.5, 0., 1.));   // pointed where it's been pulled back to
    vBright = .12 + 1.6 * pulse; vAlong = along;`),t.fragmentShader=`uniform float uReach; varying float vBright, vAlong;
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`if (vAlong > uReach) discard;
#include <clipping_planes_fragment>`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= vBright;`)});function Jb(r,t){let e=[],n=[],i=new T;for(let c=0;c<qb;c++){let l=new T().randomDirection().projectOnPlane(t).normalize();n.push({pos:r.clone().addScaledVector(l,1.1),dir:l,up:t.clone(),steps:Yb*(.7+.3*Math.random()),r0:$b,a0:0,depth:0})}for(;n.length;){let c=n.pop(),{pos:l,dir:h,up:u}=c,d=[],f=R=>c.r0*(1-R)**.7+.004;for(let R=0;R<c.steps&&ze(l);R++)Ge(l,u,.6),d.push(l.clone().addScaledVector(u,.04)),h.projectOnPlane(u).normalize(),c.depth<2&&R>3&&R<c.steps-6&&Math.random()<Kb&&n.push({pos:l.clone(),dir:h.clone().applyAxisAngle(u,(Math.random()<.5?-1:1)*(.5+Math.random()*.6)),up:u.clone(),steps:(c.steps-R)*.6,r0:f(R/c.steps)*.85,a0:c.a0+R*s0,depth:c.depth+1}),h.applyAxisAngle(u,(Math.random()-.5)*.7),l.addScaledVector(h,s0);if(d.length<3)continue;let m=new yr(d),x=d.length*2,g=m.getLength(),p=new al(m,x,1,Uf,!1),y=p.attributes.position,v=new Float32Array(y.count),_=new Float32Array(y.count);for(let R=0;R<=x;R++){m.getPointAt(R/x,i);let w=f(R/x);for(let C=0;C<=Uf;C++){let A=R*(Uf+1)+C;Qn.fromBufferAttribute(y,A).sub(i).multiplyScalar(w).add(i),y.setXYZ(A,Qn.x,Qn.y,Qn.z),v[A]=c.a0+R/x*g,_[A]=w}}p.setAttribute("along",new Ft(v,1)),p.setAttribute("rad",new Ft(_,1)),e.push(p)}if(!e.length)return null;let s=nf(e),o={value:Math.max(...s.attributes.along.array)+2},a=new Ut(s,Zb(o));return a.frustumCulled=!1,a.userData={reach:o,full:o.value},a}function r0(r,t,e=1.4){let n=.5;for(;n<14&&qt(r.x-t.x*n,r.y-t.y*n,r.z-t.z*n)>0;)n+=.25;n=Math.max(1.5,n-1);let i=new pe,s=new gi(e+.06,e,n,18,12,!0);s.translate(0,-n/2,0);let o=s.attributes.position,a=s.attributes.normal,c=s.index.array;for(let m=0;m<c.length;m+=3)[c[m+1],c[m+2]]=[c[m+2],c[m+1]];for(let m=0;m<a.array.length;m++)a.array[m]*=-1;let l=new re().setFromUnitVectors(c0,t),h=new T,u=new Float32Array(o.count*4);for(let m=0;m<o.count;m++){if(o.getY(m)>-.001){let x=.9;for(;x>-.9&&(h.set(o.getX(m),x,o.getZ(m)).applyQuaternion(l).add(r),!(qt(h.x,h.y,h.z)>0));x-=.03);o.setY(m,x-.03)}h.fromBufferAttribute(o,m).applyQuaternion(l).add(r),Ao(h.x,h.y,h.z,0,Math.max(.04,1+o.getY(m)/(n*.7)),u,m*4)}s.setAttribute("color",new Ft(u,4));let d=new Ut(s,Cl);d.receiveShadow=!0;let f=new Ut(new nl(e,18),new ke({color:0}));return f.position.y=-n,f.rotation.x=-Math.PI/2,i.add(d,f),i.position.copy(r),i.quaternion.copy(l),kn.p.copy(r),kn.n.copy(t),kn.r.value=e,i}var Nl=new T,o0=new T,a0=new Vt;function jb(r){r.updateMatrixWorld(!0),r.traverse(t=>{if(!t.isMesh||!t.userData.isRockMound)return;let e=t.geometry.clone(),n=e.attributes.position,i=e.attributes.normal,s=new Float32Array(n.count*4);a0.getNormalMatrix(t.matrixWorld);for(let o=0;o<n.count;o++){Nl.fromBufferAttribute(n,o).applyMatrix4(t.matrixWorld),o0.fromBufferAttribute(i,o).applyMatrix3(a0).normalize();let a=Math.min(1,.35+.6*Math.min(1,Math.max(0,n.getY(o))*1.4+.3));Ao(Nl.x,Nl.y,Nl.z,o0.y,a,s,o*4)}e.setAttribute("color",new Ft(s,4)),t.geometry=e,t.material=Cl,t.userData.rockGeo=e,t.castShadow=!0,t.receiveShadow=!0})}function Qb(){let r,t=[];if(xn.nest)r=La(xn.nest),r.traverse(n=>{n.isMesh&&(/egg/i.test(n.material.name)?(n.material=Of,t.push(n)):(n.userData.isRockMound=!0,n.castShadow=!0,n.receiveShadow=!0))});else{r=new pe;let n=new Ut(i0,kb);n.scale.set(1.3,.55,1.3),n.position.y=.1,n.userData.isRockMound=!0,r.add(n);for(let i=0;i<8;i++){let s=new Ut(i0,Of),o=i*2.4,a=i?.55+i%3*.2:0,c=.28+Math.random()*.12;s.scale.set(c,c*1.3,c),s.position.set(Math.cos(o)*a,.55-a*.25,Math.sin(o)*a),r.add(s),t.push(s)}r.traverse(i=>{i.castShadow=!0})}let e=t.map(n=>{let i=new Ut(Wb,Hb);return i.position.copy(n.position),i.quaternion.copy(n.quaternion),i.scale.copy(n.scale),i.visible=!1,(n.parent||r).add(i),{egg:n,torn:i,popped:!1,wobble:0,baseScale:i.scale.clone()}});for(let n=e.length-1;n>0;n--){let i=Math.random()*(n+1)|0;[e[n],e[i]]=[e[i],e[n]]}return r.userData.sacs=e,r}var Ul=class{constructor(t){this.scene=t,this.list=[],this.withering=[],this.splooge=[],this.burrow=null,this.t=0,this.onPop=null,this.onHit=null}setLevel(t,e,n){for(let o of this.list)this.removeNest(o);for(let o of this.withering)this.dropTendrils(o);for(let o of this.splooge)this.scene.remove(o.m);this.withering=[],this.splooge=[],this.burrow&&this.scene.remove(this.burrow.g),this.list=[],this.burrow=null,kn.r.value=0,this.closeEntrance();let i=t.attributes.position,s=t.attributes.normal;for(let o=0;o<8e3&&this.list.length<e;o++){let a=Math.random()*i.count|0,c=new T().fromBufferAttribute(i,a),l=new T().fromBufferAttribute(s,a).normalize();if(l.y<(o<5e3?.5:-1)||c.length()<15||this.list.some(d=>d.p.distanceTo(c)<14)||!zb(c)||!Bb(c,l))continue;let h=Qb();h.position.copy(c),h.quaternion.setFromUnitVectors(c0,l),jb(h),this.scene.add(h);let u=Jb(c,l);u&&this.scene.add(u),this.list.push({g:h,sacs:h.userData.sacs,popped:0,tendrils:u,p:c,n:l,hp:n,maxHp:n,hitT:0,spawnT:2+Math.random()*3,center:c.clone().addScaledVector(l,.6)})}}target(t){let e=null,n=1/0;for(let i of this.list){let s=i.p.distanceTo(t);s<n&&(n=s,e=i.p)}return e??this.burrow?.p??null}popSac(t,e){e.popped=!0,e.wobble=1,e.egg.visible=!1,e.torn.visible=!0,t.g.updateMatrixWorld(!0);let n=e.egg.getWorldPosition(new T);for(let i=0;i<9;i++){let s=new Ut(Xb,Vb);s.scale.setScalar(.7+Math.random()*.9),s.position.copy(n);let o=new T().randomDirection().multiplyScalar(2.8+Math.random()*2.5).addScaledVector(t.n,2.5+Math.random()*2.5);this.scene.add(s),this.splooge.push({m:s,v:o,life:.8+Math.random()*.4,stuck:!1})}this.onPop?.(n)}hitTest(t,e,n=1){for(let i of this.list){if(e.has(i)||t.distanceTo(i.center)>Ub)continue;e.add(i),i.hp-=n,i.hitT=.2,Te.add("nestHits"),Te.mark("firstNestHit"),this.onHit?.(i.center);let s=Math.max(0,i.hp)/i.maxHp,o=i.hp<=0?i.sacs.length:Math.min(i.sacs.length,Math.max(i.popped+1,Math.round((1-s)*i.sacs.length)));for(;i.popped<o;)this.popSac(i,i.sacs[i.popped++]);return i.hp>0?null:(this.removeNest(i),this.list=this.list.filter(a=>a!==i),Te.add("nestsKilled"),this.list.length||(this.openBurrow(i.p,i.n),Te.mark("burrowOpenAt")),i)}return null}dropTendrils(t){this.scene.remove(t),t.geometry.dispose(),t.material.dispose()}removeNest(t){t.g.traverse(e=>{e.userData.rockGeo&&e.userData.rockGeo.dispose()}),this.scene.remove(t.g),t.tendrils&&this.withering.push(t.tendrils)}openBurrow(t,e){this.closeEntrance();let n=r0(t,e);kn.r.value=0,n.scale.set(.01,1,.01),this.scene.add(n),this.burrow={g:n,p:t.clone(),n:e.clone(),open:0}}openEntrance(t,e){this.closeEntrance(),this.entrance=r0(t,e),this.scene.add(this.entrance)}closeEntrance(){this.entrance&&this.scene.remove(this.entrance),this.entrance=null}block(t,e=.3){for(let n of this.list){if(Qn.subVectors(t.pos,n.p),Qn.lengthSq()>(n0+e+1.5)**2)continue;Qn.addScaledVector(t.up,-Qn.dot(t.up));let i=Qn.length(),s=n0+e;i>=s||i<1e-4||(t.push(Qn.multiplyScalar((s-i)/i)),t.mv.addScaledVector(Qn.normalize(),-Math.min(0,t.mv.dot(Qn))))}}retract(t,e,n){let i=t.userData.reach;return i.value+=(t.userData.full*e-i.value)*(1-Math.exp(-5*n)),i.value}inBurrow(t){return!!this.burrow&&this.burrow.open>=1&&t.distanceTo(this.burrow.p)<Ob}update(t,e,n){this.t+=t,l0.value=this.t,Of.emissiveIntensity=.4+.3*Math.sin(this.t*2.2);for(let s of this.list){s.hitT=Math.max(0,s.hitT-t);let o=1+s.hitT*1.2+.03*Math.sin(this.t*3+s.p.x);s.g.scale.set(o,1/o*(1-.35*(1-s.hp/s.maxHp)),o);for(let a of s.sacs)if(a.wobble>0){a.wobble=Math.max(0,a.wobble-t*3);let c=Math.sin(a.wobble*28)*a.wobble*.22;a.torn.scale.set(a.baseScale.x*(1+c),a.baseScale.y*(1-c*.6),a.baseScale.z*(1+c))}s.tendrils&&this.retract(s.tendrils,s.hp/s.maxHp,t),(s.spawnT-=t)<=0&&(s.spawnT=e(s)?n*(.7+Math.random()*.6):.5)}this.splooge=this.splooge.filter(s=>(s.life-=t,s.stuck||(s.v.y-=18*t,s.m.position.addScaledVector(s.v,t),qt(s.m.position.x,s.m.position.y,s.m.position.z)>0&&(s.stuck=!0,ze(s.m.position))),s.life<.25&&s.m.scale.multiplyScalar(.88),s.life>0?!0:(this.scene.remove(s.m),!1))),this.withering=this.withering.filter(s=>this.retract(s,0,t)>.05||(this.dropTendrils(s),!1));let i=this.burrow;if(i&&i.open<1){i.open=Math.min(1,i.open+t/Fb);let s=Ae.smootherstep(i.open,0,1);kn.r.value=1.4*s,i.g.scale.set(Math.max(.01,s),1,Math.max(.01,s))}}};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tE=new ws(-1,1,1,-1,0,1),Ff=class extends Xt{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},eE=new Ff,Us=class{constructor(t){this._mesh=new Ut(eE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Os=class extends Hn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ls.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bf=new Os(new Fe({uniforms:{tDiffuse:{value:null},uDir:{value:new rt(1,0)},uStr:{value:0},uOn:{value:0},uTime:{value:0},uAspect:{value:1},uPix:{value:3},uH:{value:1},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uDir; uniform float uStr, uOn, uTime, uAspect, uPix, uH, uFade; varying vec2 vUv;
    void main() {
      const float m[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
      ivec2 i = ivec2(mod(floor(gl_FragCoord.xy / uPix), 4.));
      float bayer = (m[i.x + i.y * 4] + .5) / 16.;
      vec2 p = (vUv - .5) * vec2(uAspect, 1.);
      float r = length(p) / length(vec2(uAspect, 1.) * .5);   // 0 centre, 1 corners
      float da = abs(mod(atan(p.y, p.x) - atan(uDir.y, uDir.x) + 3.14159, 6.28318) - 3.14159);
      float halfW = mix(.08, 3.5, uStr * uStr * uStr);   // past pi: all the way round                          // angular spread around the edge
      float e = min(min(vUv.x, 1. - vUv.x), min(vUv.y, 1. - vUv.y));    // distance in from the nearest edge
      float thick = mix(.006, .045, uStr * uStr);
      float a = smoothstep(halfW, halfW * .3, da) * smoothstep(thick, 0., e);
      a *= .65 + .35 * sin(uTime * 3. - e * 60. + da * 4.);             // wisps drifting in, like a scent
      a *= uOn * .6;
      vec4 c = texture2D(tDiffuse, vUv);
      c.rgb *= mix(1., .64, smoothstep(.45, 1.05, r));                  // subtle edge vignette
      if (a > bayer) c.rgb = mix(c.rgb, vec3(.85, .68, .2), .25 + .2 * uStr);   // hard 1-bit dither, no smooth blend
      // Bright core: a dot of a few pixels in the middle of the glow, just inside the edge, however far away it is.
      vec2 d = normalize(uDir), half_ = vec2(uAspect, 1.) * .5;
      vec2 edgeP = d * min(half_.x / max(abs(d.x), 1e-4), half_.y / max(abs(d.y), 1e-4)) - d * 3. * uPix / uH;
      float core = step(length(p - edgeP) * uH, 1.6 * uPix);
      c.rgb = mix(c.rgb, vec3(1., .9, .35), core * uOn * (.75 + .25 * sin(uTime * 5.)));
      // Fade to black (falling down a burrow): dithered black closing in from the screen edges to the middle.
      if (uFade > 0.) {
        if (clamp((r - 1. + 1.3 * uFade) / .3, 0., 1.) > bayer) c.rgb = vec3(0.);
      }
      gl_FragColor = c;
    }`})),br=new T,nE=new rt,Fs={pass:Bf,fade(r){Bf.uniforms.uFade.value=r},update(r,t,e,n,i,s){let o=Bf.uniforms;if(o.uTime.value+=r,o.uAspect.value=t.aspect,o.uPix.value=i,o.uH.value=s,o.uOn.value+=((n?1:0)-o.uOn.value)*Math.min(1,r*3),!n)return;o.uStr.value=(1-Ae.smoothstep(e.distanceTo(n),3,50))**2,br.copy(n).applyMatrix4(t.matrixWorldInverse);let a=nE.set(br.x,br.y);br.z<0&&(br.applyMatrix4(t.projectionMatrix),a.set(br.x*t.aspect,br.y)),a.lengthSq()>1e-6&&o.uDir.value.lerp(a.normalize(),Math.min(1,r*8)).normalize()}};var h0=new re,zf=new re,iE=new Lt,Co=new T,Ol=new T,Fl=new T,Bs=new T,sE=new T(1,0,0),rE=new T(0,1,0),yi=new T,kf=new T,Bl=new T,u0=22;function zs(r,t,e,...n){h0.setFromUnitVectors(r,t),zf.identity().slerp(h0,e),r.applyQuaternion(zf).normalize();for(let i of n)i.applyQuaternion(zf)}function ks(r,t,e){Bs.crossVectors(t,e).normalize(),r.quaternion.setFromRotationMatrix(iE.makeBasis(Bs,t,e))}var zi=class{constructor(t,e){this.pos=new T,this.up=new T(0,1,0),this.fwd=new T(0,0,1),this.vel=new T,this.last=new T,this.ground=new T,this.mv=new T,this.hover=t,this.speed=e,this.attached=!1,this.grace=0,this.body=null}update(t,e,n=this.speed){if(this.last.copy(this.pos),this.attached){Fl.copy(t).addScaledVector(this.up,-t.dot(this.up));let i=Fl.length();if(i>.1){Bs.copy(Fl).divideScalar(i);let a=Je(this.pos,Bs,this.hover+1.2);a>0&&Ge(Ol.copy(this.pos).addScaledVector(Bs,a),Co,.9).lengthSq()>.5&&zs(this.up,Co,1-Math.exp(-6*e*i),this.fwd)}let s=Jn(this.ground);this.mv.addScaledVector(this.up,-this.mv.dot(this.up)),this.mv.lerp(Fl.multiplyScalar(n),1-Math.exp(-(14-13*s)*e)),s>0&&this.mv.add(yi.set(0,-1,0).addScaledVector(this.up,this.up.y).multiplyScalar(u0*.45*s*e));let o=!this.body||this.fits();kf.copy(this.ground),Bl.copy(this.pos),!this.stick(Ol.copy(this.ground).addScaledVector(this.mv,e),1-Math.exp(-14*e))&&!ze(Ol.copy(this.ground))&&(this.attached=!1,this.grace=0,this.vel.set(0,0,0)),o&&!this.fits()&&(this.ground.copy(kf),this.pos.copy(kf).addScaledVector(this.up,this.hover),this.mv.multiplyScalar(.5)),this.vel.subVectors(this.pos,this.last).divideScalar(e)}else{this.grace-=e,this.vel.y-=u0*e;let i=Math.ceil(this.vel.length()*e/.3)||1;for(let s=0;s<i&&!this.attached;s++){if(Bl.copy(this.pos),this.pos.addScaledVector(this.vel,e/i),qt(this.pos.x,this.pos.y,this.pos.z)<=-.05)continue;let o=0,a=1;for(let c=0;c<8;c++){let l=(o+a)/2;yi.lerpVectors(Bl,this.pos,l),qt(yi.x,yi.y,yi.z)>-.05?a=l:o=l}yi.lerpVectors(Bl,this.pos,o),!(this.grace>0&&Ge(yi,Co,.9).dot(this.vel)>=0)&&this.stick(Ol.copy(yi),.4)}}this.fwd.addScaledVector(this.up,-this.fwd.dot(this.up)),this.fwd.lengthSq()<1e-6&&this.fwd.crossVectors(this.up,Math.abs(this.up.y)<.9?rE:sE),this.fwd.normalize()}stick(t,e){return!ze(t)||(Ge(t,Co,.9),Co.lengthSq()<.5)?!1:(zs(this.up,Co,e,this.fwd),this.ground.copy(t),this.pos.copy(t).addScaledVector(this.up,this.hover),this.attached=!0,!0)}fits(){if(!this.body)return!0;let{front:t,back:e,height:n,width:i}=this.body,s=this.up,o=this.fwd,a=c=>qt(c.x,c.y,c.z)>0;for(let c of[t,0,-e])for(let l of[n*.4,n*.7,n])if(a(yi.copy(this.pos).addScaledVector(o,c).addScaledVector(s,l)))return!1;return Bs.crossVectors(s,o),!(a(yi.copy(this.pos).addScaledVector(Bs,i))&&a(yi.copy(this.pos).addScaledVector(Bs,-i)))}land(){this.ground.copy(this.pos).addScaledVector(this.up,-this.hover),this.attached=!0,this.mv.set(0,0,0)}push(t){this.pos.add(t),this.ground.add(t)}jump(t){this.attached&&(this.attached=!1,this.grace=.25,this.vel.addScaledVector(this.up,t))}knock(t){this.attached=!1,this.grace=.2,this.vel.copy(t)}};var ee=(r=0,t=0,e=0)=>new T(r,t,e),v0=ee(0,1,0),zl=new gi(1,1,1,8),d0=new vr(1,1,8),Hs=new As(1,14,10),vi=new Be({color:3024408,roughness:.4,metalness:.4}),kl=new Be({color:13616288,roughness:.95}),f0=new ke({color:14221152});function oE(r,t,e){let n=new vr(t,r,8,14).translate(0,r/2,0),i=n.attributes.position;for(let s=0;s<i.count;s++){let o=i.getY(s)/r;i.setZ(s,i.getZ(s)+e*o*o)}return n.computeVertexNormals(),n}function aE(r=2.45,t=4.18,e=22){let n=new Xt,i=[],s=[],o=[];for(let a=0;a<=e;a++){let c=a/e,l=c*Math.PI*.92-Math.PI*.46,h=Math.pow(c,.65)*(1-Math.pow(c,5)*.28),u=t-(t-r)*h,d=-.28-c*.14,f=Math.sin(l),m=Math.cos(l);i.push(f*u,d,m*u,f*t,d,m*t);let x=.25+.75*c;if(s.push(x*.75,x*.68,x*.45,x*1.35,x*1.28,x*.95),a<e){let g=a*2;o.push(g,g+2,g+1,g+1,g+2,g+3)}}return n.setAttribute("position",new Gt(i,3)),n.setAttribute("color",new Gt(s,3)),n.setIndex(o),n}function Ln(r,t,e,n,i,s,o,a,c,l=0){let h=new Ut(e,t);return h.position.set(n,i,s),h.scale.set(o,a,c),h.rotation.x=l,r.add(h),h}var ae=ee();function Er(r,t,e){ae.subVectors(e,t);let n=ae.length();n<1e-5||(r.position.addVectors(t,e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(v0,ae.divideScalar(n)),r.scale.y=n)}var Bt=.65,Yf=.6,Hl=Yf*Bt,cE=.34*Bt,Vs=.7*Bt,Po=1.17*Bt,Vl=1.25,p0=.195,lE=.13*Bt,m0=2.1,Hf=[1.129,1.096,.958,1.127],g0=[.1145,Math.PI-.3192,.2457,-.006],x0=[.45,.15,-.15,-.3],hE=-1.55,Tr=ee(0,.336,-.427),_0=22,uE=new re,dE=new re,y0=ee(),Vf=ee(),Gf=ee(),Wf=ee(),de=ee(),Gl=ee(),Gs=ee(),Na=ee(),Wl=ee(),ki=ee(),wr=ee(),cn=ee(),Mi=ee(),Si=ee(),Xf=ee(),qf=ee(),fE=new Lt,Xl=class{constructor(t){this.c=new zi(Hl,6.5),this.c.body={front:.5*Bt,back:.3*Bt,height:.85*Bt,width:.6*Bt},this.vis={pos:ee(),up:ee(0,1,0)},this.hp=100,this.inv=0,this.flash=0,this.time=0,this.group=new pe,t.add(this.group);let e=this.body=new pe;this.group.add(e),e.scale.setScalar(Bt),Ln(e,vi,Hs,0,0,0,.24,.17,.55),Ln(e,vi,Hs,0,.03,.95,.21,.16,.62),Ln(e,vi,Hs,0,.02,-.62,.15,.13,.17),Ln(e,f0,Hs,.14,.07,-.66,.07,.07,.07),Ln(e,f0,Hs,-.14,.07,-.66,.07,.07,.07),Ln(e,kl,d0,.04,-.04,-.82,.025,.2,.025,-Math.PI/2),Ln(e,kl,d0,-.04,-.04,-.82,.025,.2,.025,-Math.PI/2),this.legs=[];for(let n=0;n<3;n++)for(let i of[-1,1]){let s=.32-n*.32;this.legs.push({side:i,hip:ee(i*.18,.02,s),home:ee(i*1.45,-Yf,s*2.4+.05),group:(n+(i>0?1:0))%2,foot:ee(),ground:ee(),from:ee(),to:ee(),t:1,cxP:ee(),kneeP:ee(),endP:ee(),coxa:Ln(this.group,vi,zl,0,0,0,.075*Bt,1,.075*Bt),femur:Ln(this.group,vi,zl,0,0,0,.06*Bt,1,.06*Bt),tibia:Ln(this.group,vi,zl,0,0,0,.025*Bt,1,.025*Bt),knobs:[.08,.055].map(o=>Ln(this.group,vi,Hs,0,0,0,o*Bt,o*Bt,o*Bt)),toe:Ln(this.group,vi,Hs,0,0,0,.05*Bt,.05*Bt,.05*Bt)})}this.J=Array.from({length:5},()=>ee()),this.segs=[.08,.07,.06].map(n=>Ln(this.group,vi,zl,0,0,0,n*Bt,1,n*Bt)),this.knobs=[.1,.09,.08].map(n=>Ln(this.group,vi,Hs,0,0,0,n*Bt,n*Bt,n*Bt)),this.spike=new Ut(oE(Hf[3]*Bt,.1*Bt,p0*Bt),kl),this.group.add(this.spike),this.smearMat=new ke({vertexColors:!0,transparent:!0,opacity:.9,side:$e,depthWrite:!1,toneMapped:!1}),this.smear=new Ut(aE(),this.smearMat),this.smear.position.set(0,.18,-.427),this.smear.visible=!1,this.body.add(this.smear),this.st="idle",this.stT=0,this.ext=0,this.yaw=0,this.pitch=0,this.smearT=0,this.hit=new Set,this.flashMats=[vi],this.needleMats=[kl]}useModel(t){let e=this.model=t.scene;e.position.y=-Yf,e.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.frustumCulled=!1),s.isMesh&&["Chitin","Bone","Underside of player"].includes(s.material.name)&&this.flashMats.push(s.material),s.isMesh&&s.material.name==="Bone"&&(s.material.roughness=.95,s.material.metalness=0,this.needleMats.push(s.material))});for(let s of[...this.body.children,...this.legs.flatMap(o=>[o.coxa,o.femur,o.tibia,o.toe,...o.knobs]),...this.segs,...this.knobs,this.spike])s.visible=!1;this.body.add(e),e.updateMatrixWorld(!0);let n=e.getWorldQuaternion(new re).invert();this.restQ=new Map,e.traverse(s=>{s.isBone&&this.restQ.set(s,s.getWorldQuaternion(new re).premultiply(n))}),this.drive=[];let i=(s,o)=>{let a=Da(e,s);if(!a)return console.warn("player model has no bone",s);this.drive.push({b:a,part:o,rest:this.restQ.get(a),axis:ee(0,1,0).applyQuaternion(this.restQ.get(a)),q:new re})};this.legs.forEach((s,o)=>{let a=`${["front","mid","back"][o>>1]}.${s.side>0?"L":"R"}`;i("coxa."+a,s.coxa),i("femur."+a,s.femur),i("tibia."+a,s.tibia)}),this.segs.forEach((s,o)=>i(`tail_${o+1}`,s)),i("spike",this.spike)}syncModel(){if(!this.model)return;let t=this.model.getWorldQuaternion(uE).invert(),e=this.curQ??=new Map;for(let n of this.drive)y0.set(0,1,0).applyQuaternion(n.part.quaternion).applyQuaternion(t),n.q.setFromUnitVectors(n.axis,y0).multiply(n.rest),e.set(n.b,n.q),n.b.quaternion.copy(e.get(n.b.parent)??this.restQ.get(n.b.parent)).invert().multiply(n.q)}reset(t){let e=this.c;e.pos.copy(t),e.up.set(0,1,0),e.fwd.set(0,0,1),e.vel.set(0,0,0),e.attached=!1,this.vis.pos.copy(t),this.vis.up.set(0,1,0),this.hp=100,this.inv=0,this.st="idle",this.ext=0,this.smearT=0,this.smear.visible=!1,this.lean=ee(),this.leanV=ee(),this.cool=0,this.speedMul=1,this.poisoned=!1,this.dmg=1,this.apex=0,this.pose();for(let n of this.legs)this.body.localToWorld(n.foot.copy(n.home)),n.ground.copy(n.foot),n.t=1;this.dead=!1,this.rag=null}damage(t){this.inv>0||this.hp<=0||(this.hp-=t*(this.armor??1),this.inv=1,this.flash=.25)}hurt(t){this.hp-=t*(this.armor??1),this.flash=Math.max(this.flash,.08)}faceLanding(t){let e=this.c,n=1/30;de.copy(e.pos),cn.copy(e.vel);for(let i=n;i<2;i+=n)if(cn.y-=_0*n,de.addScaledVector(cn,n),!(qt(de.x,de.y,de.z)<=-.05)){Ge(de,Si,.9).lengthSq()>.5&&zs(e.up,Si,Math.min(1,t/i),e.fwd);return}}leap(t){let e=this.c;e.attached&&(e.jump(2.5+7*t),e.vel.addScaledVector(e.fwd,.5+9.5*t))}pose(){let t=this.c.fwd,e=this.vis.up;this.body.position.copy(this.vis.pos),de.copy(t).addScaledVector(e,-t.dot(e)).normalize(),ks(this.body,e,de),de.crossVectors(e,this.lean);let n=de.length();n>1e-4&&this.body.quaternion.premultiply(dE.setFromAxisAngle(de.divideScalar(n),n)),this.body.updateMatrixWorld()}update(t,e,n,i,s,o=!1){let a=this.c;this.time+=t,this.inv-=t,this.flash=Math.max(0,this.flash-t);for(let c of this.flashMats)c.emissive.setRGB(this.flash*3,0,0);if(this.poisoned)for(let c of this.needleMats)c.emissive.setRGB(this.flash*3,.6+.3*Math.sin(this.time*6),.1);if(ae.subVectors(n,a.pos),ae.addScaledVector(a.up,-ae.dot(a.up)),ae.lengthSq()>.1){let c=Math.atan2(cn.crossVectors(a.fwd,ae.normalize()).dot(a.up),a.fwd.dot(ae));a.fwd.applyAxisAngle(a.up,Math.sign(c)*Math.min(Math.abs(c)*(1-Math.exp(-8*t)),8*t))}if(a.update(e,t,a.speed*this.speedMul*(this.st==="charge"?.65:1)),a.attached||this.faceLanding(t),this.apex=a.attached?a.pos.y:Math.max(this.apex,a.pos.y),a.attached){let c=this.legs,l=h=>c[h].ground;cn.addVectors(l(0),l(1)).sub(l(4)).sub(l(5)),Mi.addVectors(l(0),l(2)).add(l(4)).sub(l(1)).sub(l(3)).sub(l(5)),Si.crossVectors(Mi,cn).normalize(),Si.dot(a.up)<0&&Si.negate(),Si.add(a.up).normalize(),Xf.set(0,0,0);for(let h of c)Xf.add(h.ground);qf.copy(Xf).divideScalar(6).addScaledVector(Si,Hl).add(a.pos).multiplyScalar(.5)}else Si.copy(a.up),qf.copy(a.pos);this.vis.pos.lerp(qf,1-Math.exp(-18*t)),zs(this.vis.up,Si,1-Math.exp(-10*t)),cn.copy(a.vel).addScaledVector(a.up,-a.vel.dot(a.up)).multiplyScalar(.035).sub(this.lean),this.leanV.addScaledVector(cn,120*t).multiplyScalar(Math.exp(-10*t)),this.lean.addScaledVector(this.leanV,t),this.pose(),this.stepLegs(t),this.tail(t,n,i,s,o)}stepLegs(t){let e=this.c,n=this.vis.up,i=[!1,!1],s=e.attached?Jn(e.ground):0;wr.set(1,0,0).applyQuaternion(this.body.quaternion);let o=.13-.055*Math.min(1,e.vel.length()/6.5);Vf.copy(e.vel).multiplyScalar(o*.8);for(let a of this.legs)a.t<1&&(i[a.group]=!0);for(let a of this.legs){let c=this.body.localToWorld(Wf.copy(a.home));if(e.attached){de.copy(c).addScaledVector(n,Hl);let u=qt(de.x,de.y,de.z)<0?Je(de,Gf.copy(n).negate(),Hl+.6):-1;u>0?c.copy(de).addScaledVector(Gf,u):ze(de.copy(c))&&Gf.subVectors(de,e.pos).dot(n)<0&&c.copy(de)}if(!e.attached)a.foot.lerp(c,1-Math.exp(-12*t)),a.ground.copy(a.foot),a.t=1;else if(a.t<1){let u=a.t;a.t=Math.min(1,a.t+t/(o-.05*s)),s<.2&&ze(a.to.copy(c).add(Vf)),a.ground.lerpVectors(a.from,a.to,a.t),a.foot.copy(a.ground).addScaledVector(n,Math.sin(a.t*Math.PI)*.35*Bt).addScaledVector(wr,a.side*Math.sin(a.t*Math.PI)*.35*Bt),u<1&&a.t>=1&&this.onStep?.(a.ground,s)}else{s>.2&&(a.foot.lerp(c,1-Math.exp(-s*7*t)),Math.random()<s*3*t&&a.foot.addScaledVector(wr,(Math.random()-.5)*.5*Bt*s),ze(a.foot),a.ground.copy(a.foot));let u=a.foot.distanceTo(c),d=a.cxP.distanceTo(a.foot),f=d>.88*(Vs+Po)||d<Po-Vs+.1*Bt;(u>(.5-.3*s)*Bt&&!i[1-a.group]||u>1.4*Bt||f)&&(a.from.copy(a.foot),ze(a.to.copy(c).add(Vf).addScaledVector(wr,(Math.random()-.5)*.4*Bt*s)),a.t=0,i[a.group]=!0)}this.body.localToWorld(Gl.copy(a.hip)),ae.subVectors(a.foot,Gl).addScaledVector(n,-ae.dot(n)),Gs.copy(Gl).addScaledVector(ae.normalize(),cE).addScaledVector(n,-.18*Bt),ae.subVectors(a.foot,Gs).addScaledVector(n,lE);let l=Math.min(Math.max(ae.length(),Po-Vs+.05*Bt),Vs+Po-.001);ae.normalize(),ki.copy(n).addScaledVector(wr,a.side*.7),ki.addScaledVector(ae,-ki.dot(ae)).normalize();let h=(Vs*Vs-Po*Po+l*l)/(2*l);Na.copy(Gs).addScaledVector(ae,h).addScaledVector(ki,Math.sqrt(Math.max(0,Vs*Vs-h*h))),Wl.copy(Gs).addScaledVector(ae,l),Er(a.coxa,Gl,Gs),Er(a.femur,Gs,Na),Er(a.tibia,Na,Wl),a.knobs[0].position.copy(Gs),a.knobs[1].position.copy(Na),a.toe.position.copy(Wl),a.cxP.copy(Gs),a.kneeP.copy(Na),a.endP.copy(Wl)}}tail(t,e,n,i,s){let o=this.J;if(this.stT+=t,this.cool-=t,!this.c.attached&&n&&(this.st==="idle"||this.st==="retract")&&(this.st="plunge",this.isStab=!1,this.stT=0,this.hit.clear()),this.st==="plunge"&&(this.dmg=Math.round(3*Math.min(2,1+(this.apex-this.c.pos.y)/8)),this.ext=Math.min(1,this.ext+t/.1),this.yaw=0,this.pitch=hE,(this.c.attached||!n)&&(this.st=this.c.attached?"hold":"retract",this.stT=0)),this.st==="idle"&&(s||n&&this.cool<=0)&&(this.dmg=1,this.st=s?"charge":"extend",this.isStab=!s,this.readyFired=!1,this.stT=0,this.hit.clear(),s&&this.onCharge?.(),s||(this.cool=.55),this.swipeDir=Math.random()<.5?1:-1),(this.st==="extend"||this.st==="charge")&&(this.body.worldToLocal(de.copy(e)).sub(Tr),this.yaw=Ae.clamp(Math.atan2(de.x,de.z),-1.2,1.2),this.pitch=Ae.clamp(Math.atan2(de.y,Math.hypot(de.x,de.z)),-1.3,.9)),this.st==="charge"){let u=Math.min(1,this.stT/.65),d=u*u*(3-2*u);u===1&&!this.readyFired&&(this.readyFired=!0,this.onReady?.()),this.ext=.3*d,this.pitch=-.1,this.yaw=Ae.clamp(this.yaw-this.swipeDir*m0*d,-2.8,2.8)+(u===1?Math.sin(this.time*70)*.04:0),s||(this.st=u===1?"swipe":"retract",this.st==="swipe"&&(this.dmg=3,this.swipeAim=this.yaw,this.prevYaw=this.yaw,this.smearT=.13),this.stT=0)}else if(this.st==="swipe"){this.prevYaw=this.yaw;let u=Math.min(1,this.stT/.09),d=1-Math.pow(1-u,3);this.yaw=Ae.clamp(this.swipeAim+this.swipeDir*(m0+1.1)*d,-2.8,2.8),this.pitch=Math.min(this.pitch,-.25),this.ext=1,u===1&&(this.st="retract",this.stT=0)}else if(this.st==="extend"){let u=Math.min(1,this.stT/.07);this.ext=1-(1-u)*(1-u),u===1&&(this.st="hold",this.stT=0)}else if(this.st==="hold")this.stT>.06&&(this.st="retract",this.stT=0);else if(this.st==="retract"){let u=Math.min(1,this.stT/.22);this.ext=Math.min(this.ext,1-u*u*(3-2*u)),u===1&&(this.st="idle",this.ext=0)}let a=this.ext,c=this.yaw*Math.min(1,a*3),l=Math.sin(c),h=Math.cos(c);o[0].copy(Tr);for(let u=0;u<4;u++){let d=g0[u]+(this.pitch+x0[u]-g0[u])*a+(a===0?Math.sin(this.time*2+u)*.03:0);o[u+1].set(l*Math.cos(d),Math.sin(d),h*Math.cos(d)).multiplyScalar(Hf[u]).add(o[u])}for(let u of o)this.body.localToWorld(u);if(this.drawTail(),this.smearT>0){this.smearT=Math.max(0,this.smearT-t);let u=this.smearT/.13;this.smear.visible=!0,this.smear.scale.set(this.swipeDir*Vl,1,(.92+.18*u)*Vl),this.smear.rotation.set(-.18,c-this.swipeDir*.35,0),this.smearMat.opacity=Math.min(1,u*1.45),this.smearMat.color.setHex(this.poisoned?12123976:16773824)}else this.smear.visible=!1;if(a>.7&&this.st!=="retract")if(this.isStab){if(!this.hit.size){for(let u of[.45,.75,1])if(i(de.lerpVectors(o[3],o[4],u),this.hit,this.dmg,!0),this.hit.size)break}!this.hit.size&&this.st==="hold"&&e.distanceTo(this.c.pos)<3&&i(e,this.hit,this.dmg,!0)}else if(this.st==="swipe"){let u=this.prevYaw??this.yaw;for(let d of[.25,.65,1]){let f=u+(this.yaw-u)*d,m=Math.sin(f),x=Math.cos(f);cn.copy(Tr);for(let g=0;g<4;g++){let p=this.pitch+x0[g];Mi.set(m*Math.cos(p),Math.sin(p),x*Math.cos(p)).multiplyScalar(Hf[g]).add(cn),g<3&&cn.copy(Mi)}cn.sub(Tr).multiplyScalar(Vl).add(Tr),Mi.sub(Tr).multiplyScalar(Vl).add(Tr),this.body.localToWorld(cn),this.body.localToWorld(Mi);for(let g of[.35,.7,1])i(de.lerpVectors(cn,Mi,g),this.hit,this.dmg,!1)}for(let d of[.7,1.4])i(de.copy(this.c.pos).addScaledVector(this.c.fwd,d),this.hit,this.dmg,!1)}else{for(let u of[.45,.75,1])i(de.lerpVectors(o[3],o[4],u),this.hit,this.dmg,!1);if(this.st==="plunge"||this.st==="hold"&&this.dmg>1)for(let u of[.3,.7])i(de.lerpVectors(o[2],o[3],u),this.hit,this.dmg,!1)}}drawTail(){let t=this.J;for(let e=0;e<3;e++)Er(this.segs[e],t[e],t[e+1]),this.knobs[e].position.copy(t[e+1]);ae.subVectors(t[4],t[3]).normalize(),ki.set(0,-1,0).applyQuaternion(this.body.quaternion),ki.addScaledVector(ae,-ki.dot(ae)).normalize(),wr.crossVectors(ae,ki),this.spike.quaternion.setFromRotationMatrix(fE.makeBasis(wr,ae,ki)),this.spike.position.copy(t[3]),t[4].addScaledVector(ki,p0*Bt),this.syncModel()}die(){if(this.dead)return;this.dead=!0,this.flash=0;for(let p of this.flashMats)p.emissive.setRGB(0,0,0);let t=[],e=[],n=this.body,i=this.c,s=(p,y)=>(t.push({p:p.clone(),q:ee(),r:y}),t.length-1),o=(p,y)=>e.push([p,y,t[p].p.distanceTo(t[y].p)]),a=(p,y,v,_)=>s(n.localToWorld(ee(p,y,v)),_*Bt),c=a(0,0,0,.3),l=a(0,.12,.9,.4),h=a(0,.02,-.58,.22),u=a(0,.4,0,.1),d=[c,l,h,u],f=this.legs.map(p=>{let y=s(n.localToWorld(Wf.copy(p.hip)),.08*Bt);return d.push(y),[y,s(p.cxP,.08*Bt),s(p.kneeP,.08*Bt),s(p.endP,.06*Bt)]}),m=this.J.map((p,y)=>s(p,.1*Bt));d.push(m[0]);for(let p=0;p<d.length;p++)for(let y=p+1;y<d.length;y++)o(d[p],d[y]);for(let p of f)for(let y=0;y<3;y++)o(p[y],p[y+1]);for(let p=0;p<4;p++)o(m[p],m[p+1]);let x=i.vel.clone().addScaledVector(this.vis.up,5),g=ee().randomDirection().multiplyScalar(3);for(let p of t){let y=ae.copy(x).add(Wf.crossVectors(g,de.subVectors(p.p,t[c].p)));p.q.copy(p.p).addScaledVector(y,-1/60)}this.rag={pts:t,cons:e,thorax:c,abdomen:l,head:h,top:u,legs:f,tail:m,still:0}}ragdoll(t){let e=this.rag,n=e.pts,i=_0*t*t;if(e.still>180){this.drawRagdoll();return}let s=0;for(let o of n)ae.subVectors(o.p,o.q).multiplyScalar(.985),ae.lengthSq()>.16&&ae.setLength(.4),s+=ae.length(),o.q.copy(o.p),o.p.add(ae),o.p.y-=i,o.hit=!1;e.still=s<.007*n.length?e.still+1:0;for(let o=0;o<8;o++){for(let[a,c,l]of e.cons){ae.subVectors(n[c].p,n[a].p);let h=ae.length()||1e-6,u=(h-l)/h*.5;n[a].p.addScaledVector(ae,u),n[c].p.addScaledVector(ae,-u)}for(let a of n){let c=Fg(a.p);c>=a.r||Ge(a.p,Si,.3).lengthSq()<.5||(a.p.addScaledVector(Si,a.r-c),a.hit=!0)}}for(let o of n)o.hit&&o.q.lerp(o.p,.22);this.drawRagdoll(),zs(this.vis.up,v0,1-Math.exp(-2*t))}drawRagdoll(){let t=this.rag,e=t.pts,n=this.body,i=s=>e[s].p;cn.subVectors(i(t.top),i(t.thorax)).normalize(),Mi.subVectors(i(t.abdomen),i(t.head)),Mi.addScaledVector(cn,-Mi.dot(cn)).normalize(),n.position.copy(i(t.thorax)),ks(n,cn,Mi),n.updateMatrixWorld();for(let s=0;s<6;s++){let o=this.legs[s],a=t.legs[s];Er(o.coxa,i(a[0]),i(a[1])),Er(o.femur,i(a[1]),i(a[2])),Er(o.tibia,i(a[2]),i(a[3])),o.knobs[0].position.copy(i(a[1])),o.knobs[1].position.copy(i(a[2])),o.toe.position.copy(i(a[3]))}t.tail.forEach((s,o)=>this.J[o].copy(i(s))),this.drawTail(),this.vis.pos.copy(i(t.thorax))}};var Zt=(r=0,t=0,e=0)=>new T(r,t,e),ei=new As(1,12,8),$l=new gi(1,1,1,6),pE=new vr(1,1,6),M0=14,S0=55,$f=11,b0=new ol(1,.07,6,20),Kl=new ke({color:16728096}),E0=new ke({color:10288954}),ql=new il(1,0),T0=[789e3,2300432,3811864].map(r=>new Be({color:r,roughness:.35,metalness:.3})),mE=90,w0=1.4,Kf=new Be({color:3024153,roughness:.9}),A0=.6,R0=1,qs=(r,t)=>new Be({color:r,roughness:.5,metalness:.25,...t});function ln(r,t,e,n,i,s,o,a,c,l=0,h=0){let u=new Ut(e,t);return u.position.set(n,i,s),u.scale.set(o,a,c),u.rotation.set(l,0,h),r.add(u),u}function Zf(r,t,e,n,i,s){for(let o=0;o<e*2;o++){let a=o<e?-1:1,c=(o%e/(e-1)-.5)*n;ln(r,t,$l,a*i*.45,s,c,.025,i,.025,0,a*1.1)}}function Jf(r,t,e,n,i){ln(r,Kl,ei,t,e,n,i,i,i),ln(r,Kl,ei,-t,e,n,i,i,i)}var Yl=.62,ni={mite:{hp:1,hover:.22*Yl,speed:4.8,radius:.35*Yl,bite:4,goo:2907148,stride:.161*Yl,scale:Yl,build(){let r=new pe,t=qs(3806737);return ln(r,t,ei,0,0,0,.24,.16,.32),Jf(r,.08,.07,.27,.04),Zf(r,t,3,.35,.55,-.05),r}},ram:{hp:3,hover:.408,speed:2.6,radius:.54,bite:5,goo:4675850,stride:.169,turnMax:.55,build(){let r=new pe,t=qs(4605754,{roughness:.35}),e=new pe,n=new pe;for(let i=0;i<6;i++)ln(e,t,ei,0,-.15,.55-i*.22,.62-Math.abs(i-2)*.05,.36,.16);return ln(e,qs(12563338),pE,0,.15,.85,.08,.55,.08,1),Jf(e,.15,-.05,.7,.05),Zf(e,t,5,1,.8,-.4),ln(n,t,ei,0,0,0,.68,.68,.68),ln(n,qs(1907990),b0,0,0,0,.69,.69,.69),ln(n,qs(1907990),b0,0,0,0,.69,.69,.69,Math.PI/2),n.visible=!1,r.add(e,n),r.userData={walk:e,ball:n},r}},brine:{hp:5,hover:.45,speed:2.4,radius:.65,bite:6,goo:1729560,stride:.46,build(){let r=new pe,t=qs(1906726,{roughness:.3,metalness:.4});return ln(r,t,ei,0,0,0,.34,.2,.62),ln(r,t,ei,0,.03,.6,.26,.17,.24),ln(r,t,$l,.2,0,.95,.07,.5,.07,Math.PI/2),ln(r,t,$l,-.2,0,.95,.07,.5,.07,Math.PI/2),ln(r,t,$l,0,.45,-1.05,.025,1.1,.025,-.7),r.userData.sac=ln(r,qs(7003946,{emissive:3111424}),ei,0,.12,-.55,.24,.22,.3),Jf(r,.1,.14,.78,.04),Zf(r,t,4,.9,1,-.1),r}},planarian:{hp:4,hover:.18,speed:2.7,radius:.55,bite:7,goo:5659682,build(){let r=new pe,t=new Ut(_E(),gE);return t.frustumCulled=!1,r.add(t),r.userData={sheet:t,eyes:[ln(r,Kl,ei,0,0,0,.05,.05,.05),ln(r,Kl,ei,0,0,0,.05,.05,.05)]},r}}};function C0(r,t){let e=new pe,n=La(r),i=new Aa(n);n.position.y=-t,e.add(n);let[s,o,a]=["Walk","TurnLeft","TurnRight"].map(c=>i.clipAction(t0(r,c)).play());return o.setEffectiveWeight(0),a.setEffectiveWeight(0),e.userData.anim={mixer:i,walk:s,left:o,right:a},e.userData.model=n,{g:e,m:n}}function O0(){if(xn.beetle&&(ni.mite.build=()=>C0(xn.beetle,.22).g),xn.pillram)for(let r of xn.pillram.animations)for(let t of r.tracks){if(!/^plate_\d\.quaternion$/.test(t.name))continue;let e=t.values,n=[0,1,2,3].map(s=>{let o=0;for(let a=s;a<e.length;a+=4)o+=e[a];return o}),i=Math.hypot(...n);for(let s=0;s<e.length;s++)e[s]=n[s%4]/i}xn.pillram&&(ni.ram.build=()=>{let{g:r,m:t}=C0(xn.pillram,ni.ram.hover),e=new pe,n=new pe,i=Da(t,"PillRam_ball");return i.position.set(0,-ni.ram.hover,0),n.add(i),e.add(t),n.visible=!1,r.add(e,n),Object.assign(r.userData,{walk:e,ball:n}),r}),xn.brinegaroon&&(ni.brine.build=()=>{let r=La(xn.brinegaroon),t=new pe;r.position.y=-ni.brine.hover,t.add(r),t.updateMatrixWorld(!0);let e=r.getWorldQuaternion(new re).invert(),n=new Map;r.traverse(u=>{u.isBone&&n.set(u,u.getWorldQuaternion(new re).premultiply(e))});let i=u=>Da(r,u),s=i("body"),o=i("abdomen"),a=i("tail"),c=[1,-1].map(u=>{let d=u>0?"L":"R";return{side:u,pincer:i("pincer."+d),claw:i("claw."+d)}}),l=[];for(let u=1;u<=3;u++)for(let d of[1,-1]){let f=d>0?"L":"R",m=i(`femur_${u}.${f}`),x=i(`tibia_${u}.${f}`),g=i(`tip_${u}.${f}`),p=r.worldToLocal(m.getWorldPosition(Zt())),y=r.worldToLocal(x.getWorldPosition(Zt())),v=r.worldToLocal(g.getWorldPosition(Zt())),_=v.clone().sub(p).normalize(),R=y.clone().sub(p);l.push({side:d,group:(u-1+(d>0?1:0))%2,femur:m,tibia:x,L1:p.distanceTo(y),L2:y.distanceTo(v),hipInBody:s.worldToLocal(m.getWorldPosition(Zt())),homeG:t.worldToLocal(g.getWorldPosition(Zt())),bendM:R.addScaledVector(_,-R.dot(_)).normalize().addScaledVector(SE,.35).normalize(),axisFem:Zt(0,1,0).applyQuaternion(n.get(m)),axisTib:Zt(0,1,0).applyQuaternion(n.get(x)),foot:Zt(),ground:Zt(),from:Zt(),to:Zt(),t:1})}let h=new De;return t.traverse(u=>{u.isMesh&&u.material.name==="Acid sac"&&(h.material=u.material=u.material.clone())}),h.material??=new Be,h.position.copy(o.worldToLocal(Zt(0,.12,-.55))),o.add(h),Object.assign(t.userData,{sac:h,brine:{m:r,restQ:n,body:s,abdomen:o,tail:a,pincers:c,legs:l,cur:new Map}}),t})}var np=26,Ir=9,gE=qs(5917244,{roughness:.15,metalness:.1,side:$e}),xE=r=>.42*Math.sqrt(Math.max(0,1-r*r))*(r<0?1+r*.45:1)+.16*Math.exp(-(((r-.66)/.09)**2));function _E(){let r=new Xt,t=[];r.setAttribute("position",new Ft(new Float32Array(np*Ir*3),3));for(let e=0;e<np-1;e++)for(let n=0;n<Ir-1;n++){let i=e*Ir+n,s=i+1,o=i+Ir,a=o+1;t.push(i,o,s,s,o,a)}return r.setIndex(t),r}var bi=Zt(),P0=Zt(),Ar=Zt(),Ws=Zt(),ip=[1,.62,.38],yE=ip.map((r,t)=>({...ni.planarian,hp:[4,2,1][t],hover:.18*r,radius:.55*r,bite:Math.round(7*r),speed:2.7+(1-r)*1.3})),jf=new re,I0=new re,L0=new re,Qf=new re,vE=new $n,ME=new T(1,0,0),SE=new T(0,1,0),XT=new T(0,0,1),Io=Zt(),tp=Zt(),D0=Zt(),Ei=Zt(),_n=Zt(),Rr=Zt(),ep=Zt(),N0=Zt(),Cr=Zt(),cs=Zt(),U0=new De,Ye=Zt(),Re=Zt(),we=Zt(),ye=Zt(),ti=Zt(),bE=new bn,EE=0,TE=Zt(),Pr=(r,t)=>Je(r,TE.subVectors(t,r).normalize(),r.distanceTo(t))<0,Xs=1.1,Zl=class{constructor(t){this.healOwed=0,this.scene=t,this.list=[],this.globs=[],this.puddles=[],this.chunks=[],this.debris=[],this.time=0}findSpot(t,e,n,i,s=14,o=32){let a=t.c.pos,c=t.c.vel,l=c.lengthSq()>4;for(let h=0;h<120;h++){if(Re.randomDirection(),l&&h<80&&Re.multiplyScalar(.6).add(ye.copy(c).normalize()).normalize(),n.copy(a).addScaledVector(Re,s+Math.random()*(o-s)),qt(n.x,n.y,n.z)>-.15)continue;Re.randomDirection();let u=Je(n,Re,12);if(!(u<0))return n.addScaledVector(Re,u),Ge(n,i,.6),n.addScaledVector(i,e),!0}return!1}nearSpot(t,e,n,i,s){let o=t.c;we.crossVectors(o.up,o.fwd);for(let a=0;a<40;a++){let c=Math.random()*Math.PI*2,l=s*Math.sqrt(.15+.85*Math.random());if(n.copy(o.ground).addScaledVector(o.fwd,Math.cos(c)*l).addScaledVector(we,Math.sin(c)*l).addScaledVector(o.up,.5),!(!ze(n)||n.distanceTo(o.ground)>s+.5))return Ge(n,i,.6),n.addScaledVector(i,e),!0}return!1}spawn(t,e,n=0){let i=ni[t],s=new zi(i.hover,i.speed);return(n?this.nearSpot(e,i.hover,s.pos,s.up,n):this.findSpot(e,i.hover,s.pos,s.up))?(s.land(),s.fwd.set(1,0,0).cross(s.up),s.fwd.lengthSq()<1e-4&&s.fwd.set(0,0,1).cross(s.up),s.fwd.normalize(),this.burrowOut(this.add(t,i,s)),!0):!1}spawnAt(t,e,n,i){let s=ni[t],o=new zi(s.hover,s.speed);if(we.randomDirection().addScaledVector(n,-we.dot(n)).normalize(),o.pos.copy(e).addScaledVector(we,2.4+Math.random()).addScaledVector(n,.4),!ze(o.pos))return!1;Ge(o.pos,o.up,.6),o.pos.addScaledVector(o.up,s.hover),o.land(),o.fwd.copy(we);let a=this.add(t,s,o);return a.nest=i,this.burrowOut(a),!0}spawnNear(t,e,n=8){let i=ni[t],s=new zi(i.hover,i.speed);for(let o=0;o<40;o++){if(s.pos.copy(e).add(ye.randomDirection().multiplyScalar(2+Math.random()*n)),qt(s.pos.x,s.pos.y,s.pos.z)>-.1)continue;Re.randomDirection();let a=Je(s.pos,Re,10);if(a<0)continue;s.pos.addScaledVector(Re,a),Ge(s.pos,s.up,.6),s.pos.addScaledVector(s.up,i.hover),s.land(),we.randomDirection().addScaledVector(s.up,-we.dot(s.up)),we.lengthSq()<1e-4&&we.set(1,0,0).cross(s.up),s.fwd.copy(we.normalize());let c=this.add(t,i,s);return c.ambient=!0,c.wanderT=Math.random()*2,c.wanderSteer=(Math.random()-.5)*.9,c}return null}spawnScattered(t,e,n=null,i=0){let s=0;for(let o=0;o<t*40&&s<t;o++){let a=e[Math.random()*e.length|0],c=ni[a],l=new zi(c.hover,c.speed);if(l.pos.set((Math.random()-.5)*44,(Math.random()-.5)*44,(Math.random()-.5)*44),qt(l.pos.x,l.pos.y,l.pos.z)>-.15)continue;Re.randomDirection();let h=Je(l.pos,Re,12);if(h<0||(l.pos.addScaledVector(Re,h),Ge(l.pos,l.up,.6),l.pos.addScaledVector(l.up,c.hover),n&&l.pos.distanceTo(n)<i))continue;l.land(),we.randomDirection().addScaledVector(l.up,-we.dot(l.up)),we.lengthSq()<1e-4&&we.set(1,0,0).cross(l.up),l.fwd.copy(we.normalize());let u=this.add(a,c,l);u.ambient=!0,u.wanderT=Math.random()*2,u.wanderSteer=(Math.random()-.5)*.9,s++}return s}add(t,e,n,i=0){let s={type:t,def:e,c:n,level:i,emerge:0,size:t==="planarian"?ip[i]:e.scale??1,hp:e.hp,id:EE++,mesh:e.build(),state:"walk",t:1+Math.random()*2,cool:0,far:0,hitT:0,strafe:1};return s.lastFwd=n.fwd.clone(),s.turn=0,s.mesh.position.copy(n.pos),s.mesh.scale.setScalar(s.size),ks(s.mesh,n.up,n.fwd),s.casters=[],s.mesh.traverse(o=>{o.isMesh&&s.casters.push(o)}),s.shadow=null,this.list.push(s),this.scene.add(s.mesh),s}split(t,e){let n=yE[t.level+1],i=new zi(n.hover,n.speed);we.crossVectors(t.c.up,t.c.fwd),i.up.copy(t.c.up),i.fwd.copy(t.c.fwd).addScaledVector(we,e).normalize(),i.pos.copy(t.c.ground).addScaledVector(we,e*t.def.radius*.5).addScaledVector(i.up,n.hover),i.land(),i.knock(ye.copy(we).multiplyScalar(e*3).addScaledVector(i.up,4));let s=this.add("planarian",n,i,t.level+1);return s.nest=t.nest,s.hitT=.12,s}rubble(t,e,n,i=1.6){for(let s=0;s<n;s++){let o=new Ut(ql,Kf),a=.08+Math.random()*.25;o.scale.setScalar(a),o.position.copy(t).add(Zt().randomDirection().multiplyScalar(1.2)),this.scene.add(o),this.debris.push({m:o,v:Zt().randomDirection().multiplyScalar(3).addScaledVector(e,2+Math.random()*6),life:i*(.6+.4*Math.random())})}}burrowOut(t){t.emerge=A0,t.spineInit=!1,t.legsInit=!1;for(let e=0;e<9;e++){let n=new Ut(ql,Kf),i=.06+Math.random()*.12;n.scale.setScalar(i),n.position.copy(t.c.ground).addScaledVector(t.c.up,.1);let s=Zt().randomDirection().multiplyScalar(2.5).addScaledVector(t.c.up,4+Math.random()*3);this.scene.add(n),this.debris.push({m:n,v:s,life:.8+Math.random()*.5})}}update(t,e,n=!1){this.time+=t;let i=e.c.pos;for(let s of this.list){let o=s.c,a=s.mesh.userData,c=o.pos.distanceToSquared(i),l=c<M0*M0;if(s.mesh.visible=l||c<S0*S0&&(!this.frustum||this.frustum.intersectsSphere(bE.set(o.pos,2.5*s.size))),l!==s.shadow){s.shadow=l;for(let m of s.casters)m.castShadow=l}if(s.seize!==void 0){this.seizeUp(s,t);continue}if(s.emerge>0){s.emerge-=t,s.mesh.position.copy(o.pos),ks(s.mesh,o.up,o.fwd),s.type==="planarian"&&this.drape(s),s.mesh.position.addScaledVector(o.up,-Math.max(0,s.emerge/A0)*(s.def.radius*2.5+o.hover)),s.legsInit=!1,a.brine&&this.updateBrine(s,t);continue}Ye.subVectors(i,o.pos);let h=Ye.length();Ye.divideScalar(h||1),we.crossVectors(o.up,Ye),Re.set(0,0,0);let u=s.def.speed;s.t-=t,s.cool-=t,!n&&s.ambient&&(h<9||s.hitT>0)&&(s.ambient=!1);let d=n||s.ambient;if(d)(s.wanderT=(s.wanderT??0)-t)<=0&&(s.wanderT=1.5+Math.random()*2.5,s.wanderSteer=(Math.random()-.5)*.9),we.crossVectors(o.up,o.fwd).normalize(),Re.copy(o.fwd).addScaledVector(we,s.wanderSteer).normalize(),u=s.def.speed*(s.type==="brine"?.85:.55);else if(s.type==="planarian"){let m=s.def.radius+Xs+1.1;if(s.state==="walk")Re.copy(Ye),s.lift=Math.max(0,(s.lift??0)-t*6),s.cool<=0&&o.attached&&h<m&&Pr(o.pos,i)&&(s.state="rear",s.t=.42,s.bit=!1,s.detour=0);else if(s.state==="rear"){o.fwd.lerp(Ye,1-Math.exp(-12*t));let x=Math.min(1,1-s.t/.42);s.lift=1-(1-x)*(1-x),s.t<=0&&(s.state="strike",s.t=.24)}else s.state==="strike"&&(Re.copy(o.fwd),u=s.def.speed*2.3,s.lift=Math.max(0,s.t/.24),!s.bit&&h<s.def.radius+Xs+.9&&Pr(o.pos,i)&&(e.damage(s.def.bite),s.bit=!0),s.t<=0&&(s.state="walk",s.cool=.75,s.lift=0))}else if(s.type==="mite")if(s.state==="wag"){if(o.fwd.lerp(Ye,1-Math.exp(-10*t)),s.t<=0&&(s.state="walk",h<9&&Je(o.pos,Ye,h)<0)){let m=.15+h*.05;o.knock(ye.subVectors(i,o.pos).divideScalar(m).add(ti.set(0,11*m,0)))}}else s.cool>.25?Re.copy(we).multiplyScalar(s.id%2?1:-1).addScaledVector(Ye,-.6):Re.copy(Ye).addScaledVector(we,h>3?Math.sin(this.time*6+s.id)*.6:0);else if(s.type==="ram")s.state==="walk"?(Re.copy(Ye),h<10&&s.t<=0&&(s.state="curl",s.t=.8)):s.state==="curl"?(o.fwd.lerp(Ye,1-Math.exp(-8*t)),a.ball.rotation.set(0,0,Math.sin(this.time*25)*.25),s.t<=0&&(s.state="roll",s.t=1.4,s.rolled=!1,vt.roll(o.pos))):s.state==="roll"?(Re.copy(o.fwd),u=13,a.ball.rotation.x+=t*13/.4,!s.rolled&&h<s.def.radius+Xs+.2&&Pr(o.pos,i)&&(e.damage(9),e.c.knock(ye.copy(o.fwd).multiplyScalar(7).addScaledVector(o.up,5)),s.rolled=!0),s.t<=0&&(s.state="dizzy",s.t=2.6)):s.state==="dizzy"&&(a.ball.rotation.set(0,0,Math.sin(this.time*6)*.4),s.t<=0&&(s.state="walk",s.t=2.5)),a.walk.visible=s.state==="walk",a.ball.visible=!a.walk.visible;else if(s.type==="brine"){let m=s.def.radius+Xs+1.15;if(s.state==="walk"){h>11?Re.copy(Ye):h<6.5?Re.copy(Ye).negate():Re.copy(we).multiplyScalar(s.strafe);let x=Math.exp(-10*t);s.abdPitch=(s.abdPitch??0)*x,s.tailPitch=(s.tailPitch??0)*x,s.bodyPitch=(s.bodyPitch??0)*x,s.bodyBob=(s.bodyBob??0)*x,s.pinYaw=s.clawYaw=s.pinPitch=0,s.cool<=0&&o.attached&&h<m&&Pr(o.pos,i)?(s.state="claw",s.t=.65,s.clawed=!1):s.t<=0&&h<17&&h>=m&&(s.state="aim",s.t=.8)}else if(s.state==="claw"){let x=Math.min(1,1-s.t/.65);if(x<.45){o.fwd.lerp(Ye,1-Math.exp(-12*t));let g=Math.sin(x/.45*Math.PI*.5);s.pinYaw=.55*g,s.clawYaw=.38*g,s.pinPitch=-.22*g,s.bodyPitch=-.12*g,s.bodyBob=-.04*g}else if(x<.72){Re.copy(o.fwd),u=4.5;let g=Math.sin(Math.min(1,(x-.45)/.27*1.4)*Math.PI*.5);s.pinYaw=.55-.92*g,s.clawYaw=.38-.8*g,s.pinPitch=-.22+.34*g,s.bodyPitch=-.12+.24*g,s.bodyBob=-.04+.02*g,x>=.5&&!s.clawed&&(s.clawed=!0,vt.claw(o.pos),h<m+.35&&Pr(o.pos,i)&&(e.damage(s.def.bite),e.c.knock(ye.copy(Ye).multiplyScalar(4.5).addScaledVector(o.up,3))))}else{let g=1-(x-.72)/.28;s.pinYaw=-.37*g,s.clawYaw=-.42*g,s.pinPitch=.12*g,s.bodyPitch=.12*g,s.bodyBob=-.02*g}s.t<=0&&(s.state="walk",s.cool=1.1,s.pinYaw=s.clawYaw=s.pinPitch=s.bodyPitch=s.bodyBob=0)}else{o.fwd.lerp(Ye,1-Math.exp(-8*t)),a.sac.scale.set(.24,.22,.3).multiplyScalar(1+.35*Math.abs(Math.sin((.8-s.t)*18))),a.sac.material.emissiveIntensity=1+(.8-s.t)*4;let x=Math.min(1,1-s.t/.8);if(x<.75){let g=Math.sin(x/.75*Math.PI*.5);s.abdPitch=-.46*g,s.tailPitch=-.35*g,s.bodyPitch=-.08*g,s.bodyBob=-.08*g}else{let g=(x-.75)/.25,p=g*g;s.abdPitch=-.46+.94*p,s.tailPitch=-.35+.77*p,s.bodyPitch=-.08+.2*p,s.bodyBob=-.08+.12*p}s.t<=0&&(this.spray(a.sac.getWorldPosition(ye),i),a.sac.scale.set(.24,.22,.3),a.sac.material.emissiveIntensity=1,s.state="walk",s.t=3.2+Math.random()*1.5,s.strafe=-s.strafe)}}if(!d&&s.type!=="brine"&&s.state==="walk"&&o.attached&&(s.chk=(s.chk??1)-t)<=0&&(s.cool<=0&&h>s.def.radius+Xs+.4&&h>(s.lastD??1e9)-.4&&(s.type==="mite"&&h<9&&Je(o.pos,Ye,h)<0?(s.state="wag",s.t=.45):(s.detour=1.2+Math.random(),s.detourS=Math.random()<.5?1:-1)),s.lastD=h,s.chk=1),!d&&s.state==="walk"&&s.detour>0&&(s.detour-=t,Re.copy(we).multiplyScalar(s.detourS).addScaledVector(Ye,.3)),!d&&s.type!=="planarian"&&s.type!=="brine"&&s.state==="walk"&&s.cool<=0&&h<s.def.radius+Xs+.3&&Pr(o.pos,i)&&(e.damage(s.def.bite),s.cool=1.2),s.state==="walk"&&Re.lengthSq()>.01&&o.fwd.lerp(ye.copy(Re).normalize(),1-Math.exp(-8*t)),o.update(Re,t,u),s.kb&&(o.push(ye.copy(s.kb).multiplyScalar(t)),s.kb.multiplyScalar(Math.exp(-8*t)).lengthSq()<.01&&(s.kb=null)),s.poison>0&&(s.poison-=t,(s.poisonT=(s.poisonT??1)-t)<=0&&(s.poisonT=1,this.healOwed+=this.hurt(s,1),s.hp<=0)))continue;!n&&h<s.def.radius+Xs&&h>.001&&o.push(ye.copy(Ye).multiplyScalar(h-s.def.radius-Xs)),s.far=!d&&h>20?s.far+t:0,s.far>4&&this.findSpot(e,s.def.hover,o.pos,o.up,7,13)&&(s.far=0,o.land(),s.mesh.position.copy(o.pos),s.spineInit=!1,s.legsInit=!1,this.burrowOut(s)),s.hitT=Math.max(0,s.hitT-t),s.mesh.scale.setScalar(s.size*(1+s.hitT*2));let f=1-Math.exp(-18*t);if(s.mesh.position.lerp(o.pos,f),ks(U0,o.up,o.fwd),s.mesh.quaternion.slerp(U0.quaternion,f),s.type==="planarian"&&this.drape(s),a.anim&&this.animate(s,t),a.brine&&this.updateBrine(s,t),s.type==="mite"&&a.model){let m=s.state==="wag"?Math.sin(s.t*45)*.45:0,x=.25;a.model.rotation.y=m,a.model.position.x=-x*Math.sin(m),a.model.position.z=x*(1-Math.cos(m))}}this.list=this.list.filter(s=>s.hp>0);for(let s=0;s<this.list.length;s++)for(let o=s+1;o<this.list.length;o++){let a=this.list[s].c.pos,c=this.list[o].c.pos,l=this.list[s].def.radius+this.list[o].def.radius,h=a.distanceTo(c);h<l&&h>1e-4&&(ye.subVectors(a,c).multiplyScalar((l-h)/h/2),this.list[s].c.push(ye),this.list[o].c.push(ye.negate()))}this.updateAcid(t,e);for(let s of this.chunks){ye.subVectors(s.position,i);let o=ye.length();o>w0||o<1e-4||(s.position.addScaledVector(ye,Math.min(w0-o,8*t)/o),ze(s.position)&&s.position.addScaledVector(Ge(s.position,ti,.5),s.userData.lift),s.rotation.y+=t*6)}this.debris=this.debris.filter(s=>(s.life-=t,s.v.y-=22*t,s.m.position.addScaledVector(s.v,t),s.m.rotation.x+=t*8,s.life<.3&&s.m.scale.multiplyScalar(.9),s.life>0?!0:(this.scene.remove(s.m),!1)))}drape(t){let e=t.c,n=t.mesh,{sheet:i,eyes:s}=n.userData,o=i.geometry.attributes.position,a=np,c=1.6*t.size,l=2*c/(a-1),h=t.size*(1+t.hitT*2),u=this.time*5+t.id;n.updateMatrixWorld(),P0.copy(e.pos).addScaledVector(e.up,-e.hover);let d=t.baseSpine??=Array.from({length:a},()=>Zt()),f=t.spine??=Array.from({length:a},()=>Zt());d[0].copy(P0);let m=!t.spineInit||!e.attached||d[1].distanceTo(d[0])>l*4;for(let A=1;A<a;A++){if(m){d[A].copy(d[A-1]).addScaledVector(e.fwd,-l),e.attached&&ze(d[A]),bi.subVectors(d[A],d[A-1]),bi.lengthSq()>1e-8&&d[A].copy(d[A-1]).addScaledVector(bi.normalize(),l);continue}bi.subVectors(d[A],d[A-1]),bi.lengthSq()<1e-8&&bi.copy(e.fwd).negate(),d[A].copy(d[A-1]).addScaledVector(bi.normalize(),l),ze(d[A])}t.spineInit=!0;let x=12,g=e.attached?t.lift??0:0,p=g>.001,y=t.state==="rear"?Math.sin(this.time*32+t.id)*.06*t.size*g:0,v=()=>{Ws.crossVectors(e.up,Ar),Ws.lengthSq()<1e-6&&Ws.crossVectors(e.up,e.fwd),Ws.normalize()};for(let A=a-1;A>=0;A--){if(!p||A>=x){f[A].copy(d[A]);continue}let S=(x-A)/x,M=g*1.3*Math.sin(S*Math.PI*.75);Ar.subVectors(d[A],d[A+1]).normalize(),Ar.multiplyScalar(Math.cos(M)).addScaledVector(e.up,Math.sin(M)).normalize(),v(),f[A].copy(f[A+1]).addScaledVector(Ar,l).addScaledVector(Ws,y/x)}let _=!1,R=A=>{_=p&&A<x,Ar.subVectors(f[Math.max(0,A-1)],f[Math.min(a-1,A+1)]).normalize(),_?(v(),ti.crossVectors(Ar,Ws).normalize()):(e.attached?Ge(f[A],ti,.4):ti.copy(e.up),Ws.crossVectors(ti,Ar).normalize())},w=(A,S,M,I)=>(I.copy(A).addScaledVector(Ws,S),_||(e.attached?(ze(I),Ge(I,ti,.4)):ti.copy(e.up)),n.worldToLocal(I.addScaledVector(ti,M)));for(let A=0;A<a;A++){let S=a-1-A,M=-1+2*A/(a-1),I=xE(M)*(1+.12*Math.sin(u-M*6)),O=Math.sqrt(Math.max(0,1-M*M));R(S);for(let F=0;F<Ir;F++){let V=-1+2*F/(Ir-1);w(f[S],V*I*h,.02+.1*t.size*(1-V*V)*O,bi),o.setXYZ(A*Ir+F,bi.x,bi.y,bi.z)}}o.needsUpdate=!0,i.geometry.computeVertexNormals();let C=Math.round(.125*(a-1));R(C),s.forEach((A,S)=>{w(f[C],(S?.1:-.1)*h,.09*t.size,A.position),A.scale.setScalar(.05/n.scale.x*t.size)})}updateTurn(t,e){let n=t.c,i=e>1e-5?Math.atan2(ye.crossVectors(t.lastFwd,n.fwd).dot(n.up),t.lastFwd.dot(n.fwd))/e:0;t.lastFwd.copy(n.fwd);let s=t.def.turnMax??1;t.turn+=(Math.max(-s,Math.min(s,i/3*s))-t.turn)*(1-Math.exp(-4*e))}animate(t,e){let n=t.c,i=t.mesh.userData.anim;this.updateTurn(t,e),i.left.setEffectiveWeight(Math.max(0,t.turn)),i.right.setEffectiveWeight(Math.max(0,-t.turn)),i.walk.setEffectiveWeight(1-Math.abs(t.turn));let s=i.walk.getClip().duration,o=n.vel.length()*s/(2*t.def.stride);i.mixer.timeScale=Math.min(s/.13,Math.max(.3,o)+Math.abs(t.turn)*1.5),i.mixer.update(e),t.stepAcc=(t.stepAcc??0)+n.vel.length()*e,t.stepAcc>=t.def.stride&&(t.stepAcc%=t.def.stride,vt.step(n.ground,Jn(n.ground),t.size*.85,!1))}updateBrine(t,e){let n=t.mesh.userData.brine,i=t.c;this.updateTurn(t,e);let s=Math.min(1,i.vel.length()/t.def.speed),o=this.time*9+t.id,a=t.emerge>0?0:-.02*Math.abs(Math.sin(o))*s+(t.bodyBob??0);n.m.position.y=-t.def.hover+a;let c=(x,g,p,y,v)=>{L0.setFromEuler(vE.set(p,y,v,"YXZ"));let _=g.clone().multiply(L0),R=new re().copy(_).multiply(n.restQ.get(x));return n.cur.set(x,R),x.quaternion.copy(n.cur.get(x.parent)??n.restQ.get(x.parent)).invert().multiply(R),_},l=new re;n.cur.set(n.body.parent,n.restQ.get(n.body.parent));let h=c(n.body,l,t.bodyPitch??0,t.turn*.1,Math.sin(o)*.03*s),u=c(n.abdomen,h,t.abdPitch??0,-t.turn*.24-Math.sin(o)*.04*s,0);c(n.tail,u,(t.tailPitch??0)+.06*Math.sin(o*2)*s,t.turn*.18+.08*Math.sin(o)*s,0);for(let x of n.pincers){let g=c(x.pincer,h,(t.pinPitch??0)+.02*Math.sin(o)*s,x.side*(t.pinYaw??0),0);c(x.claw,g,0,x.side*(t.clawYaw??0),0)}t.mesh.updateMatrixWorld(!0);let d=[!1,!1],f=t.mesh.scale.x;Cr.copy(i.up),N0.copy(ME).applyQuaternion(t.mesh.quaternion);let m=.2-.04*Math.min(1,i.vel.length()/4);ep.copy(i.vel).multiplyScalar(m*1.1);for(let x of n.legs)x.t<1&&(d[x.group]=!0);n.m.getWorldQuaternion(Qf).invert();for(let x of n.legs){if(t.mesh.localToWorld(Ei.copy(x.homeG)),i.attached){cs.copy(Ei).addScaledVector(Cr,t.def.hover);let _=qt(cs.x,cs.y,cs.z)<0?Je(cs,_n.copy(Cr).negate(),t.def.hover+.6):-1;_>0?Ei.copy(cs).addScaledVector(_n,_):ze(cs.copy(Ei))&&_n.subVectors(cs,i.pos).dot(Cr)<0&&Ei.copy(cs)}n.body.localToWorld(Io.copy(x.hipInBody));let g=x.L1*f,p=x.L2*f;if(!t.legsInit||t.emerge>0||!i.attached)!t.legsInit||t.emerge>0?(x.foot.copy(Ei),x.ground.copy(Ei),x.t=1):(x.foot.lerp(Ei,1-Math.exp(-12*e)),x.ground.copy(x.foot),x.t=1);else if(x.t<1){let _=x.t;x.t=Math.min(1,x.t+e/m),ze(x.to.copy(Ei).add(ep)),x.ground.lerpVectors(x.from,x.to,x.t),x.foot.copy(x.ground).addScaledVector(Cr,Math.sin(x.t*Math.PI)*.38).addScaledVector(N0,x.side*Math.sin(x.t*Math.PI)*.16),_<1&&x.t>=1&&vt.step(x.ground,Jn(x.ground),1.35,!1)}else{let _=x.foot.distanceTo(Ei),R=Io.distanceTo(x.foot),w=R>1.08*(g+p)||R<Math.abs(g-p)+.04;(_>.28&&!d[1-x.group]||_>.9||w)&&(x.from.copy(x.foot),ze(x.to.copy(Ei).add(ep)),x.t=0,d[x.group]=!0)}_n.subVectors(x.foot,Io);let y=Math.min(Math.max(_n.length(),Math.abs(g-p)+.02),g+p-.001);_n.normalize(),Rr.copy(x.bendM).applyQuaternion(t.mesh.quaternion),Rr.addScaledVector(_n,-Rr.dot(_n)),Rr.lengthSq()<1e-5&&Rr.copy(Cr).addScaledVector(_n,-Cr.dot(_n)),Rr.normalize();let v=(g*g-p*p+y*y)/(2*y);tp.copy(Io).addScaledVector(_n,v).addScaledVector(Rr,Math.sqrt(Math.max(0,g*g-v*v))),D0.copy(Io).addScaledVector(_n,y),_n.subVectors(tp,Io).normalize().applyQuaternion(Qf),jf.setFromUnitVectors(x.axisFem,_n).multiply(n.restQ.get(x.femur)),x.femur.quaternion.copy(n.cur.get(n.body)).invert().multiply(jf),_n.subVectors(D0,tp).normalize().applyQuaternion(Qf),I0.setFromUnitVectors(x.axisTib,_n).multiply(n.restQ.get(x.tibia)),x.tibia.quaternion.copy(jf).invert().multiply(I0)}t.legsInit=!(t.emerge>0)}spray(t,e){vt.spit(t),t=t.clone();for(let n=0;n<3;n++){let i=new Ut(ei,E0);i.scale.setScalar(.12),i.position.copy(t);let s=Zt().subVectors(e,t).normalize().add(ye.randomDirection().multiplyScalar(.15)).setLength(9.5);this.scene.add(i),this.globs.push({m:i,v:s,life:4})}}updateAcid(t,e){Pa.value=this.time;let n=e.c.pos;this.globs=this.globs.filter(i=>{let s=i.m.position;i.life-=t,i.v.y-=3*t,s.addScaledVector(i.v,t);let o=i.life>0;return s.distanceTo(n)<.8?(e.damage(4),o=!1):qt(s.x,s.y,s.z)>0&&(this.puddle(s),o=!1),o||this.scene.remove(i.m),o}),this.puddles=this.puddles.filter(i=>(i.age+=t,e.c.attached&&n.distanceTo(i.p)<1.4&&Pr(ye.copy(i.p).addScaledVector(i.n,.3),n)&&e.hurt(5*t*Hg(i.age,$f)),i.age<$f))}puddle(t){let e=t.clone();ze(e),kg(e,Ge(e,ti,.5),1.1,$f),vt.acid(e),this.puddles.push({p:e,n:ti.clone(),age:0})}pick(t,e,n){let i=1/0,s=null,o=ye.clone(),a=n+.75;for(let c of this.list){let l=Math.max(.95,c.def.radius+.8),h=l*l,u=c.spine?[c.spine[0],c.spine[6],c.spine[12],c.spine[18],c.spine[25]]:[c.c.pos];for(let d of u){if(d.distanceTo(t.origin)>a)continue;let f=t.distanceSqToPoint(d);f<=h&&f<i&&(i=f,s=c,o.copy(d))}}return s&&e.copy(o),s}canReach(t,e){return t?(t.spine?Math.min(...t.spine.map(i=>i.distanceTo(e)))-.45*t.size:t.c.pos.distanceTo(e)-t.def.radius)<=3.35:!1}hitTest(t,e,n=t,i=!1,s=1,o=!1,a=null){let c=0,l=d=>d.spine?Math.min(...d.spine.map(f=>f.distanceTo(t)))-.45*d.size:d.c.pos.distanceTo(t)-d.def.radius,h=d=>d===a?.75:.5,u=this.list;if(o){if(e.size)return 0;if(a&&a.hp>0)u=[a];else{let d=null,f=.55;for(let m of this.list){if(e.has(m))continue;let x=l(m);x<=f&&(f=x,d=m)}u=d?[d]:[]}}for(let d of u)if(!(e.has(d)||l(d)>h(d))&&(e.add(d),i&&(d.poison=2.5),Te.add("hits"),c+=this.hurt(d,(d.state==="dizzy"?3:1)*s,n,e),o))break;return this.list=this.list.filter(d=>d.hp>0),c}hurt(t,e,n,i){if(t.hp-=e,t.hitT=.12,t.hp>0)return vt.hit(t.c.pos,t.type),n&&t.def.hp>=2&&(t.kb??=Zt()).subVectors(t.c.pos,n).addScaledVector(t.c.up,-t.kb.dot(t.c.up)).setLength(6),0;if(this.kill(t,n??ye.copy(t.c.pos).addScaledVector(t.c.fwd,-1)),t.type==="planarian"&&t.level<ip.length-1)for(let s of[-1,1])i?.add(this.split(t,s));return Math.max(4,Math.round(t.def.hp*1.6+2))}kill(t,e){Te.kill(t.type),vt.kill(t.c.pos,t.type),this.scene.remove(t.mesh),ye.subVectors(t.c.pos,e).addScaledVector(t.c.up,-ye.dot(t.c.up)),ye.lengthSq()<1e-4&&ye.copy(t.c.fwd),zg(t.c.ground,t.c.up,ye.normalize(),t.def.radius*(1.4+Math.random()*.6),t.def.goo),we.crossVectors(t.c.up,ye);let n=t.def.radius;for(let i=0,s=3+(Math.random()*4|0);i<s;i++){let o=t.c.ground.clone().addScaledVector(ye,(.2+Math.random()*1.8)*n*2).addScaledVector(we,(Math.random()-.5)*n*2);if(!ze(o))continue;let a=new Ut(ql,T0[Math.random()*3|0]),c=n*(.18+Math.random()*.25);a.scale.set(c*(1+Math.random()*.6),c*.7,c*(1+Math.random()*.6)),a.userData.lift=c*.4,a.position.copy(o).addScaledVector(Ge(o,ti,.5),a.userData.lift),a.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),this.scene.add(a),this.chunks.push(a),this.chunks.length>mE&&this.scene.remove(this.chunks.shift())}}seizeAll(){for(let t of this.list)t.seize===void 0&&(t.seize=R0+Math.random()*.35,t.curl=Math.random()<.5?1:-1)}seizeUp(t,e){let n=t.c,i=t.mesh.userData,s=Math.min(1,Math.max(0,1-t.seize/R0));if((t.seize-=e)<=0){t.hp=0,this.kill(t,ye.copy(n.pos).addScaledVector(n.up,-1));return}if(t.type==="planarian"){let o=2.72*t.size/(2*Math.PI),a=(1.5+3*s)*t.size;n.fwd.applyAxisAngle(n.up,t.curl*a/o*e),n.update(n.fwd,e,a),t.state="seize",t.emerge=0,t.lift=.45+.25*Math.sin(this.time*14+t.id),t.mesh.position.copy(n.pos),ks(t.mesh,n.up,n.fwd),this.drape(t)}else{i.anim?.mixer.update(Math.random()<.5?e*5:0),t.mesh.position.copy(t.seizePos??=t.mesh.position.clone()),t.mesh.quaternion.copy(t.seizeQ??=t.mesh.quaternion.clone());let o=(.06+.2*s)*(Math.random()-.5);t.mesh.rotateX(o),t.mesh.rotateZ((.06+.2*s)*(Math.random()-.5))}t.mesh.position.add(ye.randomDirection().multiplyScalar((.02+.09*s)*t.def.radius))}warmup(t){let e=[...Object.values(ni).map(n=>n.build()),...[...T0,Kf].map(n=>new Ut(ql,n)),new Ut(ei,E0)];for(let n of e)n.position.copy(t),n.traverse(i=>{i.castShadow=!0,i.frustumCulled=!1}),this.scene.add(n);return e}clear(){for(let t of[...this.list.map(e=>e.mesh),...this.globs.map(e=>e.m),...this.chunks,...this.debris.map(e=>e.m)])this.scene.remove(t);this.list=[],this.globs=[],this.puddles=[],this.chunks=[],this.debris=[]}};var Ys=18,F0=300,sp=26,B0=40,z0=new T(0,1,0),Lo=new T,Jl=class{constructor(t){let e=new Xt;e.setAttribute("position",new Ft(new Float32Array(F0*3).map(()=>(Math.random()-.5)*Ys),3)),this.dustPts=new En(e,new Kn({color:9076840,size:.05,transparent:!0,opacity:.6,depthWrite:!1})),this.dustPts.frustumCulled=!1;let n=new Xt;n.setAttribute("position",new Ft(new Float32Array(sp*3).map(()=>(Math.random()-.5)*Ys),3));let i=[[.7,1,.4],[.4,1,.85],[1,.75,.35]];n.setAttribute("color",new Ft(new Float32Array(sp*3).map((o,a)=>i[(a/3|0)%3][a%3]),3)),this.glowPts=new En(n,new Kn({size:.11,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ts,toneMapped:!1})),this.glowPts.frustumCulled=!1,this.glowBase=n.attributes.color.array.slice(),this.drips=Array.from({length:B0},()=>({p:new T,vy:0,wait:Math.random()*2}));let s=new Xt;s.setAttribute("position",new Ft(new Float32Array(B0*6),3)),this.dripLines=new vo(s,new _r({color:10465440,transparent:!0,opacity:.55})),this.dripLines.frustumCulled=!1,t.add(this.dustPts,this.glowPts,this.dripLines),this.t=0}update(t,e){this.t+=t;let n=this.dustPts.geometry.attributes.position,i=n.array,s=[e.x,e.y,e.z];for(let h=0;h<F0;h++){i[h*3]+=Math.sin(this.t*.7+h)*.05*t,i[h*3+1]-=(.25+h%7*.05)*t,i[h*3+2]+=Math.cos(this.t*.6+h*1.3)*.05*t;for(let u=0;u<3;u++)i[h*3+u]-=Math.round((i[h*3+u]-s[u])/Ys)*Ys}n.needsUpdate=!0;let o=this.glowPts.geometry.attributes,a=o.position.array,c=o.color.array;for(let h=0;h<sp;h++){a[h*3]+=Math.sin(this.t*.4+h*2.1)*.15*t,a[h*3+1]-=(.1+h%5*.03)*t,a[h*3+2]+=Math.cos(this.t*.35+h*1.7)*.15*t;for(let d=0;d<3;d++)a[h*3+d]-=Math.round((a[h*3+d]-s[d])/Ys)*Ys;let u=.35+.65*Math.max(0,Math.sin(this.t*(.6+h%4*.2)+h*3.3));for(let d=0;d<3;d++)c[h*3+d]=this.glowBase[h*3+d]*u}o.position.needsUpdate=o.color.needsUpdate=!0;let l=this.dripLines.geometry.attributes.position.array;this.drips.forEach((h,u)=>{if(h.wait>0){h.wait-=t,l.fill(0,u*6,u*6+6),h.wait<=0&&!this.spawnDrip(h,e)&&(h.wait=.2);return}h.vy-=22*t,h.p.y+=h.vy*t,(qt(h.p.x,h.p.y,h.p.z)>0||h.p.y<e.y-Ys)&&(h.wait=.5+Math.random()*2),l.set([h.p.x,h.p.y,h.p.z,h.p.x,h.p.y-Math.min(.8,-h.vy*.04+.1),h.p.z],u*6)}),this.dripLines.geometry.attributes.position.needsUpdate=!0}spawnDrip(t,e){if(Lo.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(Ys*.8).add(e),qt(Lo.x,Lo.y,Lo.z)>-.1)return!1;let n=Je(Lo,z0,12);return n<0?!1:(t.p.copy(Lo).addScaledVector(z0,n-.05),t.vy=0,!0)}};var $s=18,k0=320,op=$s*3.4,Do=new T,wE=new ct,AE=new ct(1,1,1),rp=new Fe({uniforms:{uC:{value:new T},uPx:{value:1}},vertexShader:`
    attribute float rnd;
    uniform vec3 uC; uniform float uPx;
    varying vec3 vCol; varying float vA;
    void main() {
      vec3 o = abs(position - uC);
      float d = max(o.x, max(o.y, o.z)) / ${$s.toFixed(1)};   // cube, not sphere
      // Dense in the middle, thinning out to nothing at the edge (same idea as the dither cutout).
      if (rnd > (1. - smoothstep(.6, 1., d)) * .45) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
      vec4 mv = modelViewMatrix * vec4(position, 1.);
      // Depth cue: the near half of the cube bright, the far half dim, so front and back walls don't blur together.
      float near = 1. - smoothstep(${(op-$s).toFixed(1)}, ${(op+$s).toFixed(1)}, -mv.z);
      // Which way the surface faces: floors pale green, walls cyan, ceilings dim blue.
      vCol = mix(vec3(.2, .3, .7), vec3(.6, 1., .7), normal.y * .5 + .5);
      vA = (.15 + .85 * near) * (1. - smoothstep(.75, 1., d));
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (1. + 1.5 * near) * uPx;
    }`,fragmentShader:`
    varying vec3 vCol; varying float vA;
    void main() { gl_FragColor = vec4(vCol, vA); }`,depthTest:!1,depthWrite:!1,transparent:!0}),RE=(()=>{let r=document.createElement("canvas");r.width=r.height=32;let t=r.getContext("2d");return t.fillStyle="#000",t.beginPath(),t.arc(16,16,15,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(16,16,10,0,7),t.fill(),new Sa(r)})(),CE=(()=>{let r=document.createElement("canvas");r.width=r.height=32;let t=r.getContext("2d"),e=n=>{t.beginPath(),t.moveTo(16,16-n),t.lineTo(16+n*.7,16),t.lineTo(16,16+n),t.lineTo(16-n*.7,16),t.fill()};return t.fillStyle="#000",e(16),t.fillStyle="#fff",e(11),new Sa(r)})(),jl=(r,t)=>new Kn({color:r,size:t,map:RE,sizeAttenuation:!1,depthTest:!1,transparent:!0}),Ql=class{constructor(){this.renderer=new xo({alpha:!0,antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.domElement.id="minimap",(document.getElementById("hud")||document.body).appendChild(this.renderer.domElement),this.scene=new _o,this.camera=new We(45,1,.1,200),this.cloud=null,this.enemyGeo=new Xt,this.enemyGeo.setAttribute("position",new Ft(new Float32Array(30*3),3));let t=jl(16724e3,11),e=jl(5308224,14),n=jl(16777215,20),i=jl(16764992,18);n.vertexColors=!0,n.map=CE,this.dots=[[t,11],[e,14],[n,20],[i,18]];let s=new En(this.enemyGeo,t);this.me=new En(new Xt().setAttribute("position",new Ft(new Float32Array(3),3)),e),s.frustumCulled=this.me.frustumCulled=!1,s.renderOrder=this.me.renderOrder=1,this.crystalGeo=new Xt,this.crystalGeo.setAttribute("position",new Ft(new Float32Array(20*3),3)),this.crystalGeo.setAttribute("color",new Ft(new Float32Array(20*3),3));let o=new En(this.crystalGeo,n);o.frustumCulled=!1,o.renderOrder=1,this.nestGeo=new Xt,this.nestGeo.setAttribute("position",new Ft(new Float32Array(8*3),3));let a=new En(this.nestGeo,i);a.frustumCulled=!1,a.renderOrder=1,this.scene.add(s,this.me,o,a),this.setSize(k0)}setSize(t){let e=Math.max(100,Math.min(520,Number(t)||k0));this.size=e,this.renderer.setSize(e,e);let n=Math.max(.55,e/380);rp.uniforms.uPx.value=this.renderer.getPixelRatio()*n;for(let[i,s]of this.dots)i.size=s*n}setLevel(t){this.cloud&&(this.scene.remove(this.cloud),this.cloud.geometry.dispose());let e=t.attributes.position,n=new Xt;n.setAttribute("position",e),n.setAttribute("normal",t.attributes.normal),n.setAttribute("rnd",new Ft(Float32Array.from({length:e.count},Math.random),1)),this.cloud=new En(n,rp),this.cloud.frustumCulled=!1,this.scene.add(this.cloud)}update(t,e,n,i=[],s=[]){rp.uniforms.uC.value.copy(t),this.me.geometry.attributes.position.array.set([t.x,t.y,t.z]),this.me.geometry.attributes.position.needsUpdate=!0;let o=this.enemyGeo.attributes.position,a=0;for(let u of n)a<30&&Math.max(Math.abs(u.c.pos.x-t.x),Math.abs(u.c.pos.y-t.y),Math.abs(u.c.pos.z-t.z))<$s&&o.array.set([u.c.pos.x,u.c.pos.y,u.c.pos.z],3*a++);o.needsUpdate=!0,this.enemyGeo.setDrawRange(0,a);let c=this.crystalGeo.attributes.position,l=this.crystalGeo.attributes.color;a=0;for(let u of i)a<20&&Math.max(Math.abs(u.p.x-t.x),Math.abs(u.p.y-t.y),Math.abs(u.p.z-t.z))<$s&&(u.p.toArray(c.array,3*a),wE.copy(u.color).lerp(AE,.35).toArray(l.array,3*a++));c.needsUpdate=l.needsUpdate=!0,this.crystalGeo.setDrawRange(0,a);let h=this.nestGeo.attributes.position;a=0;for(let u of s)if(a<8){Do.subVectors(u,t);let d=Math.max(Math.abs(Do.x),Math.abs(Do.y),Math.abs(Do.z));d>$s*.9&&Do.multiplyScalar($s*.9/d),Do.add(t).toArray(h.array,3*a++)}h.needsUpdate=!0,this.nestGeo.setDrawRange(0,a),this.camera.quaternion.copy(e.quaternion),this.camera.position.set(0,0,op).applyQuaternion(e.quaternion).add(t),this.renderer.render(this.scene,this.camera)}};var Ks={regen:{color:16726586,name:"REGENERATION",tip:"RED CRYSTALS HEAL YOU OVER TIME"},poison:{color:5963594,name:"POISON NEEDLE",tip:"GREEN CRYSTALS COAT YOUR NEEDLE: BUGS YOU HIT KEEP TAKING DAMAGE"},speed:{color:3836671,name:"SPEED",tip:"BLUE CRYSTALS MAKE YOU RUN FASTER"}},cp=Object.keys(Ks),ap=7,PE=5,Ua=22,th=1.5,H0=new sl(1,0),G0=r=>.299*r.r+.587*r.g+.114*r.b,IE=1.2,V0=Object.fromEntries(cp.map(r=>{let t=new ct(Ks[r].color);return[r,Bi(new Be({color:t,emissive:t,emissiveIntensity:IE/G0(t),roughness:.25,flatShading:!0}),!1)]})),No=new T,LE=new T(0,1,0),eh=class{constructor(t){this.scene=t,this.list=[],this.bursts=[],this.onHit=null;let e=new Xt;e.setAttribute("position",new Ft(new Float32Array(ap*Ua*3),3)),e.setAttribute("color",new Ft(new Float32Array(ap*Ua*3),3)),this.motes=new En(e,new Kn({size:.09,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ts})),this.motes.frustumCulled=!1,t.add(this.motes),this.t=0}setLevel(t){for(let i of this.list)this.scene.remove(i.g);for(let i of this.bursts)this.scene.remove(i.m);this.list=[],this.bursts=[];let e=t.attributes.position,n=t.attributes.normal;for(let i=0;i<2e3&&this.list.length<ap;i++){let s=Math.random()*e.count|0,o=new T().fromBufferAttribute(e,s);if(o.length()<10||this.list.some(u=>u.p.distanceTo(o)<9))continue;let a=new T().fromBufferAttribute(n,s).normalize(),c=cp[Math.random()*cp.length|0],l=new pe;l.position.copy(o),l.quaternion.setFromUnitVectors(LE,a),l.scale.setScalar(th);for(let u=0;u<PE;u++){let d=new Ut(H0,V0[c]),f=u?.2+Math.random()*.18:.42,m=u*1.6+Math.random();d.scale.set(f*.28,f,f*.28),d.position.set(u?Math.cos(m)*.14:0,f*.7,u?Math.sin(m)*.14:0),d.rotation.set(u?Math.sin(m)*.55:0,Math.random()*3,u?-Math.cos(m)*.55:0),l.add(d)}this.scene.add(l);let h=new ct(Ks[c].color);h.multiplyScalar(.8/G0(h)),this.list.push({g:l,p:o,n:a,kind:c,col:h,color:new ct(Ks[c].color),hitT:0,center:o.clone().addScaledVector(a,.3*th),motes:Array.from({length:Ua},()=>({o:new T,h:Math.random()*1.6,s:.15+Math.random()*.2}))})}this.list.forEach(i=>i.motes.forEach(s=>this.respawn(i,s)))}respawn(t,e){No.randomDirection(),No.addScaledVector(t.n,-No.dot(t.n)),e.o.copy(No).multiplyScalar(.2+Math.random()*.7)}hitTest(t,e){for(let n of this.list){if(e.has(n)||t.distanceTo(n.center)>.5+.2*th)continue;e.add(n),n.g.remove(n.g.children.at(-1)),n.hitT=.15;let i=!n.g.children.length;for(let s=0;s<(i?14:7);s++){let o=new Ut(H0,V0[n.kind]),a=.07+Math.random()*.11;o.scale.set(a*.55,a*1.4,a*.55),o.position.copy(n.center).addScaledVector(No.randomDirection(),.2);let c=new T().randomDirection().multiplyScalar(2.6+Math.random()*4.2).addScaledVector(n.n,2.2+Math.random()*3);this.scene.add(o),this.bursts.push({m:o,v:c,life:.45+Math.random()*.35})}return this.onHit?.(n.center,i),i?(this.scene.remove(n.g),this.list=this.list.filter(s=>s!==n),n.kind):null}return null}update(t){this.t+=t,this.bursts=this.bursts.filter(s=>(s.life-=t,s.v.y-=16*t,s.m.position.addScaledVector(s.v,t),s.m.rotation.x+=t*11,s.m.rotation.y+=t*8,s.life<.2&&s.m.scale.multiplyScalar(.88),s.life>0?!0:(this.scene.remove(s.m),!1)));let e=this.motes.geometry.attributes,n=e.position.array,i=e.color.array;n.fill(0),i.fill(0),this.list.forEach((s,o)=>{s.hitT=Math.max(0,s.hitT-t),s.g.scale.setScalar(th*(1+s.hitT*1.5));let a=Rl(s.p);s.motes.forEach((c,l)=>{c.h+=c.s*t,c.h>1.6&&(c.h=0,this.respawn(s,c)),No.copy(s.p).add(c.o).addScaledVector(s.n,c.h).toArray(n,(o*Ua+l)*3);let h=a?0:Math.sin(Math.PI*c.h/1.6)*(.6+.4*Math.sin(this.t*5+l));i.set([s.col.r*h,s.col.g*h,s.col.b*h],(o*Ua+l)*3)})}),e.position.needsUpdate=e.color.needsUpdate=!0}};var nh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Oa=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},ih=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Os(nh),this.copyPass.material.blending=Pi,this.clock=new Eo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(o instanceof Oa?n=!0:o instanceof ih&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rh=class extends Hn{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var W0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Uo=class r extends Hn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(s,o,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Sn(s,o,{type:xi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Sn(s,o,{type:xi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=W0;this.highPassUniforms=Ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=nh;this.copyUniforms=Ls.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ct,this.oldClearAlpha=1,this.basic=new ke,this.fsQuad=new Us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Uo.BlurDirectionX=new rt(1,0);Uo.BlurDirectionY=new rt(0,1);var X0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var oh=class extends Hn{constructor(){super();let t=X0;this.uniforms=Ls.clone(t.uniforms),this.material=new cl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Id?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ld&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var up=240,lp=31,q0=150,Y0=Ht.project_vertex,ls=!1,DE=mn.prototype.customProgramCacheKey;mn.prototype.customProgramCacheKey=function(){return DE.call(this)+(ls?"|ps1":"")};var hp=new Os(new Fe({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
    uniform sampler2D tDiffuse; varying vec2 vUv;
    void main() {
      const float m[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
      ivec2 i = ivec2(mod(floor(gl_FragCoord.xy), 4.));
      float d = ((m[i.x + i.y * 4] + .5) / 16. - .5) / ${lp}.;
      vec4 c = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(floor(clamp(c.rgb + d, 0., 1.) * ${lp}. + .5) / ${lp}., c.a);
    }`}));function $0(r,t,e){hp.enabled=!1,t.addPass(hp);let n=()=>{let i=ls?up/innerHeight:Math.min(devicePixelRatio,2);r.setPixelRatio(i),t.setPixelRatio(i),r.domElement.style.imageRendering=ls?"pixelated":"",hp.enabled=ls;let s=`vec2(${(innerWidth/innerHeight*q0/2).toFixed(1)}, ${(q0/2).toFixed(1)})`;Ht.project_vertex=ls?Y0+`
      gl_Position.xy = floor(gl_Position.xy / gl_Position.w * ${s} + .5) / ${s} * gl_Position.w;`:Y0,e.traverse(o=>{for(let a of[o.material].flat())a&&(a.needsUpdate=!0)})};return{toggle(){return ls=!ls,n(),ls},get on(){return ls}}}var NE=[26,50],Fa=26,dp=26,fp=43,ah=8,K0=92,Xe=r=>[r>>16&255,r>>8&255,r&255],se={out:Xe(1443333),back:Xe(5902861),vein:Xe(9052694),hi:Xe(13190956),pulse:Xe(16747098),dry:Xe(2759186),dryHi:Xe(3811354),twig:Xe(6952976),chitOut:Xe(1182727),chit:Xe(6967344),chitHi:Xe(11045980),chitDk:Xe(4863264),joint:Xe(8273452),jointHi:Xe(12087386),claw:Xe(2759182),track:Xe(2234896),tick:Xe(3812892),gold:Xe(13215296),flash:Xe(16774832),grey:Xe(5920074)},Oo=(r,t,e)=>[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e],UE=[[10,0,-1,4],[19,1,1,3],[27,2,-1,5],[36,0,1,4],[46,1,-1,3],[55,2,1,4],[63,0,-1,3],[72,1,1,5],[80,2,-1,3]],ch=class{constructor(t){t.width=55,t.height=100,this.ctx=t.getContext("2d"),this.img=this.ctx.createImageData(55,100),this.px=new Uint32Array(this.img.data.buffer),this.t=0,this.beat=0,this.shown=1,this.recoil=0,this.flinch=0,this.lastHp=100,this.foot=0}set(t,e,n){t=Math.round(t),e=Math.round(e),t>=0&&e>=0&&t<55&&e<100&&(this.px[e*55+t]=4278190080|(n[2]&255)<<16|(n[1]&255)<<8|n[0]&255)}dot(t,e,n,i){for(let s=-n;s<=n;s++)for(let o=-n;o<=n;o++)o*o+s*s<=n*n+n&&this.set(t+o,e+s,i)}update(t,e,n,i){this.t+=t;let s=Math.max(0,Math.min(1,e/100));e<this.lastHp-.01&&(this.recoil=Math.min(.12,this.recoil+.04+(this.lastHp-e)/100),this.flinch=1),this.lastHp=e,this.shown+=(s-this.shown)*(1-Math.exp(-(s<this.shown?14:3)*t)),this.recoil*=Math.exp(-2.5*t),this.flinch*=Math.exp(-6*t),this.beat+=t*(.65+1.9*(1-s)**1.6),this.px.fill(0),this.drawVines(Math.max(0,this.shown-this.recoil)*89,1-s),i&&this.drawPower(i),this.drawLeg(n,t),this.ctx.putImageData(this.img,0,0)}pulse(t,e){let n=this.beat%1,i=t/89*.45,s=o=>o>0&&o<.09?1-o/.09:0;return Math.min(1,s(n-i)+.6*s(n-.2-i))*(.75+.5*e)}drawVines(t,e){let n=this.t*.45,i=this.flinch*Math.sin(this.t*55)*1.6,s=[0,1,2].map(a=>a*2.094);for(let a=0;a<=89;a++){let c=94-a,l=a<=t,h=.55+.45*Math.min(1,a/8),u=s.map((d,f)=>{let m=a*.23+d+n+(f-1)*.3*Math.sin(this.t*.7+a*.05);return{k:f,x:13+Math.sin(m)*3.6*h+(l?i*a/89:0),z:Math.cos(m)}}).sort((d,f)=>d.z-f.z);for(let d of u){if(!l){this.set(d.x,c,d.z>0?se.dryHi:se.dry);continue}let f=this.pulse(a,e),m=2+(f>.45?1:0),x=Math.round(d.x-m/2),g=d.z<0?Oo(se.back,se.pulse,f*.5):Oo(se.vein,se.pulse,f);this.set(x-1,c,se.out),this.set(x+m,c,se.out);for(let p=0;p<m;p++)this.set(x+p,c,p===0&&d.z>.3?Oo(se.hi,se.pulse,f):g)}}for(let[a,c,l,h]of UE){if(a>t-3)continue;let u=a*.23+c*2.094+n,d=13+Math.sin(u)*3.6;for(let f=1;f<=h;f++)this.set(d+l*(f+1),94-a-(f>>1),se.twig)}if(t>1)for(let a=0;a<3;a++){let c=t*.23+a*2.094+n,l=13+Math.sin(c)*3.6+this.flinch*Math.sin(this.t*55)*1.6,h=94-t,u=Math.cos(c)>0?1:-1,d=1+Math.round(this.flinch*2);this.set(l,h-1,se.vein),this.set(l+u,h-2,se.hi),this.set(l+u*(1+d),h-2+d,se.vein)}let o=this.pulse(0,e);for(let a=-2;a<=3;a++)for(let c=-6;c<=6;c++){let l=(c/6)**2+(a/2.6)**2;l<=1&&this.set(13+c,95+a,l>.7?se.out:Oo(se.vein,se.pulse,o*.7))}}drawPower({frac:t,color:e}){let n=Xe(e),i=Oo([0,0,0],n,.45);for(let s=0;s<=t*89;s++)this.set(1,94-s,i),this.set(2,94-s,n)}drawLeg(t,e){let n=t?t.cool!==void 0?t.cool:t.charge:0;this.foot+=(n-this.foot)*(1-Math.exp(-20*e));let i=t?.cool!==void 0,s=t?.charge!==void 0,o=ah+this.foot*(K0-ah);for(let X=ah;X<=K0;X++){let z=(X-ah)%8===0?se.tick:se.track;s&&X<=o&&(z=t.sweet?se.flash:se.gold),i&&X>=o&&(z=se.grey),this.set(fp,X,z),this.set(fp+1,X,se.chitOut)}let[a,c]=NE,l=fp-1,h=l-2,u=o-1,d=h-a,f=u-c,m=Math.hypot(d,f),x=Math.min(m,Fa+dp-.01),g=d/m,p=f/m,y=(Fa*Fa-dp*dp+x*x)/(2*x),v=Math.sqrt(Math.max(0,Fa*Fa-y*y)),_=a+g*y+p*v,R=c+p*y-g*v,w=X=>i?Oo(X,se.grey,.65):X,C=w(se.chit),A=w(se.chitHi),S=w(se.chitDk),M=w(se.joint),I=w(se.jointHi),O=(X,z,j,G,tt,ht,_t,Dt,oe)=>{let q=Math.hypot(j-X,G-z),et=Math.ceil(q*1.5),pt=(G-z)/q,nt=-(j-X)/q;nt>0&&(pt=-pt,nt=-nt);let St=yt=>{let wt=Math.sin(Math.PI*yt);return[X+(j-X)*yt+pt*Dt*wt,z+(G-z)*yt+nt*Dt*wt,tt+(ht-tt)*yt+_t*wt]};for(let yt of[0,1,2])for(let wt=0;wt<=et;wt++){let[ce,zt,me]=St(wt/et),D=Math.round(me);yt===0?this.dot(ce,zt,D+1,se.chitOut):yt===1?this.dot(ce,zt,D,C):(D>0&&this.set(ce+pt*.8,zt+nt*.8,A),wt%5===2&&this.set(ce-pt*.4,zt-nt*.4,S))}if(oe)for(let yt=.22;yt<.9;yt+=.17){let[wt,ce,zt]=St(yt),me=Math.max(0,Math.round(zt))+2;this.set(wt-pt*me,ce-nt*me+1,se.chitOut)}},F=(X,z,j)=>{this.dot(X,z,j+1,se.chitOut),this.dot(X,z,j,M),this.set(X-.7,z-.7,I)};for(let X=-9;X<=9;X++)for(let z=-4;z<=4;z++){let j=(z/4)**2+(X/9.5)**2;j>1||this.set(a-3+z,c+X,j>.72||(X+9)%6===0?se.chitOut:z<-1?A:C)}F(a,c,2),O(a,c,_,R,2,1.2,.9,1.2,!1),O(_,R,h,u,1.2,-.3,.2,.8,!0),F(_,R,1);let V=t?.sweet?se.flash:w(se.claw);this.set(l-1,o,M),this.set(l,o,V),this.set(l+1,o+1,V)}};var le=()=>new T,ri=new xo({antialias:!0});ri.setPixelRatio(Math.min(devicePixelRatio,2));ri.setSize(innerWidth,innerHeight);ri.toneMapping=Ra;ri.shadowMap.enabled=!0;ri.shadowMap.type=gl;document.body.appendChild(ri.domElement);var tn=new _o;tn.background=new ct(0);tn.fog=new qc(395014,.045);var Wt=new We(60,innerWidth/innerHeight,.1,200),Go=new ul(5922888,1314312,.6);tn.add(Go);var yn=new bo(14733456,100,30,1.5);yn.castShadow=!0;yn.shadow.mapSize.set(512,512);yn.shadow.camera.near=.1;yn.shadow.camera.far=30;yn.shadow.bias=-.003;tn.add(yn);var Js=new Ut(new rl(.25,.32,24),new ke({color:14221152,depthTest:!1,transparent:!0,opacity:.8}));Js.renderOrder=10;tn.add(Js);var J=new Xl(tn),Ce=new Zl(tn),lx=new Jl(tn),wp=new Ql,Vo=new eh(tn),fe=new Ul(tn);J.onStep=(r,t)=>vt.step(r,t,1,!0);J.onCharge=()=>vt.charge();J.onReady=()=>vt.chargeReady();fe.onPop=r=>vt.pop(r);fe.onHit=r=>vt.nestHit(r);Vo.onHit=(r,t)=>vt.crystalHit(r,t);var si=new sh(ri);si.addPass(new rh(tn,Wt));var OE=new Uo(new rt(innerWidth,innerHeight),.16,.35,.9);si.addPass(OE);si.addPass(new oh);si.addPass(Fs.pass);var Wo=$0(ri,si,tn);Wo.toggle();jd(1);J.group.traverse(r=>{r.castShadow=!0});var st=r=>document.getElementById(r),Hi,xh,Pe=1,hx=0,Xa=st("dither-fade"),Z0=Xa.getContext("2d"),FE=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],pp=null,lh=null,J0="",Ba=-1;function tr(r){if(r=Math.max(0,Math.min(1,r)),r<=0){Ba!==0&&(Xa.style.display="none",Ba=0);return}let t=Wo.on?240:Math.max(120,Math.round(innerHeight/3)),e=Math.max(160,Math.round(t*innerWidth/Math.max(1,innerHeight))),n=`${e}x${t}`;if(n!==J0){J0=n,Xa.width=e,Xa.height=t,pp=Z0.createImageData(e,t),lh=new Float32Array(e*t);let s=e/t,o=Math.hypot(s*.5,.5);for(let a=0;a<t;a++){let c=(a+.5)/t-.5,l=a&3;for(let h=0;h<e;h++){let u=((h+.5)/e-.5)*s,d=Math.hypot(u,c)/o,f=(FE[(h&3)+l*4]+.5)/16;lh[a*e+h]=(f*.3+1-d)/1.3}}Ba=-1}if(Xa.style.display="block",Math.abs(r-Ba)<.001&&r<1)return;Ba=r;let i=pp.data;for(let s=0,o=3;s<lh.length;s++,o+=4)i[o]=r>lh[s]?255:0;Z0.putImageData(pp,0,0)}var ux="bugcaves.settings.v2",Sp={fps:!1,ps1:!0,hud:!0,map:!1,uiScale:1.25,mapSize:360,textScale:1.2,sfxVol:.8,musicVol:.6,stats:!1},BE=()=>{try{return{...Sp,...JSON.parse(localStorage.getItem(ux)||"{}")}}catch{return{...Sp}}},Pt=BE(),en="boot",An=!1,dx="main",Qa="pause",mp=0,hh=0;function fx(){let r=en==="play";st("hud").classList.toggle("is-hidden",!r||!Pt.hud),st("stats").style.display=r&&Pt.stats?"block":"none"}function Gn(){if(document.documentElement.style.setProperty("--text-scale",String(Pt.textScale)),document.documentElement.style.setProperty("--ui-scale",String(Pt.uiScale)),Up(),st("fps").style.display=en!=="boot"&&Pt.fps?"block":"none",Wo.on!==!!Pt.ps1){let t=Wo.toggle();jd(t?1:2)}wp.setSize(Pt.mapSize),st("minimap").style.display=Pt.map?"":"none",Te.show=!!Pt.stats,fx();let r=(t,e)=>{let n=st(t);n.setAttribute("aria-pressed",String(!!e)),n.textContent=e?"ON":"OFF"};r("opt-fps",Pt.fps),r("opt-ps1",Pt.ps1),r("opt-hud",Pt.hud),r("opt-map",Pt.map),r("opt-stats",Pt.stats),st("opt-uiscale").value=Pt.uiScale,st("val-uiscale").textContent=Math.round(Pt.uiScale*100)+"%",st("opt-mapsize").value=Pt.mapSize,st("val-mapsize").textContent=Pt.mapSize+"px",st("opt-textsize").value=Pt.textScale,st("val-textsize").textContent=Math.round(Pt.textScale*100)+"%",st("opt-sfxvol").value=Pt.sfxVol,st("val-sfxvol").textContent=Math.round(Pt.sfxVol*100)+"%",st("opt-musicvol").value=Pt.musicVol,st("val-musicvol").textContent=Math.round(Pt.musicVol*100)+"%",vt.setVolumes(Pt.sfxVol,Pt.musicVol),localStorage.setItem(ux,JSON.stringify(Pt))}function Or(r,t=2){st("msg").textContent=r,hx=t}var za=0,bp=0;function j0(r){if(!r)return;let t=J.hp,e=Math.max(.7,1-.06*(Pe-1));J.hp=Math.min(100,J.hp+r*e*je.gorge);let n=J.hp-t;if(n<=0)return;Te.add("healed",n),za=bp>0?za+n:n,bp=1;let i=st("heal");i.textContent="+"+(za>=1?Math.round(za):za.toFixed(1)),i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")}var px=15,Q0=new Set,hs=null,Ep=0;function zE(r){hs=r,Ep=px,Or(Ks[r].name),Q0.has(r)||(Q0.add(r),st("tip").textContent=Ks[r].tip,Ap=5)}var Ap=0,je,kE=[["THICK CARAPACE","YOU TAKE LESS DAMAGE",()=>je.armor*=.8],["QUICK LEGS","YOU RUN FASTER",()=>je.speed*=1.15],["VENOM SACS","YOUR NEEDLE IS ALWAYS POISONED",()=>je.venom=!0],["SERRATED NEEDLE","EVERY HIT DOES MORE DAMAGE",()=>je.dmg++],["SPRING LEGS","YOU CAN LEAP MORE OFTEN",()=>je.jump*=.65],["GORGER","KILLS HEAL YOU MORE",()=>je.gorge*=1.5],["OOZING GLANDS","YOU SLOWLY HEAL",()=>je.regen+=1.5]],mx=()=>{je={armor:1,speed:1,venom:!1,dmg:0,jump:1,gorge:1,regen:0,names:[]}};function HE(){let r=kE.filter(i=>i[0]!=="VENOM SACS"||!je.venom),[t,e,n]=r[Math.random()*r.length|0];n(),je.names.push(t),J.armor=je.armor,vt.buff(),st("tip").textContent=`${t} \xB7 ${e}`,Ap=5}var VE=()=>Pe===1?2:Math.min(5,2+Math.floor(Pe/2)),GE=()=>Pe===1?4:4+Pe,WE=()=>Pe===1?8:Math.max(2.6,6.8-.65*(Pe-1));function XE(){let r=Pe===1?["mite","mite","mite","mite","ram"]:["mite","mite","mite","ram","planarian","planarian","brine"];return Pe>=3&&r.push("planarian","ram","brine"),Pe>=4&&r.push("brine","ram"),r[Math.random()*r.length|0]}function gx(r){Hi&&(tn.remove(Hi),Hi.traverse(e=>e.geometry?.dispose())),xh=r||(Pe===1?"hive":Jd[Math.random()*Jd.length|0]),Hi=Wg(Math.random()*1e9|0,xh,Pe);let t=Qd(Pe);tn.fog.color.copy(t.fog),Go.color.copy(t.sky),tn.add(Hi),wp.setLevel(Hi.children[0].geometry),Vo.setLevel(Hi.children[0].geometry)}function xx(r){if(gx(r),fe.setLevel(Hi.children[0].geometry,VE(),GE()),Pe===1)for(let e of fe.list)e.spawnT=5+Math.random()*4;Te.startDepth(Pe,xh,je.names,fe.list.length),Ce.clear();let t=Je(le(),le().set(0,-1,0),80);J.reset(le().set(0,t>0?1.2-t:0,0)),Pe===1&&Ce.spawnScattered(5,["mite","mite","ram","planarian"],J.c.pos,15),yh.copy(J.vis.pos),Ne.up.set(0,1,0),Ne.back.set(0,0,-1),Op(0,!0)}var er=matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("mobile",er);var ds=[[er?"DRAG ON THE LEFT TO MOVE":"WASD TO MOVE",()=>Rp>4],[er?"TAP WHERE YOU WANT TO STAB \xB7 DRAG ON THE RIGHT TO TURN":"MOVE THE MOUSE TO AIM \xB7 CLICK TO STAB",()=>J.st==="extend"||J.st==="hold"],["HOLD RIGHT-CLICK UNTIL THE NEEDLE TREMBLES, THEN LET GO TO SWIPE",()=>J.st==="swipe"],["HOLD SPACE AND LET GO WHEN THE BAR FLASHES TO LEAP \xB7 A TAP JUST HOPS",()=>Qs>0],["WHILE FALLING, HOLD CLICK TO PLUNGE YOUR NEEDLE DOWN",()=>Cp],["YOU CAN WALK ON WALLS AND CEILINGS \xB7 Q/E TURN THE CAMERA \xB7 STAB GLOWING CRYSTALS FOR POWER-UPS",()=>$a>6],["FOLLOW THE YELLOW SCENT AT THE SCREEN EDGE TO FIND NESTS \xB7 DESTROY THEM ALL TO OPEN THE BURROW",()=>$a>6]];er&&(ds.splice(2,1),ds[2][0]="HOLD LEAP AND LET GO WHEN THE LEG FLASHES \xB7 A TAP JUST HOPS",ds[3][0]="WHILE FALLING, HOLD A TAP TO PLUNGE YOUR NEEDLE DOWN",ds[4][0]="YOU CAN WALK ON WALLS AND CEILINGS \xB7 STAB GLOWING CRYSTALS FOR POWER-UPS");var _x="bugcaves.tutorialDone",Qe=localStorage.getItem(_x)?-1:0,$a=0,Lr=0,Rp=0,Cp=!1,ii=0;function qE(){Qe=0,$a=0,Lr=0,Rp=0,Cp=!1,ii=0,Or("TUTORIAL STARTED",2)}function Pp(){Qe=-1,ii=0,localStorage.setItem(_x,"1"),st("tut").innerHTML="",Or(`DEPTH ${Pe}`)}function YE(r){if(!(Qe<0)){if($a+=r,J.c.attached&&(Rp+=J.c.vel.length()*r),J.st==="plunge"&&(Cp=!0),!Lr&&ds[Qe][1]()&&(Lr=.8,vt.tut()),Lr&&(Lr-=r)<=0&&(Lr=0,$a=0,++Qe===ds.length))return Pp();st("tut").innerHTML=`${ds[Qe][0]}${Lr?" \u2713":""}<small>${Qe+1} / ${ds.length} \xB7 ${er?"TAP HERE":"ENTER"} TO SKIP</small>`}}var uh=3.2,$o=1.3,yx=110,wn=null,Ka=0,Ip=$o,tx=.55,ko=null,vh=r=>{ko??={t:0,then:r}},ka=le(),gp=le(),_h=le(),Vn=(()=>{let r=new gi(1.4,1.4,yx,14,90,!0),t=r.attributes.normal.array,e=r.index.array;for(let i=0;i<e.length;i+=3)[e[i+1],e[i+2]]=[e[i+2],e[i+1]];for(let i=0;i<t.length;i++)t[i]*=-1;r.setAttribute("color",new Ft(new Float32Array(r.attributes.position.count*4),4));let n=new Ut(r,Tl);return n.receiveShadow=!0,n.visible=!1,tn.add(n),n})();function $E(){wn={t:0,from:J.vis.pos.clone(),p:kn.p.clone(),n:kn.n.clone(),deep:!1},Vn.position.copy(wn.p).addScaledVector(wn.n,-yx/2-.5),Vn.quaternion.setFromUnitVectors(le().set(0,1,0),wn.n),Vn.updateMatrixWorld();let r=Vn.geometry.attributes.position,t=Vn.geometry.attributes.color,e=le();for(let n=0;n<r.count;n++){let i=r.getY(n),s=.45+.55*(.5+.5*Math.sin(i*1.7+Math.sin(i*.31)*3));e.fromBufferAttribute(r,n).applyMatrix4(Vn.matrixWorld),Ao(e.x,e.y,e.z,0,s,t.array,n*4)}t.needsUpdate=!0}function KE(r){let t=wn,e=t.t+=r,n=9*Math.max(0,e-.15)**2;ka.subVectors(t.p,t.from),ka.addScaledVector(t.n,-ka.dot(t.n)).multiplyScalar(Math.min(1,e/.3)).addScaledVector(t.n,.6*Math.sin(Math.min(1,e/.3)*Math.PI)-n),J.group.position.copy(ka),gp.copy(J.vis.pos).add(ka),!t.deep&&n>2.5&&(t.deep=!0,Hi.visible=!1,fe.burrow.g.visible=!1,Vn.visible=!0);let i=us.subVectors(gp,t.p).dot(t.n),s=t.deep?Math.min(6.5,i+4.5):6.5;Wt.position.lerp(us.copy(t.p).addScaledVector(t.n,s).addScaledVector(Ne.back,t.deep?0:1.5),1-Math.exp(-(t.deep?8:3)*r)),Wt.up.copy(Ne.back).negate(),us.copy(t.p).addScaledVector(t.n,i+1.8),yn.position.lerp(us,1-Math.exp(-10*r));let o=1-Ae.smoothstep(e,.4,uh-.2);yn.intensity=100*o*o,Go.intensity=.6*o,Wt.lookAt(gp),tr(Ae.smoothstep(e,uh-1.3,uh-.1)),e>=uh&&(J.group.position.set(0,0,0),Vn.visible=!1,wn=null,yn.intensity=100,Go.intensity=.6,ZE(),Ka=Ip=$o)}function ZE(){Te.log("descend"),Pe++,HE(),xx(xh);let r=Je(le(),le().set(0,1,0),40);if(r>3){let t=le().set(0,r,0),e=le().set(0,-1,0);fe.openEntrance(t,e),Ce.rubble(t,e,30),J.reset(le().set(0,r-1.5,0)),J.c.vel.set(0,-9,0),yh.copy(J.vis.pos),Op(0,!0)}Or(`DEPTH ${Pe}`)}function Lp(){for(let r of Object.keys(Ti))Ti[r]=!1;fs=!1,ja=!1,wi=null,eT(),ii>0&&Qe<0&&(st("tut").innerHTML=""),ii=0}function Ko(r){dx=r;let t=st("pause").querySelector(".panel");t&&(t.dataset.view=r);for(let e of["main","controls","settings"])st("view-"+e).classList.toggle("hidden",e!==r)}function Mh(r="main",t="pause"){An=!0,Qa=t,Lp(),Ko(r),st("splash").classList.add("hidden"),st("pause").classList.toggle("from-splash",t==="splash"),st("pause").classList.remove("hidden")}function Za(){An=!1,Lp(),st("pause").classList.add("hidden"),(Qa==="splash"||en==="splash")&&st("splash").classList.remove("hidden")}var Ja=2.4,ex=.65,nx=1.45,Ur=null,Tp=!0,mh=40,Dr=0,qa=Ja,js=null,xp=le(),ix=le(),Vi=le(0,0,-1),Fo=le(),sx=le(),vx={c:{pos:Wt.position},damage(){},hurt(){}},Dp=r=>{if(Math.max(Math.abs(r.x),Math.abs(r.y),Math.abs(r.z))>22||qt(r.x,r.y,r.z)>-.12)return!1;for(let[t,e,n]of[[1.4,0,0],[-1.4,0,0],[0,1.4,0],[0,-1.4,0],[0,0,1.4],[0,0,-1.4]])if(qt(r.x+t,r.y+e,r.z+n)>0)return!1;return!0},Zs=le();function rx(r,t){for(let e=1;e<=7;e++){let n=e/8;if(Zs.set(r.x+(t.x-r.x)*n,r.y+(t.y-r.y)*n,r.z+(t.z-r.z)*n),!Dp(Zs))return!1}return!0}function JE(){let r=new T(0,0,0),t=1;for(let e=0;e<600;e++){if(Zs.set((Math.random()-.5)*28,(Math.random()-.5)*16,(Math.random()-.5)*28),!Dp(Zs))continue;let n=qt(Zs.x,Zs.y,Zs.z);n<t&&(t=n,r.copy(Zs))}return r}function jE(){let r=null,t=-1;for(let e=0;e<6;e++){let n=[JE()],i=le().randomDirection(),s=le(),o=le();i.y*=.18,i.normalize();for(let h=0;h<12;h++){let u=n[n.length-1],d=!1;for(let f of[.6,.35]){for(let m=0;m<80;m++){if(s.randomDirection(),s.y*=.2,s.lengthSq()<1e-4||(s.normalize(),s.dot(i)<f))continue;let x=7+Math.random()*4;if(o.copy(u).addScaledVector(s,x),!(!Dp(o)||!rx(u,o))&&!n.slice(0,-2).some(g=>g.distanceTo(o)<7)){n.push(o.clone()),i.copy(s),d=!0;break}}if(d)break}if(!d)break}let a=!1;if(n.length>=4){let h=n[0],u=n[n.length-1],d=le().subVectors(h,u).normalize();i.dot(d)>.2&&rx(u,h)&&(a=!0)}let c=new yr(n.length>=2?n:[n[0],n[0].clone().add(le().set(4,0,0))],a,"catmullrom",.5),l=(a?200:0)+c.getLength();if(l>t&&(t=l,r=c,Tp=a),a&&c.getLength()>55)break}return r}function Mx(r=Ja){Ur=jE(),mh=Math.max(12,Ur.getLength()),Dr=0,qa=r,Ur.getPointAt(0,Wt.position),Ur.getTangentAt(0,Vi),Vi.y*=.35,Vi.lengthSq()<1e-4&&Vi.set(0,0,-1),Vi.normalize(),Fs.fade(0),tr(1)}function Sx(){en="splash",An=!1,Qa="splash",js=null,Lp(),wn=null,Ka=0,Pe=1,mx(),Fs.fade(0),tr(1),Vn.visible=!1,J.group.visible=!1,Js.visible=!1,gx("hive"),fe.setLevel(Hi.children[0].geometry,4,5),Ce.clear(),Mx(Ja),Ce.spawnScattered(42,["mite","mite","planarian","planarian","ram","brine","brine"]);for(let r of[.07,.16,.28])Ce.spawnNear("brine",Ur.getPointAt(r),7);for(let r of Ce.list)fe.block(r.c,r.def.radius);yn.distance=65,yn.intensity=420,Go.intensity=1.4,tn.fog.density=.026,st("pause").classList.add("hidden"),bx(0),Ce.frustum=Fp.setFromProjectionMatrix(Bp.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse)),Ce.update(.016,vx,!0),si.render(0),Gn(),vt.startMusic(),st("loader")?.classList.add("hidden"),st("splash").classList.remove("hidden","fading-out")}function QE(){en!=="splash"||js!==null||(js=0,st("splash").classList.add("fading-out"))}function bx(r){Dr+=r;let t=Dr*nx,e=Tp?t/mh%1:Math.min(1,t/mh),n=1.8,i=mh/nx;Ur.getPointAt(e,Wt.position),Ur.getTangentAt(e,Fo),Fo.y*=.3,Fo.lengthSq()>1e-4&&(Fo.normalize(),r===0?Vi.copy(Fo):Vi.lerp(Fo,1-Math.exp(-.9*r)).normalize()),ix.copy(Wt.position).addScaledVector(Vi,8),Wt.up.set(0,1,0),Wt.lookAt(ix),sx.crossVectors(Vi,Wt.up).normalize(),xp.copy(Wt.position).addScaledVector(Vi,4.2).addScaledVector(sx,.6),xp.y+=.7,yn.position.copy(xp),yn.intensity=420+25*Math.sin(Dr*1.4),zn.cam.copy(Wt.position),zn.target.set(9999,9999,9999);let s=0,o=0;if(js!==null){if(js+=r,s=Ae.smoothstep(js/ex,0,1),js>=ex){Sh(void 0,Ja);return}}else qa>0?(qa=Math.max(0,qa-r),s=Ae.smoothstep(qa/Ja,0,1)):!Tp&&Dr>=i-n&&(o=Ae.smoothstep((Dr-(i-n))/n,0,1),Dr>=i&&(Mx(1.8),o=1));if(tr(s),Fs.fade(o),Vo.update(r),fe.update(r,()=>!1,999),lx.update(r,Wt.position),Ce.frustum=Fp.setFromProjectionMatrix(Bp.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse)),r>0){Ce.update(r,vx,!0);for(let a of Ce.list)fe.block(a.c,a.def.radius)}Fs.update(r,Wt,Wt.position,null,Wo.on?1:3,ri.domElement.height)}function Sh(r,t=0){Te.run&&J.hp>0&&en==="play"&&Te.log("restart"),en="play",An=!1,js=null,Qe<0&&(st("tut").innerHTML=""),ii=0,st("splash").classList.add("hidden"),st("splash").classList.remove("fading-out"),st("pause").classList.add("hidden"),J.group.visible=!0,Js.visible=!0,yn.distance=30,yn.intensity=100,Go.intensity=.6,tn.fog.density=.045,Te.startRun(),wn=null,Ka=t,Ip=t||$o,J.group.position.set(0,0,0),Fs.fade(0),tr(t>0?1:0),Vn.visible=!1,hs=null,Qs=0,Pe=1,mx(),J.armor=1,xx(r),fx(),Gn(),Qe<0&&Or(`DEPTH ${Pe}  \xB7  FOLLOW THE SCENT, KILL THE NESTS`,3)}var Ti={},Np=new rt,gh=.6,Ex=r=>r<gh?r/gh:.7+.3*Math.exp(-(r-gh)*5),wi=null,Tx=1,tT=new ch(st("veins"));function Up(){let r=innerHeight/up*Pt.uiScale/Sp.uiScale,t=st("veins");document.documentElement.style.setProperty("--px",r+"px"),t.style.width=t.width*r+"px",t.style.height=t.height*r+"px",st("hud-bars").style.left=st("hud-bars").style.bottom=8*r+"px"}Up();var Qs=0,fs=!1,ja=!1;addEventListener("pointerdown",()=>vt.unlock(),{capture:!0});addEventListener("keydown",r=>{if(vt.unlock(),r.code==="Escape"){if(r.repeat)return;if(r.preventDefault(),en==="splash"){An&&(vt.ui("back"),Za());return}if(en!=="play")return;An?dx!=="main"?(vt.ui("back"),Ko("main")):(vt.ui("resume"),Za()):(vt.ui("pause"),Mh("main","pause"));return}en!=="play"||An||(Ti[r.code]=!0,r.code==="Space"&&!r.repeat&&wx(),r.code==="KeyR"&&J.hp<=0&&vh(()=>Sh(void 0,$o)),r.code==="Enter"&&Qe>=0&&Pp())});addEventListener("keyup",r=>{Ti[r.code]=!1,!(en!=="play"||An)&&r.code==="Space"&&Ax()});function wx(){wi===null&&Qs<=0&&J.c.attached&&(wi=0)}function Ax(){if(wi!==null){if(J.hp>0&&J.c.attached){let r=Ex(wi);J.leap(r),vt.leap(r),Qs=Tx*je.jump,Te.add("leaps")}wi=null}}addEventListener("mousemove",r=>Np.set(r.clientX/innerWidth*2-1,-(r.clientY/innerHeight)*2+1));addEventListener("mousedown",r=>{vt.unlock(),!(en!=="play"||An||r.target.closest(".overlay"))&&(r.button===0&&(fs=!0),r.button===2&&(ja=!0))});addEventListener("mouseup",r=>{r.button===0&&(fs=!1),r.button===2&&(ja=!1)});addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{en==="play"&&!An&&(Ne.dist=Math.min(18,Math.max(4,Ne.dist+r.deltaY*.01)))});var Xo=new rt,Ya=new rt,Ha=55,qo=new Map,Yo=null,Rx=0,Cx=r=>Np.set(r.clientX/innerWidth*2-1,-(r.clientY/innerHeight)*2+1),Px=(r,t,e,n)=>{st("stick").style.cssText=`display:block;left:${r}px;top:${t}px`,st("stick-knob").style.transform=`translate(${e}px, ${n}px)`};function eT(){Yo=null,Xo.set(0,0),st("stick").style.display="none",qo.clear(),fs=!1}var bh=ri.domElement;bh.addEventListener("touchstart",r=>{if(r.preventDefault(),!(en!=="play"||An))for(let t of r.changedTouches){if(J.hp<=0){performance.now()-Rx>1e3&&vh(()=>Sh(void 0,$o));continue}Yo===null&&t.clientX<innerWidth*.4?(Yo=t.identifier,Ya.set(t.clientX,t.clientY),Xo.set(0,0),Px(t.clientX,t.clientY,0,0)):(qo.set(t.identifier,{x:t.clientX,y:t.clientY,turning:!1}),Cx(t),fs=!0)}},{passive:!1});bh.addEventListener("touchmove",r=>{r.preventDefault();for(let t of r.changedTouches){if(t.identifier===Yo){let i=t.clientX-Ya.x,s=t.clientY-Ya.y,o=Math.hypot(i,s);o>Ha&&(i*=Ha/o,s*=Ha/o),Xo.set(i/Ha,-s/Ha),Px(Ya.x,Ya.y,i,s);continue}let e=qo.get(t.identifier);if(!e)continue;let n=t.clientX-e.x;!e.turning&&Math.hypot(n,t.clientY-e.y)>14&&(e.turning=!0),e.turning?(Ne.back.applyAxisAngle(Ne.up,-n*.006),e.x=t.clientX,e.y=t.clientY):Cx(t)}fs=[...qo.values()].some(t=>!t.turning)},{passive:!1});var Ix=r=>{for(let t of r.changedTouches)t.identifier===Yo&&(Yo=null,Xo.set(0,0),st("stick").style.display="none"),qo.delete(t.identifier);fs=[...qo.values()].some(t=>!t.turning)};bh.addEventListener("touchend",Ix);bh.addEventListener("touchcancel",Ix);st("m-leap").addEventListener("touchstart",r=>{r.preventDefault(),en==="play"&&!An&&wx()},{passive:!1});st("m-leap").addEventListener("touchend",r=>{r.preventDefault(),en==="play"&&!An&&Ax()});st("m-pause").addEventListener("click",()=>{en==="play"&&!An&&(vt.ui("pause"),Mh("main","pause"))});st("tut").addEventListener("click",()=>{er&&Qe>=0&&Pp()});addEventListener("resize",()=>{Wt.aspect=innerWidth/innerHeight,Wt.updateProjectionMatrix(),ri.setSize(innerWidth,innerHeight),si.setSize(innerWidth,innerHeight),Up()});st("btn-play").onclick=()=>{vt.unlock(),vt.ui("start"),QE(),er&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})};st("btn-splash-controls").onclick=()=>{vt.unlock(),vt.ui("click"),Mh("controls","splash")};st("btn-splash-settings").onclick=()=>{vt.unlock(),vt.ui("click"),Mh("settings","splash")};st("btn-resume").onclick=()=>{vt.ui("resume"),Za()};st("btn-controls").onclick=()=>{vt.ui("click"),Ko("controls")};st("btn-settings").onclick=()=>{vt.ui("click"),Ko("settings")};st("btn-restart").onclick=()=>{vt.ui("start"),vh(()=>Sh(void 0,$o))};st("btn-title").onclick=()=>{vt.ui("back"),vh(Sx)};st("btn-controls-back").onclick=()=>{vt.ui("back"),Qa==="splash"?Za():Ko("main")};st("btn-settings-back").onclick=()=>{vt.ui("back"),Qa==="splash"?Za():Ko("main")};st("opt-fps").onclick=()=>{Pt.fps=!Pt.fps,vt.ui(Pt.fps?"toggleOn":"toggleOff"),Gn()};st("opt-ps1").onclick=()=>{Pt.ps1=!Pt.ps1,vt.ui(Pt.ps1?"toggleOn":"toggleOff"),Gn()};st("opt-hud").onclick=()=>{Pt.hud=!Pt.hud,vt.ui(Pt.hud?"toggleOn":"toggleOff"),Gn()};st("opt-map").onclick=()=>{Pt.map=!Pt.map,vt.ui(Pt.map?"toggleOn":"toggleOff"),Gn()};st("opt-stats").onclick=()=>{Pt.stats=!Pt.stats,vt.ui(Pt.stats?"toggleOn":"toggleOff"),Gn()};st("btn-export-stats").onclick=()=>{vt.ui("click"),Te.download()};st("opt-uiscale").oninput=r=>{Pt.uiScale=parseFloat(r.target.value),Gn(),vt.ui("slider")};st("opt-mapsize").oninput=r=>{Pt.mapSize=parseInt(r.target.value,10),Gn(),vt.ui("slider")};st("opt-textsize").oninput=r=>{Pt.textScale=parseFloat(r.target.value),Gn(),vt.ui("slider")};st("opt-sfxvol").oninput=r=>{Pt.sfxVol=parseFloat(r.target.value),Gn(),vt.ui("slider")};st("opt-musicvol").oninput=r=>{Pt.musicVol=parseFloat(r.target.value),Gn(),vt.ui("slider")};for(let r of document.querySelectorAll(".menu-btn, .toggle-btn, .small-btn"))r.addEventListener("pointerenter",()=>vt.uiHover());var Ne={up:new T(0,1,0),back:new T(0,0,-1),dist:6.5},us=le(),Va=le(),Ga=le(),dh=!0,_p=0,fh=0,Bo=0,Wa=0,zo=0;function Op(r,t){let e=J.vis.pos;zs(Ne.up,J.vis.up,t?1:1-Math.exp(-6*r),Ne.back),Ne.back.addScaledVector(Ne.up,-Ne.back.dot(Ne.up)).normalize();let n=(Ti.KeyQ?1:0)-(Ti.KeyE?1:0);if(n&&Ne.back.applyAxisAngle(Ne.up,n*2*r),t)Va.copy(e),Bo=Wa=zo=0,dh=J.c.attached,fh=J.c.pos.y,_p=0;else{let s=J.c.attached;if(!s)fh=dh?Math.max(J.c.pos.y,J.apex):Math.max(fh,J.c.pos.y),_p=J.c.vel.y;else if(!dh){let c=fh-J.c.pos.y,l=-_p,h=Ae.clamp(Math.max((c-3.2)/10,(l-9)/14),0,1);vt.land(Math.max(c,l*.4),J.vis.pos,Jn(J.c.ground)),h>.05&&(Wa-=h*9.5,zo=Math.max(zo,h*.28))}dh=s;let o=-110*Bo-16*Wa;Wa+=o*r,Bo+=Wa*r,zo*=Math.exp(-9*r);let a=s?15:6.2;Va.lerp(e,1-Math.exp(-a*r))}us.copy(e).addScaledVector(Ne.up,Ne.dist*.8+Bo).addScaledVector(Ne.back,Ne.dist*.6);let i=J.c.attached||t?8.5:5.5;if(t?Wt.position.copy(us):Wt.position.lerp(us,1-Math.exp(-i*r)),!t&&zo>.003&&(_h.randomDirection().multiplyScalar(zo),Wt.position.add(_h)),Wt.up.copy(Ne.up),Wt.lookAt(us.copy(Va).addScaledVector(Ne.up,Bo*.45)),!t){Wt.updateMatrixWorld(),Ga.copy(e).applyMatrix4(Wt.matrixWorldInverse);let s=Math.tan(Ae.degToRad(Wt.fov*.5))*Math.max(.5,-Ga.z),o=s*Wt.aspect,a=Ga.z>=-.5?2:Math.max(Math.abs(Ga.x)/o,Math.abs(Ga.y)/s);if(a>.55){let c=Ae.smoothstep(a,.55,.85),l=Math.max(1-Math.exp(-(10+38*c)*r),a>.82?Math.min(1,(a-.82)/Math.max(.15,a)):0);Va.lerp(e,l),Wt.lookAt(us.copy(Va).addScaledVector(Ne.up,Bo*.45))}}}var ox=new ml,nT=new ui,Ho=le(),ph=le(),yp=le(),vp=le(),Nr=null;function iT(){ox.setFromCamera(Np,Wt);let r=ox.ray,t=Je(r.origin,r.direction,60,Rl);Nr=Ce.pick(r,Ho,t>0?t:60),!Nr&&(t>0?Ho.copy(r.origin).addScaledVector(r.direction,t):r.intersectPlane(nT.setFromNormalAndCoplanarPoint(J.c.up,J.c.pos),Ho)||Ho.copy(J.c.pos).addScaledVector(J.c.fwd,3))}for(let r of["damage","hurt"]){let t=J[r].bind(J);J[r]=e=>{let n=J.hp;t(e*(1+.06*(Pe-1))),J.hp<n&&r==="damage"&&vt.hurt(),Te.add("dmgTaken",Math.max(0,n-J.hp))}}var Mp={extend:"stab",swipe:"swipe",plunge:"plunge"},yh=le(),ax="idle",cx=0,Fp=new gr,Bp=new Lt,sT=0,rT=new Eo;function Lx(){requestAnimationFrame(Lx);let r=rT.getDelta(),t=Math.min(r,.05);if(mp++,hh+=r,hh>=.25&&(Pt.fps&&(st("fps").textContent=`${Math.round(mp/hh)} FPS`),mp=0,hh=0),vt.setListener(en==="splash"?Wt.position:J.vis.pos,vp.set(1,0,0).applyQuaternion(Wt.quaternion)),vt.tick(t),ko){if(tr(Ae.smoothstep((ko.t+=t)/tx,0,1)),ko.t>=tx){let{then:a}=ko;ko=null,a()}si.render(0);return}if(en==="splash"){bx(t),si.render(t);return}if(An){si.render(0);return}if(wn)KE(t);else if(J.hp>0){iT();let a=J.c.up;yp.copy(Ne.back).negate().addScaledVector(a,Ne.back.dot(a)).normalize(),vp.crossVectors(yp,a),ph.set(0,0,0).addScaledVector(yp,(Ti.KeyW?1:0)-(Ti.KeyS?1:0)+Xo.y).addScaledVector(vp,(Ti.KeyD?1:0)-(Ti.KeyA?1:0)+Xo.x),ph.lengthSq()>1&&ph.normalize(),hs&&(Ep-=t)<=0&&(hs=null),J.speedMul=(hs==="speed"?1.6:1)*je.speed,J.poisoned=hs==="poison"||je.venom;let c=Math.min(100-J.hp,((hs==="regen"?4:0)+je.regen)*t);J.hp+=c,Te.add("healed",c),J.update(t,ph,Ho,fs,(l,h,u=1,d=!1)=>{u+=je.dmg;let f=h.size;if(j0(Ce.hitTest(l,h,J.c.pos,J.poisoned,u,d,d?Nr:null)),Qe<0&&(!d||!h.size)){let m=fe.hitTest(l,h,u);m&&(fe.list.length||Ce.seizeAll(),!fe.list.length&&fe.burrow&&vt.burrow(fe.burrow.p)),m&&Or(fe.list.length?`NEST DESTROYED \xB7 ${fe.list.length} LEFT`:Pe===1?"THE HIVE IS DEAD \xB7 FIND THE BURROW":"THE HIVE IS DEAD",2.5)}if(!d||!h.size){let m=Vo.hitTest(l,h);m&&(zE(m),Te.add("crystals"),Te.power(m))}!f&&h.size&&Te.add("landed")},ja),j0(Ce.healOwed),Ce.healOwed=0,Ce.update(t,J,Qe>=0),fe.block(J.c,.5);for(let l of Ce.list)fe.block(l.c,l.def.radius);Qe<0&&fe.update(t,l=>Ce.list.length<(Pe===1?7:Math.min(18,6+2*(Pe-1)))&&Ce.spawnAt(XE(),l.p,l.n,l)&&(Te.add("hatched"),!0),WE()),J.st!==ax&&Mp[J.st]&&(Te.strike(Mp[J.st]),vt[Mp[J.st]]?.()),ax=J.st,Qe<0&&Te.tick(t,J,Ce.list,J.vis.pos.distanceTo(yh)),yh.copy(J.vis.pos),fe.inBurrow(J.c.pos)&&$E()}else J.dead||(Or(`YOU DIED  \xB7  ${er?"TAP":"R"} TO RESTART`,1/0),J.die(),vt.death(),Te.log("death"),Rx=performance.now()),J.ragdoll(t),Ce.update(t,J);wn||Op(t);let e=fe.burrow?.open<1&&!wn?fe.burrow:null;e&&(Math.random()<t*30&&Ce.rubble(e.p,e.n,1,1.2),_h.randomDirection().multiplyScalar(.15*(1-e.open)*Math.max(0,1-Wt.position.distanceTo(e.p)/45)),Wt.position.add(_h)),Ka>0?tr(Ae.smoothstep((Ka-=t)/Ip,0,1)):wn||tr(0),lx.update(t,J.vis.pos),Vo.update(t),Qe<0&&!wn&&J.hp>0?Ti.KeyT?(ii+=t,ii>=3?qE():ii>.15&&(st("tut").innerHTML=`<small>HOLD T FOR TUTORIAL \xB7 ${Math.ceil(3-ii)}</small>`)):ii>0&&(ii=0,st("tut").innerHTML=""):ii=0,YE(t),Ce.frustum=Fp.setFromProjectionMatrix(Bp.multiplyMatrices(Wt.projectionMatrix,Wt.matrixWorldInverse)),zn.cam.copy(Wt.position),zn.target.copy(J.vis.pos).add(J.group.position),wn||yn.position.copy(J.vis.pos).add(J.group.position).addScaledVector(J.vis.up,2.5).addScaledVector(Ne.back,1.2);let n=!Nr||Ce.canReach(Nr,J.c.pos),i=fs||ja||J.st!=="idle"&&J.st!=="retract";Js.position.copy(Ho),Js.scale.setScalar(Nr?!n&&i?1.35:n?1.25:1.15:1),Js.material.color.setHex(Nr?n?16771152:i?16723482:16745508:14221152),Js.lookAt(Wt.position),(hx-=t)<=0&&(st("msg").textContent=""),(Ap-=t)<=0&&(st("tip").textContent=""),wi!==null&&(wi+=t),Qs=Math.max(0,Qs-t),tT.update(t,J.hp,wi!==null?{charge:Ex(wi),sweet:Math.abs(wi-gh)<.08}:Qs>0?{cool:Math.min(1,Qs/(Tx*je.jump))}:null,hs?{frac:Ep/px,color:Ks[hs].color}:null),bp-=t;let s=fe.list.length?`${fe.list.length} ${fe.list.length===1?"NEST":"NESTS"} LEFT`:"BURROW OPEN";st("hud-depth").textContent!==`DEPTH ${Pe}`&&(st("hud-depth").textContent=`DEPTH ${Pe}`),st("hud-nests").textContent!==s&&(st("hud-nests").textContent=s,st("hud-nests").classList.toggle("open",!fe.list.length));let o=J.hp>0&&!wn&&(Qe<0||Qe===ds.length-1);Fs.update(t,Wt,J.vis.pos,o?fe.target(J.vis.pos):null,Wo.on?1:3,ri.domElement.height),Te.show&&(cx-=t)<=0&&(cx=.25,st("stats").textContent=Te.panel()),si.render(t),Pt.hud&&Pt.map&&++sT%2&&wp.update(J.vis.pos,Wt,Ce.list,Vo.list,fe.burrow?[fe.burrow.p]:fe.list.map(a=>a.p))}async function oT(){try{let r=new Image;r.src="art/ui_placeholders.svg",await r.decode();let t=(i,s,o,a,c=.26)=>{let l=Math.max(8,Math.round(o*c)),h=Math.max(4,Math.round(a*c)),u=document.createElement("canvas");u.width=l,u.height=h;let d=u.getContext("2d");d.drawImage(r,i,s,o,a,0,0,l,h);let f=d.getImageData(0,0,l,h),m=f.data;for(let x=0;x<m.length;x+=4)m[x+3]=m[x+3]>75?Math.max(m[x+3],220):0;return d.putImageData(f,0,0),u.toDataURL("image/png")},e=document.documentElement.style;st("img-crest").src=t(40,40,520,140,.25);let n=t(620,230,360,32,.25);for(let i of document.querySelectorAll(".ui-divider"))i.src=n;e.setProperty("--ui-panel",`url("${t(40,210,520,340,.25)}")`),e.setProperty("--ui-btn",`url("${t(620,40,360,72,.25)}")`),e.setProperty("--ui-btn-hover",`url("${t(620,130,360,72,.25)}")`)}catch{}}async function aT(){try{await Promise.race([Promise.all([document.fonts.ready,document.fonts.load("400 16px 'Silkscreen'"),document.fonts.load("700 16px 'Silkscreen'")]),new Promise(r=>setTimeout(r,2500))])}catch{}}await Promise.all([Qg(),aT(),oT()]);xn.player&&J.useModel(xn.player);O0();Gn();{let r=Ce.warmup(le(0,0,0));Vn.position.set(0,0,0),Vn.visible=!0,si.render(0);for(let t of r)tn.remove(t);Vn.visible=!1}Sx();Lx();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
