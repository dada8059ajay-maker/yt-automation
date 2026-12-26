import{U as Gt,c as jr,N as Wt,S as sn,C as Ve,M as Vt,R as Yr,e as tt,w as ze,V as St,l as Ci,F as Jr,a as ja,W as Pi,b as kt,d as Je,L as en,H as zt,D as Bt,B as Mt,f as cn,g as Be,p as Zr,h as Di,i as Qr,j as $r,A as _n,O as eo,k as to,m as no,n as io,o as ao,q as ro,r as oo,s as so,t as co,u as lo,v as fo,x as uo,y as po,z as ho,Z as mo,E as Ya,G as Gn,I as Bn,J as Ja,K as Et,P as ri,Q as Dn,T as vt,X as go,Y as _o,_ as Za,$ as bo,a0 as Qa,a1 as vo,a2 as $a,a3 as So,a4 as Ge,a5 as Eo,a6 as xo,a7 as Mo,a8 as ln,a9 as mt,aa as An,ab as Mn,ac as Yt,ad as Nn,ae as To,af as rn,ag as Sn,ah as fn,ai as Rn,aj as Ht,ak as dn,al as er,am as tn,an as Ni,ao as Ro,ap as tr,aq as qt,ar as un,as as qe,at as Ao,au as Un,av as wo,aw as qn,ax as jt,ay as Lo,az as Co,aA as nr,aB as an,aC as ir,aD as ar,aE as rr,aF as Hn,aG as or,aH as sr,aI as Po,aJ as Do,aK as No,aL as Uo,aM as Io,aN as yo,aO as Fo,aP as Oo,aQ as Ui,aR as Go,aS as In,aT as Bo,aU as Ii,aV as yi,aW as Fi,aX as Ho,aY as Oi,aZ as ko,a_ as mi,a$ as oi,b0 as cr,b1 as lr,b2 as fr,b3 as gi,b4 as dr,b5 as Vo,b6 as Wo,b7 as zo,b8 as Ko,b9 as ur,ba as Xo,bb as qo,bc as jo,bd as jn,be as Yn,bf as Jn,bg as Zn,bh as Gi,bi as Bi,bj as Hi,bk as ki,bl as Vi,bm as Wi,bn as zi,bo as Ki,bp as Xi,bq as si,br as qi,bs as ji,bt as Yi,bu as Ji,bv as Zi,bw as Qi,bx as $i,by as ea,bz as ta,bA as na,bB as ia,bC as aa,bD as ra,bE as oa,bF as sa,bG as ca,bH as la,bI as fa,bJ as da,bK as ua,bL as ci,bM as pa,bN as pr,bO as ha,bP as hr,bQ as Yo,bR as Jo,bS as ma,bT as bt,bU as Zo,bV as mr,bW as gr,bX as _r,bY as br,bZ as vr,b_ as Sr,b$ as Er,c0 as yn,c1 as Fn,c2 as Nt,c3 as pn,c4 as nn,c5 as li,c6 as Qo,c7 as $o,c8 as es,c9 as ts,ca as ns,cb as fi,cc as is,cd as as,ce as rs,cf as os,cg as di,ch as xr,ci as ss,cj as Tn,ck as Mr,cl as Ut,cm as cs,cn as ls,co as fs,cp as ds,cq as Tr,cr as ga,cs as Rr,ct as us,cu as ps,cv as hs,cw as ms,cx as gs,cy as Qn,cz as _s,cA as Ar,cB as En,cC as bs,cD as vs,cE as Ss,cF as Es,cG as xs,cH as Ms,cI as $n,cJ as Ts,cK as Rs,cL as As,cM as ws,cN as Ls,cO as wr,cP as _a,cQ as ba,cR as va,cS as Cs,cT as Ps,cU as Ds}from"./three_core_CRlM1sCj.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lr(){let e=null,n=!1,t=null,i=null;function a(r,o){i=e.requestAnimationFrame(a),t(r,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Ns(e){const n=new WeakMap;function t(c,h){const m=c.array,_=c.usage,g=m.byteLength,v=e.createBuffer();e.bindBuffer(h,v),e.bufferData(h,m,_),c.onUploadCallback();let M;if(m instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array!="undefined"&&m instanceof Float16Array)M=e.HALF_FLOAT;else if(m instanceof Uint16Array)M=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=e.SHORT;else if(m instanceof Uint32Array)M=e.UNSIGNED_INT;else if(m instanceof Int32Array)M=e.INT;else if(m instanceof Int8Array)M=e.BYTE;else if(m instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,h,m){const _=h.array,g=h.updateRanges;if(e.bindBuffer(m,c),g.length===0)e.bufferSubData(m,0,_);else{g.sort(a);let v=0;for(let M=1;M<g.length;M++){const D=g[v],p=g[M];p.start<=D.start+D.count+1?D.count=Math.max(D.count,p.start+p.count-D.start):(++v,g[v]=p)}g.length=v+1;for(let M=0,D=g.length;M<D;M++){const p=g[M];e.bufferSubData(m,p.start*_.BYTES_PER_ELEMENT,_,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(e.deleteBuffer(h.buffer),n.delete(c))}function u(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const _=n.get(c);(!_||_.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const m=n.get(c);if(m===void 0)n.set(c,t(c,h));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,c,h),m.version=c.version}}return{get:r,remove:o,update:u}}var Us=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Is=`#ifdef USE_ALPHAHASH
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
#endif`,ys=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bs=`#ifdef USE_AOMAP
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
#endif`,Hs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ks=`#ifdef USE_BATCHING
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
#endif`,Vs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ws=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ks=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xs=`#ifdef USE_IRIDESCENCE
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
#endif`,qs=`#ifdef USE_BUMPMAP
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
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ys=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$s=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nc=`#define PI 3.141592653589793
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
} // validated`,ic=`vec3 transformedNormal = objectNormal;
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
#endif`,ac=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cc="gl_FragColor = linearToOutputTexel( gl_FragColor );",lc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fc=`#ifdef USE_ENVMAP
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
#endif`,dc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hc=`#ifdef USE_ENVMAP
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
#endif`,mc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_c=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vc=`#ifdef USE_GRADIENTMAP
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
}`,Sc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ec=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tc=`#ifdef USE_ANISOTROPY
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
#endif`,Rc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cc=`PhysicalMaterial material;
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
#endif`,Pc=`uniform sampler2D dfgLUT;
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
}`,Dc=`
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
#endif`,Nc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ic=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vc=`#if defined( USE_POINTS_UV )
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
#endif`,Wc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xc=`#if defined( USE_MORPHCOLORS )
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
#endif`,qc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jc=`#ifdef USE_MORPHTARGETS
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
#endif`,Yc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,el=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tl=`#ifdef USE_NORMALMAP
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
#endif`,nl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,il=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,al=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ol=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ll=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ul=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ml=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_l=`float getShadowMask() {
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
}`,bl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vl=`#ifdef USE_SKINNING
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
#endif`,Sl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,El=`#ifdef USE_SKINNING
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
#endif`,xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ml=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Al=`#ifdef USE_TRANSMISSION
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
#endif`,wl=`#ifdef USE_TRANSMISSION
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
#endif`,Ll=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ul=`uniform sampler2D t2D;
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
}`,Il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yl=`uniform float backgroundBlurriness;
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
}`,Fl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ol=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gl=`#include <common>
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
}`,Bl=`#if DEPTH_PACKING == 3200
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
}`,Hl=`#define DISTANCE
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
}`,kl=`#define DISTANCE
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
}`,Vl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zl=`uniform float scale;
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
}`,Kl=`uniform vec3 diffuse;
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
}`,Xl=`#include <common>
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
}`,ql=`uniform vec3 diffuse;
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
}`,jl=`#define LAMBERT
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
}`,Yl=`#define LAMBERT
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
}`,Jl=`#define MATCAP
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
}`,Zl=`#define MATCAP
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
}`,Ql=`#define NORMAL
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
}`,$l=`#define NORMAL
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
}`,ef=`#define PHONG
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
}`,tf=`#define PHONG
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
}`,nf=`#define STANDARD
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
}`,af=`#define STANDARD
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
}`,rf=`#define TOON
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
}`,of=`#define TOON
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
}`,sf=`uniform float size;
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
}`,cf=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,ff=`uniform vec3 color;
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
}`,df=`uniform float rotation;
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
}`,uf=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Us,alphahash_pars_fragment:Is,alphamap_fragment:ys,alphamap_pars_fragment:Fs,alphatest_fragment:Os,alphatest_pars_fragment:Gs,aomap_fragment:Bs,aomap_pars_fragment:Hs,batching_pars_vertex:ks,batching_vertex:Vs,begin_vertex:Ws,beginnormal_vertex:zs,bsdfs:Ks,iridescence_fragment:Xs,bumpmap_pars_fragment:qs,clipping_planes_fragment:js,clipping_planes_pars_fragment:Ys,clipping_planes_pars_vertex:Js,clipping_planes_vertex:Zs,color_fragment:Qs,color_pars_fragment:$s,color_pars_vertex:ec,color_vertex:tc,common:nc,defaultnormal_vertex:ic,displacementmap_pars_vertex:ac,displacementmap_vertex:rc,emissivemap_fragment:oc,emissivemap_pars_fragment:sc,colorspace_fragment:cc,colorspace_pars_fragment:lc,envmap_fragment:fc,envmap_common_pars_fragment:dc,envmap_pars_fragment:uc,envmap_pars_vertex:pc,envmap_physical_pars_fragment:Tc,envmap_vertex:hc,fog_vertex:mc,fog_pars_vertex:gc,fog_fragment:_c,fog_pars_fragment:bc,gradientmap_pars_fragment:vc,lightmap_pars_fragment:Sc,lights_lambert_fragment:Ec,lights_lambert_pars_fragment:xc,lights_pars_begin:Mc,lights_toon_fragment:Rc,lights_toon_pars_fragment:Ac,lights_phong_fragment:wc,lights_phong_pars_fragment:Lc,lights_physical_fragment:Cc,lights_physical_pars_fragment:Pc,lights_fragment_begin:Dc,lights_fragment_maps:Nc,lights_fragment_end:Uc,lightprobes_pars_fragment:Ic,logdepthbuf_fragment:yc,logdepthbuf_pars_fragment:Fc,logdepthbuf_pars_vertex:Oc,logdepthbuf_vertex:Gc,map_fragment:Bc,map_pars_fragment:Hc,map_particle_fragment:kc,map_particle_pars_fragment:Vc,metalnessmap_fragment:Wc,metalnessmap_pars_fragment:zc,morphinstance_vertex:Kc,morphcolor_vertex:Xc,morphnormal_vertex:qc,morphtarget_pars_vertex:jc,morphtarget_vertex:Yc,normal_fragment_begin:Jc,normal_fragment_maps:Zc,normal_pars_fragment:Qc,normal_pars_vertex:$c,normal_vertex:el,normalmap_pars_fragment:tl,clearcoat_normal_fragment_begin:nl,clearcoat_normal_fragment_maps:il,clearcoat_pars_fragment:al,iridescence_pars_fragment:rl,opaque_fragment:ol,packing:sl,premultiplied_alpha_fragment:cl,project_vertex:ll,dithering_fragment:fl,dithering_pars_fragment:dl,roughnessmap_fragment:ul,roughnessmap_pars_fragment:pl,shadowmap_pars_fragment:hl,shadowmap_pars_vertex:ml,shadowmap_vertex:gl,shadowmask_pars_fragment:_l,skinbase_vertex:bl,skinning_pars_vertex:vl,skinning_vertex:Sl,skinnormal_vertex:El,specularmap_fragment:xl,specularmap_pars_fragment:Ml,tonemapping_fragment:Tl,tonemapping_pars_fragment:Rl,transmission_fragment:Al,transmission_pars_fragment:wl,uv_pars_fragment:Ll,uv_pars_vertex:Cl,uv_vertex:Pl,worldpos_vertex:Dl,background_vert:Nl,background_frag:Ul,backgroundCube_vert:Il,backgroundCube_frag:yl,cube_vert:Fl,cube_frag:Ol,depth_vert:Gl,depth_frag:Bl,distance_vert:Hl,distance_frag:kl,equirect_vert:Vl,equirect_frag:Wl,linedashed_vert:zl,linedashed_frag:Kl,meshbasic_vert:Xl,meshbasic_frag:ql,meshlambert_vert:jl,meshlambert_frag:Yl,meshmatcap_vert:Jl,meshmatcap_frag:Zl,meshnormal_vert:Ql,meshnormal_frag:$l,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:af,meshtoon_vert:rf,meshtoon_frag:of,points_vert:sf,points_frag:cf,shadow_vert:lf,shadow_frag:ff,sprite_vert:df,sprite_frag:uf};class _i extends kt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new fr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new mi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:oi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mt,blending:rn});r.uniforms.tEquirect.value=t;const o=new Yt(a,r),u=t.minFilter;return t.minFilter===en&&(t.minFilter=Et),new gi(1,10,this).update(n,o),t.minFilter=u,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}class Cr{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new gi(1,10,null),this._boxMesh=new Yt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===pn||n.mapping===nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sa(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=n,r.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),r.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sa(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function kn(e,n,t){return new _i(e,{minFilter:en,generateMipmaps:n,type:zt,colorSpace:Nt,depthBuffer:t})}function hn(e,n,t){return new ln({name:e,uniforms:n,vertexShader:Ne.cube_vert,fragmentShader:t,side:Mt,blending:rn,depthTest:!1,depthWrite:!1})}function Sa(e){return hn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ea(e){return hn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const pf=256,xa=256,hf=512;class mf{constructor(n){this._cubeMapGenerator=new Cr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,o=Math.min(Math.max(li(6/r),16),pf),u=Math.min(2*o,xa),c=2/u,h=2/o,m=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=kn(o,!1,!1),i.texture.minFilter=Et);const _=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=gf());const g=this._blurMaterial.uniforms;return g.envMap.value=_.texture,g.falloff.value=-.5/(m*m),g.level.value=Math.log2(_.width/u),g.sourceSize.value=u,g.radius.value=o>16?Math.ceil(4*m/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,a=n.mapping===pn||n.mapping===nn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(li(a),xa),hf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kn(r,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function gf(){return hn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const de={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ot={basic:{uniforms:bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:bt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:bt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:bt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:bt([de.points,de.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:bt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:bt([de.common,de.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:bt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:bt([de.sprite,de.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:bt([de.common,de.displacementmap,{referencePosition:{value:new Be},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:bt([de.lights,de.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Ot.physical={uniforms:bt([Ot.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const Cn={r:0,b:0,g:0},_f=new Vt,Pr=new Ge;Pr.set(-1,0,0,0,1,0,0,0,1);function bf(e,n,t,i,a,r){const o=new Ve(0);let u=a===!0?0:1,c,h,m=null,_=0,g=null,v=new WeakMap,M=null;function D(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){const s=E.mapping;(s===pn||s===nn||s===yn||s===Fn)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(A):E=n.get(E)}return E}function p(A){const E=A.background;let s=v.get(A);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},v.set(A,s));const S=A.backgroundBlurriness;if(s.texture!==E||s.version!==E.pmremVersion||s.blurriness!==S){const G=E.image;if(!(G&&(E.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;M===null&&(M=new mf(e)),s.renderTarget=M.fromTexture(E,S,s.renderTarget),s.texture!==E&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),E.addEventListener("dispose",s.onTextureDispose),s.texture=E),s.version=E.pmremVersion,s.blurriness=S}return s.renderTarget.texture}function l(A){let E=!1;const s=D(A);s===null?L(o,u):s&&s.isColor&&(L(s,1),E=!0);const S=e.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(A,E){const s=D(E);s&&s.isCubeTexture?(h===void 0&&(h=new Yt(new mi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:oi(Ot.backgroundCube.uniforms),vertexShader:Ot.backgroundCube.vertexShader,fragmentShader:Ot.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,G,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=s,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(E.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Pr),h.material.toneMapped=Je.getTransfer(s.colorSpace)!==qe,(m!==s||_!==s.version||g!==e.toneMapping)&&(h.material.needsUpdate=!0,m=s,_=s.version,g=e.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):s&&s.isTexture&&(c===void 0&&(c=new Yt(new cr(2,2),new ln({name:"BackgroundMaterial",uniforms:oi(Ot.background.uniforms),vertexShader:Ot.background.vertexShader,fragmentShader:Ot.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=s,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Je.getTransfer(s.colorSpace)!==qe,s.matrixAutoUpdate===!0&&s.updateMatrix(),c.material.uniforms.uvTransform.value.copy(s.matrix),(m!==s||_!==s.version||g!==e.toneMapping)&&(c.material.needsUpdate=!0,m=s,_=s.version,g=e.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function L(A,E){A.getRGB(Cn,lr(e)),t.buffers.color.setClear(Cn.r,Cn.g,Cn.b,E,r)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),u=E,L(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,L(o,u)},render:l,addToRenderList:x,dispose:R}}function vf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=g(null);let r=a,o=!1;function u(O,X,I,W,Q){let Z=!1;const H=_(O,W,I,X);r!==H&&(r=H,h(r.object)),Z=v(O,W,I,Q),Z&&M(O,W,I,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,R(O,X,I,W),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function c(){return e.createVertexArray()}function h(O){return e.bindVertexArray(O)}function m(O){return e.deleteVertexArray(O)}function _(O,X,I,W){const Q=W.wireframe===!0;let Z=i[X.id];Z===void 0&&(Z={},i[X.id]=Z);const H=O.isInstancedMesh===!0?O.id:0;let $=Z[H];$===void 0&&($={},Z[H]=$);let q=$[I.id];q===void 0&&(q={},$[I.id]=q);let te=q[Q];return te===void 0&&(te=g(c()),q[Q]=te),te}function g(O){const X=[],I=[],W=[];for(let Q=0;Q<t;Q++)X[Q]=0,I[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:I,attributeDivisors:W,object:O,attributes:{},index:null}}function v(O,X,I,W){const Q=r.attributes,Z=X.attributes;let H=0;const $=I.getAttributes();for(const q in $)if($[q].location>=0){const Ee=Q[q];let xe=Z[q];if(xe===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),Ee===void 0||Ee.attribute!==xe||xe&&Ee.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==W}function M(O,X,I,W){const Q={},Z=X.attributes;let H=0;const $=I.getAttributes();for(const q in $)if($[q].location>=0){let Ee=Z[q];Ee===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Ee=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Ee=O.instanceColor));const xe={};xe.attribute=Ee,Ee&&Ee.data&&(xe.data=Ee.data),Q[q]=xe,H++}r.attributes=Q,r.attributesNum=H,r.index=W}function D(){const O=r.newAttributes;for(let X=0,I=O.length;X<I;X++)O[X]=0}function p(O){l(O,0)}function l(O,X){const I=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;I[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),Q[O]!==X&&(e.vertexAttribDivisor(O,X),Q[O]=X)}function x(){const O=r.newAttributes,X=r.enabledAttributes;for(let I=0,W=X.length;I<W;I++)X[I]!==O[I]&&(e.disableVertexAttribArray(I),X[I]=0)}function L(O,X,I,W,Q,Z,H){H===!0?e.vertexAttribIPointer(O,X,I,Q,Z):e.vertexAttribPointer(O,X,I,W,Q,Z)}function R(O,X,I,W){D();const Q=W.attributes,Z=I.getAttributes(),H=X.defaultAttributeValues;for(const $ in Z){const q=Z[$];if(q.location>=0){let te=Q[$];if(te===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){const Ee=te.normalized,xe=te.itemSize,We=n.get(te);if(We===void 0)continue;const K=We.buffer,pe=We.type,be=We.bytesPerElement,Ae=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===ur;if(te.isInterleavedBufferAttribute){const he=te.data,ye=he.isInterleavedBuffer===!0?he.stride:he.itemSize,_t=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)l(q.location+Le,he.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Le=0;Le<q.locationSize;Le++)L(q.location+Le,xe/q.locationSize,pe,Ee,ye*be,(_t+xe/q.locationSize*Le)*be,Ae)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)l(q.location+he,te.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<q.locationSize;he++)p(q.location+he);e.bindBuffer(e.ARRAY_BUFFER,K);for(let he=0;he<q.locationSize;he++)L(q.location+he,xe/q.locationSize,pe,Ee,xe*be,xe/q.locationSize*he*be,Ae)}}else if(H!==void 0){const Ee=H[$];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(q.location,Ee);break;case 3:e.vertexAttrib3fv(q.location,Ee);break;case 4:e.vertexAttrib4fv(q.location,Ee);break;default:e.vertexAttrib1fv(q.location,Ee)}}}}x()}function A(){G();for(const O in i){const X=i[O];for(const I in X){const W=X[I];for(const Q in W){const Z=W[Q];for(const H in Z)m(Z[H].object),delete Z[H];delete W[Q]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;const X=i[O.id];for(const I in X){const W=X[I];for(const Q in W){const Z=W[Q];for(const H in Z)m(Z[H].object),delete Z[H];delete W[Q]}}delete i[O.id]}function s(O){for(const X in i){const I=i[X];for(const W in I){const Q=I[W];if(Q[O.id]===void 0)continue;const Z=Q[O.id];for(const H in Z)m(Z[H].object),delete Z[H];delete Q[O.id]}}}function S(O){for(const X in i){const I=i[X],W=O.isInstancedMesh===!0?O.id:0,Q=I[W];if(Q!==void 0){for(const Z in Q){const H=Q[Z];for(const $ in H)m(H[$].object),delete H[$];delete Q[Z]}delete I[W],Object.keys(I).length===0&&delete i[X]}}}function G(){P(),o=!0,r!==a&&(r=a,h(r.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:G,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:s,initAttributes:D,enableAttribute:p,disableUnusedAttributes:x}}function Sf(e,n,t){let i;function a(c){i=c}function r(c,h){e.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,m){m!==0&&(e.drawArraysInstanced(i,c,h,m),t.update(h,i,m))}function u(c,h,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,m);let g=0;for(let v=0;v<m;v++)g+=h[v];t.update(g,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=u}function Ef(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(s){return!(s!==jt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(s){const S=s===zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==Gt&&s!==Ht&&!S&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=c(h);m!==h&&(ze("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const _=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:M,maxTextureSize:D,maxCubemapSize:p,maxAttributes:l,maxVertexUniforms:x,maxVaryings:L,maxFragmentUniforms:R,maxSamples:A,samples:E}}function xf(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new Eo,u=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const v=_.length!==0||g||i!==0||a;return a=g,i=_.length,v},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,v){const M=_.clippingPlanes,D=_.clipIntersection,p=_.clipShadows,l=e.get(_);if(!a||M===null||M.length===0||r&&!p)r?m(null):h();else{const x=r?0:i,L=x*4;let R=l.clippingState||null;c.value=R,R=m(M,g,L,v);for(let A=0;A!==L;++A)R[A]=t[A];l.clippingState=R,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(_,g,v,M){const D=_!==null?_.length:0;let p=null;if(D!==0){if(p=c.value,M!==!0||p===null){const l=v+D*4,x=g.matrixWorldInverse;u.getNormalMatrix(x),(p===null||p.length<l)&&(p=new Float32Array(l));for(let L=0,R=v;L!==D;++L,R+=4)o.copy(_[L]).applyMatrix4(x,u),o.normal.toArray(p,R),p[R+3]=o.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,p}}const Ma=256,Mf=3,Tf=20,Dr=256,Nr=16,Rf=3,Af=new Be,wf=new Ve;class Vn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:u=Af}=r,c=this._renderer;this._setSize(o);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const _=c.autoClear,g=c.autoClearColor,v=c.autoClearDepth,M=c.autoClearStencil,D=n.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,D===null&&(n.background=c.getClearColor(wf));const p=new gi(i,a,m);return p.position.copy(u),p.update(c,n),c.autoClear=_,c.autoClearColor=g,c.autoClearDepth=v,c.autoClearStencil=M,n.background=D,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ma,li(n))}_fromTexture(n,t){n.mapping===pn||n.mapping===nn?this._setSize(n.image.length===0?Ma:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=kn(n,!1,!1),i=Math.log2(n)-Mf;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Lf(),this._integrationMaterial=Cf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nr);for(let o=0;o<=i;o++){const u=Vn.lodToRoughness(o,i);if(o>i-Rf)r.roughness.value=u,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{const c=u>0?Math.log2(t)+.5*Math.log2(6/(Dr*Math.pow(u,4)))+.5:0;a.roughness.value=u,a.lodBias.value=c,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Pf());const i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(n,0,i),a.envMap.value=n.texture,this._cubeMapGenerator.render(r,0,i)}}function Lf(){return hn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dr}u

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
	`)}function Cf(){return hn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nr}},`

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
	`)}function Pf(){return hn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tf}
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
	`)}function Df(e){let n=new WeakMap,t=new WeakMap,i=null;function a(g,v=!1){return g==null?null:v?o(g):r(g)}function r(g){if(g&&g.isTexture){const v=g.mapping;if(v===yn||v===Fn)if(n.has(g)){const M=n.get(g).texture;return u(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const D=new _i(M.height);return D.fromEquirectangularTexture(e,g),n.set(g,D),g.addEventListener("dispose",h),u(D.texture,g.mapping)}else return null}}return g}function o(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const v=g.mapping,M=v===yn||v===Fn,D=v===pn||v===nn;if(M||D){let p=t.get(g);const l=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==l)return i===null&&(i=new Vn(e)),p=M?i.fromEquirectangular(g,p):i.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),p.texture;if(p!==void 0)return p.texture;{const x=g.image;return M&&x&&x.height>0||D&&x&&c(x)?(i===null&&(i=new Vn(e)),p=M?i.fromEquirectangular(g):i.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),g.addEventListener("dispose",m),p.texture):null}}}return g}function u(g,v){return v===yn?g.mapping=pn:v===Fn&&(g.mapping=nn),g}function c(g){let v=0;const M=6;for(let D=0;D<M;D++)g[D]!==void 0&&v++;return v===M}function h(g){const v=g.target;v.removeEventListener("dispose",h);const M=n.get(v);M!==void 0&&(n.delete(v),M.dispose())}function m(g){const v=g.target;v.removeEventListener("dispose",m);const M=t.get(v);M!==void 0&&(t.delete(v),M.dispose())}function _(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:_}}function Nf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&nr("WebGLRenderer: "+i+" extension not supported."),a}}}function Uf(e,n,t,i){const a={},r=new WeakMap,o=new FinalizationRegistry(M=>delete a[M]);function u(M){c(M.target)}function c(M){M.index!==null&&n.remove(M.index);for(const p in M.attributes)n.remove(M.attributes[p]);M.removeEventListener("dispose",u),delete a[M.id],o.unregister(M);const D=r.get(M);D&&(n.remove(D),r.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function h(M,D){return a[D.id]!==void 0||(D.addEventListener("dispose",u),a[D.id]=new WeakRef(D),o.register(D,D.id,D),t.memory.geometries++),D}function m(M){const D=M.attributes;for(const p in D)n.update(D[p],e.ARRAY_BUFFER)}function _(M){const D=M.index,p=M.attributes.position;let l=0;if(p===void 0)return;const x=D!==null?D.count:p.count-1,L=p.count>=65535?Yo:Jo,R=new L(Math.ceil(x/3)*6,1),A=R.array;if(D!==null){const s=D.array;l=D.version;for(let S=0,G=0;S<x;S+=3){const P=s[S+0],O=s[S+1],X=s[S+2];A[G++]=P,A[G++]=O,A[G++]=O,A[G++]=X,A[G++]=X,A[G++]=P}}else{l=p.version;for(let s=0,S=0;s<x;s+=3){const G=s+0,P=s+1,O=s+2;A[S++]=G,A[S++]=P,A[S++]=P,A[S++]=O,A[S++]=O,A[S++]=G}}R.version=l;const E=r.get(M);E&&n.remove(E),r.set(M,R)}function g(M){const D=r.get(M);if(D){const p=M.index;p!==null&&D.version<p.version&&_(M)}else _(M);return r.get(M)}function v(){for(const M in a){const D=a[M].deref();D!==void 0&&c(D)}}return{get:h,update:m,getWireframeAttribute:g,dispose:v}}function If(e,n,t){let i;function a(_){i=_}let r,o;function u(_){r=_.type,o=_.bytesPerElement}function c(_,g){e.drawElements(i,g,r,_*o),t.update(g,i,1)}function h(_,g,v){v!==0&&(e.drawElementsInstanced(i,g,r,_*o,v),t.update(g,i,v))}function m(_,g,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,_,0,v);let D=0;for(let p=0;p<v;p++)D+=g[p];t.update(D,i,1)}this.setMode=a,this.setIndex=u,this.render=c,this.renderInstances=h,this.renderMultiDraw=m}function yf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,u){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=u*(r/3);break;case e.LINES:t.lines+=u*(r/2);break;case e.LINE_STRIP:t.lines+=u*(r-1);break;case e.LINE_LOOP:t.lines+=u*r;break;case e.POINTS:t.points+=u*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Ff(e,n,t){const i=new WeakMap,a=new St;function r(o,u,c){const h=o.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0;let g=i.get(u);if(g===void 0||g.count!==_){let G=function(){s.dispose(),i.delete(u),u.removeEventListener("dispose",G)};g!==void 0&&g.texture.dispose();const v=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,D=u.morphAttributes.color!==void 0,p=u.morphAttributes.position||[],l=u.morphAttributes.normal||[],x=u.morphAttributes.color||[];let L=0;v===!0&&(L=1),M===!0&&(L=2),D===!0&&(L=3);let R=u.attributes.position.count*L,A=1;R>n.maxTextureSize&&(A=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const E=new Float32Array(R*A*4*_),s=new pr(E,R,A,_);s.type=Ht,s.needsUpdate=!0;const S=L*4;for(let P=0;P<_;P++){const O=p[P],X=l[P],I=x[P],W=R*A*4*P;for(let Q=0;Q<O.count;Q++){const Z=Q*S;v===!0&&(a.fromBufferAttribute(O,Q),E[W+Z+0]=a.x,E[W+Z+1]=a.y,E[W+Z+2]=a.z,E[W+Z+3]=0),M===!0&&(a.fromBufferAttribute(X,Q),E[W+Z+4]=a.x,E[W+Z+5]=a.y,E[W+Z+6]=a.z,E[W+Z+7]=0),D===!0&&(a.fromBufferAttribute(I,Q),E[W+Z+8]=a.x,E[W+Z+9]=a.y,E[W+Z+10]=a.z,E[W+Z+11]=I.itemSize===4?a.w:1)}}g={count:_,texture:s,size:new mt(R,A)},i.set(u,g),u.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let v=0;for(let D=0;D<h.length;D++)v+=h[D];const M=u.morphTargetsRelative?1:1-v;c.getUniforms().setValue(e,"morphTargetBaseInfluence",M),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:r}}function Of(e,n,t,i,a){let r=new WeakMap;function o(h){const m=a.render.frame,_=h.geometry,g=n.get(h,_);if(r.get(g)!==m&&(n.update(g),r.set(g,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==m&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),r.set(h,m))),h.isSkinnedMesh){const v=h.skeleton;r.get(v)!==m&&(v.update(),r.set(v,m))}return g}function u(){r=new WeakMap}function c(h){const m=h.target;m.removeEventListener("dispose",c),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:u}}const Gf={[Er]:"LINEAR_TONE_MAPPING",[Sr]:"REINHARD_TONE_MAPPING",[vr]:"CINEON_TONE_MAPPING",[br]:"ACES_FILMIC_TONE_MAPPING",[_r]:"AGX_TONE_MAPPING",[gr]:"NEUTRAL_TONE_MAPPING",[mr]:"CUSTOM_TONE_MAPPING"};function Bf(e,n,t,i,a,r){const o=new kt(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,c=null,h=null;const m=new An;m.setAttribute("position",new Ni([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Ni([0,2,0,0,2,0],2));const _=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Yt(m,_),v=new tr(-1,1,1,-1,0,1);let M=null,D=null,p=!1,l,x=null,L=[],R=!1,A=performance.now();this.setSize=function(E,s){o.setSize(E,s),u!==null&&u.setSize(E,s),c!==null&&c.setSize(E,s);for(let S=0;S<L.length;S++){const G=L[S];G.setSize&&G.setSize(E,s)}},this.setEffects=function(E){L=E,R=L.length>0&&L[0].isRenderPass===!0;const s=o.width,S=o.height;L.length>0&&u===null&&(u=new kt(s,S,{type:zt,depthBuffer:!1,stencilBuffer:!1}),c=new kt(s,S,{type:zt,depthBuffer:!1,stencilBuffer:!1}));const G=a===!0&&L.some(P=>P.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&h===null&&(h=new Rn(s,S),r===!0&&(h.format=qt,h.type=un)),o.dispose(),o.depthTexture=G?h:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let P=0;P<L.length;P++){const O=L[P];O.setSize&&O.setSize(s,S),G&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(E,s){if(p||E.toneMapping===Wt&&L.length===0)return!1;if(x=s,s!==null){const S=s.width,G=s.height;(o.width!==S||o.height!==G)&&this.setSize(S,G)}return R===!1&&E.setRenderTarget(o),l=E.toneMapping,E.toneMapping=Wt,!0},this.hasRenderPass=function(){return R},this.end=function(E){E.toneMapping=l,p=!0;const s=performance.now(),S=(s-A)/1e3;A=s;let G=o,P=u;for(let O=0;O<L.length;O++){const X=L[O];X.enabled!==!1&&(X.render(E,P,G,S),X.needsSwap!==!1&&(G=P,P=P===u?c:u))}if(M!==E.outputColorSpace||D!==E.toneMapping){M=E.outputColorSpace,D=E.toneMapping,_.defines={},Je.getTransfer(M)===qe&&(_.defines.SRGB_TRANSFER="");const O=Gf[D];O&&(_.defines[O]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=G.texture,E.setRenderTarget(x),E.render(g,v),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),u!==null&&u.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),m.dispose(),_.dispose()}}const Ur=new fi,Ir=new Rn(1,1),yr=new er(1),Fr=new pr,Or=new ns,Gr=new fr,Ta=[],Ra=[],Aa=new Float32Array(16),wa=new Float32Array(9),La=new Float32Array(4);function mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=Ta[a];if(r===void 0&&(r=new Float32Array(a),Ta[a]=r),n!==0){i.toArray(r,0);for(let o=1,u=0;o!==n;++o)u+=t,e[o].toArray(r,u)}return r}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Wn(e,n){let t=Ra[n];t===void 0&&(t=new Int32Array(n),Ra[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Hf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function Vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function zf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;La.set(i),e.uniformMatrix2fv(this.addr,!1,La),lt(t,i)}}function Kf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;wa.set(i),e.uniformMatrix3fv(this.addr,!1,wa),lt(t,i)}}function Xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(ct(t,i))return;Aa.set(i),e.uniformMatrix4fv(this.addr,!1,Aa),lt(t,i)}}function qf(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function Yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function Jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function Zf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function $f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function ed(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function zn(e){return e.version===0&&(e.compareFunction=$a,e.needsUpdate=!0),e}function td(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=zn(Ir):r=Ur,t.setTexture2D(n||r,a)}function nd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Or,a)}function id(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=zn(yr):r=Gr,t.setTextureCube(n||r,a)}function ad(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Fr,a)}function rd(e){switch(e){case 5126:return Hf;case 35664:return kf;case 35665:return Vf;case 35666:return Wf;case 35674:return zf;case 35675:return Kf;case 35676:return Xf;case 5124:case 35670:return qf;case 35667:case 35671:return jf;case 35668:case 35672:return Yf;case 35669:case 35673:return Jf;case 5125:return Zf;case 36294:return Qf;case 36295:return $f;case 36296:return ed;case 35678:case 36198:case 36298:case 36306:case 35682:return td;case 35679:case 36299:case 36307:return nd;case 35680:case 36300:case 36308:case 36293:return id;case 36289:case 36303:case 36311:case 36292:return ad}}function od(e,n){e.uniform1fv(this.addr,n)}function sd(e,n){const t=mn(n,this.size,2);e.uniform2fv(this.addr,t)}function cd(e,n){const t=mn(n,this.size,3);e.uniform3fv(this.addr,t)}function ld(e,n){const t=mn(n,this.size,4);e.uniform4fv(this.addr,t)}function fd(e,n){const t=mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function dd(e,n){const t=mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function ud(e,n){const t=mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pd(e,n){e.uniform1iv(this.addr,n)}function hd(e,n){e.uniform2iv(this.addr,n)}function md(e,n){e.uniform3iv(this.addr,n)}function gd(e,n){e.uniform4iv(this.addr,n)}function _d(e,n){e.uniform1uiv(this.addr,n)}function bd(e,n){e.uniform2uiv(this.addr,n)}function vd(e,n){e.uniform3uiv(this.addr,n)}function Sd(e,n){e.uniform4uiv(this.addr,n)}function Ed(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);ct(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=zn(Ir):o=Ur;for(let u=0;u!==a;++u)t.setTexture2D(n[u]||o,r[u])}function xd(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);ct(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||Or,r[o])}function Md(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);ct(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=zn(yr):o=Gr;for(let u=0;u!==a;++u)t.setTextureCube(n[u]||o,r[u])}function Td(e,n,t){const i=this.cache,a=n.length,r=Wn(t,a);ct(i,r)||(e.uniform1iv(this.addr,r),lt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||Fr,r[o])}function Rd(e){switch(e){case 5126:return od;case 35664:return sd;case 35665:return cd;case 35666:return ld;case 35674:return fd;case 35675:return dd;case 35676:return ud;case 5124:case 35670:return pd;case 35667:case 35671:return hd;case 35668:case 35672:return md;case 35669:case 35673:return gd;case 5125:return _d;case 36294:return bd;case 36295:return vd;case 36296:return Sd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ed;case 35679:case 36299:case 36307:return xd;case 35680:case 36300:case 36308:case 36293:return Md;case 36289:case 36303:case 36311:case 36292:return Td}}class Ad{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rd(t.type)}}class wd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rd(t.type)}}class Ld{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const u=a[r];u.setValue(n,t[u.id],i)}}}const ei=/(\w+)(\])?(\[|\.)?/g;function Ca(e,n){e.seq.push(n),e.map[n.id]=n}function Cd(e,n,t){const i=e.name,a=i.length;for(ei.lastIndex=0;;){const r=ei.exec(i),o=ei.lastIndex;let u=r[1];const c=r[2]==="]",h=r[3];if(c&&(u=u|0),h===void 0||h==="["&&o+2===a){Ca(t,h===void 0?new Ad(u,e,n):new wd(u,e,n));break}else{let _=t.map[u];_===void 0&&(_=new Ld(u),Ca(t,_)),t=_}}}class On{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const u=n.getActiveUniform(t,o),c=n.getUniformLocation(t,u.name);Cd(u,c,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const u=t[r],c=i[u.id];c.needsUpdate!==!1&&u.setValue(n,c.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function Pa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Pd=37297;let Dd=0;function Nd(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const u=o+1;i.push(`${u===n?">":" "} ${u}: ${t[o]}`)}return i.join(`
`)}const Da=new Ge;function Ud(e){Je._getMatrix(Da,Je.workingColorSpace,e);const n=`mat3( ${Da.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(e)){case hr:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Na(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const u=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nd(e.getShaderSource(n),u)}else return r}function Id(e,n){const t=Ud(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yd={[Er]:"Linear",[Sr]:"Reinhard",[vr]:"Cineon",[br]:"ACESFilmic",[_r]:"AgX",[gr]:"Neutral",[mr]:"Custom"};function Fd(e,n){const t=yd[n];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pn=new Be;function Od(){Je.getLuminanceCoefficients(Pn);const e=Pn.x.toFixed(4),n=Pn.y.toFixed(4),t=Pn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xn).join(`
`)}function Bd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Hd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let u=1;r.type===e.FLOAT_MAT2&&(u=2),r.type===e.FLOAT_MAT3&&(u=3),r.type===e.FLOAT_MAT4&&(u=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:u}}return t}function xn(e){return e!==""}function Ua(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Ia(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const kd=/^[ \t]*#include +<([\w\d./]+)>/gm;function ui(e){return e.replace(kd,Vd)}function Vd(e,n){const t=Ne[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ui(t)}const Wd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ya(e){return e.replace(Wd,zd)}function zd(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Fa(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Kd={[Nn]:"SHADOWMAP_TYPE_PCF",[Sn]:"SHADOWMAP_TYPE_VSM"};function Xd(e){return Kd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qd={[nn]:"ENVMAP_MODE_REFRACTION"};function jd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":qd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Yd={[ts]:"ENVMAP_BLENDING_MULTIPLY",[es]:"ENVMAP_BLENDING_MIX",[$o]:"ENVMAP_BLENDING_ADD"};function Jd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Yd[e.combine]||"ENVMAP_BLENDING_NONE"}function Zd(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,u=t.fragmentShader;const c=Xd(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=jd(t),_=Jd(t),g=Gd(t),v=Bd(r),M=a.createProgram();let D,p,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xn).join(`
`),D.length>0&&(D+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xn).join(`
`),p.length>0&&(p+=`
`)):(D=[Fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xn).join(`
`),p=[Fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wt?"#define TONE_MAPPING":"",t.toneMapping!==Wt?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Wt?Fd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Id("linearToOutputTexel",t.outputColorSpace),Od(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xn).join(`
`)),o=ui(o),o=Ua(o,t),o=Ia(o,t),u=ui(u),u=Ua(u,t),u=Ia(u,t),o=ya(o),u=ya(u),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,D=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,p=["#define varying in",t.glslVersion===ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=l+D+o,L=l+p+u,R=Pa(a,a.VERTEX_SHADER,x),A=Pa(a,a.FRAGMENT_SHADER,L);a.attachShader(M,R),a.attachShader(M,A),t.index0AttributeName!==void 0?a.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function E(P){if(e.debug.checkShaderErrors){const O=a.getProgramInfoLog(M)||"",X=a.getShaderInfoLog(R)||"",I=a.getShaderInfoLog(A)||"",W=O.trim(),Q=X.trim(),Z=I.trim();let H=!0,$=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,M,R,A);else{const q=Na(a,R,"vertex"),te=Na(a,A,"fragment");tt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+q+`
`+te)}else W!==""?ze("WebGLProgram: Program Info Log:",W):(Q===""||Z==="")&&($=!1);$&&(P.diagnostics={runnable:H,programLog:W,vertexShader:{log:Q,prefix:D},fragmentShader:{log:Z,prefix:p}})}a.deleteShader(R),a.deleteShader(A),s=new On(a,M),S=Hd(a,M)}let s;this.getUniforms=function(){return s===void 0&&E(this),s};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=a.getProgramParameter(M,Pd)),G},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dd++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=A,this}let Qd=0;class $d{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new eu(n),t.set(n,i)),i}}class eu{constructor(n){this.id=Qd++,this.code=n,this.usedTimes=0}}function tu(e){return e===fn||e===si||e===ci}function nu(e,n,t,i,a,r){const o=new Zo,u=new $d,c=new Set,h=[],m=new Map,_=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(s){return c.add(s),s===0?"uv":`uv${s}`}function M(s,S,G,P,O,X){const I=P.fog,W=O.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,Z=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,H=n.get(s.envMap||Q,Z),$=g[s.type];let q=i.precision;s.precision!==null&&(q=i.getMaxPrecision(s.precision),q!==s.precision&&ze("WebGLProgram.getParameters:",s.precision,"not supported, using",q,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let We,K,pe,be;if($){const fe=Ot[$];We=fe.vertexShader,K=fe.fragmentShader}else{We=s.vertexShader,K=s.fragmentShader;const fe=u.getVertexShaderStage(s),De=u.getFragmentShaderStage(s);u.update(s,fe,De),pe=fe.id,be=De.id}const Ae=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),ye=O.isInstancedMesh===!0,_t=O.isBatchedMesh===!0,Le=!!s.map,je=!!s.matcap,Ze=!!H,Fe=Ze&&H.isPMREMTexture===!0,dt=!!s.aoMap,it=!!s.lightMap,Tt=!!s.bumpMap&&s.wireframe===!1,Qe=!!s.normalMap,Ct=!!s.displacementMap,ut=!!s.emissiveMap,xt=!!s.metalnessMap,Rt=!!s.roughnessMap,At=s.anisotropy>0,C=s.clearcoat>0,wt=s.diffuseRoughness>0,$e=s.dispersion>0,et=s.retroreflectivity>0,ae=s.iridescence>0,ot=s.sheen>0,Te=s.transmission>0,Ce=At&&!!s.anisotropyMap,b=C&&!!s.clearcoatMap,f=C&&!!s.clearcoatNormalMap,N=C&&!!s.clearcoatRoughnessMap,j=wt&&!!s.diffuseRoughnessMap,z=ae&&!!s.iridescenceMap,ne=ae&&!!s.iridescenceThicknessMap,re=ot&&!!s.sheenColorMap,k=ot&&!!s.sheenRoughnessMap,V=!!s.specularMap,ie=!!s.specularColorMap,me=!!s.specularIntensityMap,T=Te&&!!s.transmissionMap,B=Te&&!!s.thicknessMap,Y=!!s.gradientMap,ee=!!s.alphaMap,ce=s.alphaTest>0,le=!!s.alphaHash,Re=!!s.extensions;let J=Wt;s.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(J=e.toneMapping);const Pe=Fe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Se={shaderID:$,shaderType:s.type,shaderName:s.name,vertexShader:We,fragmentShader:K,defines:s.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:q,batching:_t,batchingColor:_t&&O._colorsTexture!==null,instancing:ye,instancingColor:ye&&O.instanceColor!==null,instancingMorph:ye&&O.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Le,matcap:je,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Pe.length-1:null,envMapSize:Fe?Pe[0].width:null,aoMap:dt,lightMap:it,bumpMap:Tt,normalMap:Qe,displacementMap:Ct,emissiveMap:ut,normalMapObjectSpace:Qe&&s.normalMapType===ko,normalMapTangentSpace:Qe&&s.normalMapType===Oi,packedNormalMap:Qe&&s.normalMapType===Oi&&tu(s.normalMap.format),metalnessMap:xt,roughnessMap:Rt,anisotropy:At,anisotropyMap:Ce,clearcoat:C,clearcoatMap:b,clearcoatNormalMap:f,clearcoatRoughnessMap:N,diffuseRoughness:wt,diffuseRoughnessMap:j,dispersion:$e,retroreflection:et,iridescence:ae,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:re,sheenRoughnessMap:k,specularMap:V,specularColorMap:ie,specularIntensityMap:me,transmission:Te,transmissionMap:T,thicknessMap:B,gradientMap:Y,opaque:s.transparent===!1&&s.blending===In&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:ce,alphaHash:le,combine:s.combine,mapUv:Le&&v(s.map.channel),aoMapUv:dt&&v(s.aoMap.channel),lightMapUv:it&&v(s.lightMap.channel),bumpMapUv:Tt&&v(s.bumpMap.channel),normalMapUv:Qe&&v(s.normalMap.channel),displacementMapUv:Ct&&v(s.displacementMap.channel),emissiveMapUv:ut&&v(s.emissiveMap.channel),metalnessMapUv:xt&&v(s.metalnessMap.channel),roughnessMapUv:Rt&&v(s.roughnessMap.channel),anisotropyMapUv:Ce&&v(s.anisotropyMap.channel),clearcoatMapUv:b&&v(s.clearcoatMap.channel),clearcoatNormalMapUv:f&&v(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&v(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&v(s.diffuseRoughnessMap.channel),iridescenceMapUv:z&&v(s.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(s.iridescenceThicknessMap.channel),sheenColorMapUv:re&&v(s.sheenColorMap.channel),sheenRoughnessMapUv:k&&v(s.sheenRoughnessMap.channel),specularMapUv:V&&v(s.specularMap.channel),specularColorMapUv:ie&&v(s.specularColorMap.channel),specularIntensityMapUv:me&&v(s.specularIntensityMap.channel),transmissionMapUv:T&&v(s.transmissionMap.channel),thicknessMapUv:B&&v(s.thicknessMap.channel),alphaMapUv:ee&&v(s.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Qe||At),vertexNormals:!!W.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!I,useFog:s.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||W.attributes.normal===void 0&&Qe===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&G.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:Le&&s.map.isVideoTexture===!0&&Je.getTransfer(s.map.colorSpace)===qe,decodeVideoTextureEmissive:ut&&s.emissiveMap.isVideoTexture===!0&&Je.getTransfer(s.emissiveMap.colorSpace)===qe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Bt,flipSided:s.side===Mt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Re&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&s.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function D(s){const S=[];if(s.shaderID?S.push(s.shaderID):(S.push(s.customVertexShaderID),S.push(s.customFragmentShaderID)),s.defines!==void 0)for(const G in s.defines)S.push(G),S.push(s.defines[G]);return s.isRawShaderMaterial===!1&&(p(S,s),l(S,s)),S.push(s.customProgramCacheKey),S.join()}function p(s,S){s.push(S.precision),s.push(S.outputColorSpace),s.push(S.envMapMode),s.push(S.envMapPMREM),s.push(S.envMapMaxLod),s.push(S.envMapSize),s.push(S.mapUv),s.push(S.alphaMapUv),s.push(S.lightMapUv),s.push(S.aoMapUv),s.push(S.bumpMapUv),s.push(S.normalMapUv),s.push(S.displacementMapUv),s.push(S.emissiveMapUv),s.push(S.metalnessMapUv),s.push(S.roughnessMapUv),s.push(S.anisotropyMapUv),s.push(S.clearcoatMapUv),s.push(S.clearcoatNormalMapUv),s.push(S.clearcoatRoughnessMapUv),s.push(S.diffuseRoughnessMapUv),s.push(S.iridescenceMapUv),s.push(S.iridescenceThicknessMapUv),s.push(S.sheenColorMapUv),s.push(S.sheenRoughnessMapUv),s.push(S.specularMapUv),s.push(S.specularColorMapUv),s.push(S.specularIntensityMapUv),s.push(S.transmissionMapUv),s.push(S.thicknessMapUv),s.push(S.combine),s.push(S.fogExp2),s.push(S.sizeAttenuation),s.push(S.morphTargetsCount),s.push(S.numSunLights),s.push(S.numDirLights),s.push(S.numPointLights),s.push(S.numSpotLights),s.push(S.numSpotLightMaps),s.push(S.numHemiLights),s.push(S.numRectAreaLights),s.push(S.numSunLightShadows),s.push(S.numDirLightShadows),s.push(S.numPointLightShadows),s.push(S.numSpotLightShadows),s.push(S.numSpotLightShadowsWithMaps),s.push(S.numLightProbeGrids),s.push(S.shadowMapType),s.push(S.toneMapping),s.push(S.numClippingPlanes),s.push(S.numClipIntersection),s.push(S.depthPacking)}function l(s,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function x(s){const S=g[s.type];let G;if(S){const P=Ot[S];G=Ho.clone(P.uniforms)}else G=s.uniforms;return G}function L(s,S){let G=m.get(S);return G!==void 0?++G.usedTimes:(G=new Zd(e,S,s,a),h.push(G),m.set(S,G)),G}function R(s){if(--s.usedTimes===0){const S=h.indexOf(s);h[S]=h[h.length-1],h.pop(),m.delete(s.cacheKey),s.destroy()}}function A(s){u.remove(s)}function E(){u.dispose()}return{getParameters:M,getProgramCacheKey:D,getUniforms:x,acquireProgram:L,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:E}}function iu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let u=e.get(o);return u===void 0&&(u={},e.set(o,u)),u}function i(o){e.delete(o)}function a(o,u,c){e.get(o)[u]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function au(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Oa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ga(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function u(g,v,M,D,p,l){let x=e[n];return x===void 0?(x={id:g.id,object:g,geometry:v,material:M,materialVariant:o(g),groupOrder:D,renderOrder:g.renderOrder,z:p,group:l},e[n]=x):(x.id=g.id,x.object=g,x.geometry=v,x.material=M,x.materialVariant=o(g),x.groupOrder=D,x.renderOrder=g.renderOrder,x.z=p,x.group=l),n++,x}function c(g,v,M,D,p,l,x){x.reversedDepth===!0&&(p=-p);const L=u(g,v,M,D,p,l);M.transmission>0?i.push(L):M.transparent===!0?a.push(L):t.push(L)}function h(g,v,M,D,p,l){const x=u(g,v,M,D,p,l);M.transmission>0?i.unshift(x):M.transparent===!0?a.unshift(x):t.unshift(x)}function m(g,v){t.length>1&&t.sort(g||au),i.length>1&&i.sort(v||Oa),a.length>1&&a.sort(v||Oa)}function _(){for(let g=n,v=e.length;g<v;g++){const M=e[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:c,unshift:h,finish:_,sort:m}}function ru(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Ga,e.set(i,[o])):a>=r.length?(o=new Ga,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function ou(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Be,color:new Ve};break;case"SpotLight":t={position:new Be,direction:new Be,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Be,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Be,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new Be,halfWidth:new Be,halfHeight:new Be};break}return e[n.id]=t,t}}}function su(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let cu=0;function lu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function fu(e){const n=new ou,t=su(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new Be,r=new Vt,o=new Vt;function u(h){let m=0,_=0,g=0,v=0,M=0,D=0,p=0,l=0,x=0,L=0,R=0,A=0,E=0,s=0,S=0,G=0;h.sort(lu);for(let O=0,X=h.length;O<X;O++){const I=h[O],W=I.color,Q=I.intensity,Z=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===fn?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)m+=W.r*Q,_+=W.g*Q,g+=W.b*Q;else if(I.isSunLight){const $=n.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,te=t.get(I);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[M]=te,i.sunShadowMap[M]=H;const Ee=q.getViewportCount();for(let xe=0;xe<Ee;xe++)i.sunShadowMatrix[D+xe]=q.getMatrix(xe),i.sunShadowCascade[D+xe]=q._cascadeData[xe];D+=Ee,M++}i.sun[v]=$,v++}else if(I.isDirectionalLight){const $=n.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const q=I.shadow,te=t.get(I);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=$,p++}else if(I.isSpotLight){const $=n.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(W).multiplyScalar(Q),$.distance=Z,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[x]=$;const q=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&G++),i.spotLightMatrix[x]=q.matrix,I.castShadow){const te=t.get(I);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=H,s++}x++}else if(I.isRectAreaLight){const $=n.get(I);$.color.copy(W).multiplyScalar(Q),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[L]=$,L++}else if(I.isPointLight){const $=n.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const q=I.shadow,te=t.get(I);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,i.pointShadow[l]=te,i.pointShadowMap[l]=H,i.pointShadowMatrix[l]=I.shadow.matrix,E++}i.point[l]=$,l++}else if(I.isHemisphereLight){const $=n.get(I);$.skyColor.copy(I.color).multiplyScalar(Q),$.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[R]=$,R++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=_,i.ambient[2]=g;const P=i.hash;(P.sunLength!==v||P.directionalLength!==p||P.pointLength!==l||P.spotLength!==x||P.rectAreaLength!==L||P.hemiLength!==R||P.numSunShadows!==M||P.numDirectionalShadows!==A||P.numPointShadows!==E||P.numSpotShadows!==s||P.numSpotMaps!==S)&&(i.sun.length=v,i.directional.length=p,i.spot.length=x,i.rectArea.length=L,i.point.length=l,i.hemi.length=R,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+S-G,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=G,P.sunLength=v,P.directionalLength=p,P.pointLength=l,P.spotLength=x,P.rectAreaLength=L,P.hemiLength=R,P.numSunShadows=M,P.numDirectionalShadows=A,P.numPointShadows=E,P.numSpotShadows=s,P.numSpotMaps=S,i.version=cu++)}function c(h,m){let _=0,g=0,v=0,M=0,D=0,p=0;const l=m.matrixWorldInverse;for(let x=0,L=h.length;x<L;x++){const R=h[x];if(R.isSunLight){const A=i.sun[_];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(l),_++}else if(R.isDirectionalLight){const A=i.directional[g];A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(l),g++}else if(R.isSpotLight){const A=i.spot[M];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(l),A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(l),M++}else if(R.isRectAreaLight){const A=i.rectArea[D];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(l),o.identity(),r.copy(R.matrixWorld),r.premultiply(l),o.extractRotation(r),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),D++}else if(R.isPointLight){const A=i.point[v];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(l),v++}else if(R.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(l),p++}}}return{setup:u,setupView:c,state:i}}function Ba(e){const n=new fu(e),t=[],i=[],a=[];function r(_){m.camera=_,t.length=0,i.length=0,a.length=0}function o(_){_.isLightProbeGrid?a.push(_):t.push(_)}function u(_){i.push(_)}function c(){n.setup(t),a.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function h(_){n.setupView(t,_)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:u}}function du(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let u;return o===void 0?(u=new Ba(e),n.set(a,[u])):r>=o.length?(u=new Ba(e),o.push(u)):u=o[r],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pu=`uniform sampler2D shadow_pass;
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
}`,hu=[new Be(1,0,0),new Be(-1,0,0),new Be(0,1,0),new Be(0,-1,0),new Be(0,0,1),new Be(0,0,-1)],mu=[new Be(0,-1,0),new Be(0,-1,0),new Be(0,0,1),new Be(0,0,-1),new Be(0,-1,0),new Be(0,-1,0)],Ha=new Vt,bn=new Be,ti=new Be;function gu(e,n,t){let i=new ja;const a=new mt,r=new mt,o=new St,u=new xo,c=new Mo,h={},m=t.maxTextureSize,_={[cn]:Mt,[Mt]:cn,[Bt]:Bt},g=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:uu,fragmentShader:pu}),v=g.clone();v.defines.HORIZONTAL_PASS=1;const M=new An;M.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Yt(M,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nn;let l=this.type;this.render=function(E,s,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===To&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nn);const G=e.getRenderTarget(),P=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;X.setBlending(rn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const I=l!==this.type;I&&s.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=E.length;W<Q;W++){const Z=E[W],H=Z.shadow;if(H===void 0){ze("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const $=H.getFrameExtents();a.multiply($),r.copy(H.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/$.x),a.x=r.x*$.x,H.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/$.y),a.y=r.y*$.y,H.mapSize.y=r.y));const q=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sn){if(Z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new kt(a.x,a.y,{format:fn,type:zt,minFilter:Et,magFilter:Et,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Rn(a.x,a.y,Ht),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=dn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vt,H.map.depthTexture.magFilter=vt}else Z.isPointLight?(H.map=new _i(a.x),H.map.depthTexture=new er(a.x,tn)):(H.map=new kt(a.x,a.y),H.map.depthTexture=new Rn(a.x,a.y,tn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=dn,this.type===Nn?(H.map.depthTexture.compareFunction=q?Za:Qa,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vt,H.map.depthTexture.magFilter=vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);const te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,S);const Ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let xe=0;xe<te;xe++){const We=H.getCamera(xe);if(Z.isPointLight){const K=H.camera,pe=H.matrix,be=Z.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),bn.setFromMatrixPosition(Z.matrixWorld),K.position.copy(bn),ti.copy(K.position),ti.add(hu[xe]),K.up.copy(mu[xe]),K.lookAt(ti),K.updateMatrixWorld(),pe.makeTranslation(-bn.x,-bn.y,-bn.z),Ha.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ha,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(H.map),e.clear());const K=H.getViewport(xe);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),X.viewport(o)}i=H.getFrustum(xe),R(s,S,We,Z,Ee,this.type)}H.isPointLightShadow!==!0&&this.type===Sn&&x(H,S),H.needsUpdate=!1}l=this.type,p.needsUpdate=!1,e.setRenderTarget(G,P,O)};function x(E,s){const S=n.update(D);g.defines.VSM_SAMPLES!==E.blurSamples&&(g.defines.VSM_SAMPLES=E.blurSamples,v.defines.VSM_SAMPLES=E.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),E.mapPass===null?E.mapPass=new kt(a.x,a.y,{format:fn,type:zt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),g.uniforms.shadow_pass.value=E.map.depthTexture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(s,null,S,g,D,null),v.uniforms.shadow_pass.value=E.mapPass.texture,v.uniforms.resolution.value.set(E.map.width,E.map.height),v.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(s,null,S,v,D,null)}function L(E,s,S,G){let P=null;const O=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)P=O;else if(P=S.isPointLight===!0?c:u,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const X=P.uuid,I=s.uuid;let W=h[X];W===void 0&&(W={},h[X]=W);let Q=W[I];Q===void 0&&(Q=P.clone(),W[I]=Q,s.addEventListener("dispose",A)),P=Q}if(P.visible=s.visible,P.wireframe=s.wireframe,G===Sn?P.side=s.shadowSide!==null?s.shadowSide:s.side:P.side=s.shadowSide!==null?s.shadowSide:_[s.side],P.alphaMap=s.alphaMap,P.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,P.map=s.map,P.clipShadows=s.clipShadows,P.clippingPlanes=s.clippingPlanes,P.clipIntersection=s.clipIntersection,P.displacementMap=s.displacementMap,P.displacementScale=s.displacementScale,P.displacementBias=s.displacementBias,P.wireframeLinewidth=s.wireframeLinewidth,P.linewidth=s.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const X=e.properties.get(P);X.light=S}return P}function R(E,s,S,G,P,O){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Sn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const W=n.update(E),Q=E.material;if(Array.isArray(Q)){const Z=W.groups;for(let H=0,$=Z.length;H<$;H++){const q=Z[H],te=Q[q.materialIndex];if(te&&te.visible){const Ee=L(E,te,G,O);E.onBeforeShadow(e,E,s,S,W,Ee,q),e.renderBufferDirect(S,null,W,Ee,E,q),E.onAfterShadow(e,E,s,S,W,Ee,q)}}}else if(Q.visible){const Z=L(E,Q,G,O);E.onBeforeShadow(e,E,s,S,W,Z,null),e.renderBufferDirect(S,null,W,Z,E,null),E.onAfterShadow(e,E,s,S,W,Z,null)}}const I=E.children;for(let W=0,Q=I.length;W<Q;W++)R(I[W],s,S,G,P,O)}function A(E){E.target.removeEventListener("dispose",A);for(const S in h){const G=h[S],P=E.target.uuid;P in G&&(G[P].dispose(),delete G[P])}}}function _u(e,n){function t(){let T=!1;const B=new St;let Y=null;const ee=new St(0,0,0,0);return{setMask:function(ce){Y!==ce&&!T&&(e.colorMask(ce,ce,ce,ce),Y=ce)},setLocked:function(ce){T=ce},setClear:function(ce,le,Re,J,Pe){Pe===!0&&(ce*=J,le*=J,Re*=J),B.set(ce,le,Re,J),ee.equals(B)===!1&&(e.clearColor(ce,le,Re,J),ee.copy(B))},reset:function(){T=!1,Y=null,ee.set(-1,0,0,0)}}}function i(){let T=!1,B=!1,Y=null,ee=null,ce=null;return{setReversed:function(le){if(B!==le){const Re=n.get("EXT_clip_control");le?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),B=le;const J=ce;ce=null,this.setClear(J)}},getReversed:function(){return B},setTest:function(le){le?he(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(le){Y!==le&&!T&&(e.depthMask(le),Y=le)},setFunc:function(le){if(B&&(le=is[le]),ee!==le){switch(le){case Fo:e.depthFunc(e.NEVER);break;case yo:e.depthFunc(e.ALWAYS);break;case Io:e.depthFunc(e.LESS);break;case Di:e.depthFunc(e.LEQUAL);break;case Uo:e.depthFunc(e.EQUAL);break;case No:e.depthFunc(e.GEQUAL);break;case Do:e.depthFunc(e.GREATER);break;case Po:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=le}},setLocked:function(le){T=le},setClear:function(le){ce!==le&&(ce=le,B&&(le=1-le),e.clearDepth(le))},reset:function(){T=!1,Y=null,ee=null,ce=null,B=!1}}}function a(){let T=!1,B=null,Y=null,ee=null,ce=null,le=null,Re=null,J=null,Pe=null;return{setTest:function(Se){T||(Se?he(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(Se){B!==Se&&!T&&(e.stencilMask(Se),B=Se)},setFunc:function(Se,fe,De){(Y!==Se||ee!==fe||ce!==De)&&(e.stencilFunc(Se,fe,De),Y=Se,ee=fe,ce=De)},setOp:function(Se,fe,De){(le!==Se||Re!==fe||J!==De)&&(e.stencilOp(Se,fe,De),le=Se,Re=fe,J=De)},setLocked:function(Se){T=Se},setClear:function(Se){Pe!==Se&&(e.clearStencil(Se),Pe=Se)},reset:function(){T=!1,B=null,Y=null,ee=null,ce=null,le=null,Re=null,J=null,Pe=null}}}const r=new t,o=new i,u=new a;let c={};const h=new WeakMap;let m={},_={},g={},v=new WeakMap,M=[],D=null,p=!1,l=null,x=null,L=null,R=null,A=null,E=null,s=null,S=new Ve(0,0,0),G=0,P=!1,O=null,X=null,I=null,W=null,Q=null;const Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=$>=2);let te=null,Ee={};const xe=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),K=new St().fromArray(xe),pe=new St().fromArray(We);function be(T,B,Y,ee){const ce=new Uint8Array(4),le=e.createTexture();e.bindTexture(T,le),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<Y;Re++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,ce):e.texImage2D(B+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ce);return le}const Ae={};Ae[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),u.setClear(0),he(e.DEPTH_TEST),o.setFunc(Di),Qe(!1),Ct(Ui),he(e.CULL_FACE),it(rn);function he(T){m[T]!==!0&&(e.enable(T),m[T]=!0)}function ye(T){m[T]!==!1&&(e.disable(T),m[T]=!1)}function _t(T,B){return T===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===B&&g[e.READ_FRAMEBUFFER]===B?!1:(e.bindFramebuffer(e.FRAMEBUFFER,B),g[e.DRAW_FRAMEBUFFER]=B,g[e.READ_FRAMEBUFFER]=B,!0):g[T]===B?!1:(e.bindFramebuffer(T,B),g[T]=B,!0)}function Le(T){return T===e.FRAMEBUFFER&&(T=e.DRAW_FRAMEBUFFER),g[T]||null}function je(T,B){let Y=M,ee=!1;if(T){Y=v.get(B),Y===void 0&&(Y=[],v.set(B,Y));const ce=T.textures;if(Y.length!==ce.length||Y[0]!==e.COLOR_ATTACHMENT0){for(let le=0,Re=ce.length;le<Re;le++)Y[le]=e.COLOR_ATTACHMENT0+le;Y.length=ce.length,ee=!0}}else Y[0]!==e.BACK&&(Y[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Y)}function Ze(T){return D!==T?(e.useProgram(T),D=T,!0):!1}const Fe={[_n]:e.FUNC_ADD,[$r]:e.FUNC_SUBTRACT,[Qr]:e.FUNC_REVERSE_SUBTRACT};Fe[as]=e.MIN,Fe[rs]=e.MAX;const dt={[mo]:e.ZERO,[ho]:e.ONE,[po]:e.SRC_COLOR,[uo]:e.SRC_ALPHA,[fo]:e.SRC_ALPHA_SATURATE,[lo]:e.DST_COLOR,[co]:e.DST_ALPHA,[so]:e.ONE_MINUS_SRC_COLOR,[oo]:e.ONE_MINUS_SRC_ALPHA,[ro]:e.ONE_MINUS_DST_COLOR,[ao]:e.ONE_MINUS_DST_ALPHA,[io]:e.CONSTANT_COLOR,[no]:e.ONE_MINUS_CONSTANT_COLOR,[to]:e.CONSTANT_ALPHA,[eo]:e.ONE_MINUS_CONSTANT_ALPHA};function it(T,B,Y,ee,ce,le,Re,J,Pe,Se){if(T===rn){p===!0&&(ye(e.BLEND),p=!1);return}if(p===!1&&(he(e.BLEND),p=!0),T!==Bo){if(T!==l||Se!==P){if((x!==_n||A!==_n)&&(e.blendEquation(e.FUNC_ADD),x=_n,A=_n),Se)switch(T){case In:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fi:e.blendFunc(e.ONE,e.ONE);break;case yi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ii:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",T);break}else switch(T){case In:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yi:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ii:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",T);break}L=null,R=null,E=null,s=null,S.set(0,0,0),G=0,l=T,P=Se}return}ce=ce||B,le=le||Y,Re=Re||ee,(B!==x||ce!==A)&&(e.blendEquationSeparate(Fe[B],Fe[ce]),x=B,A=ce),(Y!==L||ee!==R||le!==E||Re!==s)&&(e.blendFuncSeparate(dt[Y],dt[ee],dt[le],dt[Re]),L=Y,R=ee,E=le,s=Re),(J.equals(S)===!1||Pe!==G)&&(e.blendColor(J.r,J.g,J.b,Pe),S.copy(J),G=Pe),l=T,P=!1}function Tt(T,B){T.side===Bt?ye(e.CULL_FACE):he(e.CULL_FACE);let Y=T.side===Mt;B&&(Y=!Y),Qe(Y),T.blending===In&&T.transparent===!1?it(rn):it(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);const ee=T.stencilWrite;u.setTest(ee),ee&&(u.setMask(T.stencilWriteMask),u.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),u.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),xt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(T){O!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),O=T)}function Ct(T){T!==Oo?(he(e.CULL_FACE),T!==X&&(T===Ui?e.cullFace(e.BACK):T===Go?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),X=T}function ut(T){T!==I&&(H&&e.lineWidth(T),I=T)}function xt(T,B,Y){T?(he(e.POLYGON_OFFSET_FILL),(W!==B||Q!==Y)&&(W=B,Q=Y,o.getReversed()&&(B=-B,Y=-Y),e.polygonOffset(B,Y))):ye(e.POLYGON_OFFSET_FILL)}function Rt(T){T?he(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function At(T){T===void 0&&(T=e.TEXTURE0+Z-1),te!==T&&(e.activeTexture(T),te=T)}function C(T,B,Y){Y===void 0&&(te===null?Y=e.TEXTURE0+Z-1:Y=te);let ee=Ee[Y];ee===void 0&&(ee={type:void 0,texture:void 0},Ee[Y]=ee),(ee.type!==T||ee.texture!==B)&&(te!==Y&&(e.activeTexture(Y),te=Y),e.bindTexture(T,B||Ae[T]),ee.type=T,ee.texture=B)}function wt(){const T=Ee[te];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function $e(){try{e.compressedTexImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function et(){try{e.compressedTexImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function ae(){try{e.texSubImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function ot(){try{e.texSubImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function b(){try{e.texStorage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function f(){try{e.texStorage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function N(){try{e.texImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function j(){try{e.texImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function z(T){return _[T]!==void 0?_[T]:e.getParameter(T)}function ne(T,B){_[T]!==B&&(e.pixelStorei(T,B),_[T]=B)}function re(T){K.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),K.copy(T))}function k(T){pe.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),pe.copy(T))}function V(T,B){let Y=h.get(B);Y===void 0&&(Y=new WeakMap,h.set(B,Y));let ee=Y.get(T);ee===void 0&&(ee=e.getUniformBlockIndex(B,T.name),e.uniformBlockBinding(B,ee,ee),Y.set(T,ee))}function ie(T,B,Y){const ce=h.get(B).get(T);c[ce]!==Y&&(e.bindBufferBase(e.UNIFORM_BUFFER,ce,Y),c[ce]=Y)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),m={},_={},te=null,Ee={},g={},c={},v=new WeakMap,M=[],D=null,p=!1,l=null,x=null,L=null,R=null,A=null,E=null,s=null,S=new Ve(0,0,0),G=0,P=!1,O=null,X=null,I=null,W=null,Q=null,K.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),u.reset()}return{buffers:{color:r,depth:o,stencil:u},enable:he,disable:ye,bindFramebuffer:_t,getBoundFramebuffer:Le,drawBuffers:je,useProgram:Ze,setBlending:it,setMaterial:Tt,setFlipSided:Qe,setCullFace:Ct,setLineWidth:ut,setPolygonOffset:xt,setScissorTest:Rt,activeTexture:At,bindTexture:C,unbindTexture:wt,compressedTexImage2D:$e,compressedTexImage3D:et,texImage2D:N,texImage3D:j,pixelStorei:ne,getParameter:z,updateUBOMapping:V,uniformBlockBinding:ie,texStorage2D:b,texStorage3D:f,texSubImage2D:ae,texSubImage3D:ot,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ce,scissor:re,viewport:k,reset:me}}function bu(e,n,t,i,a,r,o){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,m=new WeakMap,_=new Set;let g;const v=new WeakMap,M=new Set,D=new FinalizationRegistry(b=>M.delete(b));let p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(b,f){return p?new OffscreenCanvas(b,f):Qo("canvas")}function x(b,f,N){let j=1;const z=Ce(b);if((z.width>N||z.height>N)&&(j=N/Math.max(z.width,z.height)),j<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){const ne=Math.floor(j*z.width),re=Math.floor(j*z.height);g===void 0&&(g=l(ne,re));const k=f?l(ne,re):g;return k.width=ne,k.height=re,k.getContext("2d").drawImage(b,0,0,ne,re),ze("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+re+")."),k}else return"data"in b&&ze("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),b;return b}function L(b){return b.type===Ht&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function R(b){e.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(b,f,N,j,z,ne=!1){if(b!==null){if(e[b]!==void 0)return e[b];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let re;j&&(re=n.get("EXT_texture_norm16"),re||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=f;if(f===e.RED&&(N===e.FLOAT&&(k=e.R32F),N===e.HALF_FLOAT&&(k=e.R16F),N===e.UNSIGNED_BYTE&&(k=e.R8),N===e.UNSIGNED_SHORT&&re&&(k=re.R16_EXT),N===e.SHORT&&re&&(k=re.R16_SNORM_EXT)),f===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.R8UI),N===e.UNSIGNED_SHORT&&(k=e.R16UI),N===e.UNSIGNED_INT&&(k=e.R32UI),N===e.BYTE&&(k=e.R8I),N===e.SHORT&&(k=e.R16I),N===e.INT&&(k=e.R32I)),f===e.RG&&(N===e.FLOAT&&(k=e.RG32F),N===e.HALF_FLOAT&&(k=e.RG16F),N===e.UNSIGNED_BYTE&&(k=e.RG8),N===e.UNSIGNED_SHORT&&re&&(k=re.RG16_EXT),N===e.SHORT&&re&&(k=re.RG16_SNORM_EXT)),f===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RG8UI),N===e.UNSIGNED_SHORT&&(k=e.RG16UI),N===e.UNSIGNED_INT&&(k=e.RG32UI),N===e.BYTE&&(k=e.RG8I),N===e.SHORT&&(k=e.RG16I),N===e.INT&&(k=e.RG32I)),f===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RGB8UI),N===e.UNSIGNED_SHORT&&(k=e.RGB16UI),N===e.UNSIGNED_INT&&(k=e.RGB32UI),N===e.BYTE&&(k=e.RGB8I),N===e.SHORT&&(k=e.RGB16I),N===e.INT&&(k=e.RGB32I)),f===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),N===e.UNSIGNED_INT&&(k=e.RGBA32UI),N===e.BYTE&&(k=e.RGBA8I),N===e.SHORT&&(k=e.RGBA16I),N===e.INT&&(k=e.RGBA32I)),f===e.RGB&&(N===e.UNSIGNED_SHORT&&re&&(k=re.RGB16_EXT),N===e.SHORT&&re&&(k=re.RGB16_SNORM_EXT),N===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),f===e.RGBA){const V=ne?hr:Je.getTransfer(z);N===e.FLOAT&&(k=e.RGBA32F),N===e.HALF_FLOAT&&(k=e.RGBA16F),N===e.UNSIGNED_BYTE&&(k=V===qe?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT&&re&&(k=re.RGBA16_EXT),N===e.SHORT&&re&&(k=re.RGBA16_SNORM_EXT),N===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function s(b,f){let N;return b?f===null||f===tn||f===un?N=e.DEPTH24_STENCIL8:f===Ht?N=e.DEPTH32F_STENCIL8:f===Hn&&(N=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===tn||f===un?N=e.DEPTH_COMPONENT24:f===Ht?N=e.DEPTH_COMPONENT32F:f===Hn&&(N=e.DEPTH_COMPONENT16),N}function S(b,f){return L(b)===!0||b.isFramebufferTexture&&b.minFilter!==vt&&b.minFilter!==Et?Math.log2(Math.max(f.width,f.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?f.mipmaps.length:1}function G(b){const f=new WeakRef(b);i.get(b).__ref=f,M.add(f),D.register(b,f,f)}function P(b){const f=i.get(b).__ref;f!==void 0&&(M.delete(f),D.unregister(f))}function O(b){I(b.target)}function X(b){W(b.target)}function I(b){b.removeEventListener("dispose",O),P(b),Z(b),b.isVideoTexture&&m.delete(b),b.isHTMLTexture&&_.delete(b)}function W(b){b.removeEventListener("dispose",X),P(b),$(b)}function Q(){for(const b of M){const f=b.deref();f!==void 0&&(f.isRenderTarget===!0?W(f):I(f))}M.clear(),_.clear()}function Z(b){const f=i.get(b);if(f.__webglInit===void 0)return;const N=b.source,j=v.get(N);if(j){const z=j[f.__cacheKey];z.usedTimes--,z.usedTimes===0&&H(b),Object.keys(j).length===0&&v.delete(N)}i.remove(b)}function H(b){const f=i.get(b);e.deleteTexture(f.__webglTexture);const N=b.source,j=v.get(N);delete j[f.__cacheKey],o.memory.textures--}function $(b){const f=i.get(b);f.__depthDisposeCallback&&f.__depthDisposeCallback();const N=b.depthTexture;if(N&&N.renderTarget===b&&I(N),b.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(f.__webglFramebuffer[z]))for(let ne=0;ne<f.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(f.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(f.__webglFramebuffer[z]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[z])}else{if(Array.isArray(f.__webglFramebuffer))for(let z=0;z<f.__webglFramebuffer.length;z++)e.deleteFramebuffer(f.__webglFramebuffer[z]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let z=0;z<f.__webglColorRenderbuffer.length;z++)f.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[z]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const j=b.textures;for(let z=0,ne=j.length;z<ne;z++){const re=i.get(j[z]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(j[z])}i.remove(b)}let q=0;function te(){q=0}function Ee(){return q}function xe(b){q=b}function We(){const b=q;return b>=a.maxTextures&&ze("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+a.maxTextures),q+=1,b}function K(b){const f=[];return f.push(b.wrapS),f.push(b.wrapT),f.push(b.wrapR||0),f.push(b.magFilter),f.push(b.minFilter),f.push(b.anisotropy),f.push(b.internalFormat),f.push(b.format),f.push(b.type),f.push(b.generateMipmaps),f.push(b.mipmapsAutoUpdate),f.push(b.premultiplyAlpha),f.push(b.flipY),f.push(b.unpackAlignment),f.push(b.colorSpace),f.join()}function pe(b,f){const N=i.get(b);if(b.isVideoTexture&&ot(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){const j=b.image;if(j===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{it(N,b,f);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+f)}function be(b,f){const N=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){it(N,b,f);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+f)}function Ae(b,f){const N=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){it(N,b,f);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+f)}function he(b,f){const N=i.get(b);if(b.version>0&&N.__version!==b.version){Tt(N,b,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+f)}const ye={[Bn]:e.REPEAT,[Gn]:e.CLAMP_TO_EDGE,[Ya]:e.MIRRORED_REPEAT},_t={[vt]:e.NEAREST,[Dn]:e.NEAREST_MIPMAP_NEAREST,[ri]:e.NEAREST_MIPMAP_LINEAR,[Et]:e.LINEAR,[Ja]:e.LINEAR_MIPMAP_NEAREST,[en]:e.LINEAR_MIPMAP_LINEAR},Le={[So]:e.NEVER,[$a]:e.ALWAYS,[vo]:e.LESS,[Qa]:e.LEQUAL,[bo]:e.EQUAL,[Za]:e.GEQUAL,[_o]:e.GREATER,[go]:e.NOTEQUAL};function je(b,f){let N=f.magFilter,j=f.minFilter;if(f.type===Ht&&f.format!==dn&&f.format!==qt&&n.has("OES_texture_float_linear")===!1&&((N!==vt||j!==vt&&j!==Dn)&&nr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=vt,j=j!==vt&&j!==Et&&f.mipmaps.length>0?Dn:vt),e.texParameteri(b,e.TEXTURE_WRAP_S,ye[f.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,ye[f.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,ye[f.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,_t[N]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,_t[j]),f.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Le[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===vt||f.minFilter!==ri&&f.minFilter!==en||f.type===Ht&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,a.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Ze(b,f){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,f.addEventListener("dispose",O),G(f));const j=f.source;let z=v.get(j);z===void 0&&(z={},v.set(j,z));const ne=K(f);if(ne!==b.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0),z[ne].usedTimes++;const re=z[b.__cacheKey];re!==void 0&&(z[b.__cacheKey].usedTimes--,re.usedTimes===0&&H(f)),b.__cacheKey=ne,b.__webglTexture=z[ne].texture}return N}function Fe(b,f,N){return Math.floor(Math.floor(b/N)/f)}function dt(b,f,N,j){const ne=b.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,N,j,f.data);else{ne.sort((me,T)=>me.start-T.start);let re=0;for(let me=1;me<ne.length;me++){const T=ne[re],B=ne[me],Y=T.start+T.count,ee=Fe(B.start,f.width,4),ce=Fe(T.start,f.width,4);B.start<=Y+1&&ee===ce&&Fe(B.start+B.count-1,f.width,4)===ee?T.count=Math.max(T.count,B.start+B.count-T.start):(++re,ne[re]=B)}ne.length=re+1;const k=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let me=0,T=ne.length;me<T;me++){const B=ne[me],Y=Math.floor(B.start/4),ee=Math.ceil(B.count/4),ce=Y%f.width,le=Math.floor(Y/f.width),Re=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(e.UNPACK_SKIP_ROWS,le),t.texSubImage2D(e.TEXTURE_2D,0,ce,le,Re,J,N,j,f.data)}b.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,k),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function it(b,f,N){let j=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(j=e.TEXTURE_3D);const z=Ze(b,f),ne=f.source;t.bindTexture(j,b.__webglTexture,e.TEXTURE0+N);const re=i.get(ne);if(ne.version!==re.__version||z===!0){if(t.activeTexture(e.TEXTURE0+N),(typeof ImageBitmap!="undefined"&&f.image instanceof ImageBitmap)===!1){const J=Je.getPrimaries(Je.workingColorSpace),Pe=f.colorSpace===an?null:Je.getPrimaries(f.colorSpace),Se=f.colorSpace===an||J===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment);let V=x(f.image,!1,a.maxTextureSize);V=Te(f,V);const ie=r.convert(f.format,f.colorSpace),me=r.convert(f.type);let T=E(f.internalFormat,ie,me,f.normalized,f.colorSpace,f.isVideoTexture);je(j,f);let B;const Y=f.mipmaps,ee=f.isVideoTexture!==!0,ce=re.__version===void 0||z===!0,le=ne.dataReady,Re=S(f,V);if(f.isDepthTexture)T=s(f.format===qt,f.type),ce&&(ee?t.texStorage2D(e.TEXTURE_2D,1,T,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,T,V.width,V.height,0,ie,me,null));else if(f.isDataTexture)if(Y.length>0){ee&&ce&&t.texStorage2D(e.TEXTURE_2D,Re,T,Y[0].width,Y[0].height);for(let J=0,Pe=Y.length;J<Pe;J++)B=Y[J],ee?le&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,J,T,B.width,B.height,0,ie,me,B.data);f.generateMipmaps=!1}else ee?(ce&&t.texStorage2D(e.TEXTURE_2D,Re,T,V.width,V.height),le&&dt(f,V,ie,me)):t.texImage2D(e.TEXTURE_2D,0,T,V.width,V.height,0,ie,me,V.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){ee&&ce&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Re,T,Y[0].width,Y[0].height,V.depth);for(let J=0,Pe=Y.length;J<Pe;J++)if(B=Y[J],f.format!==jt)if(ie!==null)if(ee){if(le)if(f.layerUpdates.size>0){const Se=ha(B.width,B.height,f.format,f.type);for(const fe of f.layerUpdates){const De=B.data.subarray(fe*Se/B.data.BYTES_PER_ELEMENT,(fe+1)*Se/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,fe,B.width,B.height,1,ie,De)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,V.depth,ie,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,T,B.width,B.height,V.depth,0,B.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?le&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,V.depth,ie,me,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,T,B.width,B.height,V.depth,0,ie,me,B.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{ee&&ce&&t.texStorage2D(e.TEXTURE_2D,Re,T,Y[0].width,Y[0].height);for(let J=0,Pe=Y.length;J<Pe;J++)B=Y[J],f.format!==jt?ie!==null?ee?le&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ie,B.data):t.compressedTexImage2D(e.TEXTURE_2D,J,T,B.width,B.height,0,B.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?le&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,J,T,B.width,B.height,0,ie,me,B.data)}else if(f.isDataArrayTexture)if(ee){if(ce&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Re,T,V.width,V.height,V.depth),le)if(f.layerUpdates.size>0){const J=ha(V.width,V.height,f.format,f.type);for(const Pe of f.layerUpdates){const Se=V.data.subarray(Pe*J/V.data.BYTES_PER_ELEMENT,(Pe+1)*J/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,V.width,V.height,1,ie,me,Se)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,T,V.width,V.height,V.depth,0,ie,me,V.data);else if(f.isData3DTexture)ee?(ce&&t.texStorage3D(e.TEXTURE_3D,Re,T,V.width,V.height,V.depth),le&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)):t.texImage3D(e.TEXTURE_3D,0,T,V.width,V.height,V.depth,0,ie,me,V.data);else if(f.isFramebufferTexture){if(ce)if(ee)t.texStorage2D(e.TEXTURE_2D,Re,T,V.width,V.height);else{let J=V.width,Pe=V.height;for(let Se=0;Se<Re;Se++)t.texImage2D(e.TEXTURE_2D,Se,T,J,Pe,0,ie,me,null),J>>=1,Pe>>=1}}else if(f.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const J=e.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==J){J.appendChild(V),_.add(f),J.onpaint=De=>{const rt=De.changedElements;for(const Pt of _)rt.includes(Pt.image)&&(Pt.needsUpdate=!0)},J.requestPaint();return}let Pe;try{Pe=J.getElementImageDefaultSize(V)}catch(De){if(De.name!=="InvalidStateError")throw De;J.requestPaint();return}const Se=Math.ceil(Pe.width),fe=Math.ceil(Pe.height);if(Se===0||fe===0)return;(ce||b.__width!==Se||b.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Se,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),b.__width=Se,b.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:Se,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Y.length>0){if(ee&&ce){const J=Ce(Y[0]);t.texStorage2D(e.TEXTURE_2D,Re,T,J.width,J.height)}for(let J=0,Pe=Y.length;J<Pe;J++)B=Y[J],ee?le&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ie,me,B):t.texImage2D(e.TEXTURE_2D,J,T,ie,me,B);f.generateMipmaps=!1}else if(ee){if(ce){const J=Ce(V);t.texStorage2D(e.TEXTURE_2D,Re,T,J.width,J.height)}le&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,V)}else t.texImage2D(e.TEXTURE_2D,0,T,ie,me,V);L(f)&&f.mipmapsAutoUpdate===!0&&R(j),re.__version=ne.version,f.onUpdate&&f.onUpdate(f)}b.__version=f.version}function Tt(b,f,N){if(f.image.length!==6)return;const j=Ze(b,f),z=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+N);const ne=i.get(z);if(z.version!==ne.__version||j===!0){t.activeTexture(e.TEXTURE0+N);const re=Je.getPrimaries(Je.workingColorSpace),k=f.colorSpace===an?null:Je.getPrimaries(f.colorSpace),V=f.colorSpace===an||re===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ie=f.isCompressedTexture||f.image[0].isCompressedTexture,me=f.image[0]&&f.image[0].isDataTexture,T=[];for(let fe=0;fe<6;fe++)!ie&&!me?T[fe]=x(f.image[fe],!0,a.maxCubemapSize):T[fe]=me?f.image[fe].image:f.image[fe],T[fe]=Te(f,T[fe]);const B=T[0],Y=r.convert(f.format,f.colorSpace),ee=r.convert(f.type);let ce=E(f.internalFormat,Y,ee,f.normalized,f.colorSpace);const le=f.isVideoTexture!==!0,Re=ne.__version===void 0||j===!0,J=z.dataReady;let Pe=S(f,B);je(e.TEXTURE_CUBE_MAP,f);let Se;if(f.isDepthTexture){if(ce=s(f.format===qt,f.type),Re)if(le)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ce,B.width,B.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,B.width,B.height,0,Y,ee,null)}else if(ie){le&&Re&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,B.width,B.height);for(let fe=0;fe<6;fe++){Se=T[fe].mipmaps;for(let De=0;De<Se.length;De++){const rt=Se[De];f.format!==jt?Y!==null?le?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,rt.width,rt.height,Y,rt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,ce,rt.width,rt.height,0,rt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,rt.width,rt.height,Y,ee,rt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,ce,rt.width,rt.height,0,Y,ee,rt.data)}}}else{if(Se=f.mipmaps,le&&Re){Se.length>0&&Pe++;const fe=Ce(T[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,ce,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){le?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,T[fe].width,T[fe].height,Y,ee,T[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,T[fe].width,T[fe].height,0,Y,ee,T[fe].data);for(let De=0;De<Se.length;De++){const Pt=Se[De].image[fe].image;le?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Pt.width,Pt.height,Y,ee,Pt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,ce,Pt.width,Pt.height,0,Y,ee,Pt.data)}}else{le?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Y,ee,T[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,Y,ee,T[fe]);for(let De=0;De<Se.length;De++){const rt=Se[De];le?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Y,ee,rt.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,ce,Y,ee,rt.image[fe])}}}L(f)&&f.mipmapsAutoUpdate===!0&&R(e.TEXTURE_CUBE_MAP),ne.__version=z.version,f.onUpdate&&f.onUpdate(f)}b.__version=f.version}function Qe(b,f,N,j,z,ne){const re=r.convert(N.format,N.colorSpace),k=r.convert(N.type),V=E(N.internalFormat,re,k,N.normalized,N.colorSpace),ie=i.get(f),me=i.get(N);if(me.__renderTarget=f,!ie.__hasExternalTextures){const T=Math.max(1,f.width>>ne),B=Math.max(1,f.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,V,T,B,f.depth,0,re,k,null):t.texImage2D(z,ne,V,T,B,0,re,k,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),ae(f)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,z,me.__webglTexture,0,et(f)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(b,f,N){if(e.bindRenderbuffer(e.RENDERBUFFER,b),f.depthBuffer){const j=f.depthTexture,z=j&&j.isDepthTexture?j.type:null,ne=s(f.stencilBuffer,z),re=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(f)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(f),ne,f.width,f.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(f),ne,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,ne,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,b)}else{const j=f.textures;for(let z=0;z<j.length;z++){const ne=j[z],re=r.convert(ne.format,ne.colorSpace),k=r.convert(ne.type),V=E(ne.internalFormat,re,k,ne.normalized,ne.colorSpace);ae(f)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(f),V,f.width,f.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(f),V,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,V,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ut(b,f,N){const j=f.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(f.depthTexture);z.__renderTarget=f;const ne=j?f.depthTexture.image[0]:f.depthTexture.image;(!z.__webglTexture||ne.width!==f.width||ne.height!==f.height)&&(ne.width=f.width,ne.height=f.height,f.depthTexture.needsUpdate=!0),j?he(f.depthTexture,0):pe(f.depthTexture,0);const re=z.__webglTexture,k=et(f),V=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+N:e.TEXTURE_2D,ie=f.depthTexture.format===qt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(f.depthTexture.format===dn)ae(f)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,re,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,re,0);else if(f.depthTexture.format===qt)ae(f)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,re,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(b){const f=i.get(b),N=b.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),j){const z=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,j.removeEventListener("dispose",z)};j.addEventListener("dispose",z),f.__depthDisposeCallback=z}f.__boundDepthTexture=j}if(b.depthTexture&&!f.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)ut(f.__webglFramebuffer[j],b,j);else b.texture.mipmaps.length>0?ut(f.__webglFramebuffer[0],b,0):ut(f.__webglFramebuffer,b,0);else if(N){f.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[j]),f.__webglDepthbuffer[j]===void 0)f.__webglDepthbuffer[j]=e.createRenderbuffer(),Ct(f.__webglDepthbuffer[j],b,!1);else{const z=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=f.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),Ct(f.__webglDepthbuffer,b,!1);else{const z=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(b,f,N){const j=i.get(b);f!==void 0&&Qe(j.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&xt(b)}function At(b){const f=b.texture,N=i.get(b),j=i.get(f);b.addEventListener("dispose",X),G(b);const z=b.textures,ne=b.isWebGLCubeRenderTarget===!0,re=z.length>1;if(re||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=f.version,o.memory.textures++),ne){N.__webglFramebuffer=[];for(let k=0;k<6;k++)if(f.mipmaps.length>0){N.__webglFramebuffer[k]=[];for(let V=0;V<f.mipmaps.length;V++)N.__webglFramebuffer[k][V]=e.createFramebuffer()}else N.__webglFramebuffer[k]=e.createFramebuffer()}else{if(f.mipmaps.length>0){N.__webglFramebuffer=[];for(let k=0;k<f.mipmaps.length;k++)N.__webglFramebuffer[k]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(re)for(let k=0,V=z.length;k<V;k++){const ie=i.get(z[k]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(b.samples>0&&ae(b)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let k=0;k<z.length;k++){const V=z[k];N.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[k]);const ie=r.convert(V.format,V.colorSpace),me=r.convert(V.type),T=E(V.internalFormat,ie,me,V.normalized,V.colorSpace,b.isXRRenderTarget===!0),B=et(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,T,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,N.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),Ct(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),je(e.TEXTURE_CUBE_MAP,f);for(let k=0;k<6;k++)if(f.mipmaps.length>0)for(let V=0;V<f.mipmaps.length;V++)Qe(N.__webglFramebuffer[k][V],b,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,V);else Qe(N.__webglFramebuffer[k],b,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);L(f)?R(e.TEXTURE_CUBE_MAP):f.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}else if(re){for(let k=0,V=z.length;k<V;k++){const ie=z[k],me=i.get(ie);let T=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(T=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(T,me.__webglTexture),je(T,ie),Qe(N.__webglFramebuffer,b,ie,e.COLOR_ATTACHMENT0+k,T,0),L(ie)&&R(T)}t.unbindTexture()}else{let k=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(k=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,j.__webglTexture),je(k,f),f.mipmaps.length>0)for(let V=0;V<f.mipmaps.length;V++)Qe(N.__webglFramebuffer[V],b,f,e.COLOR_ATTACHMENT0,k,V);else Qe(N.__webglFramebuffer,b,f,e.COLOR_ATTACHMENT0,k,0);L(f)?R(k):f.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,f.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&xt(b)}function C(b){const f=b.textures;for(let N=0,j=f.length;N<j;N++){const z=f[N];if(L(z)&&z.mipmapsAutoUpdate===!0){const ne=A(b),re=i.get(z).__webglTexture;t.bindTexture(ne,re),R(ne),t.unbindTexture()}}}const wt=[];function $e(b){if(b.samples>0){if(ae(b)===!1){const f=b.textures,N=b.width,j=b.height;let z=e.COLOR_BUFFER_BIT;const ne=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(b),k=f.length>1;if(k)for(let ie=0;ie<f.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<f.length;ie++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(f[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,N,j,0,0,N,j,z,e.NEAREST),c===!0&&(wt.length=0,wt.push(e.COLOR_ATTACHMENT0+ie),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&wt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ie=0;ie<f.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(f[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){const f=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function et(b){return Math.min(a.maxSamples,b.samples)}function ae(b){const f=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function ot(b){const f=o.render.frame;m.get(b)!==f&&(m.set(b,f),b.update())}function Te(b,f){const N=b.colorSpace,j=b.format,z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Nt&&N!==an&&(Je.getTransfer(N)===qe?(j!==jt||z!==Gt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",N)),f}function Ce(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=te,this.getTextureUnits=Ee,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=be,this.setTexture3D=Ae,this.setTextureCube=he,this.rebindTextures=Rt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=ae,this.dispose=Q}function vu(e,n){function t(i,a=an){let r;const o=Je.getTransfer(a);if(i===Gt)return e.UNSIGNED_BYTE;if(i===or)return e.UNSIGNED_SHORT_4_4_4_4;if(i===sr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Vo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===zo)return e.BYTE;if(i===Ko)return e.SHORT;if(i===Hn)return e.UNSIGNED_SHORT;if(i===ur)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===Ht)return e.FLOAT;if(i===zt)return e.HALF_FLOAT;if(i===Xo)return e.ALPHA;if(i===qo)return e.RGB;if(i===jt)return e.RGBA;if(i===dn)return e.DEPTH_COMPONENT;if(i===qt)return e.DEPTH_STENCIL;if(i===jo)return e.RED;if(i===rr)return e.RED_INTEGER;if(i===fn)return e.RG;if(i===ar)return e.RG_INTEGER;if(i===ir)return e.RGBA_INTEGER;if(i===jn||i===Yn||i===Jn||i===Zn)if(o===qe)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gi||i===Bi||i===Hi||i===ki)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hi)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ki)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vi||i===Wi||i===zi||i===Ki||i===Xi||i===si||i===qi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vi||i===Wi)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zi)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ki)return r.COMPRESSED_R11_EAC;if(i===Xi)return r.COMPRESSED_SIGNED_R11_EAC;if(i===si)return r.COMPRESSED_RG11_EAC;if(i===qi)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ji||i===Yi||i===Ji||i===Zi||i===Qi||i===$i||i===ea||i===ta||i===na||i===ia||i===aa||i===ra||i===oa||i===sa)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ji)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yi)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ji)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zi)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qi)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$i)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ra)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===la||i===fa)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===ca)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===ua||i===ci||i===pa)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ci)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===un?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Su=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eu=`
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

}`;class xu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new dr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new ln({vertexShader:Su,fragmentShader:Eu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mu extends Ao{constructor(n,t){super();const i=this;let a=null,r=1,o=null,u="local-floor",c=1,h=null,m=null,_=null,g=null,v=null,M=null;const D=typeof XRWebGLBinding!="undefined",p=new xu,l={},x=t.getContextAttributes();let L=null,R=null;const A=[],E=[],s=new mt;let S=null,G=null;const P=new Un;P.viewport=new St;const O=new Un;O.viewport=new St;const X=[P,O],I=new wo;let W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=A[K];return pe===void 0&&(pe=new qn,A[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=A[K];return pe===void 0&&(pe=new qn,A[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=A[K];return pe===void 0&&(pe=new qn,A[K]=pe),pe.getHandSpace()};function Z(K){const pe=E.indexOf(K.inputSource);if(pe===-1)return;const be=A[pe];be!==void 0&&(be.update(K.inputSource,K.frame,h||o),be.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){a.removeEventListener("select",Z),a.removeEventListener("selectstart",Z),a.removeEventListener("selectend",Z),a.removeEventListener("squeeze",Z),a.removeEventListener("squeezestart",Z),a.removeEventListener("squeezeend",Z),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",$);for(let K=0;K<A.length;K++){const pe=E[K];pe!==null&&(E[K]=null,A[K].disconnect(pe))}W=null,Q=null,p.reset();for(const K in l)delete l[K];if(n.setRenderTarget(L),v=null,g=null,_=null,a=null,R=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(S),n.setSize(s.width,s.height,!1),G!==null){const K=G.camera;K.fov=G.fov,K.zoom=G.zoom,K.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){u=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return _===null&&D&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(L=n.getRenderTarget(),a.addEventListener("select",Z),a.addEventListener("selectstart",Z),a.addEventListener("selectend",Z),a.addEventListener("squeeze",Z),a.addEventListener("squeezestart",Z),a.addEventListener("squeezeend",Z),a.addEventListener("end",H),a.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=n.getPixelRatio(),n.getSize(s),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ae=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?qt:dn,Ae=x.stencil?un:tn);const ye={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};_=this.getBinding(),g=_.createProjectionLayer(ye),a.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),R=new kt(g.textureWidth,g.textureHeight,{format:jt,type:Gt,depthTexture:new Rn(g.textureWidth,g.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(a,t,be),a.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),R=new kt(v.framebufferWidth,v.framebufferHeight,{format:jt,type:Gt,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await a.requestReferenceSpace(u),We.setContext(a),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let pe=0;pe<K.removed.length;pe++){const be=K.removed[pe],Ae=E.indexOf(be);Ae>=0&&(E[Ae]=null,A[Ae].disconnect(be))}for(let pe=0;pe<K.added.length;pe++){const be=K.added[pe];let Ae=E.indexOf(be);if(Ae===-1){for(let ye=0;ye<A.length;ye++)if(ye>=E.length){E.push(be),Ae=ye;break}else if(E[ye]===null){E[ye]=be,Ae=ye;break}if(Ae===-1)break}const he=A[Ae];he&&he.connect(be)}}function q(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let pe=K.near,be=K.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(be=p.depthFar)),I.near=O.near=P.near=pe,I.far=O.far=P.far=be,(W!==I.near||Q!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,Q=I.far),I.layers.mask=K.layers.mask|6,P.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;const Ae=K.parent,he=I.cameras;q(I,Ae);for(let ye=0;ye<he.length;ye++)q(he[ye],Ae);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),G===null&&K.isPerspectiveCamera&&(G={camera:K,fov:K.fov,zoom:K.zoom}),te(K,I,Ae)};function te(K,pe,be){be===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(g===null&&v===null))return c},this.setFoveation=function(K){c=K,g!==null&&(g.fixedFoveation=K),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(K){return l[K]};let Ee=null;function xe(K,pe){if(m=pe.getViewerPose(h||o),M=pe,m!==null){const be=m.views;v!==null&&(n.setRenderTargetFramebuffer(R,v.framebuffer),n.setRenderTarget(R));let Ae=!1;be.length!==I.cameras.length&&(I.cameras.length=0,Ae=!0);for(let Le=0;Le<be.length;Le++){const je=be[Le];let Ze=null;if(v!==null)Ze=v.getViewport(je);else{const dt=_.getViewSubImage(g,je);Ze=dt.viewport,Le===0&&(n.setRenderTargetTextures(R,dt.colorTexture,dt.depthStencilTexture),n.setRenderTarget(R))}let Fe=X[Le];Fe===void 0&&(Fe=new Un,Fe.layers.enable(Le),Fe.viewport=new St,X[Le]=Fe),Fe.matrix.fromArray(je.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(je.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Le===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ae===!0&&I.cameras.push(Fe)}const he=a.enabledFeatures;if(he&&he.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&D){_=i.getBinding();const Le=_.getDepthInformation(be[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,a.renderState)}if(he&&he.includes("camera-access")&&D){n.state.unbindTexture(),_=i.getBinding();for(let Le=0;Le<be.length;Le++){const je=be[Le].camera;if(je){let Ze=l[je];Ze||(Ze=new dr,l[je]=Ze);const Fe=_.getCameraImage(je);Ze.sourceTexture=Fe}}}}for(let be=0;be<A.length;be++){const Ae=E[be],he=A[be];Ae!==null&&he!==void 0&&he.update(Ae,pe,h||o)}Ee&&Ee(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),M=null}const We=new Lr;We.setAnimationLoop(xe),this.setAnimationLoop=function(K){Ee=K},this.dispose=function(){}}}const Tu=new Vt,Br=new Ge;Br.set(-1,0,0,0,1,0,0,0,1);function Ru(e,n){function t(p,l){p.matrixAutoUpdate===!0&&p.updateMatrix(),l.value.copy(p.matrix)}function i(p,l){l.color.getRGB(p.fogColor.value,lr(e)),l.isFog?(p.fogNear.value=l.near,p.fogFar.value=l.far):l.isFogExp2&&(p.fogDensity.value=l.density)}function a(p,l,x,L,R){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(p,l):l.isMeshLambertMaterial?(r(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(p,l),_(p,l)):l.isMeshPhongMaterial?(r(p,l),m(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(p,l),g(p,l),l.isMeshPhysicalMaterial&&v(p,l,R)):l.isMeshMatcapMaterial?(r(p,l),M(p,l)):l.isMeshDepthMaterial?r(p,l):l.isMeshDistanceMaterial?(r(p,l),D(p,l)):l.isMeshNormalMaterial?r(p,l):l.isLineBasicMaterial?(o(p,l),l.isLineDashedMaterial&&u(p,l)):l.isPointsMaterial?c(p,l,x,L):l.isSpriteMaterial?h(p,l):l.isShadowMaterial?(p.color.value.copy(l.color),p.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(p,l){p.opacity.value=l.opacity,l.color&&p.diffuse.value.copy(l.color),l.emissive&&p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.bumpMap&&(p.bumpMap.value=l.bumpMap,t(l.bumpMap,p.bumpMapTransform),p.bumpScale.value=l.bumpScale,l.side===Mt&&(p.bumpScale.value*=-1)),l.normalMap&&(p.normalMap.value=l.normalMap,t(l.normalMap,p.normalMapTransform),p.normalScale.value.copy(l.normalScale),l.side===Mt&&p.normalScale.value.negate()),l.displacementMap&&(p.displacementMap.value=l.displacementMap,t(l.displacementMap,p.displacementMapTransform),p.displacementScale.value=l.displacementScale,p.displacementBias.value=l.displacementBias),l.emissiveMap&&(p.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,p.emissiveMapTransform)),l.specularMap&&(p.specularMap.value=l.specularMap,t(l.specularMap,p.specularMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest);const x=n.get(l),L=x.envMap,R=x.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(Tu.makeRotationFromEuler(R)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Br),p.reflectivity.value=l.reflectivity,p.ior.value=l.ior,p.refractionRatio.value=l.refractionRatio),l.lightMap&&(p.lightMap.value=l.lightMap,p.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,p.lightMapTransform)),l.aoMap&&(p.aoMap.value=l.aoMap,p.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,p.aoMapTransform))}function o(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform))}function u(p,l){p.dashSize.value=l.dashSize,p.totalSize.value=l.dashSize+l.gapSize,p.scale.value=l.scale}function c(p,l,x,L){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.size.value=l.size*x,p.scale.value=L*.5,l.map&&(p.map.value=l.map,t(l.map,p.uvTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function h(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.rotation.value=l.rotation,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function m(p,l){p.specular.value.copy(l.specular),p.shininess.value=Math.max(l.shininess,1e-4)}function _(p,l){l.gradientMap&&(p.gradientMap.value=l.gradientMap)}function g(p,l){p.metalness.value=l.metalness,l.metalnessMap&&(p.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,p.metalnessMapTransform)),p.roughness.value=l.roughness,l.roughnessMap&&(p.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,p.roughnessMapTransform)),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)}function v(p,l,x){p.ior.value=l.ior,l.diffuseRoughness>0&&(p.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),l.sheen>0&&(p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),p.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(p.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,p.sheenColorMapTransform)),l.sheenRoughnessMap&&(p.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,p.sheenRoughnessMapTransform))),l.clearcoat>0&&(p.clearcoat.value=l.clearcoat,p.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(p.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,p.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(p.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Mt&&p.clearcoatNormalScale.value.negate())),l.dispersion>0&&(p.dispersion.value=l.dispersion),l.retroreflectivity>0&&(p.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(p.iridescence.value=l.iridescence,p.iridescenceIOR.value=l.iridescenceIOR,p.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(p.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,p.iridescenceMapTransform)),l.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),l.transmission>0&&(p.transmission.value=l.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),l.transmissionMap&&(p.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,p.transmissionMapTransform)),p.thickness.value=l.thickness,l.thicknessMap&&(p.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=l.attenuationDistance,p.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(p.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(p.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=l.specularIntensity,p.specularColor.value.copy(l.specularColor),l.specularColorMap&&(p.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,p.specularColorMapTransform)),l.specularIntensityMap&&(p.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,p.specularIntensityMapTransform))}function M(p,l){l.matcap&&(p.matcap.value=l.matcap)}function D(p,l){const x=n.get(l).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Au(e,n,t,i){let a={},r={};function o(x,L){const R=L.program;i.uniformBlockBinding(x,R,a[x.id])}function u(x,L){let R=a[x.id];R===void 0&&(M(x),R=c(x),a[x.id]=R,x.addEventListener("dispose",p));const A=L.program;i.updateUBOMapping(x,A);const E=n.render.frame;r[x.id]!==E&&(h(x),r[x.id]=E)}function c(x){const L=e.createBuffer(),R=x.__size,A=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,R,A),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function h(x){const L=a[x.id],R=x.uniforms,A=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let E=0,s=R.length;E<s;E++){const S=R[E];if(Array.isArray(S))for(let G=0,P=S.length;G<P;G++)m(S[G],E,G,A);else m(S,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(x,L,R,A){if(g(x,L,R,A)===!0){const E=x.__offset,s=x.value;if(Array.isArray(s)){let S=0;for(let G=0;G<s.length;G++){const P=s[G],O=D(P,!0);_(P,x.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else _(s,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function _(x,L,R){typeof x=="number"||typeof x=="boolean"?L[R]=x:x.isMatrix3?(L[R]=x.elements[0],L[R+1]=x.elements[1],L[R+2]=x.elements[2],L[R+3]=0,L[R+4]=x.elements[3],L[R+5]=x.elements[4],L[R+6]=x.elements[5],L[R+7]=0,L[R+8]=x.elements[6],L[R+9]=x.elements[7],L[R+10]=x.elements[8],L[R+11]=0):ArrayBuffer.isView(x)?L.set(x.subarray(0,L.length-R),R):x.toArray(L,R)}function g(x,L,R,A){const E=x.value,s=L+"_"+R;if(Array.isArray(E)){A[s]===void 0&&(A[s]=[]);const S=A[s];let G=!1;for(let P=0;P<E.length;P++)v(E[P],S,P)===!0&&(G=!0);return G}return v(E,A,s)}function v(x,L,R){if(L[R]===void 0)return typeof x=="number"||typeof x=="boolean"?L[R]=x:ArrayBuffer.isView(x)?L[R]=x.slice():L[R]=x.clone(),!0;{const A=L[R];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return L[R]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function M(x){const L=x.uniforms;let R=0;const A=16;for(let s=0,S=L.length;s<S;s++){const G=Array.isArray(L[s])?L[s]:[L[s]];for(let P=0,O=G.length;P<O;P++){const X=G[P],I=Array.isArray(X.value)?X.value:[X.value],W=Array.isArray(L[s])||Array.isArray(X.value);let Q=R;for(let H=0,$=I.length;H<$;H++){const q=I[H],te=D(q,W),Ee=R%A,xe=Ee%te.boundary,We=Ee+xe;R+=xe,We!==0&&A-We<te.storage&&(R+=A-We),H===0&&(Q=R),R+=te.storage}const Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((R-Q)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Q}}const E=R%A;return E>0&&(R+=A-E),x.__size=R,x.__cache={},this}function D(x,L){const R={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(R.boundary=4,R.storage=4):x.isVector2?(R.boundary=8,R.storage=8):x.isVector3||x.isColor?(R.boundary=16,R.storage=12):x.isVector4?(R.boundary=16,R.storage=16):x.isMatrix3?(R.boundary=16,R.storage=48):x.isMatrix4?(R.boundary=16,R.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(R.boundary=16,R.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),L===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(x){const L=x.target;L.removeEventListener("dispose",p),e.deleteBuffer(a[L.id]),delete a[L.id],delete r[L.id]}function l(){for(const x in a)e.deleteBuffer(a[x]);a={},r={}}return{bind:o,update:u,dispose:l}}const wu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yt=null;function Lu(){return yt===null&&(yt=new Co(wu,16,16,fn,zt),yt.name="DFG_LUT",yt.minFilter=Et,yt.magFilter=Et,yt.wrapS=Gn,yt.wrapT=Gn,yt.generateMipmaps=!1,yt.needsUpdate=!0),yt}class up{constructor(n={}){const{canvas:t=jr(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:u=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:v=Gt}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;const D=v,p=new Set([ir,ar,rr]),l=new Set([Gt,tn,Hn,un,or,sr]),x=new Uint32Array(4),L=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,E=null;const s=[],S=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let O=!1,X=null,I=null,W=null,Q=null;this._outputColorSpace=sn;let Z=0,H=0,$=null,q=-1,te=null;const Ee=new St,xe=new St;let We=null;const K=new Ve(0);let pe=0,be=t.width,Ae=t.height,he=1,ye=null,_t=null;const Le=new St(0,0,be,Ae),je=new St(0,0,be,Ae);let Ze=!1;const Fe=new ja,dt=new Jr;let it=!1,Tt=!1;const Qe=new Vt,Ct=new Be,ut=new St,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function At(){return $===null?he:1}let C=i;function wt(d,w){return t.getContext(d,w)}let $e,et,ae,ot,Te,Ce,b,f,N,j,z,ne,re,k,V,ie,me,T,B,Y,ee,ce,le;try{const d={alpha:!0,depth:a,stencil:r,antialias:u,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yr}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){const w="webgl2";if(C=wt(w,d),C===null)throw wt(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(d){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),tt("WebGLRenderer: "+d.message),d}function Re(){$e=new Nf(C),$e.init(),ee=new vu(C,$e),et=new Ef(C,$e,n,ee),ae=new _u(C,$e),et.reversedDepthBuffer&&g&&ae.buffers.depth.setReversed(!0),I=C.createFramebuffer(),W=C.createFramebuffer(),Q=C.createFramebuffer(),ot=new yf(C),Te=new iu,Ce=new bu(C,$e,ae,Te,et,ee,ot),b=new Df(P),f=new Ns(C),ce=new vf(C,f),N=new Uf(C,f,ot,ce),j=new Of(C,N,f,ce,ot),T=new Ff(C,et,Ce),V=new xf(Te),z=new nu(P,b,$e,et,ce,V),ne=new Ru(P,Te),re=new ru,k=new du($e),me=new bf(P,b,ae,j,M,c),ie=new gu(P,j,et),le=new Au(C,ot,et,ae),B=new Sf(C,$e,ot),Y=new If(C,$e,ot),ot.programs=z.programs,P.capabilities=et,P.extensions=$e,P.properties=Te,P.renderLists=re,P.shadowMap=ie,P.state=ae,P.info=ot}D!==Gt&&(G=new Bf(D,t.width,t.height,u,a,r));const J=new Mu(P,C);this.xr=J,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const d=$e.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){const d=$e.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(d){d===void 0||d===he||(he=d,this.setSize(be,Ae,!1))},this.getSize=function(d){return d.set(be,Ae)},this.setSize=function(d,w,F=!0){if(J.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}be=d,Ae=w,t.width=Math.floor(d*he),t.height=Math.floor(w*he),F===!0&&(t.style.width=d+"px",t.style.height=w+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,d,w)},this.getDrawingBufferSize=function(d){return d.set(be*he,Ae*he).floor()},this.setDrawingBufferSize=function(d,w,F){be=d,Ae=w,he=F,t.width=Math.floor(d*F),t.height=Math.floor(w*F),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,d,w)},this.setEffects=function(d){if(D===Gt){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let w=0;w<d.length;w++)if(d[w].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(Ee)},this.getViewport=function(d){return d.copy(Le)},this.setViewport=function(d,w,F,U){d.isVector4?Le.set(d.x,d.y,d.z,d.w):Le.set(d,w,F,U),ae.viewport(Ee.copy(Le).multiplyScalar(At()).round())},this.getScissor=function(d){return d.copy(je)},this.setScissor=function(d,w,F,U){d.isVector4?je.set(d.x,d.y,d.z,d.w):je.set(d,w,F,U),ae.scissor(xe.copy(je).multiplyScalar(At()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(d){ae.setScissorTest(Ze=d)},this.setOpaqueSort=function(d){ye=d},this.setTransparentSort=function(d){_t=d},this.getClearColor=function(d){return d.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(d=!0,w=!0,F=!0){let U=0;if(d){let y=!1;if($!==null){const oe=$.texture.format;y=p.has(oe)}if(y){const oe=$.texture.type,ge=l.has(oe),se=me.getClearColor(),ue=me.getClearAlpha(),Me=se.r,we=se.g,Oe=se.b;ge?(x[0]=Me,x[1]=we,x[2]=Oe,x[3]=ue,C.clearBufferuiv(C.COLOR,0,x)):(L[0]=Me,L[1]=we,L[2]=Oe,L[3]=ue,C.clearBufferiv(C.COLOR,0,L))}else U|=C.COLOR_BUFFER_BIT}w&&(U|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(U|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&C.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),X=d},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),G!==null&&G.dispose(),me.dispose(),re.dispose(),k.dispose(),Ce.dispose(),Te.dispose(),b.dispose(),j.dispose(),N.dispose(),ce.dispose(),le.dispose(),z.dispose(),J.dispose(),J.removeEventListener("sessionstart",vi),J.removeEventListener("sessionend",Si),Jt.stop()};function Pe(d){d.preventDefault(),Ci("WebGLRenderer: Context Lost."),O=!0}function Se(){Ci("WebGLRenderer: Context Restored."),O=!1;const d=ot.autoReset,w=ie.enabled,F=ie.autoUpdate,U=ie.needsUpdate,y=ie.type;Re(),ot.autoReset=d,ie.enabled=w,ie.autoUpdate=F,ie.needsUpdate=U,ie.type=y}function fe(d){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function De(d){const w=d.target;w.removeEventListener("dispose",De),rt(w)}function rt(d){Pt(d),Te.remove(d)}function Pt(d){const w=Te.get(d).programs;w!==void 0&&(w.forEach(function(F){z.releaseProgram(F)}),(d.isShaderMaterial||d.isNodeMaterial)&&z.releaseShaderCache(d))}this.renderBufferDirect=function(d,w,F,U,y,oe){w===null&&(w=xt);const ge=y.isMesh&&y.matrixWorld.determinantAffine()<0,se=Kr(d,w,F,U,y);ae.setMaterial(U,ge);let ue=F.index,Me=1;if(U.wireframe===!0){if(ue=N.getWireframeAttribute(F),ue===void 0)return;Me=2}const we=F.drawRange,Oe=F.attributes.position;let ve=we.start*Me,Ie=(we.start+we.count)*Me;oe!==null&&(ve=Math.max(ve,oe.start*Me),Ie=Math.min(Ie,(oe.start+oe.count)*Me)),ue!==null?(ve=Math.max(ve,0),Ie=Math.min(Ie,ue.count)):Oe!=null&&(ve=Math.max(ve,0),Ie=Math.min(Ie,Oe.count));const at=Ie-ve;if(at<0||at===1/0)return;ce.setup(y,U,se,F,ue);let Xe,Ke=B;if(ue!==null&&(Xe=f.get(ue),Ke=Y,Ke.setIndex(Xe)),y.isMesh)U.wireframe===!0?(ae.setLineWidth(U.wireframeLinewidth*At()),Ke.setMode(C.LINES)):Ke.setMode(C.TRIANGLES);else if(y.isLine){let pt=U.linewidth;pt===void 0&&(pt=1),ae.setLineWidth(pt*At()),y.isLineSegments?Ke.setMode(C.LINES):y.isLineLoop?Ke.setMode(C.LINE_LOOP):Ke.setMode(C.LINE_STRIP)}else y.isPoints?Ke.setMode(C.POINTS):y.isSprite&&Ke.setMode(C.TRIANGLES);if(y.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ke.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{const pt=y._multiDrawStarts,_e=y._multiDrawCounts,gt=y._multiDrawCount,ke=ue?f.get(ue).bytesPerElement:1,Zt=Te.get(U).currentProgram.getUniforms();for(let ht=0;ht<gt;ht++)Zt.setValue(C,"_gl_DrawID",ht),Ke.render(pt[ht]/ke,_e[ht])}else if(y.isInstancedMesh)Ke.renderInstances(ve,at,y.count);else if(F.isInstancedBufferGeometry){const pt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,_e=Math.min(F.instanceCount,pt);Ke.renderInstances(ve,at,_e)}else Ke.render(ve,at)};function bi(d,w,F,U){X!==null&&d.isNodeMaterial&&X.setObject(U,d),it===!0&&V.setState(d,F,!1),d.transparent===!0&&d.side===Bt&&d.forceSinglePass===!1?(d.side=Mt,d.needsUpdate=!0,gn(d,w,U),d.side=cn,d.needsUpdate=!0,gn(d,w,U),d.side=Bt):gn(d,w,U)}this.compile=function(d,w,F=null){F===null&&(F=d),X!==null&&X.renderStart(d,w,F),E=k.get(F),E.init(w),S.push(E),F.traverseVisible(function(y){y.isLight&&y.layers.test(w.layers)&&(E.pushLight(y),y.castShadow&&E.pushShadow(y))}),d!==F&&d.traverseVisible(function(y){y.isLight&&y.layers.test(w.layers)&&(E.pushLight(y),y.castShadow&&E.pushShadow(y))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,it=V.init(this.clippingPlanes,Tt),it===!0&&V.setGlobalState(this.clippingPlanes,w),X!==null&&ie.render(E.state.shadowsArray,F,w);const U=new Set;return d.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;const oe=y.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const se=oe[ge];bi(se,F,w,y),U.add(se)}else bi(oe,F,w,y),U.add(oe)}),E=S.pop(),X!==null&&X.renderEnd(),U},this.compileAsync=function(d,w,F=null){const U=this.compile(d,w,F);return new Promise(y=>{function oe(){if(U.forEach(function(ge){const ue=Te.get(ge).currentProgram;(ue===void 0||ue.isReady())&&U.delete(ge)}),U.size===0){y(d);return}setTimeout(oe,10)}$e.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Kn=null;function Wr(d){Kn&&Kn(d)}function vi(){Jt.stop()}function Si(){Jt.start()}const Jt=new Lr;Jt.setAnimationLoop(Wr),typeof self!="undefined"&&Jt.setContext(self),this.setAnimationLoop=function(d){Kn=d,J.setAnimationLoop(d),d===null?Jt.stop():Jt.start()},J.addEventListener("sessionstart",vi),J.addEventListener("sessionend",Si),this.render=function(d,w){if(w!==void 0&&w.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(d,w);const F=J.enabled===!0&&J.isPresenting===!0,U=G!==null&&($===null||F)&&G.begin(P,$);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(w),w=J.getCamera()),d.isScene===!0&&d.onBeforeRender(P,d,w,$),E=k.get(d,S.length),E.init(w),E.state.textureUnits=Ce.getTextureUnits(),S.push(E),Qe.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?dt.setFromArrayCamera(w):Fe.setFromProjectionMatrix(Qe,Pi,w.reversedDepth),Tt=this.localClippingEnabled,it=V.init(this.clippingPlanes,Tt),A=re.get(d,s.length),A.init(),s.push(A),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const ge=P.xr.getDepthSensingMesh();ge!==null&&Xn(ge,w,-1/0,P.sortObjects)}Xn(d,w,0,P.sortObjects),A.finish(),X!==null&&X.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(ye,_t),Rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Rt&&me.addToRenderList(A,d),this.info.autoReset===!0&&this.info.reset(),it===!0&&V.beginShadows();const y=E.state.shadowsArray;if(ie.render(y,d,w),it===!0&&V.endShadows(),(U&&G.hasRenderPass())===!1){const ge=A.opaque,se=A.transmissive;if(E.setupLights(),w.isArrayCamera){const ue=w.cameras;if(se.length>0)for(let Me=0,we=ue.length;Me<we;Me++){const Oe=ue[Me];xi(ge,se,d,Oe)}Rt&&me.render(d);for(let Me=0,we=ue.length;Me<we;Me++){const Oe=ue[Me];Ei(A,d,Oe,Oe.viewport)}}else se.length>0&&xi(ge,se,d,w),Rt&&me.render(d),Ei(A,d,w)}$!==null&&H===0&&(Ce.updateMultisampleRenderTarget($),Ce.updateRenderTargetMipmap($)),U&&G.end(P),d.isScene===!0&&d.onAfterRender(P,d,w),ce.resetDefaultState(),q=-1,te=null,S.pop(),S.length>0?(E=S[S.length-1],Ce.setTextureUnits(E.state.textureUnits),it===!0&&V.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,s.pop(),s.length>0?A=s[s.length-1]:A=null,X!==null&&X.renderEnd()};function Xn(d,w,F,U){if(d.visible===!1)return;if(d.layers.test(w.layers)){if(d.isGroup)F=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(w);else if(d.isLight)E.pushLight(d),d.castShadow&&E.pushShadow(d);else if(d.isSprite){const ge=w.isArrayCamera?dt:Fe;if(!d.frustumCulled||d.intersectsFrustum(ge)){U&&ut.setFromMatrixPosition(d.matrixWorld).applyMatrix4(Qe);const se=j.update(d),ue=d.material;ue.visible&&A.push(d,se,ue,F,ut.z,null,w)}}else if(d.isMesh||d.isLine||d.isPoints){const ge=w.isArrayCamera?dt:Fe;if(!d.frustumCulled||d.intersectsFrustum(ge)){const se=j.update(d),ue=d.material;if(U&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),ut.copy(d.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ut.copy(se.boundingSphere.center)),ut.applyMatrix4(d.matrixWorld).applyMatrix4(Qe)),Array.isArray(ue)){const Me=se.groups;for(let we=0,Oe=Me.length;we<Oe;we++){const ve=Me[we],Ie=ue[ve.materialIndex];Ie&&Ie.visible&&A.push(d,se,Ie,F,ut.z,ve,w)}}else ue.visible&&A.push(d,se,ue,F,ut.z,null,w)}}}const oe=d.children;for(let ge=0,se=oe.length;ge<se;ge++)Xn(oe[ge],w,F,U)}function Ei(d,w,F,U){const{opaque:y,transmissive:oe,transparent:ge}=d;E.setupLightsView(F),it===!0&&V.setGlobalState(P.clippingPlanes,F),U&&ae.viewport(Ee.copy(U)),y.length>0&&wn(y,w,F),oe.length>0&&wn(oe,w,F),ge.length>0&&wn(ge,w,F),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function xi(d,w,F,U){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){const ve=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new kt(1,1,{generateMipmaps:!0,type:ve?zt:Gt,minFilter:en,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const oe=E.state.transmissionRenderTarget[U.id],ge=U.viewport||Ee;oe.setSize(ge.z*P.transmissionResolutionScale,ge.w*P.transmissionResolutionScale);const se=P.getRenderTarget(),ue=P.getActiveCubeFace(),Me=P.getActiveMipmapLevel();P.setRenderTarget(oe),P.getClearColor(K),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),Rt&&me.render(F);const we=P.toneMapping;P.toneMapping=Wt;const Oe=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),it===!0&&V.setGlobalState(P.clippingPlanes,U),wn(d,F,U),Ce.updateMultisampleRenderTarget(oe),Ce.updateRenderTargetMipmap(oe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ie=0,at=w.length;Ie<at;Ie++){const Xe=w[Ie],{object:Ke,geometry:pt,material:_e,group:gt}=Xe;if(_e.side===Bt&&Ke.layers.test(U.layers)){const ke=_e.side;_e.side=Mt,_e.needsUpdate=!0,Mi(Ke,F,U,pt,_e,gt),_e.side=ke,_e.needsUpdate=!0,ve=!0}}ve===!0&&(Ce.updateMultisampleRenderTarget(oe),Ce.updateRenderTargetMipmap(oe))}P.setRenderTarget(se,ue,Me),P.setClearColor(K,pe),Oe!==void 0&&(U.viewport=Oe),P.toneMapping=we}function wn(d,w,F){const U=w.isScene===!0?w.overrideMaterial:null;for(let y=0,oe=d.length;y<oe;y++){const ge=d[y],{object:se,geometry:ue,group:Me}=ge;let we=ge.material;we.allowOverride===!0&&U!==null&&(we=U),se.layers.test(F.layers)&&Mi(se,w,F,ue,we,Me)}}function Mi(d,w,F,U,y,oe){X!==null&&y.isNodeMaterial&&X.setObject(d,y),d.onBeforeRender(P,w,F,U,y,oe),d.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),y.onBeforeRender(P,w,F,U,d,oe),y.transparent===!0&&y.side===Bt&&y.forceSinglePass===!1?(y.side=Mt,y.needsUpdate=!0,P.renderBufferDirect(F,w,U,y,d,oe),y.side=cn,y.needsUpdate=!0,P.renderBufferDirect(F,w,U,y,d,oe),y.side=Bt):P.renderBufferDirect(F,w,U,y,d,oe),d.onAfterRender(P,w,F,U,y,oe)}function Ti(d){let w=0;for(const F of d)F.texture!==null&&w++;return w}function gn(d,w,F){w.isScene!==!0&&(w=xt);const U=Te.get(d),y=E.state.lights,oe=E.state.shadowsArray,ge=y.state.version,se=z.getParameters(d,y.state,oe,w,F,E.state.lightProbeGridArray),ue=z.getProgramCacheKey(se);let Me=U.programs;U.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,U.fog=w.fog;const we=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;U.envMap=b.get(d.envMap||U.environment,we),U.envMapRotation=U.environment!==null&&d.envMap===null?w.environmentRotation:d.envMapRotation,Me===void 0&&(d.addEventListener("dispose",De),Me=new Map,U.programs=Me,U.programVariants=new Map);let Oe=Me.get(ue);if(Oe!==void 0){if(U.currentProgram===Oe&&U.lightsStateVersion===ge)return Ai(d,se),Oe}else se.uniforms=z.getUniforms(d),X!==null&&d.isNodeMaterial&&X.build(d,F,se),d.onBeforeCompile(se,P),Oe=z.acquireProgram(se,ue),Me.set(ue,Oe),U.uniforms=se.uniforms;const ve=U.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(ve.clippingPlanes=V.uniform),Ai(d,se),U.needsLights=qr(d),U.lightsStateVersion=ge,U.needsLights&&(ve.ambientLightColor.value=y.state.ambient,ve.sunLights.value=y.state.sun,ve.sunLightShadows.value=y.state.sunShadow,ve.directionalLights.value=y.state.directional,ve.directionalLightShadows.value=y.state.directionalShadow,ve.spotLights.value=y.state.spot,ve.spotLightShadows.value=y.state.spotShadow,ve.rectAreaLights.value=y.state.rectArea,ve.ltc_1.value=y.state.rectAreaLTC1,ve.ltc_2.value=y.state.rectAreaLTC2,ve.pointLights.value=y.state.point,ve.pointLightShadows.value=y.state.pointShadow,ve.hemisphereLights.value=y.state.hemi,ve.sunShadowMatrix.value=y.state.sunShadowMatrix,ve.sunShadowCascade.value=y.state.sunShadowCascade,ve.directionalShadowMatrix.value=y.state.directionalShadowMatrix,ve.spotLightMatrix.value=y.state.spotLightMatrix,ve.spotLightMap.value=y.state.spotLightMap,ve.pointShadowMatrix.value=y.state.pointShadowMatrix),U.numLightProbeGrids=Ti(E.state.lightProbeGridArray),U.currentProgram=Oe,U.uniformsList=null,Oe}function zr(d,w,F,U,y){const oe=Te.get(d),ge=oe.currentProgram.id+","+U+","+y;let se=oe.programVariants.get(ge);return se===void 0?(se=gn(d,w,F),oe.programVariants.set(ge,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=U,oe.toneMapping=y),se}function Ri(d){if(d.uniformsList===null){const w=d.currentProgram.getUniforms();d.uniformsList=On.seqWithValue(w.seq,d.uniforms)}return d.uniformsList}function Ai(d,w){const F=Te.get(d);F.outputColorSpace=w.outputColorSpace,F.batching=w.batching,F.batchingColor=w.batchingColor,F.instancing=w.instancing,F.instancingColor=w.instancingColor,F.instancingMorph=w.instancingMorph,F.skinning=w.skinning,F.morphTargets=w.morphTargets,F.morphNormals=w.morphNormals,F.morphColors=w.morphColors,F.morphTargetsCount=w.morphTargetsCount,F.numClippingPlanes=w.numClippingPlanes,F.numIntersection=w.numClipIntersection,F.vertexAlphas=w.vertexAlphas,F.vertexTangents=w.vertexTangents,F.toneMapping=w.toneMapping}function Kr(d,w,F,U,y){w.isScene!==!0&&(w=xt),Ce.resetTextureUnits();const oe=w.fog,ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?w.environment:null,se=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Je.workingColorSpace,ue=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Me=b.get(U.envMap||ge,ue),we=U.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Oe=!!F.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),ve=!!F.morphAttributes.position,Ie=!!F.morphAttributes.normal,at=!!F.morphAttributes.color;let Xe=Wt;U.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Xe=P.toneMapping);const Ke=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pt=Ke!==void 0?Ke.length:0,_e=Te.get(U),gt=E.state.lights;if(it===!0&&(Tt===!0||d!==te)){const Ye=d===te&&U.id===q;V.setState(U,d,Ye)}let ke=!1,Zt=!1;U.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==gt.state.version||y.isBatchedMesh&&_e.batching===!1||!y.isBatchedMesh&&_e.batching===!0||y.isBatchedMesh&&_e.batchingColor===!0&&y._colorsTexture===null||y.isBatchedMesh&&_e.batchingColor===!1&&y._colorsTexture!==null||y.isInstancedMesh&&_e.instancing===!1||!y.isInstancedMesh&&_e.instancing===!0||y.isSkinnedMesh&&_e.skinning===!1||!y.isSkinnedMesh&&_e.skinning===!0||y.isInstancedMesh&&_e.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&_e.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&_e.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&_e.instancingMorph===!1&&y.morphTexture!==null||_e.envMap!==Me||U.fog===!0&&_e.fog!==oe||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==V.numPlanes||_e.numIntersection!==V.numIntersection)||_e.vertexAlphas!==we||_e.vertexTangents!==Oe||_e.morphTargets!==ve||_e.morphNormals!==Ie||_e.morphColors!==at||_e.morphTargetsCount!==pt||_e.numLightProbeGrids!==Ti(E.state.lightProbeGridArray)?ke=!0:(_e.outputColorSpace!==se||_e.toneMapping!==Xe)&&(Zt=!0):(ke=!0,_e.__version=U.version);let ht=_e.currentProgram;(ke===!0||Zt===!0)&&(ht=Zt===!0?zr(U,w,y,se,Xe):gn(U,w,y),X&&U.isNodeMaterial&&X.onUpdateProgram(U,ht,_e));let Ln=!1,Kt=!1,Qt=!1;const He=ht.getUniforms(),ft=_e.uniforms;if(ae.useProgram(ht.program)&&(Ln=!0,Kt=!0,Qt=!0),U.id!==q&&(q=U.id,Kt=!0),Ln||te!==d){ae.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),He.setValue(C,"projectionMatrix",d.projectionMatrix),He.setValue(C,"viewMatrix",d.matrixWorldInverse);const st=He.map.cameraPosition;st!==void 0&&st.setValue(C,Ct.setFromMatrixPosition(d.matrixWorld)),et.logarithmicDepthBuffer&&He.setValue(C,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&He.setValue(C,"isOrthographic",d.isOrthographicCamera===!0),te!==d&&(te=d,Kt=!0,Qt=!0)}if(_e.needsLights&&(gt.state.sunShadowMap.length>0&&He.setValue(C,"sunShadowMap",gt.state.sunShadowMap,Ce),gt.state.directionalShadowMap.length>0&&He.setValue(C,"directionalShadowMap",gt.state.directionalShadowMap,Ce),gt.state.spotShadowMap.length>0&&He.setValue(C,"spotShadowMap",gt.state.spotShadowMap,Ce),gt.state.pointShadowMap.length>0&&He.setValue(C,"pointShadowMap",gt.state.pointShadowMap,Ce)),y.isSkinnedMesh){He.setOptional(C,y,"bindMatrix"),He.setOptional(C,y,"bindMatrixInverse");const Ye=y.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),He.setValue(C,"boneTexture",Ye.boneTexture,Ce))}y.isBatchedMesh&&(He.setOptional(C,y,"batchingTexture"),He.setValue(C,"batchingTexture",y._matricesTexture,Ce),He.setOptional(C,y,"batchingIdTexture"),He.setValue(C,"batchingIdTexture",y._indirectTexture,Ce),He.setOptional(C,y,"batchingColorTexture"),y._colorsTexture!==null&&He.setValue(C,"batchingColorTexture",y._colorsTexture,Ce));const Dt=F.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&T.update(y,F,ht),(Kt||_e.receiveShadow!==y.receiveShadow)&&(_e.receiveShadow=y.receiveShadow,He.setValue(C,"receiveShadow",y.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&w.environment!==null&&(ft.envMapIntensity.value=w.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Lu()),Kt){if(He.setValue(C,"toneMappingExposure",P.toneMappingExposure),_e.needsLights&&Xr(ft,Qt),oe&&U.fog===!0&&ne.refreshFogUniforms(ft,oe),ne.refreshMaterialUniforms(ft,U,he,Ae,E.state.transmissionRenderTarget[d.id]),_e.needsLights&&_e.numLightProbeGrids>0){const Ye=R;let st=0;for(const It of E.state.lightProbeGridArray)It.texture!==null&&(Ye.textures[st]=It.texture,Ye.min[st]=It.boundingBox.min,Ye.max[st]=It.boundingBox.max,Ye.resolution[st]=It.resolution,Ye.intensity[st]=It.intensity,st++);for(const It in Ye)Ye[It].length=st;ft.probesSH.value=Ye.textures,ft.probesMin.value=Ye.min,ft.probesMax.value=Ye.max,ft.probesResolution.value=Ye.resolution,ft.probesIntensity.value=Ye.intensity}On.upload(C,Ri(_e),ft,Ce)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(On.upload(C,Ri(_e),ft,Ce),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&He.setValue(C,"center",y.center),He.setValue(C,"modelViewMatrix",y.modelViewMatrix),He.setValue(C,"normalMatrix",y.normalMatrix),He.setValue(C,"modelMatrix",y.matrixWorld),U.uniformsGroups!==void 0){const Ye=U.uniformsGroups;for(let st=0,It=Ye.length;st<It;st++){const Li=Ye[st];le.update(Li,ht),le.bind(Li,ht)}}return ht}function Xr(d,w){d.ambientLightColor.needsUpdate=w,d.sunLights.needsUpdate=w,d.sunLightShadows.needsUpdate=w,d.directionalLights.needsUpdate=w,d.directionalLightShadows.needsUpdate=w,d.pointLights.needsUpdate=w,d.pointLightShadows.needsUpdate=w,d.spotLights.needsUpdate=w,d.spotLightShadows.needsUpdate=w,d.rectAreaLights.needsUpdate=w,d.hemisphereLights.needsUpdate=w}function qr(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(d,w,F){const U=Te.get(d);U.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Te.get(d.texture).__webglTexture=w,Te.get(d.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:F,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,w){const F=Te.get(d);F.__webglFramebuffer=w,F.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(d,w=0,F=0){$=d,Z=w,H=F;let U=null,y=!1,oe=!1;if(d){const se=Te.get(d);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(C.FRAMEBUFFER,se.__webglFramebuffer),Ee.copy(d.viewport),xe.copy(d.scissor),We=d.scissorTest,ae.viewport(Ee),ae.scissor(xe),ae.setScissorTest(We),q=-1;return}else if(se.__webglFramebuffer===void 0)Ce.setupRenderTarget(d);else if(se.__hasExternalTextures)Ce.rebindTextures(d,Te.get(d.texture).__webglTexture,Te.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){const we=d.depthTexture;if(se.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(d.width!==we.image.width||d.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(d)}}const ue=d.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(oe=!0);const Me=Te.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(Me[w])?U=Me[w][F]:U=Me[w],y=!0):d.samples>0&&Ce.useMultisampledRTT(d)===!1?U=Te.get(d).__webglMultisampledFramebuffer:Array.isArray(Me)?U=Me[F]:U=Me,Ee.copy(d.viewport),xe.copy(d.scissor),We=d.scissorTest}else Ee.copy(Le).multiplyScalar(he).round(),xe.copy(je).multiplyScalar(he).round(),We=Ze;if(F!==0&&(U=I),ae.bindFramebuffer(C.FRAMEBUFFER,U)&&ae.drawBuffers(d,U),ae.viewport(Ee),ae.scissor(xe),ae.setScissorTest(We),y){const se=Te.get(d.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+w,se.__webglTexture,F)}else if(oe){const se=w;for(let ue=0;ue<d.textures.length;ue++){const Me=Te.get(d.textures[ue]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ue,Me.__webglTexture,F,se)}}else if(d!==null&&F!==0){const se=Te.get(d.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,se.__webglTexture,F)}q=-1};function wi(d){const w=Te.get(d);return(w.__readFormat!==d.format||w.__readType!==d.type)&&(w.__readFormat=d.format,w.__readType=d.type,w.__formatReadable=et.textureFormatReadable(d.format),w.__typeReadable=et.textureTypeReadable(d.type)),w}this.readRenderTargetPixels=function(d,w,F,U,y,oe,ge,se=0){if(!(d&&d.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Te.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&ge!==void 0&&(ue=ue[ge]),Array.isArray(ue)&&(ue=ue[0]),ue){const Me=ae.getBoundFramebuffer(C.READ_FRAMEBUFFER);ae.bindFramebuffer(C.READ_FRAMEBUFFER,ue);try{const we=d.textures[se],Oe=we.format,ve=we.type;d.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ie=wi(we);if(Ie.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=d.width-U&&F>=0&&F<=d.height-y&&C.readPixels(w,F,U,y,ee.convert(Oe),ee.convert(ve),oe)}finally{ae.bindFramebuffer(C.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(d,w,F,U,y,oe,ge,se=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Te.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&ge!==void 0&&(ue=ue[ge]),Array.isArray(ue)&&(ue=ue[0]),ue)if(w>=0&&w<=d.width-U&&F>=0&&F<=d.height-y){const Me=ae.getBoundFramebuffer(C.READ_FRAMEBUFFER);ae.bindFramebuffer(C.READ_FRAMEBUFFER,ue);const we=d.textures[se],Oe=we.format,ve=we.type;d.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ie=wi(we);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(w,F,U,y,ee.convert(Oe),ee.convert(ve),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(C.READ_FRAMEBUFFER,Me);const Xe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Zr(C,Xe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,at),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(at),C.deleteSync(Xe),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,w=null,F=0){const U=Math.pow(2,-F),y=Math.floor(d.image.width*U),oe=Math.floor(d.image.height*U),ge=w!==null?w.x:0,se=w!==null?w.y:0;Ce.setTexture2D(d,0),ae.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,F,0,0,ge,se,y,oe),ae.unbindTexture()},this.copyTextureToTexture=function(d,w,F=null,U=null,y=0,oe=0){let ge,se,ue,Me,we,Oe,ve,Ie,at;const Xe=d.isCompressedTexture?d.mipmaps[oe]:d.image;if(F!==null)ge=F.max.x-F.min.x,se=F.max.y-F.min.y,ue=F.isBox3?F.max.z-F.min.z:1,Me=F.min.x,we=F.min.y,Oe=F.isBox3?F.min.z:0;else{const He=Math.pow(2,-y);ge=Math.floor(d.width*He),se=Math.floor(d.height*He),d.isDataArrayTexture?ue=Xe.depth:d.isData3DTexture?ue=Math.floor(Xe.depth*He):ue=1,Me=0,we=0,Oe=0}U!==null?(ve=U.x,Ie=U.y,at=U.z):(ve=0,Ie=0,at=0);const Ke=ee.convert(w.format),pt=ee.convert(w.type);let _e;w.isData3DTexture?(Ce.setTexture3D(w,0),_e=C.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Ce.setTexture2DArray(w,0),_e=C.TEXTURE_2D_ARRAY):(Ce.setTexture2D(w,0),_e=C.TEXTURE_2D),ae.activeTexture(C.TEXTURE0),ae.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,w.flipY),ae.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),ae.pixelStorei(C.UNPACK_ALIGNMENT,w.unpackAlignment);const gt=ae.getParameter(C.UNPACK_ROW_LENGTH),ke=ae.getParameter(C.UNPACK_IMAGE_HEIGHT),Zt=ae.getParameter(C.UNPACK_SKIP_PIXELS),ht=ae.getParameter(C.UNPACK_SKIP_ROWS),Ln=ae.getParameter(C.UNPACK_SKIP_IMAGES);ae.pixelStorei(C.UNPACK_ROW_LENGTH,Xe.width),ae.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Xe.height),ae.pixelStorei(C.UNPACK_SKIP_PIXELS,Me),ae.pixelStorei(C.UNPACK_SKIP_ROWS,we),ae.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);const Kt=d.isDataArrayTexture||d.isData3DTexture,Qt=w.isDataArrayTexture||w.isData3DTexture;if(d.isDepthTexture){const He=Te.get(d),ft=Te.get(w),Dt=Te.get(He.__renderTarget),Ye=Te.get(ft.__renderTarget);ae.bindFramebuffer(C.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let st=0;st<ue;st++)Kt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(d).__webglTexture,y,Oe+st),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,oe,at+st)),C.blitFramebuffer(Me,we,Me+ge,we+se,ve,Ie,ve+ge,Ie+se,C.DEPTH_BUFFER_BIT,C.NEAREST);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(y!==0||d.isRenderTargetTexture||Te.has(d)){const He=Te.get(d),ft=Te.get(w);ae.bindFramebuffer(C.READ_FRAMEBUFFER,W),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Q);for(let Dt=0;Dt<ue;Dt++)Kt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,He.__webglTexture,y,Oe+Dt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,He.__webglTexture,y),Qt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.__webglTexture,oe,at+Dt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,oe),y!==0?C.blitFramebuffer(Me,we,Me+ge,we+se,ve,Ie,ve+ge,Ie+se,C.COLOR_BUFFER_BIT,C.NEAREST):Qt?C.copyTexSubImage3D(_e,oe,ve,Ie,at+Dt,Me,we,ge,se):C.copyTexSubImage2D(_e,oe,ve,Ie,Me,we,ge,se);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Qt?d.isDataTexture||d.isData3DTexture?C.texSubImage3D(_e,oe,ve,Ie,at,ge,se,ue,Ke,pt,Xe.data):w.isCompressedArrayTexture?C.compressedTexSubImage3D(_e,oe,ve,Ie,at,Xe.width,Xe.height,ue,Ke,Xe.data):C.texSubImage3D(_e,oe,ve,Ie,at,ge,se,ue,Ke,pt,Xe):d.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,ve,Ie,ge,se,Ke,pt,Xe.data):d.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,ve,Ie,Xe.width,Xe.height,Ke,Xe.data):C.texSubImage2D(C.TEXTURE_2D,oe,ve,Ie,ge,se,Ke,pt,Xe);ae.pixelStorei(C.UNPACK_ROW_LENGTH,gt),ae.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke),ae.pixelStorei(C.UNPACK_SKIP_PIXELS,Zt),ae.pixelStorei(C.UNPACK_SKIP_ROWS,ht),ae.pixelStorei(C.UNPACK_SKIP_IMAGES,Ln),oe===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&C.generateMipmap(_e),ae.unbindTexture()},this.initRenderTarget=function(d){Te.get(d).__webglFramebuffer===void 0&&Ce.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?Ce.setTextureCube(d,0):d.isData3DTexture?Ce.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?Ce.setTexture2DArray(d,0):Ce.setTexture2D(d,0),ae.unbindTexture()},this.resetState=function(){Z=0,H=0,$=null,ae.reset(),ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(n),t.unpackColorSpace=Je._getUnpackColorSpace()}}function pp(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},u=e[0].morphTargetsRelative,c=new An;c.morphTargetsRelative=u;let h=0;for(let m=0;m<e.length;++m){const _=e[m];let g=0,v=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in _.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;r[M]===void 0&&(r[M]=[]),r[M].push(_.attributes[M]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in _.morphAttributes){if(!a.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[M].length!==e[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;o[M]===void 0&&(o[M]=[]),o[M].push(_.morphAttributes[M]),v++}if(v!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(n){let M;if(t)M=_.index.count;else if(_.attributes.position!==void 0)M=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,M,m),h+=M}}if(t){let m=0;const _=[];for(let g=0;g<e.length;++g){const v=e[g].index;for(let M=0;M<v.count;++M)_.push(v.getX(M)+m);m+=e[g].attributes.position.count}c.setIndex(_)}for(const m in r){const _=ka(r[m]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;c.setAttribute(m,_)}for(const m in o){const _=o[m][0].length;if(_!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[m]=[];for(let g=0;g<_;++g){const v=[];for(let D=0;D<o[m].length;++D)v.push(o[m][D][g]);const M=ka(v);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;c.morphAttributes[m].push(M)}}}return c}function ka(e){let n,t,i,a=-1,r=0;for(let h=0;h<e.length;++h){const m=e[h];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const _=m.isInterleavedBufferAttribute?Ht:m.gpuType;if(a===-1&&(a=_),a!==_)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*t}const o=new n(r),u=new Mn(o,t,i);let c=0;for(let h=0;h<e.length;++h){const m=e[h];if(m.isInterleavedBufferAttribute){const _=c/t;for(let g=0,v=m.count;g<v;g++)for(let M=0;M<t;M++){const D=m.getComponent(g,M);u.setComponent(g+_,M,D)}}else o.set(m.array,c);c+=m.count*t}return a!==void 0&&(u.gpuType=a),u}const Cu=new Float64Array(1);new Int32Array(Cu.buffer);function Va(e,n){if(n===os)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===di||n===xr){let t=e.getIndex();if(t===null){const r=[],o=e.getAttribute("position");if(o!==void 0){for(let u=0;u<o.count;u++)r.push(u);e.setIndex(r),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===di)for(let r=1;r<=i;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(a),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Pu(e){const n=new Map,t=new Map,i=e.clone();return Hr(e,i,function(a,r){n.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,o=n.get(a),u=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=u.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Hr(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)Hr(e.children[i],n.children[i],t)}class hp extends ss{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Wa(t,Ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wa(t,Ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yu(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=Tn.extractUrlBase(n);o=Tn.resolveURL(h,this.path)}else o=Tn.extractUrlBase(n);this.manager.itemStart(n);const u=function(h){a?a(h):console.error(h),r.manager.itemError(n),r.manager.itemEnd(n)},c=new Mr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(n,function(h){try{r.parse(h,o,function(m){t(m),r.manager.itemEnd(n)},u)}catch(m){u(m)}},i,u)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},u={},c=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(c.decode(new Uint8Array(n,0,4))===kr){try{o[Ue.KHR_BINARY_GLTF]=new Ju(n)}catch(_){a&&a(_);return}r=JSON.parse(o[Ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new lp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const _=this.pluginCallbacks[m](h);_.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[_.name]=_,o[_.name]=!0}if(r.extensionsUsed)for(let m=0;m<r.extensionsUsed.length;++m){const _=r.extensionsUsed[m],g=r.extensionsRequired||[];switch(_){case Ue.KHR_MATERIALS_UNLIT:o[_]=new Uu;break;case Ue.KHR_DRACO_MESH_COMPRESSION:o[_]=new Zu(r,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:o[_]=new Qu;break;case Ue.KHR_MESH_QUANTIZATION:o[_]=new $u;break;default:g.indexOf(_)>=0&&u[_]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+_+'".')}}h.setExtensions(o),h.setPlugins(u),h.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function Du(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function nt(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Nu{constructor(n){this.parser=n,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let h;const m=new Ve(16777215);c.color!==void 0&&m.setRGB(c.color[0],c.color[1],c.color[2],Nt);const _=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new fs(m),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new ls(m),h.distance=_;break;case"spot":h=new cs(m),h.distance=_,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),Ft(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+n),a=Promise.resolve(h),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],u=(r.extensions&&r.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(c){return i._getNodeRef(t.cache,u,c)})}}class Uu{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(n,t,i){const a=[];n.color=new Ve(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Nt),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,sn))}return Promise.all(a)}}class Iu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class yu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(r,r)}return Promise.all(a)}}class Fu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(a)}}class Ou{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_DISPERSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Gu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Bu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,sn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Hu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class ku{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(r[0],r[1],r[2],Nt),Promise.all(a)}}class Vu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Wu{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(r[0],r[1],r[2],Nt),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,sn)),Promise.all(a)}}class zu{constructor(n){this.parser=n,this.name=Ue.EXT_MATERIALS_BUMP}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Ku{constructor(n){this.parser=n,this.name=Ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return nt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Xu{constructor(n){this.parser=n,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class qu{constructor(n){this.parser=n,this.name=Ue.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],u=a.images[o.source];let c=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(c=h)}return i.loadTextureImage(n,o.source,c)}}class ju{constructor(n){this.parser=n,this.name=Ue.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],u=a.images[o.source];let c=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(c=h)}return i.loadTextureImage(n,o.source,c)}}class Wa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(u){const c=a.byteOffset||0,h=a.byteLength||0,m=a.count,_=a.byteStride,g=new Uint8Array(u,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(m,_,g,a.mode,a.filter).then(function(v){return v.buffer}):o.ready.then(function(){const v=new ArrayBuffer(m*_);return o.decodeGltfBuffer(new Uint8Array(v),m,_,g,a.mode,a.filter),v})})}else return null}}class Yu{constructor(n){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const h of a.primitives)if(h.mode!==Lt.TRIANGLES&&h.mode!==Lt.TRIANGLE_STRIP&&h.mode!==Lt.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,u=[],c={};for(const h in o)u.push(this.parser.getDependency("accessor",o[h]).then(m=>(c[h]=m,c[h])));return u.length<1?null:(u.push(this.parser.createNodeMesh(n)),Promise.all(u).then(h=>{const m=h.pop(),_=m.isGroup?m.children:[m],g=h[0].count,v=[];for(const M of _){const D=new Vt,p=new Be,l=new Tr,x=new Be(1,1,1),L=new ds(M.geometry,M.material,g);for(let A=0;A<g;A++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&l.fromBufferAttribute(c.ROTATION,A),c.SCALE&&x.fromBufferAttribute(c.SCALE,A),L.setMatrixAt(A,D.compose(p,l,x));let R=null;for(const A in c)if(A==="_COLOR_0"){const E=c[A];L.instanceColor=new ga(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(R===null){const s=L.geometry;R=new An,R.name=s.name;for(const S in s.attributes)R.setAttribute(S,s.attributes[S]);for(const S in s.morphAttributes)R.morphAttributes[S]=s.morphAttributes[S];s.index!==null&&R.setIndex(s.index),R.morphTargetsRelative=s.morphTargetsRelative;for(const S of s.groups)R.addGroup(S.start,S.count,S.materialIndex);s.boundingBox!==null&&(R.boundingBox=s.boundingBox.clone()),s.boundingSphere!==null&&(R.boundingSphere=s.boundingSphere.clone()),R.drawRange.start=s.drawRange.start,R.drawRange.count=s.drawRange.count,R.userData=Object.assign({},s.userData),L.geometry=R}const E=c[A];R.setAttribute(A,new ga(E.array,E.itemSize,E.normalized))}Rr.prototype.copy.call(L,M),this.parser.assignFinalMaterial(L),v.push(L)}return m.isGroup?(m.clear(),m.add(...v),m):v[0]}))}}const kr="glTF",vn=12,za={JSON:1313821514,BIN:5130562};class Ju{constructor(n){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,vn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kr)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-vn,r=new DataView(n,vn);let o=0;for(;o<a;){const u=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===za.JSON){const h=new Uint8Array(n,vn+o,u);this.content=i.decode(h)}else if(c===za.BIN){const h=vn+o;this.body=n.slice(h,h+u)}o+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Zu{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,u={},c={},h={};for(const m in o){const _=pi[m]||m.toLowerCase();u[_]=o[m]}for(const m in n.attributes){const _=pi[m]||m.toLowerCase();if(o[m]!==void 0){const g=i.accessors[n.attributes[m]],v=on[g.componentType];h[_]=v.name,c[_]=g.normalized===!0}}return t.getDependency("bufferView",r).then(function(m){return new Promise(function(_,g){a.decodeDracoFile(m,function(v){for(const M in v.attributes){const D=v.attributes[M],p=c[M];p!==void 0&&(D.normalized=p)}_(v)},u,h,Nt,g)})})}}class Qu{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),a=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*a,n.offset.x,-n.repeat.x*a,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class $u{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}}class Vr extends Cs{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,u=this.valueSize,c=u*2,h=u*3,m=a-t,_=(i-t)/m,g=_*_,v=g*_,M=n*h,D=M-h,p=-2*v+3*g,l=v-g,x=1-p,L=l-g+_;for(let R=0;R!==u;R++){const A=o[D+R+u],E=o[D+R+c]*m,s=o[M+R+u],S=o[M+R]*m;r[R]=x*A+L*E+p*s+l*S}return r}}const ep=new Tr;class tp extends Vr{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return ep.fromArray(r).normalize().toArray(r),r}}const Lt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},on={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ka={9728:vt,9729:Et,9984:Dn,9985:Ja,9986:ri,9987:en},Xa={33071:Gn,33648:Ya,10497:Bn},ni={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},np={CUBICSPLINE:void 0,LINEAR:wr,STEP:Ls},ii={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ip(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Ar({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),e.DefaultMaterial}function $t(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ft(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function ap(e,n,t){let i=!1,a=!1,r=!1;for(let h=0,m=n.length;h<m;h++){const _=n[h];if(_.POSITION!==void 0&&(i=!0),_.NORMAL!==void 0&&(a=!0),_.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],u=[],c=[];for(let h=0,m=n.length;h<m;h++){const _=n[h];if(i){const g=_.POSITION!==void 0?t.getDependency("accessor",_.POSITION):e.attributes.position;o.push(g)}if(a){const g=_.NORMAL!==void 0?t.getDependency("accessor",_.NORMAL):e.attributes.normal;u.push(g)}if(r){const g=_.COLOR_0!==void 0?t.getDependency("accessor",_.COLOR_0):e.attributes.color;c.push(g)}}return Promise.all([Promise.all(o),Promise.all(u),Promise.all(c)]).then(function(h){const m=h[0],_=h[1],g=h[2];return i&&(e.morphAttributes.position=m),a&&(e.morphAttributes.normal=_),r&&(e.morphAttributes.color=g),e.morphTargetsRelative=!0,e})}function rp(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function op(e){let n;const t=e.extensions&&e.extensions[Ue.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+ai(t.attributes):n=e.indices+":"+ai(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+ai(e.targets[i]);return n}function ai(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function hi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const cp=new Vt;class lp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Du,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,a=-1,r=!1,o=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const c=u.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,r=u.indexOf("Firefox")>-1,o=r?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&a<17||r&&o<98?(this.textureLoader=new us(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ps(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const u={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return $t(r,u,a),Ft(u,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(u)})).then(function(){for(const c of u.scenes)c.updateMatrixWorld();n(u)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let u=0,c=o.length;u<c;u++)n[o[u]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,u)=>{const c=this.associations.get(o);c!=null&&this.associations.set(u,c);for(const[h,m]of o.children.entries())r(m,u.children[h])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(Tn.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=ni[a.type],u=on[a.componentType],c=a.normalized===!0,h=new u(a.count*o);return Promise.resolve(new Mn(h,o,c))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const u=o[0],c=ni[a.type],h=on[a.componentType],m=h.BYTES_PER_ELEMENT,_=m*c,g=a.byteOffset||0,v=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,M=a.normalized===!0;let D,p;if(v&&v!==_){const l=Math.floor(g/v),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+l+":"+a.count;let L=t.cache.get(x);L||(D=new h(u,l*v,a.count*v/m),L=new hs(D,v/m),t.cache.add(x,L)),p=new ms(L,c,g%v/m,M)}else u===null?D=new h(a.count*c):D=new h(u,g,a.count*c),p=new Mn(D,c,M);if(a.sparse!==void 0){const l=ni.SCALAR,x=on[a.sparse.indices.componentType],L=a.sparse.indices.byteOffset||0,R=a.sparse.values.byteOffset||0,A=new x(o[1],L,a.sparse.count*l),E=new h(o[2],R,a.sparse.count*c);u!==null&&(p=new Mn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let s=0,S=A.length;s<S;s++){const G=A[s];if(p.setX(G,E[s*c]),c>=2&&p.setY(G,E[s*c+1]),c>=3&&p.setZ(G,E[s*c+2]),c>=4&&p.setW(G,E[s*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=M}return p})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let u=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(u=c)}return this.loadTextureImage(n,r,u)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],u=r.images[t],c=(u.uri||u.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const h=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=o.name||u.name||"",m.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(m.name=u.uri);const g=(r.samplers||{})[o.sampler]||{};return m.magFilter=Ka[g.magFilter]||Et,m.minFilter=Ka[g.minFilter]||en,m.wrapS=Xa[g.wrapS]||Bn,m.wrapT=Xa[g.wrapT]||Bn,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==vt&&m.minFilter!==Et,a.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(g=>g.clone());const o=a.images[n],u=self.URL||self.webkitURL;let c=o.uri||"",h=!1,m;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)m=i.getDependency("bufferView",o.bufferView).then(function(g){return new Promise(function(v,M){t.parse(g,v,M)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(g){h=!0;const v=new Blob([g],{type:o.mimeType});return c=u.createObjectURL(v),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");m=Promise.resolve(c).then(function(g){return new Promise(function(v,M){let D=v;t.isImageBitmapLoader===!0&&(D=function(p){const l=new fi(p);l.needsUpdate=!0,v(l)}),t.load(Tn.resolveURL(g,r.path),D,void 0,M)})})}const _=m.then(function(g){return h===!0&&u.revokeObjectURL(c),Ft(g,o),g.userData.mimeType=o.mimeType||sp(o.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),g});return this.sourceCache[n]=_,_}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ue.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const c=r.associations.get(o);o=r.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,u),r.associations.set(o,c)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const u="PointsMaterial:"+i.uuid;let c=this.cache.get(u);c||(c=new gs,Qn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(u,c)),i=c}else if(n.isLine){const u="LineBasicMaterial:"+i.uuid;let c=this.cache.get(u);c||(c=new _s,Qn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(u,c)),i=c}if(a||r||o){let u="ClonedMaterial:"+i.uuid+":";a&&(u+="derivative-tangents:"),r&&(u+="vertex-colors:"),o&&(u+="flat-shading:");let c=this.cache.get(u);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(u,c),this.associations.set(c,this.associations.get(i))),i=c}n.material=i}getMaterialType(){return Ar}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const u={},c=r.extensions||{},h=[];if(c[Ue.KHR_MATERIALS_UNLIT]){const _=a[Ue.KHR_MATERIALS_UNLIT];o=_.getMaterialType(),h.push(_.extendParams(u,r,t))}else{const _=r.pbrMetallicRoughness||{};if(u.color=new Ve(1,1,1),u.opacity=1,Array.isArray(_.baseColorFactor)){const g=_.baseColorFactor;u.color.setRGB(g[0],g[1],g[2],Nt),u.opacity=g[3]}_.baseColorTexture!==void 0&&h.push(t.assignTexture(u,"map",_.baseColorTexture,sn)),u.metalness=_.metallicFactor!==void 0?_.metallicFactor:1,u.roughness=_.roughnessFactor!==void 0?_.roughnessFactor:1,_.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(u,"metalnessMap",_.metallicRoughnessTexture)),h.push(t.assignTexture(u,"roughnessMap",_.metallicRoughnessTexture))),o=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(n,u)})))}r.doubleSided===!0&&(u.side=Bt);const m=r.alphaMode||ii.OPAQUE;if(m===ii.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,m===ii.MASK&&(u.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(h.push(t.assignTexture(u,"normalMap",r.normalTexture)),u.normalScale=new mt(1,1),r.normalTexture.scale!==void 0)){const _=r.normalTexture.scale;u.normalScale.set(_,_)}if(r.occlusionTexture!==void 0&&o!==En&&(h.push(t.assignTexture(u,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){const _=r.emissiveFactor;u.emissive=new Ve().setRGB(_[0],_[1],_[2],Nt)}return r.emissiveTexture!==void 0&&o!==En&&h.push(t.assignTexture(u,"emissiveMap",r.emissiveTexture,sn)),Promise.all(h).then(function(){const _=new o(u);return r.name&&(_.name=r.name),Ft(_,r),t.associations.set(_,{materials:n}),r.extensions&&$t(a,_,r),_})}createUniqueName(n){const t=bs.sanitizeNodeName(n||"");if(this.nodeNamesUsed.has(t)){const i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(u){return i[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(c){return qa(c,u,t)})}const o=[];for(let u=0,c=n.length;u<c;u++){const h=n[u],m=op(h),_=a[m];if(_)o.push(_.promise);else{let g;h.extensions&&h.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?g=r(h):g=qa(new An,h,t),h.mode===Lt.TRIANGLE_STRIP?g=g.then(v=>Va(v,xr)):h.mode===Lt.TRIANGLE_FAN&&(g=g.then(v=>Va(v,di))),a[m]={primitive:h,promise:g},o.push(g)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,u=[];for(let c=0,h=o.length;c<h;c++){const m=o[c].material===void 0?ip(this.cache):this.getDependency("material",o[c].material);u.push(m)}return u.push(t.loadGeometries(o)),Promise.all(u).then(async function(c){const h=c.slice(0,c.length-1),m=c[c.length-1],_=[];for(let v=0,M=m.length;v<M;v++){const D=m[v],p=o[v];let l;const x=h[v];if(p.mode===Lt.TRIANGLES||p.mode===Lt.TRIANGLE_STRIP||p.mode===Lt.TRIANGLE_FAN||p.mode===void 0){const L=r.isSkinnedMesh===!0,R=D.hasAttribute("skinIndex")&&D.hasAttribute("skinWeight");L&&R===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),l=L&&R?new vs(D,x):new Yt(D,x),l.isSkinnedMesh===!0&&l.normalizeSkinWeights()}else if(p.mode===Lt.LINES)l=new Ss(D,x);else if(p.mode===Lt.LINE_STRIP)l=new Es(D,x);else if(p.mode===Lt.LINE_LOOP)l=new xs(D,x);else if(p.mode===Lt.POINTS)l=new Ms(D,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(l.geometry.morphAttributes).length>0&&rp(l,r),l.name=t.createUniqueName(r.name||"mesh_"+n),Ft(l,r),p.extensions&&$t(a,l,p),t.assignFinalMaterial(l),_.push(l)}for(let v=0,M=_.length;v<M;v++)t.associations.set(_[v],{meshes:n,primitives:v});if(_.length===1)return r.extensions&&$t(a,_[0],r),_[0];const g=new $n;r.extensions&&$t(a,g,r),t.associations.set(g,{meshes:n});for(let v=0,M=_.length;v<M;v++)g.add(_[v]);return g})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Un(Ts.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new tr(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ft(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,u=[],c=[];for(let h=0,m=o.length;h<m;h++){const _=o[h];if(_){u.push(_);const g=new Vt;r!==null&&g.fromArray(r.array,h*16),c.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Rs(u,c)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],u=[],c=[],h=[],m=[];for(let _=0,g=a.channels.length;_<g;_++){const v=a.channels[_],M=a.samplers[v.sampler],D=v.target,p=D.node,l=a.parameters!==void 0?a.parameters[M.input]:M.input,x=a.parameters!==void 0?a.parameters[M.output]:M.output;D.node!==void 0&&(o.push(this.getDependency("node",p)),u.push(this.getDependency("accessor",l)),c.push(this.getDependency("accessor",x)),h.push(M),m.push(D))}return Promise.all([Promise.all(o),Promise.all(u),Promise.all(c),Promise.all(h),Promise.all(m)]).then(function(_){const g=_[0],v=_[1],M=_[2],D=_[3],p=_[4],l=[];for(let L=0,R=g.length;L<R;L++){const A=g[L],E=v[L],s=M[L],S=D[L],G=p[L];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const P=i._createAnimationTracks(A,E,s,S,G);if(P)for(let O=0;O<P.length;O++)l.push(P[O])}const x=new As(r,void 0,l);return Ft(x,a),x})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(u){if(u.isMesh)for(let c=0,h=a.weights.length;c<h;c++)u.morphTargetInfluences[c]=a.weights[c]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],u=a.children||[];for(let h=0,m=u.length;h<m;h++)o.push(i.getDependency("node",u[h]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),c]).then(function(h){const m=h[0],_=h[1],g=h[2];g!==null&&m.traverse(function(v){v.isSkinnedMesh&&v.bind(g,cp)});for(let v=0,M=_.length;v<M;v++)m.add(_[v]);if(m.userData.pivot!==void 0&&_.length>0){const v=m.userData.pivot,M=_[0];m.pivot=new Be().fromArray(v),m.position.x-=v[0],m.position.y-=v[1],m.position.z-=v[2],M.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",u=[],c=a._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return c&&u.push(c),r.camera!==void 0&&u.push(a.getDependency("camera",r.camera).then(function(h){return a._getNodeRef(a.cameraCache,r.camera,h)})),a._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){u.push(h)}),this.nodeCache[n]=Promise.all(u).then(function(h){let m;if(r.isBone===!0?m=new ws:h.length>1?m=new $n:h.length===1?m=h[0]:m=new Rr,m!==h[0])for(let _=0,g=h.length;_<g;_++)m.add(h[_]);if(r.name&&(m.userData.name=r.name,m.name=o),Ft(m,r),r.extensions&&$t(i,m,r),r.matrix!==void 0){const _=new Vt;_.fromArray(r.matrix),m.applyMatrix4(_)}else r.translation!==void 0&&m.position.fromArray(r.translation),r.rotation!==void 0&&m.quaternion.fromArray(r.rotation),r.scale!==void 0&&m.scale.fromArray(r.scale);if(!a.associations.has(m))a.associations.set(m,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const _=a.associations.get(m);a.associations.set(m,{..._})}return a.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new $n;i.name&&(r.name=a.createUniqueName(i.name)),Ft(r,i),i.extensions&&$t(t,r,i);const o=i.nodes||[],u=[];for(let c=0,h=o.length;c<h;c++)u.push(a.getDependency("node",o[c]));return Promise.all(u).then(function(c){for(let m=0,_=c.length;m<_;m++){const g=c[m];g.parent!==null?r.add(Pu(g)):r.add(g)}const h=m=>{const _=new Map;for(const[g,v]of a.associations)(g instanceof Qn||g instanceof fi)&&_.set(g,v);return m.traverse(g=>{const v=a.associations.get(g);v!=null&&_.set(g,v)}),_};return a.associations=h(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],u=n.name?n.name:n.uuid,c=[];function h(v){v.morphTargetInfluences&&c.push(v.name?v.name:v.uuid)}Xt[r.path]===Xt.weights?(h(n),n.isGroup&&n.children.forEach(h)):c.push(u);let m;switch(Xt[r.path]){case Xt.weights:m=ba;break;case Xt.rotation:m=va;break;case Xt.translation:case Xt.scale:m=_a;break;default:switch(i.itemSize){case 1:m=ba;break;case 2:case 3:default:m=_a;break}break}const _=a.interpolation!==void 0?np[a.interpolation]:wr,g=this._getArrayFromAccessor(i);for(let v=0,M=c.length;v<M;v++){const D=new m(c[v]+"."+Xt[r.path],t.array,g,_);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(D),o.push(D)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=hi(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof va?tp:Vr;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fp(e,n,t){const i=n.attributes,a=new Ps;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],c=u.min,h=u.max;if(c!==void 0&&h!==void 0){if(a.set(new Be(c[0],c[1],c[2]),new Be(h[0],h[1],h[2])),u.normalized){const m=hi(on[u.componentType]);a.min.multiplyScalar(m),a.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const u=new Be,c=new Be;for(let h=0,m=r.length;h<m;h++){const _=r[h];if(_.POSITION!==void 0){const g=t.json.accessors[_.POSITION],v=g.min,M=g.max;if(v!==void 0&&M!==void 0){if(c.setX(Math.max(Math.abs(v[0]),Math.abs(M[0]))),c.setY(Math.max(Math.abs(v[1]),Math.abs(M[1]))),c.setZ(Math.max(Math.abs(v[2]),Math.abs(M[2]))),g.normalized){const D=hi(on[g.componentType]);c.multiplyScalar(D)}u.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(u)}e.boundingBox=a;const o=new Ds;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function qa(e,n,t){const i=n.attributes,a=[];function r(o,u){return t.getDependency("accessor",o).then(function(c){e.setAttribute(u,c)})}for(const o in i){const u=pi[o]||o.toLowerCase();u in e.attributes||a.push(r(i[o],u))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(u){e.setIndex(u)});a.push(o)}return Je.workingColorSpace!==Nt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Ft(e,n),fp(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?ap(e,n.targets,t):e})}var mp=(function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",n="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?u(n):u(e),r,o=WebAssembly.instantiate(a,{}).then(function(l){r=l.instance,r.exports.__wasm_call_ctors()});function u(l){for(var x=new Uint8Array(l.length),L=0;L<l.length;++L){var R=l.charCodeAt(L);x[L]=R>96?R-97:R>64?R-39:R+4}for(var A=0,L=0;L<l.length;++L)x[A++]=x[L]<60?i[x[L]]:(x[L]-60)*64+x[++L];return x.buffer.slice(0,A)}function c(l,x,L,R,A,E,s){var S=l.exports.sbrk,G=R+3&-4,P=S(G*A),O=S(E.length),X=new Uint8Array(l.exports.memory.buffer);X.set(E,O);var I=x(P,R,A,O,E.length);if(I==0&&s&&s(P,G,A),L.set(X.subarray(P,P+R*A)),S(P-S(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},m={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},_=[],g=0;function v(l){var x={object:new Worker(l),pending:0,requests:{}};return x.object.onmessage=function(L){var R=L.data;x.pending-=R.count,x.requests[R.id][R.action](R.value),delete x.requests[R.id]},x}function M(l){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),L=new Blob([x],{type:"text/javascript"}),R=URL.createObjectURL(L),A=_.length;A<l;++A)_[A]=v(R);for(var A=l;A<_.length;++A)_[A].object.postMessage({});_.length=l,URL.revokeObjectURL(R)}function D(l,x,L,R,A){for(var E=_[0],s=1;s<_.length;++s)_[s].pending<E.pending&&(E=_[s]);return new Promise(function(S,G){var P=new Uint8Array(L),O=++g;E.pending+=l,E.requests[O]={resolve:S,reject:G},E.object.postMessage({id:O,count:l,size:x,source:P,mode:R,filter:A},[P.buffer])})}function p(l){var x=l.data;self.ready.then(function(L){if(!x.id)return self.close();try{var R=new Uint8Array(x.count*x.size);c(L,L.exports[x.mode],R,x.count,x.size,x.source,L.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:R},[R.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:o,supported:!0,useWorkers:function(l){M(l)},decodeVertexBuffer:function(l,x,L,R,A){c(r,r.exports.meshopt_decodeVertexBuffer,l,x,L,R,r.exports[h[A]])},decodeIndexBuffer:function(l,x,L,R){c(r,r.exports.meshopt_decodeIndexBuffer,l,x,L,R)},decodeIndexSequence:function(l,x,L,R){c(r,r.exports.meshopt_decodeIndexSequence,l,x,L,R)},decodeGltfBuffer:function(l,x,L,R,A,E){c(r,r.exports[m[A]],l,x,L,R,r.exports[h[E]])},decodeGltfBufferAsync:function(l,x,L,R,A){return _.length>0?D(l,x,L,m[R],h[A]):o.then(function(){var E=new Uint8Array(l*x);return c(r,r.exports[m[R]],E,l,x,L,r.exports[h[A]]),E})}}})();export{hp as G,mp as M,up as W,pp as m};
