(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var ev={exports:{}},Xc={},tv={exports:{}},$e={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bo=Symbol.for("react.element"),Cy=Symbol.for("react.portal"),Ry=Symbol.for("react.fragment"),Ny=Symbol.for("react.strict_mode"),Py=Symbol.for("react.profiler"),Ly=Symbol.for("react.provider"),Dy=Symbol.for("react.context"),Iy=Symbol.for("react.forward_ref"),Uy=Symbol.for("react.suspense"),ky=Symbol.for("react.memo"),Oy=Symbol.for("react.lazy"),am=Symbol.iterator;function Fy(t){return t===null||typeof t!="object"?null:(t=am&&t[am]||t["@@iterator"],typeof t=="function"?t:null)}var nv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},iv=Object.assign,rv={};function fa(t,e,n){this.props=t,this.context=e,this.refs=rv,this.updater=n||nv}fa.prototype.isReactComponent={};fa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};fa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function sv(){}sv.prototype=fa.prototype;function xf(t,e,n){this.props=t,this.context=e,this.refs=rv,this.updater=n||nv}var yf=xf.prototype=new sv;yf.constructor=xf;iv(yf,fa.prototype);yf.isPureReactComponent=!0;var om=Array.isArray,av=Object.prototype.hasOwnProperty,Sf={current:null},ov={key:!0,ref:!0,__self:!0,__source:!0};function lv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)av.call(e,i)&&!ov.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:bo,type:t,key:s,ref:a,props:r,_owner:Sf.current}}function By(t,e){return{$$typeof:bo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Mf(t){return typeof t=="object"&&t!==null&&t.$$typeof===bo}function zy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var lm=/\/+/g;function _u(t,e){return typeof t=="object"&&t!==null&&t.key!=null?zy(""+t.key):e.toString(36)}function zl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case bo:case Cy:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+_u(a,0):i,om(r)?(n="",t!=null&&(n=t.replace(lm,"$&/")+"/"),zl(r,e,n,"",function(c){return c})):r!=null&&(Mf(r)&&(r=By(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(lm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",om(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+_u(s,o);a+=zl(s,e,n,l,r)}else if(l=Fy(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+_u(s,o++),a+=zl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function zo(t,e,n){if(t==null)return t;var i=[],r=0;return zl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Hy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var vn={current:null},Hl={transition:null},Gy={ReactCurrentDispatcher:vn,ReactCurrentBatchConfig:Hl,ReactCurrentOwner:Sf};function cv(){throw Error("act(...) is not supported in production builds of React.")}$e.Children={map:zo,forEach:function(t,e,n){zo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return zo(t,function(){e++}),e},toArray:function(t){return zo(t,function(e){return e})||[]},only:function(t){if(!Mf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};$e.Component=fa;$e.Fragment=Ry;$e.Profiler=Py;$e.PureComponent=xf;$e.StrictMode=Ny;$e.Suspense=Uy;$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gy;$e.act=cv;$e.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=iv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Sf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)av.call(e,l)&&!ov.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:bo,type:t.type,key:r,ref:s,props:i,_owner:a}};$e.createContext=function(t){return t={$$typeof:Dy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ly,_context:t},t.Consumer=t};$e.createElement=lv;$e.createFactory=function(t){var e=lv.bind(null,t);return e.type=t,e};$e.createRef=function(){return{current:null}};$e.forwardRef=function(t){return{$$typeof:Iy,render:t}};$e.isValidElement=Mf;$e.lazy=function(t){return{$$typeof:Oy,_payload:{_status:-1,_result:t},_init:Hy}};$e.memo=function(t,e){return{$$typeof:ky,type:t,compare:e===void 0?null:e}};$e.startTransition=function(t){var e=Hl.transition;Hl.transition={};try{t()}finally{Hl.transition=e}};$e.unstable_act=cv;$e.useCallback=function(t,e){return vn.current.useCallback(t,e)};$e.useContext=function(t){return vn.current.useContext(t)};$e.useDebugValue=function(){};$e.useDeferredValue=function(t){return vn.current.useDeferredValue(t)};$e.useEffect=function(t,e){return vn.current.useEffect(t,e)};$e.useId=function(){return vn.current.useId()};$e.useImperativeHandle=function(t,e,n){return vn.current.useImperativeHandle(t,e,n)};$e.useInsertionEffect=function(t,e){return vn.current.useInsertionEffect(t,e)};$e.useLayoutEffect=function(t,e){return vn.current.useLayoutEffect(t,e)};$e.useMemo=function(t,e){return vn.current.useMemo(t,e)};$e.useReducer=function(t,e,n){return vn.current.useReducer(t,e,n)};$e.useRef=function(t){return vn.current.useRef(t)};$e.useState=function(t){return vn.current.useState(t)};$e.useSyncExternalStore=function(t,e,n){return vn.current.useSyncExternalStore(t,e,n)};$e.useTransition=function(){return vn.current.useTransition()};$e.version="18.3.1";tv.exports=$e;var ie=tv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vy=ie,jy=Symbol.for("react.element"),Wy=Symbol.for("react.fragment"),Xy=Object.prototype.hasOwnProperty,qy=Vy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,$y={key:!0,ref:!0,__self:!0,__source:!0};function uv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Xy.call(e,i)&&!$y.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jy,type:t,key:s,ref:a,props:r,_owner:qy.current}}Xc.Fragment=Wy;Xc.jsx=uv;Xc.jsxs=uv;ev.exports=Xc;var u=ev.exports,dv={exports:{}},zn={},hv={exports:{}},fv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,F){var j=O.length;O.push(F);e:for(;0<j;){var re=j-1>>>1,ce=O[re];if(0<r(ce,F))O[re]=F,O[j]=ce,j=re;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var F=O[0],j=O.pop();if(j!==F){O[0]=j;e:for(var re=0,ce=O.length,Ge=ce>>>1;re<Ge;){var Y=2*(re+1)-1,ve=O[Y],Me=Y+1,Ne=O[Me];if(0>r(ve,j))Me<ce&&0>r(Ne,ve)?(O[re]=Ne,O[Me]=j,re=Me):(O[re]=ve,O[Y]=j,re=Y);else if(Me<ce&&0>r(Ne,j))O[re]=Ne,O[Me]=j,re=Me;else break e}}return F}function r(O,F){var j=O.sortIndex-F.sortIndex;return j!==0?j:O.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,f=null,h=3,g=!1,_=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(O){for(var F=n(c);F!==null;){if(F.callback===null)i(c);else if(F.startTime<=O)i(c),F.sortIndex=F.expirationTime,e(l,F);else break;F=n(c)}}function M(O){if(S=!1,y(O),!_)if(n(l)!==null)_=!0,Q(A);else{var F=n(c);F!==null&&H(M,F.startTime-O)}}function A(O,F){_=!1,S&&(S=!1,p(w),w=-1),g=!0;var j=h;try{for(y(F),f=n(l);f!==null&&(!(f.expirationTime>F)||O&&!k());){var re=f.callback;if(typeof re=="function"){f.callback=null,h=f.priorityLevel;var ce=re(f.expirationTime<=F);F=t.unstable_now(),typeof ce=="function"?f.callback=ce:f===n(l)&&i(l),y(F)}else i(l);f=n(l)}if(f!==null)var Ge=!0;else{var Y=n(c);Y!==null&&H(M,Y.startTime-F),Ge=!1}return Ge}finally{f=null,h=j,g=!1}}var E=!1,v=null,w=-1,L=5,R=-1;function k(){return!(t.unstable_now()-R<L)}function V(){if(v!==null){var O=t.unstable_now();R=O;var F=!0;try{F=v(!0,O)}finally{F?I():(E=!1,v=null)}}else E=!1}var I;if(typeof m=="function")I=function(){m(V)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,X=q.port2;q.port1.onmessage=V,I=function(){X.postMessage(null)}}else I=function(){x(V,0)};function Q(O){v=O,E||(E=!0,I())}function H(O,F){w=x(function(){O(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){_||g||(_=!0,Q(A))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(h){case 1:case 2:case 3:var F=3;break;default:F=h}var j=h;h=F;try{return O()}finally{h=j}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,F){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var j=h;h=O;try{return F()}finally{h=j}},t.unstable_scheduleCallback=function(O,F,j){var re=t.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?re+j:re):j=re,O){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=j+ce,O={id:d++,callback:F,priorityLevel:O,startTime:j,expirationTime:ce,sortIndex:-1},j>re?(O.sortIndex=j,e(c,O),n(l)===null&&O===n(c)&&(S?(p(w),w=-1):S=!0,H(M,j-re))):(O.sortIndex=ce,e(l,O),_||g||(_=!0,Q(A))),O},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(O){var F=h;return function(){var j=h;h=F;try{return O.apply(this,arguments)}finally{h=j}}}})(fv);hv.exports=fv;var Yy=hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ky=ie,Bn=Yy;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pv=new Set,io={};function hs(t,e){na(t,e),na(t+"Capture",e)}function na(t,e){for(io[t]=e,t=0;t<e.length;t++)pv.add(e[t])}var Qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Id=Object.prototype.hasOwnProperty,Zy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cm={},um={};function Jy(t){return Id.call(um,t)?!0:Id.call(cm,t)?!1:Zy.test(t)?um[t]=!0:(cm[t]=!0,!1)}function Qy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function eS(t,e,n,i){if(e===null||typeof e>"u"||Qy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function _n(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Qt[t]=new _n(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Qt[e]=new _n(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Qt[t]=new _n(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Qt[t]=new _n(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Qt[t]=new _n(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Qt[t]=new _n(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Qt[t]=new _n(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Qt[t]=new _n(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Qt[t]=new _n(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ef=/[\-:]([a-z])/g;function wf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ef,wf);Qt[e]=new _n(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ef,wf);Qt[e]=new _n(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ef,wf);Qt[e]=new _n(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Qt[t]=new _n(t,1,!1,t.toLowerCase(),null,!1,!1)});Qt.xlinkHref=new _n("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Qt[t]=new _n(t,1,!1,t.toLowerCase(),null,!0,!0)});function Tf(t,e,n,i){var r=Qt.hasOwnProperty(e)?Qt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(eS(e,n,r,i)&&(n=null),i||r===null?Jy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var rr=Ky.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ho=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Is=Symbol.for("react.fragment"),bf=Symbol.for("react.strict_mode"),Ud=Symbol.for("react.profiler"),mv=Symbol.for("react.provider"),gv=Symbol.for("react.context"),Af=Symbol.for("react.forward_ref"),kd=Symbol.for("react.suspense"),Od=Symbol.for("react.suspense_list"),Cf=Symbol.for("react.memo"),pr=Symbol.for("react.lazy"),vv=Symbol.for("react.offscreen"),dm=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=dm&&t[dm]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Object.assign,xu;function ka(t){if(xu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);xu=e&&e[1]||""}return`
`+xu+t}var yu=!1;function Su(t,e){if(!t||yu)return"";yu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{yu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ka(t):""}function tS(t){switch(t.tag){case 5:return ka(t.type);case 16:return ka("Lazy");case 13:return ka("Suspense");case 19:return ka("SuspenseList");case 0:case 2:case 15:return t=Su(t.type,!1),t;case 11:return t=Su(t.type.render,!1),t;case 1:return t=Su(t.type,!0),t;default:return""}}function Fd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Is:return"Fragment";case Ds:return"Portal";case Ud:return"Profiler";case bf:return"StrictMode";case kd:return"Suspense";case Od:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case gv:return(t.displayName||"Context")+".Consumer";case mv:return(t._context.displayName||"Context")+".Provider";case Af:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Cf:return e=t.displayName||null,e!==null?e:Fd(t.type)||"Memo";case pr:e=t._payload,t=t._init;try{return Fd(t(e))}catch{}}return null}function nS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Fd(e);case 8:return e===bf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Pr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _v(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function iS(t){var e=_v(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Go(t){t._valueTracker||(t._valueTracker=iS(t))}function xv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=_v(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function oc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Bd(t,e){var n=e.checked;return wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function hm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Pr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yv(t,e){e=e.checked,e!=null&&Tf(t,"checked",e,!1)}function zd(t,e){yv(t,e);var n=Pr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Hd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Hd(t,e.type,Pr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function fm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Hd(t,e,n){(e!=="number"||oc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Oa=Array.isArray;function qs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Pr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Gd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return wt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function pm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(Oa(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Pr(n)}}function Sv(t,e){var n=Pr(e.value),i=Pr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function mm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Mv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Mv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Vo,Ev=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Vo=Vo||document.createElement("div"),Vo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Vo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ro(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},rS=["Webkit","ms","Moz","O"];Object.keys(Va).forEach(function(t){rS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Va[e]=Va[t]})});function wv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Va.hasOwnProperty(t)&&Va[t]?(""+e).trim():e+"px"}function Tv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=wv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var sS=wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function jd(t,e){if(e){if(sS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function Wd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xd=null;function Rf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qd=null,$s=null,Ys=null;function gm(t){if(t=Ro(t)){if(typeof qd!="function")throw Error(se(280));var e=t.stateNode;e&&(e=Zc(e),qd(t.stateNode,t.type,e))}}function bv(t){$s?Ys?Ys.push(t):Ys=[t]:$s=t}function Av(){if($s){var t=$s,e=Ys;if(Ys=$s=null,gm(t),e)for(t=0;t<e.length;t++)gm(e[t])}}function Cv(t,e){return t(e)}function Rv(){}var Mu=!1;function Nv(t,e,n){if(Mu)return t(e,n);Mu=!0;try{return Cv(t,e,n)}finally{Mu=!1,($s!==null||Ys!==null)&&(Rv(),Av())}}function so(t,e){var n=t.stateNode;if(n===null)return null;var i=Zc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var $d=!1;if(Qi)try{var ya={};Object.defineProperty(ya,"passive",{get:function(){$d=!0}}),window.addEventListener("test",ya,ya),window.removeEventListener("test",ya,ya)}catch{$d=!1}function aS(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var ja=!1,lc=null,cc=!1,Yd=null,oS={onError:function(t){ja=!0,lc=t}};function lS(t,e,n,i,r,s,a,o,l){ja=!1,lc=null,aS.apply(oS,arguments)}function cS(t,e,n,i,r,s,a,o,l){if(lS.apply(this,arguments),ja){if(ja){var c=lc;ja=!1,lc=null}else throw Error(se(198));cc||(cc=!0,Yd=c)}}function fs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Pv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function vm(t){if(fs(t)!==t)throw Error(se(188))}function uS(t){var e=t.alternate;if(!e){if(e=fs(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return vm(r),t;if(s===i)return vm(r),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function Lv(t){return t=uS(t),t!==null?Dv(t):null}function Dv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Dv(t);if(e!==null)return e;t=t.sibling}return null}var Iv=Bn.unstable_scheduleCallback,_m=Bn.unstable_cancelCallback,dS=Bn.unstable_shouldYield,hS=Bn.unstable_requestPaint,Rt=Bn.unstable_now,fS=Bn.unstable_getCurrentPriorityLevel,Nf=Bn.unstable_ImmediatePriority,Uv=Bn.unstable_UserBlockingPriority,uc=Bn.unstable_NormalPriority,pS=Bn.unstable_LowPriority,kv=Bn.unstable_IdlePriority,qc=null,Ni=null;function mS(t){if(Ni&&typeof Ni.onCommitFiberRoot=="function")try{Ni.onCommitFiberRoot(qc,t,void 0,(t.current.flags&128)===128)}catch{}}var pi=Math.clz32?Math.clz32:_S,gS=Math.log,vS=Math.LN2;function _S(t){return t>>>=0,t===0?32:31-(gS(t)/vS|0)|0}var jo=64,Wo=4194304;function Fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function dc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Fa(o):(s&=a,s!==0&&(i=Fa(s)))}else a=n&~r,a!==0?i=Fa(a):s!==0&&(i=Fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-pi(e),r=1<<n,i|=t[n],e&=~r;return i}function xS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-pi(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=xS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Kd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ov(){var t=jo;return jo<<=1,!(jo&4194240)&&(jo=64),t}function Eu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ao(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-pi(e),t[e]=n}function SS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-pi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Pf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-pi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var lt=0;function Fv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Bv,Lf,zv,Hv,Gv,Zd=!1,Xo=[],Er=null,wr=null,Tr=null,ao=new Map,oo=new Map,gr=[],MS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xm(t,e){switch(t){case"focusin":case"focusout":Er=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":ao.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":oo.delete(e.pointerId)}}function Sa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ro(e),e!==null&&Lf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function ES(t,e,n,i,r){switch(e){case"focusin":return Er=Sa(Er,t,e,n,i,r),!0;case"dragenter":return wr=Sa(wr,t,e,n,i,r),!0;case"mouseover":return Tr=Sa(Tr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ao.set(s,Sa(ao.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,oo.set(s,Sa(oo.get(s)||null,t,e,n,i,r)),!0}return!1}function Vv(t){var e=Jr(t.target);if(e!==null){var n=fs(e);if(n!==null){if(e=n.tag,e===13){if(e=Pv(n),e!==null){t.blockedOn=e,Gv(t.priority,function(){zv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Jd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Xd=i,n.target.dispatchEvent(i),Xd=null}else return e=Ro(n),e!==null&&Lf(e),t.blockedOn=n,!1;e.shift()}return!0}function ym(t,e,n){Gl(t)&&n.delete(e)}function wS(){Zd=!1,Er!==null&&Gl(Er)&&(Er=null),wr!==null&&Gl(wr)&&(wr=null),Tr!==null&&Gl(Tr)&&(Tr=null),ao.forEach(ym),oo.forEach(ym)}function Ma(t,e){t.blockedOn===e&&(t.blockedOn=null,Zd||(Zd=!0,Bn.unstable_scheduleCallback(Bn.unstable_NormalPriority,wS)))}function lo(t){function e(r){return Ma(r,t)}if(0<Xo.length){Ma(Xo[0],t);for(var n=1;n<Xo.length;n++){var i=Xo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Er!==null&&Ma(Er,t),wr!==null&&Ma(wr,t),Tr!==null&&Ma(Tr,t),ao.forEach(e),oo.forEach(e),n=0;n<gr.length;n++)i=gr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<gr.length&&(n=gr[0],n.blockedOn===null);)Vv(n),n.blockedOn===null&&gr.shift()}var Ks=rr.ReactCurrentBatchConfig,hc=!0;function TS(t,e,n,i){var r=lt,s=Ks.transition;Ks.transition=null;try{lt=1,Df(t,e,n,i)}finally{lt=r,Ks.transition=s}}function bS(t,e,n,i){var r=lt,s=Ks.transition;Ks.transition=null;try{lt=4,Df(t,e,n,i)}finally{lt=r,Ks.transition=s}}function Df(t,e,n,i){if(hc){var r=Jd(t,e,n,i);if(r===null)Du(t,e,i,fc,n),xm(t,i);else if(ES(r,t,e,n,i))i.stopPropagation();else if(xm(t,i),e&4&&-1<MS.indexOf(t)){for(;r!==null;){var s=Ro(r);if(s!==null&&Bv(s),s=Jd(t,e,n,i),s===null&&Du(t,e,i,fc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Du(t,e,i,null,n)}}var fc=null;function Jd(t,e,n,i){if(fc=null,t=Rf(i),t=Jr(t),t!==null)if(e=fs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Pv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return fc=t,null}function jv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(fS()){case Nf:return 1;case Uv:return 4;case uc:case pS:return 16;case kv:return 536870912;default:return 16}default:return 16}}var yr=null,If=null,Vl=null;function Wv(){if(Vl)return Vl;var t,e=If,n=e.length,i,r="value"in yr?yr.value:yr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Vl=r.slice(t,1<i?1-i:void 0)}function jl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function qo(){return!0}function Sm(){return!1}function Hn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?qo:Sm,this.isPropagationStopped=Sm,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=qo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=qo)},persist:function(){},isPersistent:qo}),e}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uf=Hn(pa),Co=wt({},pa,{view:0,detail:0}),AS=Hn(Co),wu,Tu,Ea,$c=wt({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(wu=t.screenX-Ea.screenX,Tu=t.screenY-Ea.screenY):Tu=wu=0,Ea=t),wu)},movementY:function(t){return"movementY"in t?t.movementY:Tu}}),Mm=Hn($c),CS=wt({},$c,{dataTransfer:0}),RS=Hn(CS),NS=wt({},Co,{relatedTarget:0}),bu=Hn(NS),PS=wt({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=Hn(PS),DS=wt({},pa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),IS=Hn(DS),US=wt({},pa,{data:0}),Em=Hn(US),kS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},OS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=FS[t])?!!e[t]:!1}function kf(){return BS}var zS=wt({},Co,{key:function(t){if(t.key){var e=kS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?OS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kf,charCode:function(t){return t.type==="keypress"?jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),HS=Hn(zS),GS=wt({},$c,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=Hn(GS),VS=wt({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kf}),jS=Hn(VS),WS=wt({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),XS=Hn(WS),qS=wt({},$c,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=Hn(qS),YS=[9,13,27,32],Of=Qi&&"CompositionEvent"in window,Wa=null;Qi&&"documentMode"in document&&(Wa=document.documentMode);var KS=Qi&&"TextEvent"in window&&!Wa,Xv=Qi&&(!Of||Wa&&8<Wa&&11>=Wa),Tm=" ",bm=!1;function qv(t,e){switch(t){case"keyup":return YS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $v(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Us=!1;function ZS(t,e){switch(t){case"compositionend":return $v(e);case"keypress":return e.which!==32?null:(bm=!0,Tm);case"textInput":return t=e.data,t===Tm&&bm?null:t;default:return null}}function JS(t,e){if(Us)return t==="compositionend"||!Of&&qv(t,e)?(t=Wv(),Vl=If=yr=null,Us=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xv&&e.locale!=="ko"?null:e.data;default:return null}}var QS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!QS[t.type]:e==="textarea"}function Yv(t,e,n,i){bv(i),e=pc(e,"onChange"),0<e.length&&(n=new Uf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Xa=null,co=null;function eM(t){a_(t,0)}function Yc(t){var e=Fs(t);if(xv(e))return t}function tM(t,e){if(t==="change")return e}var Kv=!1;if(Qi){var Au;if(Qi){var Cu="oninput"in document;if(!Cu){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),Cu=typeof Cm.oninput=="function"}Au=Cu}else Au=!1;Kv=Au&&(!document.documentMode||9<document.documentMode)}function Rm(){Xa&&(Xa.detachEvent("onpropertychange",Zv),co=Xa=null)}function Zv(t){if(t.propertyName==="value"&&Yc(co)){var e=[];Yv(e,co,t,Rf(t)),Nv(eM,e)}}function nM(t,e,n){t==="focusin"?(Rm(),Xa=e,co=n,Xa.attachEvent("onpropertychange",Zv)):t==="focusout"&&Rm()}function iM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yc(co)}function rM(t,e){if(t==="click")return Yc(e)}function sM(t,e){if(t==="input"||t==="change")return Yc(e)}function aM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _i=typeof Object.is=="function"?Object.is:aM;function uo(t,e){if(_i(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Id.call(e,r)||!_i(t[r],e[r]))return!1}return!0}function Nm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,e){var n=Nm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nm(n)}}function Jv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Jv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Qv(){for(var t=window,e=oc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=oc(t.document)}return e}function Ff(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function oM(t){var e=Qv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Jv(n.ownerDocument.documentElement,n)){if(i!==null&&Ff(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Pm(n,s);var a=Pm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var lM=Qi&&"documentMode"in document&&11>=document.documentMode,ks=null,Qd=null,qa=null,eh=!1;function Lm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;eh||ks==null||ks!==oc(i)||(i=ks,"selectionStart"in i&&Ff(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&uo(qa,i)||(qa=i,i=pc(Qd,"onSelect"),0<i.length&&(e=new Uf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function $o(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Os={animationend:$o("Animation","AnimationEnd"),animationiteration:$o("Animation","AnimationIteration"),animationstart:$o("Animation","AnimationStart"),transitionend:$o("Transition","TransitionEnd")},Ru={},e_={};Qi&&(e_=document.createElement("div").style,"AnimationEvent"in window||(delete Os.animationend.animation,delete Os.animationiteration.animation,delete Os.animationstart.animation),"TransitionEvent"in window||delete Os.transitionend.transition);function Kc(t){if(Ru[t])return Ru[t];if(!Os[t])return t;var e=Os[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in e_)return Ru[t]=e[n];return t}var t_=Kc("animationend"),n_=Kc("animationiteration"),i_=Kc("animationstart"),r_=Kc("transitionend"),s_=new Map,Dm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kr(t,e){s_.set(t,e),hs(e,[t])}for(var Nu=0;Nu<Dm.length;Nu++){var Pu=Dm[Nu],cM=Pu.toLowerCase(),uM=Pu[0].toUpperCase()+Pu.slice(1);kr(cM,"on"+uM)}kr(t_,"onAnimationEnd");kr(n_,"onAnimationIteration");kr(i_,"onAnimationStart");kr("dblclick","onDoubleClick");kr("focusin","onFocus");kr("focusout","onBlur");kr(r_,"onTransitionEnd");na("onMouseEnter",["mouseout","mouseover"]);na("onMouseLeave",["mouseout","mouseover"]);na("onPointerEnter",["pointerout","pointerover"]);na("onPointerLeave",["pointerout","pointerover"]);hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ba="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ba));function Im(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,cS(i,e,void 0,t),t.currentTarget=null}function a_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Im(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Im(r,o,c),s=l}}}if(cc)throw t=Yd,cc=!1,Yd=null,t}function ft(t,e){var n=e[sh];n===void 0&&(n=e[sh]=new Set);var i=t+"__bubble";n.has(i)||(o_(e,t,2,!1),n.add(i))}function Lu(t,e,n){var i=0;e&&(i|=4),o_(n,t,i,e)}var Yo="_reactListening"+Math.random().toString(36).slice(2);function ho(t){if(!t[Yo]){t[Yo]=!0,pv.forEach(function(n){n!=="selectionchange"&&(dM.has(n)||Lu(n,!1,t),Lu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Yo]||(e[Yo]=!0,Lu("selectionchange",!1,e))}}function o_(t,e,n,i){switch(jv(e)){case 1:var r=TS;break;case 4:r=bS;break;default:r=Df}n=r.bind(null,e,n,t),r=void 0,!$d||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Du(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Jr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Nv(function(){var c=s,d=Rf(n),f=[];e:{var h=s_.get(t);if(h!==void 0){var g=Uf,_=t;switch(t){case"keypress":if(jl(n)===0)break e;case"keydown":case"keyup":g=HS;break;case"focusin":_="focus",g=bu;break;case"focusout":_="blur",g=bu;break;case"beforeblur":case"afterblur":g=bu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=RS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=jS;break;case t_:case n_:case i_:g=LS;break;case r_:g=XS;break;case"scroll":g=AS;break;case"wheel":g=$S;break;case"copy":case"cut":case"paste":g=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=wm}var S=(e&4)!==0,x=!S&&t==="scroll",p=S?h!==null?h+"Capture":null:h;S=[];for(var m=c,y;m!==null;){y=m;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,p!==null&&(M=so(m,p),M!=null&&S.push(fo(m,M,y)))),x)break;m=m.return}0<S.length&&(h=new g(h,_,null,n,d),f.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&n!==Xd&&(_=n.relatedTarget||n.fromElement)&&(Jr(_)||_[er]))break e;if((g||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,g?(_=n.relatedTarget||n.toElement,g=c,_=_?Jr(_):null,_!==null&&(x=fs(_),_!==x||_.tag!==5&&_.tag!==6)&&(_=null)):(g=null,_=c),g!==_)){if(S=Mm,M="onMouseLeave",p="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=wm,M="onPointerLeave",p="onPointerEnter",m="pointer"),x=g==null?h:Fs(g),y=_==null?h:Fs(_),h=new S(M,m+"leave",g,n,d),h.target=x,h.relatedTarget=y,M=null,Jr(d)===c&&(S=new S(p,m+"enter",_,n,d),S.target=y,S.relatedTarget=x,M=S),x=M,g&&_)t:{for(S=g,p=_,m=0,y=S;y;y=ms(y))m++;for(y=0,M=p;M;M=ms(M))y++;for(;0<m-y;)S=ms(S),m--;for(;0<y-m;)p=ms(p),y--;for(;m--;){if(S===p||p!==null&&S===p.alternate)break t;S=ms(S),p=ms(p)}S=null}else S=null;g!==null&&Um(f,h,g,S,!1),_!==null&&x!==null&&Um(f,x,_,S,!0)}}e:{if(h=c?Fs(c):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var A=tM;else if(Am(h))if(Kv)A=sM;else{A=iM;var E=nM}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(A=rM);if(A&&(A=A(t,c))){Yv(f,A,n,d);break e}E&&E(t,h,c),t==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Hd(h,"number",h.value)}switch(E=c?Fs(c):window,t){case"focusin":(Am(E)||E.contentEditable==="true")&&(ks=E,Qd=c,qa=null);break;case"focusout":qa=Qd=ks=null;break;case"mousedown":eh=!0;break;case"contextmenu":case"mouseup":case"dragend":eh=!1,Lm(f,n,d);break;case"selectionchange":if(lM)break;case"keydown":case"keyup":Lm(f,n,d)}var v;if(Of)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Us?qv(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(Xv&&n.locale!=="ko"&&(Us||w!=="onCompositionStart"?w==="onCompositionEnd"&&Us&&(v=Wv()):(yr=d,If="value"in yr?yr.value:yr.textContent,Us=!0)),E=pc(c,w),0<E.length&&(w=new Em(w,t,null,n,d),f.push({event:w,listeners:E}),v?w.data=v:(v=$v(n),v!==null&&(w.data=v)))),(v=KS?ZS(t,n):JS(t,n))&&(c=pc(c,"onBeforeInput"),0<c.length&&(d=new Em("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:c}),d.data=v))}a_(f,e)})}function fo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function pc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=so(t,n),s!=null&&i.unshift(fo(t,s,r)),s=so(t,e),s!=null&&i.push(fo(t,s,r))),t=t.return}return i}function ms(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Um(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=so(n,s),l!=null&&a.unshift(fo(n,l,o))):r||(l=so(n,s),l!=null&&a.push(fo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var hM=/\r\n?/g,fM=/\u0000|\uFFFD/g;function km(t){return(typeof t=="string"?t:""+t).replace(hM,`
`).replace(fM,"")}function Ko(t,e,n){if(e=km(e),km(t)!==e&&n)throw Error(se(425))}function mc(){}var th=null,nh=null;function ih(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var rh=typeof setTimeout=="function"?setTimeout:void 0,pM=typeof clearTimeout=="function"?clearTimeout:void 0,Om=typeof Promise=="function"?Promise:void 0,mM=typeof queueMicrotask=="function"?queueMicrotask:typeof Om<"u"?function(t){return Om.resolve(null).then(t).catch(gM)}:rh;function gM(t){setTimeout(function(){throw t})}function Iu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),lo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);lo(e)}function br(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Fm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ma=Math.random().toString(36).slice(2),Ai="__reactFiber$"+ma,po="__reactProps$"+ma,er="__reactContainer$"+ma,sh="__reactEvents$"+ma,vM="__reactListeners$"+ma,_M="__reactHandles$"+ma;function Jr(t){var e=t[Ai];if(e)return e;for(var n=t.parentNode;n;){if(e=n[er]||n[Ai]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Fm(t);t!==null;){if(n=t[Ai])return n;t=Fm(t)}return e}t=n,n=t.parentNode}return null}function Ro(t){return t=t[Ai]||t[er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Fs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function Zc(t){return t[po]||null}var ah=[],Bs=-1;function Or(t){return{current:t}}function pt(t){0>Bs||(t.current=ah[Bs],ah[Bs]=null,Bs--)}function dt(t,e){Bs++,ah[Bs]=t.current,t.current=e}var Lr={},ln=Or(Lr),Tn=Or(!1),rs=Lr;function ia(t,e){var n=t.type.contextTypes;if(!n)return Lr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function bn(t){return t=t.childContextTypes,t!=null}function gc(){pt(Tn),pt(ln)}function Bm(t,e,n){if(ln.current!==Lr)throw Error(se(168));dt(ln,e),dt(Tn,n)}function l_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,nS(t)||"Unknown",r));return wt({},n,i)}function vc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Lr,rs=ln.current,dt(ln,t),dt(Tn,Tn.current),!0}function zm(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=l_(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,pt(Tn),pt(ln),dt(ln,t)):pt(Tn),dt(Tn,n)}var Gi=null,Jc=!1,Uu=!1;function c_(t){Gi===null?Gi=[t]:Gi.push(t)}function xM(t){Jc=!0,c_(t)}function Fr(){if(!Uu&&Gi!==null){Uu=!0;var t=0,e=lt;try{var n=Gi;for(lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Gi=null,Jc=!1}catch(r){throw Gi!==null&&(Gi=Gi.slice(t+1)),Iv(Nf,Fr),r}finally{lt=e,Uu=!1}}return null}var zs=[],Hs=0,_c=null,xc=0,qn=[],$n=0,ss=null,Xi=1,qi="";function Kr(t,e){zs[Hs++]=xc,zs[Hs++]=_c,_c=t,xc=e}function u_(t,e,n){qn[$n++]=Xi,qn[$n++]=qi,qn[$n++]=ss,ss=t;var i=Xi;t=qi;var r=32-pi(i)-1;i&=~(1<<r),n+=1;var s=32-pi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Xi=1<<32-pi(e)+r|n<<r|i,qi=s+t}else Xi=1<<s|n<<r|i,qi=t}function Bf(t){t.return!==null&&(Kr(t,1),u_(t,1,0))}function zf(t){for(;t===_c;)_c=zs[--Hs],zs[Hs]=null,xc=zs[--Hs],zs[Hs]=null;for(;t===ss;)ss=qn[--$n],qn[$n]=null,qi=qn[--$n],qn[$n]=null,Xi=qn[--$n],qn[$n]=null}var kn=null,Un=null,yt=!1,di=null;function d_(t,e){var n=Kn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Hm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,kn=t,Un=br(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,kn=t,Un=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:Xi,overflow:qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Kn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,kn=t,Un=null,!0):!1;default:return!1}}function oh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function lh(t){if(yt){var e=Un;if(e){var n=e;if(!Hm(t,e)){if(oh(t))throw Error(se(418));e=br(n.nextSibling);var i=kn;e&&Hm(t,e)?d_(i,n):(t.flags=t.flags&-4097|2,yt=!1,kn=t)}}else{if(oh(t))throw Error(se(418));t.flags=t.flags&-4097|2,yt=!1,kn=t}}}function Gm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;kn=t}function Zo(t){if(t!==kn)return!1;if(!yt)return Gm(t),yt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ih(t.type,t.memoizedProps)),e&&(e=Un)){if(oh(t))throw h_(),Error(se(418));for(;e;)d_(t,e),e=br(e.nextSibling)}if(Gm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Un=br(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Un=null}}else Un=kn?br(t.stateNode.nextSibling):null;return!0}function h_(){for(var t=Un;t;)t=br(t.nextSibling)}function ra(){Un=kn=null,yt=!1}function Hf(t){di===null?di=[t]:di.push(t)}var yM=rr.ReactCurrentBatchConfig;function wa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function Jo(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Vm(t){var e=t._init;return e(t._payload)}function f_(t){function e(p,m){if(t){var y=p.deletions;y===null?(p.deletions=[m],p.flags|=16):y.push(m)}}function n(p,m){if(!t)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=Nr(p,m),p.index=0,p.sibling=null,p}function s(p,m,y){return p.index=y,t?(y=p.alternate,y!==null?(y=y.index,y<m?(p.flags|=2,m):y):(p.flags|=2,m)):(p.flags|=1048576,m)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,m,y,M){return m===null||m.tag!==6?(m=Gu(y,p.mode,M),m.return=p,m):(m=r(m,y),m.return=p,m)}function l(p,m,y,M){var A=y.type;return A===Is?d(p,m,y.props.children,M,y.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===pr&&Vm(A)===m.type)?(M=r(m,y.props),M.ref=wa(p,m,y),M.return=p,M):(M=Zl(y.type,y.key,y.props,null,p.mode,M),M.ref=wa(p,m,y),M.return=p,M)}function c(p,m,y,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Vu(y,p.mode,M),m.return=p,m):(m=r(m,y.children||[]),m.return=p,m)}function d(p,m,y,M,A){return m===null||m.tag!==7?(m=ns(y,p.mode,M,A),m.return=p,m):(m=r(m,y),m.return=p,m)}function f(p,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Gu(""+m,p.mode,y),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ho:return y=Zl(m.type,m.key,m.props,null,p.mode,y),y.ref=wa(p,null,m),y.return=p,y;case Ds:return m=Vu(m,p.mode,y),m.return=p,m;case pr:var M=m._init;return f(p,M(m._payload),y)}if(Oa(m)||xa(m))return m=ns(m,p.mode,y,null),m.return=p,m;Jo(p,m)}return null}function h(p,m,y,M){var A=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return A!==null?null:o(p,m,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ho:return y.key===A?l(p,m,y,M):null;case Ds:return y.key===A?c(p,m,y,M):null;case pr:return A=y._init,h(p,m,A(y._payload),M)}if(Oa(y)||xa(y))return A!==null?null:d(p,m,y,M,null);Jo(p,y)}return null}function g(p,m,y,M,A){if(typeof M=="string"&&M!==""||typeof M=="number")return p=p.get(y)||null,o(m,p,""+M,A);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ho:return p=p.get(M.key===null?y:M.key)||null,l(m,p,M,A);case Ds:return p=p.get(M.key===null?y:M.key)||null,c(m,p,M,A);case pr:var E=M._init;return g(p,m,y,E(M._payload),A)}if(Oa(M)||xa(M))return p=p.get(y)||null,d(m,p,M,A,null);Jo(m,M)}return null}function _(p,m,y,M){for(var A=null,E=null,v=m,w=m=0,L=null;v!==null&&w<y.length;w++){v.index>w?(L=v,v=null):L=v.sibling;var R=h(p,v,y[w],M);if(R===null){v===null&&(v=L);break}t&&v&&R.alternate===null&&e(p,v),m=s(R,m,w),E===null?A=R:E.sibling=R,E=R,v=L}if(w===y.length)return n(p,v),yt&&Kr(p,w),A;if(v===null){for(;w<y.length;w++)v=f(p,y[w],M),v!==null&&(m=s(v,m,w),E===null?A=v:E.sibling=v,E=v);return yt&&Kr(p,w),A}for(v=i(p,v);w<y.length;w++)L=g(v,p,w,y[w],M),L!==null&&(t&&L.alternate!==null&&v.delete(L.key===null?w:L.key),m=s(L,m,w),E===null?A=L:E.sibling=L,E=L);return t&&v.forEach(function(k){return e(p,k)}),yt&&Kr(p,w),A}function S(p,m,y,M){var A=xa(y);if(typeof A!="function")throw Error(se(150));if(y=A.call(y),y==null)throw Error(se(151));for(var E=A=null,v=m,w=m=0,L=null,R=y.next();v!==null&&!R.done;w++,R=y.next()){v.index>w?(L=v,v=null):L=v.sibling;var k=h(p,v,R.value,M);if(k===null){v===null&&(v=L);break}t&&v&&k.alternate===null&&e(p,v),m=s(k,m,w),E===null?A=k:E.sibling=k,E=k,v=L}if(R.done)return n(p,v),yt&&Kr(p,w),A;if(v===null){for(;!R.done;w++,R=y.next())R=f(p,R.value,M),R!==null&&(m=s(R,m,w),E===null?A=R:E.sibling=R,E=R);return yt&&Kr(p,w),A}for(v=i(p,v);!R.done;w++,R=y.next())R=g(v,p,w,R.value,M),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?w:R.key),m=s(R,m,w),E===null?A=R:E.sibling=R,E=R);return t&&v.forEach(function(V){return e(p,V)}),yt&&Kr(p,w),A}function x(p,m,y,M){if(typeof y=="object"&&y!==null&&y.type===Is&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ho:e:{for(var A=y.key,E=m;E!==null;){if(E.key===A){if(A=y.type,A===Is){if(E.tag===7){n(p,E.sibling),m=r(E,y.props.children),m.return=p,p=m;break e}}else if(E.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===pr&&Vm(A)===E.type){n(p,E.sibling),m=r(E,y.props),m.ref=wa(p,E,y),m.return=p,p=m;break e}n(p,E);break}else e(p,E);E=E.sibling}y.type===Is?(m=ns(y.props.children,p.mode,M,y.key),m.return=p,p=m):(M=Zl(y.type,y.key,y.props,null,p.mode,M),M.ref=wa(p,m,y),M.return=p,p=M)}return a(p);case Ds:e:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(p,m.sibling),m=r(m,y.children||[]),m.return=p,p=m;break e}else{n(p,m);break}else e(p,m);m=m.sibling}m=Vu(y,p.mode,M),m.return=p,p=m}return a(p);case pr:return E=y._init,x(p,m,E(y._payload),M)}if(Oa(y))return _(p,m,y,M);if(xa(y))return S(p,m,y,M);Jo(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(p,m.sibling),m=r(m,y),m.return=p,p=m):(n(p,m),m=Gu(y,p.mode,M),m.return=p,p=m),a(p)):n(p,m)}return x}var sa=f_(!0),p_=f_(!1),yc=Or(null),Sc=null,Gs=null,Gf=null;function Vf(){Gf=Gs=Sc=null}function jf(t){var e=yc.current;pt(yc),t._currentValue=e}function ch(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){Sc=t,Gf=Gs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(En=!0),t.firstContext=null)}function Qn(t){var e=t._currentValue;if(Gf!==t)if(t={context:t,memoizedValue:e,next:null},Gs===null){if(Sc===null)throw Error(se(308));Gs=t,Sc.dependencies={lanes:0,firstContext:t}}else Gs=Gs.next=t;return e}var Qr=null;function Wf(t){Qr===null?Qr=[t]:Qr.push(t)}function m_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Wf(e)):(n.next=r.next,r.next=n),e.interleaved=n,tr(t,i)}function tr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var mr=!1;function Xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function g_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ki(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ar(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,et&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,tr(t,n)}return r=i.interleaved,r===null?(e.next=e,Wf(i)):(e.next=r.next,r.next=e),i.interleaved=e,tr(t,n)}function Wl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Pf(t,n)}}function jm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Mc(t,e,n,i){var r=t.updateQueue;mr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,d=c=l=null,o=s;do{var h=o.lane,g=o.eventTime;if((i&h)===h){d!==null&&(d=d.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,S=o;switch(h=e,g=n,S.tag){case 1:if(_=S.payload,typeof _=="function"){f=_.call(g,f,h);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,h=typeof _=="function"?_.call(g,f,h):_,h==null)break e;f=wt({},f,h);break e;case 2:mr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else g={eventTime:g,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=g,l=f):d=d.next=g,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(d===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);os|=a,t.lanes=a,t.memoizedState=f}}function Wm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var No={},Pi=Or(No),mo=Or(No),go=Or(No);function es(t){if(t===No)throw Error(se(174));return t}function qf(t,e){switch(dt(go,e),dt(mo,t),dt(Pi,No),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Vd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Vd(e,t)}pt(Pi),dt(Pi,e)}function aa(){pt(Pi),pt(mo),pt(go)}function v_(t){es(go.current);var e=es(Pi.current),n=Vd(e,t.type);e!==n&&(dt(mo,t),dt(Pi,n))}function $f(t){mo.current===t&&(pt(Pi),pt(mo))}var St=Or(0);function Ec(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ku=[];function Yf(){for(var t=0;t<ku.length;t++)ku[t]._workInProgressVersionPrimary=null;ku.length=0}var Xl=rr.ReactCurrentDispatcher,Ou=rr.ReactCurrentBatchConfig,as=0,Mt=null,Ft=null,Vt=null,wc=!1,$a=!1,vo=0,SM=0;function nn(){throw Error(se(321))}function Kf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_i(t[n],e[n]))return!1;return!0}function Zf(t,e,n,i,r,s){if(as=s,Mt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xl.current=t===null||t.memoizedState===null?TM:bM,t=n(i,r),$a){s=0;do{if($a=!1,vo=0,25<=s)throw Error(se(301));s+=1,Vt=Ft=null,e.updateQueue=null,Xl.current=AM,t=n(i,r)}while($a)}if(Xl.current=Tc,e=Ft!==null&&Ft.next!==null,as=0,Vt=Ft=Mt=null,wc=!1,e)throw Error(se(300));return t}function Jf(){var t=vo!==0;return vo=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?Mt.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function ei(){if(Ft===null){var t=Mt.alternate;t=t!==null?t.memoizedState:null}else t=Ft.next;var e=Vt===null?Mt.memoizedState:Vt.next;if(e!==null)Vt=e,Ft=t;else{if(t===null)throw Error(se(310));Ft=t,t={memoizedState:Ft.memoizedState,baseState:Ft.baseState,baseQueue:Ft.baseQueue,queue:Ft.queue,next:null},Vt===null?Mt.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function _o(t,e){return typeof e=="function"?e(t):e}function Fu(t){var e=ei(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Ft,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((as&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,Mt.lanes|=d,os|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,_i(i,e.memoizedState)||(En=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Mt.lanes|=s,os|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Bu(t){var e=ei(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);_i(s,e.memoizedState)||(En=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function __(){}function x_(t,e){var n=Mt,i=ei(),r=e(),s=!_i(i.memoizedState,r);if(s&&(i.memoizedState=r,En=!0),i=i.queue,Qf(M_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Vt!==null&&Vt.memoizedState.tag&1){if(n.flags|=2048,xo(9,S_.bind(null,n,i,r,e),void 0,null),jt===null)throw Error(se(349));as&30||y_(n,e,r)}return r}function y_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Mt.updateQueue,e===null?(e={lastEffect:null,stores:null},Mt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function S_(t,e,n,i){e.value=n,e.getSnapshot=i,E_(e)&&w_(t)}function M_(t,e,n){return n(function(){E_(e)&&w_(t)})}function E_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_i(t,n)}catch{return!0}}function w_(t){var e=tr(t,1);e!==null&&mi(e,t,1,-1)}function Xm(t){var e=bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_o,lastRenderedState:t},e.queue=t,t=t.dispatch=wM.bind(null,Mt,t),[e.memoizedState,t]}function xo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Mt.updateQueue,e===null?(e={lastEffect:null,stores:null},Mt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function T_(){return ei().memoizedState}function ql(t,e,n,i){var r=bi();Mt.flags|=t,r.memoizedState=xo(1|e,n,void 0,i===void 0?null:i)}function Qc(t,e,n,i){var r=ei();i=i===void 0?null:i;var s=void 0;if(Ft!==null){var a=Ft.memoizedState;if(s=a.destroy,i!==null&&Kf(i,a.deps)){r.memoizedState=xo(e,n,s,i);return}}Mt.flags|=t,r.memoizedState=xo(1|e,n,s,i)}function qm(t,e){return ql(8390656,8,t,e)}function Qf(t,e){return Qc(2048,8,t,e)}function b_(t,e){return Qc(4,2,t,e)}function A_(t,e){return Qc(4,4,t,e)}function C_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function R_(t,e,n){return n=n!=null?n.concat([t]):null,Qc(4,4,C_.bind(null,e,t),n)}function ep(){}function N_(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function P_(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function L_(t,e,n){return as&21?(_i(n,e)||(n=Ov(),Mt.lanes|=n,os|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,En=!0),t.memoizedState=n)}function MM(t,e){var n=lt;lt=n!==0&&4>n?n:4,t(!0);var i=Ou.transition;Ou.transition={};try{t(!1),e()}finally{lt=n,Ou.transition=i}}function D_(){return ei().memoizedState}function EM(t,e,n){var i=Rr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},I_(t))U_(e,n);else if(n=m_(t,e,n,i),n!==null){var r=pn();mi(n,t,i,r),k_(n,e,i)}}function wM(t,e,n){var i=Rr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(I_(t))U_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,_i(o,a)){var l=e.interleaved;l===null?(r.next=r,Wf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=m_(t,e,r,i),n!==null&&(r=pn(),mi(n,t,i,r),k_(n,e,i))}}function I_(t){var e=t.alternate;return t===Mt||e!==null&&e===Mt}function U_(t,e){$a=wc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function k_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Pf(t,n)}}var Tc={readContext:Qn,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},TM={readContext:Qn,useCallback:function(t,e){return bi().memoizedState=[t,e===void 0?null:e],t},useContext:Qn,useEffect:qm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ql(4194308,4,C_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ql(4194308,4,t,e)},useInsertionEffect:function(t,e){return ql(4,2,t,e)},useMemo:function(t,e){var n=bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=EM.bind(null,Mt,t),[i.memoizedState,t]},useRef:function(t){var e=bi();return t={current:t},e.memoizedState=t},useState:Xm,useDebugValue:ep,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=Xm(!1),e=t[0];return t=MM.bind(null,t[1]),bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Mt,r=bi();if(yt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),jt===null)throw Error(se(349));as&30||y_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,qm(M_.bind(null,i,s,t),[t]),i.flags|=2048,xo(9,S_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=bi(),e=jt.identifierPrefix;if(yt){var n=qi,i=Xi;n=(i&~(1<<32-pi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=vo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=SM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},bM={readContext:Qn,useCallback:N_,useContext:Qn,useEffect:Qf,useImperativeHandle:R_,useInsertionEffect:b_,useLayoutEffect:A_,useMemo:P_,useReducer:Fu,useRef:T_,useState:function(){return Fu(_o)},useDebugValue:ep,useDeferredValue:function(t){var e=ei();return L_(e,Ft.memoizedState,t)},useTransition:function(){var t=Fu(_o)[0],e=ei().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:D_,unstable_isNewReconciler:!1},AM={readContext:Qn,useCallback:N_,useContext:Qn,useEffect:Qf,useImperativeHandle:R_,useInsertionEffect:b_,useLayoutEffect:A_,useMemo:P_,useReducer:Bu,useRef:T_,useState:function(){return Bu(_o)},useDebugValue:ep,useDeferredValue:function(t){var e=ei();return Ft===null?e.memoizedState=t:L_(e,Ft.memoizedState,t)},useTransition:function(){var t=Bu(_o)[0],e=ei().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:D_,unstable_isNewReconciler:!1};function ci(t,e){if(t&&t.defaultProps){e=wt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function uh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:wt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var eu={isMounted:function(t){return(t=t._reactInternals)?fs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=pn(),r=Rr(t),s=Ki(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ar(t,s,r),e!==null&&(mi(e,t,r,i),Wl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=pn(),r=Rr(t),s=Ki(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ar(t,s,r),e!==null&&(mi(e,t,r,i),Wl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=pn(),i=Rr(t),r=Ki(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ar(t,r,i),e!==null&&(mi(e,t,i,n),Wl(e,t,i))}};function $m(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!uo(n,i)||!uo(r,s):!0}function O_(t,e,n){var i=!1,r=Lr,s=e.contextType;return typeof s=="object"&&s!==null?s=Qn(s):(r=bn(e)?rs:ln.current,i=e.contextTypes,s=(i=i!=null)?ia(t,r):Lr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=eu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Ym(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&eu.enqueueReplaceState(e,e.state,null)}function dh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Xf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Qn(s):(s=bn(e)?rs:ln.current,r.context=ia(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(uh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&eu.enqueueReplaceState(r,r.state,null),Mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function oa(t,e){try{var n="",i=e;do n+=tS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function zu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function hh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var CM=typeof WeakMap=="function"?WeakMap:Map;function F_(t,e,n){n=Ki(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ac||(Ac=!0,Mh=i),hh(t,e)},n}function B_(t,e,n){n=Ki(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){hh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){hh(t,e),typeof i!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Km(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new CM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=GM.bind(null,t,e,n),e.then(t,t))}function Zm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Jm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ki(-1,1),e.tag=2,Ar(n,e,1))),n.lanes|=1),t)}var RM=rr.ReactCurrentOwner,En=!1;function fn(t,e,n,i){e.child=t===null?p_(e,null,n,i):sa(e,t.child,n,i)}function Qm(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=Zf(t,e,n,i,s,r),n=Jf(),t!==null&&!En?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(yt&&n&&Bf(e),e.flags|=1,fn(t,e,i,r),e.child)}function eg(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!lp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,z_(t,e,s,i,r)):(t=Zl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:uo,n(a,i)&&t.ref===e.ref)return nr(t,e,r)}return e.flags|=1,t=Nr(s,i),t.ref=e.ref,t.return=e,e.child=t}function z_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(uo(s,i)&&t.ref===e.ref)if(En=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(En=!0);else return e.lanes=t.lanes,nr(t,e,r)}return fh(t,e,n,i,r)}function H_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(js,Ln),Ln|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,dt(js,Ln),Ln|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,dt(js,Ln),Ln|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,dt(js,Ln),Ln|=i;return fn(t,e,r,n),e.child}function G_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function fh(t,e,n,i,r){var s=bn(n)?rs:ln.current;return s=ia(e,s),Zs(e,r),n=Zf(t,e,n,i,s,r),i=Jf(),t!==null&&!En?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,nr(t,e,r)):(yt&&i&&Bf(e),e.flags|=1,fn(t,e,n,r),e.child)}function tg(t,e,n,i,r){if(bn(n)){var s=!0;vc(e)}else s=!1;if(Zs(e,r),e.stateNode===null)$l(t,e),O_(e,n,i),dh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Qn(c):(c=bn(n)?rs:ln.current,c=ia(e,c));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Ym(e,a,i,c),mr=!1;var h=e.memoizedState;a.state=h,Mc(e,i,a,r),l=e.memoizedState,o!==i||h!==l||Tn.current||mr?(typeof d=="function"&&(uh(e,n,d,i),l=e.memoizedState),(o=mr||$m(e,n,o,i,h,l,c))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,g_(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:ci(e.type,o),a.props=c,f=e.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Qn(l):(l=bn(n)?rs:ln.current,l=ia(e,l));var g=n.getDerivedStateFromProps;(d=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||h!==l)&&Ym(e,a,i,l),mr=!1,h=e.memoizedState,a.state=h,Mc(e,i,a,r);var _=e.memoizedState;o!==f||h!==_||Tn.current||mr?(typeof g=="function"&&(uh(e,n,g,i),_=e.memoizedState),(c=mr||$m(e,n,c,i,h,_,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return ph(t,e,n,i,s,r)}function ph(t,e,n,i,r,s){G_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&zm(e,n,!1),nr(t,e,s);i=e.stateNode,RM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=sa(e,t.child,null,s),e.child=sa(e,null,o,s)):fn(t,e,o,s),e.memoizedState=i.state,r&&zm(e,n,!0),e.child}function V_(t){var e=t.stateNode;e.pendingContext?Bm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Bm(t,e.context,!1),qf(t,e.containerInfo)}function ng(t,e,n,i,r){return ra(),Hf(r),e.flags|=256,fn(t,e,n,i),e.child}var mh={dehydrated:null,treeContext:null,retryLane:0};function gh(t){return{baseLanes:t,cachePool:null,transitions:null}}function j_(t,e,n){var i=e.pendingProps,r=St.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),dt(St,r&1),t===null)return lh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=iu(a,i,0,null),t=ns(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=gh(n),e.memoizedState=mh,t):tp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return NM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Nr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Nr(o,s):(s=ns(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?gh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=mh,i}return s=t.child,t=s.sibling,i=Nr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function tp(t,e){return e=iu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Qo(t,e,n,i){return i!==null&&Hf(i),sa(e,t.child,null,n),t=tp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function NM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=zu(Error(se(422))),Qo(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=iu({mode:"visible",children:i.children},r,0,null),s=ns(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&sa(e,t.child,null,a),e.child.memoizedState=gh(a),e.memoizedState=mh,s);if(!(e.mode&1))return Qo(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(se(419)),i=zu(s,i,void 0),Qo(t,e,a,i)}if(o=(a&t.childLanes)!==0,En||o){if(i=jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,tr(t,r),mi(i,t,r,-1))}return op(),i=zu(Error(se(421))),Qo(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=VM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Un=br(r.nextSibling),kn=e,yt=!0,di=null,t!==null&&(qn[$n++]=Xi,qn[$n++]=qi,qn[$n++]=ss,Xi=t.id,qi=t.overflow,ss=e),e=tp(e,i.children),e.flags|=4096,e)}function ig(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),ch(t.return,e,n)}function Hu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function W_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(fn(t,e,i.children,n),i=St.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ig(t,n,e);else if(t.tag===19)ig(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(dt(St,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Ec(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Hu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Ec(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Hu(e,!0,n,null,s);break;case"together":Hu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function $l(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function nr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),os|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Nr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Nr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function PM(t,e,n){switch(e.tag){case 3:V_(e),ra();break;case 5:v_(e);break;case 1:bn(e.type)&&vc(e);break;case 4:qf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;dt(yc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(dt(St,St.current&1),e.flags|=128,null):n&e.child.childLanes?j_(t,e,n):(dt(St,St.current&1),t=nr(t,e,n),t!==null?t.sibling:null);dt(St,St.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return W_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),dt(St,St.current),i)break;return null;case 22:case 23:return e.lanes=0,H_(t,e,n)}return nr(t,e,n)}var X_,vh,q_,$_;X_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};vh=function(){};q_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,es(Pi.current);var s=null;switch(n){case"input":r=Bd(t,r),i=Bd(t,i),s=[];break;case"select":r=wt({},r,{value:void 0}),i=wt({},i,{value:void 0}),s=[];break;case"textarea":r=Gd(t,r),i=Gd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=mc)}jd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(io.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(io.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ft("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ta(t,e){if(!yt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function LM(t,e,n){var i=e.pendingProps;switch(zf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return bn(e.type)&&gc(),rn(e),null;case 3:return i=e.stateNode,aa(),pt(Tn),pt(ln),Yf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Zo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,di!==null&&(Th(di),di=null))),vh(t,e),rn(e),null;case 5:$f(e);var r=es(go.current);if(n=e.type,t!==null&&e.stateNode!=null)q_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return rn(e),null}if(t=es(Pi.current),Zo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ai]=e,i[po]=s,t=(e.mode&1)!==0,n){case"dialog":ft("cancel",i),ft("close",i);break;case"iframe":case"object":case"embed":ft("load",i);break;case"video":case"audio":for(r=0;r<Ba.length;r++)ft(Ba[r],i);break;case"source":ft("error",i);break;case"img":case"image":case"link":ft("error",i),ft("load",i);break;case"details":ft("toggle",i);break;case"input":hm(i,s),ft("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ft("invalid",i);break;case"textarea":pm(i,s),ft("invalid",i)}jd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ko(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ko(i.textContent,o,t),r=["children",""+o]):io.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&ft("scroll",i)}switch(n){case"input":Go(i),fm(i,s,!0);break;case"textarea":Go(i),mm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=mc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Mv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ai]=e,t[po]=i,X_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Wd(n,i),n){case"dialog":ft("cancel",t),ft("close",t),r=i;break;case"iframe":case"object":case"embed":ft("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ba.length;r++)ft(Ba[r],t);r=i;break;case"source":ft("error",t),r=i;break;case"img":case"image":case"link":ft("error",t),ft("load",t),r=i;break;case"details":ft("toggle",t),r=i;break;case"input":hm(t,i),r=Bd(t,i),ft("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=wt({},i,{value:void 0}),ft("invalid",t);break;case"textarea":pm(t,i),r=Gd(t,i),ft("invalid",t);break;default:r=i}jd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Tv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ev(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ro(t,l):typeof l=="number"&&ro(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(io.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ft("scroll",t):l!=null&&Tf(t,s,l,a))}switch(n){case"input":Go(t),fm(t,i,!1);break;case"textarea":Go(t),mm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Pr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?qs(t,!!i.multiple,s,!1):i.defaultValue!=null&&qs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=mc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return rn(e),null;case 6:if(t&&e.stateNode!=null)$_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=es(go.current),es(Pi.current),Zo(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ai]=e,(s=i.nodeValue!==n)&&(t=kn,t!==null))switch(t.tag){case 3:Ko(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ko(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ai]=e,e.stateNode=i}return rn(e),null;case 13:if(pt(St),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(yt&&Un!==null&&e.mode&1&&!(e.flags&128))h_(),ra(),e.flags|=98560,s=!1;else if(s=Zo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(se(317));s[Ai]=e}else ra(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;rn(e),s=!1}else di!==null&&(Th(di),di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||St.current&1?Bt===0&&(Bt=3):op())),e.updateQueue!==null&&(e.flags|=4),rn(e),null);case 4:return aa(),vh(t,e),t===null&&ho(e.stateNode.containerInfo),rn(e),null;case 10:return jf(e.type._context),rn(e),null;case 17:return bn(e.type)&&gc(),rn(e),null;case 19:if(pt(St),s=e.memoizedState,s===null)return rn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ta(s,!1);else{if(Bt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Ec(t),a!==null){for(e.flags|=128,Ta(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return dt(St,St.current&1|2),e.child}t=t.sibling}s.tail!==null&&Rt()>la&&(e.flags|=128,i=!0,Ta(s,!1),e.lanes=4194304)}else{if(!i)if(t=Ec(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!yt)return rn(e),null}else 2*Rt()-s.renderingStartTime>la&&n!==1073741824&&(e.flags|=128,i=!0,Ta(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Rt(),e.sibling=null,n=St.current,dt(St,i?n&1|2:n&1),e):(rn(e),null);case 22:case 23:return ap(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ln&1073741824&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function DM(t,e){switch(zf(e),e.tag){case 1:return bn(e.type)&&gc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return aa(),pt(Tn),pt(ln),Yf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return $f(e),null;case 13:if(pt(St),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));ra()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pt(St),null;case 4:return aa(),null;case 10:return jf(e.type._context),null;case 22:case 23:return ap(),null;case 24:return null;default:return null}}var el=!1,on=!1,IM=typeof WeakSet=="function"?WeakSet:Set,we=null;function Vs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){At(t,e,i)}else n.current=null}function _h(t,e,n){try{n()}catch(i){At(t,e,i)}}var rg=!1;function UM(t,e){if(th=hc,t=Qv(),Ff(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,f=t,h=null;t:for(;;){for(var g;f!==n||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(g=f.firstChild)!==null;)h=f,f=g;for(;;){if(f===t)break t;if(h===n&&++c===r&&(o=a),h===s&&++d===i&&(l=a),(g=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=g}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(nh={focusedElem:t,selectionRange:n},hc=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var S=_.memoizedProps,x=_.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?S:ci(e.type,S),x);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(M){At(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return _=rg,rg=!1,_}function Ya(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&_h(e,n,s)}r=r.next}while(r!==i)}}function tu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function xh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Y_(t){var e=t.alternate;e!==null&&(t.alternate=null,Y_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ai],delete e[po],delete e[sh],delete e[vM],delete e[_M])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function K_(t){return t.tag===5||t.tag===3||t.tag===4}function sg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||K_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function yh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=mc));else if(i!==4&&(t=t.child,t!==null))for(yh(t,e,n),t=t.sibling;t!==null;)yh(t,e,n),t=t.sibling}function Sh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Sh(t,e,n),t=t.sibling;t!==null;)Sh(t,e,n),t=t.sibling}var Yt=null,ui=!1;function cr(t,e,n){for(n=n.child;n!==null;)Z_(t,e,n),n=n.sibling}function Z_(t,e,n){if(Ni&&typeof Ni.onCommitFiberUnmount=="function")try{Ni.onCommitFiberUnmount(qc,n)}catch{}switch(n.tag){case 5:on||Vs(n,e);case 6:var i=Yt,r=ui;Yt=null,cr(t,e,n),Yt=i,ui=r,Yt!==null&&(ui?(t=Yt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Yt.removeChild(n.stateNode));break;case 18:Yt!==null&&(ui?(t=Yt,n=n.stateNode,t.nodeType===8?Iu(t.parentNode,n):t.nodeType===1&&Iu(t,n),lo(t)):Iu(Yt,n.stateNode));break;case 4:i=Yt,r=ui,Yt=n.stateNode.containerInfo,ui=!0,cr(t,e,n),Yt=i,ui=r;break;case 0:case 11:case 14:case 15:if(!on&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&_h(n,e,a),r=r.next}while(r!==i)}cr(t,e,n);break;case 1:if(!on&&(Vs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){At(n,e,o)}cr(t,e,n);break;case 21:cr(t,e,n);break;case 22:n.mode&1?(on=(i=on)||n.memoizedState!==null,cr(t,e,n),on=i):cr(t,e,n);break;default:cr(t,e,n)}}function ag(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new IM),e.forEach(function(i){var r=jM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ri(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Yt=o.stateNode,ui=!1;break e;case 3:Yt=o.stateNode.containerInfo,ui=!0;break e;case 4:Yt=o.stateNode.containerInfo,ui=!0;break e}o=o.return}if(Yt===null)throw Error(se(160));Z_(s,a,r),Yt=null,ui=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){At(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)J_(e,t),e=e.sibling}function J_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ri(e,t),yi(t),i&4){try{Ya(3,t,t.return),tu(3,t)}catch(S){At(t,t.return,S)}try{Ya(5,t,t.return)}catch(S){At(t,t.return,S)}}break;case 1:ri(e,t),yi(t),i&512&&n!==null&&Vs(n,n.return);break;case 5:if(ri(e,t),yi(t),i&512&&n!==null&&Vs(n,n.return),t.flags&32){var r=t.stateNode;try{ro(r,"")}catch(S){At(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&yv(r,s),Wd(o,a);var c=Wd(o,s);for(a=0;a<l.length;a+=2){var d=l[a],f=l[a+1];d==="style"?Tv(r,f):d==="dangerouslySetInnerHTML"?Ev(r,f):d==="children"?ro(r,f):Tf(r,d,f,c)}switch(o){case"input":zd(r,s);break;case"textarea":Sv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?qs(r,!!s.multiple,g,!1):h!==!!s.multiple&&(s.defaultValue!=null?qs(r,!!s.multiple,s.defaultValue,!0):qs(r,!!s.multiple,s.multiple?[]:"",!1))}r[po]=s}catch(S){At(t,t.return,S)}}break;case 6:if(ri(e,t),yi(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){At(t,t.return,S)}}break;case 3:if(ri(e,t),yi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{lo(e.containerInfo)}catch(S){At(t,t.return,S)}break;case 4:ri(e,t),yi(t);break;case 13:ri(e,t),yi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(rp=Rt())),i&4&&ag(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(on=(c=on)||d,ri(e,t),on=c):ri(e,t),yi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(we=t,d=t.child;d!==null;){for(f=we=d;we!==null;){switch(h=we,g=h.child,h.tag){case 0:case 11:case 14:case 15:Ya(4,h,h.return);break;case 1:Vs(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(S){At(i,n,S)}}break;case 5:Vs(h,h.return);break;case 22:if(h.memoizedState!==null){lg(f);continue}}g!==null?(g.return=h,we=g):lg(f)}d=d.sibling}e:for(d=null,f=t;;){if(f.tag===5){if(d===null){d=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=wv("display",a))}catch(S){At(t,t.return,S)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(S){At(t,t.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:ri(e,t),yi(t),i&4&&ag(t);break;case 21:break;default:ri(e,t),yi(t)}}function yi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(K_(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ro(r,""),i.flags&=-33);var s=sg(t);Sh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=sg(t);yh(t,o,a);break;default:throw Error(se(161))}}catch(l){At(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function kM(t,e,n){we=t,Q_(t)}function Q_(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||el;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||on;o=el;var c=on;if(el=a,(on=l)&&!c)for(we=r;we!==null;)a=we,l=a.child,a.tag===22&&a.memoizedState!==null?cg(r):l!==null?(l.return=a,we=l):cg(r);for(;s!==null;)we=s,Q_(s),s=s.sibling;we=r,el=o,on=c}og(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,we=s):og(t)}}function og(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:on||tu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!on)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ci(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Wm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Wm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&lo(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}on||e.flags&512&&xh(e)}catch(h){At(e,e.return,h)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function lg(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function cg(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{tu(4,e)}catch(l){At(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){At(e,r,l)}}var s=e.return;try{xh(e)}catch(l){At(e,s,l)}break;case 5:var a=e.return;try{xh(e)}catch(l){At(e,a,l)}}}catch(l){At(e,e.return,l)}if(e===t){we=null;break}var o=e.sibling;if(o!==null){o.return=e.return,we=o;break}we=e.return}}var OM=Math.ceil,bc=rr.ReactCurrentDispatcher,np=rr.ReactCurrentOwner,Jn=rr.ReactCurrentBatchConfig,et=0,jt=null,It=null,Jt=0,Ln=0,js=Or(0),Bt=0,yo=null,os=0,nu=0,ip=0,Ka=null,Sn=null,rp=0,la=1/0,Hi=null,Ac=!1,Mh=null,Cr=null,tl=!1,Sr=null,Cc=0,Za=0,Eh=null,Yl=-1,Kl=0;function pn(){return et&6?Rt():Yl!==-1?Yl:Yl=Rt()}function Rr(t){return t.mode&1?et&2&&Jt!==0?Jt&-Jt:yM.transition!==null?(Kl===0&&(Kl=Ov()),Kl):(t=lt,t!==0||(t=window.event,t=t===void 0?16:jv(t.type)),t):1}function mi(t,e,n,i){if(50<Za)throw Za=0,Eh=null,Error(se(185));Ao(t,n,i),(!(et&2)||t!==jt)&&(t===jt&&(!(et&2)&&(nu|=n),Bt===4&&vr(t,Jt)),An(t,i),n===1&&et===0&&!(e.mode&1)&&(la=Rt()+500,Jc&&Fr()))}function An(t,e){var n=t.callbackNode;yS(t,e);var i=dc(t,t===jt?Jt:0);if(i===0)n!==null&&_m(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&_m(n),e===1)t.tag===0?xM(ug.bind(null,t)):c_(ug.bind(null,t)),mM(function(){!(et&6)&&Fr()}),n=null;else{switch(Fv(i)){case 1:n=Nf;break;case 4:n=Uv;break;case 16:n=uc;break;case 536870912:n=kv;break;default:n=uc}n=ox(n,ex.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function ex(t,e){if(Yl=-1,Kl=0,et&6)throw Error(se(327));var n=t.callbackNode;if(Js()&&t.callbackNode!==n)return null;var i=dc(t,t===jt?Jt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Rc(t,i);else{e=i;var r=et;et|=2;var s=nx();(jt!==t||Jt!==e)&&(Hi=null,la=Rt()+500,ts(t,e));do try{zM();break}catch(o){tx(t,o)}while(!0);Vf(),bc.current=s,et=r,It!==null?e=0:(jt=null,Jt=0,e=Bt)}if(e!==0){if(e===2&&(r=Kd(t),r!==0&&(i=r,e=wh(t,r))),e===1)throw n=yo,ts(t,0),vr(t,i),An(t,Rt()),n;if(e===6)vr(t,i);else{if(r=t.current.alternate,!(i&30)&&!FM(r)&&(e=Rc(t,i),e===2&&(s=Kd(t),s!==0&&(i=s,e=wh(t,s))),e===1))throw n=yo,ts(t,0),vr(t,i),An(t,Rt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:Zr(t,Sn,Hi);break;case 3:if(vr(t,i),(i&130023424)===i&&(e=rp+500-Rt(),10<e)){if(dc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){pn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=rh(Zr.bind(null,t,Sn,Hi),e);break}Zr(t,Sn,Hi);break;case 4:if(vr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-pi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Rt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*OM(i/1960))-i,10<i){t.timeoutHandle=rh(Zr.bind(null,t,Sn,Hi),i);break}Zr(t,Sn,Hi);break;case 5:Zr(t,Sn,Hi);break;default:throw Error(se(329))}}}return An(t,Rt()),t.callbackNode===n?ex.bind(null,t):null}function wh(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&(ts(t,e).flags|=256),t=Rc(t,e),t!==2&&(e=Sn,Sn=n,e!==null&&Th(e)),t}function Th(t){Sn===null?Sn=t:Sn.push.apply(Sn,t)}function FM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!_i(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function vr(t,e){for(e&=~ip,e&=~nu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-pi(e),i=1<<n;t[n]=-1,e&=~i}}function ug(t){if(et&6)throw Error(se(327));Js();var e=dc(t,0);if(!(e&1))return An(t,Rt()),null;var n=Rc(t,e);if(t.tag!==0&&n===2){var i=Kd(t);i!==0&&(e=i,n=wh(t,i))}if(n===1)throw n=yo,ts(t,0),vr(t,e),An(t,Rt()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Zr(t,Sn,Hi),An(t,Rt()),null}function sp(t,e){var n=et;et|=1;try{return t(e)}finally{et=n,et===0&&(la=Rt()+500,Jc&&Fr())}}function ls(t){Sr!==null&&Sr.tag===0&&!(et&6)&&Js();var e=et;et|=1;var n=Jn.transition,i=lt;try{if(Jn.transition=null,lt=1,t)return t()}finally{lt=i,Jn.transition=n,et=e,!(et&6)&&Fr()}}function ap(){Ln=js.current,pt(js)}function ts(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,pM(n)),It!==null)for(n=It.return;n!==null;){var i=n;switch(zf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&gc();break;case 3:aa(),pt(Tn),pt(ln),Yf();break;case 5:$f(i);break;case 4:aa();break;case 13:pt(St);break;case 19:pt(St);break;case 10:jf(i.type._context);break;case 22:case 23:ap()}n=n.return}if(jt=t,It=t=Nr(t.current,null),Jt=Ln=e,Bt=0,yo=null,ip=nu=os=0,Sn=Ka=null,Qr!==null){for(e=0;e<Qr.length;e++)if(n=Qr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Qr=null}return t}function tx(t,e){do{var n=It;try{if(Vf(),Xl.current=Tc,wc){for(var i=Mt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}wc=!1}if(as=0,Vt=Ft=Mt=null,$a=!1,vo=0,np.current=null,n===null||n.return===null){Bt=1,yo=e,It=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=Jt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var g=Zm(a);if(g!==null){g.flags&=-257,Jm(g,a,o,s,e),g.mode&1&&Km(s,c,e),e=g,l=c;var _=e.updateQueue;if(_===null){var S=new Set;S.add(l),e.updateQueue=S}else _.add(l);break e}else{if(!(e&1)){Km(s,c,e),op();break e}l=Error(se(426))}}else if(yt&&o.mode&1){var x=Zm(a);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Jm(x,a,o,s,e),Hf(oa(l,o));break e}}s=l=oa(l,o),Bt!==4&&(Bt=2),Ka===null?Ka=[s]:Ka.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=F_(s,l,e);jm(s,p);break e;case 1:o=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Cr===null||!Cr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=B_(s,o,e);jm(s,M);break e}}s=s.return}while(s!==null)}rx(n)}catch(A){e=A,It===n&&n!==null&&(It=n=n.return);continue}break}while(!0)}function nx(){var t=bc.current;return bc.current=Tc,t===null?Tc:t}function op(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),jt===null||!(os&268435455)&&!(nu&268435455)||vr(jt,Jt)}function Rc(t,e){var n=et;et|=2;var i=nx();(jt!==t||Jt!==e)&&(Hi=null,ts(t,e));do try{BM();break}catch(r){tx(t,r)}while(!0);if(Vf(),et=n,bc.current=i,It!==null)throw Error(se(261));return jt=null,Jt=0,Bt}function BM(){for(;It!==null;)ix(It)}function zM(){for(;It!==null&&!dS();)ix(It)}function ix(t){var e=ax(t.alternate,t,Ln);t.memoizedProps=t.pendingProps,e===null?rx(t):It=e,np.current=null}function rx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=DM(n,e),n!==null){n.flags&=32767,It=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,It=null;return}}else if(n=LM(n,e,Ln),n!==null){It=n;return}if(e=e.sibling,e!==null){It=e;return}It=e=t}while(e!==null);Bt===0&&(Bt=5)}function Zr(t,e,n){var i=lt,r=Jn.transition;try{Jn.transition=null,lt=1,HM(t,e,n,i)}finally{Jn.transition=r,lt=i}return null}function HM(t,e,n,i){do Js();while(Sr!==null);if(et&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(SS(t,s),t===jt&&(It=jt=null,Jt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||tl||(tl=!0,ox(uc,function(){return Js(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Jn.transition,Jn.transition=null;var a=lt;lt=1;var o=et;et|=4,np.current=null,UM(t,n),J_(n,t),oM(nh),hc=!!th,nh=th=null,t.current=n,kM(n),hS(),et=o,lt=a,Jn.transition=s}else t.current=n;if(tl&&(tl=!1,Sr=t,Cc=r),s=t.pendingLanes,s===0&&(Cr=null),mS(n.stateNode),An(t,Rt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ac)throw Ac=!1,t=Mh,Mh=null,t;return Cc&1&&t.tag!==0&&Js(),s=t.pendingLanes,s&1?t===Eh?Za++:(Za=0,Eh=t):Za=0,Fr(),null}function Js(){if(Sr!==null){var t=Fv(Cc),e=Jn.transition,n=lt;try{if(Jn.transition=null,lt=16>t?16:t,Sr===null)var i=!1;else{if(t=Sr,Sr=null,Cc=0,et&6)throw Error(se(331));var r=et;for(et|=4,we=t.current;we!==null;){var s=we,a=s.child;if(we.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(we=c;we!==null;){var d=we;switch(d.tag){case 0:case 11:case 15:Ya(8,d,s)}var f=d.child;if(f!==null)f.return=d,we=f;else for(;we!==null;){d=we;var h=d.sibling,g=d.return;if(Y_(d),d===c){we=null;break}if(h!==null){h.return=g,we=h;break}we=g}}}var _=s.alternate;if(_!==null){var S=_.child;if(S!==null){_.child=null;do{var x=S.sibling;S.sibling=null,S=x}while(S!==null)}}we=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,we=a;else e:for(;we!==null;){if(s=we,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ya(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,we=p;break e}we=s.return}}var m=t.current;for(we=m;we!==null;){a=we;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,we=y;else e:for(a=m;we!==null;){if(o=we,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:tu(9,o)}}catch(A){At(o,o.return,A)}if(o===a){we=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,we=M;break e}we=o.return}}if(et=r,Fr(),Ni&&typeof Ni.onPostCommitFiberRoot=="function")try{Ni.onPostCommitFiberRoot(qc,t)}catch{}i=!0}return i}finally{lt=n,Jn.transition=e}}return!1}function dg(t,e,n){e=oa(n,e),e=F_(t,e,1),t=Ar(t,e,1),e=pn(),t!==null&&(Ao(t,1,e),An(t,e))}function At(t,e,n){if(t.tag===3)dg(t,t,n);else for(;e!==null;){if(e.tag===3){dg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cr===null||!Cr.has(i))){t=oa(n,t),t=B_(e,t,1),e=Ar(e,t,1),t=pn(),e!==null&&(Ao(e,1,t),An(e,t));break}}e=e.return}}function GM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=pn(),t.pingedLanes|=t.suspendedLanes&n,jt===t&&(Jt&n)===n&&(Bt===4||Bt===3&&(Jt&130023424)===Jt&&500>Rt()-rp?ts(t,0):ip|=n),An(t,e)}function sx(t,e){e===0&&(t.mode&1?(e=Wo,Wo<<=1,!(Wo&130023424)&&(Wo=4194304)):e=1);var n=pn();t=tr(t,e),t!==null&&(Ao(t,e,n),An(t,n))}function VM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),sx(t,n)}function jM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),sx(t,n)}var ax;ax=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Tn.current)En=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return En=!1,PM(t,e,n);En=!!(t.flags&131072)}else En=!1,yt&&e.flags&1048576&&u_(e,xc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;$l(t,e),t=e.pendingProps;var r=ia(e,ln.current);Zs(e,n),r=Zf(null,e,i,t,r,n);var s=Jf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,bn(i)?(s=!0,vc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Xf(e),r.updater=eu,e.stateNode=r,r._reactInternals=e,dh(e,i,t,n),e=ph(null,e,i,!0,s,n)):(e.tag=0,yt&&s&&Bf(e),fn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch($l(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=XM(i),t=ci(i,t),r){case 0:e=fh(null,e,i,t,n);break e;case 1:e=tg(null,e,i,t,n);break e;case 11:e=Qm(null,e,i,t,n);break e;case 14:e=eg(null,e,i,ci(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),fh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),tg(t,e,i,r,n);case 3:e:{if(V_(e),t===null)throw Error(se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,g_(t,e),Mc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=oa(Error(se(423)),e),e=ng(t,e,i,n,r);break e}else if(i!==r){r=oa(Error(se(424)),e),e=ng(t,e,i,n,r);break e}else for(Un=br(e.stateNode.containerInfo.firstChild),kn=e,yt=!0,di=null,n=p_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ra(),i===r){e=nr(t,e,n);break e}fn(t,e,i,n)}e=e.child}return e;case 5:return v_(e),t===null&&lh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,ih(i,r)?a=null:s!==null&&ih(i,s)&&(e.flags|=32),G_(t,e),fn(t,e,a,n),e.child;case 6:return t===null&&lh(e),null;case 13:return j_(t,e,n);case 4:return qf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=sa(e,null,i,n):fn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),Qm(t,e,i,r,n);case 7:return fn(t,e,e.pendingProps,n),e.child;case 8:return fn(t,e,e.pendingProps.children,n),e.child;case 12:return fn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,dt(yc,i._currentValue),i._currentValue=a,s!==null)if(_i(s.value,a)){if(s.children===r.children&&!Tn.current){e=nr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ki(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),ch(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(se(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),ch(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}fn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=Qn(r),i=i(r),e.flags|=1,fn(t,e,i,n),e.child;case 14:return i=e.type,r=ci(i,e.pendingProps),r=ci(i.type,r),eg(t,e,i,r,n);case 15:return z_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ci(i,r),$l(t,e),e.tag=1,bn(i)?(t=!0,vc(e)):t=!1,Zs(e,n),O_(e,i,r),dh(e,i,r,n),ph(null,e,i,!0,t,n);case 19:return W_(t,e,n);case 22:return H_(t,e,n)}throw Error(se(156,e.tag))};function ox(t,e){return Iv(t,e)}function WM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,e,n,i){return new WM(t,e,n,i)}function lp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function XM(t){if(typeof t=="function")return lp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Af)return 11;if(t===Cf)return 14}return 2}function Nr(t,e){var n=t.alternate;return n===null?(n=Kn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Zl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")lp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Is:return ns(n.children,r,s,e);case bf:a=8,r|=8;break;case Ud:return t=Kn(12,n,e,r|2),t.elementType=Ud,t.lanes=s,t;case kd:return t=Kn(13,n,e,r),t.elementType=kd,t.lanes=s,t;case Od:return t=Kn(19,n,e,r),t.elementType=Od,t.lanes=s,t;case vv:return iu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case mv:a=10;break e;case gv:a=9;break e;case Af:a=11;break e;case Cf:a=14;break e;case pr:a=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=Kn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ns(t,e,n,i){return t=Kn(7,t,i,e),t.lanes=n,t}function iu(t,e,n,i){return t=Kn(22,t,i,e),t.elementType=vv,t.lanes=n,t.stateNode={isHidden:!1},t}function Gu(t,e,n){return t=Kn(6,t,null,e),t.lanes=n,t}function Vu(t,e,n){return e=Kn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function qM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Eu(0),this.expirationTimes=Eu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function cp(t,e,n,i,r,s,a,o,l){return t=new qM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Kn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xf(s),t}function $M(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function lx(t){if(!t)return Lr;t=t._reactInternals;e:{if(fs(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(bn(n))return l_(t,n,e)}return e}function cx(t,e,n,i,r,s,a,o,l){return t=cp(n,i,!0,t,r,s,a,o,l),t.context=lx(null),n=t.current,i=pn(),r=Rr(n),s=Ki(i,r),s.callback=e??null,Ar(n,s,r),t.current.lanes=r,Ao(t,r,i),An(t,i),t}function ru(t,e,n,i){var r=e.current,s=pn(),a=Rr(r);return n=lx(n),e.context===null?e.context=n:e.pendingContext=n,e=Ki(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ar(r,e,a),t!==null&&(mi(t,r,a,s),Wl(t,r,a)),a}function Nc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function hg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function up(t,e){hg(t,e),(t=t.alternate)&&hg(t,e)}function YM(){return null}var ux=typeof reportError=="function"?reportError:function(t){console.error(t)};function dp(t){this._internalRoot=t}su.prototype.render=dp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));ru(t,e,null,null)};su.prototype.unmount=dp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){ru(null,t,null,null)}),e[er]=null}};function su(t){this._internalRoot=t}su.prototype.unstable_scheduleHydration=function(t){if(t){var e=Hv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<gr.length&&e!==0&&e<gr[n].priority;n++);gr.splice(n,0,t),n===0&&Vv(t)}};function hp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function au(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function fg(){}function KM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Nc(a);s.call(c)}}var a=cx(e,i,t,0,null,!1,!1,"",fg);return t._reactRootContainer=a,t[er]=a.current,ho(t.nodeType===8?t.parentNode:t),ls(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Nc(l);o.call(c)}}var l=cp(t,0,!1,null,null,!1,!1,"",fg);return t._reactRootContainer=l,t[er]=l.current,ho(t.nodeType===8?t.parentNode:t),ls(function(){ru(e,l,n,i)}),l}function ou(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Nc(a);o.call(l)}}ru(e,a,t,r)}else a=KM(n,e,t,r,i);return Nc(a)}Bv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Fa(e.pendingLanes);n!==0&&(Pf(e,n|1),An(e,Rt()),!(et&6)&&(la=Rt()+500,Fr()))}break;case 13:ls(function(){var i=tr(t,1);if(i!==null){var r=pn();mi(i,t,1,r)}}),up(t,1)}};Lf=function(t){if(t.tag===13){var e=tr(t,134217728);if(e!==null){var n=pn();mi(e,t,134217728,n)}up(t,134217728)}};zv=function(t){if(t.tag===13){var e=Rr(t),n=tr(t,e);if(n!==null){var i=pn();mi(n,t,e,i)}up(t,e)}};Hv=function(){return lt};Gv=function(t,e){var n=lt;try{return lt=t,e()}finally{lt=n}};qd=function(t,e,n){switch(e){case"input":if(zd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Zc(i);if(!r)throw Error(se(90));xv(i),zd(i,r)}}}break;case"textarea":Sv(t,n);break;case"select":e=n.value,e!=null&&qs(t,!!n.multiple,e,!1)}};Cv=sp;Rv=ls;var ZM={usingClientEntryPoint:!1,Events:[Ro,Fs,Zc,bv,Av,sp]},ba={findFiberByHostInstance:Jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},JM={bundleType:ba.bundleType,version:ba.version,rendererPackageName:ba.rendererPackageName,rendererConfig:ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Lv(t),t===null?null:t.stateNode},findFiberByHostInstance:ba.findFiberByHostInstance||YM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{qc=nl.inject(JM),Ni=nl}catch{}}zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ZM;zn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!hp(e))throw Error(se(200));return $M(t,e,null,n)};zn.createRoot=function(t,e){if(!hp(t))throw Error(se(299));var n=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=cp(t,1,!1,null,null,n,!1,i,r),t[er]=e.current,ho(t.nodeType===8?t.parentNode:t),new dp(e)};zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=Lv(e),t=t===null?null:t.stateNode,t};zn.flushSync=function(t){return ls(t)};zn.hydrate=function(t,e,n){if(!au(e))throw Error(se(200));return ou(null,t,e,!0,n)};zn.hydrateRoot=function(t,e,n){if(!hp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=ux;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=cx(e,null,t,1,n??null,r,!1,s,a),t[er]=e.current,ho(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new su(e)};zn.render=function(t,e,n){if(!au(e))throw Error(se(200));return ou(null,t,e,!1,n)};zn.unmountComponentAtNode=function(t){if(!au(t))throw Error(se(40));return t._reactRootContainer?(ls(function(){ou(null,null,t,!1,function(){t._reactRootContainer=null,t[er]=null})}),!0):!1};zn.unstable_batchedUpdates=sp;zn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!au(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return ou(t,e,n,!1,i)};zn.version="18.3.1-next-f1338f8080-20240426";function dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dx)}catch(t){console.error(t)}}dx(),dv.exports=zn;var QM=dv.exports,hx,pg=QM;hx=pg.createRoot,pg.hydrateRoot;const eE=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g,tE=/\u00A0(?=[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED])/g;function Zt(t){return t.replace(tE,"").replace(/\u0671/g,"ا").replace(/[\u0622\u0623\u0625]/g,"ا").replace(/\u0624/g,"و").replace(/\u0626/g,"ى").replace(/\u0621/g,"").replace(/[\u064A\u06CC]/g,"ى").replace(/[\u06C1\u06BE]/g,"ه").replace(/\u06A9/g,"ك").replace(eE,"").replace(/[^\u0621-\u064A\s]/g," ").replace(/\u0649/g,"ي").replace(/\u0629/g,"ه").replace(/\s+/g," ").trim()}const nE="٠١٢٣٤٥٦٧٨٩",ae=t=>String(t).replace(/\d/g,e=>nE[Number(e)]);function fp(t,e){if(!e)return[];const n=[];let i="";for(let a=0;a<t.length;a++){const o=Zt(t[a]);if(o===""||o===" "){/\s/.test(t[a])&&!i.endsWith(" ")&&(i+=" ",n.push(a));continue}for(const l of o)i+=l,n.push(a)}const r=[];let s=0;for(;;){const a=i.indexOf(e,s);if(a<0)break;const o=a+e.length-1;let l=n[o]+1;for(;l<t.length&&/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/.test(t[l]);)l++;r.push([n[a],l]),s=a+e.length}return r}const iE="../public/data/",fx=iE,ju=new Map;function Po(t){let e=ju.get(t);return e||(e=fetch(fx+t).then(n=>{if(!n.ok)throw new Error(`${t}: ${n.status}`);return n.json()}),e.catch(()=>ju.delete(t)),ju.set(t,e)),e}const rE=t=>fx+t,Nt=Po,lu=()=>Nt("manifest.json"),sE=()=>Nt("quran/surahs.json"),pp=t=>Nt(`quran/s/${t}.json`),aE=()=>Nt("quran/search.json"),oE=()=>Nt("tafsir/editions.json"),px=()=>Nt("hadith/books.json"),mx=(t,e)=>Nt(`hadith/${t}/${e}.json`),lE=(t,e)=>Nt(`hadith/${t}/${e}.full.json`),mg=t=>Nt(`hadith/search-${t}.json`),Pc=t=>Nt(`links/ayah/${t}.json`),mp=t=>Nt(`links/hadith/${t}.json`),gx=()=>Nt("links/sparks.json"),vx=()=>Nt("rijal/names.json"),gp=()=>Nt("rijal/taqrib.json"),_x=()=>Nt("rijal/taqrib-search.json"),Br=()=>Nt("hub/knowledge-hub.json"),vp=()=>Nt("fiqh/bidaya/index.json"),cE=t=>Nt(`fiqh/bidaya/${t}.json`),uE=()=>Nt("audit/report.json");function Lc(t){const e=/^([bm])(\d+)\.(\d+)$/.exec(t);if(!e)throw new Error(`bad hadith id ${t}`);return{book:e[1]==="b"?"bukhari":"muslim",k:Number(e[2]),i:Number(e[3])}}async function cu(t){const{book:e,k:n}=Lc(t),[i,r]=await Promise.all([mx(e,n),px()]),s=i.items.find(a=>a.id===t);if(!s)throw new Error(`hadith ${t} not found`);return{h:s,kitab:i,book:r.find(a=>a.id===e)}}async function dE(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e)).map(n=>n.toString(16).padStart(2,"0")).join("")}const Wu=new Map;async function hE(t,e,n){if(t.hosting==="local"){const l=(await Nt(`tafsir/${t.id}/${e}.json`)).find(([c,d])=>c<=n&&n<=d);return l?{from:l[0],to:l[1],text:l[2],integrity:"local"}:{from:n,to:n,text:"",integrity:"absent"}}const r=(await Nt(`tafsir-index/${t.id}/${e}.json`)).find(([o,l])=>o<=n&&n<=l);if(!r)return{from:n,to:n,text:"",integrity:"absent"};const s=`${t.id}/${e}/${r[0]}`;let a=Wu.get(s);if(!a){const o=t.url.replace("{s}",String(e)).replace("{a}",String(r[0]));a=fetch(o).then(c=>{if(!c.ok)throw new Error(String(c.status));return c.json()}).then(async({text:c})=>(await dE(c)).slice(0,32)===r[2]?{from:r[0],to:r[1],text:c,integrity:"verified",url:o}:{from:r[0],to:r[1],text:"",integrity:"mismatch",url:o}),a.catch(()=>Wu.delete(s)),Wu.set(s,a)}return a}const Lo=()=>Po("hub/curation.json");function Do(t,e){const n=e.topics[t.id];if(!n)return t;const i=[];return t.books.forEach((r,s)=>{var l;const{removed:a,...o}=((l=n.books)==null?void 0:l[s])||{};a||i.push({...r,...o})}),i.push(...n.added||[]),{...t,status:n.status||t.status,note:n.note??t.note,kutub:n.kutub||t.kutub,bidaya_ids:n.bidaya_ids||t.bidaya_ids,books:i}}const _p=(t,e)=>!!e.topics[t]&&Object.keys(e.topics[t]).length>0;async function fE(t,e){const n=await vp(),{kutub:i,...r}=t;return{...r,topics:t.topics.map(s=>{const a=Do(s,e);return{id:a.id,title:a.title,title_from:a.title_from,layer:a.layer,kutub:a.kutub,bidaya:a.bidaya_ids.map(o=>n.kutub[o].title),books:a.books.map(o=>{const l={role:o.role,title:o.title,author:o.author,in_tool:o.in_tool,where:o.where,status:o.status};return o.source&&(l.source=o.source),l}),status:a.status,note:a.note}})}}async function pE(t){const e=await Lo(),n=[...e.narrator_links.links];for(const i of t.narratorLinks)n.some(r=>r.key===i.key&&r.taqrib===i.taqrib)||n.push(i);return{...e.narrator_links,links:n}}async function mE(t){const e=await Lo(),n=r=>`${r.topic}|${r.madhhab}|${r.text}`,i=new Set(e.fiqh_positions.entries.map(n));return{...e.fiqh_positions,entries:[...e.fiqh_positions.entries,...t.fiqhPositions.filter(r=>!i.has(n(r)))]}}function il(t,e){const n=new Blob([JSON.stringify(e,null,1)+`
`],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}const gg={topics:{},narratorLinks:[],fiqhPositions:[]},vg="habl-allah.curation.v1",xx=ie.createContext(null),_g=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function gE({children:t}){const[e,n]=ie.useState([{kind:"home"}]),[i,r]=ie.useState({sunnah:!0,links:!0,fiqh:!1}),[s,a]=ie.useState(null),[o,l]=ie.useState(()=>localStorage.getItem("habl-allah.seen-guide")?null:"guide"),[c,d]=ie.useState(()=>{try{return{...gg,...JSON.parse(localStorage.getItem(vg)||"{}")}}catch{return gg}});ie.useEffect(()=>{localStorage.setItem(vg,JSON.stringify(c))},[c]);const f=ie.useCallback(m=>{n(y=>{if(_g(y[y.length-1],m))return y;const M=y.findIndex(A=>_g(A,m));return M>=0?y.slice(0,M+1):[...y,m].slice(-12)})},[]),h=ie.useCallback(()=>n(m=>m.length>1?m.slice(0,-1):m),[]),g=ie.useCallback(m=>n(y=>y.slice(0,m+1)),[]),_=ie.useCallback(()=>n([{kind:"home"}]),[]),S=ie.useCallback((m,y)=>r(M=>({...M,[m]:y})),[]),x=ie.useCallback(m=>d(m),[]),p=ie.useMemo(()=>({view:e[e.length-1],trail:e,go:f,back:h,jump:g,home:_,layers:i,setLayer:S,fiqhTopic:s,setFiqhTopic:a,overlay:o,setOverlay:l,curation:c,setCuration:x}),[e,f,h,g,_,i,S,s,o,c,x]);return u.jsx(xx.Provider,{value:p,children:t})}function Je(){const t=ie.useContext(xx);if(!t)throw new Error("StoreProvider missing");return t}function tt(t,e){const[n,i]=ie.useState(null);return ie.useEffect(()=>{let s=!0;return t().then(a=>s&&i({deps:e,data:a,error:null}),a=>s&&i({deps:e,data:null,error:String((a==null?void 0:a.message)||a)})),()=>{s=!1}},e),n&&n.deps.length===e.length&&n.deps.every((s,a)=>Object.is(s,e[a]))?{data:n.data,error:n.error,loading:!1}:{data:null,error:null,loading:!0}}const mt=({label:t="جارٍ التحميل…"})=>u.jsxs("div",{className:"loading",children:[u.jsx("span",{className:"spinner"}),t]}),sr=({error:t})=>u.jsxs("div",{className:"note note-error",children:["تعذّر التحميل: ",t]});function On({title:t,count:e,children:n,right:i,open:r=!0}){const[s,a]=ie.useState(r);return u.jsxs("section",{className:`section ${s?"open":""}`,children:[u.jsxs("header",{onClick:()=>a(!s),children:[u.jsxs("h3",{children:[t,e!=null&&u.jsx("span",{className:"count",children:ae(e)})]}),u.jsx("div",{className:"section-right",onClick:o=>o.stopPropagation(),children:i}),u.jsx("span",{className:"chev",children:s?"▾":"◂"})]}),s&&u.jsx("div",{className:"section-body",children:n})]})}function gi({source:t,check:e,tone:n="ok"}){const{setOverlay:i}=Je(),[r,s]=ie.useState(null);return ie.useEffect(()=>{lu().then(a=>s(a.sources.find(o=>o.id===t)||null))},[t]),u.jsxs("button",{className:`source-badge tone-${n}`,onClick:()=>i("audit"),title:r?`${r.title_ar}
${r.mirror}
${r.pin.type}: ${r.pin.value}`:t,children:[u.jsx("span",{className:"sb-icon",children:n==="ok"?"✓":n==="warn"?"!":"i"}),u.jsxs("span",{className:"sb-text",children:[r?vE(r.title_ar):t,e?` · ${e}`:""]})]})}function vE(t){const e=t.indexOf(" – ");return e>0?t.slice(0,e):t.length>48?t.slice(0,48)+"…":t}function Io({items:t}){const e=t.filter(n=>!n.disabled);return e.length?u.jsxs("div",{className:"next-steps",children:[u.jsx("div",{className:"ns-title",children:"ماذا بعد؟"}),u.jsx("div",{className:"ns-items",children:e.map((n,i)=>u.jsxs("button",{className:"ns-item",onClick:n.onClick,children:[u.jsx("span",{className:"ns-label",children:n.label}),n.hint&&u.jsx("span",{className:"ns-hint",children:n.hint})]},i))})]}):null}const Uo=({status:t})=>u.jsx("span",{className:`status-chip st-${t}`,children:t==="suggested"?"مقترح — للتحقق":t==="verified"?"تم التحقق":t==="rejected"?"مرفوض":"لم يُدخل بعد"});function xp({text:t,ranges:e,className:n}){if(!e.length)return u.jsx("span",{className:n,children:t});const i=[];let r=0;return[...e].sort((s,a)=>s[0]-a[0]).forEach(([s,a],o)=>{s<r||(s>r&&i.push(t.slice(r,s)),i.push(u.jsx("mark",{children:t.slice(s,a)},o)),r=a)}),i.push(t.slice(r)),u.jsx("span",{className:n,children:i})}function _E({text:t}){const e=[],n=/(\[\[[\s\S]*?\]\])|(﴿[^﴾]*﴾)/g;let i=0,r,s=0;for(;r=n.exec(t);)r.index>i&&e.push(t.slice(i,r.index)),r[1]?e.push(u.jsx("span",{className:"fn",title:"حاشية المحقق في المصدر",children:r[1]},s++)):e.push(u.jsx("span",{className:"q-quote",children:r[2]},s++)),i=r.index+r[0].length;return e.push(t.slice(i)),u.jsx("div",{className:"tafsir-text",children:e})}const yx={pass:"سليم",warn:"يحتاج انتباهًا",fail:"خطأ",info:"معلومة"};function xE(){const{setOverlay:t}=Je(),e=tt(()=>Promise.all([uE(),lu()]),[]),[n,i]=ie.useState("all");return u.jsx("div",{className:"overlay",role:"dialog","aria-label":"التوثيق والتدقيق",onClick:r=>r.target===r.currentTarget&&t(null),children:u.jsxs("div",{className:"overlay-card wide",children:[u.jsxs("header",{className:"overlay-head",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"التوثيق والتدقيق"}),u.jsx("p",{className:"muted",children:"كل ما تعرضه الأداة يأتي من نصوص مثبّتة النسخة والبصمة، ويُقابَل بنسخة ثانية مستقلة حيث وُجدت. هنا نتيجة كل فحص كما خرجت من آخر بناء، بلا تجميل: ما سلم، وما يحتاج مراجعة، وما لم يُتحقق منه بعد."})]}),u.jsx("button",{className:"close",onClick:()=>t(null),"aria-label":"إغلاق",children:"×"})]}),e.error?u.jsx(sr,{error:e.error}):e.data?u.jsxs("div",{className:"overlay-body",children:[u.jsx(yE,{}),u.jsxs("div",{className:"audit-summary",children:[["all","pass","warn","fail","info"].map(r=>u.jsxs("button",{className:`audit-count st-${r} ${n===r?"active":""}`,onClick:()=>i(r),children:[u.jsx("b",{children:ae(r==="all"?e.data[0].length:e.data[0].filter(s=>s.status===r).length)}),u.jsx("span",{children:r==="all"?"كل الفحوص":yx[r]})]},r)),u.jsxs("span",{className:"muted small",children:["آخر بناء: ",new Date(e.data[1].built).toLocaleString("ar")," · نسخة الشيفرة ",e.data[1].code_commit.slice(0,10)]})]}),u.jsx("ul",{className:"checks",children:e.data[0].filter(r=>n==="all"||r.status===n).map(r=>u.jsx(SE,{c:r},r.id))})]}):u.jsx(mt,{})]})})}function yE(){return u.jsxs("div",{className:"redlines",children:[u.jsx("h4",{children:"الخطوط الحمراء التي يلتزمها البناء"}),u.jsxs("ul",{children:[u.jsx("li",{children:"لا نص إلا من مصدر مثبّت النسخة، ببصمة SHA-256 لكل ملف؛ تغيّر حرف واحد يوقف البناء."}),u.jsx("li",{children:"لا يُعدَّل حرف من نصوص القرآن والحديث والتفسير والتراجم؛ التطبيع (حذف التشكيل وتوحيد الهمزات) للمقارنة والبحث فقط."}),u.jsx("li",{children:"لا رابط إلا بدليل نصي: إحالة صريحة في كتاب تفسير، أو اقتباس في متن حديث له موضع واحد في القرآن، أو تشابه لفظي مقيس ومعلن."}),u.jsx("li",{children:"لا يُنسب قول إلى مذهب، ولا اسم في سند إلى راوٍ بعينه، إلا بتحقق إنسان مسجّل في ملفات المراجعة."}),u.jsx("li",{children:"ما لا يوجد يُقال إنه غير موجود؛ لا يُكمَّل نقص مصدر من مصدر آخر في صمت."})]})]})}function SE({c:t}){const[e,n]=ie.useState(!1);return u.jsxs("li",{className:`check st-${t.status}`,children:[u.jsxs("div",{className:"check-head",children:[u.jsx("span",{className:`status-pill st-${t.status}`,children:yx[t.status]}),u.jsx("h4",{children:t.title_ar})]}),u.jsx("p",{children:t.summary_ar}),t.details&&u.jsxs("div",{className:"check-actions",children:[u.jsx("button",{className:"link",onClick:()=>n(!e),children:e?"إخفاء التفاصيل":"عرض التفاصيل"}),u.jsx("a",{className:"link",href:rE(t.details),target:"_blank",rel:"noreferrer",children:"الملف الخام (JSON)"})]}),e&&t.details&&u.jsx(ME,{path:t.details})]})}function ME({path:t}){const e=tt(()=>Po(t),[t]);if(e.error)return u.jsx(sr,{error:e.error});if(!e.data)return u.jsx(mt,{});const n=e.data;return Array.isArray(n)?u.jsx(xg,{rows:n}):n&&typeof n=="object"?u.jsx("div",{children:Object.entries(n).map(([i,r])=>u.jsxs("div",{className:"detail-block",children:[u.jsx("h5",{dir:"ltr",children:i}),Array.isArray(r)?r.length?u.jsx(xg,{rows:r}):u.jsx("p",{className:"muted small",children:"لا شيء (قائمة فارغة)"}):u.jsx("pre",{className:"mono small",children:JSON.stringify(r,null,1)})]},i))}):u.jsx("pre",{children:String(n)})}function xg({rows:t}){const{go:e,setOverlay:n}=Je(),[i,r]=ie.useState(50);if(!t.length)return u.jsx("p",{className:"muted small",children:"لا شيء."});if(typeof t[0]!="object")return u.jsx("pre",{className:"mono small",children:JSON.stringify(t.slice(0,200))});const s=[...new Set(t.slice(0,50).flatMap(o=>Object.keys(o)))].filter(o=>o!=="ops"),a=(o,l)=>{const c=o[l];if(l==="id"&&typeof c=="string"&&/^[bm]\d+\.\d+$/.test(c))return u.jsx("button",{className:"link",onClick:()=>{n(null),e({kind:"hadith",id:c})},children:c});if(l==="a"&&typeof o.s=="number"&&typeof c=="number")return u.jsx("button",{className:"link",onClick:()=>{n(null),e({kind:"ayah",s:o.s,a:c})},children:c});const d=typeof c=="string"?c:JSON.stringify(c);return d&&d.length>220?d.slice(0,220)+"…":d};return u.jsxs("div",{className:"table-wrap",children:[u.jsxs("table",{className:"rows",children:[u.jsx("thead",{children:u.jsx("tr",{children:s.map(o=>u.jsx("th",{dir:"ltr",children:o},o))})}),u.jsx("tbody",{children:t.slice(0,i).map((o,l)=>u.jsx("tr",{children:s.map(c=>u.jsx("td",{children:a(o,c)},c))},l))})]}),t.length>i&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>r(i+200),children:["عرض المزيد (",ae(t.length-i),")"]})]})}function EE({surahs:t}){const{setOverlay:e,go:n,setLayer:i,setFiqhTopic:r}=Je(),[s,a]=ie.useState("start"),o=()=>{localStorage.setItem("habl-allah.seen-guide","1"),e(null)},l=c=>{c(),o()};return u.jsx("div",{className:"overlay guide",role:"dialog","aria-label":"دليل البداية",children:u.jsxs("div",{className:"overlay-card guide-card",children:[u.jsx("button",{className:"overlay-x",onClick:o,"aria-label":"إغلاق",children:"×"}),s==="start"&&u.jsxs(u.Fragment,{children:[u.jsx("h2",{children:"ماذا تريد أن تستكشف؟"}),u.jsx("p",{className:"lead",children:"اختر ما تبحث عنه، وسيقودك العرض خطوة بخطوة. يمكنك الرجوع في أي وقت من شريط المسار."}),u.jsxs("div",{className:"guide-grid",children:[u.jsxs("button",{onClick:()=>a("quran"),children:[u.jsx("b",{children:"أتدبّر سورة أو آية"}),u.jsx("span",{children:"السورة على الحبل، ثم الآية وتفسيرها، والآيات والأحاديث المرتبطة بها"})]}),u.jsxs("button",{onClick:()=>a("hadith"),children:[u.jsx("b",{children:"أبحث عن حديث"}),u.jsx("span",{children:"في صحيح البخاري وصحيح مسلم: السند والمتن والرواة"})]}),u.jsxs("button",{onClick:()=>a("fiqh"),children:[u.jsx("b",{children:"أدرس مسألة فقهية"}),u.jsx("span",{children:"أحاديث الباب وآياته، ونص بداية المجتهد في الخلاف، وجدول المذاهب الأربعة"})]}),u.jsxs("button",{onClick:()=>a("narrator"),children:[u.jsx("b",{children:"أتعرّف على راوٍ"}),u.jsx("span",{children:"أحاديثه في الصحيحين، وترجمته المحتملة في تقريب التهذيب"})]}),u.jsxs("button",{onClick:o,children:[u.jsx("b",{children:"أتجوّل في الحبل"}),u.jsx("span",{children:"دوّر العرض بالسحب، وقرّب بعجلة الفأرة، واضغط على أي لؤلؤة"})]})]}),u.jsx(wE,{})]}),s==="quran"&&u.jsx(TE,{surahs:t,onBack:()=>a("start"),onPick:(c,d)=>l(()=>n(d?{kind:"ayah",s:c,a:d}:{kind:"surah",s:c}))}),s==="hadith"&&u.jsx(bE,{onBack:()=>a("start"),onSearch:c=>l(()=>n({kind:"search",q:c})),onKitab:(c,d)=>l(()=>n({kind:"kitab",book:c,k:d}))}),s==="fiqh"&&u.jsx(AE,{onBack:()=>a("start"),onPick:c=>l(()=>{i("fiqh",!0),r(c),n({kind:"fiqh",topic:c})})}),s==="narrator"&&u.jsx(CE,{onBack:()=>a("start"),onSearch:c=>l(()=>n({kind:"search",q:c}))})]})})}function wE(){const{setOverlay:t}=Je();return u.jsxs("div",{className:"reading-key",children:[u.jsx("h4",{children:"كيف تقرأ العرض"}),u.jsxs("ul",{children:[u.jsxs("li",{children:[u.jsx("i",{className:"k-pearl mk"})," لؤلؤة ذهبية: سورة مكية · ",u.jsx("i",{className:"k-pearl md"})," لؤلؤة خضراء: سورة مدنية · حجمها بحسب عدد آياتها."]}),u.jsx("li",{children:"الحبل يصعد من أول السور في ترتيب النزول إلى آخرها، والحلقة البيضاء موضع الانتقال من المكي إلى المدني."}),u.jsxs("li",{children:[u.jsx("i",{className:"k-dot"})," النقاط الزرقاء حول الحبل أحاديث تقتبس آيات من موضعها."]}),u.jsxs("li",{children:[u.jsx("i",{className:"k-line"})," الخيوط الذهبية إحالات من كتب التفسير إلى آيات أخرى؛ الباهتة منها لم يُتحقق من نصها."]})]}),u.jsxs("p",{className:"red-line",children:["لا يُعرض هنا نصٌّ إلا من مصدر مُثبت ببصمته الرقمية، ولا رابطٌ إلا بدليل نصي ظاهر. ",u.jsx("button",{className:"link",onClick:()=>t("audit"),children:"اطّلع على التوثيق والتدقيق"})]})]})}function TE({surahs:t,onBack:e,onPick:n}){const[i,r]=ie.useState("nuzul"),[s,a]=ie.useState(""),[o,l]=ie.useState(1),[c,d]=ie.useState(1),f=ie.useMemo(()=>{const h=Zt(s);return[...t].sort((g,_)=>i==="nuzul"?g.order-_.order:g.n-_.n).filter(g=>!h||Zt(g.name).includes(h)||String(g.n)===s.trim())},[t,i,s]);return u.jsxs(u.Fragment,{children:[u.jsx("button",{className:"step-back",onClick:e,children:"→ رجوع"}),u.jsx("h2",{children:"اختر سورة"}),u.jsxs("div",{className:"row gap",children:[u.jsx("input",{className:"input",value:s,onChange:h=>a(h.target.value),placeholder:"اسم السورة أو رقمها",autoFocus:!0}),u.jsxs("div",{className:"seg",children:[u.jsx("button",{className:i==="nuzul"?"on":"",onClick:()=>r("nuzul"),children:"بترتيب النزول"}),u.jsx("button",{className:i==="mushaf"?"on":"",onClick:()=>r("mushaf"),children:"بترتيب المصحف"})]})]}),u.jsx("div",{className:"surah-grid",children:f.map(h=>u.jsxs("button",{className:`surah-chip ${h.place}`,onClick:()=>n(h.n),children:[u.jsx("span",{className:"sc-num",children:ae(i==="nuzul"?h.order:h.n)}),u.jsx("span",{className:"sc-name",children:h.name}),u.jsxs("span",{className:"sc-meta",children:[ae(h.ayahs)," آية"]})]},h.n))}),u.jsxs("div",{className:"row gap ayah-jump",children:[u.jsx("span",{children:"أو اذهب مباشرة إلى آية:"}),u.jsx("select",{className:"input",value:o,onChange:h=>{l(Number(h.target.value)),d(1)},children:t.map(h=>u.jsxs("option",{value:h.n,children:[ae(h.n),". ",h.name]},h.n))}),u.jsx("input",{className:"input num",type:"number",min:1,max:t[o-1].ayahs,value:c,onChange:h=>d(Math.max(1,Math.min(t[o-1].ayahs,Number(h.target.value)||1)))}),u.jsx("button",{className:"btn",onClick:()=>n(o,c),children:"اذهب"})]})]})}function bE({onBack:t,onSearch:e,onKitab:n}){var a;const i=tt(px,[]),[r,s]=ie.useState("");return u.jsxs(u.Fragment,{children:[u.jsx("button",{className:"step-back",onClick:t,children:"→ رجوع"}),u.jsx("h2",{children:"ابحث عن حديث"}),u.jsxs("form",{className:"row gap",onSubmit:o=>{o.preventDefault(),r.trim().length>=2&&e(r.trim())},children:[u.jsx("input",{className:"input grow",value:r,onChange:o=>s(o.target.value),placeholder:"كلمة من متن الحديث أو اسم راوٍ، مثل: إنما الأعمال بالنيات",autoFocus:!0}),u.jsx("button",{className:"btn",type:"submit",children:"ابحث"})]}),u.jsx("p",{className:"muted",children:"أو تصفّح كتب الصحيحين:"}),(a=i.data)==null?void 0:a.map(o=>u.jsxs("div",{className:"kutub-block",children:[u.jsxs("h4",{children:[o.title," ",u.jsxs("small",{children:["(",ae(o.count)," حديثًا)"]})]}),u.jsx("div",{className:"kutub-list",children:o.kutub.map(l=>u.jsxs("button",{onClick:()=>n(o.id,l.k),children:[l.title," ",u.jsx("small",{children:ae(l.count)})]},l.k))})]},o.id))]})}function AE({onBack:t,onPick:e}){var i;const n=tt(Br,[]);return u.jsxs(u.Fragment,{children:[u.jsx("button",{className:"step-back",onClick:t,children:"→ رجوع"}),u.jsx("h2",{children:"اختر بابًا فقهيًا"}),u.jsx("p",{className:"muted",children:"ستتحول طبقة الفقه على الحبل لتُبرز السور التي تقتبسها أحاديث هذا الباب."}),u.jsx("div",{className:"topic-grid",children:(i=n.data)==null?void 0:i.topics.filter(r=>r.layer==="fiqh").map(r=>u.jsx("button",{onClick:()=>e(r.id),children:r.title},r.id))})]})}function CE({onBack:t,onSearch:e}){const[n,i]=ie.useState("");return u.jsxs(u.Fragment,{children:[u.jsx("button",{className:"step-back",onClick:t,children:"→ رجوع"}),u.jsx("h2",{children:"ابحث عن راوٍ"}),u.jsxs("form",{className:"row gap",onSubmit:r=>{r.preventDefault(),n.trim().length>=2&&e(n.trim())},children:[u.jsx("input",{className:"input grow",value:n,onChange:r=>i(r.target.value),placeholder:"اسم الراوي كما يرد في السند، مثل: الزهري",autoFocus:!0}),u.jsx("button",{className:"btn",type:"submit",children:"ابحث"})]}),u.jsx("p",{className:"muted",children:"أو اضغط على أي اسم داخل سند حديث لترى أحاديثه وترجمته المحتملة."})]})}function RE(){const{setOverlay:t}=Je(),e=tt(()=>Promise.all([Br(),vp()]),[]),[n,i]=ie.useState("topics");return u.jsx("div",{className:"overlay",role:"dialog","aria-label":"مركز المعرفة",onClick:r=>r.target===r.currentTarget&&t(null),children:u.jsxs("div",{className:"overlay-card wide",children:[u.jsxs("header",{className:"overlay-head",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"مركز المعرفة"}),u.jsx("p",{className:"muted",children:"كل موضوعات الأداة، وما رُبط بكل موضوع من كتب الصحيحين وأبواب «بداية المجتهد»، والمراجع المقترحة له. كل ذلك اقتراح من الأداة حتى تتحقق منه: غيّر الحالة، أو صحّح، أو أضف، ثم صدّر الملفات لحفظها في المستودع."})]}),u.jsx("button",{className:"close",onClick:()=>t(null),"aria-label":"إغلاق",children:"×"})]}),u.jsxs("div",{className:"tabs",children:[u.jsx("button",{className:`tab ${n==="topics"?"active":""}`,onClick:()=>i("topics"),children:"الموضوعات والكتب"}),u.jsx("button",{className:`tab ${n==="references"?"active":""}`,onClick:()=>i("references"),children:"مراجع عامة"}),u.jsx("button",{className:`tab ${n==="sources"?"active":""}`,onClick:()=>i("sources"),children:"النصوص المعتمدة في الأداة"}),u.jsx("button",{className:`tab ${n==="save"?"active":""}`,onClick:()=>i("save"),children:"الحفظ والتصدير"})]}),e.error?u.jsx(sr,{error:e.error}):e.data?u.jsxs("div",{className:"overlay-body",children:[n==="topics"&&u.jsx(NE,{hub:e.data[0],idx:e.data[1]}),n==="references"&&u.jsx(LE,{hub:e.data[0]}),n==="sources"&&u.jsx(DE,{}),n==="save"&&u.jsx(IE,{hub:e.data[0]})]}):u.jsx(mt,{})]})})}function NE({hub:t,idx:e}){const{curation:n}=Je(),[i,r]=ie.useState("all"),[s,a]=ie.useState("all"),[o,l]=ie.useState(""),[c,d]=ie.useState(t.topics[0].id),f=ie.useMemo(()=>t.topics.map(p=>Do(p,n)),[t,n]),h=f.filter(p=>(i==="all"||p.layer===i)&&(s==="all"||p.status===s)&&(!o||Zt(p.title).includes(Zt(o))||p.books.some(m=>Zt(m.title).includes(Zt(o))))),g={suggested:0,verified:0,rejected:0};f.forEach(p=>g[p.status]++);const _=f.flatMap(p=>p.books),S={suggested:0,verified:0,rejected:0};_.forEach(p=>S[p.status]++);const x=f.find(p=>p.id===c);return u.jsxs("div",{className:"hub",children:[u.jsxs("div",{className:"hub-summary",children:[u.jsxs("span",{children:["الموضوعات: ",u.jsx("b",{children:ae(f.length)})," — تم التحقق ",ae(g.verified)," · مقترح ",ae(g.suggested)," · مرفوض ",ae(g.rejected)]}),u.jsxs("span",{children:["المراجع المقترحة: ",u.jsx("b",{children:ae(_.length)})," — تم التحقق ",ae(S.verified)," · مقترح ",ae(S.suggested)," · مرفوض ",ae(S.rejected)]})]}),u.jsxs("div",{className:"hub-filters",children:[u.jsx("input",{className:"input",value:o,onChange:p=>l(p.target.value),placeholder:"ابحث في عناوين الموضوعات والكتب"}),u.jsxs("select",{value:i,onChange:p=>r(p.target.value),children:[u.jsx("option",{value:"all",children:"كل الطبقات"}),Object.entries(t.layers).map(([p,m])=>u.jsx("option",{value:p,children:m},p))]}),u.jsxs("select",{value:s,onChange:p=>a(p.target.value),children:[u.jsx("option",{value:"all",children:"كل الحالات"}),u.jsx("option",{value:"suggested",children:"مقترح — للتحقق"}),u.jsx("option",{value:"verified",children:"تم التحقق"}),u.jsx("option",{value:"rejected",children:"مرفوض"})]})]}),u.jsxs("div",{className:"hub-split",children:[u.jsxs("ul",{className:"hub-list",children:[h.map(p=>u.jsx("li",{children:u.jsxs("button",{className:c===p.id?"active":"",onClick:()=>d(p.id),children:[u.jsxs("span",{className:"hl-title",children:[p.title,_p(p.id,n)&&u.jsx("i",{className:"edited",title:"عدّلته ولم تصدّره بعد"})]}),u.jsxs("span",{className:"hl-meta",children:[t.layers[p.layer]," · ",ae(p.books.length)," مراجع"]}),u.jsx(Uo,{status:p.status})]})},p.id)),!h.length&&u.jsx("li",{className:"muted",children:"لا موضوعات بهذه التصفية."})]}),x&&u.jsx(PE,{t:x,original:t.topics.find(p=>p.id===x.id),hub:t,idx:e})]})]})}function Xu({value:t,onChange:e}){return u.jsx("div",{className:"seg",role:"radiogroup",children:["suggested","verified","rejected"].map(n=>u.jsx("button",{role:"radio","aria-checked":t===n,className:`seg-${n} ${t===n?"on":""}`,onClick:()=>e(n),children:n==="suggested"?"مقترح":n==="verified"?"تم التحقق":"مرفوض"},n))})}function PE({t,original:e,hub:n,idx:i}){const{curation:r,setCuration:s,go:a,setOverlay:o}=Je(),l=r.topics[t.id]||{},c=m=>s(y=>({...y,topics:{...y.topics,[t.id]:m(y.topics[t.id]||{})}})),d=(m,y)=>c(M=>{var A;return{...M,books:{...M.books,[m]:{...(A=M.books)==null?void 0:A[m],...y}}}}),f=(m,y)=>c(M=>({...M,added:(M.added||[]).map((A,E)=>E===m?{...A,...y}:A)})),h=Object.entries(n.kutub),[g,_]=ie.useState(""),[S,x]=ie.useState(""),p=m=>n.topics.filter(y=>y.id!==t.id&&Do(y,r).kutub.includes(m)).map(y=>y.title);return u.jsxs("div",{className:"topic-editor",children:[u.jsxs("div",{className:"te-head",children:[u.jsxs("div",{children:[u.jsx("h3",{children:t.title}),u.jsxs("p",{className:"muted small",children:["مصدر العنوان: ",t.title_from," · الطبقة: ",n.layers[t.layer]]})]}),u.jsx("button",{className:"btn ghost small",onClick:()=>{o(null),a({kind:"fiqh",topic:t.id})},children:"اعرضه على الحبل"})]}),u.jsxs("div",{className:"te-row",children:[u.jsx("label",{children:"حالة الموضوع وربطه"}),u.jsx(Xu,{value:t.status,onChange:m=>c(y=>({...y,status:m}))})]}),u.jsxs("div",{className:"te-row",children:[u.jsx("label",{children:"ملاحظة المحقق"}),u.jsx("textarea",{rows:2,value:l.note??t.note,onChange:m=>c(y=>({...y,note:m.target.value})),placeholder:"مثال: راجعتُ تبويب البخاري، والكتاب ٣٣ أنسب لموضوع آخر…"})]}),u.jsxs("h4",{children:["كتب الصحيحين المربوطة ",u.jsx("span",{className:"count",children:ae(t.kutub.length)})]}),u.jsx("ul",{className:"te-kutub",children:t.kutub.map(m=>{var M,A;const y=p(m);return u.jsxs("li",{children:[u.jsx("span",{className:"kl-book",children:m.startsWith("bukhari")?"البخاري":"مسلم"}),u.jsx("span",{children:(M=n.kutub[m])==null?void 0:M.title}),u.jsx("span",{className:"count",children:ae(((A=n.kutub[m])==null?void 0:A.count)||0)}),y.length>0&&u.jsxs("span",{className:"muted small",children:["(مربوط أيضًا بـ: ",y.join("، "),")"]}),u.jsx("button",{className:"x",title:"إزالة من هذا الموضوع",onClick:()=>c(E=>({...E,kutub:t.kutub.filter(v=>v!==m)})),children:"×"})]},m)})}),u.jsxs("div",{className:"te-add",children:[u.jsxs("select",{value:g,onChange:m=>_(m.target.value),children:[u.jsx("option",{value:"",children:"أضف كتابًا من الصحيحين…"}),h.filter(([m])=>!t.kutub.includes(m)).map(([m,y])=>u.jsxs("option",{value:m,children:[m.startsWith("bukhari")?"البخاري":"مسلم",": ",y.title," (",ae(y.count),")"]},m))]}),u.jsx("button",{className:"btn small",disabled:!g,onClick:()=>{c(m=>({...m,kutub:[...t.kutub,g]})),_("")},children:"إضافة"})]}),u.jsxs("h4",{children:["أبواب «بداية المجتهد» المربوطة ",u.jsx("span",{className:"count",children:ae(t.bidaya_ids.length)})]}),u.jsx("ul",{className:"te-kutub",children:t.bidaya_ids.map(m=>u.jsxs("li",{children:[u.jsx("span",{children:i.kutub[m].title}),i.kutub[m].from&&u.jsxs("span",{className:"muted small",children:["ج",ae(i.kutub[m].from[0])," ص",ae(i.kutub[m].from[1])]}),u.jsx("button",{className:"x",onClick:()=>c(y=>({...y,bidaya_ids:t.bidaya_ids.filter(M=>M!==m)})),children:"×"})]},m))}),u.jsxs("div",{className:"te-add",children:[u.jsxs("select",{value:S,onChange:m=>x(m.target.value),children:[u.jsx("option",{value:"",children:"أضف بابًا من بداية المجتهد…"}),i.kutub.filter(m=>!t.bidaya_ids.includes(m.i)).map(m=>u.jsx("option",{value:m.i,children:m.title},m.i))]}),u.jsx("button",{className:"btn small",disabled:!S,onClick:()=>{c(m=>({...m,bidaya_ids:[...t.bidaya_ids,Number(S)]})),x("")},children:"إضافة"})]}),u.jsxs("h4",{children:["الكتب المقترحة مرجعًا ",u.jsx("span",{className:"count",children:ae(t.books.length)})]}),u.jsxs("table",{className:"te-books",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"الدور"}),u.jsx("th",{children:"الكتاب"}),u.jsx("th",{children:"المؤلف"}),u.jsx("th",{children:"في الأداة"}),u.jsx("th",{children:"الموضع (ج/ص/باب)"}),u.jsx("th",{children:"الحالة"}),u.jsx("th",{})]})}),u.jsxs("tbody",{children:[e.books.map((m,y)=>{var E;const M=((E=l.books)==null?void 0:E[y])||{};if(M.removed)return null;const A={...m,...M};return u.jsxs("tr",{children:[u.jsx("td",{children:u.jsx(yg,{hub:n,value:A.role,onChange:v=>d(y,{role:v})})}),u.jsx("td",{children:u.jsx("input",{value:A.title,onChange:v=>d(y,{title:v.target.value})})}),u.jsx("td",{children:u.jsx("input",{value:A.author,onChange:v=>d(y,{author:v.target.value})})}),u.jsx("td",{children:A.in_tool?u.jsx("span",{className:"chip ok",children:"نعم"}):u.jsx("span",{className:"chip",children:"لا"})}),u.jsx("td",{children:u.jsx("input",{value:A.where,onChange:v=>d(y,{where:v.target.value}),placeholder:"—"})}),u.jsx("td",{children:u.jsx(Xu,{value:A.status,onChange:v=>d(y,{status:v})})}),u.jsx("td",{children:u.jsx("button",{className:"x",title:"حذف المقترح",onClick:()=>d(y,{removed:!0}),children:"×"})})]},`o${y}`)}),(l.added||[]).map((m,y)=>u.jsxs("tr",{className:"added",children:[u.jsx("td",{children:u.jsx(yg,{hub:n,value:m.role,onChange:M=>f(y,{role:M})})}),u.jsx("td",{children:u.jsx("input",{value:m.title,onChange:M=>f(y,{title:M.target.value}),placeholder:"اسم الكتاب"})}),u.jsx("td",{children:u.jsx("input",{value:m.author,onChange:M=>f(y,{author:M.target.value}),placeholder:"المؤلف"})}),u.jsx("td",{children:u.jsx("span",{className:"chip",children:"لا"})}),u.jsx("td",{children:u.jsx("input",{value:m.where,onChange:M=>f(y,{where:M.target.value}),placeholder:"—"})}),u.jsx("td",{children:u.jsx(Xu,{value:m.status,onChange:M=>f(y,{status:M})})}),u.jsx("td",{children:u.jsx("button",{className:"x",onClick:()=>c(M=>({...M,added:(M.added||[]).filter((A,E)=>E!==y)})),children:"×"})})]},`a${y}`))]})]}),u.jsxs("div",{className:"te-actions",children:[u.jsx("button",{className:"btn ghost small",onClick:()=>c(m=>({...m,added:[...m.added||[],{role:"comparative",title:"",author:"",in_tool:!1,where:"",status:"verified"}]})),children:"+ إضافة مرجع"}),_p(t.id,r)&&u.jsx("button",{className:"btn ghost small danger",onClick:()=>s(m=>{const y={...m.topics};return delete y[t.id],{...m,topics:y}}),children:"التراجع عن كل تعديلاتي في هذا الموضوع"})]})]})}function yg({hub:t,value:e,onChange:n}){return u.jsx("select",{value:e,onChange:i=>n(i.target.value),children:Object.entries(t.roles).map(([i,r])=>u.jsx("option",{value:i,children:r},i))})}function LE({hub:t}){return u.jsxs("div",{children:[Object.entries(t.references).map(([e,n])=>u.jsxs("section",{children:[u.jsx("h4",{children:t.roles[e]||e}),u.jsxs("table",{className:"te-books",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"الكتاب"}),u.jsx("th",{children:"المؤلف"}),u.jsx("th",{children:"في الأداة"}),u.jsx("th",{children:"الحالة"})]})}),u.jsx("tbody",{children:n.map((i,r)=>u.jsxs("tr",{children:[u.jsx("td",{children:i.title}),u.jsx("td",{children:i.author}),u.jsx("td",{children:i.in_tool?u.jsx("span",{className:"chip ok",children:"نعم"}):u.jsx("span",{className:"chip",children:"لا"})}),u.jsx("td",{children:u.jsx(Uo,{status:i.status})})]},r))})]})]},e)),u.jsx("p",{className:"muted small",children:"تُعدّل هذه القائمة في الملف curation/knowledge-hub.json (الحقل references)."})]})}function DE(){const t=tt(lu,[]);return t.data?u.jsxs("div",{children:[u.jsx("p",{className:"muted",children:"هذه هي النصوص الوحيدة التي تعرضها الأداة. كل ملف منها مثبّت على نسخة محددة (commit أو إصدار) وبصمته SHA-256 مسجلة؛ إذا تغيّر حرف واحد في المصدر يتوقف البناء."}),u.jsxs("table",{className:"te-books sources",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{children:"النص"}),u.jsx("th",{children:"الدور"}),u.jsx("th",{children:"الناشر / الأصل"}),u.jsx("th",{children:"النسخة المثبّتة"}),u.jsx("th",{children:"الملفات"}),u.jsx("th",{children:"الترخيص"})]})}),u.jsx("tbody",{children:t.data.sources.map(e=>u.jsxs("tr",{children:[u.jsxs("td",{children:[u.jsx("b",{children:e.title_ar}),u.jsx("div",{className:"muted small",dir:"ltr",children:e.title_en}),e.notes_ar&&u.jsx("div",{className:"muted small",children:e.notes_ar})]}),u.jsx("td",{children:e.role==="primary"?"أساسي":"للمقابلة"}),u.jsxs("td",{children:[e.publisher,u.jsx("div",{className:"small",dir:"ltr",children:u.jsx("a",{href:e.mirror,target:"_blank",rel:"noreferrer",children:e.mirror.replace(/^https?:\/\//,"")})})]}),u.jsxs("td",{dir:"ltr",className:"mono small",children:[e.pin.type,": ",e.pin.value.slice(0,16),e.pin.value.length>16?"…":""]}),u.jsx("td",{children:ae(e.locked_files)}),u.jsx("td",{className:"small",children:e.license})]},e.id))})]})]}):u.jsx(mt,{})}function IE({hub:t}){const{curation:e,setCuration:n}=Je(),i=ie.useRef(null),[r,s]=ie.useState(null),a=Object.keys(e.topics).filter(o=>_p(o,e)).length;return u.jsxs("div",{className:"save",children:[u.jsxs("p",{children:["تعديلاتك محفوظة في هذا المتصفح فقط حتى تصدّرها. لاعتمادها في الأداة للجميع: نزّل الملفات الثلاثة، وضعها مكان نظائرها في مجلد ",u.jsx("code",{children:"curation/"})," في المستودع، ثم أعد البناء (",u.jsx("code",{children:"npm run data"}),")."]}),u.jsxs("ul",{className:"save-stats",children:[u.jsxs("li",{children:["موضوعات عدّلتها: ",u.jsx("b",{children:ae(a)})]}),u.jsxs("li",{children:["روابط رواة أكّدتها: ",u.jsx("b",{children:ae(e.narratorLinks.length)})]}),u.jsxs("li",{children:["نصوص مذاهب أدخلتها: ",u.jsx("b",{children:ae(e.fiqhPositions.length)})]})]}),u.jsxs("div",{className:"save-buttons",children:[u.jsx("button",{className:"btn",onClick:async()=>il("knowledge-hub.json",await fE(t,e)),children:"تنزيل knowledge-hub.json"}),u.jsx("button",{className:"btn",onClick:async()=>il("narrator-links.json",await pE(e)),children:"تنزيل narrator-links.json"}),u.jsx("button",{className:"btn",onClick:async()=>il("fiqh-positions.json",await mE(e)),children:"تنزيل fiqh-positions.json"})]}),u.jsx("h4",{children:"نسخة احتياطية من تعديلاتك"}),u.jsxs("div",{className:"save-buttons",children:[u.jsx("button",{className:"btn ghost",onClick:()=>il("habl-allah-edits.json",{format:"habl-allah.curation.v1",saved:new Date().toISOString(),...e}),children:"حفظ نسخة احتياطية"}),u.jsx("button",{className:"btn ghost",onClick:()=>{var o;return(o=i.current)==null?void 0:o.click()},children:"استيراد نسخة احتياطية"}),u.jsx("input",{ref:i,type:"file",accept:"application/json",hidden:!0,onChange:async o=>{var c;const l=(c=o.target.files)==null?void 0:c[0];if(l){try{const d=JSON.parse(await l.text());if(d.format!=="habl-allah.curation.v1")throw new Error("ليس ملف نسخة احتياطية من هذه الأداة");n(()=>({topics:d.topics||{},narratorLinks:d.narratorLinks||[],fiqhPositions:d.fiqhPositions||[]})),s("تم الاستيراد.")}catch(d){s(`تعذّر الاستيراد: ${d.message}`)}o.target.value=""}}}),u.jsx("button",{className:"btn ghost danger",onClick:()=>{confirm("حذف كل تعديلاتك المحفوظة في هذا المتصفح؟")&&n(()=>({topics:{},narratorLinks:[],fiqhPositions:[]}))},children:"مسح تعديلاتي"})]}),r&&u.jsx("p",{className:"note note-info",children:r})]})}const UE={muyassar:"الميسر",saadi:"السعدي","ibn-kathir":"ابن كثير",tabari:"الطبري",baghawi:"البغوي",qurtubi:"القرطبي",adwa:"أضواء البيان"},Sx=t=>UE[t]??t,Mx="لم يُقرأ تقرير المقابلة بعد";function kE({s:t,surahs:e}){var d;const{go:n}=Je(),i=e[t-1],r=tt(()=>pp(t),[t]),s=tt(()=>Promise.all([Pc(t),mp(t)]),[t]),a=ie.useMemo(()=>{const f=[...e].sort((g,_)=>g.order-_.order),h=f.findIndex(g=>g.n===t);return{prev:f[h-1],next:f[h+1]}},[e,t]),o=ie.useMemo(()=>{if(!s.data)return[];const f=new Map;return Object.values(s.data[0].out).flat().forEach(([h,,,,g])=>{g&&h!==t&&f.set(h,(f.get(h)||0)+1)}),[...f.entries()].sort((h,g)=>g[1]-h[1]).slice(0,12)},[s.data,t]),l=ie.useMemo(()=>new Set(s.data?Object.keys(s.data[1]).map(Number):[]),[s.data]),c=ie.useMemo(()=>{const f=new Map;if(s.data)for(const[h,g]of Object.entries(s.data[0].out))f.set(Number(h),g.length);return f},[s.data]);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:"سورة"}),u.jsx("h2",{className:"surah-title",children:i.name}),u.jsxs("div",{className:"chips",children:[u.jsx("span",{className:`chip ${i.place}`,children:i.place==="makkah"?"مكية":"مدنية"}),u.jsxs("span",{className:"chip",children:["ترتيبها في النزول ",ae(i.order)]}),u.jsxs("span",{className:"chip",children:["رقمها في المصحف ",ae(i.n)]}),u.jsxs("span",{className:"chip",children:[ae(i.ayahs)," آية"]}),u.jsxs("span",{className:"chip",children:["الجزء ",ae(i.juz)," · الصفحة ",ae(i.page)]})]}),u.jsxs("div",{className:"badges",children:[u.jsx(gi,{source:"kfgqpc-hafs",check:"النص"}),u.jsx(gi,{source:"quran-meta",check:"ترتيب النزول متطابق مع Quran.com"})]}),u.jsxs("div",{className:"seq-nav",children:[a.prev&&u.jsxs("button",{onClick:()=>n({kind:"surah",s:a.prev.n}),children:["→ نزلت قبلها: ",a.prev.name]}),a.next&&u.jsxs("button",{onClick:()=>n({kind:"surah",s:a.next.n}),children:["نزلت بعدها: ",a.next.name," ←"]})]})]}),o.length>0&&u.jsxs(On,{title:"سور تحيل إليها تفاسير هذه السورة",count:o.length,children:[u.jsx("p",{className:"muted small",children:"عدد الإحالات الصريحة المتحقق من نصها في كتب التفسير، من آيات هذه السورة إلى السورة المذكورة. تظهر خيوطًا ذهبية على الحبل."}),u.jsx("div",{className:"chip-list",children:o.map(([f,h])=>u.jsxs("button",{className:`chip link ${e[f-1].place}`,onClick:()=>n({kind:"surah",s:f}),children:[e[f-1].name," ",u.jsx("small",{children:ae(h)})]},f))})]}),u.jsxs(On,{title:"الآيات",count:i.ayahs,children:[r.error&&u.jsx(sr,{error:r.error}),r.data?u.jsx("ol",{className:"ayah-list",children:r.data.ayahs.map(f=>u.jsx("li",{children:u.jsxs("button",{onClick:()=>n({kind:"ayah",s:t,a:f.a}),children:[u.jsx("span",{className:"quran",children:f.u}),u.jsxs("span",{className:"ayah-flags",children:[l.has(f.a)&&u.jsx("i",{className:"flag-h",title:"أحاديث مرتبطة"}),c.has(f.a)&&u.jsx("i",{className:"flag-l",title:"إحالات في التفسير"})]})]})},f.a))}):u.jsx(mt,{})]}),u.jsx(Io,{items:[{label:"ابدأ بالآية الأولى",hint:"مع تفسيرها وروابطها",onClick:()=>n({kind:"ayah",s:t,a:1})},{label:`السورة التالية في النزول: ${((d=a.next)==null?void 0:d.name)??""}`,onClick:()=>a.next&&n({kind:"surah",s:a.next.n}),disabled:!a.next},{label:"ابحث داخل القرآن",hint:"اكتب في مربع البحث أعلى الصفحة",onClick:()=>{var f;return(f=document.getElementById("search-input"))==null?void 0:f.focus()}}]})]})}function OE({s:t,a:e,surahs:n}){var x,p;const{go:i}=Je(),r=n[t-1],s=tt(()=>pp(t),[t]),a=tt(oE,[]),o=tt(()=>Promise.all([Pc(t),mp(t)]),[t]),l=tt(()=>Po("audit/quran-uthmani-crosscheck.json"),[]),[c,d]=ie.useState("muyassar"),f=(x=s.data)==null?void 0:x.ayahs.find(m=>m.a===e),h=(p=l.data)==null?void 0:p.find(m=>m.s===t&&m.a===e),g=ie.useMemo(()=>{if(!o.data)return[];const m=[];for(const[y,M]of Object.entries(o.data[0].out))for(const[A,E,v,w,L,R]of M)Number(y)<=e&&e<=R&&m.push({s:A,a:E,a2:v,ed:w,ok:L});return m},[o.data,e]),_=ie.useMemo(()=>{var m;return(((m=o.data)==null?void 0:m[0].in[String(e)])||[]).map(([y,M,A,E,v])=>({s:y,a:M,a2:A,ed:E,ok:v}))},[o.data,e]),S=ie.useMemo(()=>{if(!o.data)return[];const m=new Set,y=[];for(const[M,A]of Object.entries(o.data[1]))for(const[E,v,w]of A)Number(M)<=e&&e<=w&&!m.has(E)&&(m.add(E),y.push({id:E,type:v}));return y},[o.data,e]);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsxs("div",{className:"eyebrow",children:[u.jsxs("button",{className:"link",onClick:()=>i({kind:"surah",s:t}),children:["سورة ",r.name]})," · الآية ",ae(e)]}),u.jsxs("div",{className:"ayah-nav",children:[u.jsx("button",{disabled:e<=1,onClick:()=>i({kind:"ayah",s:t,a:e-1}),children:"→ السابقة"}),u.jsx("button",{disabled:e>=r.ayahs,onClick:()=>i({kind:"ayah",s:t,a:e+1}),children:"التالية ←"})]}),f?u.jsx("p",{className:"quran ayah-big",children:f.u}):u.jsx(mt,{}),u.jsx("div",{className:"badges",children:u.jsx(gi,{source:"kfgqpc-hafs",tone:l.data?h?h.kind==="letters"?"warn":"info":"ok":"info",check:l.data?h?h.kind==="letters"?"في الرسم فرق عن نسخة ثانية — في التقرير":"يطابق نسخة ثانية حرفًا بحرف (الفرق في فصل كلمة)":"يطابق نسخة ثانية حرفًا بحرف":Mx})})]}),u.jsxs(On,{title:"التفسير",children:[a.data&&u.jsx("div",{className:"tabs",role:"tablist",children:a.data.map(m=>u.jsxs("button",{role:"tab","aria-selected":c===m.id,className:c===m.id?"on":"",onClick:()=>d(m.id),children:[Sx(m.id),m.brief&&u.jsx("small",{children:" مختصر"})]},m.id))}),a.data&&u.jsx(FE,{ed:a.data.find(m=>m.id===c),s:t,a:e},`${c}/${t}/${e}`)]}),u.jsx(On,{title:"آيات مرتبطة",count:g.length+_.length,children:o.data?g.length+_.length===0?u.jsx("p",{className:"muted",children:"لا توجد إحالات صريحة إلى هذه الآية أو منها في كتب التفسير المتاحة."}):u.jsxs(u.Fragment,{children:[g.length>0&&u.jsx("p",{className:"muted small",children:"آيات أحال إليها المفسرون عند تفسير هذه الآية:"}),u.jsx(Sg,{rows:g,surahs:n}),_.length>0&&u.jsx("p",{className:"muted small",children:"آيات أحال المفسرون عند تفسيرها إلى هذه الآية:"}),u.jsx(Sg,{rows:_,surahs:n}),u.jsxs("p",{className:"legend-inline",children:[u.jsx("i",{className:"ok"})," متحقق: الكلمات المقتبسة قبل الإحالة موجودة في الآية المحال إليها · ",u.jsx("i",{className:"no"})," إحالة صريحة لم يُتحقق من نصها"]})]}):u.jsx(mt,{})}),u.jsx(On,{title:"أحاديث مرتبطة",count:S.length,children:o.data?S.length===0?u.jsx("p",{className:"muted",children:"لا يوجد في الصحيحين حديث يقتبس نص هذه الآية اقتباسًا مطابقًا. هذا لا يعني عدم وجود أحاديث في معناها؛ الربط هنا بالنص فقط."}):u.jsx("ul",{className:"hadith-mini-list",children:S.map(m=>u.jsx(uu,{id:m.id,note:m.type==="q"?"يقتبس الآية بين قوسين":"يذكر الآية كاملة"},m.id))}):u.jsx(mt,{})}),u.jsx(Io,{items:[{label:"افتح أول حديث مرتبط",hint:"السند والمتن والرواة",onClick:()=>i({kind:"hadith",id:S[0].id}),disabled:!S.length},{label:"تتبّع أول آية مرتبطة",hint:"تنتقل على الحبل إلى موضعها",onClick:()=>i({kind:"ayah",s:(g[0]||_[0]).s,a:(g[0]||_[0]).a}),disabled:!g.length&&!_.length},{label:"قارن بتفسير أوسع",hint:"ابن كثير أو الطبري",onClick:()=>d(c==="ibn-kathir"?"tabari":"ibn-kathir")},{label:"الآية التالية",onClick:()=>i({kind:"ayah",s:t,a:e+1}),disabled:e>=r.ayahs}]})]})}function Sg({rows:t,surahs:e}){const{go:n}=Je(),i=ie.useMemo(()=>{const r=new Map;for(const s of t){const a=`${s.s}:${s.a}`,o=r.get(a)||{s:s.s,a:s.a,a2:s.a2,eds:new Set,ok:!1};o.eds.add(s.ed),o.ok=o.ok||s.ok===1,r.set(a,o)}return[...r.values()].sort((s,a)=>Number(a.ok)-Number(s.ok)||a.eds.size-s.eds.size)},[t]);return u.jsx("ul",{className:"ref-list",children:i.map(r=>u.jsx("li",{className:r.ok?"ok":"no",children:u.jsxs("button",{onClick:()=>n({kind:"ayah",s:r.s,a:r.a}),children:[u.jsxs("span",{className:"ref",children:[e[r.s-1].name," ",ae(r.a),r.a2!==r.a?`–${ae(r.a2)}`:""]}),u.jsx("span",{className:"ref-eds",children:[...r.eds].map(Sx).join("، ")})]})},`${r.s}:${r.a}`))})}function FE({ed:t,s:e,a:n}){var d;const[i,r]=ie.useState(null),[s,a]=ie.useState(null),o=tt(()=>t.id==="muyassar"?Po("audit/muyassar-crosscheck.json"):Promise.resolve(null),[t.id]);ie.useEffect(()=>{let f=!0;return r(null),a(null),hE(t,e,n).then(h=>f&&r(h),h=>f&&a(String((h==null?void 0:h.message)||h))),()=>{f=!1}},[t,e,n]);const l=(d=o.data)==null?void 0:d.find(f=>f.s===e&&f.a===n),c=t.id==="muyassar"?o.data?l?l.ratio>=.97?`يطابق نسخة QUL بنسبة ${ae(Math.round(l.ratio*100))}٪`:`يختلف عن نسخة QUL (${ae(Math.round(l.ratio*100))}٪) — في التقرير`:"يطابق نسخة QUL تمامًا":Mx:(i==null?void 0:i.integrity)==="verified"?"نُزّل من المصدر المثبت وطابقت بصمته SHA-256":(i==null?void 0:i.integrity)==="local"?"نسخة محفوظة مع الأداة، مثبتة بالبصمة":void 0;return u.jsxs("div",{className:"tafsir",children:[u.jsxs("div",{className:"tafsir-meta",children:[u.jsx("b",{children:t.title})," ",u.jsxs("span",{className:"muted",children:["— ",t.author]})]}),s&&u.jsxs("div",{className:"note note-error",children:["تعذّر تنزيل التفسير من المصدر المثبت"," (",s,"). لا يُعرض نص بديل."]}),!i&&!s&&u.jsx(mt,{label:"جارٍ تنزيل التفسير والتحقق من بصمته…"}),(i==null?void 0:i.integrity)==="absent"&&u.jsx("p",{className:"muted",children:"لا يوجد في هذه النسخة تفسير لهذه الآية. لا نكمل النقص من مصدر آخر."}),(i==null?void 0:i.integrity)==="mismatch"&&u.jsxs("div",{className:"note note-error",children:["رُفض النص: بصمته لا تطابق البصمة المسجلة عند التدقيق، فقد يكون تغيّر في المصدر. ",u.jsx("a",{href:i.url,target:"_blank",rel:"noreferrer",children:"المصدر"})]}),i&&i.text&&u.jsxs(u.Fragment,{children:[i.from!==i.to&&u.jsxs("p",{className:"group-note",children:["هذا التفسير للآيات ",ae(i.from),"–",ae(i.to)," معًا كما في المصدر."]}),u.jsx(_E,{text:i.text}),u.jsx("div",{className:"badges",children:u.jsx(gi,{source:t.source,check:c,tone:t.id==="muyassar"&&!o.data?"info":l&&l.ratio<.97?"warn":"ok"})})]})]})}function uu({id:t,note:e}){const{go:n}=Je(),i=tt(()=>cu(t),[t]);return u.jsx("li",{className:"hadith-mini",children:u.jsx("button",{onClick:()=>n({kind:"hadith",id:t}),children:i.data?u.jsxs(u.Fragment,{children:[u.jsxs("span",{className:"hm-src",children:[i.data.book.title," · ",i.data.kitab.title," · رقم ",ae(i.data.h.n)]}),u.jsx("span",{className:"hm-matn",children:i.data.h.matn.length>220?i.data.h.matn.slice(0,220)+"…":i.data.h.matn}),e&&u.jsx("span",{className:"hm-note",children:e})]}):u.jsx(mt,{label:""})})})}const Ex=[["hanafi","الحنفية"],["maliki","المالكية"],["shafii","الشافعية"],["hanbali","الحنابلة"]],wx={hanafi:"أبو حنيفة",maliki:"مالك",shafii:"الشافعي",hanbali:"أحمد"};function BE({topic:t,surahs:e}){const{curation:n}=Je(),i=tt(Br,[]);if(i.error)return u.jsx(sr,{error:i.error});if(!i.data)return u.jsx(mt,{});const r=t?i.data.topics.find(s=>s.id===t):void 0;return r?u.jsx(HE,{t:Do(r,n),hub:i.data,surahs:e}):u.jsx(zE,{hub:i.data})}function zE({hub:t}){const{go:e,setLayer:n,setFiqhTopic:i}=Je(),[r,s]=ie.useState("fiqh"),a=t.topics.filter(o=>o.layer===r);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:"طبقة الموضوعات"}),u.jsx("h2",{children:"اختر موضوعًا"}),u.jsx("p",{className:"muted",children:"عند اختيار موضوع تُضاء على الحبل السورُ التي تقتبسها أحاديثه، وتظهر الأحاديث والآيات، وأقوال المذاهب الأربعة الموثقة، ونص «بداية المجتهد» في الباب."})]}),u.jsx("div",{className:"tabs",children:Object.entries(t.layers).map(([o,l])=>u.jsxs("button",{className:`tab ${r===o?"active":""}`,onClick:()=>s(o),children:[l," ",u.jsx("span",{className:"count",children:ae(t.topics.filter(c=>c.layer===o).length)})]},o))}),u.jsx("div",{className:"topic-grid",children:a.map(o=>u.jsxs("button",{className:"topic-card",onClick:()=>{n("fiqh",!0),i(o.id),e({kind:"fiqh",topic:o.id})},children:[u.jsx("span",{className:"tc-title",children:o.title}),u.jsxs("span",{className:"tc-meta",children:[ae(o.kutub.reduce((l,c)=>{var d;return l+(((d=t.kutub[c])==null?void 0:d.count)||0)},0))," حديثًا · ",ae(o.kutub.length)," كتب"]})]},o.id))}),u.jsx("p",{className:"muted small",children:"ربط الموضوعات بكتب الصحيحين مقترح من الأداة بناءً على عناوين الكتب، ويمكنك مراجعته وتعديله في «مركز المعرفة»."})]})}function HE({t,hub:e,surahs:n}){const{go:i,setLayer:r,setFiqhTopic:s,setOverlay:a}=Je(),[o,l]=ie.useState(t.layer==="fiqh"?"madhahib":"hadith");ie.useEffect(()=>{r("fiqh",!0),s(t.id)},[t.id,r,s]);const c=t.status,d=t.kutub.reduce((f,h)=>{var g;return f+(((g=e.kutub[h])==null?void 0:g.count)||0)},0);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsxs("div",{className:"eyebrow",children:[e.layers[t.layer]," · ",u.jsx("button",{className:"link",onClick:()=>i({kind:"fiqh"}),children:"كل الموضوعات"})]}),u.jsx("h2",{children:t.title}),u.jsxs("div",{className:"chips",children:[u.jsxs("span",{className:"chip",children:[ae(d)," حديثًا في ",ae(t.kutub.length)," كتب"]}),u.jsx(Uo,{status:c})]}),u.jsxs("p",{className:"muted small",children:["مصدر العنوان: ",t.title_from]})]}),u.jsxs("div",{className:"tabs",children:[t.layer==="fiqh"&&u.jsx("button",{className:`tab ${o==="madhahib"?"active":""}`,onClick:()=>l("madhahib"),children:"المذاهب الأربعة"}),u.jsx("button",{className:`tab ${o==="hadith"?"active":""}`,onClick:()=>l("hadith"),children:"الأحاديث"}),u.jsx("button",{className:`tab ${o==="ayat"?"active":""}`,onClick:()=>l("ayat"),children:"الآيات"}),t.bidaya_ids.length>0&&u.jsx("button",{className:`tab ${o==="bidaya"?"active":""}`,onClick:()=>l("bidaya"),children:"بداية المجتهد"}),u.jsx("button",{className:`tab ${o==="books"?"active":""}`,onClick:()=>l("books"),children:"المراجع"})]}),o==="madhahib"&&u.jsx(GE,{t,hub:e,onBidaya:t.bidaya_ids.length?()=>l("bidaya"):void 0}),o==="hadith"&&u.jsx(jE,{t,hub:e}),o==="ayat"&&u.jsx(XE,{t,surahs:n}),o==="bidaya"&&u.jsx(qE,{ids:t.bidaya_ids}),o==="books"&&u.jsx($E,{t,hub:e}),u.jsx(Io,{items:[{label:"راجع ربط هذا الموضوع بالكتب",hint:"مركز المعرفة",onClick:()=>a("hub")},{label:"اقرأ الباب في بداية المجتهد",hint:"يذكر مواضع الاتفاق والاختلاف وأسبابه",onClick:()=>l("bidaya"),disabled:!t.bidaya_ids.length||o==="bidaya"},{label:"موضوع آخر",onClick:()=>i({kind:"fiqh"})}]})]})}function GE({t,hub:e,onBidaya:n}){var f;const{curation:i,setCuration:r}=Je(),a=(((f=tt(Lo,[]).data)==null?void 0:f.fiqh_positions.entries)||[]).filter(h=>h.topic===t.id),o=i.fiqhPositions.filter(h=>h.topic===t.id),l=[...a.map(h=>({...h,local:!1})),...o.map(h=>({...h,local:!0}))],[c,d]=ie.useState(null);return u.jsxs("div",{children:[u.jsxs("div",{className:"note note-info",children:["لا تعرض الأداة قولًا منسوبًا إلى مذهب إلا إذا أُدخل نصُّه من كتاب معتمد مع الجزء والصفحة واسم من تحقق منه. ما لم يُدخل يظهر «لم يُدخل بعد» — ولا تُكمله الأداة من عندها.",n&&u.jsxs(u.Fragment,{children:[" لإيضاح مواضع الاختلاف وأسبابه، افتح ",u.jsx("button",{className:"link",onClick:n,children:"«بداية المجتهد»"})," (نصه كاملًا في الأداة)."]})]}),u.jsx("div",{className:"madhab-grid",children:Ex.map(([h,g])=>{const _=l.filter(x=>x.madhhab===h),S=t.books.filter(x=>x.role===h);return u.jsxs("div",{className:`madhab madhab-${h}`,children:[u.jsx("h4",{children:g}),_.length?_.map((x,p)=>u.jsxs("blockquote",{className:`position ${x.local?"local":""}`,children:[u.jsx("p",{children:x.text}),u.jsxs("cite",{children:[x.book,x.volume?`، ج${x.volume}`:"","، ص",x.page," — تحقق: ",x.verified_by,x.local?" · أدخلتَه في هذا المتصفح ولم يُصدَّر بعد":""]}),x.local&&u.jsx("button",{className:"link small",onClick:()=>r(m=>({...m,fiqhPositions:m.fiqhPositions.filter(y=>y.at!==x.at)})),children:"حذف"})]},p)):u.jsx(Uo,{status:"empty"}),S.length>0&&u.jsxs("p",{className:"muted small",children:["المرجع المقترح: ",S.map(x=>`${x.title} (${x.author})`).join("، ")]}),u.jsx("button",{className:"btn ghost small",onClick:()=>d(c===h?null:h),children:c===h?"إلغاء":"إدخال نص موثق"}),c===h&&u.jsx(VE,{madhhab:h,books:S.map(x=>x.title),onSave:x=>{r(p=>({...p,fiqhPositions:[...p.fiqhPositions,{...x,topic:t.id,madhhab:h,at:new Date().toISOString()}]})),d(null)}})]},h)})}),o.length>0&&u.jsx("p",{className:"muted small",children:"ما أدخلتَه في هذا المتصفح يُحفظ في ملف المراجعة بتصديره من «مركز المعرفة ← الحفظ والتصدير»."}),u.jsxs("p",{className:"muted small",children:["الكتب المقترحة لكل مذهب من اقتراح الأداة، وحالتها في «مركز المعرفة»: ",e.roles.hanafi,"، ",e.roles.maliki,"، ",e.roles.shafii,"، ",e.roles.hanbali,"."]})]})}function VE({madhhab:t,books:e,onSave:n}){const[i,r]=ie.useState({text:"",book:e[0]||"",volume:"",page:"",verified_by:""}),s=i.text.trim().length>10&&i.book.trim()&&i.page.trim()&&i.verified_by.trim();return u.jsxs("form",{className:"position-form",onSubmit:a=>{a.preventDefault(),s&&n(i)},children:[u.jsx("textarea",{value:i.text,onChange:a=>r({...i,text:a.target.value}),placeholder:`انقل نص القول كما هو في الكتاب (قول ${wx[t]} وأصحابه)`,rows:4}),u.jsxs("div",{className:"row",children:[u.jsx("input",{value:i.book,onChange:a=>r({...i,book:a.target.value}),placeholder:"الكتاب"}),u.jsx("input",{value:i.volume,onChange:a=>r({...i,volume:a.target.value}),placeholder:"الجزء",className:"narrow"}),u.jsx("input",{value:i.page,onChange:a=>r({...i,page:a.target.value}),placeholder:"الصفحة",className:"narrow"})]}),u.jsx("input",{value:i.verified_by,onChange:a=>r({...i,verified_by:a.target.value}),placeholder:"اسم من تحقق"}),u.jsx("button",{className:"btn small",disabled:!s,children:"حفظ"}),u.jsx("p",{className:"muted small",children:"كل الحقول مطلوبة عدا الجزء. لا يُقبل نص بلا موضع."})]})}function jE({t,hub:e}){const{go:n}=Je();return u.jsxs("div",{children:[u.jsx("p",{className:"muted small",children:"أحاديث الموضوع هي أحاديث الكتب الآتية من الصحيحين بحسب تبويب الإمامين. اختر كتابًا لتصفح أحاديثه بأبوابها."}),u.jsx("ul",{className:"kutub-list",children:t.kutub.map(i=>{const[r,s]=i.split(":"),a=e.kutub[i];return u.jsx("li",{children:u.jsxs("button",{onClick:()=>n({kind:"kitab",book:r,k:Number(s)}),children:[u.jsx("span",{className:"kl-book",children:r==="bukhari"?"البخاري":"مسلم"}),u.jsx("span",{className:"kl-title",children:a==null?void 0:a.title}),u.jsx("span",{className:"count",children:ae((a==null?void 0:a.count)||0)})]})},i)})}),u.jsx(On,{title:"أحاديث الموضوع التي تقتبس آيات",open:!0,children:u.jsx(WE,{t})})]})}function Tx(t){return tt(async()=>{const e=await gx(),n=new Set(t.kutub.map(i=>{const[r,s]=i.split(":");return`${r[0]}${s}`}));return e.filter(([i])=>n.has(i.slice(0,i.indexOf("."))))},[t.id])}function WE({t}){const e=Tx(t),[n,i]=ie.useState(10);if(!e.data)return u.jsx(mt,{});const r=[...new Set(e.data.map(s=>s[0]))];return r.length?u.jsxs(u.Fragment,{children:[u.jsx("ul",{className:"hadith-mini-list",children:r.slice(0,n).map(s=>u.jsx(uu,{id:s},s))}),r.length>n&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>i(n+20),children:["عرض المزيد (",ae(r.length-n),")"]})]}):u.jsx("p",{className:"muted",children:"لا يوجد في هذه الكتب حديث يقتبس آية اقتباسًا محدد الموضع."})}function XE({t,surahs:e}){const{go:n}=Je(),i=Tx(t),r=ie.useMemo(()=>{const s=new Map;for(const[a,o,l,c]of i.data||[]){const d=`${o}:${l}:${c}`;s.has(d)||s.set(d,{s:o,a:l,b:c,ids:new Set}),s.get(d).ids.add(a)}return[...s.values()].sort((a,o)=>o.ids.size-a.ids.size||a.s-o.s||a.a-o.a)},[i.data]);return i.data?u.jsxs("div",{children:[u.jsx("p",{className:"muted small",children:"الآيات التي تقتبسها أحاديث هذا الموضوع نصًا (وهي المضاءة على الحبل). لا تُضاف آية بالمعنى أو بالاجتهاد."}),r.length===0?u.jsx("p",{className:"muted",children:"لا توجد آيات مقتبسة في أحاديث هذا الموضوع."}):u.jsx("ul",{className:"ref-list",children:r.map(s=>u.jsx("li",{className:"ok",children:u.jsxs("button",{onClick:()=>n({kind:"ayah",s:s.s,a:s.a}),children:[u.jsxs("span",{className:"ref",children:[e[s.s-1].name," ",ae(s.a),s.b!==s.a?`–${ae(s.b)}`:""]}),u.jsxs("span",{className:"ref-eds",children:["في ",ae(s.ids.size)," حديث"]})]})},`${s.s}:${s.a}:${s.b}`))})]}):u.jsx(mt,{})}function qE({ids:t}){const e=tt(vp,[]),[n,i]=ie.useState(t[0]),[r,s]=ie.useState(null),[a,o]=ie.useState(60),l=tt(()=>cE(n),[n]),c=ie.useMemo(()=>{var d;return(((d=l.data)==null?void 0:d.paras)||[]).filter(f=>!r||f[2].includes(r))},[l.data,r]);return e.data?u.jsxs("div",{children:[u.jsx("div",{className:"badges",children:u.jsx(gi,{source:"openiti-bidaya",check:"النص كما في الطبعة، مع الجزء والصفحة"})}),t.length>1&&u.jsx("div",{className:"tabs small",children:t.map(d=>u.jsx("button",{className:`tab ${n===d?"active":""}`,onClick:()=>{i(d),o(60)},children:e.data.kutub[d].title},d))}),u.jsxs("div",{className:"chip-list",children:[u.jsx("span",{className:"muted small",children:"فقرات يُذكر فيها:"}),u.jsx("button",{className:`chip link ${r==null?"active":""}`,onClick:()=>s(null),children:"الكل"}),Ex.map(([d])=>u.jsx("button",{className:`chip link ${r===d?"active":""}`,onClick:()=>s(d),children:wx[d]},d))]}),u.jsx("p",{className:"muted small",children:"التصفية بورود اسم الإمام لفظًا في الفقرة، لا بفهم مضمونها."}),l.data?u.jsxs("div",{className:"bidaya",children:[c.slice(0,a).map((d,f)=>u.jsxs("p",{children:[d[0],d[1]&&u.jsxs("span",{className:"page-ref",children:["ج",ae(d[1][0])," ص",ae(d[1][1])]})]},f)),c.length>a&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>o(a+100),children:["متابعة القراءة (",ae(c.length-a),")"]})]}):u.jsx(mt,{})]}):u.jsx(mt,{})}function $E({t,hub:e}){const{setOverlay:n}=Je();return u.jsxs("div",{children:[u.jsx("ul",{className:"book-list",children:t.books.map((i,r)=>u.jsxs("li",{children:[u.jsxs("div",{className:"bl-main",children:[u.jsx("span",{className:"bl-role",children:e.roles[i.role]||i.role}),u.jsx("span",{className:"bl-title",children:i.title}),u.jsx("span",{className:"bl-author",children:i.author})]}),u.jsxs("div",{className:"bl-meta",children:[i.in_tool?u.jsx("span",{className:"chip ok",children:"نصه في الأداة"}):u.jsx("span",{className:"chip",children:"ليس في الأداة بعد"}),u.jsx(Uo,{status:i.status}),i.where&&u.jsxs("span",{className:"muted small",children:["الموضع: ",i.where]})]})]},r))}),u.jsx("button",{className:"btn ghost",onClick:()=>n("hub"),children:"تعديل المراجع وحالتها في مركز المعرفة"})]})}const Aa={ayahs:300,hadith:300,narrators:40,taqrib:40};async function YE(t){const e=Zt(t),n={q:e,ayahs:[],hadith:[],narrators:[],taqrib:[],topics:[],truncated:{}};if(e.length<2)return n;const[i,r,s,a,o,l]=await Promise.all([aE(),mg("bukhari"),mg("muslim"),vx(),_x(),Br()]);for(let d=0;d<i.t.length;d++)if(i.t[d].includes(e)){if(n.ayahs.length>=Aa.ayahs){n.truncated.ayahs=!0;break}n.ayahs.push({s:i.s[d],a:i.a[d]})}e:for(const d of[r,s])for(let f=0;f<d.id.length;f++){const h=d.m[f].includes(e)?"matn":d.i[f].includes(e)?"isnad":null;if(h){if(n.hadith.length>=Aa.hadith){n.truncated.hadith=!0;break e}n.hadith.push({id:d.id[f],where:h})}}const c=Object.entries(a).filter(([d])=>d.includes(e)).map(([d,[f,h]])=>({key:d,label:f,count:h.length})).sort((d,f)=>d.key===e?-1:f.key===e?1:f.count-d.count);n.truncated.narrators=c.length>Aa.narrators,n.narrators=c.slice(0,Aa.narrators);for(let d=0;d<o.length&&n.taqrib.length<Aa.taqrib;d++)o[d].includes(e)&&n.taqrib.push(d);return n.topics=l.topics.filter(d=>Zt(d.title).includes(e)).map(d=>d.id),n}async function KE(t,e=12,n=""){const i=g=>g.replace(/(^| )(عبد|عبيد)(?=ال)/g,"$1$2 "),r=g=>i(Zt(g)).split(" ").filter(_=>_.length>1&&_!=="بن"&&_!=="ابن"),s=r(t),a=r(n);if(!s.length)return{hits:[],total:0,reordered:!1};const o=await _x(),l=(g,_)=>g===_||g==="ال"+_||_==="ال"+g,c=[],d=[];o.forEach((g,_)=>{const S=i(g).split(" ");let x=0,p=0;for(const y of s){const M=S.findIndex((A,E)=>E>=x&&l(A,y));M>=0&&(p++,x=M+1)}const m=p===s.length;!m&&(c.length||!s.every(y=>S.some(M=>l(M,y))))||a.every(y=>S.some(M=>l(M,y)||M.includes(y)))&&(m?c:d).push([_,S.findIndex(y=>l(y,s[0]))])});const f=!c.length&&d.length>0,h=f?d:c;return h.sort((g,_)=>g[1]-_[1]||g[0]-_[0]),{hits:h.slice(0,e).map(([g])=>g),total:h.length,reordered:f}}function ZE({h:t}){const{go:e}=Je(),n=[];let i=0;return t.nr.forEach(([r,s],a)=>{r>i&&n.push(t.isnad.slice(i,r));const o=t.isnad.slice(r,s);n.push(u.jsx("button",{className:"narrator",onClick:()=>e({kind:"narrator",key:Zt(o),label:o}),title:"اضغط لترى أحاديث هذا الاسم وترجمته المحتملة",children:o},a)),i=s}),n.push(t.isnad.slice(i)),u.jsx("p",{className:"isnad",children:n})}function JE({text:t}){const e=[],n=/\{[^}]*\}/g;let i=0,r,s=0;for(;r=n.exec(t);)r.index>i&&e.push(t.slice(i,r.index)),e.push(u.jsx("span",{className:"q-quote",children:r[0]},s++)),i=r.index+r[0].length;return e.push(t.slice(i)),u.jsx(u.Fragment,{children:e})}function QE({id:t,surahs:e}){var _,S,x,p,m;const{go:n}=Je(),i=tt(()=>cu(t),[t]),[r,s]=ie.useState(!1),[a,o]=ie.useState(null);if(i.error)return u.jsx(sr,{error:i.error});if(!i.data)return u.jsx(mt,{});const{h:l,kitab:c,book:d}=i.data,f=Lc(t),h=l.x,g=(((_=l.qa)==null?void 0:_.length)||0)+(((S=l.sim)==null?void 0:S.length)||0);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsxs("div",{className:"eyebrow",children:[d.title," · ",u.jsx("button",{className:"link",onClick:()=>n({kind:"kitab",book:f.book,k:f.k}),children:c.title})]}),l.bab&&u.jsx("div",{className:"bab",children:l.bab}),u.jsxs("div",{className:"chips",children:[u.jsxs("span",{className:"chip",children:["رقمه في المدونة ",ae(l.n)]}),u.jsx("span",{className:"chip grade",children:l.grade})]}),u.jsxs("div",{className:"badges",children:[u.jsx(gi,{source:"lk-hadith",check:d.segmentation==="manual"?"فصل السند عن المتن مراجَع يدويًا":"فصل السند عن المتن آلي (92٪)",tone:d.segmentation==="manual"?"ok":"warn"}),h?u.jsx(gi,{source:"fawaz-hadith",check:`قوبل بنسخة ثانية: تطابق ${ae(Math.round(h[0]*100))}٪ (رقمه هناك ${ae(h[1])})`,tone:h[0]>=.95?"ok":h[0]>=.8?"info":"warn"}):u.jsx(gi,{source:"fawaz-hadith",check:"لم يوجد له مقابل في النسخة الثانية",tone:"warn"})]})]}),u.jsxs(On,{title:"السند",children:[u.jsx(ZE,{h:l}),u.jsx("p",{className:"muted small",children:"الأسماء المميزة قابلة للضغط. تمييزها آلي عند صيغ الأداء (حدثنا، أخبرنا، عن…)، ولا يُنسب اسمٌ إلى راوٍ بعينه إلا بتأكيدك."})]}),u.jsxs(On,{title:"المتن",children:[u.jsxs("button",{className:`matn ${r?"active":""}`,onClick:()=>s(!r),title:"اضغط لعرض الآيات والأحاديث المرتبطة بهذا المتن",children:[u.jsx(JE,{text:l.matn}),u.jsx("span",{className:"matn-cta",children:r?"إخفاء المرتبط":g?`اضغط لعرض المرتبط بالمتن (${ae(g)})`:"اضغط لعرض المرتبط بالمتن"})]}),r&&u.jsxs("div",{className:"related",children:[u.jsx("h4",{children:"الآيات المقتبسة في المتن"}),(x=l.qa)!=null&&x.length?u.jsx("ul",{className:"ref-list",children:l.qa.map(([y,M,A,E],v)=>u.jsx("li",{className:"ok",children:u.jsxs("button",{onClick:()=>n({kind:"ayah",s:y,a:M}),children:[u.jsxs("span",{className:"ref",children:[e[y-1].name," ",ae(M),A!==M?`–${ae(A)}`:""]}),u.jsx("span",{className:"ref-eds",children:E==="q"?"اقتباس بين قوسين، موضعه واحد في القرآن":"آية كاملة في المتن"})]})},v))}):u.jsx("p",{className:"muted",children:"لا يقتبس هذا المتن نصًا قرآنيًا يمكن تحديد موضعه بيقين."}),u.jsx("h4",{children:"أحاديث متونها مشابهة نصيًا"}),(p=l.sim)!=null&&p.length?u.jsx("ul",{className:"hadith-mini-list",children:l.sim.map(([y,M])=>u.jsx(uu,{id:y,note:`تشترك في ${ae(Math.round(M*100))}٪ من تتابعات الكلمات${y[0]!==t[0]?" · في الصحيح الآخر":""}`},y))}):u.jsx("p",{className:"muted",children:"لم يوجد متن يشاركه نصف ألفاظه فأكثر."}),u.jsx("p",{className:"muted small",children:"التشابه هنا لفظي يُعين على المقارنة، وليس حكمًا بأن الحديثين واحد."})]})]}),u.jsx(On,{title:"النص الكامل كما في المصدر",open:!1,children:a==null?u.jsx("button",{className:"btn ghost",onClick:()=>lE(f.book,f.k).then(y=>o(y[t]||"")),children:"عرض النص كما ورد في المدونة قبل الفصل"}):u.jsx("p",{className:"hadith-full",children:a})}),u.jsx(Io,{items:[{label:"تعرّف على أول راوٍ في السند",hint:l.nr.length?l.isnad.slice(l.nr[0][0],l.nr[0][1]):"",onClick:()=>{const[y,M]=l.nr[0],A=l.isnad.slice(y,M);n({kind:"narrator",key:Zt(A),label:A})},disabled:!l.nr.length},{label:"الصحابي راوي الحديث",hint:l.nr.length?l.isnad.slice(l.nr[l.nr.length-1][0],l.nr[l.nr.length-1][1]):"",onClick:()=>{const[y,M]=l.nr[l.nr.length-1],A=l.isnad.slice(y,M);n({kind:"narrator",key:Zt(A),label:A})},disabled:l.nr.length<2},{label:"انتقل إلى الآية المقتبسة",onClick:()=>n({kind:"ayah",s:l.qa[0][0],a:l.qa[0][1]}),disabled:!((m=l.qa)!=null&&m.length)},{label:"تصفّح أحاديث هذا الكتاب",hint:c.title,onClick:()=>n({kind:"kitab",book:f.book,k:f.k})}]})]})}function ew({book:t,k:e}){const{go:n}=Je(),i=tt(()=>mx(t,e),[t,e]),[r,s]=ie.useState(""),[a,o]=ie.useState(40),l=ie.useMemo(()=>{var f;const d=Zt(r);return(((f=i.data)==null?void 0:f.items)||[]).filter(h=>!d||Zt(h.matn).includes(d)||Zt(h.bab||"").includes(d))},[i.data,r]);if(i.error)return u.jsx(sr,{error:i.error});if(!i.data)return u.jsx(mt,{});let c=null;return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:t==="bukhari"?"صحيح البخاري":"صحيح مسلم"}),u.jsx("h2",{children:i.data.title}),u.jsx("div",{className:"chips",children:u.jsxs("span",{className:"chip",children:[ae(i.data.items.length)," حديثًا"]})}),u.jsx("div",{className:"badges",children:u.jsx(gi,{source:"lk-hadith"})})]}),u.jsx("input",{className:"input",value:r,onChange:d=>s(d.target.value),placeholder:"تصفية بكلمة من المتن أو عنوان الباب"}),u.jsx("ul",{className:"kitab-list",children:l.slice(0,a).map(d=>{var h;const f=d.bab&&d.bab!==c;return c=d.bab,u.jsxs("li",{children:[f&&u.jsx("div",{className:"bab",children:d.bab}),u.jsxs("button",{onClick:()=>n({kind:"hadith",id:d.id}),children:[u.jsx("span",{className:"kl-n",children:ae(d.n)}),u.jsx("span",{className:"kl-matn",children:d.matn.length>180?d.matn.slice(0,180)+"…":d.matn}),(h=d.qa)!=null&&h.length?u.jsx("i",{className:"flag-q",title:"يقتبس آية"}):null]})]},d.id)})}),l.length>a&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>o(a+60),children:["عرض المزيد (",ae(l.length-a),")"]})]})}function tw({nkey:t,label:e}){var M,A;const{go:n,curation:i,setCuration:r}=Je(),s=tt(vx,[]),[a,o]=ie.useState(""),[l,c]=ie.useState(""),d=tt(()=>Promise.all([KE(e,25,l),gp()]),[e,l]),[f,h]=ie.useState(15),g=(M=s.data)==null?void 0:M[t],_=(g==null?void 0:g[1])||[],x=(((A=tt(Lo,[]).data)==null?void 0:A.narrator_links.links)||[]).filter(E=>E.key===t).map(E=>({...E,local:!1})),p=[...x,...i.narratorLinks.filter(E=>E.key===t&&!x.some(v=>v.taqrib===E.taqrib)).map(E=>({...E,local:!0}))],m=E=>r(v=>({...v,narratorLinks:[...v.narratorLinks.filter(w=>!(w.key===t&&w.taqrib===E.n)),{key:t,form:e,taqrib:E.n,at:new Date().toISOString()}]})),y=E=>r(v=>({...v,narratorLinks:v.narratorLinks.filter(w=>!(w.key===t&&w.taqrib===E))}));return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:"راوٍ كما ورد اسمه في الأسانيد"}),u.jsx("h2",{className:"narrator-title",children:e}),u.jsx("div",{className:"chips",children:u.jsxs("span",{className:"chip",children:["ورد بهذه الصيغة في ",ae(_.length)," سندًا"]})}),u.jsx("p",{className:"muted small",children:"قد يشترك في الاسم الواحد أكثر من راوٍ (مثل: سفيان). لذلك لا تحدد الأداة هويته آليًا؛ اختر الترجمة الصحيحة بعد التحقق."})]}),u.jsxs(On,{title:"الترجمة في تقريب التهذيب",children:[p.length>0&&d.data&&u.jsx("div",{className:"confirmed",children:p.map(E=>{const v=d.data[1].entries.find(w=>w.n===E.taqrib);return v?u.jsx(bh,{t:v,tagged:E.local?"local":"repo",action:E.local?u.jsx("button",{className:"btn ghost small",onClick:()=>y(E.taqrib),children:"إلغاء التأكيد"}):void 0},E.taqrib):null})}),u.jsxs("form",{className:"row gap refine",onSubmit:E=>{E.preventDefault(),c(a.trim())},children:[u.jsx("input",{className:"input grow",value:a,onChange:E=>o(E.target.value),placeholder:"ضيّق المرشحين بكلمة من نسبه أو كنيته، مثل: شهاب"}),u.jsx("button",{className:"btn small",type:"submit",children:"تضييق"}),l&&u.jsx("button",{type:"button",className:"btn ghost small",onClick:()=>{o(""),c("")},children:"إلغاء"})]}),d.data?d.data[0].hits.length===0?u.jsxs("p",{className:"muted",children:["لم نجد ترجمة يرد هذا الاسم بلفظه في صدرها",l?` مع «${l}»`:"",". هذا لا يعني أن الراوي غير مترجم له: قد يكون في الكتاب بصيغة أخرى من اسمه، فابحث عنه بالبحث العام."]}):u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:"muted small",children:[d.data[0].reordered?"ترجمات ترد كلمات هذا الاسم كلها في صدرها لكن بترتيب آخر":"ترجمات يرد هذا الاسم في صدرها",": ",ae(d.data[0].total),d.data[0].total>d.data[0].hits.length?`، يُعرض أول ${ae(d.data[0].hits.length)} — ضيّقها بكلمة من النسب`:"",". اضغط «هذا هو» بعد التحقق ليُحفظ الربط في ملف المراجعة."]}),d.data[0].hits.map(E=>{const v=d.data[1].entries[E];return p.some(w=>w.taqrib===v.n)?null:u.jsx(bh,{t:v,action:u.jsx("button",{className:"btn small",onClick:()=>m(v),children:"هذا هو (تأكيد)"})},v.n)})]}):u.jsx(mt,{}),u.jsx("div",{className:"badges",children:u.jsx(gi,{source:"openiti-taqrib",check:"النص كما في الطبعة، مع رقم الصفحة"})})]}),u.jsxs(On,{title:"الأحاديث التي ورد فيها هذا الاسم",count:_.length,children:[u.jsx("ul",{className:"hadith-mini-list",children:_.slice(0,f).map(E=>u.jsx(uu,{id:E},E))}),_.length>f&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>h(f+30),children:["عرض المزيد (",ae(_.length-f),")"]})]}),u.jsx(Io,{items:[{label:"ابحث عن صيغ أخرى للاسم",hint:"مثل اسمه مع نسبته",onClick:()=>n({kind:"search",q:e.split(" ")[0]})}]})]})}function bh({t,action:e,tagged:n}){const{go:i}=Je();return u.jsxs("div",{className:`taqrib-card ${n?"tagged":""}`,children:[n==="local"&&u.jsx("div",{className:"tagged-label",children:"ربطٌ أكّدتَه في هذا المتصفح (يُحفظ بالتصدير من مركز المعرفة)"}),n==="repo"&&u.jsx("div",{className:"tagged-label",children:"ربطٌ موثّق في ملف المراجعة"}),u.jsx("p",{className:"taqrib-text",children:t.t}),u.jsxs("div",{className:"taqrib-meta",children:[u.jsxs("button",{className:"link",onClick:()=>i({kind:"taqrib",n:t.n}),children:["الترجمة رقم ",ae(t.n)]}),t.p&&u.jsxs("span",{children:["· الصفحة ",ae(t.p)]}),t.c.length>0&&u.jsxs("span",{className:"codes",title:"رموز ابن حجر لمن أخرج له",children:["· ",t.c.join(" ")]}),u.jsx("span",{className:"grow"}),e]})]})}function nw({n:t}){var o;const{curation:e,go:n}=Je(),i=tt(gp,[]),r=tt(Lo,[]);if(!i.data)return u.jsx(mt,{});const s=i.data.entries.find(l=>l.n===t);if(!s)return u.jsx("p",{className:"muted",children:"لا توجد ترجمة بهذا الرقم في النص الرقمي."});const a=[...((o=r.data)==null?void 0:o.narrator_links.links)||[],...e.narratorLinks].filter((l,c,d)=>l.taqrib===t&&d.findIndex(f=>f.key===l.key&&f.taqrib===t)===c);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:"تقريب التهذيب · ابن حجر العسقلاني"}),u.jsxs("h2",{children:["الترجمة رقم ",ae(t)]}),u.jsx("div",{className:"badges",children:u.jsx(gi,{source:"openiti-taqrib",check:i.data.edition})})]}),u.jsx(bh,{t:s}),u.jsx(On,{title:"مفتاح الرموز كما في مقدمة المؤلف",open:!1,children:u.jsx("p",{className:"taqrib-key",children:i.data.key})}),u.jsx(On,{title:"صيغ الأسماء التي أكّدت ربطها بهذه الترجمة",count:a.length,children:a.length===0?u.jsx("p",{className:"muted",children:"لم تؤكد بعدُ أي صيغة اسم من الأسانيد لهذه الترجمة."}):u.jsx("div",{className:"chip-list",children:a.map(l=>u.jsx("button",{className:"chip link",onClick:()=>n({kind:"narrator",key:l.key,label:l.form}),children:l.form},l.key))})})]})}const Mg=[["ayahs","الآيات"],["hadith","الأحاديث"],["narrators","الرواة في الأسانيد"],["taqrib","تراجم التقريب"],["topics","الموضوعات"]];function iw({q:t,surahs:e}){var c;const n=tt(()=>YE(t),[t]),[i,r]=ie.useState(null);if(n.error)return u.jsx(sr,{error:n.error});if(!n.data)return u.jsx(mt,{label:"جارٍ البحث في كل المصادر…"});const s=n.data,a={ayahs:s.ayahs.length,hadith:s.hadith.length,narrators:s.narrators.length,taqrib:s.taqrib.length,topics:s.topics.length},o=i??(((c=Mg.find(([d])=>a[d]>0))==null?void 0:c[0])||"ayahs"),l=Object.values(a).reduce((d,f)=>d+f,0);return u.jsxs("div",{className:"pv",children:[u.jsxs("div",{className:"pv-head",children:[u.jsx("div",{className:"eyebrow",children:"نتائج البحث"}),u.jsxs("h2",{children:["«",t,"»"]}),s.q.length<2?/\d/.test(t)?null:u.jsx("p",{className:"muted",children:"اكتب حرفين على الأقل."}):l===0?u.jsx("p",{className:"muted",children:"لا نتائج. البحث مطابقة نصية بعد توحيد الهمزات والتاء المربوطة والياء وحذف التشكيل؛ جرّب كلمة أقصر أو بلا «ال»."}):u.jsx("p",{className:"muted small",children:"مطابقة نصية حرفية (بعد حذف التشكيل وتوحيد صور الهمزة)، بلا اشتقاق ولا تخمين."})]}),u.jsx(sw,{q:t,res:s,surahs:e}),u.jsx(rw,{q:s.q,counts:a}),u.jsx("div",{className:"tabs",children:Mg.map(([d,f])=>u.jsxs("button",{className:`tab ${o===d?"active":""}`,disabled:!a[d],onClick:()=>r(d),children:[f," ",u.jsxs("span",{className:"count",children:[ae(a[d]),s.truncated[d]?"+":""]})]},d))}),s.truncated[o]&&u.jsx("p",{className:"note note-info",children:"النتائج كثيرة؛ عُرض أولها. ضيّق البحث بكلمة إضافية."}),o==="ayahs"&&u.jsx(aw,{items:s.ayahs,q:s.q,surahs:e}),o==="hadith"&&u.jsx(lw,{items:s.hadith,q:s.q}),o==="narrators"&&u.jsx(uw,{items:s.narrators}),o==="taqrib"&&u.jsx(dw,{items:s.taqrib,q:s.q}),o==="topics"&&u.jsx(hw,{items:s.topics})]})}function rw({q:t,counts:e}){const{go:n}=Je(),i=t.split(" ");if(e.ayahs>0||!i.some(s=>s.startsWith("ال")&&s.length>3))return null;const r=i.map(s=>s.startsWith("ال")&&s.length>3?s.slice(2):s).join(" ");return u.jsxs("p",{className:"note note-info",children:["لم ترد «",t,"» بهذا اللفظ في القرآن. قد ترد الكلمة بغير «ال» أو متصلة بضمير:"," ",u.jsxs("button",{className:"link",onClick:()=>n({kind:"search",q:r}),children:["ابحث عن «",r,"»"]})]})}function sw({q:t,res:e,surahs:n}){const{go:i}=Je(),r=tt(Br,[]),s=[],a=t.replace(/[٠-٩]/g,h=>String("٠١٢٣٤٥٦٧٨٩".indexOf(h))),o=h=>Zt(h).replace(/^سوره /,"").replace(/^ال/,""),l=/^\s*(\d{1,3})\s*[:：/]\s*(\d{1,3})\s*$/.exec(a);if(l){const h=n[Number(l[1])-1];h&&Number(l[2])>=1&&Number(l[2])<=h.ayahs&&s.push({label:`${h.name} : ${ae(l[2])}`,hint:"انتقل إلى الآية",onClick:()=>i({kind:"ayah",s:h.n,a:Number(l[2])})})}const c=/^(.*?)\s*(\d{1,3})?\s*$/.exec(a),d=c?o(c[1]):"";if(d.length>=2){for(const h of n)if(o(h.name)===d){const g=c&&c[2]?Number(c[2]):null;g&&g>=1&&g<=h.ayahs?s.push({label:`${h.name} : ${ae(g)}`,hint:"انتقل إلى الآية",onClick:()=>i({kind:"ayah",s:h.n,a:g})}):s.push({label:`سورة ${h.name}`,hint:`${h.place==="makkah"?"مكية":"مدنية"} · ${ae(h.ayahs)} آية · ترتيبها في النزول ${ae(h.order)}`,onClick:()=>i({kind:"surah",s:h.n})})}}const f=e.narrators.find(h=>h.key===e.q);if(f&&s.push({label:f.label,hint:`راوٍ ورد اسمه بهذه الصيغة في ${ae(f.count)} سندًا — أحاديثه وترجمته المحتملة`,onClick:()=>i({kind:"narrator",key:f.key,label:f.label})}),r.data)for(const h of e.topics.slice(0,2)){const g=r.data.topics.find(_=>_.id===h);s.push({label:`موضوع: ${g.title}`,hint:`${r.data.layers[g.layer]} — أحاديثه وآياته${g.layer==="fiqh"?" والمذاهب الأربعة":""}`,onClick:()=>i({kind:"fiqh",topic:h})})}return s.length?u.jsxs("div",{className:"best-match",children:[u.jsx("div",{className:"ns-title",children:"أقرب ما يطابق بحثك"}),s.slice(0,4).map((h,g)=>u.jsxs("button",{className:"ns-item",onClick:h.onClick,children:[u.jsx("span",{className:"ns-label",children:h.label}),u.jsx("span",{className:"ns-hint",children:h.hint})]},g))]}):null}function du({items:t,render:e,step:n=25}){const[i,r]=ie.useState(n);return u.jsxs(u.Fragment,{children:[u.jsx("ul",{className:"result-list",children:t.slice(0,i).map(e)}),t.length>i&&u.jsxs("button",{className:"btn ghost wide",onClick:()=>r(i+n*2),children:["عرض المزيد (",ae(t.length-i),")"]})]})}function aw({items:t,q:e,surahs:n}){return u.jsx(du,{items:t,render:i=>u.jsx(ow,{s:i.s,a:i.a,q:e,surahs:n},`${i.s}:${i.a}`)})}function ow({s:t,a:e,q:n,surahs:i}){var o;const{go:r}=Je(),a=(o=tt(()=>pp(t),[t]).data)==null?void 0:o.ayahs[e-1];return u.jsx("li",{children:u.jsxs("button",{className:"result",onClick:()=>r({kind:"ayah",s:t,a:e}),children:[u.jsxs("span",{className:"r-src",children:[i[t-1].name," · ",ae(e)]}),a?u.jsx(xp,{className:"r-text quran-imlaei",text:a.i,ranges:fp(a.i,n)}):u.jsx(mt,{label:""})]})})}function lw({items:t,q:e}){return u.jsx(du,{items:t,render:n=>u.jsx(cw,{id:n.id,where:n.where,q:e},n.id)})}function cw({id:t,where:e,q:n}){const{go:i}=Je(),r=tt(()=>cu(t),[t]),s=r.data?e==="matn"?r.data.h.matn:r.data.h.isnad:"",a=ie.useMemo(()=>{if(!s)return{text:"",ranges:[]};const o=fp(s,n);if(s.length<=260||!o.length)return{text:s.slice(0,260)+(s.length>260?"…":""),ranges:o.filter(([,f])=>f<=260)};const l=Math.max(0,o[0][0]-90),c=(l?"…":"")+s.slice(l,l+260)+(l+260<s.length?"…":""),d=l?1:0;return{text:c,ranges:o.map(([f,h])=>[f-l+d,h-l+d]).filter(([f,h])=>f>=d&&h<=c.length)}},[s,n]);return u.jsx("li",{children:u.jsx("button",{className:"result",onClick:()=>i({kind:"hadith",id:t}),children:r.data?u.jsxs(u.Fragment,{children:[u.jsxs("span",{className:"r-src",children:[r.data.book.title," · ",r.data.kitab.title," · ",ae(r.data.h.n)," ",e==="isnad"&&u.jsx("em",{children:"(في السند)"})]}),u.jsx(xp,{className:"r-text hadith-text",text:a.text,ranges:a.ranges})]}):u.jsx(mt,{label:""})})})}function uw({items:t}){const{go:e}=Je();return u.jsx(du,{items:t,render:n=>u.jsx("li",{children:u.jsxs("button",{className:"result row",onClick:()=>e({kind:"narrator",key:n.key,label:n.label}),children:[u.jsx("span",{className:"r-title",children:n.label}),u.jsxs("span",{className:"count",children:[ae(n.count)," سندًا"]})]})},n.key)})}function dw({items:t,q:e}){const{go:n}=Je(),i=tt(gp,[]);return i.data?u.jsx(du,{items:t,render:r=>{const s=i.data.entries[r],a=s.t.length>240?s.t.slice(0,240)+"…":s.t;return u.jsx("li",{children:u.jsxs("button",{className:"result",onClick:()=>n({kind:"taqrib",n:s.n}),children:[u.jsxs("span",{className:"r-src",children:["تقريب التهذيب · ",ae(s.n)]}),u.jsx(xp,{className:"r-text",text:a,ranges:fp(a,e)})]})},s.n)}}):u.jsx(mt,{})}function hw({items:t}){const{go:e}=Je(),n=tt(Br,[]);return n.data?u.jsx("ul",{className:"result-list",children:t.map(i=>{const r=n.data.topics.find(s=>s.id===i);return u.jsx("li",{children:u.jsxs("button",{className:"result row",onClick:()=>e({kind:"fiqh",topic:i}),children:[u.jsx("span",{className:"r-title",children:r.title}),u.jsx("span",{className:"muted small",children:n.data.layers[r.layer]})]})},i)})}):u.jsx(mt,{})}function fw({view:t,surahs:e}){switch(t.kind){case"home":return null;case"surah":return u.jsx(kE,{s:t.s,surahs:e});case"ayah":return u.jsx(OE,{s:t.s,a:t.a,surahs:e});case"hadith":return u.jsx(QE,{id:t.id,surahs:e});case"kitab":return u.jsx(ew,{book:t.book,k:t.k});case"narrator":return u.jsx(tw,{nkey:t.key,label:t.label});case"taqrib":return u.jsx(nw,{n:t.n});case"fiqh":return u.jsx(BE,{topic:t.topic,surahs:e});case"search":return u.jsx(iw,{q:t.q,surahs:e})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yp="188",Qs={ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pw=0,Eg=1,mw=2,Jl=1,gw=2,za=3,cs=0,Cn=1,ji=2,ea=0,Ja=1,wg=2,Tg=3,bg=4,vw=5,Ls=100,_w=101,xw=102,yw=103,Sw=104,Mw=200,Ew=201,ww=202,Tw=203,bx=204,Ax=205,bw=206,Aw=207,Cw=208,Rw=209,Nw=210,Pw=211,Lw=212,Dw=213,Iw=214,Ah=0,Ch=1,Rh=2,So=3,Nh=4,Ph=5,Lh=6,Dh=7,Cx=0,Uw=1,kw=2,Zi=0,Rx=1,Nx=2,Px=3,Sp=4,Lx=5,Dx=6,Ix=7,Ux=300,Dr=301,us=302,Ql=303,ec=304,Ih=1e3,$i=1001,Uh=1002,Ct=1003,qu=1004,Ag=1005,wn=1006,Ow=1007,ca=1008,In=1009,kx=1010,Ox=1011,Mo=1012,Mp=1013,Di=1014,Yn=1015,Ii=1016,Ep=1017,wp=1018,ua=1020,Fx=35902,Bx=35899,zx=1021,Hx=1022,Ri=1023,ir=1026,Wi=1027,Tp=1028,bp=1029,ds=1030,Ap=1031,Cp=1033,tc=33776,nc=33777,ic=33778,rc=33779,kh=35840,Oh=35841,Fh=35842,Bh=35843,zh=36196,Hh=37492,Gh=37496,Vh=37488,jh=37489,Dc=37490,Wh=37491,Xh=37808,qh=37809,$h=37810,Yh=37811,Kh=37812,Zh=37813,Jh=37814,Qh=37815,ef=37816,tf=37817,nf=37818,rf=37819,sf=37820,af=37821,of=36492,lf=36494,cf=36495,uf=36283,df=36284,Ic=36285,hf=36286,Fw=3200,ff=0,Bw=1,_r="",Dn="srgb",Uc="srgb-linear",kc="linear",ot="srgb",$u=7680,zw=519,Hw=512,Gw=513,Vw=514,Gx=515,jw=516,Ww=517,Vx=518,jx=519,Wx=35044,Cg="300 es",fi=2e3,Eo=2001;function Xw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Oc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function qw(){const t=Oc("canvas");return t.style.display="block",t}const Rg={};function Fc(...t){const e="THREE."+t.shift();console.log(e,...t)}function Xx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ke(...t){t=Xx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function nt(...t){t=Xx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Yi(...t){const e=t.join(" ");e in Rg||(Rg[e]=!0,ke(...t))}function $w(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Yw={[Ah]:Ah,[Rh]:Lh,[Nh]:Nh,[So]:Ph,[Ch]:Ch,[Lh]:Rh,[Dh]:Dh,[Ph]:So};class zr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ng=1234567;const Qa=Math.PI/180,wo=180/Math.PI;function Hr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[t&255]+sn[t>>8&255]+sn[t>>16&255]+sn[t>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[n&63|128]+sn[n>>8&255]+"-"+sn[n>>16&255]+sn[n>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function Fe(t,e,n){return Math.max(e,Math.min(n,t))}function Rp(t,e){return(t%e+e)%e}function Kw(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function Zw(t,e,n){return t!==e?(n-t)/(e-t):0}function eo(t,e,n){return(1-n)*t+n*e}function Jw(t,e,n,i){return eo(t,e,1-Math.exp(-n*i))}function Qw(t,e=1){return e-Math.abs(Rp(t,e*2)-e)}function eT(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function tT(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function nT(t,e){return t+Math.floor(Math.random()*(e-t+1))}function iT(t,e){return t+Math.random()*(e-t)}function rT(t){return t*(.5-Math.random())}function sT(t){t!==void 0&&(Ng=t);let e=Ng+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function aT(t){return t*Qa}function oT(t){return t*wo}function lT(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function cT(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Bc(t){return Math.pow(2,Math.floor(Math.log2(t)))}function uT(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),d=a((e+i)/2),f=s((e-i)/2),h=a((e-i)/2),g=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":t.set(o*d,l*f,l*h,o*c);break;case"YZY":t.set(l*h,o*d,l*f,o*c);break;case"ZXZ":t.set(l*f,l*h,o*d,o*c);break;case"XZX":t.set(o*d,l*_,l*g,o*c);break;case"YXY":t.set(l*g,o*d,l*_,o*c);break;case"ZYZ":t.set(l*_,l*g,o*d,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=hu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Pp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=hu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const zc={DEG2RAD:Qa,RAD2DEG:wo,generateUUID:Hr,clamp:Fe,euclideanModulo:Rp,mapLinear:Kw,inverseLerp:Zw,lerp:eo,damp:Jw,pingpong:Qw,smoothstep:eT,smootherstep:tT,randInt:nT,randFloat:iT,randFloatSpread:rT,seededRandom:sT,degToRad:aT,radToDeg:oT,isPowerOfTwo:lT,ceilPowerOfTwo:cT,floorPowerOfTwo:Bc,setQuaternionFromProperEuler:uT,normalize:Pp,denormalize:Np},Wp=class Wp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Fe(this.x,e.x,n.x),this.y=Fe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Fe(this.x,e,n),this.y=Fe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wp.prototype.isVector2=!0;let Ee=Wp;class Zn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],f=i[r+3],h=s[a+0],g=s[a+1],_=s[a+2],S=s[a+3];if(f!==S||l!==h||c!==g||d!==_){let x=l*h+c*g+d*_+f*S;x<0&&(h=-h,g=-g,_=-_,S=-S,x=-x);let p=1-o;if(x<.9995){const m=Math.acos(x),y=Math.sin(m);p=Math.sin(p*m)/y,o=Math.sin(o*m)/y,l=l*p+h*o,c=c*p+g*o,d=d*p+_*o,f=f*p+S*o}else{l=l*p+h*o,c=c*p+g*o,d=d*p+_*o,f=f*p+S*o;const m=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=m,c*=m,d*=m,f*=m}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],f=s[a],h=s[a+1],g=s[a+2],_=s[a+3];return e[n]=o*_+d*f+l*g-c*h,e[n+1]=l*_+d*h+c*f-o*g,e[n+2]=c*_+d*g+o*h-l*f,e[n+3]=d*_-o*f-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),f=o(s/2),h=l(i/2),g=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=h*d*f+c*g*_,this._y=c*g*f-h*d*_,this._z=c*d*_+h*g*f,this._w=c*d*f-h*g*_;break;case"YXZ":this._x=h*d*f+c*g*_,this._y=c*g*f-h*d*_,this._z=c*d*_-h*g*f,this._w=c*d*f+h*g*_;break;case"ZXY":this._x=h*d*f-c*g*_,this._y=c*g*f+h*d*_,this._z=c*d*_+h*g*f,this._w=c*d*f-h*g*_;break;case"ZYX":this._x=h*d*f-c*g*_,this._y=c*g*f+h*d*_,this._z=c*d*_-h*g*f,this._w=c*d*f+h*g*_;break;case"YZX":this._x=h*d*f+c*g*_,this._y=c*g*f+h*d*_,this._z=c*d*_-h*g*f,this._w=c*d*f-h*g*_;break;case"XZY":this._x=h*d*f-c*g*_,this._y=c*g*f-h*d*_,this._z=c*d*_+h*g*f,this._w=c*d*f+h*g*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],f=n[10],h=i+o+f;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>f){const g=2*Math.sqrt(1+i-o-f);this._w=(d-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>f){const g=2*Math.sqrt(1+o-i-f);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+d)/g}else{const g=2*Math.sqrt(1+f-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xp=class Xp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Pg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Pg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*d,this.y=i+l*d+o*c-s*f,this.z=r+l*f+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Fe(this.x,e.x,n.x),this.y=Fe(this.y,e.y,n.y),this.z=Fe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Fe(this.x,e,n),this.y=Fe(this.y,e,n),this.z=Fe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Fe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xp.prototype.isVector3=!0;let N=Xp;const Yu=new N,Pg=new Zn,qp=class qp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],h=i[2],g=i[5],_=i[8],S=r[0],x=r[3],p=r[6],m=r[1],y=r[4],M=r[7],A=r[2],E=r[5],v=r[8];return s[0]=a*S+o*m+l*A,s[3]=a*x+o*y+l*E,s[6]=a*p+o*M+l*v,s[1]=c*S+d*m+f*A,s[4]=c*x+d*y+f*E,s[7]=c*p+d*M+f*v,s[2]=h*S+g*m+_*A,s[5]=h*x+g*y+_*E,s[8]=h*p+g*M+_*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,h=o*l-d*s,g=c*s-a*l,_=n*f+i*h+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=f*S,e[1]=(r*c-d*i)*S,e[2]=(o*i-r*a)*S,e[3]=h*S,e[4]=(d*n-r*l)*S,e[5]=(r*s-o*n)*S,e[6]=g*S,e[7]=(i*l-c*n)*S,e[8]=(a*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,n)),this}rotate(e){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,n){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qp.prototype.isMatrix3=!0;let ze=qp;const Ku=new ze,Lg=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dT(){const t={enabled:!0,workingColorSpace:Uc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=ta(r.r),r.g=ta(r.g),r.b=ta(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?kc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Uc]:{primaries:e,whitePoint:i,transfer:kc,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Lg,fromXYZ:Dg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),t}const Ze=dT();function Ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ta(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let gs;class hT{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=Oc("canvas")),gs.width=e.width,gs.height=e.height;const r=gs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Oc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ji(n[i]/255)*255):n[i]=Ji(n[i]);return{data:n,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fT=0;class Lp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zu(r[a].image)):s.push(Zu(r[a]))}else s=Zu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Zu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?hT.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let pT=0;const Ju=new N;class mn extends zr{constructor(e=mn.DEFAULT_IMAGE,n=mn.DEFAULT_MAPPING,i=$i,r=$i,s=wn,a=ca,o=Ri,l=In,c=mn.DEFAULT_ANISOTROPY,d=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pT++}),this.uuid=Hr(),this.name="",this.source=new Lp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ke(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ih:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ih:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ux;mn.DEFAULT_ANISOTROPY=1;const $p=class $p{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Fe(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],f=l[8],h=l[1],g=l[5],_=l[9],S=l[2],x=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+S)<.1&&Math.abs(_+x)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,M=(g+1)/2,A=(p+1)/2,E=(d+h)/4,v=(f+S)/4,w=(_+x)/4;return y>M&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=v/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=w/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=v/s,r=w/s),this.set(i,r,s,n),this}let m=Math.sqrt((x-_)*(x-_)+(f-S)*(f-S)+(h-d)*(h-d));return Math.abs(m)<.001&&(m=1),this.x=(x-_)/m,this.y=(f-S)/m,this.z=(h-d)/m,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Fe(this.x,e.x,n.x),this.y=Fe(this.y,e.y,n.y),this.z=Fe(this.z,e.z,n.z),this.w=Fe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Fe(this.x,e,n),this.y=Fe(this.y,e,n),this.z=Fe(this.z,e,n),this.w=Fe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;let st=$p;class mT extends zr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new st(0,0,e,n),this.scissorTest=!1,this.viewport=new st(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Lp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends mT{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class qx extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gT extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Wc=class Wc{constructor(e,n,i,r,s,a,o,l,c,d,f,h,g,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,f,h,g,_,S,x)}set(e,n,i,r,s,a,o,l,c,d,f,h,g,_,S,x){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=h,p[3]=g,p[7]=_,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*d,g=a*f,_=o*d,S=o*f;n[0]=l*d,n[4]=-l*f,n[8]=c,n[1]=g+_*c,n[5]=h-S*c,n[9]=-o*l,n[2]=S-h*c,n[6]=_+g*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*d,g=l*f,_=c*d,S=c*f;n[0]=h+S*o,n[4]=_*o-g,n[8]=a*c,n[1]=a*f,n[5]=a*d,n[9]=-o,n[2]=g*o-_,n[6]=S+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*d,g=l*f,_=c*d,S=c*f;n[0]=h-S*o,n[4]=-a*f,n[8]=_+g*o,n[1]=g+_*o,n[5]=a*d,n[9]=S-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*d,g=a*f,_=o*d,S=o*f;n[0]=l*d,n[4]=_*c-g,n[8]=h*c+S,n[1]=l*f,n[5]=S*c+h,n[9]=g*c-_,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,g=a*c,_=o*l,S=o*c;n[0]=l*d,n[4]=S-h*f,n[8]=_*f+g,n[1]=f,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=g*f+_,n[10]=h-S*f}else if(e.order==="XZY"){const h=a*l,g=a*c,_=o*l,S=o*c;n[0]=l*d,n[4]=-f,n[8]=c*d,n[1]=h*f+S,n[5]=a*d,n[9]=g*f-_,n[2]=_*f-g,n[6]=o*d,n[10]=S*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vT,e,_T)}lookAt(e,n,i){const r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ur.crossVectors(i,Nn),ur.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ur.crossVectors(i,Nn)),ur.normalize(),rl.crossVectors(Nn,ur),r[0]=ur.x,r[4]=rl.x,r[8]=Nn.x,r[1]=ur.y,r[5]=rl.y,r[9]=Nn.y,r[2]=ur.z,r[6]=rl.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],h=i[9],g=i[13],_=i[2],S=i[6],x=i[10],p=i[14],m=i[3],y=i[7],M=i[11],A=i[15],E=r[0],v=r[4],w=r[8],L=r[12],R=r[1],k=r[5],V=r[9],I=r[13],q=r[2],X=r[6],Q=r[10],H=r[14],O=r[3],F=r[7],j=r[11],re=r[15];return s[0]=a*E+o*R+l*q+c*O,s[4]=a*v+o*k+l*X+c*F,s[8]=a*w+o*V+l*Q+c*j,s[12]=a*L+o*I+l*H+c*re,s[1]=d*E+f*R+h*q+g*O,s[5]=d*v+f*k+h*X+g*F,s[9]=d*w+f*V+h*Q+g*j,s[13]=d*L+f*I+h*H+g*re,s[2]=_*E+S*R+x*q+p*O,s[6]=_*v+S*k+x*X+p*F,s[10]=_*w+S*V+x*Q+p*j,s[14]=_*L+S*I+x*H+p*re,s[3]=m*E+y*R+M*q+A*O,s[7]=m*v+y*k+M*X+A*F,s[11]=m*w+y*V+M*Q+A*j,s[15]=m*L+y*I+M*H+A*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],h=e[10],g=e[14],_=e[3],S=e[7],x=e[11],p=e[15],m=l*g-c*h,y=o*g-c*f,M=o*h-l*f,A=a*g-c*d,E=a*h-l*d,v=a*f-o*d;return n*(S*m-x*y+p*M)-i*(_*m-x*A+p*E)+r*(_*y-S*A+p*v)-s*(_*M-S*E+x*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],h=e[10],g=e[11],_=e[12],S=e[13],x=e[14],p=e[15],m=n*o-i*a,y=n*l-r*a,M=n*c-s*a,A=i*l-r*o,E=i*c-s*o,v=r*c-s*l,w=d*S-f*_,L=d*x-h*_,R=d*p-g*_,k=f*x-h*S,V=f*p-g*S,I=h*p-g*x,q=m*I-y*V+M*k+A*R-E*L+v*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/q;return e[0]=(o*I-l*V+c*k)*X,e[1]=(r*V-i*I-s*k)*X,e[2]=(S*v-x*E+p*A)*X,e[3]=(h*E-f*v-g*A)*X,e[4]=(l*R-a*I-c*L)*X,e[5]=(n*I-r*R+s*L)*X,e[6]=(x*M-_*v-p*y)*X,e[7]=(d*v-h*M+g*y)*X,e[8]=(a*V-o*R+c*w)*X,e[9]=(i*R-n*V-s*w)*X,e[10]=(_*E-S*M+p*m)*X,e[11]=(f*M-d*E-g*m)*X,e[12]=(o*L-a*k-l*w)*X,e[13]=(n*k-i*L+r*w)*X,e[14]=(S*y-_*A-x*m)*X,e[15]=(d*A-f*y+h*m)*X,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,f=o+o,h=s*c,g=s*d,_=s*f,S=a*d,x=a*f,p=o*f,m=l*c,y=l*d,M=l*f,A=i.x,E=i.y,v=i.z;return r[0]=(1-(S+p))*A,r[1]=(g+M)*A,r[2]=(_-y)*A,r[3]=0,r[4]=(g-M)*E,r[5]=(1-(h+p))*E,r[6]=(x+m)*E,r[7]=0,r[8]=(_+y)*v,r[9]=(x-m)*v,r[10]=(1-(h+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=vs.set(r[0],r[1],r[2]).length();const o=vs.set(r[4],r[5],r[6]).length(),l=vs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),si.copy(this);const c=1/a,d=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,n.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=fi,l=!1){const c=this.elements,d=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),g=(i+r)/(i-r);let _,S;if(l)_=s/(a-s),S=a*s/(a-s);else if(o===fi)_=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Eo)_=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=fi,l=!1){const c=this.elements,d=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),g=-(i+r)/(i-r);let _,S;if(l)_=1/(a-s),S=a/(a-s);else if(o===fi)_=-2/(a-s),S=-(a+s)/(a-s);else if(o===Eo)_=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Wc.prototype.isMatrix4=!0;let Xe=Wc;const vs=new N,si=new Xe,vT=new N(0,0,0),_T=new N(1,1,1),ur=new N,rl=new N,Nn=new N,Ig=new Xe,Ug=new Zn;class Ir{constructor(e=0,n=0,i=0,r=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],f=r[2],h=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ig,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ug.setFromEuler(this),this.setFromQuaternion(Ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class Dp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xT=0;const kg=new N,_s=new Zn,ki=new Xe,sl=new N,Ca=new N,yT=new N,ST=new Zn,Og=new N(1,0,0),Fg=new N(0,1,0),Bg=new N(0,0,1),zg={type:"added"},MT={type:"removed"},xs={type:"childadded",child:null},Qu={type:"childremoved",child:null};let ed=!0,td=!0;class gn extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new N,n=new Ir,i=new Zn,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=ed,this.matrixWorldAutoUpdate=td,this.matrixWorldNeedsUpdate=!1,this.layers=new Dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return _s.setFromAxisAngle(e,n),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,n){return _s.setFromAxisAngle(e,n),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Og,e)}rotateY(e){return this.rotateOnAxis(Fg,e)}rotateZ(e){return this.rotateOnAxis(Bg,e)}translateOnAxis(e,n){return kg.copy(e).applyQuaternion(this.quaternion),this.position.add(kg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Og,e)}translateY(e){return this.translateOnAxis(Fg,e)}translateZ(e){return this.translateOnAxis(Bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?sl.copy(e):sl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ca,sl,this.up):ki.lookAt(sl,Ca,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(ki),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zg),xs.child=e,this.dispatchEvent(xs),xs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(MT),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zg),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,yT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,ST,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td=e}}gn.DEFAULT_UP=new N(0,1,0);class Ha extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ET={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const x=n.getJointPose(S,i),p=this._getHandJoint(c,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ET)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ha;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const $x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function id(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Le{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ze.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ze.workingColorSpace){if(e=Rp(e,1),n=Fe(n,0,1),i=Fe(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=id(a,s,e+1/3),this.g=id(a,s,e),this.b=id(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,n=Dn){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Dn){const i=$x[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Ze.workingToColorSpace(an.copy(this),e),Math.round(Fe(an.r*255,0,255))*65536+Math.round(Fe(an.g*255,0,255))*256+Math.round(Fe(an.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ze.workingColorSpace){Ze.workingToColorSpace(an.copy(this),n);const i=an.r,r=an.g,s=an.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=Ze.workingColorSpace){return Ze.workingToColorSpace(an.copy(this),n),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Dn){Ze.workingToColorSpace(an.copy(this),e);const n=an.r,i=an.g,r=an.b;return e!==Dn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+n,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ai),e.getHSL(Wr),ai.s===0&&(ai.h=Wr.h),Wr.s===0&&(Wr.h=ai.h);const i=eo(ai.h,Wr.h,n),r=eo(ai.s,Wr.s,n),s=eo(ai.l,Wr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Le;Le.NAMES=$x;class Ip{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=n}clone(){return new Ip(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wT extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const oi=new N,Oi=new N,rd=new N,Fi=new N,ys=new N,Ss=new N,Hg=new N,sd=new N,ad=new N,od=new N,ld=new st,cd=new st,ud=new st;class xr{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),oi.subVectors(e,n),r.cross(oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){oi.subVectors(r,n),Oi.subVectors(i,n),rd.subVectors(e,n);const a=oi.dot(oi),o=oi.dot(Oi),l=oi.dot(rd),c=Oi.dot(Oi),d=Oi.dot(rd),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,g=(c*l-o*d)*h,_=(a*d-o*l)*h;return s.set(1-g-_,_,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,n),cd.fromBufferAttribute(e,i),ud.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ld,s.x),a.addScaledVector(cd,s.y),a.addScaledVector(ud,s.z),a}static isFrontFacing(e,n,i,r){return oi.subVectors(i,n),Oi.subVectors(e,n),oi.cross(Oi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),oi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return xr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return xr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ys.subVectors(r,i),Ss.subVectors(s,i),sd.subVectors(e,i);const l=ys.dot(sd),c=Ss.dot(sd);if(l<=0&&c<=0)return n.copy(i);ad.subVectors(e,r);const d=ys.dot(ad),f=Ss.dot(ad);if(d>=0&&f<=d)return n.copy(r);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),n.copy(i).addScaledVector(ys,a);od.subVectors(e,s);const g=ys.dot(od),_=Ss.dot(od);if(_>=0&&g<=_)return n.copy(s);const S=g*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(Ss,o);const x=d*_-g*f;if(x<=0&&f-d>=0&&g-_>=0)return Hg.subVectors(s,r),o=(f-d)/(f-d+(g-_)),n.copy(r).addScaledVector(Hg,o);const p=1/(x+S+h);return a=S*p,o=h*p,n.copy(i).addScaledVector(ys,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ui{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(li.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(li.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=li.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),al.copy(i.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ra),ol.subVectors(this.max,Ra),Ms.subVectors(e.a,Ra),Es.subVectors(e.b,Ra),ws.subVectors(e.c,Ra),!dd(TT,Ms,Es,ws,ol)))return!1;dr.subVectors(Es,Ms),hr.subVectors(ws,Es),Xr.subVectors(Ms,ws);let n=[0,-dr.z,dr.y,0,-hr.z,hr.y,0,-Xr.z,Xr.y,dr.z,0,-dr.x,hr.z,0,-hr.x,Xr.z,0,-Xr.x,-dr.y,dr.x,0,-hr.y,hr.x,0,-Xr.y,Xr.x,0];return dd(n,Ms,Es,ws,ol)?(ll.crossVectors(dr,hr),n=[ll.x,ll.y,ll.z],dd(n,Ms,Es,ws,ol)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new N,new N,new N,new N,new N,new N,new N,new N],li=new N,al=new Ui,Ms=new N,Es=new N,ws=new N,dr=new N,hr=new N,Xr=new N,Ra=new N,ol=new N,ll=new N,qr=new N,TT=[1,0,0,0,1,0,0,0,1];function dd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){qr.fromArray(t,s);const o=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=n.dot(qr),d=i.dot(qr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Dt=new N,cl=new Ee;let bT=0;class vi extends zr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bT++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Wx,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)cl.fromBufferAttribute(this,n),cl.applyMatrix3(e),this.setXY(n,cl.x,cl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Np(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Pp(e,this.array)}}class Yx extends vi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Kx extends vi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Et extends vi{constructor(e,n,i){super(new Float32Array(e),n,i)}}const AT=new Ui,Na=new N,hd=new N;class ar{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):AT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);const n=Na.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(hd)),this.expandByPoint(Na.copy(e.center).sub(hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let CT=0;const Xn=new Xe,fd=new gn,Ts=new N,Pn=new Ui,Pa=new Ui,Si=new N,ul=new N,dl=new N;class cn extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xw(e)?Kx:Yx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,n,i){return Xn.makeTranslation(e,n,i),this.applyMatrix4(Xn),this}scale(e,n,i){return Xn.makeScale(e,n,i),this.applyMatrix4(Xn),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,Pn.min),dl.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(dl)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(Pn.min,Pa.min),dl.addVectors(Pn.max,Pa.max),Pn.expandByPoint(ul),Pn.expandByPoint(dl)):(Pn.expandByPoint(Pa.min),Pn.expandByPoint(Pa.max))}Pn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Si.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Si));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Si.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Si.add(Ts)),r=Math.max(r,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new N,l[L]=new N;const d=new N,f=new N,h=new N,g=new Ee,_=new Ee,S=new Ee,x=new N,p=new N;function m(L,R,k){c[L]=c[R]=c[k]=1,d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,k),g.fromBufferAttribute(s,L),_.fromBufferAttribute(s,R),S.fromBufferAttribute(s,k),f.sub(d),h.sub(d),_.sub(g),S.sub(g);const V=1/(_.x*S.y-S.x*_.y);isFinite(V)&&(x.copy(f).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(V),p.copy(h).multiplyScalar(_.x).addScaledVector(f,-S.x).multiplyScalar(V),o[L].add(x),o[R].add(x),o[k].add(x),l[L].add(p),l[R].add(p),l[k].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,R=y.length;L<R;++L){const k=y[L],V=k.start,I=k.count;for(let q=V,X=Math.min(e.count,V+I);q<X;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const M=new N,A=new N,E=new N,v=new N;function w(L){E.fromBufferAttribute(r,L),v.copy(E);const R=o[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),A.crossVectors(v,R);const V=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,V)}for(let L=0,R=i.count;L<R;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new vi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,d=new N,f=new N;if(e)for(let h=0,g=e.count;h<g;h+=3){const _=e.getX(h+0),S=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,S),a.fromBufferAttribute(n,x),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,g=n.count;h<g;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Si.fromBufferAttribute(e,n),Si.normalize(),e.setXYZ(n,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d);let g=0,_=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*d;for(let p=0;p<d;p++)h[_++]=c[g++]}return new vi(h,d,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new cn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,f=c.length;d<f;d++){const h=c[d],g=e(h,i);l.push(g)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const g=c[f];d.push(g.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],f=s[c];for(let h=0,g=f.length;h<g;h++)d.push(f[h].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class RT{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Wx,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Gg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Gg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Gg(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Hr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const dn=new N;class Mr{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Fc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new vi(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Np(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Pp(e,this.data.array)}}const pd=new N,NT=new N,PT=new ze;class Vi{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=pd.subVectors(i,n).cross(NT.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(pd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||PT.getNormalMatrix(e),r=this.coplanarPoint(pd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let LT=0;class ps extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Ja,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bx,this.blendDst=Ax,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$u,this.stencilZFail=$u,this.stencilZPass=$u,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new N,md=new N,hl=new N,fl=new N;class ko{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=zi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,n),zi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){md.copy(e).add(n).multiplyScalar(.5),hl.copy(n).sub(e).normalize(),fl.copy(this.origin).sub(md);const s=e.distanceTo(n)*.5,a=-this.direction.dot(hl),o=fl.dot(this.direction),l=-fl.dot(hl),c=fl.lengthSq(),d=Math.abs(1-a*a);let f,h,g,_;if(d>0)if(f=a*l-o,h=a*o-l,_=s*d,f>=0)if(h>=-_)if(h<=_){const S=1/d;f*=S,h*=S,g=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),g=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-s,-l),s),g=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),g=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(md).addScaledVector(hl,h),g}intersectSphere(e,n){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,h=e.y-a.y,g=e.z-a.z,_=n.x-a.x,S=n.y-a.y,x=n.z-a.z,p=i.x-a.x,m=i.y-a.y,y=i.z-a.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(d);let v,w,L,R,k,V,I,q,X,Q,H,O;if(M>=A&&M>=E?(L=l,V=f,X=_,O=p,l>=0?(v=c,w=d,R=h,k=g,I=S,q=x,Q=m,H=y):(v=d,w=c,R=g,k=h,I=x,q=S,Q=y,H=m)):A>=E?(L=c,V=h,X=S,O=m,c>=0?(v=d,w=l,R=g,k=f,I=x,q=_,Q=y,H=p):(v=l,w=d,R=f,k=g,I=_,q=x,Q=p,H=y)):(L=d,V=g,X=x,O=y,d>=0?(v=l,w=c,R=f,k=h,I=_,q=S,Q=p,H=m):(v=c,w=l,R=h,k=f,I=S,q=_,Q=m,H=p)),L===0)return null;const F=v/L,j=w/L,re=1/L,ce=R-F*V,Ge=k-j*V,Y=I-F*X,ve=q-j*X,Me=Q-F*O,Ne=H-j*O,ye=Me*ve-Ne*Y,He=ce*Ne-Ge*Me,Pt=Y*Ge-ve*ce;if(r){if(ye<0||He<0||Pt<0)return null}else if((ye<0||He<0||Pt<0)&&(ye>0||He>0||Pt>0))return null;const De=ye+He+Pt;if(De===0)return null;const at=re*(ye*V+He*X+Pt*O);return(De>0?at<0:at>0)?null:this.at(at/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sc extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=Cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vg=new Xe,$r=new ko,pl=new ar,jg=new N,ml=new N,gl=new N,vl=new N,Wg=new N,Xg=new N,qg=new N,_l=new Ee,xl=new Ee,yl=new Ee,gd=new st,Sl=new st,$g=new N,Ml=new N;class Fn extends gn{constructor(e=new cn,n=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){Sl.setScalar(0);for(let c=0,d=a.length;c<d;c++){const f=l[c];f!==0&&(gd.fromBufferAttribute(a[c],n),o?Sl.addScaledVector(gd,f):Sl.addScaledVector(gd.sub(i),f))}i.add(Sl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(pl.containsPoint($r.origin)===!1&&($r.intersectSphere(pl,jg)===null||$r.origin.distanceToSquared(jg)>(e.far-e.near)**2))&&(Vg.copy(s).invert(),$r.copy(e.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$r)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const x=h[_],p=a[x.materialIndex],m=Math.max(x.start,g.start),y=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let M=m,A=y;M<A;M+=3){const E=o.getX(M),v=o.getX(M+1),w=o.getX(M+2);r=El(this,p,e,i,c,d,f,E,v,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const _=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let x=_,p=S;x<p;x+=3){const m=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);r=El(this,a,e,i,c,d,f,m,y,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const x=h[_],p=a[x.materialIndex],m=Math.max(x.start,g.start),y=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let M=m,A=y;M<A;M+=3){const E=M,v=M+1,w=M+2;r=El(this,p,e,i,c,d,f,E,v,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const _=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let x=_,p=S;x<p;x+=3){const m=x,y=x+1,M=x+2;r=El(this,a,e,i,c,d,f,m,y,M),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function DT(t,e,n,i,r,s,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===cs,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ml);return c<n.near||c>n.far?null:{distance:c,point:Ml.clone(),object:t}}function El(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,ml),t.getVertexAttribute("position",l,gl),t.getVertexAttribute("position",c,vl);const d=DT(t,e,n,i,ml,gl,vl,$g);if(d){const f=new N;xr.getBarycoord($g,ml,gl,vl,f),r&&(t.getVertexAttribute("uv",o,_l),t.getVertexAttribute("uv",l,xl),t.getVertexAttribute("uv",c,yl),d.uv=new Ee().addScaledVector(_l,f.x).addScaledVector(xl,f.y).addScaledVector(yl,f.z)),s&&(t.getVertexAttribute("uv1",o,_l),t.getVertexAttribute("uv1",l,xl),t.getVertexAttribute("uv1",c,yl),d.uv1=new Ee().addScaledVector(_l,f.x).addScaledVector(xl,f.y).addScaledVector(yl,f.z)),a&&(t.getVertexAttribute("normal",o,Wg),t.getVertexAttribute("normal",l,Xg),t.getVertexAttribute("normal",c,qg),d.normal=new N().addScaledVector(Wg,f.x).addScaledVector(Xg,f.y).addScaledVector(qg,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};xr.getNormal(ml,gl,vl,h.normal),d.face=h,d.barycoord=f}return d}class Zx extends mn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Ct,d=Ct,f,h){super(null,a,o,l,c,d,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yg extends vi{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new Xe,Kg=new Xe,wl=[],Zg=new Ui,IT=new Xe,La=new Fn,Da=new ar;class vd extends Fn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Yg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,IT)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Zg.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Zg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Da.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Da)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),Kg.multiplyMatrices(i,bs),La.matrixWorld=Kg,La.raycast(e,wl);for(let a=0,o=wl.length;a<o;a++){const l=wl[a];l.instanceId=s,l.object=this,n.push(l)}wl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Yg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zx(new Float32Array(r*this.count),r,this.count,Tp,Yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Yr=new ar,UT=new Ee(.5,.5),Tl=new N;class To{constructor(e=new Vi,n=new Vi,i=new Vi,r=new Vi,s=new Vi,a=new Vi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],f=s[5],h=s[6],g=s[7],_=s[8],S=s[9],x=s[10],p=s[11],m=s[12],y=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-a,g-d,p-_,A-m).normalize(),r[1].setComponents(c+a,g+d,p+_,A+m).normalize(),r[2].setComponents(c+o,g+f,p+S,A+y).normalize(),r[3].setComponents(c-o,g-f,p-S,A-y).normalize(),i)r[4].setComponents(l,h,x,M).normalize(),r[5].setComponents(c-l,g-h,p-x,A-M).normalize();else if(r[4].setComponents(c-l,g-h,p-x,A-M).normalize(),n===fi)r[5].setComponents(c+l,g+h,p+x,A+M).normalize();else if(n===Eo)r[5].setComponents(l,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);const n=UT.distanceTo(e.center);return Yr.radius=.7071067811865476+n,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Jg=new Xe;class Up{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Jg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new To),i[r].setFromProjectionMatrix(Jg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new To),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Up().copy(this)}}class Jx extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hc=new N,Gc=new N,Qg=new Xe,Ia=new ko,bl=new ar,_d=new N,e0=new N;class kT extends gn{constructor(e=new cn,n=new Jx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Hc.fromBufferAttribute(n,r-1),Gc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Hc.distanceTo(Gc);e.setAttribute("lineDistance",new Et(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;Qg.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(Qg);const o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const g=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=g,x=_-1;S<x;S+=c){const p=d.getX(S),m=d.getX(S+1),y=Al(this,e,Ia,l,p,m,S);y&&n.push(y)}if(this.isLineLoop){const S=d.getX(_-1),x=d.getX(g),p=Al(this,e,Ia,l,S,x,_-1);p&&n.push(p)}}else{const g=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=g,x=_-1;S<x;S+=c){const p=Al(this,e,Ia,l,S,S+1,S);p&&n.push(p)}if(this.isLineLoop){const S=Al(this,e,Ia,l,_-1,g,_-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Al(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(Hc.fromBufferAttribute(o,r),Gc.fromBufferAttribute(o,s),n.distanceSqToSegment(Hc,Gc,_d,e0)>i)return;_d.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(_d);if(!(c<e.near||c>e.far))return{distance:c,point:e0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const t0=new N,n0=new N;class OT extends kT{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)t0.fromBufferAttribute(n,r),n0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+t0.distanceTo(n0);e.setAttribute("lineDistance",new Et(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qx extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const i0=new Xe,pf=new ko,Cl=new ar,Rl=new N;class FT extends gn{constructor(e=new cn,n=new Qx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;i0.copy(r).invert(),pf.copy(e.ray).applyMatrix4(i0);const o=s/r.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=h,S=g;_<S;_++){const x=c.getX(_);Rl.fromBufferAttribute(f,x),r0(Rl,x,l,r,e,n,this)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=h,S=g;_<S;_++)Rl.fromBufferAttribute(f,_),r0(Rl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function r0(t,e,n,i,r,s,a){const o=pf.distanceSqToPoint(t);if(o<n){const l=new N;pf.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ey extends mn{constructor(e=[],n=Dr,i,r,s,a,o,l,c,d){super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class da extends mn{constructor(e,n,i=Di,r,s,a,o=Ct,l=Ct,c,d=ir,f=1){if(d!==ir&&d!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ty extends da{constructor(e,n=Di,i=Dr,r,s,a=Ct,o=Ct,l,c=ir){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ny extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oo extends cn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],f=[];let h=0,g=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function _(S,x,p,m,y,M,A,E,v,w,L){const R=M/v,k=A/w,V=M/2,I=A/2,q=E/2,X=v+1,Q=w+1;let H=0,O=0;const F=new N;for(let j=0;j<Q;j++){const re=j*k-I;for(let ce=0;ce<X;ce++){const Ge=ce*R-V;F[S]=Ge*m,F[x]=re*y,F[p]=q,c.push(F.x,F.y,F.z),F[S]=0,F[x]=0,F[p]=E>0?1:-1,d.push(F.x,F.y,F.z),f.push(ce/v),f.push(1-j/w),H+=1}}for(let j=0;j<w;j++)for(let re=0;re<v;re++){const ce=h+re+X*j,Ge=h+re+X*(j+1),Y=h+(re+1)+X*(j+1),ve=h+(re+1)+X*j;l.push(ce,Ge,ve),l.push(Ge,Y,ve),O+=6}o.addGroup(g,O,L),g+=O,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class or{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const d=i[r],h=i[r+1]-d,g=(a-d)/h;return(r+g)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Ee:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new N,r=[],s=[],a=[],o=new N,l=new Xe;for(let g=0;g<=e;g++){const _=g/e;r[g]=this.getTangentAt(_,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(r[g-1],r[g]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Fe(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(o,_))}a[g].crossVectors(r[g],s[g])}if(n===!0){let g=Math.acos(Fe(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],g*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class iy extends or{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Ee){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,g=c-this.aY;l=h*d-g*f+this.aX,c=h*f+g*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class BT extends iy{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function kp(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,f){let h=(a-s)/c-(o-s)/(c+d)+(o-a)/d,g=(o-a)/d-(l-a)/(d+f)+(l-o)/f;h*=d,g*=d,r(a,o,h,g)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const s0=new N,a0=new N,xd=new kp,yd=new kp,Sd=new kp;class mf extends or{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new N){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(a0.subVectors(r[0],r[1]).add(r[0]),c=a0);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(s0.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=s0),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),g),S=Math.pow(f.distanceToSquared(h),g),x=Math.pow(h.distanceToSquared(d),g);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),xd.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,_,S,x),yd.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,_,S,x),Sd.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,_,S,x)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),yd.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),Sd.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return i.set(xd.calc(l),yd.calc(l),Sd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function o0(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function zT(t,e){const n=1-t;return n*n*e}function HT(t,e){return 2*(1-t)*t*e}function GT(t,e){return t*t*e}function to(t,e,n,i){return zT(t,e)+HT(t,n)+GT(t,i)}function VT(t,e){const n=1-t;return n*n*n*e}function jT(t,e){const n=1-t;return 3*n*n*t*e}function WT(t,e){return 3*(1-t)*t*t*e}function XT(t,e){return t*t*t*e}function no(t,e,n,i,r){return VT(t,e)+jT(t,n)+WT(t,i)+XT(t,r)}class qT extends or{constructor(e=new Ee,n=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Ee){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(no(e,r.x,s.x,a.x,o.x),no(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $T extends or{constructor(e=new N,n=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new N){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(no(e,r.x,s.x,a.x,o.x),no(e,r.y,s.y,a.y,o.y),no(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class YT extends or{constructor(e=new Ee,n=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Ee){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Ee){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class KT extends or{constructor(e=new N,n=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new N){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new N){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ZT extends or{constructor(e=new Ee,n=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Ee){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(to(e,r.x,s.x,a.x),to(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Op extends or{constructor(e=new N,n=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new N){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(to(e,r.x,s.x,a.x),to(e,r.y,s.y,a.y),to(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class JT extends or{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Ee){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(o0(o,l.x,c.x,d.x,f.x),o0(o,l.y,c.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Ee().fromArray(r))}return this}}var QT=Object.freeze({__proto__:null,ArcCurve:BT,CatmullRomCurve3:mf,CubicBezierCurve:qT,CubicBezierCurve3:$T,EllipseCurve:iy,LineCurve:YT,LineCurve3:KT,QuadraticBezierCurve:ZT,QuadraticBezierCurve3:Op,SplineCurve:JT});class fu extends cn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,f=e/o,h=n/l,g=[],_=[],S=[],x=[];for(let p=0;p<d;p++){const m=p*h-a;for(let y=0;y<c;y++){const M=y*f-s;_.push(M,-m,0),S.push(0,0,1),x.push(y/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){const y=m+c*p,M=m+c*(p+1),A=m+1+c*(p+1),E=m+1+c*p;g.push(y,M,E),g.push(M,A,E)}this.setIndex(g),this.setAttribute("position",new Et(_,3)),this.setAttribute("normal",new Et(S,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xs extends cn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],f=new N,h=new N,g=[],_=[],S=[],x=[];for(let p=0;p<=i;p++){const m=[],y=p/i,M=a+y*o,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A);let v=0;p===0&&a===0?v=.5/n:p===i&&l===Math.PI&&(v=-.5/n);for(let w=0;w<=n;w++){const L=w/n,R=r+L*s;f.x=-E*Math.cos(R),f.y=A,f.z=E*Math.sin(R),_.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),x.push(L+v,1-y),m.push(c++)}d.push(m)}for(let p=0;p<i;p++)for(let m=0;m<n;m++){const y=d[p][m+1],M=d[p][m],A=d[p+1][m],E=d[p+1][m+1];(p!==0||a>0)&&g.push(y,M,E),(p!==i-1||l<Math.PI)&&g.push(M,A,E)}this.setIndex(g),this.setAttribute("position",new Et(_,3)),this.setAttribute("normal",new Et(S,3)),this.setAttribute("uv",new Et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fp extends cn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],d=[],f=[],h=new N,g=new N,_=new N;for(let S=0;S<=i;S++){const x=a+S/i*o;for(let p=0;p<=r;p++){const m=p/r*s;g.x=(e+n*Math.cos(x))*Math.cos(m),g.y=(e+n*Math.cos(x))*Math.sin(m),g.z=n*Math.sin(x),c.push(g.x,g.y,g.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),_.subVectors(g,h).normalize(),d.push(_.x,_.y,_.z),f.push(p/r),f.push(S/i)}}for(let S=1;S<=i;S++)for(let x=1;x<=r;x++){const p=(r+1)*S+x-1,m=(r+1)*(S-1)+x-1,y=(r+1)*(S-1)+x,M=(r+1)*S+x;l.push(p,m,M),l.push(m,y,M)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bp extends cn{constructor(e=new Op(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new Ee;let d=new N;const f=[],h=[],g=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(g,2));function S(){for(let y=0;y<n;y++)x(y);x(s===!1?n:0),m(),p()}function x(y){d=e.getPointAt(y/n,d);const M=a.normals[y],A=a.binormals[y];for(let E=0;E<=r;E++){const v=E/r*Math.PI*2,w=Math.sin(v),L=-Math.cos(v);l.x=L*M.x+w*A.x,l.y=L*M.y+w*A.y,l.z=L*M.z+w*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=n;y++)for(let M=1;M<=r;M++){const A=(r+1)*(y-1)+(M-1),E=(r+1)*y+(M-1),v=(r+1)*y+M,w=(r+1)*(y-1)+M;_.push(A,E,w),_.push(E,v,w)}}function m(){for(let y=0;y<=n;y++)for(let M=0;M<=r;M++)c.x=y/n,c.y=M/r,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bp(new QT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class eb extends cn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const n=[],i=new Set,r=new N,s=new N;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const f=l[c],h=f.start,g=f.count;for(let _=h,S=Math.min(o.count,h+g);_<S;_+=3)for(let x=0;x<3;x++){const p=o.getX(_+x),m=o.getX(_+(x+1)%3);r.fromBufferAttribute(a,p),s.fromBufferAttribute(a,m),l0(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const d=3*o+c,f=3*o+(c+1)%3;r.fromBufferAttribute(a,d),s.fromBufferAttribute(a,f),l0(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Et(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function l0(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)===!0||n.has(r)===!0?!1:(n.add(i),n.add(r),!0)}function ha(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(c0(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(c0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function hn(t){const e={};for(let n=0;n<t.length;n++){const i=ha(t[n]);for(const r in i)e[r]=i[r]}return e}function c0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function tb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ry(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const zp={clone:ha,merge:hn};var nb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ib=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ur extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nb,this.fragmentShader=ib,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=tb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new st().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rb extends Ur{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Md extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ff,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sb extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ab extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sy extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Ed=new Xe,u0=new N,d0=new N;class ob{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;u0.setFromMatrixPosition(e.matrixWorld),n.position.copy(u0),d0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(d0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ed,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Eo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Nl=new N,Pl=new Zn,Mi=new N;class ay extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Pl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Nl,Pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Pl,Mi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const fr=new N,h0=new Ee,f0=new Ee;class hi extends ay{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,n){return this.getViewBounds(e,h0,f0),n.subVectors(f0,h0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class oy extends ay{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class lb extends ob{constructor(){super(new oy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends sy{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new lb}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class cb extends sy{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class ub extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class gf extends RT{constructor(e,n,i=1){super(e,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const n=super.clone(e);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(e){const n=super.toJSON(e);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}}const As=-90,Cs=1;class Hp extends gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hi(As,Cs,e,n);r.layers=this.layers,this.add(r);const s=new hi(As,Cs,e,n);s.layers=this.layers,this.add(s);const a=new hi(As,Cs,e,n);a.layers=this.layers,this.add(a);const o=new hi(As,Cs,e,n);o.layers=this.layers,this.add(o);const l=new hi(As,Cs,e,n);l.layers=this.layers,this.add(l);const c=new hi(As,Cs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(f,h,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class db extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class hb{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function fb(){this._document.hidden===!1&&this.reset()}const m0=new Xe;class pb{constructor(e,n,i=0,r=1/0){this.ray=new ko(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Dp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):nt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return m0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(e,n=!0,i=[]){return vf(e,this,i,n),i.sort(g0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)vf(e[r],this,i,n);return i.sort(g0),i}}function g0(t,e){return t.distance-e.distance}function vf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)vf(s[a],e,n,!0)}}class v0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Fe(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const _0=new N,Ll=new N,Rs=new N,Ns=new N,wd=new N,mb=new N,gb=new N;class vb{constructor(e=new N,n=new N){this.start=e,this.end=n}set(e,n){return this.start.copy(e),this.end.copy(n),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,n){return this.delta(n).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,n){_0.subVectors(e,this.start),Ll.subVectors(this.end,this.start);const i=Ll.dot(Ll);if(i===0)return 0;let s=Ll.dot(_0)/i;return n&&(s=Fe(s,0,1)),s}closestPointToPoint(e,n,i){const r=this.closestPointToPointParameter(e,n);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,n=mb,i=gb){const r=10000000000000001e-32;let s,a;const o=this.start,l=e.start,c=this.end,d=e.end;Rs.subVectors(c,o),Ns.subVectors(d,l),wd.subVectors(o,l);const f=Rs.dot(Rs),h=Ns.dot(Ns),g=Ns.dot(wd);if(f<=r&&h<=r)return n.copy(o),i.copy(l),n.distanceToSquared(i);if(f<=r)s=0,a=g/h,a=Fe(a,0,1);else{const _=Rs.dot(wd);if(h<=r)a=0,s=Fe(-_/f,0,1);else{const S=Rs.dot(Ns),x=f*h-S*S;x!==0?s=Fe((S*g-_*h)/x,0,1):s=0,a=(S*s+g)/h,a<0?(a=0,s=Fe(-_/f,0,1)):a>1&&(a=1,s=Fe((S-_)/f,0,1))}}return n.copy(o).addScaledVector(Rs,s),i.copy(l).addScaledVector(Ns,a),n.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class _b extends zr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function x0(t,e,n,i){const r=xb(i);switch(n){case zx:return t*e;case Tp:return t*e/r.components*r.byteLength;case bp:return t*e/r.components*r.byteLength;case ds:return t*e*2/r.components*r.byteLength;case Ap:return t*e*2/r.components*r.byteLength;case Hx:return t*e*3/r.components*r.byteLength;case Ri:return t*e*4/r.components*r.byteLength;case Cp:return t*e*4/r.components*r.byteLength;case tc:case nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ic:case rc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:case Bh:return Math.max(t,16)*Math.max(e,8)/4;case kh:case Fh:return Math.max(t,8)*Math.max(e,8)/2;case zh:case Hh:case Vh:case jh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Gh:case Dc:case Wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ef:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case tf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case sf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case af:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case of:case lf:case cf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case uf:case df:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ic:case hf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function xb(t){switch(t){case In:case kx:return{byteLength:1,components:1};case Mo:case Ox:case Ii:return{byteLength:2,components:1};case Ep:case wp:return{byteLength:2,components:4};case Di:case Mp:case Yn:return{byteLength:4,components:1};case Fx:case Bx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yp}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ly(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function yb(t){const e=new WeakMap;function n(l,c){const d=l.array,f=l.usage,h=d.byteLength,g=t.createBuffer();t.bindBuffer(c,g),t.bufferData(c,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=t.HALF_FLOAT;else if(d instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const f=c.array,h=c.updateRanges;if(t.bindBuffer(d,l),h.length===0)t.bufferSubData(d,0,f);else{h.sort(r);let g=0;for(let _=1;_<h.length;_++){const S=h[g],x=h[_];x.start<=S.start+S.count+1?S.count=Math.max(S.count,x.start+x.count-S.start):(++g,h[g]=x)}h.length=g+1;for(let _=0,S=h.length;_<S;_++){const x=h[_];t.bufferSubData(d,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:s,remove:a,update:o}}var Sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mb=`#ifdef USE_ALPHAHASH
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
#endif`,Eb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ab=`#ifdef USE_AOMAP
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
#endif`,Cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rb=`#ifdef USE_BATCHING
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
#endif`,Nb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Ub=`#ifdef USE_BUMPMAP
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
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jb=`#define PI 3.141592653589793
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
} // validated`,Wb=`vec3 transformedNormal = objectNormal;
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
#endif`,Xb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,x1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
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
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sA=`float getShadowMask() {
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
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,uA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pA=`#ifdef USE_TRANSMISSION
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
#endif`,mA=`#ifdef USE_TRANSMISSION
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SA=`uniform sampler2D t2D;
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform float backgroundBlurriness;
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`#include <common>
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
}`,AA=`#if DEPTH_PACKING == 3200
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
}`,CA=`#define DISTANCE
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
}`,RA=`#define DISTANCE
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
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`uniform float scale;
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
}`,DA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,UA=`uniform vec3 diffuse;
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
}`,kA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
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
}`,FA=`#define MATCAP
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
}`,BA=`#define MATCAP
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
}`,zA=`#define NORMAL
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
}`,HA=`#define NORMAL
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
}`,GA=`#define PHONG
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
}`,VA=`#define PHONG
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
}`,jA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,XA=`#define TOON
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
}`,qA=`#define TOON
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
}`,$A=`uniform float size;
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
}`,YA=`uniform vec3 diffuse;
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
}`,KA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,JA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Sb,alphahash_pars_fragment:Mb,alphamap_fragment:Eb,alphamap_pars_fragment:wb,alphatest_fragment:Tb,alphatest_pars_fragment:bb,aomap_fragment:Ab,aomap_pars_fragment:Cb,batching_pars_vertex:Rb,batching_vertex:Nb,begin_vertex:Pb,beginnormal_vertex:Lb,bsdfs:Db,iridescence_fragment:Ib,bumpmap_pars_fragment:Ub,clipping_planes_fragment:kb,clipping_planes_pars_fragment:Ob,clipping_planes_pars_vertex:Fb,clipping_planes_vertex:Bb,color_fragment:zb,color_pars_fragment:Hb,color_pars_vertex:Gb,color_vertex:Vb,common:jb,defaultnormal_vertex:Wb,displacementmap_pars_vertex:Xb,displacementmap_vertex:qb,emissivemap_fragment:$b,emissivemap_pars_fragment:Yb,colorspace_fragment:Kb,colorspace_pars_fragment:Zb,envmap_fragment:Jb,envmap_common_pars_fragment:Qb,envmap_pars_fragment:e1,envmap_pars_vertex:t1,envmap_physical_pars_fragment:h1,envmap_vertex:n1,fog_vertex:i1,fog_pars_vertex:r1,fog_fragment:s1,fog_pars_fragment:a1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:l1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:u1,lights_pars_begin:d1,lights_toon_fragment:f1,lights_toon_pars_fragment:p1,lights_phong_fragment:m1,lights_phong_pars_fragment:g1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:x1,lights_fragment_maps:y1,lights_fragment_end:S1,lightprobes_pars_fragment:M1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:b1,map_fragment:A1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:N1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:I1,morphnormal_vertex:U1,morphtarget_pars_vertex:k1,morphtarget_vertex:O1,normal_fragment_begin:F1,normal_fragment_maps:B1,normal_pars_fragment:z1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:$1,packing:Y1,premultiplied_alpha_fragment:K1,project_vertex:Z1,dithering_fragment:J1,dithering_pars_fragment:Q1,roughnessmap_fragment:eA,roughnessmap_pars_fragment:tA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:rA,shadowmask_pars_fragment:sA,skinbase_vertex:aA,skinning_pars_vertex:oA,skinning_vertex:lA,skinnormal_vertex:cA,specularmap_fragment:uA,specularmap_pars_fragment:dA,tonemapping_fragment:hA,tonemapping_pars_fragment:fA,transmission_fragment:pA,transmission_pars_fragment:mA,uv_pars_fragment:gA,uv_pars_vertex:vA,uv_vertex:_A,worldpos_vertex:xA,background_vert:yA,background_frag:SA,backgroundCube_vert:MA,backgroundCube_frag:EA,cube_vert:wA,cube_frag:TA,depth_vert:bA,depth_frag:AA,distance_vert:CA,distance_frag:RA,equirect_vert:NA,equirect_frag:PA,linedashed_vert:LA,linedashed_frag:DA,meshbasic_vert:IA,meshbasic_frag:UA,meshlambert_vert:kA,meshlambert_frag:OA,meshmatcap_vert:FA,meshmatcap_frag:BA,meshnormal_vert:zA,meshnormal_frag:HA,meshphong_vert:GA,meshphong_frag:VA,meshphysical_vert:jA,meshphysical_frag:WA,meshtoon_vert:XA,meshtoon_frag:qA,points_vert:$A,points_frag:YA,shadow_vert:KA,shadow_frag:ZA,sprite_vert:JA,sprite_frag:QA};class Gp extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ey(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oo(5,5,5),s=new Ur({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ea});s.uniforms.tEquirect.value=n;const a=new Fn(r,s),o=n.minFilter;return n.minFilter===ca&&(n.minFilter=wn),new Hp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class cy{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Hp(1,10,null),this._boxMesh=new Fn(new Oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Dr||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vc(t,e,n){return new Gp(t,{minFilter:ca,generateMipmaps:e,type:Ii,colorSpace:Uc,depthBuffer:n})}function ga(t,e,n){return new Ur({name:t,uniforms:e,vertexShader:We.cube_vert,fragmentShader:n,side:Cn,blending:ea,depthTest:!1,depthWrite:!1})}function y0(t){return ga(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(t){return ga(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const eC=256,M0=256,tC=512;class nC{constructor(e){this._cubeMapGenerator=new cy(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Bc(6/s),16),eC),o=Math.min(2*a,M0),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vc(a,!1,!1),i.texture.minFilter=wn);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iC());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Dr||e.mapping===us?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Bc(r),M0),tC);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function iC(){return ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ge={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Mn={basic:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:hn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:hn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:hn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:hn([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:hn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:hn([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:hn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:hn([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:hn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:hn([ge.lights,ge.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Mn.physical={uniforms:hn([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Dl={r:0,b:0,g:0},rC=new Xe,uy=new ze;uy.set(-1,0,0,0,1,0,0,0,1);function sC(t,e,n,i,r,s){const a=new Le(0);let o=r===!0?0:1,l,c,d=null,f=0,h=null,g=new WeakMap,_=null;function S(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){const v=E.mapping;(v===Dr||v===us||v===Ql||v===ec)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(A):E=e.get(E)}return E}function x(A){const E=A.background;let v=g.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(A,v));const w=A.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==w){const L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new nC(t)),v.renderTarget=_.fromTexture(E,w,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(A){let E=!1;const v=S(A);v===null?y(a,o):v&&v.isColor&&(y(v,1),E=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(A,E){const v=S(E);v&&v.isCubeTexture?(c===void 0&&(c=new Fn(new Oo(1,1,1),new Ur({name:"BackgroundCubeMaterial",uniforms:ha(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rC.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uy),c.material.toneMapped=Ze.getTransfer(v.colorSpace)!==ot,(d!==v||f!==v.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,h=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fn(new fu(2,2),new Ur({name:"BackgroundMaterial",uniforms:ha(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,h=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,E){A.getRGB(Dl,ry(t)),n.buffers.color.setClear(Dl.r,Dl.g,Dl.b,E,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:p,addToRenderList:m,dispose:M}}function aC(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(k,V,I,q,X){let Q=!1;const H=f(k,q,I,V);s!==H&&(s=H,c(s.object)),Q=g(k,q,I,X),Q&&_(k,q,I,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(k,V,I,q),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function c(k){return t.bindVertexArray(k)}function d(k){return t.deleteVertexArray(k)}function f(k,V,I,q){const X=q.wireframe===!0;let Q=i[V.id];Q===void 0&&(Q={},i[V.id]=Q);const H=k.isInstancedMesh===!0?k.id:0;let O=Q[H];O===void 0&&(O={},Q[H]=O);let F=O[I.id];F===void 0&&(F={},O[I.id]=F);let j=F[X];return j===void 0&&(j=h(l()),F[X]=j),j}function h(k){const V=[],I=[],q=[];for(let X=0;X<n;X++)V[X]=0,I[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:I,attributeDivisors:q,object:k,attributes:{},index:null}}function g(k,V,I,q){const X=s.attributes,Q=V.attributes;let H=0;const O=I.getAttributes();for(const F in O)if(O[F].location>=0){const re=X[F];let ce=Q[F];if(ce===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;H++}return s.attributesNum!==H||s.index!==q}function _(k,V,I,q){const X={},Q=V.attributes;let H=0;const O=I.getAttributes();for(const F in O)if(O[F].location>=0){let re=Q[F];re===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(re=k.instanceColor));const ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),X[F]=ce,H++}s.attributes=X,s.attributesNum=H,s.index=q}function S(){const k=s.newAttributes;for(let V=0,I=k.length;V<I;V++)k[V]=0}function x(k){p(k,0)}function p(k,V){const I=s.newAttributes,q=s.enabledAttributes,X=s.attributeDivisors;I[k]=1,q[k]===0&&(t.enableVertexAttribArray(k),q[k]=1),X[k]!==V&&(t.vertexAttribDivisor(k,V),X[k]=V)}function m(){const k=s.newAttributes,V=s.enabledAttributes;for(let I=0,q=V.length;I<q;I++)V[I]!==k[I]&&(t.disableVertexAttribArray(I),V[I]=0)}function y(k,V,I,q,X,Q,H){H===!0?t.vertexAttribIPointer(k,V,I,X,Q):t.vertexAttribPointer(k,V,I,q,X,Q)}function M(k,V,I,q){S();const X=q.attributes,Q=I.getAttributes(),H=V.defaultAttributeValues;for(const O in Q){const F=Q[O];if(F.location>=0){let j=X[O];if(j===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){const re=j.normalized,ce=j.itemSize,Ge=e.get(j);if(Ge===void 0)continue;const Y=Ge.buffer,ve=Ge.type,Me=Ge.bytesPerElement,Ne=ve===t.INT||ve===t.UNSIGNED_INT||j.gpuType===Mp;if(j.isInterleavedBufferAttribute){const ye=j.data,He=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Pt=j.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let De=0;De<F.locationSize;De++)p(F.location+De,ye.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let De=0;De<F.locationSize;De++)x(F.location+De);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let De=0;De<F.locationSize;De++)y(F.location+De,ce/F.locationSize,ve,re,He*Me,(Pt+ce/F.locationSize*De)*Me,Ne)}else{if(j.isInstancedBufferAttribute){for(let ye=0;ye<F.locationSize;ye++)p(F.location+ye,j.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<F.locationSize;ye++)x(F.location+ye);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let ye=0;ye<F.locationSize;ye++)y(F.location+ye,ce/F.locationSize,ve,re,ce*Me,ce/F.locationSize*ye*Me,Ne)}}else if(H!==void 0){const re=H[O];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(F.location,re);break;case 3:t.vertexAttrib3fv(F.location,re);break;case 4:t.vertexAttrib4fv(F.location,re);break;default:t.vertexAttrib1fv(F.location,re)}}}}m()}function A(){L();for(const k in i){const V=i[k];for(const I in V){const q=V[I];for(const X in q){const Q=q[X];for(const H in Q)d(Q[H].object),delete Q[H];delete q[X]}}delete i[k]}}function E(k){if(i[k.id]===void 0)return;const V=i[k.id];for(const I in V){const q=V[I];for(const X in q){const Q=q[X];for(const H in Q)d(Q[H].object),delete Q[H];delete q[X]}}delete i[k.id]}function v(k){for(const V in i){const I=i[V];for(const q in I){const X=I[q];if(X[k.id]===void 0)continue;const Q=X[k.id];for(const H in Q)d(Q[H].object),delete Q[H];delete X[k.id]}}}function w(k){for(const V in i){const I=i[V],q=k.isInstancedMesh===!0?k.id:0,X=I[q];if(X!==void 0){for(const Q in X){const H=X[Q];for(const O in H)d(H[O].object),delete H[O];delete X[Q]}delete I[q],Object.keys(I).length===0&&delete i[V]}}}function L(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:x,disableUnusedAttributes:m}}function oC(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let g=0;g<d;g++)h+=c[g];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function lC(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ri&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==In&&v!==Yn&&!w&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:E}}function cC(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Vi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const g=f.length!==0||h||i!==0||r;return r=h,i=f.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,g){const _=f.clippingPlanes,S=f.clipIntersection,x=f.clipShadows,p=t.get(f);if(!r||_===null||_.length===0||s&&!x)s?d(null):c();else{const m=s?0:i,y=m*4;let M=p.clippingState||null;l.value=M,M=d(_,h,y,g);for(let A=0;A!==y;++A)M[A]=n[A];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,g,_){const S=f!==null?f.length:0;let x=null;if(S!==0){if(x=l.value,_!==!0||x===null){const p=g+S*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=g;y!==S;++y,M+=4)a.copy(f[y]).applyMatrix4(m,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,x}}const E0=256,uC=3,dC=20,dy=256,hy=16,hC=3,fC=new N,pC=new Le;class jc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cy(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=fC}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(pC));const x=new Hp(i,r,d);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(E0,Bc(e))}_fromTexture(e,n){e.mapping===Dr||e.mapping===us?this._setSize(e.image.length===0?E0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Vc(e,!1,!1),i=Math.log2(e)-uC;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mC(),this._integrationMaterial=gC());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/hy);for(let a=0;a<=i;a++){const o=jc.lodToRoughness(a,i);if(a>i-hC)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(dy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=vC());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function mC(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dy}u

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
	`)}function gC(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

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
	`)}function vC(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dC}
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
	`)}function _C(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,g=!1){return h==null?null:g?a(h):s(h)}function s(h){if(h&&h.isTexture){const g=h.mapping;if(g===Ql||g===ec)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const S=new Gp(_.height);return S.fromEquirectangularTexture(t,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,_=g===Ql||g===ec,S=g===Dr||g===us;if(_||S){let x=n.get(h);const p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new jc(t)),x=_?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,n.set(h,x),x.texture;if(x!==void 0)return x.texture;{const m=h.image;return _&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new jc(t)),x=_?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,n.set(h,x),h.addEventListener("dispose",d),x.texture):null}}}return h}function o(h,g){return g===Ql?h.mapping=Dr:g===ec&&(h.mapping=us),h}function l(h){let g=0;const _=6;for(let S=0;S<_;S++)h[S]!==void 0&&g++;return g===_}function c(h){const g=h.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(h){const g=h.target;g.removeEventListener("dispose",d);const _=n.get(g);_!==void 0&&(n.delete(g),_.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function xC(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Yi("WebGLRenderer: "+i+" extension not supported."),r}}}function yC(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const S=s.get(_);S&&(e.remove(S),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++),S}function d(_){const S=_.attributes;for(const x in S)e.update(S[x],t.ARRAY_BUFFER)}function f(_){const S=_.index,x=_.attributes.position;let p=0;if(x===void 0)return;const m=S!==null?S.count:x.count-1,y=x.count>=65535?Kx:Yx,M=new y(Math.ceil(m/3)*6,1),A=M.array;if(S!==null){const v=S.array;p=S.version;for(let w=0,L=0;w<m;w+=3){const R=v[w+0],k=v[w+1],V=v[w+2];A[L++]=R,A[L++]=k,A[L++]=k,A[L++]=V,A[L++]=V,A[L++]=R}}else{p=x.version;for(let v=0,w=0;v<m;v+=3){const L=v+0,R=v+1,k=v+2;A[w++]=L,A[w++]=R,A[w++]=R,A[w++]=k,A[w++]=k,A[w++]=L}}M.version=p;const E=s.get(_);E&&e.remove(E),s.set(_,M)}function h(_){const S=s.get(_);if(S){const x=_.index;x!==null&&S.version<x.version&&f(_)}else f(_);return s.get(_)}function g(){for(const _ in r){const S=r[_].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:h,dispose:g}}function SC(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*a),n.update(h,i,1)}function c(f,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,f*a,g),n.update(h,i,g))}function d(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,g);let S=0;for(let x=0;x<g;x++)S+=h[x];n.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function MC(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function EC(t,e,n){const i=new WeakMap,r=new st;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let R=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var g=R;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),S===!0&&(M=2),x===!0&&(M=3);let A=o.attributes.position.count*M,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const v=new Float32Array(A*E*4*f),w=new qx(v,A,E,f);w.type=Yn,w.needsUpdate=!0;const L=M*4;for(let k=0;k<f;k++){const V=p[k],I=m[k],q=y[k],X=A*E*4*k;for(let Q=0;Q<V.count;Q++){const H=Q*L;_===!0&&(r.fromBufferAttribute(V,Q),v[X+H+0]=r.x,v[X+H+1]=r.y,v[X+H+2]=r.z,v[X+H+3]=0),S===!0&&(r.fromBufferAttribute(I,Q),v[X+H+4]=r.x,v[X+H+5]=r.y,v[X+H+6]=r.z,v[X+H+7]=0),x===!0&&(r.fromBufferAttribute(q,Q),v[X+H+8]=r.x,v[X+H+9]=r.y,v[X+H+10]=r.z,v[X+H+11]=q.itemSize===4?r.w:1)}}h={count:f,texture:w,size:new Ee(A,E)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];const S=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function wC(t,e,n,i,r){let s=new WeakMap;function a(c){const d=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==d&&(e.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==d&&(g.update(),s.set(g,d))}return h}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const TC={[Rx]:"LINEAR_TONE_MAPPING",[Nx]:"REINHARD_TONE_MAPPING",[Px]:"CINEON_TONE_MAPPING",[Sp]:"ACES_FILMIC_TONE_MAPPING",[Dx]:"AGX_TONE_MAPPING",[Ix]:"NEUTRAL_TONE_MAPPING",[Lx]:"CUSTOM_TONE_MAPPING"};function bC(t,e,n,i,r,s){const a=new Li(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new cn;d.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Et([0,2,0,0,2,0],2));const f=new rb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fn(d,f),g=new oy(-1,1,1,-1,0,1);let _=null,S=null,x=!1,p,m=null,y=[],M=!1,A=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let w=0;w<y.length;w++){const L=y[w];L.setSize&&L.setSize(E,v)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const v=a.width,w=a.height;y.length>0&&o===null&&(o=new Li(v,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Li(v,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const L=r===!0&&y.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new da(v,w),s===!0&&(c.format=Wi,c.type=ua)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<y.length;R++){const k=y[R];k.setSize&&k.setSize(v,w),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,v){if(x||E.toneMapping===Zi&&y.length===0)return!1;if(m=v,v!==null){const w=v.width,L=v.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return M===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=p,x=!0;const v=performance.now(),w=(v-A)/1e3;A=v;let L=a,R=o;for(let k=0;k<y.length;k++){const V=y[k];V.enabled!==!1&&(V.render(E,R,L,w),V.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(_!==E.outputColorSpace||S!==E.toneMapping){_=E.outputColorSpace,S=E.toneMapping,f.defines={},Ze.getTransfer(_)===ot&&(f.defines.SRGB_TRANSFER="");const k=TC[S];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(m),E.render(h,g),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}const fy=new mn,py=new da(1,1),my=new ty(1),gy=new qx,vy=new gT,_y=new ey,w0=[],T0=[],b0=new Float32Array(16),A0=new Float32Array(9),C0=new Float32Array(4);function va(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=w0[r];if(s===void 0&&(s=new Float32Array(r),w0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pu(t,e){let n=T0[e];n===void 0&&(n=new Int32Array(e),T0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function AC(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function CC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function RC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function NC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function PC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;C0.set(i),t.uniformMatrix2fv(this.addr,!1,C0),Ht(n,i)}}function LC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;A0.set(i),t.uniformMatrix3fv(this.addr,!1,A0),Ht(n,i)}}function DC(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;b0.set(i),t.uniformMatrix4fv(this.addr,!1,b0),Ht(n,i)}}function IC(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function UC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function kC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function OC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function FC(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function BC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function zC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function HC(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function mu(t){return t.version===0&&(t.compareFunction=jx,t.needsUpdate=!0),t}function GC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=mu(py):s=fy,n.setTexture2D(e||s,r)}function VC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||vy,r)}function jC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=mu(my):s=_y,n.setTextureCube(e||s,r)}function WC(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||gy,r)}function XC(t){switch(t){case 5126:return AC;case 35664:return CC;case 35665:return RC;case 35666:return NC;case 35674:return PC;case 35675:return LC;case 35676:return DC;case 5124:case 35670:return IC;case 35667:case 35671:return UC;case 35668:case 35672:return kC;case 35669:case 35673:return OC;case 5125:return FC;case 36294:return BC;case 36295:return zC;case 36296:return HC;case 35678:case 36198:case 36298:case 36306:case 35682:return GC;case 35679:case 36299:case 36307:return VC;case 35680:case 36300:case 36308:case 36293:return jC;case 36289:case 36303:case 36311:case 36292:return WC}}function qC(t,e){t.uniform1fv(this.addr,e)}function $C(t,e){const n=va(e,this.size,2);t.uniform2fv(this.addr,n)}function YC(t,e){const n=va(e,this.size,3);t.uniform3fv(this.addr,n)}function KC(t,e){const n=va(e,this.size,4);t.uniform4fv(this.addr,n)}function ZC(t,e){const n=va(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function JC(t,e){const n=va(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function QC(t,e){const n=va(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function eR(t,e){t.uniform1iv(this.addr,e)}function tR(t,e){t.uniform2iv(this.addr,e)}function nR(t,e){t.uniform3iv(this.addr,e)}function iR(t,e){t.uniform4iv(this.addr,e)}function rR(t,e){t.uniform1uiv(this.addr,e)}function sR(t,e){t.uniform2uiv(this.addr,e)}function aR(t,e){t.uniform3uiv(this.addr,e)}function oR(t,e){t.uniform4uiv(this.addr,e)}function lR(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=mu(py):a=fy;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function cR(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||vy,s[a])}function uR(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=mu(my):a=_y;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function dR(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||gy,s[a])}function hR(t){switch(t){case 5126:return qC;case 35664:return $C;case 35665:return YC;case 35666:return KC;case 35674:return ZC;case 35675:return JC;case 35676:return QC;case 5124:case 35670:return eR;case 35667:case 35671:return tR;case 35668:case 35672:return nR;case 35669:case 35673:return iR;case 5125:return rR;case 36294:return sR;case 36295:return aR;case 36296:return oR;case 35678:case 36198:case 36298:case 36306:case 35682:return lR;case 35679:case 36299:case 36307:return cR;case 35680:case 36300:case 36308:case 36293:return uR;case 36289:case 36303:case 36311:case 36292:return dR}}class fR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=XC(n.type)}}class pR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=hR(n.type)}}class mR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function R0(t,e){t.seq.push(e),t.map[e.id]=e}function gR(t,e,n){const i=t.name,r=i.length;for(Td.lastIndex=0;;){const s=Td.exec(i),a=Td.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){R0(n,c===void 0?new fR(o,t,e):new pR(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new mR(o),R0(n,f)),n=f}}}class ac{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);gR(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function N0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const vR=37297;let _R=0;function xR(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const P0=new ze;function yR(t){Ze._getMatrix(P0,Ze.workingColorSpace,t);const e=`mat3( ${P0.elements.map(n=>n.toFixed(4))} )`;switch(Ze.getTransfer(t)){case kc:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function L0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+xR(t.getShaderSource(e),o)}else return s}function SR(t,e){const n=yR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const MR={[Rx]:"Linear",[Nx]:"Reinhard",[Px]:"Cineon",[Sp]:"ACESFilmic",[Dx]:"AgX",[Ix]:"Neutral",[Lx]:"Custom"};function ER(t,e){const n=MR[e];return n===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Il=new N;function wR(){Ze.getLuminanceCoefficients(Il);const t=Il.x.toFixed(4),e=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function bR(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function AR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ga(t){return t!==""}function D0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function I0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CR=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(t){return t.replace(CR,RR)}function RR(t,e){const n=We[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _f(n)}const NR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(t){return t.replace(NR,PR)}function PR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function k0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const LR={[Jl]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function DR(t){return LR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const IR={[us]:"ENVMAP_MODE_REFRACTION"};function UR(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":IR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kR={[Cx]:"ENVMAP_BLENDING_MULTIPLY",[Uw]:"ENVMAP_BLENDING_MIX",[kw]:"ENVMAP_BLENDING_ADD"};function OR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":kR[t.combine]||"ENVMAP_BLENDING_NONE"}function FR(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=DR(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=UR(n),f=OR(n),h=TR(n),g=bR(s),_=r.createProgram();let S,x,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ga).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ga).join(`
`),x.length>0&&(x+=`
`)):(S=[k0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),x=[k0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zi?"#define TONE_MAPPING":"",n.toneMapping!==Zi?We.tonemapping_pars_fragment:"",n.toneMapping!==Zi?ER("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,SR("linearToOutputTexel",n.outputColorSpace),wR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`)),a=_f(a),a=D0(a,n),a=I0(a,n),o=_f(o),o=D0(o,n),o=I0(o,n),a=U0(a),o=U0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",n.glslVersion===Cg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Cg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const m=p+S+a,y=p+x+o,M=N0(r,r.VERTEX_SHADER,m),A=N0(r,r.FRAGMENT_SHADER,y);r.attachShader(_,M),r.attachShader(_,A),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(R){if(t.debug.checkShaderErrors){const k=r.getProgramInfoLog(_)||"",V=r.getShaderInfoLog(M)||"",I=r.getShaderInfoLog(A)||"",q=k.trim(),X=V.trim(),Q=I.trim();let H=!0,O=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,A);else{const F=L0(r,M,"vertex"),j=L0(r,A,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+F+`
`+j)}else q!==""?ke("WebGLProgram: Program Info Log:",q):(X===""||Q==="")&&(O=!1);O&&(R.diagnostics={runnable:H,programLog:q,vertexShader:{log:X,prefix:S},fragmentShader:{log:Q,prefix:x}})}r.deleteShader(M),r.deleteShader(A),v=new ac(r,_),w=AR(r,_)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(_,vR)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_R++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}let BR=0;class zR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new HR(e),n.set(e,i)),i}}class HR{constructor(e){this.id=BR++,this.code=e,this.usedTimes=0}}function GR(t){return t===ds||t===Dc||t===Ic}function VR(t,e,n,i,r,s){const a=new Dp,o=new zR,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,w,L,R,k,V){const I=R.fog,q=k.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||X,Q),O=h[v.type];let F=i.precision;v.precision!==null&&(F=i.getMaxPrecision(v.precision),F!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));const j=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,re=j!==void 0?j.length:0;let ce=0;q.morphAttributes.position!==void 0&&(ce=1),q.morphAttributes.normal!==void 0&&(ce=2),q.morphAttributes.color!==void 0&&(ce=3);let Ge,Y,ve,Me;if(O){const xe=Mn[O];Ge=xe.vertexShader,Y=xe.fragmentShader}else{Ge=v.vertexShader,Y=v.fragmentShader;const xe=o.getVertexShaderStage(v),je=o.getFragmentShaderStage(v);o.update(v,xe,je),ve=xe.id,Me=je.id}const Ne=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,Pt=k.isBatchedMesh===!0,De=!!v.map,at=!!v.matcap,gt=!!H,Ye=gt&&H.isPMREMTexture===!0,Wt=!!v.aoMap,Tt=!!v.lightMap,Gn=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,ti=!!v.displacementMap,Xt=!!v.emissiveMap,Rn=!!v.metalnessMap,Vn=!!v.roughnessMap,jn=v.anisotropy>0,U=v.clearcoat>0,Wn=v.diffuseRoughness>0,_t=v.dispersion>0,xt=v.retroreflectivity>0,de=v.iridescence>0,Ut=v.sheen>0,Ie=v.transmission>0,Be=jn&&!!v.anisotropyMap,C=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,B=U&&!!v.clearcoatRoughnessMap,ee=Wn&&!!v.diffuseRoughnessMap,J=de&&!!v.iridescenceMap,le=de&&!!v.iridescenceThicknessMap,he=Ut&&!!v.sheenColorMap,K=Ut&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ue=!!v.specularColorMap,Te=!!v.specularIntensityMap,P=Ie&&!!v.transmissionMap,$=Ie&&!!v.thicknessMap,te=!!v.gradientMap,oe=!!v.alphaMap,me=v.alphaTest>0,_e=!!v.alphaHash,Ue=!!v.extensions;let ne=Zi;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ne=t.toneMapping);const Ve=Ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:Y,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:Pt,batchingColor:Pt&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,outputColorSpace:Ne===null?t.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:De,matcap:at,envMap:gt,envMapMode:gt&&H.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ve.length-1:null,envMapSize:Ye?Ve[0].width:null,aoMap:Wt,lightMap:Tt,bumpMap:Gn,normalMap:vt,displacementMap:ti,emissiveMap:Xt,normalMapObjectSpace:vt&&v.normalMapType===Bw,normalMapTangentSpace:vt&&v.normalMapType===ff,packedNormalMap:vt&&v.normalMapType===ff&&GR(v.normalMap.format),metalnessMap:Rn,roughnessMap:Vn,anisotropy:jn,anisotropyMap:Be,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Wn,diffuseRoughnessMap:ee,dispersion:_t,retroreflection:xt,iridescence:de,iridescenceMap:J,iridescenceThicknessMap:le,sheen:Ut,sheenColorMap:he,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ue,specularIntensityMap:Te,transmission:Ie,transmissionMap:P,thicknessMap:$,gradientMap:te,opaque:v.transparent===!1&&v.blending===Ja&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:_e,combine:v.combine,mapUv:De&&g(v.map.channel),aoMapUv:Wt&&g(v.aoMap.channel),lightMapUv:Tt&&g(v.lightMap.channel),bumpMapUv:Gn&&g(v.bumpMap.channel),normalMapUv:vt&&g(v.normalMap.channel),displacementMapUv:ti&&g(v.displacementMap.channel),emissiveMapUv:Xt&&g(v.emissiveMap.channel),metalnessMapUv:Rn&&g(v.metalnessMap.channel),roughnessMapUv:Vn&&g(v.roughnessMap.channel),anisotropyMapUv:Be&&g(v.anisotropyMap.channel),clearcoatMapUv:C&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(v.sheenRoughnessMap.channel),specularMapUv:Z&&g(v.specularMap.channel),specularColorMapUv:ue&&g(v.specularColorMap.channel),specularIntensityMapUv:Te&&g(v.specularIntensityMap.channel),transmissionMapUv:P&&g(v.transmissionMap.channel),thicknessMapUv:$&&g(v.thicknessMap.channel),alphaMapUv:oe&&g(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(vt||jn),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(De||oe),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:De&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ji,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ue&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&v.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function S(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)w.push(L),w.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(x(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function m(v){const w=h[v.type];let L;if(w){const R=Mn[w];L=zp.clone(R.uniforms)}else L=v.uniforms;return L}function y(v,w){let L=d.get(w);return L!==void 0?++L.usedTimes:(L=new FR(t,w,v,r),c.push(L),d.set(w,L)),L}function M(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function jR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function WR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function O0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function F0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,_,S,x,p){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:x,group:p},t[e]=m):(m.id=h.id,m.object=h,m.geometry=g,m.material=_,m.materialVariant=a(h),m.groupOrder=S,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function l(h,g,_,S,x,p,m){m.reversedDepth===!0&&(x=-x);const y=o(h,g,_,S,x,p);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):n.push(y)}function c(h,g,_,S,x,p){const m=o(h,g,_,S,x,p);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function d(h,g){n.length>1&&n.sort(h||WR),i.length>1&&i.sort(g||O0),r.length>1&&r.sort(g||O0)}function f(){for(let h=e,g=t.length;h<g;h++){const _=t[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:d}}function XR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new F0,t.set(i,[a])):r>=s.length?(a=new F0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function qR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new Le};break;case"SpotLight":n={position:new N,direction:new N,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function $R(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let YR=0;function KR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ZR(t){const e=new qR,n=$R(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new N,s=new Xe,a=new Xe;function o(c){let d=0,f=0,h=0,g=0,_=0,S=0,x=0,p=0,m=0,y=0,M=0,A=0,E=0,v=0,w=0,L=0;c.sort(KR);for(let k=0,V=c.length;k<V;k++){const I=c[k],q=I.color,X=I.intensity,Q=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=q.r*X,f+=q.g*X,h+=q.b*X;else if(I.isSunLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const F=I.shadow,j=n.get(I);j.shadowIntensity=F.intensity,j.shadowBias=F.bias,j.shadowNormalBias=F.normalBias,j.shadowRadius=F.radius,j.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=H;const re=F.getViewportCount();for(let ce=0;ce<re;ce++)i.sunShadowMatrix[S+ce]=F.getMatrix(ce),i.sunShadowCascade[S+ce]=F._cascadeData[ce];S+=re,_++}i.sun[g]=O,g++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const F=I.shadow,j=n.get(I);j.shadowIntensity=F.intensity,j.shadowBias=F.bias,j.shadowNormalBias=F.normalBias,j.shadowRadius=F.radius,j.shadowMapSize=F.mapSize,i.directionalShadow[x]=j,i.directionalShadowMap[x]=H,i.directionalShadowMatrix[x]=I.shadow.matrix,A++}i.directional[x]=O,x++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(q).multiplyScalar(X),O.distance=Q,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[m]=O;const F=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,F.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[m]=F.matrix,I.castShadow){const j=n.get(I);j.shadowIntensity=F.intensity,j.shadowBias=F.bias,j.shadowNormalBias=F.normalBias,j.shadowRadius=F.radius,j.shadowMapSize=F.mapSize,i.spotShadow[m]=j,i.spotShadowMap[m]=H,v++}m++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(q).multiplyScalar(X),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=O,y++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const F=I.shadow,j=n.get(I);j.shadowIntensity=F.intensity,j.shadowBias=F.bias,j.shadowNormalBias=F.normalBias,j.shadowRadius=F.radius,j.shadowMapSize=F.mapSize,j.shadowCameraNear=F.camera.near,j.shadowCameraFar=F.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=I.shadow.matrix,E++}i.point[p]=O,p++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(X),O.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[M]=O,M++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const R=i.hash;(R.sunLength!==g||R.directionalLength!==x||R.pointLength!==p||R.spotLength!==m||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=x,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,R.sunLength=g,R.directionalLength=x,R.pointLength=p,R.spotLength=m,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=w,i.version=YR++)}function l(c,d){let f=0,h=0,g=0,_=0,S=0,x=0;const p=d.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const M=c[m];if(M.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),f++}else if(M.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),h++}else if(M.isSpotLight){const A=i.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),_++}else if(M.isRectAreaLight){const A=i.rectArea[S];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){const A=i.point[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){const A=i.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function B0(t){const e=new ZR(t),n=[],i=[],r=[];function s(f){d.camera=f,n.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(n,f)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function JR(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new B0(t),e.set(r,[o])):s>=a.length?(o=new B0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const QR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eN=`uniform sampler2D shadow_pass;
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
}`,tN=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],nN=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],z0=new Xe,Ua=new N,bd=new N;function iN(t,e,n){let i=new To;const r=new Ee,s=new Ee,a=new st,o=new sb,l=new ab,c={},d=n.maxTextureSize,f={[cs]:Cn,[Cn]:cs,[ji]:ji},h=new Ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:QR,fragmentShader:eN}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const _=new cn;_.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Fn(_,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(E,v,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===gw&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jl);const L=t.getRenderTarget(),R=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),V=t.state;V.setBlending(ea),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const I=p!==this.type;I&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(X=>X.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,X=E.length;q<X;q++){const Q=E[q],H=Q.shadow;if(H===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const O=H.getFrameExtents();r.multiply(O),s.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/O.x),r.x=s.x*O.x,H.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/O.y),r.y=s.y*O.y,H.mapSize.y=s.y));const F=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=F,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===za){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Li(r.x,r.y,{format:ds,type:Ii,minFilter:wn,magFilter:wn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new da(r.x,r.y,Yn),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=ir,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct}else Q.isPointLight?(H.map=new Gp(r.x),H.map.depthTexture=new ty(r.x,Di)):(H.map=new Li(r.x,r.y),H.map.depthTexture=new da(r.x,r.y,Di)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=ir,this.type===Jl?(H.map.depthTexture.compareFunction=F?Vx:Gx,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,w);const re=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let ce=0;ce<j;ce++){const Ge=H.getCamera(ce);if(Q.isPointLight){const Y=H.camera,ve=H.matrix,Me=Q.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),Ua.setFromMatrixPosition(Q.matrixWorld),Y.position.copy(Ua),bd.copy(Y.position),bd.add(tN[ce]),Y.up.copy(nN[ce]),Y.lookAt(bd),Y.updateMatrixWorld(),ve.makeTranslation(-Ua.x,-Ua.y,-Ua.z),z0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(z0,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,ce),t.clear();else{ce===0&&(t.setRenderTarget(H.map),t.clear());const Y=H.getViewport(ce);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),V.viewport(a)}i=H.getFrustum(ce),M(v,w,Ge,Q,re,this.type)}H.isPointLightShadow!==!0&&this.type===za&&m(H,w),H.needsUpdate=!1}p=this.type,x.needsUpdate=!1,t.setRenderTarget(L,R,k)};function m(E,v){const w=e.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Li(r.x,r.y,{format:ds,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(v,null,w,h,S,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(v,null,w,g,S,null)}function y(E,v,w,L){let R=null;const k=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)R=k;else if(R=w.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const V=R.uuid,I=v.uuid;let q=c[V];q===void 0&&(q={},c[V]=q);let X=q[I];X===void 0&&(X=R.clone(),q[I]=X,v.addEventListener("dispose",A)),R=X}if(R.visible=v.visible,R.wireframe=v.wireframe,L===za?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const V=t.properties.get(R);V.light=w}return R}function M(E,v,w,L,R,k){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===za)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const q=e.update(E),X=E.material;if(Array.isArray(X)){const Q=q.groups;for(let H=0,O=Q.length;H<O;H++){const F=Q[H],j=X[F.materialIndex];if(j&&j.visible){const re=y(E,j,L,k);E.onBeforeShadow(t,E,v,w,q,re,F),t.renderBufferDirect(w,null,q,re,E,F),E.onAfterShadow(t,E,v,w,q,re,F)}}}else if(X.visible){const Q=y(E,X,L,k);E.onBeforeShadow(t,E,v,w,q,Q,null),t.renderBufferDirect(w,null,q,Q,E,null),E.onAfterShadow(t,E,v,w,q,Q,null)}}const I=E.children;for(let q=0,X=I.length;q<X;q++)M(I[q],v,w,L,R,k)}function A(E){E.target.removeEventListener("dispose",A);for(const w in c){const L=c[w],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function rN(t,e){function n(){let P=!1;const $=new st;let te=null;const oe=new st(0,0,0,0);return{setMask:function(me){te!==me&&!P&&(t.colorMask(me,me,me,me),te=me)},setLocked:function(me){P=me},setClear:function(me,_e,Ue,ne,Ve){Ve===!0&&(me*=ne,_e*=ne,Ue*=ne),$.set(me,_e,Ue,ne),oe.equals($)===!1&&(t.clearColor(me,_e,Ue,ne),oe.copy($))},reset:function(){P=!1,te=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,te=null,oe=null,me=null;return{setReversed:function(_e){if($!==_e){const Ue=e.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),$=_e;const ne=me;me=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(_e){_e?ye(t.DEPTH_TEST):He(t.DEPTH_TEST)},setMask:function(_e){te!==_e&&!P&&(t.depthMask(_e),te=_e)},setFunc:function(_e){if($&&(_e=Yw[_e]),oe!==_e){switch(_e){case Ah:t.depthFunc(t.NEVER);break;case Ch:t.depthFunc(t.ALWAYS);break;case Rh:t.depthFunc(t.LESS);break;case So:t.depthFunc(t.LEQUAL);break;case Nh:t.depthFunc(t.EQUAL);break;case Ph:t.depthFunc(t.GEQUAL);break;case Lh:t.depthFunc(t.GREATER);break;case Dh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}oe=_e}},setLocked:function(_e){P=_e},setClear:function(_e){me!==_e&&(me=_e,$&&(_e=1-_e),t.clearDepth(_e))},reset:function(){P=!1,te=null,oe=null,me=null,$=!1}}}function r(){let P=!1,$=null,te=null,oe=null,me=null,_e=null,Ue=null,ne=null,Ve=null;return{setTest:function(Re){P||(Re?ye(t.STENCIL_TEST):He(t.STENCIL_TEST))},setMask:function(Re){$!==Re&&!P&&(t.stencilMask(Re),$=Re)},setFunc:function(Re,xe,je){(te!==Re||oe!==xe||me!==je)&&(t.stencilFunc(Re,xe,je),te=Re,oe=xe,me=je)},setOp:function(Re,xe,je){(_e!==Re||Ue!==xe||ne!==je)&&(t.stencilOp(Re,xe,je),_e=Re,Ue=xe,ne=je)},setLocked:function(Re){P=Re},setClear:function(Re){Ve!==Re&&(t.clearStencil(Re),Ve=Re)},reset:function(){P=!1,$=null,te=null,oe=null,me=null,_e=null,Ue=null,ne=null,Ve=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let d={},f={},h={},g=new WeakMap,_=[],S=null,x=!1,p=null,m=null,y=null,M=null,A=null,E=null,v=null,w=new Le(0,0,0),L=0,R=!1,k=null,V=null,I=null,q=null,X=null;const Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,O=0;const F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=O>=2);let j=null,re={};const ce=t.getParameter(t.SCISSOR_BOX),Ge=t.getParameter(t.VIEWPORT),Y=new st().fromArray(ce),ve=new st().fromArray(Ge);function Me(P,$,te,oe){const me=new Uint8Array(4),_e=t.createTexture();t.bindTexture(P,_e),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<te;Ue++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,oe,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D($+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return _e}const Ne={};Ne[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(t.DEPTH_TEST),a.setFunc(So),vt(!1),ti(Eg),ye(t.CULL_FACE),Tt(ea);function ye(P){d[P]!==!0&&(t.enable(P),d[P]=!0)}function He(P){d[P]!==!1&&(t.disable(P),d[P]=!1)}function Pt(P,$){return P===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===$&&h[t.READ_FRAMEBUFFER]===$?!1:(t.bindFramebuffer(t.FRAMEBUFFER,$),h[t.DRAW_FRAMEBUFFER]=$,h[t.READ_FRAMEBUFFER]=$,!0):h[P]===$?!1:(t.bindFramebuffer(P,$),h[P]=$,!0)}function De(P){return P===t.FRAMEBUFFER&&(P=t.DRAW_FRAMEBUFFER),h[P]||null}function at(P,$){let te=_,oe=!1;if(P){te=g.get($),te===void 0&&(te=[],g.set($,te));const me=P.textures;if(te.length!==me.length||te[0]!==t.COLOR_ATTACHMENT0){for(let _e=0,Ue=me.length;_e<Ue;_e++)te[_e]=t.COLOR_ATTACHMENT0+_e;te.length=me.length,oe=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,oe=!0);oe&&t.drawBuffers(te)}function gt(P){return S!==P?(t.useProgram(P),S=P,!0):!1}const Ye={[Ls]:t.FUNC_ADD,[_w]:t.FUNC_SUBTRACT,[xw]:t.FUNC_REVERSE_SUBTRACT};Ye[yw]=t.MIN,Ye[Sw]=t.MAX;const Wt={[Mw]:t.ZERO,[Ew]:t.ONE,[ww]:t.SRC_COLOR,[bx]:t.SRC_ALPHA,[Nw]:t.SRC_ALPHA_SATURATE,[Cw]:t.DST_COLOR,[bw]:t.DST_ALPHA,[Tw]:t.ONE_MINUS_SRC_COLOR,[Ax]:t.ONE_MINUS_SRC_ALPHA,[Rw]:t.ONE_MINUS_DST_COLOR,[Aw]:t.ONE_MINUS_DST_ALPHA,[Pw]:t.CONSTANT_COLOR,[Lw]:t.ONE_MINUS_CONSTANT_COLOR,[Dw]:t.CONSTANT_ALPHA,[Iw]:t.ONE_MINUS_CONSTANT_ALPHA};function Tt(P,$,te,oe,me,_e,Ue,ne,Ve,Re){if(P===ea){x===!0&&(He(t.BLEND),x=!1);return}if(x===!1&&(ye(t.BLEND),x=!0),P!==vw){if(P!==p||Re!==R){if((m!==Ls||A!==Ls)&&(t.blendEquation(t.FUNC_ADD),m=Ls,A=Ls),Re)switch(P){case Ja:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wg:t.blendFunc(t.ONE,t.ONE);break;case Tg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ja:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Tg:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bg:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}y=null,M=null,E=null,v=null,w.set(0,0,0),L=0,p=P,R=Re}return}me=me||$,_e=_e||te,Ue=Ue||oe,($!==m||me!==A)&&(t.blendEquationSeparate(Ye[$],Ye[me]),m=$,A=me),(te!==y||oe!==M||_e!==E||Ue!==v)&&(t.blendFuncSeparate(Wt[te],Wt[oe],Wt[_e],Wt[Ue]),y=te,M=oe,E=_e,v=Ue),(ne.equals(w)===!1||Ve!==L)&&(t.blendColor(ne.r,ne.g,ne.b,Ve),w.copy(ne),L=Ve),p=P,R=!1}function Gn(P,$){P.side===ji?He(t.CULL_FACE):ye(t.CULL_FACE);let te=P.side===Cn;$&&(te=!te),vt(te),P.blending===Ja&&P.transparent===!1?Tt(ea):Tt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const oe=P.stencilWrite;o.setTest(oe),oe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Rn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ye(t.SAMPLE_ALPHA_TO_COVERAGE):He(t.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){k!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),k=P)}function ti(P){P!==pw?(ye(t.CULL_FACE),P!==V&&(P===Eg?t.cullFace(t.BACK):P===mw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):He(t.CULL_FACE),V=P}function Xt(P){P!==I&&(H&&t.lineWidth(P),I=P)}function Rn(P,$,te){P?(ye(t.POLYGON_OFFSET_FILL),(q!==$||X!==te)&&(q=$,X=te,a.getReversed()&&($=-$,te=-te),t.polygonOffset($,te))):He(t.POLYGON_OFFSET_FILL)}function Vn(P){P?ye(t.SCISSOR_TEST):He(t.SCISSOR_TEST)}function jn(P){P===void 0&&(P=t.TEXTURE0+Q-1),j!==P&&(t.activeTexture(P),j=P)}function U(P,$,te){te===void 0&&(j===null?te=t.TEXTURE0+Q-1:te=j);let oe=re[te];oe===void 0&&(oe={type:void 0,texture:void 0},re[te]=oe),(oe.type!==P||oe.texture!==$)&&(j!==te&&(t.activeTexture(te),j=te),t.bindTexture(P,$||Ne[P]),oe.type=P,oe.texture=$)}function Wn(){const P=re[j];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _t(){try{t.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function xt(){try{t.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function de(){try{t.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Ut(){try{t.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function Ie(){try{t.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Be(){try{t.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function C(){try{t.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function T(){try{t.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function B(){try{t.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ee(){try{t.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function J(P){return f[P]!==void 0?f[P]:t.getParameter(P)}function le(P,$){f[P]!==$&&(t.pixelStorei(P,$),f[P]=$)}function he(P){Y.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function K(P){ve.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),ve.copy(P))}function Z(P,$){let te=c.get($);te===void 0&&(te=new WeakMap,c.set($,te));let oe=te.get(P);oe===void 0&&(oe=t.getUniformBlockIndex($,P.name),t.uniformBlockBinding($,oe,oe),te.set(P,oe))}function ue(P,$,te){const me=c.get($).get(P);l[me]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,te),l[me]=te)}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},f={},j=null,re={},h={},l={},g=new WeakMap,_=[],S=null,x=!1,p=null,m=null,y=null,M=null,A=null,E=null,v=null,w=new Le(0,0,0),L=0,R=!1,k=null,V=null,I=null,q=null,X=null,Y.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ye,disable:He,bindFramebuffer:Pt,getBoundFramebuffer:De,drawBuffers:at,useProgram:gt,setBlending:Tt,setMaterial:Gn,setFlipSided:vt,setCullFace:ti,setLineWidth:Xt,setPolygonOffset:Rn,setScissorTest:Vn,activeTexture:jn,bindTexture:U,unbindTexture:Wn,compressedTexImage2D:_t,compressedTexImage3D:xt,texImage2D:B,texImage3D:ee,pixelStorei:le,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:T,texSubImage2D:de,texSubImage3D:Ut,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Be,scissor:he,viewport:K,reset:Te}}function sN(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,d=new WeakMap,f=new Set;let h;const g=new WeakMap,_=new Set,S=new FinalizationRegistry(C=>_.delete(C));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return x?new OffscreenCanvas(C,T):Oc("canvas")}function m(C,T,B){let ee=1;const J=Be(C);if((J.width>B||J.height>B)&&(ee=B/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const le=Math.floor(ee*J.width),he=Math.floor(ee*J.height);h===void 0&&(h=p(le,he));const K=T?p(le,he):h;return K.width=le,K.height=he,K.getContext("2d").drawImage(C,0,0,le,he),ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+he+")."),K}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function y(C){return C.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){t.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(C,T,B,ee,J,le=!1){if(C!==null){if(t[C]!==void 0)return t[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===t.RED&&(B===t.FLOAT&&(K=t.R32F),B===t.HALF_FLOAT&&(K=t.R16F),B===t.UNSIGNED_BYTE&&(K=t.R8),B===t.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),B===t.SHORT&&he&&(K=he.R16_SNORM_EXT)),T===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(K=t.R8UI),B===t.UNSIGNED_SHORT&&(K=t.R16UI),B===t.UNSIGNED_INT&&(K=t.R32UI),B===t.BYTE&&(K=t.R8I),B===t.SHORT&&(K=t.R16I),B===t.INT&&(K=t.R32I)),T===t.RG&&(B===t.FLOAT&&(K=t.RG32F),B===t.HALF_FLOAT&&(K=t.RG16F),B===t.UNSIGNED_BYTE&&(K=t.RG8),B===t.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),B===t.SHORT&&he&&(K=he.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(K=t.RG8UI),B===t.UNSIGNED_SHORT&&(K=t.RG16UI),B===t.UNSIGNED_INT&&(K=t.RG32UI),B===t.BYTE&&(K=t.RG8I),B===t.SHORT&&(K=t.RG16I),B===t.INT&&(K=t.RG32I)),T===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(K=t.RGB8UI),B===t.UNSIGNED_SHORT&&(K=t.RGB16UI),B===t.UNSIGNED_INT&&(K=t.RGB32UI),B===t.BYTE&&(K=t.RGB8I),B===t.SHORT&&(K=t.RGB16I),B===t.INT&&(K=t.RGB32I)),T===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),B===t.UNSIGNED_INT&&(K=t.RGBA32UI),B===t.BYTE&&(K=t.RGBA8I),B===t.SHORT&&(K=t.RGBA16I),B===t.INT&&(K=t.RGBA32I)),T===t.RGB&&(B===t.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),B===t.SHORT&&he&&(K=he.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),T===t.RGBA){const Z=le?kc:Ze.getTransfer(J);B===t.FLOAT&&(K=t.RGBA32F),B===t.HALF_FLOAT&&(K=t.RGBA16F),B===t.UNSIGNED_BYTE&&(K=Z===ot?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),B===t.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(C,T){let B;return C?T===null||T===Di||T===ua?B=t.DEPTH24_STENCIL8:T===Yn?B=t.DEPTH32F_STENCIL8:T===Mo&&(B=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===ua?B=t.DEPTH_COMPONENT24:T===Yn?B=t.DEPTH_COMPONENT32F:T===Mo&&(B=t.DEPTH_COMPONENT16),B}function w(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ct&&C.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function L(C){const T=new WeakRef(C);i.get(C).__ref=T,_.add(T),S.register(C,T,T)}function R(C){const T=i.get(C).__ref;T!==void 0&&(_.delete(T),S.unregister(T))}function k(C){I(C.target)}function V(C){q(C.target)}function I(C){C.removeEventListener("dispose",k),R(C),Q(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&f.delete(C)}function q(C){C.removeEventListener("dispose",V),R(C),O(C)}function X(){for(const C of _){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?q(T):I(T))}_.clear(),f.clear()}function Q(C){const T=i.get(C);if(T.__webglInit===void 0)return;const B=C.source,ee=g.get(B);if(ee){const J=ee[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(C),Object.keys(ee).length===0&&g.delete(B)}i.remove(C)}function H(C){const T=i.get(C);t.deleteTexture(T.__webglTexture);const B=C.source,ee=g.get(B);delete ee[T.__cacheKey],a.memory.textures--}function O(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const B=C.depthTexture;if(B&&B.renderTarget===C&&I(B),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let le=0;le<T.__webglFramebuffer[J].length;le++)t.deleteFramebuffer(T.__webglFramebuffer[J][le]);else t.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)t.deleteFramebuffer(T.__webglFramebuffer[J]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=C.textures;for(let J=0,le=ee.length;J<le;J++){const he=i.get(ee[J]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ee[J])}i.remove(C)}let F=0;function j(){F=0}function re(){return F}function ce(C){F=C}function Ge(){const C=F;return C>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,C}function Y(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){const B=i.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const ee=C.image;if(ee===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(B,C,T);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+T)}function Me(C,T){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Tt(B,C,T);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+T)}function Ne(C,T){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Tt(B,C,T);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+T)}function ye(C,T){const B=i.get(C);if(C.version>0&&B.__version!==C.version){Gn(B,C,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+T)}const He={[Ih]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[Uh]:t.MIRRORED_REPEAT},Pt={[Ct]:t.NEAREST,[qu]:t.NEAREST_MIPMAP_NEAREST,[Ag]:t.NEAREST_MIPMAP_LINEAR,[wn]:t.LINEAR,[Ow]:t.LINEAR_MIPMAP_NEAREST,[ca]:t.LINEAR_MIPMAP_LINEAR},De={[Hw]:t.NEVER,[jx]:t.ALWAYS,[Gw]:t.LESS,[Gx]:t.LEQUAL,[Vw]:t.EQUAL,[Vx]:t.GEQUAL,[jw]:t.GREATER,[Ww]:t.NOTEQUAL};function at(C,T){let B=T.magFilter,ee=T.minFilter;if(T.type===Yn&&T.format!==ir&&T.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((B!==Ct||ee!==Ct&&ee!==qu)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ct,ee=ee!==Ct&&ee!==wn&&T.mipmaps.length>0?qu:Ct),t.texParameteri(C,t.TEXTURE_WRAP_S,He[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,He[T.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,He[T.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Pt[B]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Pt[ee]),T.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,De[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ct||T.minFilter!==Ag&&T.minFilter!==ca||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function gt(C,T){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",k),L(T));const ee=T.source;let J=g.get(ee);J===void 0&&(J={},g.set(ee,J));const le=Y(T);if(le!==C.__cacheKey){J[le]===void 0&&(J[le]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[le].usedTimes++;const he=J[C.__cacheKey];he!==void 0&&(J[C.__cacheKey].usedTimes--,he.usedTimes===0&&H(T)),C.__cacheKey=le,C.__webglTexture=J[le].texture}return B}function Ye(C,T,B){return Math.floor(Math.floor(C/B)/T)}function Wt(C,T,B,ee){const le=C.updateRanges;if(le.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,B,ee,T.data);else{le.sort((Te,P)=>Te.start-P.start);let he=0;for(let Te=1;Te<le.length;Te++){const P=le[he],$=le[Te],te=P.start+P.count,oe=Ye($.start,T.width,4),me=Ye(P.start,T.width,4);$.start<=te+1&&oe===me&&Ye($.start+$.count-1,T.width,4)===oe?P.count=Math.max(P.count,$.start+$.count-P.start):(++he,le[he]=$)}le.length=he+1;const K=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Te=0,P=le.length;Te<P;Te++){const $=le[Te],te=Math.floor($.start/4),oe=Math.ceil($.count/4),me=te%T.width,_e=Math.floor(te/T.width),Ue=oe,ne=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,me),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e),n.texSubImage2D(t.TEXTURE_2D,0,me,_e,Ue,ne,B,ee,T.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function Tt(C,T,B){let ee=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=t.TEXTURE_3D);const J=gt(C,T),le=T.source;n.bindTexture(ee,C.__webglTexture,t.TEXTURE0+B);const he=i.get(le);if(le.version!==he.__version||J===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ne=Ze.getPrimaries(Ze.workingColorSpace),Ve=T.colorSpace===_r?null:Ze.getPrimaries(T.colorSpace),Re=T.colorSpace===_r||ne===Ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=m(T.image,!1,r.maxTextureSize);Z=Ie(T,Z);const ue=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let P=E(T.internalFormat,ue,Te,T.normalized,T.colorSpace,T.isVideoTexture);at(ee,T);let $;const te=T.mipmaps,oe=T.isVideoTexture!==!0,me=he.__version===void 0||J===!0,_e=le.dataReady,Ue=w(T,Z);if(T.isDepthTexture)P=v(T.format===Wi,T.type),me&&(oe?n.texStorage2D(t.TEXTURE_2D,1,P,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,P,Z.width,Z.height,0,ue,Te,null));else if(T.isDataTexture)if(te.length>0){oe&&me&&n.texStorage2D(t.TEXTURE_2D,Ue,P,te[0].width,te[0].height);for(let ne=0,Ve=te.length;ne<Ve;ne++)$=te[ne],oe?_e&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,$.width,$.height,ue,Te,$.data):n.texImage2D(t.TEXTURE_2D,ne,P,$.width,$.height,0,ue,Te,$.data);T.generateMipmaps=!1}else oe?(me&&n.texStorage2D(t.TEXTURE_2D,Ue,P,Z.width,Z.height),_e&&Wt(T,Z,ue,Te)):n.texImage2D(t.TEXTURE_2D,0,P,Z.width,Z.height,0,ue,Te,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ue,P,te[0].width,te[0].height,Z.depth);for(let ne=0,Ve=te.length;ne<Ve;ne++)if($=te[ne],T.format!==Ri)if(ue!==null)if(oe){if(_e)if(T.layerUpdates.size>0){const Re=x0($.width,$.height,T.format,T.type);for(const xe of T.layerUpdates){const je=$.data.subarray(xe*Re/$.data.BYTES_PER_ELEMENT,(xe+1)*Re/$.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,xe,$.width,$.height,1,ue,je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,Z.depth,ue,$.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,Z.depth,0,$.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,Z.depth,ue,Te,$.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,Z.depth,0,ue,Te,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&me&&n.texStorage2D(t.TEXTURE_2D,Ue,P,te[0].width,te[0].height);for(let ne=0,Ve=te.length;ne<Ve;ne++)$=te[ne],T.format!==Ri?ue!==null?oe?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ne,0,0,$.width,$.height,ue,$.data):n.compressedTexImage2D(t.TEXTURE_2D,ne,P,$.width,$.height,0,$.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?_e&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,$.width,$.height,ue,Te,$.data):n.texImage2D(t.TEXTURE_2D,ne,P,$.width,$.height,0,ue,Te,$.data)}else if(T.isDataArrayTexture)if(oe){if(me&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ue,P,Z.width,Z.height,Z.depth),_e)if(T.layerUpdates.size>0){const ne=x0(Z.width,Z.height,T.format,T.type);for(const Ve of T.layerUpdates){const Re=Z.data.subarray(Ve*ne/Z.data.BYTES_PER_ELEMENT,(Ve+1)*ne/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ve,Z.width,Z.height,1,ue,Te,Re)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Te,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,ue,Te,Z.data);else if(T.isData3DTexture)oe?(me&&n.texStorage3D(t.TEXTURE_3D,Ue,P,Z.width,Z.height,Z.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Te,Z.data)):n.texImage3D(t.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,ue,Te,Z.data);else if(T.isFramebufferTexture){if(me)if(oe)n.texStorage2D(t.TEXTURE_2D,Ue,P,Z.width,Z.height);else{let ne=Z.width,Ve=Z.height;for(let Re=0;Re<Ue;Re++)n.texImage2D(t.TEXTURE_2D,Re,P,ne,Ve,0,ue,Te,null),ne>>=1,Ve>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const ne=t.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ne){ne.appendChild(Z),f.add(T),ne.onpaint=je=>{const Lt=je.changedElements;for(const ni of f)Lt.includes(ni.image)&&(ni.needsUpdate=!0)},ne.requestPaint();return}let Ve;try{Ve=ne.getElementImageDefaultSize(Z)}catch(je){if(je.name!=="InvalidStateError")throw je;ne.requestPaint();return}const Re=Math.ceil(Ve.width),xe=Math.ceil(Ve.height);if(Re===0||xe===0)return;(me||C.__width!==Re||C.__height!==xe)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Re,xe,0,t.RGBA,t.UNSIGNED_BYTE,null),C.__width=Re,C.__height=xe),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:Re,height:xe}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(te.length>0){if(oe&&me){const ne=Be(te[0]);n.texStorage2D(t.TEXTURE_2D,Ue,P,ne.width,ne.height)}for(let ne=0,Ve=te.length;ne<Ve;ne++)$=te[ne],oe?_e&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,ue,Te,$):n.texImage2D(t.TEXTURE_2D,ne,P,ue,Te,$);T.generateMipmaps=!1}else if(oe){if(me){const ne=Be(Z);n.texStorage2D(t.TEXTURE_2D,Ue,P,ne.width,ne.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,Te,Z)}else n.texImage2D(t.TEXTURE_2D,0,P,ue,Te,Z);y(T)&&T.mipmapsAutoUpdate===!0&&M(ee),he.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Gn(C,T,B){if(T.image.length!==6)return;const ee=gt(C,T),J=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+B);const le=i.get(J);if(J.version!==le.__version||ee===!0){n.activeTexture(t.TEXTURE0+B);const he=Ze.getPrimaries(Ze.workingColorSpace),K=T.colorSpace===_r?null:Ze.getPrimaries(T.colorSpace),Z=T.colorSpace===_r||he===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Te=T.image[0]&&T.image[0].isDataTexture,P=[];for(let xe=0;xe<6;xe++)!ue&&!Te?P[xe]=m(T.image[xe],!0,r.maxCubemapSize):P[xe]=Te?T.image[xe].image:T.image[xe],P[xe]=Ie(T,P[xe]);const $=P[0],te=s.convert(T.format,T.colorSpace),oe=s.convert(T.type);let me=E(T.internalFormat,te,oe,T.normalized,T.colorSpace);const _e=T.isVideoTexture!==!0,Ue=le.__version===void 0||ee===!0,ne=J.dataReady;let Ve=w(T,$);at(t.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(me=v(T.format===Wi,T.type),Ue)if(_e)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,$.width,$.height,0,te,oe,null)}else if(ue){_e&&Ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,me,$.width,$.height);for(let xe=0;xe<6;xe++){Re=P[xe].mipmaps;for(let je=0;je<Re.length;je++){const Lt=Re[je];T.format!==Ri?te!==null?_e?ne&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Lt.width,Lt.height,te,Lt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,me,Lt.width,Lt.height,0,Lt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,0,0,Lt.width,Lt.height,te,oe,Lt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je,me,Lt.width,Lt.height,0,te,oe,Lt.data)}}}else{if(Re=T.mipmaps,_e&&Ue){Re.length>0&&Ve++;const xe=Be(P[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){_e?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,P[xe].width,P[xe].height,te,oe,P[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,P[xe].width,P[xe].height,0,te,oe,P[xe].data);for(let je=0;je<Re.length;je++){const ni=Re[je].image[xe].image;_e?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,ni.width,ni.height,te,oe,ni.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,me,ni.width,ni.height,0,te,oe,ni.data)}}else{_e?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te,oe,P[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,te,oe,P[xe]);for(let je=0;je<Re.length;je++){const Lt=Re[je];_e?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,0,0,te,oe,Lt.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,je+1,me,te,oe,Lt.image[xe])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),le.__version=J.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,B,ee,J,le){const he=s.convert(B.format,B.colorSpace),K=s.convert(B.type),Z=E(B.internalFormat,he,K,B.normalized,B.colorSpace),ue=i.get(T),Te=i.get(B);if(Te.__renderTarget=T,!ue.__hasExternalTextures){const P=Math.max(1,T.width>>le),$=Math.max(1,T.height>>le);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,le,Z,P,$,T.depth,0,he,K,null):n.texImage2D(J,le,Z,P,$,0,he,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),de(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,J,Te.__webglTexture,0,xt(T)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,J,Te.__webglTexture,le),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ti(C,T,B){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer){const ee=T.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,le=v(T.stencilBuffer,J),he=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;de(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(T),le,T.width,T.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(T),le,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,le,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,C)}else{const ee=T.textures;for(let J=0;J<ee.length;J++){const le=ee[J],he=s.convert(le.format,le.colorSpace),K=s.convert(le.type),Z=E(le.internalFormat,he,K,le.normalized,le.colorSpace);de(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(T),Z,T.width,T.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(T),Z,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Z,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Xt(C,T,B){const ee=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(T.depthTexture);J.__renderTarget=T;const le=ee?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),ee?ye(T.depthTexture,0):ve(T.depthTexture,0);const he=J.__webglTexture,K=xt(T),Z=ee?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,ue=T.depthTexture.format===Wi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===ir)de(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,he,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,he,0);else if(T.depthTexture.format===Wi)de(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,he,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(C){const T=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){const J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)Xt(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?Xt(T.__webglFramebuffer[0],C,0):Xt(T.__webglFramebuffer,C,0);else if(B){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=t.createRenderbuffer(),ti(T.__webglDepthbuffer[ee],C,!1);else{const J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),ti(T.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,le),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,le)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vn(C,T,B){const ee=i.get(C);T!==void 0&&vt(ee.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Rn(C)}function jn(C){const T=C.texture,B=i.get(C),ee=i.get(T);C.addEventListener("dispose",V),L(C);const J=C.textures,le=C.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=T.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let Z=0;Z<T.mipmaps.length;Z++)B.__webglFramebuffer[K][Z]=t.createFramebuffer()}else B.__webglFramebuffer[K]=t.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)B.__webglFramebuffer[K]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(he)for(let K=0,Z=J.length;K<Z;K++){const ue=i.get(J[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){const Z=J[K];B.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const ue=s.convert(Z.format,Z.colorSpace),Te=s.convert(Z.type),P=E(Z.internalFormat,ue,Te,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),$=xt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,$,P,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,B.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),ti(B.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(le){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),at(t.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)vt(B.__webglFramebuffer[K][Z],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else vt(B.__webglFramebuffer[K],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(he){for(let K=0,Z=J.length;K<Z;K++){const ue=J[K],Te=i.get(ue);let P=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(P,Te.__webglTexture),at(P,ue),vt(B.__webglFramebuffer,C,ue,t.COLOR_ATTACHMENT0+K,P,0),y(ue)&&M(P)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,ee.__webglTexture),at(K,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)vt(B.__webglFramebuffer[Z],C,T,t.COLOR_ATTACHMENT0,K,Z);else vt(B.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,K,0);y(T)?M(K):T.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Rn(C)}function U(C){const T=C.textures;for(let B=0,ee=T.length;B<ee;B++){const J=T[B];if(y(J)&&J.mipmapsAutoUpdate===!0){const le=A(C),he=i.get(J).__webglTexture;n.bindTexture(le,he),M(le),n.unbindTexture()}}}const Wn=[];function _t(C){if(C.samples>0){if(de(C)===!1){const T=C.textures,B=C.width,ee=C.height;let J=t.COLOR_BUFFER_BIT;const le=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(C),K=T.length>1;if(K)for(let ue=0;ue<T.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const Te=i.get(T[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te,0)}t.blitFramebuffer(0,0,B,ee,0,0,B,ee,J,t.NEAREST),l===!0&&(Wn.length=0,Wn.push(t.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Wn.push(le),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Wn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<T.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const Te=i.get(T[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,Te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function xt(C){return Math.min(r.maxSamples,C.samples)}function de(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(C){const T=a.render.frame;d.get(C)!==T&&(d.set(C,T),C.update())}function Ie(C,T){const B=C.colorSpace,ee=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Uc&&B!==_r&&(Ze.getTransfer(B)===ot?(ee!==Ri||J!==In)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",B)),T}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=j,this.getTextureUnits=re,this.setTextureUnits=ce,this.setTexture2D=ve,this.setTexture2DArray=Me,this.setTexture3D=Ne,this.setTextureCube=ye,this.rebindTextures=Vn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=de,this.dispose=X}function aN(t,e){function n(i,r=_r){let s;const a=Ze.getTransfer(r);if(i===In)return t.UNSIGNED_BYTE;if(i===Ep)return t.UNSIGNED_SHORT_4_4_4_4;if(i===wp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Fx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===kx)return t.BYTE;if(i===Ox)return t.SHORT;if(i===Mo)return t.UNSIGNED_SHORT;if(i===Mp)return t.INT;if(i===Di)return t.UNSIGNED_INT;if(i===Yn)return t.FLOAT;if(i===Ii)return t.HALF_FLOAT;if(i===zx)return t.ALPHA;if(i===Hx)return t.RGB;if(i===Ri)return t.RGBA;if(i===ir)return t.DEPTH_COMPONENT;if(i===Wi)return t.DEPTH_STENCIL;if(i===Tp)return t.RED;if(i===bp)return t.RED_INTEGER;if(i===ds)return t.RG;if(i===Ap)return t.RG_INTEGER;if(i===Cp)return t.RGBA_INTEGER;if(i===tc||i===nc||i===ic||i===rc)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Oh||i===Fh||i===Bh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Hh||i===Gh||i===Vh||i===jh||i===Dc||i===Wh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===Hh)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vh)return s.COMPRESSED_R11_EAC;if(i===jh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Dc)return s.COMPRESSED_RG11_EAC;if(i===Wh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xh||i===qh||i===$h||i===Yh||i===Kh||i===Zh||i===Jh||i===Qh||i===ef||i===tf||i===nf||i===rf||i===sf||i===af)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$h)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ef)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tf)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sf)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===af)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===of||i===lf||i===cf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===of)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===df||i===Ic||i===hf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===df)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ua?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const oN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lN=`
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

}`;class cN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ny(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ur({vertexShader:oN,fragmentShader:lN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Fn(new fu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uN extends zr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,g=null,_=null;const S=typeof XRWebGLBinding<"u",x=new cN,p={},m=n.getContextAttributes();let y=null,M=null;const A=[],E=[],v=new Ee;let w=null,L=null;const R=new hi;R.viewport=new st;const k=new hi;k.viewport=new st;const V=[R,k],I=new db;let q=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ve=A[Y];return ve===void 0&&(ve=new nd,A[Y]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Y){let ve=A[Y];return ve===void 0&&(ve=new nd,A[Y]=ve),ve.getGripSpace()},this.getHand=function(Y){let ve=A[Y];return ve===void 0&&(ve=new nd,A[Y]=ve),ve.getHandSpace()};function Q(Y){const ve=E.indexOf(Y.inputSource);if(ve===-1)return;const Me=A[ve];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",O);for(let Y=0;Y<A.length;Y++){const ve=E[Y];ve!==null&&(E[Y]=null,A[Y].disconnect(ve))}q=null,X=null,x.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(y),g=null,h=null,f=null,r=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ne=null,ye=null;m.depth&&(ye=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=m.stencil?Wi:ir,Ne=m.stencil?ua:Di);const He={colorFormat:n.RGBA8,depthFormat:ye,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(He),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Li(h.textureWidth,h.textureHeight,{format:Ri,type:In,depthTexture:new da(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,Me),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Li(g.framebufferWidth,g.framebufferHeight,{format:Ri,type:In,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Y){for(let ve=0;ve<Y.removed.length;ve++){const Me=Y.removed[ve],Ne=E.indexOf(Me);Ne>=0&&(E[Ne]=null,A[Ne].disconnect(Me))}for(let ve=0;ve<Y.added.length;ve++){const Me=Y.added[ve];let Ne=E.indexOf(Me);if(Ne===-1){for(let He=0;He<A.length;He++)if(He>=E.length){E.push(Me),Ne=He;break}else if(E[He]===null){E[He]=Me,Ne=He;break}if(Ne===-1)break}const ye=A[Ne];ye&&ye.connect(Me)}}function F(Y,ve){ve===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ve.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ve=Y.near,Me=Y.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),I.near=k.near=R.near=ve,I.far=k.far=R.far=Me,(q!==I.near||X!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),q=I.near,X=I.far),I.layers.mask=Y.layers.mask|6,R.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;const Ne=Y.parent,ye=I.cameras;F(I,Ne);for(let He=0;He<ye.length;He++)F(ye[He],Ne);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,I,Ne)};function j(Y,ve,Me){Me===null?Y.matrix.copy(ve.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ve.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ve.projectionMatrix),Y.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=wo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let re=null;function ce(Y,ve){if(d=ve.getViewerPose(c||a),_=ve,d!==null){const Me=d.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Ne=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let De=0;De<Me.length;De++){const at=Me[De];let gt=null;if(g!==null)gt=g.getViewport(at);else{const Wt=f.getViewSubImage(h,at);gt=Wt.viewport,De===0&&(e.setRenderTargetTextures(M,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(M))}let Ye=V[De];Ye===void 0&&(Ye=new hi,Ye.layers.enable(De),Ye.viewport=new st,V[De]=Ye),Ye.matrix.fromArray(at.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(at.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(gt.x,gt.y,gt.width,gt.height),De===0&&(I.matrix.copy(Ye.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(Ye)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){f=i.getBinding();const De=f.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&x.init(De,r.renderState)}if(ye&&ye.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let De=0;De<Me.length;De++){const at=Me[De].camera;if(at){let gt=p[at];gt||(gt=new ny,p[at]=gt);const Ye=f.getCameraImage(at);gt.sourceTexture=Ye}}}}for(let Me=0;Me<A.length;Me++){const Ne=E[Me],ye=A[Me];Ne!==null&&ye!==void 0&&ye.update(Ne,ve,c||a)}re&&re(Y,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),_=null}const Ge=new ly;Ge.setAnimationLoop(ce),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}}const dN=new Xe,xy=new ze;xy.set(-1,0,0,0,1,0,0,0,1);function hN(t,e){function n(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,ry(t)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,m,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(x,p):p.isMeshLambertMaterial?(s(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(x,p),f(x,p)):p.isMeshPhongMaterial?(s(x,p),d(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(x,p),h(x,p),p.isMeshPhysicalMaterial&&g(x,p,M)):p.isMeshMatcapMaterial?(s(x,p),_(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),S(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,m,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,n(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Cn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,n(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Cn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,n(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,n(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const m=e.get(p),y=m.envMap,M=m.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(dN.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(xy),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,m,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*m,x.scale.value=y*.5,p.map&&(x.map.value=p.map,n(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,n(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,n(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function g(x,p,m){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=m.texture,x.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){const m=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(m.matrixWorld),x.nearDistance.value=m.shadow.camera.near,x.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fN(t,e,n,i){let r={},s={};function a(m,y){const M=y.program;i.uniformBlockBinding(m,M,r[m.id])}function o(m,y){let M=r[m.id];M===void 0&&(_(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",x));const A=y.program;i.updateUBOMapping(m,A);const E=e.render.frame;s[m.id]!==E&&(c(m),s[m.id]=E)}function l(m){const y=t.createBuffer(),M=m.__size,A=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(m){const y=r[m.id],M=m.uniforms,A=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,v=M.length;E<v;E++){const w=M[E];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)d(w[L],E,L,A);else d(w,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,y,M,A){if(h(m,y,M,A)===!0){const E=m.__offset,v=m.value;if(Array.isArray(v)){let w=0;for(let L=0;L<v.length;L++){const R=v[L],k=S(R,!0);f(R,m.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,m.__data)}}function f(m,y,M){typeof m=="number"||typeof m=="boolean"?y[M]=m:m.isMatrix3?(y[M]=m.elements[0],y[M+1]=m.elements[1],y[M+2]=m.elements[2],y[M+3]=0,y[M+4]=m.elements[3],y[M+5]=m.elements[4],y[M+6]=m.elements[5],y[M+7]=0,y[M+8]=m.elements[6],y[M+9]=m.elements[7],y[M+10]=m.elements[8],y[M+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-M),M):m.toArray(y,M)}function h(m,y,M,A){const E=m.value,v=y+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);const w=A[v];let L=!1;for(let R=0;R<E.length;R++)g(E[R],w,R)===!0&&(L=!0);return L}return g(E,A,v)}function g(m,y,M){if(y[M]===void 0)return typeof m=="number"||typeof m=="boolean"?y[M]=m:ArrayBuffer.isView(m)?y[M]=m.slice():y[M]=m.clone(),!0;{const A=y[M];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return y[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function _(m){const y=m.uniforms;let M=0;const A=16;for(let v=0,w=y.length;v<w;v++){const L=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,k=L.length;R<k;R++){const V=L[R],I=Array.isArray(V.value)?V.value:[V.value],q=Array.isArray(y[v])||Array.isArray(V.value);let X=M;for(let H=0,O=I.length;H<O;H++){const F=I[H],j=S(F,q),re=M%A,ce=re%j.boundary,Ge=re+ce;M+=ce,Ge!==0&&A-Ge<j.storage&&(M+=A-Ge),H===0&&(X=M),M+=j.storage}const Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((M-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}const E=M%A;return E>0&&(M+=A-E),m.__size=M,m.__cache={},this}function S(m,y){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(m){const y=m.target;y.removeEventListener("dispose",x),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:p}}const pN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function mN(){return Ei===null&&(Ei=new Zx(pN,16,16,ds,Ii),Ei.name="DFG_LUT",Ei.minFilter=wn,Ei.magFilter=wn,Ei.wrapS=$i,Ei.wrapT=$i,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class gN{constructor(e={}){const{canvas:n=qw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=In}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const S=g,x=new Set([Cp,Ap,bp]),p=new Set([In,Di,Mo,ua,Ep,wp]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,E=null;const v=[],w=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let k=!1,V=null,I=null,q=null,X=null;this._outputColorSpace=Dn;let Q=0,H=0,O=null,F=-1,j=null;const re=new st,ce=new st;let Ge=null;const Y=new Le(0);let ve=0,Me=n.width,Ne=n.height,ye=1,He=null,Pt=null;const De=new st(0,0,Me,Ne),at=new st(0,0,Me,Ne);let gt=!1;const Ye=new To,Wt=new Up;let Tt=!1,Gn=!1;const vt=new Xe,ti=new N,Xt=new st,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vn=!1;function jn(){return O===null?ye:1}let U=i;function Wn(b,D){return n.getContext(b,D)}let _t,xt,de,Ut,Ie,Be,C,T,B,ee,J,le,he,K,Z,ue,Te,P,$,te,oe,me,_e;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${yp}`),n.addEventListener("webglcontextlost",Ve,!1),n.addEventListener("webglcontextrestored",Re,!1),n.addEventListener("webglcontextcreationerror",xe,!1),U===null){const D="webgl2";if(U=Wn(D,b),U===null)throw Wn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(b){throw n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),nt("WebGLRenderer: "+b.message),b}function Ue(){_t=new xC(U),_t.init(),oe=new aN(U,_t),xt=new lC(U,_t,e,oe),de=new rN(U,_t),xt.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),I=U.createFramebuffer(),q=U.createFramebuffer(),X=U.createFramebuffer(),Ut=new MC(U),Ie=new jR,Be=new sN(U,_t,de,Ie,xt,oe,Ut),C=new _C(R),T=new yb(U),me=new aC(U,T),B=new yC(U,T,Ut,me),ee=new wC(U,B,T,me,Ut),P=new EC(U,xt,Be),Z=new cC(Ie),J=new VR(R,C,_t,xt,me,Z),le=new hN(R,Ie),he=new XR,K=new JR(_t),Te=new sC(R,C,de,ee,_,l),ue=new iN(R,ee,xt),_e=new fN(U,Ut,xt,de),$=new oC(U,_t,Ut),te=new SC(U,_t,Ut),Ut.programs=J.programs,R.capabilities=xt,R.extensions=_t,R.properties=Ie,R.renderLists=he,R.shadowMap=ue,R.state=de,R.info=Ut}S!==In&&(L=new bC(S,n.width,n.height,o,r,s));const ne=new uN(R,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=_t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=_t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b===void 0||b===ye||(ye=b,this.setSize(Me,Ne,!1))},this.getSize=function(b){return b.set(Me,Ne)},this.setSize=function(b,D,W=!0){if(ne.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,Ne=D,n.width=Math.floor(b*ye),n.height=Math.floor(D*ye),W===!0&&(n.style.width=b+"px",n.style.height=D+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Me*ye,Ne*ye).floor()},this.setDrawingBufferSize=function(b,D,W){Me=b,Ne=D,ye=W,n.width=Math.floor(b*W),n.height=Math.floor(D*W),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(S===In){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,D,W,z){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,D,W,z),de.viewport(re.copy(De).multiplyScalar(jn()).round())},this.getScissor=function(b){return b.copy(at)},this.setScissor=function(b,D,W,z){b.isVector4?at.set(b.x,b.y,b.z,b.w):at.set(b,D,W,z),de.scissor(ce.copy(at).multiplyScalar(jn()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(b){de.setScissorTest(gt=b)},this.setOpaqueSort=function(b){He=b},this.setTransparentSort=function(b){Pt=b},this.getClearColor=function(b){return b.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,W=!0){let z=0;if(b){let G=!1;if(O!==null){const fe=O.texture.format;G=x.has(fe)}if(G){const fe=O.texture.type,be=p.has(fe),pe=Te.getClearColor(),Se=Te.getClearAlpha(),Pe=pe.r,Oe=pe.g,Ke=pe.b;be?(m[0]=Pe,m[1]=Oe,m[2]=Ke,m[3]=Se,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=Pe,y[1]=Oe,y[2]=Ke,y[3]=Se,U.clearBufferiv(U.COLOR,0,y))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",Re,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),L!==null&&L.dispose(),Te.dispose(),he.dispose(),K.dispose(),Be.dispose(),Ie.dispose(),C.dispose(),ee.dispose(),B.dispose(),me.dispose(),_e.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Kp),ne.removeEventListener("sessionend",Zp),Gr.stop()};function Ve(b){b.preventDefault(),Fc("WebGLRenderer: Context Lost."),k=!0}function Re(){Fc("WebGLRenderer: Context Restored."),k=!1;const b=Ut.autoReset,D=ue.enabled,W=ue.autoUpdate,z=ue.needsUpdate,G=ue.type;Ue(),Ut.autoReset=b,ue.enabled=D,ue.autoUpdate=W,ue.needsUpdate=z,ue.type=G}function xe(b){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function je(b){const D=b.target;D.removeEventListener("dispose",je),Lt(D)}function Lt(b){ni(b),Ie.remove(b)}function ni(b){const D=Ie.get(b).programs;D!==void 0&&(D.forEach(function(W){J.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,W,z,G,fe){D===null&&(D=Rn);const be=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=Ty(b,D,W,z,G);de.setMaterial(z,be);let Se=W.index,Pe=1;if(z.wireframe===!0){if(Se=B.getWireframeAttribute(W),Se===void 0)return;Pe=2}const Oe=W.drawRange,Ke=W.attributes.position;let Ce=Oe.start*Pe,qe=(Oe.start+Oe.count)*Pe;fe!==null&&(Ce=Math.max(Ce,fe.start*Pe),qe=Math.min(qe,(fe.start+fe.count)*Pe)),Se!==null?(Ce=Math.max(Ce,0),qe=Math.min(qe,Se.count)):Ke!=null&&(Ce=Math.max(Ce,0),qe=Math.min(qe,Ke.count));const bt=qe-Ce;if(bt<0||bt===1/0)return;me.setup(G,z,pe,W,Se);let ut,ct=$;if(Se!==null&&(ut=T.get(Se),ct=te,ct.setIndex(ut)),G.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*jn()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(G.isLine){let en=z.linewidth;en===void 0&&(en=1),de.setLineWidth(en*jn()),G.isLineSegments?ct.setMode(U.LINES):G.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else G.isPoints?ct.setMode(U.POINTS):G.isSprite&&ct.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const en=G._multiDrawStarts,Ae=G._multiDrawCounts,un=G._multiDrawCount,it=Se?T.get(Se).bytesPerElement:1,Vr=Ie.get(z).currentProgram.getUniforms();for(let tn=0;tn<un;tn++)Vr.setValue(U,"_gl_DrawID",tn),ct.render(en[tn]/it,Ae[tn])}else if(G.isInstancedMesh)ct.renderInstances(Ce,bt,G.count);else if(W.isInstancedBufferGeometry){const en=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,en);ct.renderInstances(Ce,bt,Ae)}else ct.render(Ce,bt)};function Yp(b,D,W,z){V!==null&&b.isNodeMaterial&&V.setObject(z,b),Tt===!0&&Z.setState(b,W,!1),b.transparent===!0&&b.side===ji&&b.forceSinglePass===!1?(b.side=Cn,b.needsUpdate=!0,_a(b,D,z),b.side=cs,b.needsUpdate=!0,_a(b,D,z),b.side=ji):_a(b,D,z)}this.compile=function(b,D,W=null){W===null&&(W=b),V!==null&&V.renderStart(b,D,W),E=K.get(W),E.init(D),w.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),b!==W&&b.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),Gn=this.localClippingEnabled,Tt=Z.init(this.clippingPlanes,Gn),Tt===!0&&Z.setGlobalState(this.clippingPlanes,D),V!==null&&ue.render(E.state.shadowsArray,W,D);const z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const fe=G.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){const pe=fe[be];Yp(pe,W,D,G),z.add(pe)}else Yp(fe,W,D,G),z.add(fe)}),E=w.pop(),V!==null&&V.renderEnd(),z},this.compileAsync=function(b,D,W=null){const z=this.compile(b,D,W);return new Promise(G=>{function fe(){if(z.forEach(function(be){const Se=Ie.get(be).currentProgram;(Se===void 0||Se.isReady())&&z.delete(be)}),z.size===0){G(b);return}setTimeout(fe,10)}_t.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let gu=null;function Ey(b){gu&&gu(b)}function Kp(){Gr.stop()}function Zp(){Gr.start()}const Gr=new ly;Gr.setAnimationLoop(Ey),typeof self<"u"&&Gr.setContext(self),this.setAnimationLoop=function(b){gu=b,ne.setAnimationLoop(b),b===null?Gr.stop():Gr.start()},ne.addEventListener("sessionstart",Kp),ne.addEventListener("sessionend",Zp),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(b,D);const W=ne.enabled===!0&&ne.isPresenting===!0,z=L!==null&&(O===null||W)&&L.begin(R,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,O),E=K.get(b,w.length),E.init(D),E.state.textureUnits=Be.getTextureUnits(),w.push(E),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Wt.setFromArrayCamera(D):Ye.setFromProjectionMatrix(vt,fi,D.reversedDepth),Gn=this.localClippingEnabled,Tt=Z.init(this.clippingPlanes,Gn),A=he.get(b,v.length),A.init(),v.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&vu(be,D,-1/0,R.sortObjects)}vu(b,D,0,R.sortObjects),A.finish(),V!==null&&V.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(He,Pt),Vn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Vn&&Te.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&Z.beginShadows();const G=E.state.shadowsArray;if(ue.render(G,b,D),Tt===!0&&Z.endShadows(),(z&&L.hasRenderPass())===!1){const be=A.opaque,pe=A.transmissive;if(E.setupLights(),D.isArrayCamera){const Se=D.cameras;if(pe.length>0)for(let Pe=0,Oe=Se.length;Pe<Oe;Pe++){const Ke=Se[Pe];Qp(be,pe,b,Ke)}Vn&&Te.render(b);for(let Pe=0,Oe=Se.length;Pe<Oe;Pe++){const Ke=Se[Pe];Jp(A,b,Ke,Ke.viewport)}}else pe.length>0&&Qp(be,pe,b,D),Vn&&Te.render(b),Jp(A,b,D)}O!==null&&H===0&&(Be.updateMultisampleRenderTarget(O),Be.updateRenderTargetMipmap(O)),z&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),me.resetDefaultState(),F=-1,j=null,w.pop(),w.length>0?(E=w[w.length-1],Be.setTextureUnits(E.state.textureUnits),Tt===!0&&Z.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,V!==null&&V.renderEnd()};function vu(b,D,W,z){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const be=D.isArrayCamera?Wt:Ye;if(!b.frustumCulled||b.intersectsFrustum(be)){z&&Xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(vt);const pe=ee.update(b),Se=b.material;Se.visible&&A.push(b,pe,Se,W,Xt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){const be=D.isArrayCamera?Wt:Ye;if(!b.frustumCulled||b.intersectsFrustum(be)){const pe=ee.update(b),Se=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xt.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Xt.copy(pe.boundingSphere.center)),Xt.applyMatrix4(b.matrixWorld).applyMatrix4(vt)),Array.isArray(Se)){const Pe=pe.groups;for(let Oe=0,Ke=Pe.length;Oe<Ke;Oe++){const Ce=Pe[Oe],qe=Se[Ce.materialIndex];qe&&qe.visible&&A.push(b,pe,qe,W,Xt.z,Ce,D)}}else Se.visible&&A.push(b,pe,Se,W,Xt.z,null,D)}}}const fe=b.children;for(let be=0,pe=fe.length;be<pe;be++)vu(fe[be],D,W,z)}function Jp(b,D,W,z){const{opaque:G,transmissive:fe,transparent:be}=b;E.setupLightsView(W),Tt===!0&&Z.setGlobalState(R.clippingPlanes,W),z&&de.viewport(re.copy(z)),G.length>0&&Fo(G,D,W),fe.length>0&&Fo(fe,D,W),be.length>0&&Fo(be,D,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Qp(b,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const Ce=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Li(1,1,{generateMipmaps:!0,type:Ce?Ii:In,minFilter:ca,samples:Math.max(4,xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const fe=E.state.transmissionRenderTarget[z.id],be=z.viewport||re;fe.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),Se=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Y),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),Vn&&Te.render(W);const Oe=R.toneMapping;R.toneMapping=Zi;const Ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),Tt===!0&&Z.setGlobalState(R.clippingPlanes,z),Fo(b,W,z),Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let qe=0,bt=D.length;qe<bt;qe++){const ut=D[qe],{object:ct,geometry:en,material:Ae,group:un}=ut;if(Ae.side===ji&&ct.layers.test(z.layers)){const it=Ae.side;Ae.side=Cn,Ae.needsUpdate=!0,em(ct,W,z,en,Ae,un),Ae.side=it,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,Se,Pe),R.setClearColor(Y,ve),Ke!==void 0&&(z.viewport=Ke),R.toneMapping=Oe}function Fo(b,D,W){const z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,fe=b.length;G<fe;G++){const be=b[G],{object:pe,geometry:Se,group:Pe}=be;let Oe=be.material;Oe.allowOverride===!0&&z!==null&&(Oe=z),pe.layers.test(W.layers)&&em(pe,D,W,Se,Oe,Pe)}}function em(b,D,W,z,G,fe){V!==null&&G.isNodeMaterial&&V.setObject(b,G),b.onBeforeRender(R,D,W,z,G,fe),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,D,W,z,b,fe),G.transparent===!0&&G.side===ji&&G.forceSinglePass===!1?(G.side=Cn,G.needsUpdate=!0,R.renderBufferDirect(W,D,z,G,b,fe),G.side=cs,G.needsUpdate=!0,R.renderBufferDirect(W,D,z,G,b,fe),G.side=ji):R.renderBufferDirect(W,D,z,G,b,fe),b.onAfterRender(R,D,W,z,G,fe)}function tm(b){let D=0;for(const W of b)W.texture!==null&&D++;return D}function _a(b,D,W){D.isScene!==!0&&(D=Rn);const z=Ie.get(b),G=E.state.lights,fe=E.state.shadowsArray,be=G.state.version,pe=J.getParameters(b,G.state,fe,D,W,E.state.lightProbeGridArray),Se=J.getProgramCacheKey(pe);let Pe=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;const Oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=C.get(b.envMap||z.environment,Oe),z.envMapRotation=z.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",je),Pe=new Map,z.programs=Pe,z.programVariants=new Map);let Ke=Pe.get(Se);if(Ke!==void 0){if(z.currentProgram===Ke&&z.lightsStateVersion===be)return im(b,pe),Ke}else pe.uniforms=J.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,W,pe),b.onBeforeCompile(pe,R),Ke=J.acquireProgram(pe,Se),Pe.set(Se,Ke),z.uniforms=pe.uniforms;const Ce=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=Z.uniform),im(b,pe),z.needsLights=Ay(b),z.lightsStateVersion=be,z.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=tm(E.state.lightProbeGridArray),z.currentProgram=Ke,z.uniformsList=null,Ke}function wy(b,D,W,z,G){const fe=Ie.get(b),be=fe.currentProgram.id+","+z+","+G;let pe=fe.programVariants.get(be);return pe===void 0?(pe=_a(b,D,W),fe.programVariants.set(be,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),pe}function nm(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=ac.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function im(b,D){const W=Ie.get(b);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Ty(b,D,W,z,G){D.isScene!==!0&&(D=Rn),Be.resetTextureUnits();const fe=D.fog,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,pe=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ze.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Pe=C.get(z.envMap||be,Se),Oe=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ke=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color;let ut=Zi;z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ut=R.toneMapping);const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,en=ct!==void 0?ct.length:0,Ae=Ie.get(z),un=E.state.lights;if(Tt===!0&&(Gn===!0||b!==j)){const ht=b===j&&z.id===F;Z.setState(z,b,ht)}let it=!1,Vr=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==un.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==Pe||z.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==Oe||Ae.vertexTangents!==Ke||Ae.morphTargets!==Ce||Ae.morphNormals!==qe||Ae.morphColors!==bt||Ae.morphTargetsCount!==en||Ae.numLightProbeGrids!==tm(E.state.lightProbeGridArray)?it=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==ut)&&(Vr=!0):(it=!0,Ae.__version=z.version);let tn=Ae.currentProgram;(it===!0||Vr===!0)&&(tn=Vr===!0?wy(z,D,G,pe,ut):_a(z,D,G),V&&z.isNodeMaterial&&V.onUpdateProgram(z,tn,Ae));let Bo=!1,lr=!1,jr=!1;const Qe=tn.getUniforms(),Gt=Ae.uniforms;if(de.useProgram(tn.program)&&(Bo=!0,lr=!0,jr=!0),z.id!==F&&(F=z.id,lr=!0),Bo||j!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Qe.setValue(U,"projectionMatrix",b.projectionMatrix),Qe.setValue(U,"viewMatrix",b.matrixWorldInverse);const kt=Qe.map.cameraPosition;kt!==void 0&&kt.setValue(U,ti.setFromMatrixPosition(b.matrixWorld)),xt.logarithmicDepthBuffer&&Qe.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Qe.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,lr=!0,jr=!0)}if(Ae.needsLights&&(un.state.sunShadowMap.length>0&&Qe.setValue(U,"sunShadowMap",un.state.sunShadowMap,Be),un.state.directionalShadowMap.length>0&&Qe.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,Be),un.state.spotShadowMap.length>0&&Qe.setValue(U,"spotShadowMap",un.state.spotShadowMap,Be),un.state.pointShadowMap.length>0&&Qe.setValue(U,"pointShadowMap",un.state.pointShadowMap,Be)),G.isSkinnedMesh){Qe.setOptional(U,G,"bindMatrix"),Qe.setOptional(U,G,"bindMatrixInverse");const ht=G.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Qe.setValue(U,"boneTexture",ht.boneTexture,Be))}G.isBatchedMesh&&(Qe.setOptional(U,G,"batchingTexture"),Qe.setValue(U,"batchingTexture",G._matricesTexture,Be),Qe.setOptional(U,G,"batchingIdTexture"),Qe.setValue(U,"batchingIdTexture",G._indirectTexture,Be),Qe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qe.setValue(U,"batchingColorTexture",G._colorsTexture,Be));const ii=W.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&P.update(G,W,tn),(lr||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,Qe.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Gt.envMapIntensity.value=D.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=mN()),lr){if(Qe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&by(Gt,jr),fe&&z.fog===!0&&le.refreshFogUniforms(Gt,fe),le.refreshMaterialUniforms(Gt,z,ye,Ne,E.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const ht=M;let kt=0;for(const xi of E.state.lightProbeGridArray)xi.texture!==null&&(ht.textures[kt]=xi.texture,ht.min[kt]=xi.boundingBox.min,ht.max[kt]=xi.boundingBox.max,ht.resolution[kt]=xi.resolution,ht.intensity[kt]=xi.intensity,kt++);for(const xi in ht)ht[xi].length=kt;Gt.probesSH.value=ht.textures,Gt.probesMin.value=ht.min,Gt.probesMax.value=ht.max,Gt.probesResolution.value=ht.resolution,Gt.probesIntensity.value=ht.intensity}ac.upload(U,nm(Ae),Gt,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ac.upload(U,nm(Ae),Gt,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Qe.setValue(U,"center",G.center),Qe.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qe.setValue(U,"normalMatrix",G.normalMatrix),Qe.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const ht=z.uniformsGroups;for(let kt=0,xi=ht.length;kt<xi;kt++){const sm=ht[kt];_e.update(sm,tn),_e.bind(sm,tn)}}return tn}function by(b,D){b.ambientLightColor.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Ay(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,D,W){const z=Ie.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ie.get(b.texture).__webglTexture=D,Ie.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){const W=Ie.get(b);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,W=0){O=b,Q=D,H=W;let z=null,G=!1,fe=!1;if(b){const pe=Ie.get(b);if(pe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),re.copy(b.viewport),ce.copy(b.scissor),Ge=b.scissorTest,de.viewport(re),de.scissor(ce),de.setScissorTest(Ge),F=-1;return}else if(pe.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(pe.__hasExternalTextures)Be.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Oe=b.depthTexture;if(pe.__boundDepthTexture!==Oe){if(Oe!==null&&Ie.has(Oe)&&(b.width!==Oe.image.width||b.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}const Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(fe=!0);const Pe=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[D])?z=Pe[D][W]:z=Pe[D],G=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?z=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?z=Pe[W]:z=Pe,re.copy(b.viewport),ce.copy(b.scissor),Ge=b.scissorTest}else re.copy(De).multiplyScalar(ye).round(),ce.copy(at).multiplyScalar(ye).round(),Ge=gt;if(W!==0&&(z=I),de.bindFramebuffer(U.FRAMEBUFFER,z)&&de.drawBuffers(b,z),de.viewport(re),de.scissor(ce),de.setScissorTest(Ge),G){const pe=Ie.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,pe.__webglTexture,W)}else if(fe){const pe=D;for(let Se=0;Se<b.textures.length;Se++){const Pe=Ie.get(b.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Pe.__webglTexture,W,pe)}}else if(b!==null&&W!==0){const pe=Ie.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,W)}F=-1};function rm(b){const D=Ie.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=xt.textureFormatReadable(b.format),D.__typeReadable=xt.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,W,z,G,fe,be,pe=0){if(!(b&&b.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Array.isArray(Se)&&(Se=Se[0]),Se){const Pe=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Se);try{const Oe=b.textures[pe],Ke=Oe.format,Ce=Oe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);const qe=rm(Oe);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-z&&W>=0&&W<=b.height-G&&U.readPixels(D,W,z,G,oe.convert(Ke),oe.convert(Ce),fe)}finally{de.bindFramebuffer(U.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,D,W,z,G,fe,be,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be]),Array.isArray(Se)&&(Se=Se[0]),Se)if(D>=0&&D<=b.width-z&&W>=0&&W<=b.height-G){const Pe=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Se);const Oe=b.textures[pe],Ke=Oe.format,Ce=Oe.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);const qe=rm(Oe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(D,W,z,G,oe.convert(Ke),oe.convert(Ce),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(U.READ_FRAMEBUFFER,Pe);const ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $w(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,W=0){const z=Math.pow(2,-W),G=Math.floor(b.image.width*z),fe=Math.floor(b.image.height*z),be=D!==null?D.x:0,pe=D!==null?D.y:0;Be.setTexture2D(b,0),de.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,be,pe,G,fe),de.unbindTexture()},this.copyTextureToTexture=function(b,D,W=null,z=null,G=0,fe=0){let be,pe,Se,Pe,Oe,Ke,Ce,qe,bt;const ut=b.isCompressedTexture?b.mipmaps[fe]:b.image;if(W!==null)be=W.max.x-W.min.x,pe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,Oe=W.min.y,Ke=W.isBox3?W.min.z:0;else{const Qe=Math.pow(2,-G);be=Math.floor(b.width*Qe),pe=Math.floor(b.height*Qe),b.isDataArrayTexture?Se=ut.depth:b.isData3DTexture?Se=Math.floor(ut.depth*Qe):Se=1,Pe=0,Oe=0,Ke=0}z!==null?(Ce=z.x,qe=z.y,bt=z.z):(Ce=0,qe=0,bt=0);const ct=oe.convert(D.format),en=oe.convert(D.type);let Ae;D.isData3DTexture?(Be.setTexture3D(D,0),Ae=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Be.setTexture2DArray(D,0),Ae=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(D,0),Ae=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const un=de.getParameter(U.UNPACK_ROW_LENGTH),it=de.getParameter(U.UNPACK_IMAGE_HEIGHT),Vr=de.getParameter(U.UNPACK_SKIP_PIXELS),tn=de.getParameter(U.UNPACK_SKIP_ROWS),Bo=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),de.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),de.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);const lr=b.isDataArrayTexture||b.isData3DTexture,jr=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const Qe=Ie.get(b),Gt=Ie.get(D),ii=Ie.get(Qe.__renderTarget),ht=Ie.get(Gt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,ii.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let kt=0;kt<Se;kt++)lr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,G,Ke+kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(D).__webglTexture,fe,bt+kt)),U.blitFramebuffer(Pe,Oe,Pe+be,Oe+pe,Ce,qe,Ce+be,qe+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ie.has(b)){const Qe=Ie.get(b),Gt=Ie.get(D);de.bindFramebuffer(U.READ_FRAMEBUFFER,q),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let ii=0;ii<Se;ii++)lr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,G,Ke+ii):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,G),jr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,fe,bt+ii):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,fe),G!==0?U.blitFramebuffer(Pe,Oe,Pe+be,Oe+pe,Ce,qe,Ce+be,qe+pe,U.COLOR_BUFFER_BIT,U.NEAREST):jr?U.copyTexSubImage3D(Ae,fe,Ce,qe,bt+ii,Pe,Oe,be,pe):U.copyTexSubImage2D(Ae,fe,Ce,qe,Pe,Oe,be,pe);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else jr?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ae,fe,Ce,qe,bt,be,pe,Se,ct,en,ut.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,fe,Ce,qe,bt,ut.width,ut.height,Se,ct,ut.data):U.texSubImage3D(Ae,fe,Ce,qe,bt,be,pe,Se,ct,en,ut):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Ce,qe,be,pe,ct,en,ut.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Ce,qe,ut.width,ut.height,ct,ut.data):U.texSubImage2D(U.TEXTURE_2D,fe,Ce,qe,be,pe,ct,en,ut);de.pixelStorei(U.UNPACK_ROW_LENGTH,un),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,it),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Vr),de.pixelStorei(U.UNPACK_SKIP_ROWS,tn),de.pixelStorei(U.UNPACK_SKIP_IMAGES,Bo),fe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),de.unbindTexture()},this.initRenderTarget=function(b){Ie.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){Q=0,H=0,O=null,de.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ze._getUnpackColorSpace()}}const H0={type:"change"},Vp={type:"start"},yy={type:"end"},Ul=new ko,G0=new Vi,vN=Math.cos(70*zc.DEG2RAD),Ot=new N,xn=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ad=1e-6;class _N extends _b{constructor(e,n=null){super(e,n),this.state=rt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Zn,this._lastTargetPosition=new N,this._quat=new Zn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new v0,this._sphericalDelta=new v0,this._scale=1,this._panOffset=new N,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new N,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yN.bind(this),this._onPointerDown=xN.bind(this),this._onPointerUp=SN.bind(this),this._onContextMenu=CN.bind(this),this._onMouseWheel=wN.bind(this),this._onKeyDown=TN.bind(this),this._onTouchStart=bN.bind(this),this._onTouchMove=AN.bind(this),this._onMouseDown=MN.bind(this),this._onMouseMove=EN.bind(this),this._interceptControlDown=RN.bind(this),this._interceptControlUp=NN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(H0),this.update(),this.state=rt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Ot.copy(n).sub(this.target),Ot.applyQuaternion(this._quat),this._spherical.setFromVector3(Ot),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),r<-Math.PI?r+=xn:r>Math.PI&&(r-=xn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ot.setFromSpherical(this._spherical),Ot.applyQuaternion(this._quatInverse),n.copy(this.target).add(Ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ot.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ul.origin.copy(this.object.position),Ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ul.direction))<vN?this.object.lookAt(this.target):(G0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ul.intersectPlane(G0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ad||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ad||this._lastTargetPosition.distanceToSquared(this.target)>Ad?(this.dispatchEvent(H0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Ot.setFromMatrixColumn(n,0),Ot.multiplyScalar(-e),this._panOffset.add(Ot)}_panUp(e,n){this.screenSpacePanning===!0?Ot.setFromMatrixColumn(n,1):(Ot.setFromMatrixColumn(n,0),Ot.crossVectors(this.object.up,Ot)),Ot.multiplyScalar(e),this._panOffset.add(Ot)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ot.copy(r).sub(this.target);let s=Ot.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/n.clientHeight),this._rotateUp(xn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/n.clientHeight),this._rotateUp(xn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ee,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xN(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yN(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function SN(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yy),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function MN(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=rt.DOLLY;break;case Qs.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}break;case Qs.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Vp)}function EN(t){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function wN(t){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(t.preventDefault(),this.dispatchEvent(Vp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(yy))}function TN(t){this.enabled!==!1&&this._handleKeyDown(t)}function bN(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(t),this.state=rt.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(t),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=rt.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Vp)}function AN(t){switch(this._trackPointer(t),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=rt.NONE}}function CN(t){this.enabled!==!1&&t.preventDefault()}function RN(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NN(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const V0=new Ui,kl=new N;class Sy extends ub{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Et(e,3)),this.setAttribute("uv",new Et(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=this.attributes.instanceStart;if(i!==void 0&&i.count===n.length/6)i.data.array=n,i.data.needsUpdate=!0;else{const r=new gf(n,6,1);this.setAttribute("instanceStart",new Mr(r,3,0)),this.setAttribute("instanceEnd",new Mr(r,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===n.length/6)i.data.array=n,i.data.needsUpdate=!0;else{const r=new gf(n,6,1);this.setAttribute("instanceColorStart",new Mr(r,3,0)),this.setAttribute("instanceColorEnd",new Mr(r,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new eb(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),V0.setFromBufferAttribute(n),this.boundingBox.union(V0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)kl.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kl)),kl.fromBufferAttribute(n,s),r=Math.max(r,i.distanceToSquared(kl));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ee},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Mn.line={uniforms:zp.merge([ge.common,ge.fog,ge.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class jp extends Ur{constructor(e){super({type:"LineMaterial",uniforms:zp.clone(Mn.line.uniforms),vertexShader:Mn.line.vertexShader,fragmentShader:Mn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Cd=new st,j0=new N,W0=new N,qt=new st,$t=new st,wi=new st,Rd=new N,Nd=new Xe,Kt=new vb,X0=new N,Ol=new Ui,Fl=new ar,Ti=new st;let Ci,is;function q0(t,e,n){return Ti.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),Ti.multiplyScalar(1/Ti.w),Ti.x=is/n.width,Ti.y=is/n.height,Ti.applyMatrix4(t.projectionMatrixInverse),Ti.multiplyScalar(1/Ti.w),Math.abs(Math.max(Ti.x,Ti.y))}function PN(t,e){const n=t.matrixWorld,i=t.geometry,r=i.attributes.instanceStart,s=i.attributes.instanceEnd,a=Math.min(i.instanceCount,r.count);for(let o=0,l=a;o<l;o++){Kt.start.fromBufferAttribute(r,o),Kt.end.fromBufferAttribute(s,o),Kt.applyMatrix4(n);const c=new N,d=new N;Ci.distanceSqToSegment(Kt.start,Kt.end,d,c),d.distanceTo(c)<is*.5&&e.push({point:d,pointOnLine:c,distance:Ci.origin.distanceTo(d),object:t,face:null,faceIndex:o,uv:null,uv1:null})}}function LN(t,e,n){const i=e.projectionMatrix,s=t.material.resolution,a=t.matrixWorld,o=t.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,d=Math.min(o.instanceCount,l.count),f=-e.near;Ci.at(1,wi),wi.w=1,wi.applyMatrix4(e.matrixWorldInverse),wi.applyMatrix4(i),wi.multiplyScalar(1/wi.w),wi.x*=s.x/2,wi.y*=s.y/2,wi.z=0,Rd.copy(wi),Nd.multiplyMatrices(e.matrixWorldInverse,a);for(let h=0,g=d;h<g;h++){if(qt.fromBufferAttribute(l,h),$t.fromBufferAttribute(c,h),qt.w=1,$t.w=1,qt.applyMatrix4(Nd),$t.applyMatrix4(Nd),qt.z>f&&$t.z>f)continue;if(qt.z>f){const y=qt.z-$t.z,M=(qt.z-f)/y;qt.lerp($t,M)}else if($t.z>f){const y=$t.z-qt.z,M=($t.z-f)/y;$t.lerp(qt,M)}qt.applyMatrix4(i),$t.applyMatrix4(i),qt.multiplyScalar(1/qt.w),$t.multiplyScalar(1/$t.w),qt.x*=s.x/2,qt.y*=s.y/2,$t.x*=s.x/2,$t.y*=s.y/2,Kt.start.copy(qt),Kt.start.z=0,Kt.end.copy($t),Kt.end.z=0;const S=Kt.closestPointToPointParameter(Rd,!0);Kt.at(S,X0);const x=zc.lerp(qt.z,$t.z,S),p=x>=-1&&x<=1,m=Rd.distanceTo(X0)<is*.5;if(p&&m){Kt.start.fromBufferAttribute(l,h),Kt.end.fromBufferAttribute(c,h),Kt.start.applyMatrix4(a),Kt.end.applyMatrix4(a);const y=new N,M=new N;Ci.distanceSqToSegment(Kt.start,Kt.end,M,y),n.push({point:M,pointOnLine:y,distance:Ci.origin.distanceTo(M),object:t,face:null,faceIndex:h,uv:null,uv1:null})}}}class DN extends Fn{constructor(e=new Sy,n=new jp({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*n.count);for(let a=0,o=0,l=n.count;a<l;a++,o+=2)j0.fromBufferAttribute(n,a),W0.fromBufferAttribute(i,a),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+j0.distanceTo(W0);const s=e.attributes.instanceDistanceStart;if(s!==void 0&&s.count===n.count)s.data.array=r,s.data.needsUpdate=!0;else{const a=new gf(r,2,1);e.setAttribute("instanceDistanceStart",new Mr(a,1,0)),e.setAttribute("instanceDistanceEnd",new Mr(a,1,1))}return this}raycast(e,n){const i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ci=e.ray;const a=this.matrixWorld,o=this.geometry,l=this.material;is=l.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Fl.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=is*.5;else{const f=Math.max(r.near,Fl.distanceToPoint(Ci.origin));c=q0(r,f,l.resolution)}if(Fl.radius+=c,Ci.intersectsSphere(Fl)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ol.copy(o.boundingBox).applyMatrix4(a);let d;if(i)d=is*.5;else{const f=Math.max(r.near,Ol.distanceToPoint(Ci.origin));d=q0(r,f,l.resolution)}Ol.expandByScalar(d),Ci.intersectsBox(Ol)!==!1&&(i?PN(this,n):LN(this,r,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(Cd),this.material.uniforms.resolution.value.set(Cd.z,Cd.w))}}class My extends Sy{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,i=new Float32Array(2*n);for(let r=0;r<n;r+=3)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];return super.setPositions(i),this}setColors(e){const n=e.length-3,i=new Float32Array(2*n);for(let r=0;r<n;r+=3)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];return super.setColors(i),this}setFromPoints(e){const n=e.length-1,i=new Float32Array(6*n);for(let r=0;r<n;r++)i[6*r]=e[r].x,i[6*r+1]=e[r].y,i[6*r+2]=e[r].z||0,i[6*r+3]=e[r+1].x,i[6*r+4]=e[r+1].y,i[6*r+5]=e[r+1].z||0;return super.setPositions(i),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}class $0 extends DN{constructor(e=new My,n=new jp({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}class Bl extends gn{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Ee(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(n){n.element&&n.element instanceof n.element.ownerDocument.defaultView.Element&&n.element.parentNode!==null&&n.element.remove()})})}copy(e,n){return super.copy(e,n),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}}const Ps=new N,Y0=new Xe,K0=new Xe,Z0=new N,J0=new N;class IN{constructor(e={}){const n=this;let i,r,s,a;const o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:r}},this.render=function(_,S){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Y0.copy(S.matrixWorldInverse),K0.multiplyMatrices(S.projectionMatrix,Y0),d(_,_,S),this.sortObjects&&g(_)},this.setSize=function(_,S){i=_,r=S,s=i/2,a=r/2,l.style.width=_+"px",l.style.height=S+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let S=0,x=_.children.length;S<x;S++)c(_.children[S])}function d(_,S,x){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){Ps.setFromMatrixPosition(_.matrixWorld),Ps.applyMatrix4(K0);const p=Ps.z>=-1&&Ps.z<=1&&_.layers.test(x.layers)===!0,m=_.element;if(m.style.display=p===!0?"":"none",p===!0){_.onBeforeRender(n,S,x);const M=100*_.center.x,A=100*_.center.y;m.style.transformOrigin=`${M}% ${A}%`;const E=-_.rotation2D,v=Ps.x*s+s,w=-Ps.y*a+a;m.style.transform=`translate(${-M}%, ${-A}%) translate(${v}px, ${w}px) rotate(${E}rad)`,m.parentNode!==l&&l.appendChild(m),_.onAfterRender(n,S,x)}const y={distanceToCameraSquared:f(x,_)};o.objects.set(_,y)}for(let p=0,m=_.children.length;p<m;p++)d(_.children[p],S,x)}function f(_,S){return Z0.setFromMatrixPosition(_.matrixWorld),J0.setFromMatrixPosition(S.matrixWorld),Z0.distanceToSquared(J0)}function h(_){const S=[];return _.traverseVisible(function(x){x.isCSS2DObject&&S.push(x)}),S}function g(_){const S=h(_).sort(function(p,m){if(p.renderOrder!==m.renderOrder)return m.renderOrder-p.renderOrder;const y=o.objects.get(p).distanceToCameraSquared,M=o.objects.get(m).distanceToCameraSquared;return y-M}),x=S.length;for(let p=0,m=S.length;p<m;p++)S[p].element.style.zIndex=x-p}}}const yn={makkah:new Le("#e3b766"),madinah:new Le("#4fc3b0"),rope:new Le("#a08c66"),spark:new Le("#a9cfff"),verified:new Le("#f3d58f"),unverified:new Le("#8f8a7a"),hadith:new Le("#a9cfff"),bg:new Le("#0a1420")},Pd=46,Ld=7.2,UN=2.25,Dd=1400,kN=.066,ON=.044,FN=.17,BN=.5,zN=.88;function Q0(t){let e=2166136261;for(let n=0;n<t.length;n++)e=Math.imul(e^t.charCodeAt(n),16777619);return(e>>>0)%3600/3600*Math.PI*2}class HN{constructor(e,n,i,r){this.host=e,this.ev=r,this.scene=new wT,this.seg=new Map,this.beads=null,this.beadSurah=0,this.sparksMesh=null,this.sparkThreads=null,this.sparks=[],this.sparkPos=[],this.linkGroup=new Ha,this.surahLabels=new Map,this.raycaster=new pb,this.pointer=new Ee(-10,-10),this.pointerPx={x:0,y:0},this.hovered=null,this.selected={s:null,a:null},this.highlight=null,this.linkTargets=new Set,this.sparkScale=1,this.ayahPin=null,this.sparkFilter=null,this.layers={sunnah:!0,links:!0},this.anim=null,this.raf=0,this.lastInteraction=performance.now(),this.disposed=!1,this.timer=new hb,this.downAt={x:0,y:0},this.onResize=()=>{const d=this.host.clientWidth,f=this.host.clientHeight;!d||!f||(this.camera.aspect=d/f,this.camera.updateProjectionMatrix(),this.renderer.setSize(d,f),this.labels.setSize(d,f),this.linkGroup.children.forEach(h=>{h instanceof $0&&h.material.resolution.set(d,f)}))},this.onMove=d=>{const f=this.renderer.domElement.getBoundingClientRect();this.pointer.set((d.clientX-f.left)/f.width*2-1,-((d.clientY-f.top)/f.height)*2+1),this.pointerPx={x:d.clientX,y:d.clientY},this.pick()},this.onLeave=()=>{this.pointer.set(-10,-10),this.setHovered(null)},this.onDown=d=>{this.downAt={x:d.clientX,y:d.clientY}},this.onUp=d=>{if(Math.hypot(d.clientX-this.downAt.x,d.clientY-this.downAt.y)>6)return;const f=this.pick();if(f){if(f.kind==="surah")this.ev.clickSurah(f.id);else if(f.kind==="ayah")this.ev.clickAyah(this.beadSurah,f.id);else if(f.kind==="spark"){const h=this.sparks[f.id];this.ev.clickSpark(h[0],h[1],h[2])}}},this.loop=()=>{if(this.disposed||(this.raf=requestAnimationFrame(this.loop),document.hidden))return;const d=performance.now();if(this.anim){const g=Math.min(1,(d-this.anim.t0)/this.anim.dur),_=g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2;this.camera.position.lerpVectors(this.anim.from,this.anim.to,_),this.controls.target.lerpVectors(this.anim.tFrom,this.anim.tTo,_),g>=1&&(this.anim=null)}!this.controls.autoRotate&&this.selected.s==null&&d-this.lastInteraction>25e3&&(this.controls.autoRotate=!0),this.timer.update();const f=zc.clamp(this.camera.position.distanceTo(this.controls.target)/48,.2,1);Math.abs(f-this.sparkScale)>.04&&(this.sparkScale=f,this.applyVisibility());const h=this.timer.getElapsed();this.sparksMesh&&(this.sparksMesh.material.opacity=.75+.2*Math.sin(h*1.7)),this.controls.update(),this.updateLabels(),this.renderer.render(this.scene,this.camera),this.labels.render(this.scene,this.camera)},this.surahs=n,this.byOrder=[...n].sort((d,f)=>d.order-f.order);const s=e.clientWidth,a=e.clientHeight;this.renderer=new gN({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(s,a),this.renderer.outputColorSpace=Dn,this.renderer.toneMapping=Sp,e.appendChild(this.renderer.domElement),this.labels=new IN,this.labels.setSize(s,a),this.labels.domElement.className="scene-labels",e.appendChild(this.labels.domElement),this.camera=new hi(42,s/a,.1,400),this.camera.position.copy(this.overviewPos()),this.controls=new _N(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=3,this.controls.maxDistance=120,this.controls.autoRotate=!0,this.controls.autoRotateSpeed=.35,this.controls.addEventListener("start",()=>{this.lastInteraction=performance.now(),this.controls.autoRotate=!1,this.anim=null}),this.scene.fog=new Ip(yn.bg.getHex(),.009),this.scene.add(new cb(16777215,.55));const o=new p0(16774109,1.6);o.position.set(20,30,25),this.scene.add(o);const l=new p0(7317759,.7);l.position.set(-25,-10,-20),this.scene.add(l),this.buildPath(),this.buildRope(),this.buildPearls(),this.buildMarkers(i),this.buildDust(),this.scene.add(this.linkGroup);const c=this.renderer.domElement;c.addEventListener("pointermove",this.onMove),c.addEventListener("pointerdown",this.onDown),c.addEventListener("pointerup",this.onUp),c.addEventListener("pointerleave",this.onLeave),this.resizer=new ResizeObserver(()=>this.onResize()),this.resizer.observe(e),this.loop()}buildPath(){const e=[];for(let a=0;a<=240;a++){const o=a/240,l=o*UN*Math.PI*2,c=Ld*(.92+.08*Math.sin(o*Math.PI));e.push(new N(Math.cos(l)*c,-Pd/2+o*Pd,Math.sin(l)*c))}this.path=new mf(e,!1,"centripetal"),this.frames=this.path.computeFrenetFrames(Dd,!1);const n=2.2,i=this.byOrder.map(a=>Math.sqrt(a.ayahs)+n),r=i.reduce((a,o)=>a+o,0);let s=0;this.byOrder.forEach((a,o)=>{const l=(s+n/2)/r;s+=i[o];const c=(s-n/2)/r;this.seg.set(a.n,{u0:l,u1:c,r:FN+BN*Math.sqrt(a.ayahs/286)})})}frameAt(e){const n=Math.min(Dd,Math.max(0,Math.round(e*Dd)));return{t:this.frames.tangents[n],n:this.frames.normals[n],b:this.frames.binormals[n]}}ayahPoint(e,n){const i=this.seg.get(e),r=this.surahs[e-1],s=n==null?(i.u0+i.u1)/2:i.u0+(n-.5)/r.ayahs*(i.u1-i.u0);return this.path.getPointAt(s)}beadPoint(e,n){const i=this.seg.get(e),r=this.surahs[e-1].ayahs,s=i.u0+(n-.5)/r*(i.u1-i.u0),a=this.path.getPointAt(s),o=this.frameAt(s),l=Math.max(1,r/14),c=(n-.5)/r*l*Math.PI*2,d=.42;return a.add(o.n.clone().multiplyScalar(Math.cos(c)*d)).add(o.b.clone().multiplyScalar(Math.sin(c)*d))}buildRope(){const e=[[],[],[]],r=kN;for(let a=0;a<=4200;a++){const o=a/4200,l=this.path.getPointAt(o),c=this.frameAt(o);for(let d=0;d<3;d++){const f=o*290*Math.PI*2+d*Math.PI*2/3;e[d].push(l.clone().add(c.n.clone().multiplyScalar(Math.cos(f)*r)).add(c.b.clone().multiplyScalar(Math.sin(f)*r)))}}const s=this.ropeMat=new Md({color:yn.rope,roughness:.75,metalness:.05,emissive:new Le("#3a2f1c"),emissiveIntensity:.35});for(const a of e){const o=new mf(a);this.scene.add(new Fn(new Bp(o,4200,ON,6,!1),s))}}buildPearls(){const e=new Xs(1,28,20),n=new Md({roughness:.25,metalness:.15,emissive:16777215,emissiveIntensity:0});n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("vec3 totalEmissiveRadiance = emissive;","vec3 totalEmissiveRadiance = vColor.rgb * 0.38;")},this.pearls=new vd(e,n,this.surahs.length),this.surahs.forEach((i,r)=>{const s=this.seg.get(i.n),a=new Xe().compose(this.ayahPoint(i.n,null),new Zn,new N(s.r,s.r,s.r));this.pearls.setMatrixAt(r,a),this.pearls.setColorAt(r,i.place==="makkah"?yn.makkah:yn.madinah);const o=document.createElement("div");o.className=`surah-label ${i.place}`,o.innerHTML=`<span class="sl-name">${i.name}</span><span class="sl-order">${i.order.toLocaleString("ar-EG")}</span>`;const l=new Bl(o);l.position.copy(this.ayahPoint(i.n,null)).add(new N(0,s.r+.45,0)),l.visible=!1,this.surahLabels.set(i.n,l),this.scene.add(l)}),this.pearls.instanceMatrix.needsUpdate=!0,this.scene.add(this.pearls)}buildMarkers(e){const n=(s,a,o)=>{const l=document.createElement("div");l.className=`marker-label ${o}`,l.textContent=a;const c=new Bl(l);c.position.copy(this.path.getPointAt(s)).add(new N(0,-1.4,0)),this.scene.add(c)},i=this.seg.get(this.byOrder[0].n),r=this.seg.get(this.byOrder[this.byOrder.length-1].n);if(n(Math.max(0,i.u0-.004),"بداية ترتيب النزول","start"),n(Math.min(1,r.u1+.004),"نهاية ترتيب النزول","end"),e){const s=this.seg.get(this.byOrder[e-2].n),a=this.seg.get(this.byOrder[e-1].n),o=(s.u1+a.u0)/2,l=this.frameAt(o),c=new Fn(new Fp(1.05,.025,8,64),new sc({color:"#ffffff",transparent:!0,opacity:.55}));c.position.copy(this.path.getPointAt(o)),c.lookAt(c.position.clone().add(l.t)),this.scene.add(c);const d=document.createElement("div");d.className="marker-label hijra",d.innerHTML="الهجرة<small>المكي ⟵ ⟶ المدني</small>";const f=new Bl(d);f.position.copy(c.position).add(new N(0,-1.9,0)),this.scene.add(f)}}buildDust(){const n=new Float32Array(2700);let i=7;const r=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<900;a++){const o=18+r()*70,l=r()*Math.PI*2,c=(r()-.5)*110;n.set([Math.cos(l)*o,c,Math.sin(l)*o],a*3)}const s=new cn;s.setAttribute("position",new vi(n,3)),this.scene.add(new FT(s,new Qx({color:"#7f9cc0",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.5})))}setSparks(e){this.sparks=e,this.sparksMesh&&(this.scene.remove(this.sparksMesh),this.sparksMesh.geometry.dispose()),this.sparkThreads&&(this.scene.remove(this.sparkThreads),this.sparkThreads.geometry.dispose());const n=new Xs(.075,10,8),i=new sc({color:yn.spark,transparent:!0,opacity:.95});this.sparksMesh=new vd(n,i,e.length);const r=new Float32Array(e.length*6);this.sparkPos=e.map(([a,o,l],c)=>{const d=this.ayahPoint(o,l),f=this.seg.get(o),h=(f.u0+f.u1)/2,g=this.frameAt(h),_=Q0(a+l),S=1.3+Q0(a)/(Math.PI*2)*1.1,x=d.clone().add(g.n.clone().multiplyScalar(Math.cos(_)*S)).add(g.b.clone().multiplyScalar(Math.sin(_)*S));return this.sparksMesh.setMatrixAt(c,new Xe().makeTranslation(x.x,x.y,x.z)),r.set([d.x,d.y,d.z,x.x,x.y,x.z],c*6),x});const s=new cn;s.setAttribute("position",new vi(r,3)),this.sparkThreads=new OT(s,new Jx({color:yn.spark,transparent:!0,opacity:.13})),this.scene.add(this.sparkThreads,this.sparksMesh),this.applyVisibility()}setLayers(e){this.layers=e,this.applyVisibility()}setHighlight(e,n){this.highlight=e,this.sparkFilter=n,this.recolorPearls(),this.applyVisibility()}setSelection(e,n){const i=e!==this.selected.s;if(this.selected={s:e,a:n},i&&this.buildBeads(e),this.updateBeadColors(),this.recolorPearls(),this.surahLabels.forEach((r,s)=>r.element.classList.toggle("selected",s===e)),this.ayahPin&&(this.scene.remove(this.ayahPin),this.ayahPin.element.remove(),this.ayahPin=null),e!=null&&n!=null){const r=document.createElement("div");r.className="ayah-pin",r.textContent=`${this.surahs[e-1].name} ${n.toLocaleString("ar-EG")}`,this.ayahPin=new Bl(r),this.ayahPin.position.copy(this.beadPoint(e,n)).add(new N(0,.55,0)),this.scene.add(this.ayahPin)}}setLinks(e){this.linkGroup.children.forEach(n=>{var r,s;const i=n;(r=i.geometry)==null||r.dispose(),(s=i.material)==null||s.dispose()}),this.linkGroup.clear(),this.linkTargets=new Set(e.flatMap(n=>"hadith"in n.to||n.to.s===n.from.s?[]:[n.to.s]));for(const n of e){const i=n.from.a===0?this.ayahPoint(n.from.s,null):this.selected.s===n.from.s?this.beadPoint(n.from.s,n.from.a):this.ayahPoint(n.from.s,n.from.a);let r;if("hadith"in n.to){const g=n.to.hadith,_=this.sparks.findIndex(([S,x,p,m])=>S===g&&x===n.from.s&&p<=n.from.a&&n.from.a<=m);if(_<0)continue;r=this.sparkPos[_]}else r=this.ayahPoint(n.to.s,n.to.a===0?null:n.to.a);const s=i.clone().add(r).multiplyScalar(.5),a=new N(s.x,0,s.z).normalize().multiplyScalar(Math.min(14,3+i.distanceTo(r)*.45)),o=s.clone().add(a).add(new N(0,.15*i.distanceTo(r),0)),l=new Op(i,o,r),c=n.kind==="verified"?yn.verified:n.kind==="hadith"?yn.hadith:yn.unverified,d=new My;d.setPositions(l.getPoints(64).flatMap(g=>[g.x,g.y,g.z]));const f=new jp({color:c,linewidth:n.kind==="unverified"?1:1.6,transparent:!0,opacity:n.kind==="unverified"?.4:.85,worldUnits:!1,depthWrite:!1});f.resolution.set(this.host.clientWidth,this.host.clientHeight);const h=new $0(d,f);if(h.userData.kind=n.kind,this.linkGroup.add(h),!("hadith"in n.to)){const g=new Fn(new Xs(.09,12,10),new sc({color:c}));g.userData.kind=n.kind,g.position.copy(r),this.linkGroup.add(g)}}this.recolorPearls(),this.applyVisibility()}flyTo(e,n,i){const r=n==null?this.ayahPoint(e,null):this.beadPoint(e,n),s=new N(r.x,0,r.z).normalize(),a=i??(n==null?22:12),o=r.clone().add(s.multiplyScalar(a)).add(new N(0,a*.22,0));this.animate(o,r,1100)}overviewPos(){const e=zc.degToRad(this.camera?this.camera.fov/2:21),n=this.camera?this.camera.aspect:1.6,i=(Pd/2+3.5)/Math.tan(e),r=(Ld+3)/(Math.tan(e)*n),s=Math.max(i,r)+Ld;return new N(0,3,s)}overview(){this.animate(this.overviewPos(),new N(0,0,0),1200),this.lastInteraction=performance.now()-1e4}zoom(e){const n=this.camera.position.clone().sub(this.controls.target);this.animate(this.controls.target.clone().add(n.multiplyScalar(e)),this.controls.target.clone(),450)}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.resizer.disconnect(),this.controls.dispose(),this.renderer.dispose(),this.host.innerHTML=""}animate(e,n,i){this.controls.autoRotate=!1,this.lastInteraction=performance.now(),this.anim={from:this.camera.position.clone(),to:e,tFrom:this.controls.target.clone(),tTo:n,t0:performance.now(),dur:i}}buildBeads(e){if(this.beads&&(this.scene.remove(this.beads),this.beads.geometry.dispose(),this.beads=null),e==null)return;const n=this.surahs[e-1].ayahs,i=new Xs(n>150?.06:n>60?.075:.1,12,10);this.beads=new vd(i,new Md({roughness:.3,emissive:2236962}),n);for(let r=1;r<=n;r++){const s=this.beadPoint(e,r);this.beads.setMatrixAt(r-1,new Xe().makeTranslation(s.x,s.y,s.z))}this.beadSurah=e,this.scene.add(this.beads)}updateBeadColors(){var r;if(!this.beads)return;const e=this.surahs[this.beadSurah-1].place==="makkah"?yn.makkah:yn.madinah,n=this.surahs[this.beadSurah-1].ayahs,i=new Xe;for(let s=1;s<=n;s++){const a=s===this.selected.a,o=((r=this.hovered)==null?void 0:r.kind)==="ayah"&&this.hovered.id===s,l=this.selected.a!=null?e.clone().lerp(new Le("#0d1626"),.45):e;this.beads.setColorAt(s-1,a?new Le("#ffffff"):o?e.clone().lerp(new Le("#ffffff"),.5):l);const c=this.beadPoint(this.beadSurah,s),d=a?2.4:o?1.7:1;i.compose(c,new Zn,new N(d,d,d)),this.beads.setMatrixAt(s-1,i)}this.beads.instanceColor.needsUpdate=!0,this.beads.instanceMatrix.needsUpdate=!0}recolorPearls(){const e=new Le("#33404d"),n=new Le("#0d1626"),i=this.selected.s!=null;this.ropeMat.color.copy(yn.rope).lerp(n,i?.22:0),this.ropeMat.emissiveIntensity=i?.25:.35,this.surahs.forEach((r,s)=>{var h;let a=(r.place==="makkah"?yn.makkah:yn.madinah).clone();this.highlight&&!this.highlight.has(r.n)&&(a=e.clone());const o=this.selected.s===r.n,l=this.linkTargets.has(r.n);i&&!o&&!l&&a.lerp(n,.42);const c=((h=this.hovered)==null?void 0:h.kind)==="surah"&&this.hovered.id===r.n;c&&a.lerp(new Le("#ffffff"),.45),this.pearls.setColorAt(s,a);const d=this.seg.get(r.n),f=o?1e-4:c?d.r*1.25:i&&!l?d.r*zN:d.r;this.pearls.setMatrixAt(s,new Xe().compose(this.ayahPoint(r.n,null),new Zn,new N(f,f,f)))}),this.pearls.instanceColor.needsUpdate=!0,this.pearls.instanceMatrix.needsUpdate=!0}applyVisibility(){const e=this.layers.sunnah;if(this.sparksMesh&&this.sparkThreads){this.sparksMesh.visible=e,this.sparkThreads.visible=e;const n=new Xe;this.sparkPos.forEach((i,r)=>{const a=!this.sparkFilter||this.sparkFilter.has(this.sparks[r][0])?this.sparkScale:1e-4;n.compose(i,new Zn,new N(a,a,a)),this.sparksMesh.setMatrixAt(r,n)}),this.sparksMesh.instanceMatrix.needsUpdate=!0}this.linkGroup.visible=this.layers.links||this.linkGroup.children.length>0,this.linkGroup.children.forEach(n=>{n.visible=n.userData.kind==="hadith"?this.layers.sunnah:this.layers.links})}pick(){var r;this.raycaster.setFromCamera(this.pointer,this.camera);const e=[this.pearls];this.beads&&e.push(this.beads),(r=this.sparksMesh)!=null&&r.visible&&e.push(this.sparksMesh);const n=this.raycaster.intersectObjects(e,!1);let i=null;for(const s of n)if(s.instanceId!=null){if(s.object===this.beads){i={kind:"ayah",id:s.instanceId+1};break}if(s.object===this.sparksMesh){if(this.sparkFilter&&!this.sparkFilter.has(this.sparks[s.instanceId][0]))continue;i={kind:"spark",id:s.instanceId};break}if(s.object===this.pearls){const a=this.surahs[s.instanceId].n;if(a===this.selected.s&&this.beads)continue;i={kind:"surah",id:a};break}}return this.setHovered(i),i}setHovered(e){const n=this.hovered;if((n==null?void 0:n.kind)===(e==null?void 0:e.kind)&&(n==null?void 0:n.id)===(e==null?void 0:e.id))return;this.hovered=e,this.renderer.domElement.style.cursor=e?"pointer":"grab",((n==null?void 0:n.kind)==="surah"||(e==null?void 0:e.kind)==="surah")&&this.recolorPearls(),((n==null?void 0:n.kind)==="ayah"||(e==null?void 0:e.kind)==="ayah")&&this.updateBeadColors();const{x:i,y:r}=this.pointerPx;this.ev.hoverSurah((e==null?void 0:e.kind)==="surah"?e.id:null,i,r),this.ev.hoverAyah(this.beadSurah,(e==null?void 0:e.kind)==="ayah"?e.id:null,i,r),this.ev.hoverSpark((e==null?void 0:e.kind)==="spark"?this.sparks[e.id][0]:null,i,r)}updateLabels(){var n;const e=new Set;if(this.selected.s==null&&!this.highlight){const i=this.camera.position;if(i.distanceTo(this.controls.target)<30){const s=[];this.surahLabels.forEach((a,o)=>s.push([o,a.position.distanceTo(i)])),s.sort((a,o)=>a[1]-o[1]),s.slice(0,10).filter(([,a])=>a<26).forEach(([a])=>e.add(a))}}else this.selected.s!=null&&(this.selected.a==null&&e.add(this.selected.s),this.linkTargets.size<=16&&this.linkTargets.forEach(i=>e.add(i)));((n=this.hovered)==null?void 0:n.kind)==="surah"&&e.add(this.hovered.id),this.highlight&&this.highlight.size<=24&&this.highlight.forEach(i=>e.add(i)),this.surahLabels.forEach((i,r)=>{i.visible=e.has(r)})}}const GN=ie.forwardRef(function({surahs:e,hijra:n},i){const r=ie.useRef(null),s=ie.useRef(null),{view:a,go:o,layers:l,fiqhTopic:c,curation:d}=Je(),[f,h]=ie.useState(null),[g,_]=ie.useState([]),[S,x]=ie.useState(!1),p=ie.useRef(o);return p.current=o,ie.useImperativeHandle(i,()=>({overview:()=>{var m;return(m=s.current)==null?void 0:m.overview()},zoom:m=>{var y;return(y=s.current)==null?void 0:y.zoom(m)}})),ie.useEffect(()=>{if(!r.current)return;const m=new Map(e.map(M=>[M.n,M]));let y;try{y=new HN(r.current,e,n,{hoverSurah:(M,A,E)=>{if(M==null)return h(w=>(w==null?void 0:w.k)==="s"?null:w);const v=m.get(M);h({x:A,y:E,html:u.jsxs(u.Fragment,{children:[u.jsxs("b",{children:["سورة ",v.name]}),u.jsxs("span",{children:["ترتيبها في النزول: ",ae(v.order)," · في المصحف: ",ae(v.n)]}),u.jsxs("span",{children:[v.place==="makkah"?"مكية":"مدنية"," · ",ae(v.ayahs)," آية"]})]}),k:"s"})},hoverAyah:(M,A,E,v)=>{if(A==null)return h(w=>(w==null?void 0:w.k)==="a"?null:w);h({x:E,y:v,html:u.jsxs("b",{children:[m.get(M).name," · الآية ",ae(A)]}),k:"a"})},hoverSpark:(M,A,E)=>{if(M==null)return h(w=>(w==null?void 0:w.k)==="h"?null:w);const v=Lc(M);h({x:A,y:E,html:u.jsxs("b",{children:["حديث من ",v.book==="bukhari"?"صحيح البخاري":"صحيح مسلم"," يقتبس هذه الآية"]}),k:"h"})},clickSurah:M=>p.current({kind:"surah",s:M}),clickAyah:(M,A)=>p.current({kind:"ayah",s:M,a:A}),clickSpark:M=>p.current({kind:"hadith",id:M})})}catch{x(!0);return}return s.current=y,gx().then(M=>{_(M),y.setSparks(M)}),()=>{y.dispose(),s.current=null}},[e,n]),ie.useEffect(()=>{var m;(m=s.current)==null||m.setLayers({sunnah:l.sunnah,links:l.links})},[l]),ie.useEffect(()=>{const m=s.current;if(m){if(!l.fiqh||!c){m.setHighlight(null,null);return}Br().then(y=>{const M=y.topics.find(w=>w.id===c);if(!M)return;const A=new Set(Do(M,d).kutub),E=new Set,v=new Set;for(const[w,L]of g){const R=Lc(w);A.has(`${R.book}:${R.k}`)&&(E.add(w),v.add(L))}m.setHighlight(v,E)})}},[l.fiqh,c,g,d]),ie.useEffect(()=>{const m=s.current;if(!m)return;let y=!0;return(async()=>{var A;if(a.kind==="surah"){m.setSelection(a.s,null),m.flyTo(a.s,null);const E=await Pc(a.s);if(!y)return;const v=new Map;Object.values(E.out).flat().forEach(([L,,,,R])=>{R&&L!==a.s&&v.set(L,(v.get(L)||0)+1)});const w=[...v.entries()].sort((L,R)=>R[1]-L[1]).slice(0,12);m.setLinks(w.map(([L])=>({from:{s:a.s,a:0},to:{s:L,a:0},kind:"verified"})))}else if(a.kind==="ayah"){m.setSelection(a.s,a.a),m.flyTo(a.s,a.a);const[E,v]=await Promise.all([Pc(a.s),mp(a.s)]);if(!y)return;const w=[],L=new Set;for(const[R,k]of Object.entries(E.out))for(const[V,I,,,q,X]of k)if(Number(R)<=a.a&&a.a<=X){const Q=`${V}:${I}`;if(L.has(Q))continue;L.add(Q),w.push({from:{s:a.s,a:a.a},to:{s:V,a:I},kind:q?"verified":"unverified"})}for(const[R,k]of(E.in[String(a.a)]||[]).map(([V,I])=>[V,I])){const V=`${R}:${k}`;L.has(V)||(L.add(V),w.push({from:{s:a.s,a:a.a},to:{s:R,a:k},kind:"verified"}))}for(const[R,k]of Object.entries(v))for(const[V,,I]of k)Number(R)<=a.a&&a.a<=I&&w.push({from:{s:a.s,a:a.a},to:{hadith:V},kind:"hadith"});m.setLinks(w.slice(0,80))}else if(a.kind==="hadith"){const{h:E}=await cu(a.id);if(!y)return;if((A=E.qa)!=null&&A.length){const[v,w]=E.qa[0];m.setSelection(v,w),m.flyTo(v,w,7),m.setLinks(E.qa.map(([L,R])=>({from:{s:L,a:R},to:{hadith:E.id},kind:"hadith"})))}else m.setSelection(null,null),m.setLinks([])}else m.setSelection(null,null),m.setLinks([]),(a.kind==="home"||a.kind==="fiqh"&&a.topic)&&m.overview()})(),()=>{y=!1}},[a]),u.jsxs("div",{className:"scene-wrap",children:[u.jsx("div",{ref:r,className:"scene-host"}),S&&u.jsxs("div",{className:"no3d note note-info",children:[u.jsx("b",{children:"العرض ثلاثي الأبعاد غير متاح في هذا المتصفح."})," فعّل «تسريع الأجهزة» (Hardware acceleration) في إعدادات المتصفح ثم أعد فتح الأداة. البحث والسور والتفسير والأحاديث والفقه تعمل كلها بدونه."]}),f&&u.jsx("div",{className:"scene-tip",style:{left:f.x,top:f.y},children:f.html})]})});function VN(t,e,n){switch(t.kind){case"home":return"الحبل";case"surah":return`سورة ${e.get(t.s)??t.s}`;case"ayah":return`${e.get(t.s)??t.s} : ${ae(t.a)}`;case"hadith":return`حديث ${t.id.startsWith("b")?"البخاري":"مسلم"}`;case"kitab":return`${t.book==="bukhari"?"البخاري":"مسلم"} · كتاب ${ae(t.k)}`;case"narrator":return t.label;case"taqrib":return`التقريب ${ae(t.n)}`;case"fiqh":return t.topic?n.get(t.topic)??"الفقه":"الفقه";case"search":return`بحث: ${t.q}`}}function jN(){const{view:t,trail:e,jump:n,back:i,go:r,home:s,layers:a,setLayer:o,fiqhTopic:l,overlay:c,setOverlay:d}=Je(),f=tt(()=>Promise.all([lu(),sE(),Br()]),[]),h=ie.useRef(null),[g,_]=ie.useState(""),[S,x]=ie.useState(!0);if(ie.useEffect(()=>{t.kind!=="home"&&x(!0)},[t]),ie.useEffect(()=>{var v;(v=document.querySelector(".crumb.current"))==null||v.scrollIntoView({block:"nearest",inline:"nearest"})},[e]),ie.useEffect(()=>{const v=w=>{var L;w.key==="Escape"&&(c?d(null):i()),w.key==="/"&&!w.target.closest("input,textarea")&&(w.preventDefault(),(L=document.getElementById("search-input"))==null||L.focus())};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[c,i,d]),f.error)return u.jsx("div",{className:"boot",children:u.jsx(sr,{error:f.error})});if(!f.data)return u.jsxs("div",{className:"boot",children:[u.jsx("div",{className:"boot-title",children:"حبل الله"}),u.jsx(mt,{})]});const[p,m,y]=f.data,M=new Map(m.map(v=>[v.n,v.name])),A=new Map(y.topics.map(v=>[v.id,v.title])),E=v=>{v.preventDefault(),g.trim().length>=2&&r({kind:"search",q:g.trim()})};return u.jsxs("div",{className:`app ${S&&t.kind!=="home"?"with-panel":""}`,children:[u.jsxs("header",{className:"topbar",children:[u.jsxs("button",{className:"brand",onClick:()=>{s(),d("guide")},title:"البداية",children:[u.jsx("span",{className:"brand-name",children:"حبل الله"}),u.jsx("span",{className:"brand-motto quran",title:`آل عمران: ${ae(p.motto.a)}`,children:p.motto.text})]}),u.jsxs("form",{className:"search",onSubmit:E,role:"search",children:[u.jsx("input",{id:"search-input",value:g,onChange:v=>_(v.target.value),placeholder:"ابحث في القرآن والحديث والرواة والموضوعات…  ( / )","aria-label":"بحث"}),u.jsx("button",{type:"submit","aria-label":"ابحث",children:u.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",children:[u.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5"}),u.jsx("path",{d:"M20 20l-4.8-4.8"})]})})]}),u.jsxs("nav",{className:"top-actions",children:[u.jsx("button",{onClick:()=>r({kind:"fiqh"}),className:t.kind==="fiqh"?"active":"",children:"الفقه"}),u.jsx("button",{onClick:()=>d("hub"),className:c==="hub"?"active":"",children:"مركز المعرفة"}),u.jsxs("button",{onClick:()=>d("audit"),className:`audit-btn ${c==="audit"?"active":""}`,children:["التوثيق والتدقيق",p.audit_status.fail?u.jsx("span",{className:"dot dot-fail"}):u.jsx("span",{className:"dot dot-ok"})]}),u.jsx("button",{onClick:()=>d("guide"),title:"دليل الاستخدام",children:"؟"})]})]}),u.jsxs("main",{className:"stage",children:[u.jsx(GN,{ref:h,surahs:m,hijra:p.hijra.clean?p.hijra.order:null}),u.jsxs("div",{className:"layers",role:"group","aria-label":"طبقات العرض",children:[u.jsx("span",{className:"layers-title",children:"الطبقات"}),u.jsxs("label",{className:"layer on fixed",children:[u.jsx("span",{className:"sw",style:{background:"linear-gradient(90deg,#e3b766,#4fc3b0)"}}),"القرآن"]}),u.jsxs("label",{className:`layer ${a.sunnah?"on":""}`,children:[u.jsx("input",{type:"checkbox",checked:a.sunnah,onChange:v=>o("sunnah",v.target.checked)}),u.jsx("span",{className:"sw",style:{background:"#a9cfff"}}),"السنة"]}),u.jsxs("label",{className:`layer ${a.links?"on":""}`,children:[u.jsx("input",{type:"checkbox",checked:a.links,onChange:v=>o("links",v.target.checked)}),u.jsx("span",{className:"sw",style:{background:"#f3d58f"}}),"الروابط"]}),u.jsxs("label",{className:`layer ${a.fiqh?"on":""}`,children:[u.jsx("input",{type:"checkbox",checked:a.fiqh,onChange:v=>{o("fiqh",v.target.checked),v.target.checked&&!l&&r({kind:"fiqh"})}}),u.jsx("span",{className:"sw",style:{background:"#d98b8b"}}),"الفقه"]}),a.fiqh&&l&&u.jsxs("span",{className:"layer-note",children:["تركيز: ",A.get(l)]})]}),u.jsxs("div",{className:"legend",children:[u.jsxs("span",{children:[u.jsx("i",{style:{background:"#e3b766"}}),"مكية"]}),u.jsxs("span",{children:[u.jsx("i",{style:{background:"#4fc3b0"}}),"مدنية"]}),u.jsxs("span",{children:[u.jsx("i",{style:{background:"#a9cfff"}}),"حديث يقتبس آية"]}),u.jsx("span",{className:"legend-note",children:"من الأسفل إلى الأعلى: ترتيب النزول · حجم اللؤلؤة: عدد الآيات"})]}),u.jsxs("div",{className:"cam-controls",children:[u.jsx("button",{onClick:()=>{var v;return(v=h.current)==null?void 0:v.zoom(.7)},"aria-label":"تقريب",children:"+"}),u.jsx("button",{onClick:()=>{var v;return(v=h.current)==null?void 0:v.zoom(1.4)},"aria-label":"تبعيد",children:"−"}),u.jsx("button",{onClick:()=>{var v;s(),(v=h.current)==null||v.overview()},"aria-label":"العرض الكامل",title:"العرض الكامل",children:"⤢"})]}),t.kind==="home"&&!c&&u.jsx(WN,{onStart:()=>d("guide")}),u.jsxs("aside",{className:`panel ${S&&t.kind!=="home"?"open":""}`,"aria-live":"polite",children:[u.jsxs("div",{className:"crumbs",children:[u.jsx("button",{className:"crumb-back",onClick:i,disabled:e.length<2,"aria-label":"رجوع",children:"→"}),e.map((v,w)=>u.jsx("button",{className:`crumb ${w===e.length-1?"current":""}`,onClick:()=>n(w),children:VN(v,M,A)},w)),u.jsx("button",{className:"panel-close",onClick:()=>x(!1),"aria-label":"إخفاء اللوحة",children:"×"})]}),u.jsx("div",{className:"panel-body",children:u.jsx(fw,{view:t,surahs:m})},JSON.stringify(t))]}),!S&&t.kind!=="home"&&u.jsx("button",{className:"panel-reopen",onClick:()=>x(!0),children:"إظهار التفاصيل"})]}),c==="guide"&&u.jsx(EE,{surahs:m}),c==="hub"&&u.jsx(RE,{}),c==="audit"&&u.jsx(xE,{})]})}function WN({onStart:t}){return u.jsxs("div",{className:"home-hint",children:[u.jsx("p",{children:"كل لؤلؤة سورة، مرتبة على الحبل بحسب ترتيب النزول. مرّر المؤشر لترى اسمها، واضغط لتدخل إليها."}),u.jsx("button",{onClick:t,children:"ابدأ من سؤالك"})]})}hx(document.getElementById("root")).render(u.jsx(gE,{children:u.jsx(jN,{})}));
