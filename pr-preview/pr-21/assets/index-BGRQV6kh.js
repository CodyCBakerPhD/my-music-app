(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var v=new Set([`Primary`]);function y(e,t){return t.map(t=>{let n=t.tags===void 0||t.tags===null?[]:String(t.tags).split(`, `),r={name:String(t.name),tags:[e,...n],source:e};return t.url!==void 0&&(r.url=String(t.url)),t.creators!==void 0&&(r.creators=String(t.creators)),t.notes!==void 0&&(r.notes=String(t.notes)),r})}function b(e,t){let n=[],r=[],i=a=>{if(r.length===t)n.push(r.map(t=>e[t]));else for(let t=a;t<e.length;t++)r.push(t),i(t+1),r.pop()};return i(0),n}function te(e,t=2){let n=new Set;for(let r=1;r<=t;r++)for(let t of b(e,r))n.add(t.join(`, `));return[...n]}function i(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function a(e,t=2,n=v){let r=new Map([...e].filter(([,e])=>e.length>t)),a=new Map([...r].map(([e,t])=>[e,new Set(t)])),o=new Set(n),s=new Map,c=[...r.keys()].sort((e,t)=>e.length-t.length||(e<t?-1:+(e>t)));for(let e of c){if(o.has(e))continue;let t=a.get(e);for(let[n,r]of a)n===e||o.has(n)||i(t,r)&&o.add(n);s.set(e,r.get(e))}return s}function o(e,t=new Map){let n=a(function(e){let t=new Map;for(let n of e)for(let e of te(n.tags)){let r=t.get(e);r===void 0?t.set(e,[n.name]):r.push(n.name)}return t}(e)),r=[];for(let[e,i]of n){let n=t.get(e);r.push({name:e,songs:n??i,manual:n!==void 0})}return r}function s(e,t=()=>`wav`){return e.songs.map(e=>`${e}.${t(e)}`).join(`
`)}function c(e,t,n){for(let r=0;r<n.length;r++)e.setUint8(t+r,n.charCodeAt(r))}function l(e){let t=Math.max(-1,Math.min(1,e));return Math.round(t<0?t*32768:t*32767)}function u(e){let t=e.numberOfChannels,n=t*2,r=e.length*n,i=new ArrayBuffer(44+r),a=new DataView(i);c(a,0,`RIFF`),a.setUint32(4,36+r,!0),c(a,8,`WAVE`),c(a,12,`fmt `),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,t,!0),a.setUint32(24,e.sampleRate,!0),a.setUint32(28,e.sampleRate*n,!0),a.setUint16(32,n,!0),a.setUint16(34,16,!0),c(a,36,`data`),a.setUint32(40,r,!0);let o=Array.from({length:t},(t,n)=>e.getChannelData(n)),s=44;for(let n=0;n<e.length;n++)for(let e=0;e<t;e++)a.setInt16(s,l(o[e][n]),!0),s+=2;return new Uint8Array(i)}function d(e){let t=e.lastIndexOf(`.`);return t<=0?{stem:e,extension:``}:{stem:e.slice(0,t),extension:e.slice(t+1)}}function f(e){let t=e.split(`/`).filter(e=>e.length>0),n=t.findIndex(e=>e===`source`||e===`modified`);return n===-1?t:t.slice(n)}function p(e){let t={source:new Map,modified:new Map,ignored:[]};for(let n of e){let e=f(n.path),r=e[e.length-1]??``,i=r.startsWith(`.`);e.length===2&&!i&&(e[0]===`source`||e[0]===`modified`)?t[e[0]].set(d(r).stem,n):t.ignored.push(n)}return t}function m(e){return e.normalize(`NFC`).toLowerCase()}var h=async e=>new OfflineAudioContext(2,1,44100).decodeAudioData(await e.arrayBuffer());async function g(e,t,n){let r=0;await Promise.all(Array.from({length:Math.max(1,Math.min(t,e.length))},async()=>{for(;r<e.length;)await n(e[r++])}))}async function ee(e,t,n,{decoder:r=h,concurrency:i=2,onProgress:a}={}){if(e.source.size===0)throw Error(`No original songs found in the 'source' folder.`);await n.begin();let o={converted:[],copied:[],errors:[],playlistsWritten:[],playlistsIncomplete:new Map,countMismatch:null},c=new Set,l=[...e.source.entries()],d=0;a?.({done:d,total:l.length,current:``}),await g(l,i,async([t,i])=>{try{let a=e.modified.get(t);a===void 0?(await n.write(`vlc/${t}.wav`,u(await r(i.file))),o.converted.push(t)):(await n.write(`vlc/${t}.wav`,new Uint8Array(await a.file.arrayBuffer())),o.copied.push(t)),c.add(t)}catch(e){let r=e instanceof Error?`${e.name}: ${e.message}`:String(e),i=e instanceof Error&&e.stack?`

${e.stack}`:``;o.errors.push({song:t,message:r}),await n.write(`logs/${t}_error.log`,r+i)}d+=1,a?.({done:d,total:l.length,current:t})});for(let e of t.playlists){let t=e.songs.filter(e=>!c.has(e));t.length>0?o.playlistsIncomplete.set(e.name,t):(await n.write(`vlc/${e.name}.m3u`,s(e)),o.playlistsWritten.push(e.name))}return c.size!==e.source.size&&(o.countMismatch={pre:e.source.size,post:c.size}),await n.finish(),o}var _=Symbol(`NOT_RESOLVED`);function e(e,t){return{tagName:e,nodeKind:`scalar`,implicit:t.implicit??!1,matchByTagPrefix:t.matchByTagPrefix??!1,implicitFirstChars:t.implicitFirstChars??null,resolve:t.resolve,identify:t.identify,represent:t.represent??(e=>String(e)),representTagName:t.representTagName??(()=>e)}}function t(e,t){let n=t.finalize===void 0;return{tagName:e,nodeKind:`sequence`,implicit:!1,matchByTagPrefix:t.matchByTagPrefix??!1,create:t.create,addItem:t.addItem,finalize:t.finalize??(e=>e),carrierIsResult:n,identify:t.identify,represent:t.represent??(e=>e),representTagName:t.representTagName??(()=>e)}}function n(e,t){let n=t.finalize===void 0;return{tagName:e,nodeKind:`mapping`,implicit:!1,matchByTagPrefix:t.matchByTagPrefix??!1,create:t.create,addPair:t.addPair,has:t.has,keys:t.keys,get:t.get,finalize:t.finalize??(e=>e),carrierIsResult:n,identify:t.identify,represent:t.represent??(e=>e),representTagName:t.representTagName??(()=>e)}}var r=e(`tag:yaml.org,2002:str`,{resolve:e=>e,identify:e=>typeof e==`string`}),x=[``,`~`,`null`,`Null`,`NULL`],S=e(`tag:yaml.org,2002:null`,{implicit:!0,implicitFirstChars:[``,`~`,`n`,`N`],resolve:e=>x.indexOf(e)===-1?_:null,identify:e=>e===null,represent:()=>`null`}),C=e(`tag:yaml.org,2002:null`,{implicit:!0,implicitFirstChars:[`n`],resolve:(e,t)=>e===`null`||t&&e===``?null:_,identify:e=>e===null,represent:()=>`null`}),w=[``,`~`,`null`,`Null`,`NULL`],ne=e(`tag:yaml.org,2002:null`,{implicit:!0,implicitFirstChars:[``,`~`,`n`,`N`],resolve:e=>w.indexOf(e)===-1?_:null,identify:e=>e===null,represent:()=>`null`}),T=[`true`,`True`,`TRUE`],re=[`false`,`False`,`FALSE`],E=e(`tag:yaml.org,2002:bool`,{implicit:!0,implicitFirstChars:[`t`,`T`,`f`,`F`],resolve:e=>T.indexOf(e)!==-1||re.indexOf(e)===-1&&_,identify:e=>Object.prototype.toString.call(e)===`[object Boolean]`,represent:e=>e?`true`:`false`}),D=[`true`],O=[`false`],k=e(`tag:yaml.org,2002:bool`,{implicit:!0,implicitFirstChars:[`t`,`f`],resolve:e=>D.indexOf(e)!==-1||O.indexOf(e)===-1&&_,identify:e=>Object.prototype.toString.call(e)===`[object Boolean]`,represent:e=>e?`true`:`false`}),A=[`true`,`True`,`TRUE`,`y`,`Y`,`yes`,`Yes`,`YES`,`on`,`On`,`ON`],ie=[`false`,`False`,`FALSE`,`n`,`N`,`no`,`No`,`NO`,`off`,`Off`,`OFF`],ae=e(`tag:yaml.org,2002:bool`,{implicit:!0,implicitFirstChars:[`y`,`Y`,`n`,`N`,`t`,`T`,`f`,`F`,`o`,`O`],resolve:e=>A.indexOf(e)!==-1||ie.indexOf(e)===-1&&_,identify:e=>Object.prototype.toString.call(e)===`[object Boolean]`,represent:e=>e?`true`:`false`}),j=RegExp(`^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$`),oe=RegExp(`^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$`),se=e(`tag:yaml.org,2002:int`,{implicit:!0,implicitFirstChars:[`-`,`+`,...`0123456789`],resolve:function(e,t){if(t){if(!oe.test(e))return _}else if(!j.test(e))return _;let n=function(e){let t=e,n=1;return(t[0]===`-`||t[0]===`+`)&&(t[0]===`-`&&(n=-1),t=t.slice(1)),t.startsWith(`0b`)?n*parseInt(t.slice(2),2):t.startsWith(`0o`)?n*parseInt(t.slice(2),8):t.startsWith(`0x`)?n*parseInt(t.slice(2),16):n*parseInt(t,10)}(e);return Number.isFinite(n)?n:_},identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf(`e`)<0,represent:e=>e.toString(10)}),M=RegExp(`^-?(?:0|[1-9][0-9]*)$`),N=RegExp(`^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$`),ce=e(`tag:yaml.org,2002:int`,{implicit:!0,implicitFirstChars:[`-`,...`0123456789`],resolve:function(e,t){if(t){if(!N.test(e))return _}else if(!M.test(e))return _;let n=function(e){let t=e,n=1;return(t[0]===`-`||t[0]===`+`)&&(t[0]===`-`&&(n=-1),t=t.slice(1)),t.startsWith(`0b`)?n*parseInt(t.slice(2),2):t.startsWith(`0o`)?n*parseInt(t.slice(2),8):t.startsWith(`0x`)?n*parseInt(t.slice(2),16):n*parseInt(t,10)}(e);return Number.isFinite(n)?n:_},identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf(`e`)<0,represent:e=>e.toString(10)}),le=RegExp(`^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$`),ue=e(`tag:yaml.org,2002:int`,{implicit:!0,implicitFirstChars:[`-`,`+`,...`0123456789`],resolve:function(e){if(!le.test(e))return _;let t=function(e){let t=e.replace(/_/g,``),n=1;if((t[0]===`-`||t[0]===`+`)&&(t[0]===`-`&&(n=-1),t=t.slice(1)),t.startsWith(`0b`))return n*parseInt(t.slice(2),2);if(t.startsWith(`0x`))return n*parseInt(t.slice(2),16);if(t.includes(`:`)){let e=0;for(let n of t.split(`:`))e=e*60+Number(n);return n*e}return t!==`0`&&t[0]===`0`?n*parseInt(t,8):n*parseInt(t,10)}(e);return Number.isFinite(t)?t:_},identify:e=>Number.isInteger(e)&&!Object.is(e,-0)&&e.toString(10).indexOf(`e`)<0,represent:e=>e.toString(10)}),de=RegExp(`^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`),et=RegExp(`^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`),tt=e(`tag:yaml.org,2002:float`,{implicit:!0,implicitFirstChars:[`-`,`+`,`.`,...`0123456789`],resolve:function(e){if(!de.test(e))return _;let t=e.toLowerCase(),n=t[0]===`-`?-1:1;if(`+-`.includes(t[0])&&(t=t.slice(1)),t===`.inf`)return n===1?1/0:-1/0;if(t===`.nan`)return NaN;let r=n*parseFloat(t);return Number.isFinite(r)||et.test(e)?r:_},identify:e=>typeof e==`number`&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf(`e`)>=0),represent:function(e){if(isNaN(e))return`.nan`;if(e===1/0)return`.inf`;if(e===-1/0)return`-.inf`;if(Object.is(e,-0))return`-0.0`;let t=e.toString(10);return/^[-+]?[0-9]+e/.test(t)?t.replace(`e`,`.e`):t}}),nt=RegExp(`^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$`),rt=RegExp(`^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`),it=e(`tag:yaml.org,2002:float`,{implicit:!0,implicitFirstChars:[`-`,...`0123456789`],resolve:function(e,t){if(t){if(!rt.test(e))return _;let t=e.toLowerCase(),n=t[0]===`-`?-1:1;if(`+-`.includes(t[0])&&(t=t.slice(1)),t===`.inf`)return n===1?1/0:-1/0;if(t===`.nan`)return NaN;let r=n*parseFloat(t);return Number.isFinite(r)?r:_}if(!nt.test(e))return _;let n=Number(e);return Number.isFinite(n)?n:_},identify:e=>typeof e==`number`&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf(`e`)>=0),represent:function(e){if(isNaN(e))return`.nan`;if(e===1/0)return`.inf`;if(e===-1/0)return`-.inf`;if(Object.is(e,-0))return`-0.0`;let t=e.toString(10);return/^[-+]?[0-9]+e/.test(t)?t.replace(`e`,`.e`):t}}),at=RegExp(`^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`),ot=RegExp(`^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`),st=e(`tag:yaml.org,2002:float`,{implicit:!0,implicitFirstChars:[`-`,`+`,`.`,...`0123456789`],resolve:function(e){if(!at.test(e))return _;let t=e.toLowerCase().replace(/_/g,``),n=t[0]===`-`?-1:1;if(`+-`.includes(t[0])&&(t=t.slice(1)),t===`.inf`)return n===1?1/0:-1/0;if(t===`.nan`)return NaN;let r=0;if(t.includes(`:`)){for(let e of t.split(`:`))r=r*60+Number(e);r*=n}else r=n*parseFloat(t);return Number.isFinite(r)||ot.test(e)?r:_},identify:e=>typeof e==`number`&&(!Number.isInteger(e)||Object.is(e,-0)||e.toString(10).indexOf(`e`)>=0),represent:function(e){if(isNaN(e))return`.nan`;if(e===1/0)return`.inf`;if(e===-1/0)return`-.inf`;if(Object.is(e,-0))return`-0.0`;let t=e.toString(10);return/^[-+]?[0-9]+e/.test(t)?t.replace(`e`,`.e`):t}}),ct=e(`tag:yaml.org,2002:merge`,{implicit:!0,implicitFirstChars:[`<`],resolve:(e,t)=>e===`<<`||t&&e===``?`<<`:_,identify:()=>!1}),lt=/^[A-Za-z0-9+/]*={0,2}$/,ut=e(`tag:yaml.org,2002:binary`,{resolve:function(e){let t=e.replace(/\s/g,``);if(t.length%4!=0||!lt.test(t))return _;let n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r},identify:e=>Object.prototype.toString.call(e)===`[object Uint8Array]`,represent:function(e){let t=``;for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t)}}),dt=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$`),en=RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$`);function tn(e,t,n,r=0,i=0,a=0,o=0){let s=new Date(Date.UTC(e,t,n,r,i,a,o));return s.setUTCFullYear(e,t,n),s}var nn=e(`tag:yaml.org,2002:timestamp`,{implicit:!0,implicitFirstChars:[...`0123456789`],resolve:function(e){let t=dt.exec(e);if(t===null&&(t=en.exec(e)),t===null)return _;let n=+t[1],r=t[2]-1,i=+t[3];if(!t[4]){let e=tn(n,r,i);return e.getUTCFullYear()!==n||e.getUTCMonth()!==r||e.getUTCDate()!==i?_:e}let a=+t[4],o=+t[5],s=+t[6],c=0;if(a>23||o>59||s>59)return _;if(t[7]){let e=t[7].slice(0,3);for(;e.length<3;)e+=`0`;c=+e}let l=tn(n,r,i,a,o,s,c);if(l.getUTCFullYear()!==n||l.getUTCMonth()!==r||l.getUTCDate()!==i)return _;if(t[9]){let e=+t[10],n=+(t[11]||0);if(e>23||n>59)return _;let r=(e*60+n)*6e4;l.setTime(l.getTime()-(t[9]===`-`?-r:r))}return l},identify:e=>e instanceof Date,represent:e=>e.toISOString()}),rn=t(`tag:yaml.org,2002:seq`,{create:()=>[],addItem:(e,t)=>{e.push(t)},identify:Array.isArray});function an(e){if(typeof e!=`object`||!e||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype}function on(e,t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}var sn=t(`tag:yaml.org,2002:omap`,{create:()=>({list:[],seen:new Set}),addItem:(e,t)=>{let n;if(t instanceof Map){if(t.size!==1)return`cannot resolve an ordered map item`;n=t.keys().next().value}else if(an(t)){let e=Object.keys(t);if(e.length!==1)return`cannot resolve an ordered map item`;n=e[0]}else return`cannot resolve an ordered map item`;return e.seen.has(n)?`duplicate key in ordered map`:(e.seen.add(n),e.list.push(t),``)},finalize:e=>e.list,identify:()=>!1}),cn=t(`tag:yaml.org,2002:pairs`,{create:()=>[],addItem:(e,t)=>{if(t instanceof Map)return t.size===1?(e.push(t.entries().next().value),``):`cannot resolve a pairs item`;if(Object.prototype.toString.call(t)!==`[object Object]`)return`cannot resolve a pairs item`;let n=Object.keys(t);return n.length===1?(e.push([n[0],t[n[0]]]),``):`cannot resolve a pairs item`},identify:()=>!1}),ln=n(`tag:yaml.org,2002:map`,{create:()=>({}),identify:an,represent:e=>{let t=new Map;for(let n of Object.keys(e))t.set(n,e[n]);return t},addPair:(e,t,n)=>{if(typeof t==`object`&&t)return`object-based map does not support complex keys`;let r=String(t);return r===`__proto__`?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,``},has:(e,t)=>typeof t==`object`&&t?!1:Object.prototype.hasOwnProperty.call(e,String(t)),keys:e=>Object.keys(e),get:(e,t)=>{let n=String(t);return Object.prototype.hasOwnProperty.call(e,n)?e[n]:null}}),un=n(`tag:yaml.org,2002:set`,{create:()=>new Set,identify:e=>e instanceof Set,represent:e=>{let t=new Map;for(let n of e)t.set(n,null);return t},addPair:(e,t,n)=>n===null?(e.add(t),``):`cannot resolve a set item`,has:(e,t)=>e.has(t),keys:e=>e.keys(),get:()=>null}),dn=class e{tags;implicitScalarTags;implicitScalarByFirstChar;implicitScalarAnyFirstChar;defaultScalarTag;defaultSequenceTag;defaultMappingTag;exact;prefix;constructor(e){let t=function(e){let t=[];for(let n of e){let e=t.length;for(let r=0;r<t.length;r++){let i=t[r];if(i.nodeKind===n.nodeKind&&i.tagName===n.tagName&&i.matchByTagPrefix===n.matchByTagPrefix){e=r;break}}t[e]=n}return t}(e),n=[],r={scalar:Object.create(null),sequence:Object.create(null),mapping:Object.create(null)},i={scalar:[],sequence:[],mapping:[]};for(let e of t){if(e.nodeKind===`scalar`&&e.implicit){if(e.matchByTagPrefix)throw Error(`Implicit scalar tags cannot match by tag prefix`);n.push(e)}switch(e.nodeKind){case`scalar`:e.matchByTagPrefix?i.scalar.push(e):r.scalar[e.tagName]=e;break;case`sequence`:e.matchByTagPrefix?i.sequence.push(e):r.sequence[e.tagName]=e;break;case`mapping`:e.matchByTagPrefix?i.mapping.push(e):r.mapping[e.tagName]=e}}let a=n.filter(e=>e.implicitFirstChars===null),o=new Set;for(let e of n)if(e.implicitFirstChars!==null)for(let t of e.implicitFirstChars)o.add(t);let s=new Map;for(let e of o)s.set(e,n.filter(t=>t.implicitFirstChars===null||t.implicitFirstChars.indexOf(e)!==-1));let c=r.scalar[`tag:yaml.org,2002:str`];if(!c)throw Error(`schema does not define the default scalar tag (tag:yaml.org,2002:str)`);this.tags=t,this.implicitScalarTags=n,this.implicitScalarByFirstChar=s,this.implicitScalarAnyFirstChar=a,this.defaultScalarTag=c,this.defaultSequenceTag=r.sequence[`tag:yaml.org,2002:seq`],this.defaultMappingTag=r.mapping[`tag:yaml.org,2002:map`],this.exact=r,this.prefix=i}lookupScalarTag(e){let t=this.exact.scalar[e];if(t)return t;for(let t of this.prefix.scalar)if(e.startsWith(t.tagName))return t}lookupSequenceTag(e){let t=this.exact.sequence[e];if(t)return t;for(let t of this.prefix.sequence)if(e.startsWith(t.tagName))return t}lookupMappingTag(e){let t=this.exact.mapping[e];if(t)return t;for(let t of this.prefix.mapping)if(e.startsWith(t.tagName))return t}resolveImplicitScalarTag(e){let t=this.implicitScalarByFirstChar.get(e.charAt(0))??this.implicitScalarAnyFirstChar;for(let n of t){let t=n.resolve(e,!1,n.tagName);if(t!==_)return{value:t,tag:n}}let n=this.defaultScalarTag;return{value:n.resolve(e,!1,n.tagName),tag:n}}withTags(...t){let n=[];for(let e of t)n=n.concat(e);return new e([...this.tags,...n])}},er=new dn([r,rn,ln]);new dn([...er.tags,C,k,ce,it]);var tr=new dn([...er.tags,S,E,se,tt]);function nr(e){if(Array.isArray(e)){let t=Array.prototype.slice.call(e);for(let e=0;e<t.length;e++){if(Array.isArray(t[e]))return null;typeof t[e]==`object`&&Object.prototype.toString.call(t[e])===`[object Object]`&&(t[e]=`[object Object]`)}return String(t)}return typeof e==`object`&&Object.prototype.toString.call(e)===`[object Object]`?`[object Object]`:String(e)}new dn([...er.tags,ne,ae,ue,st,nn,ct,ut,sn,cn,un]).withTags({...ue,resolve:(e,t,n)=>{let r=ue.resolve(e,t,n);return r===_?se.resolve(e,t,n):r}},{...st,resolve:(e,t,n)=>{let r=st.resolve(e,t,n);return r===_?tt.resolve(e,t,n):r}}),n(`tag:yaml.org,2002:map`,{create:()=>new Map,addPair:(e,t,n)=>(e.set(t,n),``),has:(e,t)=>e.has(t),keys:e=>e.keys(),get:(e,t)=>e.get(t),identify:e=>e instanceof Map||an(e),represent:e=>{if(e instanceof Map)return e;let t=new Map;for(let n of Object.keys(e))t.set(n,e[n]);return t}}),n(`tag:yaml.org,2002:map`,{create:()=>({}),identify:an,represent:e=>{let t=new Map;for(let n of Object.keys(e))t.set(n,e[n]);return t},addPair:(e,t,n)=>{let r=nr(t);return r===null?`nested arrays are not supported inside keys`:(r===`__proto__`?Object.defineProperty(e,r,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[r]=n,``)},has:(e,t)=>{let n=nr(t);return n!==null&&Object.prototype.hasOwnProperty.call(e,n)},keys:e=>Object.keys(e),get:(e,t)=>{let n=String(t);return Object.prototype.hasOwnProperty.call(e,n)?e[n]:null}});var rr={maxLength:79,indent:1,linesBefore:3,linesAfter:2};function ir(e,t,n,r,i){let a=``,o=``,s=Math.floor(i/2)-1;return r-t>s&&(a=` ... `,t=r-s+a.length),n-r>s&&(o=` ...`,n=r+s-o.length),{str:a+e.slice(t,n).replace(/\t/g,`→`)+o,pos:r-t+a.length}}function ar(e,t){return` `.repeat(Math.max(t-e.length,0))+e}function or(e,t){let n=``;return e.mark?(e.mark.name&&(n+=`in "${e.mark.name}" `),n+=`(${e.mark.line+1}:${e.mark.column+1})`,!t&&e.mark.snippet&&(n+=`

${e.mark.snippet}`),`${e.reason} ${n}`):e.reason}var sr=class e extends Error{reason;mark;constructor(e,t){super(),this.name=`YAMLException`,this.reason=e,this.mark=t,this.message=or(this,!1),Error.captureStackTrace&&Error.captureStackTrace(this,this.constructor)}toString(e){return`${this.name}: ${or(this,e)}`}static throwAt(t,n,r,i=``){let a=0,o=0;for(let e=0;e<n;e++){let n=t.charCodeAt(e);n===10?(a++,o=e+1):n===13&&(a++,t.charCodeAt(e+1)===10&&e++,o=e+1)}let s={name:i,buffer:t,position:n,line:a,column:n-o};throw s.snippet=function(e,t){if(!e.buffer)return null;let n={...rr},r=/\r?\n|\r|\0/g,i=[0],a=[],o,s=-1;for(;o=r.exec(e.buffer);)a.push(o.index),i.push(o.index+o[0].length),e.position<=o.index&&s<0&&(s=i.length-2);s<0&&(s=i.length-1);let c=``,l=Math.min(e.line+n.linesAfter,a.length).toString().length,u=n.maxLength-(n.indent+l+3);for(let t=1;t<=n.linesBefore&&!(s-t<0);t++){let r=ir(e.buffer,i[s-t],a[s-t],e.position-(i[s]-i[s-t]),u);c=`${` `.repeat(n.indent)}${ar((e.line-t+1).toString(),l)} | ${r.str}
${c}`}let d=ir(e.buffer,i[s],a[s],e.position,u);c+=`${` `.repeat(n.indent)}${ar((e.line+1).toString(),l)} | ${d.str}
`,c+=`${`-`.repeat(n.indent+l+3+d.pos)}^
`;for(let t=1;t<=n.linesAfter&&!(s+t>=a.length);t++){let r=ir(e.buffer,i[s+t],a[s+t],e.position-(i[s]-i[s+t]),u);c+=`${` `.repeat(n.indent)}${ar((e.line+t+1).toString(),l)} | ${r.str}
`}return c.replace(/\n$/,``)}(s),new e(r,s)}},P={DOCUMENT:1,SEQUENCE:2,MAPPING:3,SCALAR:4,ALIAS:5,POP:6},F={PLAIN:1,SINGLE_QUOTED:2,DOUBLE_QUOTED:3,LITERAL_BLOCK:4,FOLDED_BLOCK:5},I={BLOCK:1,FLOW:2},L={CLIP:1,STRIP:2,KEEP:3};function cr(e){switch(e){case 48:return`\0`;case 97:return`\x07`;case 98:return`\b`;case 116:case 9:return`	`;case 110:return`
`;case 118:return`\v`;case 102:return`\f`;case 114:return`\r`;case 101:return`\x1B`;case 32:return` `;case 34:return`"`;case 47:return`/`;case 92:return`\\`;case 78:return``;case 95:return`\xA0`;case 76:return`\u2028`;case 80:return`\u2029`;default:return``}}var lr=Array(256),ur=Array(256);for(let e=0;e<256;e++)lr[e]=+!!cr(e),ur[e]=cr(e);function dr(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}function ei(e){return e>=48&&e<=57?e-48:(e|32)-87}function ti(e){return e===120?2:e===117?4:8}function ni(e,t,n){let r=0;for(;t<n;){let n=e.charCodeAt(t);if(n===10)r++,t++;else if(n===13)r++,t++,e.charCodeAt(t)===10&&t++;else if(n===32||n===9)t++;else break}return{position:t,breaks:r}}function ri(e){return e===1?` `:`
`.repeat(e-1)}function ii(e,t,n){let r=``,i=t,a=t,o=t;for(;i<n;){let t=e.charCodeAt(i);if(t===10||t===13){r+=e.slice(a,o);let t=ni(e,i,n);r+=ri(t.breaks),i=a=o=t.position}else i++,t!==32&&t!==9&&(o=i)}return r+e.slice(a,o)}function ai(e,t,n){let r=``,i=t,a=t,o=t;for(;i<n;){let t=e.charCodeAt(i);if(t===39)r+=e.slice(a,i)+`'`,i+=2,a=o=i;else if(t===10||t===13){r+=e.slice(a,o);let t=ni(e,i,n);r+=ri(t.breaks),i=a=o=t.position}else i++,t!==32&&t!==9&&(o=i)}return r+e.slice(a,n)}function oi(e,t,n){let r=``,i=t,a=t,o=t;for(;i<n;){let t=e.charCodeAt(i);if(t===92){r+=e.slice(a,i),i++;let t=e.charCodeAt(i);if(t===10||t===13)i=ni(e,i,n).position;else if(t<256&&lr[t])r+=ur[t],i++;else{let n=ti(t),a=0;for(;n>0;n--){i++;let t=ei(e.charCodeAt(i));a=(a<<4)+t}r+=dr(a),i++}a=o=i}else if(t===10||t===13){r+=e.slice(a,o);let t=ni(e,i,n);r+=ri(t.breaks),i=a=o=t.position}else i++,t!==32&&t!==9&&(o=i)}return r+e.slice(a,n)}function si(e,t,n,r,i,a){let o=r<0?0:r,s=e.slice(t,n).replace(/\r\n?/g,`
`),c=s===``?[]:(s.endsWith(`
`)?s.slice(0,-1):s).split(`
`),l=``,u=!1,d=0,f=!1;for(let e of c){let t=0;for(;t<o&&e.charCodeAt(t)===32;)t++;if(r<0||t>=e.length){d++;continue}let n=e.slice(o),i=n.charCodeAt(0);a?i===32||i===9?(f=!0,l+=`
`.repeat(u?1+d:d)):f?(f=!1,l+=`
`.repeat(d+1)):d===0?u&&(l+=` `):l+=`
`.repeat(d):l+=`
`.repeat(u?1+d:d),l+=n,u=!0,d=0}return i===L.KEEP?l+=`
`.repeat(u?1+d:d):i!==L.STRIP&&u&&(l+=`
`),l}var ci=Object.assign(Object.create(null),{"!":`!`,"!!":`tag:yaml.org,2002:`});function li(e,t){if(e.startsWith(`!<`)&&e.endsWith(`>`))return decodeURIComponent(e.slice(2,-1));let n=e.indexOf(`!`,1),r=n===-1?`!`:e.slice(0,n+1),i=t?.[r]??ci[r]??r;return decodeURIComponent(i)+decodeURIComponent(e.slice(r.length))}var ui={filename:``,schema:tr,json:!1,maxTotalMergeKeys:1e4,maxAliases:-1};function di(e){return`tagStart`in e&&e.tagStart!==-1?e.tagStart:`anchorStart`in e&&e.anchorStart!==-1?e.anchorStart:`valueStart`in e&&e.valueStart!==-1?e.valueStart:`start`in e?e.start:0}function R(e,t){sr.throwAt(e.source,e.position,t,e.filename)}function ea(e,t,n,r){try{return n.finalize(r)}catch(n){if(n instanceof sr)throw n;sr.throwAt(e.source,t,n instanceof Error?n.message:String(n),e.filename)}}function ta(e,t){let n=function(e,t){if(t.valueStart===-1)return``;let{valueStart:n,valueEnd:r}=t;if(t.fast)return e.slice(n,r);switch(t.style){case F.SINGLE_QUOTED:return ai(e,n,r);case F.DOUBLE_QUOTED:return oi(e,n,r);case F.LITERAL_BLOCK:return si(e,n,r,t.indent,t.chomping,!1);case F.FOLDED_BLOCK:return si(e,n,r,t.indent,t.chomping,!0);default:return ii(e,n,r)}}(e.source,t),r=t.tagStart===-1?``:e.source.slice(t.tagStart,t.tagEnd),i=e.schema.defaultScalarTag;if(r!==``){if(r===`!`)return{value:n,tag:i};let t=li(r,e.tagHandlers),a=e.schema.lookupScalarTag(t);if(a){let r=a.resolve(n,!0,t);return r===_&&R(e,`cannot resolve a node with !<${t}> explicit tag`),{value:r,tag:a}}let o=e.schema.lookupMappingTag(t)??e.schema.lookupSequenceTag(t);if(o){n!==``&&R(e,`cannot resolve a node with !<${t}> explicit tag`);let r=o.create(t);return{value:o.carrierIsResult?r:ea(e,e.position,o,r),tag:o}}R(e,`unknown scalar tag !<${t}>`)}return t.style===F.PLAIN?e.schema.resolveImplicitScalarTag(n):{value:i.resolve(n,!1,i.tagName),tag:i}}function na(e,t,n){let r=t.tagStart===-1?``:e.source.slice(t.tagStart,t.tagEnd);return r===``||r===`!`?n:li(r,e.tagHandlers)}function ra(e){return e.nodeKind===`mapping`}function ia(e){e.totalMergeKeys++,e.maxTotalMergeKeys!==-1&&e.totalMergeKeys>e.maxTotalMergeKeys&&R(e,`merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`)}function aa(e,t,n,r){ia(e);for(let i of r.keys(n)){if(ia(e),t.tag.has(t.value,i))continue;let a=t.tag.addPair(t.value,i,r.get(n,i));a&&R(e,a),t.overridable??=new Set,t.overridable.add(i)}}function oa(e,t,n){let r=e.frames[e.frames.length-1];if(r.kind===`document`)r.value=t,r.hasValue=!0;else if(r.kind===`sequence`){ra(n)&&e.nodeTags.set(t,n);let i=r.tag.addItem(r.value,t,r.index++);i&&R(e,i)}else if(r.hasKey){let i=r.key;r.key=void 0,r.hasKey=!1,function(e,t,n,r,i){if(e.position=t.keyPosition,t.keyIsMerge){if(e.position=t.keyPosition,ra(i))aa(e,t,r,i);else if(i.nodeKind===`sequence`&&Array.isArray(r)){r.length>100&&R(e,`abnormal merge sequence size`);for(let n of r){let r=e.nodeTags.get(n);r||R(e,`cannot merge mappings; the provided source object is unacceptable`),aa(e,t,n,r)}}else R(e,`cannot merge mappings; the provided source object is unacceptable`);return}!e.json&&t.tag.has(t.value,n)&&!t.overridable?.has(n)&&R(e,`duplicated mapping key`);let a=t.tag.addPair(t.value,n,r);a&&R(e,a),t.overridable?.delete(n)}(e,r,i,t,n)}else r.key=t,r.keyPosition=e.position,r.hasKey=!0,r.keyIsMerge=n.tagName===`tag:yaml.org,2002:merge`}function sa(e,t,n,r,i){if(t.anchorStart!==-1){let a={value:n,tag:r,isValueFinal:i};return e.anchors.set(e.source.slice(t.anchorStart,t.anchorEnd),a),a}return null}var ca=Object.prototype.hasOwnProperty,la=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,ua=/[,\[\]{}]/,da=/^(?:!|!!|![0-9A-Za-z-]+!)$/,eo=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`,to=String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`,no=RegExp(`^(?:${eo})*$`),ro=RegExp(`^(?:${to})+$`),io=RegExp(`^(?:!(?:${eo})*|${to}(?:${eo})*)$`),ao={filename:``,maxDepth:100};function oo(e,t,n,r,i,a,o){e.events.push({type:P.SEQUENCE,start:t,anchorStart:n,anchorEnd:r,tagStart:i,tagEnd:a,style:o})}function so(e,t,n,r,i,a,o){e.events.push({type:P.MAPPING,start:t,anchorStart:n,anchorEnd:r,tagStart:i,tagEnd:a,style:o})}function co(e,t){e.events.splice(t.eventsLength,0,{type:P.MAPPING,start:t.position,anchorStart:-1,anchorEnd:-1,tagStart:-1,tagEnd:-1,style:I.FLOW})}function lo(e,t,n,r,i,a,o,s,c=L.CLIP,l=-1,u=!1){e.events.push({type:P.SCALAR,valueStart:t,valueEnd:n,anchorStart:r,anchorEnd:i,tagStart:a,tagEnd:o,style:s,chomping:c,indent:l,fast:u})}function uo(e){e.events.push({type:P.POP})}function z(e){lo(e,-1,-1,-1,-1,-1,-1,F.PLAIN)}function es(){return{anchorStart:-1,anchorEnd:-1,tagStart:-1,tagEnd:-1}}function ts(e){return{position:e.position,line:e.line,lineStart:e.lineStart,lineIndent:e.lineIndent,firstTabInLine:e.firstTabInLine,eventsLength:e.events.length}}function ns(e,t){e.position=t.position,e.line=t.line,e.lineStart=t.lineStart,e.lineIndent=t.lineIndent,e.firstTabInLine=t.firstTabInLine,e.events.length=t.eventsLength}function B(e,t){sr.throwAt(e.input.slice(0,e.length),e.position,t,e.filename)}function V(e){return e===10||e===13}function rs(e){return e===9||e===32}function H(e){return rs(e)||V(e)}function U(e){return e===0||H(e)}function is(e){return e===44||e===91||e===93||e===123||e===125}function as(e){return e>=48&&e<=57?e-48:-1}function os(e){if(e>=48&&e<=57)return e-48;let t=e|32;return t>=97&&t<=102?t-97+10:-1}function ss(e){return e===120?2:e===117?4:e===85?8:0}function cs(e){return e===48||e===97||e===98||e===116||e===9||e===110||e===118||e===102||e===114||e===101||e===32||e===34||e===47||e===92||e===78||e===95||e===76||e===80}function ls(e){e.input.charCodeAt(e.position)===10?e.position++:(e.position++,e.input.charCodeAt(e.position)===10&&e.position++),e.line++,e.lineStart=e.position,e.lineIndent=0,e.firstTabInLine=-1}function W(e,t){let n=0,r=e.input.charCodeAt(e.position),i=e.position===e.lineStart||H(e.input.charCodeAt(e.position-1));for(;r!==0;){for(;rs(r);)i=!0,r===9&&e.firstTabInLine===-1&&(e.firstTabInLine=e.position),r=e.input.charCodeAt(++e.position);if(t&&i&&r===35)do r=e.input.charCodeAt(++e.position);while(!V(r)&&r!==0);if(!V(r))break;for(ls(e),n++,i=!0,r=e.input.charCodeAt(e.position);r===32;)e.lineIndent++,r=e.input.charCodeAt(++e.position)}return n}function us(e,t=e.position){let n=e.input.charCodeAt(t);if((n===45||n===46)&&n===e.input.charCodeAt(t+1)&&n===e.input.charCodeAt(t+2)){let n=e.input.charCodeAt(t+3);return n===0||H(n)}return!1}function ds(e){e.position===e.lineStart&&e.input.charCodeAt(e.position)===65279&&(e.position++,e.lineStart=e.position)}function ec(e){if(e.position!==e.lineStart)return!1;if(us(e))return!0;if(e.input.charCodeAt(e.position)!==65279)return!1;let t=ts(e);ds(e),W(e,!0);let n=e.input.charCodeAt(e.position),r=e.position===e.lineStart&&(n===37||n===45&&us(e));return ns(e,t),r}function tc(e){let t=e.input.charCodeAt(e.position);for(;t!==0&&!V(t);)t=e.input.charCodeAt(++e.position)}function nc(e,t,n){la.test(e.input.slice(t,n))&&B(e,`the stream contains non-printable characters`)}function rc(e,t,n){if(e.input.charCodeAt(e.position)!==33)return!1;t.tagStart!==-1&&B(e,`duplication of a tag property`);let r=e.position,i=!1,a=!1,o=`!`,s=e.input.charCodeAt(++e.position);s===60?(i=!0,s=e.input.charCodeAt(++e.position)):s===33&&(a=!0,o=`!!`,s=e.input.charCodeAt(++e.position));let c=e.position,l;if(i){for(;s!==0&&s!==62;)s=e.input.charCodeAt(++e.position);s!==62&&B(e,`unexpected end of the stream within a verbatim tag`),l=e.input.slice(c,e.position),e.position++}else{for(;s!==0&&!H(s)&&!(n&&is(s));)s===33&&(a?B(e,`tag suffix cannot contain exclamation marks`):(o=e.input.slice(c-1,e.position+1),da.test(o)||B(e,`named tag handle cannot contain such characters`),a=!0,c=e.position+1)),s=e.input.charCodeAt(++e.position);l=e.input.slice(c,e.position),ua.test(l)&&B(e,`tag suffix cannot contain flow indicator characters`)}return l&&!(i?no.test(l):ro.test(l))&&B(e,`tag name cannot contain such characters: ${l}`),!i&&o!==`!`&&o!==`!!`&&!ca.call(e.tagHandlers,o)&&B(e,`undeclared tag handle "${o}"`),t.tagStart=r,t.tagEnd=e.position,!0}function ic(e,t){if(e.input.charCodeAt(e.position)!==38)return!1;t.anchorStart!==-1&&B(e,`duplication of an anchor property`),e.position++;let n=e.position;for(;e.input.charCodeAt(e.position)!==0&&!H(e.input.charCodeAt(e.position))&&!is(e.input.charCodeAt(e.position));)e.position++;return e.position===n&&B(e,`name of an anchor node must contain at least one character`),t.anchorStart=n,t.anchorEnd=e.position,!0}function ac(e,t){W(e,!1),e.lineIndent<t&&B(e,`deficient indentation`)}function oc(e,t){let n=e.line;W(e,!0),(e.line>n&&e.lineIndent<t||e.firstTabInLine!==-1&&e.lineIndent<t)&&B(e,`deficient indentation`)}function sc(e,t,n){if(e.firstTabInLine!==-1||e.input.charCodeAt(e.position)!==45||!U(e.input.charCodeAt(e.position+1)))return!1;for(oo(e,e.position,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,I.BLOCK);e.input.charCodeAt(e.position)===45&&U(e.input.charCodeAt(e.position+1));){e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,B(e,`tab characters must not be used in indentation`));let n=e.line;e.position++;let r=W(e,!0)>0;if(e.firstTabInLine!==-1&&e.input.charCodeAt(e.position)===45&&U(e.input.charCodeAt(e.position+1))&&B(e,`bad indentation of a sequence entry`),r&&e.lineIndent<=t?z(e):lc(e,t,3,!1,!0),W(e,!0),e.lineIndent<t||e.position>=e.length)break;e.lineIndent>t&&B(e,`bad indentation of a sequence entry`),e.line===n&&e.input.charCodeAt(e.position)===45&&U(e.input.charCodeAt(e.position+1))&&B(e,`bad indentation of a sequence entry`)}return uo(e),!0}function cc(e,t,n,r){let i=!1,a=!1,o=!1,s=!1;if(e.firstTabInLine!==-1)return!1;let c=e.input.charCodeAt(e.position);for(;c!==0;){!i&&e.firstTabInLine!==-1&&(e.position=e.firstTabInLine,B(e,`tab characters must not be used in indentation`));let l=e.input.charCodeAt(e.position+1),u=e.line;if((c===63||c===58)&&U(l))o||=(so(e,e.position,r.anchorStart,r.anchorEnd,r.tagStart,r.tagEnd,I.BLOCK),!0),c===63?(i&&z(e),i=a=!0):(i||(z(e),a=!0),i=!1),e.position+=1,s=!0;else{i&&=(z(e),!1);let t=ts(e);if(!lc(e,n,2,!1,!0))break;if(e.line===u){for(c=e.input.charCodeAt(e.position);rs(c);)c=e.input.charCodeAt(++e.position);if(c===58){if(c=e.input.charCodeAt(++e.position),U(c)||B(e,`a whitespace character is expected after the key-value separator within a block mapping`),!o){for(ns(e,t),so(e,t.position,r.anchorStart,r.anchorEnd,r.tagStart,r.tagEnd,I.BLOCK),o=!0,lc(e,n,2,!1,!0),c=e.input.charCodeAt(e.position);rs(c);)c=e.input.charCodeAt(++e.position);e.position++}a=!0,s=i=!1}else if(a)B(e,`expected ':' after a mapping key`);else return r.anchorStart!==-1||r.tagStart!==-1?(ns(e,t),!1):!0}else if(a)B(e,`can not read a block mapping entry; a multiline key may not be an implicit key`);else return r.anchorStart!==-1||r.tagStart!==-1?(ns(e,t),!1):!0}if(lc(e,t,4,!0,s)&&(s=!1),i||(s&&=(z(e),!1)),W(e,!0),c=e.input.charCodeAt(e.position),(e.line===u||e.lineIndent>t)&&c!==0)B(e,`bad indentation of a mapping entry`);else if(e.lineIndent<t)break}return a?(i&&z(e),o&&uo(e),!0):!1}function lc(e,t,n,r,i,a=!0){e.depth>=e.maxDepth&&B(e,`nesting exceeded maxDepth (${e.maxDepth})`),e.depth++;let o=1,s=!1,c=!1,l=null,u=es(),d=n===4||n===3,f=d,p=d;if(r&&W(e,!0)&&(s=!0,o=e.lineIndent>t?1:e.lineIndent===t?0:-1),o===1)for(;;){let r=e.input.charCodeAt(e.position),i=ts(e);if(s&&o!==1&&(r===33||r===38))break;if(s&&p&&(u.tagStart!==-1||u.anchorStart!==-1)&&(r===33||r===38)){let n=ts(e),r=t+1;if(cc(e,e.position-e.lineStart,r,u)&&e.events[n.eventsLength]?.type===P.MAPPING)return e.depth--,!0;ns(e,n)}if(s&&(r===33&&u.tagStart!==-1||r===38&&u.anchorStart!==-1)||!rc(e,u,n===1)&&!ic(e,u))break;l===null&&(l=i),W(e,!0)?(s=!0,f=p,o=e.lineIndent>t?1:e.lineIndent===t?0:-1):f=!1}if(f&&=s||i,o===1||n===4){let r=n===1||n===2?t:t+1,i=e.position-e.lineStart;if(o===1){if(f&&(sc(e,i,u)||cc(e,i,r,u))||function(e,t,n){let r=e.input.charCodeAt(e.position),i=r===123,a=e.position,o=!0;if(r!==91&&r!==123)return!1;let s=i?125:93;for(i?so(e,a,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,I.FLOW):oo(e,a,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,I.FLOW),e.position++;e.input.charCodeAt(e.position)!==0;){oc(e,t);let n=e.input.charCodeAt(e.position);if(n===s)return e.position++,uo(e),!0;o?n===44&&B(e,`expected the node content, but found ','`):B(e,`missed comma between flow collection entries`);let r=!1,a=!1;n===63&&H(e.input.charCodeAt(e.position+1))&&(r=a=!0,e.position+=1,oc(e,t));let c=e.line,l=ts(e),u=lc(e,t,1,!1,!0);oc(e,t),n=e.input.charCodeAt(e.position),(i||a||e.line===c)&&n===58?(r=!0,e.position++,oc(e,t),i||co(e,l),u||z(e),lc(e,t,1,!1,!0)||z(e),oc(e,t),i||uo(e)):i&&r?(u||z(e),z(e)):i?z(e):r&&(co(e,l),u||z(e),z(e),uo(e)),(n=e.input.charCodeAt(e.position))===44?(o=!0,e.position++):o=!1}B(e,`unexpected end of the stream within a flow collection`)}(e,r,u))c=!0;else{let t=e.input.charCodeAt(e.position);if(l!==null&&a&&p&&!f&&t!==124&&t!==62){let t=ts(e),n=l.position-l.lineStart;ns(e,l),cc(e,n,r,es())&&e.events[t.eventsLength]?.type===P.MAPPING?c=!0:ns(e,t)}!c&&(d&&function(e,t,n){let r=e.input.charCodeAt(e.position),i=L.CLIP,a=-1,o=!1;if(r!==124&&r!==62)return!1;let s=r===124?F.LITERAL_BLOCK:F.FOLDED_BLOCK;for(e.position++;e.input.charCodeAt(e.position)!==0;){let n=e.input.charCodeAt(e.position),r=as(n);if(n===43||n===45)i!==L.CLIP&&B(e,`repeat of a chomping mode identifier`),i=n===43?L.KEEP:L.STRIP,e.position++;else if(r>=0)r===0&&B(e,`bad explicit indentation width of a block scalar; it cannot be less than one`),o&&B(e,`repeat of an indentation width identifier`),a=t+r-1,o=!0,e.position++;else break}let c=!1;for(;rs(e.input.charCodeAt(e.position));)c=!0,e.position++;c&&e.input.charCodeAt(e.position)===35&&tc(e),V(e.input.charCodeAt(e.position))?ls(e):e.input.charCodeAt(e.position)!==0&&B(e,`a line break is expected`);let l=o?a:-1,u=0,d=e.position,f=e.position;for(;e.input.charCodeAt(e.position)!==0;){let n=e.position,r=0;for(;e.input.charCodeAt(n+r)===32;)r++;let i=e.input.charCodeAt(n+r);if(i===0){l>=0?r>l&&(f=n+r):r>0&&(f=n+r);break}if(ec(e))break;if(!o&&l===-1&&V(i)&&(u=Math.max(u,r)),!o&&l===-1&&!V(i)&&(i===9&&r<t&&(e.position=n+r,B(e,`tab characters must not be used in indentation`)),r<u&&(e.position=n+r,B(e,`bad indentation of a mapping entry`))),l===-1&&i!==0&&!V(i)&&r<t){e.lineIndent=r,e.position=n+r;break}!o&&i!==0&&!V(i)&&l===-1&&(l=r);let a=l===-1?t+1:l;if(i!==0&&!V(i)&&r<a){e.lineIndent=r,e.position=n+r;break}tc(e),f=e.position,V(e.input.charCodeAt(e.position))&&(ls(e),f=e.position)}return nc(e,d,f),lo(e,d,f,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,s,i,l),!0}(e,r,u)||function(e,t,n){if(e.input.charCodeAt(e.position)!==39)return!1;e.position++;let r=e.position,i=!0;for(;e.input.charCodeAt(e.position)!==0;){let a=e.input.charCodeAt(e.position);if(a===39){if(e.input.charCodeAt(e.position+1)===39){i=!1,e.position+=2;continue}let t=e.position;return e.position++,lo(e,r,t,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,F.SINGLE_QUOTED,L.CLIP,-1,i),!0}V(a)?(i=!1,ac(e,t)):e.position===e.lineStart&&us(e)?B(e,`unexpected end of the document within a single quoted scalar`):a!==9&&a<32?B(e,`expected valid JSON character`):e.position++}B(e,`unexpected end of the stream within a single quoted scalar`)}(e,r,u)||function(e,t,n){if(e.input.charCodeAt(e.position)!==34)return!1;e.position++;let r=e.position,i=!0;for(;e.input.charCodeAt(e.position)!==0;){let a=e.input.charCodeAt(e.position);if(a===34){let t=e.position;return e.position++,lo(e,r,t,n.anchorStart,n.anchorEnd,n.tagStart,n.tagEnd,F.DOUBLE_QUOTED,L.CLIP,-1,i),!0}if(a===92){i=!1;let n=e.input.charCodeAt(++e.position);if(V(n))ac(e,t);else if(cs(n))e.position++;else{let t=ss(n);for(t===0&&B(e,`unknown escape sequence`);t-->0;)e.position++,os(e.input.charCodeAt(e.position))<0&&B(e,`expected hexadecimal character`);e.position++}}else V(a)?(i=!1,ac(e,t)):e.position===e.lineStart&&us(e)?B(e,`unexpected end of the document within a double quoted scalar`):a!==9&&a<32?B(e,`expected valid JSON character`):e.position++}B(e,`unexpected end of the stream within a double quoted scalar`)}(e,r,u)||function(e,t){if(e.input.charCodeAt(e.position)!==42)return!1;(t.anchorStart!==-1||t.tagStart!==-1)&&B(e,`alias node should not have any properties`),e.position++;let n=e.position;for(;e.input.charCodeAt(e.position)!==0&&!H(e.input.charCodeAt(e.position))&&!is(e.input.charCodeAt(e.position));)e.position++;return e.position===n&&B(e,`name of an alias node must contain at least one character`),function(e,t,n){e.events.push({type:P.ALIAS,anchorStart:t,anchorEnd:n})}(e,n,e.position),!0}(e,u)||function(e,t,n,r){if(!function(e,t){let n=e.input.charCodeAt(e.position),r=t===1;if(n===0||H(n)||n===35||n===38||n===42||n===33||n===124||n===62||n===39||n===34||n===37||n===64||n===96||r&&is(n))return!1;if(n===63||n===45){let t=e.input.charCodeAt(e.position+1);if(U(t)||r&&is(t))return!1}return!0}(e,n))return!1;let i=e.position,a=e.position,o=e.input.charCodeAt(e.position),s=n===1,c=!1;for(;o!==0&&!ec(e);){if(o===58){let t=e.input.charCodeAt(e.position+1);if(U(t)||s&&is(t))break}else if(o===35){if(H(e.input.charCodeAt(e.position-1)))break}else if(s&&is(o))break;else if(V(o)){let n=e.position,r=e.line,i=e.lineStart,a=e.lineIndent;if(W(e,!1),e.lineIndent>=t){c=!0,o=e.input.charCodeAt(e.position);continue}e.position=n,e.line=r,e.lineStart=i,e.lineIndent=a;break}rs(o)||(a=e.position+1),o=e.input.charCodeAt(++e.position)}return a!==i&&(nc(e,i,a),lo(e,i,a,r.anchorStart,r.anchorEnd,r.tagStart,r.tagEnd,F.PLAIN,L.CLIP,-1,!c),!0)}(e,r,n,u))&&(c=!0)}}else o===0&&(c=f&&sc(e,i,u))}return d&&=!c,!c&&(u.anchorStart!==-1||u.tagStart!==-1||d)&&(lo(e,-1,-1,u.anchorStart,u.anchorEnd,u.tagStart,u.tagEnd,F.PLAIN),c=!0),e.depth--,c||u.anchorStart!==-1||u.tagStart!==-1}function uc(e){if(e.lineIndent>0||e.input.charCodeAt(e.position)!==37)return!1;e.position++;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!H(e.input.charCodeAt(e.position));)e.position++;let n=e.input.slice(t,e.position),r=[];for(n.length===0&&B(e,`directive name must not be less than one character in length`);e.input.charCodeAt(e.position)!==0&&!V(e.input.charCodeAt(e.position));){for(;rs(e.input.charCodeAt(e.position));)e.position++;if(e.input.charCodeAt(e.position)===35||V(e.input.charCodeAt(e.position))||e.input.charCodeAt(e.position)===0)break;let t=e.position;for(;e.input.charCodeAt(e.position)!==0&&!H(e.input.charCodeAt(e.position));)e.position++;r.push(e.input.slice(t,e.position))}if(V(e.input.charCodeAt(e.position))&&ls(e),n===`YAML`){e.directives.some(e=>e.kind===`yaml`)&&B(e,`duplication of %YAML directive`),r.length!==1&&B(e,`YAML directive accepts exactly one argument`);let t=/^([0-9]+)\.([0-9]+)$/.exec(r[0]);t===null&&B(e,`ill-formed argument of the YAML directive`),parseInt(t[1],10)!==1&&B(e,`unacceptable YAML version of the document`),e.directives.push({kind:`yaml`,version:r[0]})}else if(n===`TAG`){r.length!==2&&B(e,`TAG directive accepts exactly two arguments`);let[t,n]=r;da.test(t)||B(e,`ill-formed tag handle (first argument) of the TAG directive`),ca.call(e.tagHandlers,t)&&B(e,`there is a previously declared suffix for "${t}" tag handle`),io.test(n)||B(e,`ill-formed tag prefix (second argument) of the TAG directive`),e.tagHandlers[t]=n,e.directives.push({kind:`tag`,handle:t,prefix:n})}return!0}function dc(e){e.directives=[],e.tagHandlers=Object.create(null);let t=!1;for(W(e,!0);uc(e);)t=!0,W(e,!0);let n=!1,r=!1,i=!0;if(e.lineIndent===0&&e.input.charCodeAt(e.position)===45&&e.input.charCodeAt(e.position+1)===45&&e.input.charCodeAt(e.position+2)===45&&U(e.input.charCodeAt(e.position+3))){n=!0;let t=e.line;e.position+=3,W(e,!0),i=e.line>t}else t&&B(e,`directives end mark is expected`);let a=e.events.length;if(!n&&e.position===e.lineStart&&e.input.charCodeAt(e.position)===46&&us(e)){e.position+=3,W(e,!0);return}if(function(e,t,n){e.events.push({type:P.DOCUMENT,explicitStart:t,explicitEnd:n,directives:e.directives})}(e,n,!1),lc(e,e.lineIndent-1,4,!1,i,i)||z(e),W(e,!0),e.position===e.lineStart&&us(e)&&(r=e.input.charCodeAt(e.position)===46)){let t=e.line;e.position+=3,W(e,!0),e.line===t&&e.position<e.length&&B(e,`end of the stream or a document separator is expected`)}let o=e.events[a];o?.type===P.DOCUMENT&&(o.explicitEnd=r),uo(e),!r&&e.position<e.length&&!ec(e)&&B(e,`end of the stream or a document separator is expected`)}var el={...ao,...ui};function tl(e,t={}){let n={...el,...t},r=String(e),i=Object.keys(ao),a=Object.keys(ui);return function(e,t){let n={...ui,...t,events:e,documents:[],eventIndex:0,position:0,frames:[],anchors:new Map,nodeTags:new Map,tagHandlers:Object.create(null),totalMergeKeys:0,aliasCount:0};for(;n.eventIndex<n.events.length;){let e=n.events[n.eventIndex++];switch(n.position=di(e),e.type){case P.DOCUMENT:n.anchors=new Map,n.nodeTags=new Map,n.aliasCount=0,n.tagHandlers=Object.create(null);for(let t of e.directives)t.kind===`tag`&&(n.tagHandlers[t.handle]=t.prefix);n.frames.push({kind:`document`,position:n.position,value:void 0,hasValue:!1});break;case P.SCALAR:{let{value:t,tag:r}=ta(n,e);sa(n,e,t,r,!0),oa(n,t,r);break}case P.SEQUENCE:{let t=na(n,e,`tag:yaml.org,2002:seq`),r=n.schema.lookupSequenceTag(t);r||R(n,`unknown sequence tag !<${t}>`);let i=r.create(t),a=sa(n,e,i,r,r.carrierIsResult);n.frames.push({kind:`sequence`,position:n.position,value:i,tag:r,anchor:a,index:0});break}case P.MAPPING:{let t=na(n,e,`tag:yaml.org,2002:map`),r=n.schema.lookupMappingTag(t);r||R(n,`unknown mapping tag !<${t}>`);let i=r.create(t),a=sa(n,e,i,r,r.carrierIsResult);n.frames.push({kind:`mapping`,position:n.position,value:i,tag:r,anchor:a,key:void 0,keyPosition:n.position,hasKey:!1,keyIsMerge:!1,overridable:null});break}case P.ALIAS:{n.maxAliases!==-1&&++n.aliasCount>n.maxAliases&&R(n,`aliases exceeded maxAliases (${n.maxAliases})`);let t=n.source.slice(e.anchorStart,e.anchorEnd),r=n.anchors.get(t);r||R(n,`unidentified alias "${t}"`),r.isValueFinal||R(n,`recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`),oa(n,r.value,r.tag);break}case P.POP:{let e=n.frames.pop();if(e.kind===`mapping`&&e.hasKey&&(n.position=e.keyPosition,R(n,`incomplete mapping pair in event stream`)),e.kind===`document`)n.documents.push(e.value);else{let t=e.tag.carrierIsResult?e.value:ea(n,e.position,e.tag,e.value);e.anchor&&(e.anchor.value=t,e.anchor.isValueFinal=!0),oa(n,t,e.tag)}}}}return n.documents}(function(e,t){let n=e.length,r={...ao,...t,input:`${e}\0`,length:n,position:0,line:0,lineStart:0,lineIndent:0,firstTabInLine:-1,depth:0,directives:[],tagHandlers:Object.create(null),events:[]},i=e.indexOf(`\0`);for(i!==-1&&sr.throwAt(e,i,`null byte is not allowed in input`,r.filename);r.position<r.length&&(ds(r),W(r,!0),!(r.position>=r.length));){let e=r.position;dc(r),r.position===e&&B(r,`can not read a document`)}return r.events}(r,on(n,i)),{...on(n,a),source:r})}function nl(e,t){return!!(e&1<<t)}var rl={applyQuoteFlowKeysOption:function(e){e.presenterOptions.quoteFlowKeys&&e.isKey&&e.flowOnly&&e.style===F.PLAIN&&(e.style=F.DOUBLE_QUOTED)},doubleQuoteForInvisibles:function(e){e.style===F.PLAIN&&/[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value)&&(e.style=F.DOUBLE_QUOTED)},doubleQuoteWhitespaceOnly:function(e){e.style===F.PLAIN&&/^\s+$/.test(e.node.value)&&(e.style=F.DOUBLE_QUOTED)},applyForceQuotesOption:function(e){e.presenterOptions.forceQuotes&&(e.isKey||e.style!==F.PLAIN||e.node.tag===e.presenterOptions.schema.defaultScalarTag.tagName&&(e.style=e.node.value.includes(`
`)?F.DOUBLE_QUOTED:il(e)))},tryLongOrMultilineAsBlock:function(e){if(e.style!==F.PLAIN||e.isKey)return;let t=e.node.value,n=t.indexOf(`
`)!==-1;if(!nl(e.allowedStylesMask,F.LITERAL_BLOCK)){n&&(e.style=F.DOUBLE_QUOTED);return}let r=e.presenterOptions.lineWidth;if(r===-1){n&&(e.style=F.LITERAL_BLOCK);return}let i=Math.max(Math.min(r,40),r-e.shiftOfContent),a=0,o=!1;for(;a<=t.length;){let e=t.length,n=t.indexOf(`
`,a);n!==-1&&(e=n);let r=t.slice(a,e);if(r.length>i&&r[0]!==` `&&/ [^ \t]/.test(r)&&(o=!0),n===-1)break;a=n+1}o?e.style=F.FOLDED_BLOCK:n&&(e.style=F.LITERAL_BLOCK)},quoteInvalidPlain:function(e){e.style===F.PLAIN&&!nl(e.allowedStylesMask,F.PLAIN)&&(e.style=il(e))},fallbackToDoubleQuoted:function(e){nl(e.allowedStylesMask,e.style)||(e.style=F.DOUBLE_QUOTED)}};function il(e){return e.presenterOptions.quoteStyle===`single`&&nl(e.allowedStylesMask,F.SINGLE_QUOTED)?F.SINGLE_QUOTED:F.DOUBLE_QUOTED}var al=`[ \\t]`,ol=`(?:(?!(?:[\\n\\r]|\\uFEFF))[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}])`,sl=`(?:(?!${al})${ol})`,cl=`[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]`,ll=`[-?:,\\[\\]{}#&*!|>'"%@\`]`,ul=`(?:(?![,\\[\\]{}])${sl})`,dl=`(?:(?:(?!${ll})${sl})|[?:-](?=${sl}))`,eu=`(?:(?:(?!${ll})${sl})|[?:-](?=${ul}))`,tu=`(?:(?:(?![:#])${sl})|:(?=${sl}))#*`,nu=`(?:(?:(?![:#])${ul})|:(?=${ul}))#*`,ru=`(?:${al}*${tu})*`,iu=`(?:${al}*${nu})*`,au=`${dl}#*${ru}`,ou=`${eu}#*${iu}`,su=`\\n+${tu}${ru}`,cu=`\\n+${nu}${iu}`,lu=`${au}(?:${su})*`,uu=`${ou}(?:${cu})*`;RegExp(`^(?:${lu})$`,`u`),RegExp(`^(?:${uu})$`,`u`),RegExp(`^(?:${au})$`,`u`),RegExp(`^(?:${ou})$`,`u`),RegExp(`^(?:${cl})*$`,`u`),RegExp(`^(?:${cl}|\\n)*$`,`u`),RegExp(`^(?:${ol}|\\n)*$`,`u`),Object.keys(rl).map(e=>Reflect.get(rl,e)),P.DOCUMENT,P.SEQUENCE,P.MAPPING,P.SCALAR,P.ALIAS,P.POP,F.PLAIN,F.SINGLE_QUOTED,F.DOUBLE_QUOTED,F.LITERAL_BLOCK,F.FOLDED_BLOCK,I.BLOCK,I.FLOW,L.CLIP,L.STRIP,L.KEEP;var du=Object.assign({"./data/song_metadata/Alan Wake.yaml":`- name: Dark, Twisted and Cruel
  tags: Workout, Games
  url: https://www.youtube.com/watch?v=KeFnW61d8lc
  creators: Paleface

- name: Wide Awake
  tags: Games
  url: https://www.youtube.com/watch?v=RLZ7peL-j_U
  creators: Jaimes

- name: The Poet and the Muse
  tags: Games
  url: https://www.youtube.com/watch?v=GLxb7m0j5Jg
  creators: Old Gods of Asgard

- name: Follow You Into The Dark
  tags: Games
  url: https://www.youtube.com/watch?v=I00GkC8feDU
  creators: RAKEL
`,"./data/song_metadata/Anime.yaml":`- name: Near
  tags: Deathnote
  url: https://www.youtube.com/watch?v=IwgICbILJ9o
  creators: CJ Music

- name: L x Light
  tags: Deathnote
  url: https://www.youtube.com/watch?v=EJ9Ohx3z2sw
  creators: CJ Music

- name: Golden Time Lover
  tags: Full Metal Alchemist
  url: https://www.youtube.com/watch?v=nrjVPZP1JIw
  creators: Studio Yuraki

- name: Period
  tags: Full Metal Alchemist
  url: https://www.youtube.com/watch?v=OcEPi99RcA4
  creators: Studio Yuraki

- name: Again
  tags: Full Metal Alchemist
  url: https://www.youtube.com/watch?v=IE1jTr-4U-E
  creators: Studio Yuraki

- name: Inochi no Namae
  tags: Ghibli, Spirited Away
  url: https://www.youtube.com/watch?v=U9RxGijXy4g
  creators: Joe Hisaishi

- name: Rivers in the Desert
  tags: Persona 5
  url: https://www.youtube.com/watch?v=lvuHvXsZPrk
  creators: ""

- name: Guess Who Is Back
  tags: Black Clover
  url: https://www.youtube.com/watch?v=mggfo-WkpQQ
  creators: AmaLee
  notes: "TODO: clip start"

- name: Gurenge (Metal)
  tags: Demon Slayer
  url: https://www.youtube.com/watch?v=cZXtDIkFYUY
  creators: Jonathan Young, Miami Dolphin

- name: Gurenge (Alternate)
  tags: Demon Slayer
  url: https://www.youtube.com/watch?v=KqRl5OAFYCQ
  creators: MattyyyM, Rainych, Shayne Orok, Fonzi M, Drumstick, Rufus Mann

- name: Legends Never Die
  tags: League of Legends
  url: https://www.youtube.com/watch?v=r6zIGXun57U
  creators: Against the Current

- name: A Cruel Angel's Thesis
  tags: Neon Genesis
  url: https://www.youtube.com/watch?v=mAt7E6t5lkg
  creators: Rachie
  notes: "TODO: clip start"

- name: Island Song
  tags: Adventure Time
  url: https://www.youtube.com/watch?v=xXQNdUpCQzw
  creators: Ashley Eriksson

- name: Falling Up
  tags: Workout
  creators: Stray Kids

- name: BELIEVE
  tags: Workout
  creators: NiziU

- name: Abyss
  tags: Workout
  creators: YUNGBLUD

- name: SLUMP (Japanese)
  tags: Workout
  creators: Shayne Orok

- name: SLUMP
  tags: Workout
  creators: Stray Kids

- name: Dark Aria
  tags: Workout
  creators: Akuro Soren

- name: Irregular God
  tags: Workout
  creators: Kevin Penkin

- name: Like Flames
  tags: Workout
  creators: MindaRyn

- name: Nobody
  creators: OneRepublic

- name: Reincarnate
  creators: Takuma Terashima

- name: Unlasting (English)
  creators: AirahTea

- name: Unlasting (German)
  tags: Workout
  creators: Jinja

- name: Unlasting
  creators: LiSA

- name: Takedown
  creators: Huntrix

- name: Golden
  creators: Huntrix

- name: Mukanjyo (Metal)
  tags: Vinland Saga, Workout
  creators: Jonathan Young, Crimson & Villainous

- name: Mukanjyo
  tags: Vinland Saga
  creators: Survive Said The Prophet

- name: Torches (English)
  tags: Vinland Saga, Workout
  creators: mewsic

- name: Torches
  tags: Vinland Saga
  creators: Aimer

- name: Odd Future (Metal)
  tags: My Hero Academia, Workout
  creators: Jonathan Young

- name: Odd Future (Alternative)
  tags: My Hero Academia, Workout
  creators: NateWantsToBattle
`,"./data/song_metadata/Attacking Titan.yaml":`# It goes without saying that Hiroyuki Sawano is the genius deserving of all credit for the amazing OST quality overall.
# The vast majority of all songs were originally created by their team.
# Other performers throughout these lists perfected the work in only minor ways.
# A mix of the classic official soundtrack and remasters or English covers by YouTubers.
# TODO: might be able to get the high-quality WAV versions
# from Sam Kim via Patreon: https://www.patreon.com/samuelkimmusic

- name: Vogel im Kafig
  tags: Trailer
  url: https://www.youtube.com/watch?v=JhneYvEsxdQ
  creators: Hiroyuki Sawano
  notes: The original, slowed with reverb.

- name: Titan Invasion
  tags: Primary
  url: https://www.youtube.com/watch?v=9xYHA2jtOeE
  creators: Jenny
  notes: |
      Renamed from "attack ON titan" (with special characters); potential naming conflict with another song named
      "Titan Invasion".

- name: Eye Water (Guitar)
  tags: Primary, Guitar, Emotional
  url: https://www.youtube.com/watch?v=w9nRnka-c6Y
  creators: Hiroyuki Sawano

- name: Three-Dimensional Maneuver
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=pX0uMt5I51k
  creators: Hiroyuki Sawano

- name: Reluctant Heroes
  tags: Primary, Workout
  url: https://www.youtube.com/watch?v=9C19C6H9_Ug
  creators: NateWantsToBattle

- name: Counterattack
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=w5Bi5YtvJFA
  creators: Hiroyuki Sawano
  notes: "TODO: Need to clip in half"

- name: Guren no Yumiya
  tags: Primary
  url: https://www.youtube.com/watch?v=aFcfgHfEEsw
  creators: NateWantsToBattle

- name: XL-TT
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=6tMhkQ520Sk
  creators: Hiroyuki Sawano
  notes: "TODO: could probably clip first few seconds"

- name: EMA
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=CaiIEGKGh_c
  creators: Hiroyuki Sawano

- name: Building Blocks
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=B4SpqsRLPHc
  creators: Hiroyuki Sawano

- name: Female Titan
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=0Vs2beUh3k8
  creators: Hiroyuki Sawano

- name: Berserk
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=LmPH8BTwPKU
  creators: Hiroyuki Sawano

- name: Calling Out Your Name
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=hBdWb34RKwc
  creators: Hiroyuki Sawano
  notes: This is the Lost Girls version, which is superior to the classic.

- name: Shinzou wo Sasageyo
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=bvTtZhFnI6E
  creators: Linked Horizon
  notes: |
      It's strangely difficult to find this mid-length version.
      The full version by Linked Horizon is ridiculously long and gets stale in the middle.
      Most versions are < 1:30.

- name: Eye Water
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=GxqirT3mt_U
  creators: Hiroyuki Sawano

- name: Call of Silence
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=jsUqStV7V-w
  creators: Hiroyuki Sawano

- name: Identity
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=Lccq_W--Dh8
  creators: Hiroyuki Sawano
  notes: "TODO: clip into separate songs?"

- name: Power of Command
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=6LEn3ysKb8Q
  creators: Hiroyuki Sawano
  notes: "TODO: need to clip only most relevant inner section, possibly split into separate songs..."

- name: Retreat
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=8LBDcocrt-Q
  creators: Hiroyuki Sawano
  notes: "TODO: clip/reduce down to relevant part?"

- name: Red Swan
  tags: Primary
  url: https://www.youtube.com/watch?v=r1XE8ON8fos
  creators: Yoshiki, Hyde

- name: Ackermann
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=36xEVAg3Eis
  creators: Hiroyuki Sawano

- name: Zero Eclipse
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=TH4V94gBoXA
  creators: Hiroyuki Sawano

- name: Barricades (Orchestral)
  tags: Primary, Orchestral
  url: https://www.youtube.com/watch?v=8yfXFFki6Y8
  creators: Kyokuro
  notes: This one is hard to find, there are so many different remixes of Barricades...

- name: Counterattack (Guitar)
  tags: Primary, Guitar
  url: https://www.youtube.com/watch?v=YEjFCdmuiq8
  creators: Mica Caldito
  notes: "TODO: clip DOA into a separate song"

- name: Beautiful Cruel World
  tags: Primary
  url: https://www.youtube.com/watch?v=zRq2Wcu1h6U
  creators: AmaLee
  notes: "TODO: needs clipping at the start"

- name: Apple Seed
  tags: Primary, Original, Workout
  url: https://www.youtube.com/watch?v=Tgli1xUKX5s
  creators: Hiroyuki Sawano

- name: Death
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=IoAOvpK8ZK0
  creators: Hiroyuki Sawano
  notes: "TODO: needs clipping at the end"

- name: My War (Ending)
  tags: Primary
  url: https://www.youtube.com/watch?v=TjP84y6_IMg
  creators: Jenny
  notes: |
      Best English cover for the middle theme, though not the absolute best vocals possible.
      The haunting start is not quite as good as PelleK but the rest of the vocals (but not the track) is much better.

- name: Call Your Heroes
  tags: Trailer
  url: https://www.youtube.com/watch?v=A5A1uAd2J9c
  creators: AmaLee
  notes: Custom mix of multiple themes.

- name: Barricades (Trailer)
  tags: Trailer
  url: https://www.youtube.com/watch?v=tRjXmWNUsK8
  creators: Samuel Kim

- name: The Rumbling (Emotional)
  tags: Trailer, Emotional
  url: https://www.youtube.com/watch?v=ZzKRmTVPZ94
  creators: Amy B
  notes: Most emotional version of this one.

- name: Ashes on the Fire
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=wQUH06QRCi4
  creators: Kohta Yamamoto
  notes: Another case of the original song metadata being corrupted somehow and throwing off VLC playlists...

- name: The Other Side of the Sea
  tags: Primary
  url: https://www.youtube.com/watch?v=2rU1qfwtJpA
  creators: Samuel Kim

- name: Warhammer
  tags: Primary
  url: https://www.youtube.com/watch?v=rKNQHBl_Zmk
  creators: Samuel Kim

- name: Transformation
  tags: Primary
  url: https://www.youtube.com/watch?v=EPdNwZEaE60
  creators: Samuel Kim

- name: Counterattack (Sasha)
  tags: Primary
  url: https://www.youtube.com/watch?v=3Ki8c4exFPY
  creators: Samuel Kim
  notes: "TODO: Maybe clip and copy first part to serve as pre-Ashes intro after Boko no Sensou?"

- name: Zero Silence
  tags: Primary
  url: https://www.youtube.com/watch?v=eefNPsDAPQk
  creators: Samuel Kim
  notes: Blend of Call of Silence and Zero Eclipse.

- name: Cost of Freedom
  tags: Primary
  url: https://www.youtube.com/watch?v=Md0WKA05dkw
  creators: Samuel Kim

- name: The Rumbling (Short)
  tags: Primary
  url: https://www.youtube.com/watch?v=6zsDmeTr2_k
  creators: Shayne Orok
  notes: Better vocals than the classic.

- name: Footsteps of Doom
  tags: Primary
  url: https://www.youtube.com/watch?v=4cPvtOfkkIM
  creators: Samuel Kim
  notes: Technically a cross with another theme as well.

- name: Barricades
  tags: Primary
  url: https://www.youtube.com/watch?v=pe9tut8EN8c
  creators: Kyle Brook
  notes: Best vocal and band cover; many others with more views+likes (in December 2024), which is so sad...

- name: Fall of Paradise
  tags: Primary
  url: https://www.youtube.com/watch?v=P9sFbJLrsTc
  creators: Samuel Kim

- name: Defending Freedom
  tags: Primary
  url: https://www.youtube.com/watch?v=2V4ODrOp1jM
  creators: Samuel Kim

- name: Bauklotze
  tags: Primary
  url: https://www.youtube.com/watch?v=8NvUpA2FvUI
  creators: B-Lion
  notes: |
      Vocals are superior to the classic.
      Has almost no exposure compared to the other covers despite being the absolute best.

- name: Before Lights Out
  tags: Primary
  url: https://www.youtube.com/watch?v=KAe3CHA4vU8
  creators: Samuel Kim

- name: Splinter Wolf
  tags: Primary, Workout
  url: https://www.youtube.com/watch?v=ZBLoZczkQYc
  creators: Hurakion

- name: Final Battle
  tags: Primary
  url: https://www.youtube.com/watch?v=9HaB4cVSNnw
  creators: Samuel Kim
  notes: "TODO: split the latter part into separate entry that goes after Yamanaiame?"

- name: Call of Silence (Emotional)
  tags: Primary, Emotional
  url: https://www.youtube.com/watch?v=RsUl6hTWyPY
  creators: PianoPrinceOfAnime
  notes: |
      Much softer and more powerful than any other cover or the original.
      Another one where the upload gets much less attention than other covers despite being much better...

- name: Yamanaiame
  tags: Primary, Workout
  url: https://www.youtube.com/watch?v=3Zd7kjXVTAg
  creators: Hurakion, Tempered Lion, Chryels

- name: Aftermath
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=eTny2eJhJXY
  creators: Hiroyuki Sawano

- name: So Ist es Immer
  tags: Primary, Original
  url: https://www.youtube.com/watch?v=VE866qNUbwk
  creators: Hiroyuki Sawano

- name: Reluctant Heroes (Emotional)
  tags: Primary, Emotional
  url: https://www.youtube.com/watch?v=bOFhatyCEhQ
  creators: AmaLee
  notes: |
      Not 100% crazy about the vocals but the idea is good.
      Best lyrics.

- name: Under the Tree (Emotional)
  tags: Primary, Emotional
  url: https://www.youtube.com/watch?v=3V7pjl3H3Yk
  creators: Samuel Kim, Lorien
  notes: |
      Best form of this song; the original metal version was not the best way to go for an emotional take.
      Though I do wish it ended with the 'I will take you...' trailing off with reverb at the end.
      Original song metadata is corrupted somehow and throws off VLC playlists...

- name: Vogel im Kafig (Original)
  tags: Original
  url: https://www.youtube.com/watch?v=H76_uW1Fnso
  creators: Hiroyuki Sawano

- name: Attack on Titan
  tags: Original
  url: https://www.youtube.com/watch?v=jfAbX-Fg9N0
  creators: Hiroyuki Sawano

- name: Reluctant Heroes (No Regrets)
  tags: Original
  url: https://www.youtube.com/watch?v=LfmhBqGNErU
  creators: Hiroyuki Sawano
  notes: |
      Note that this is not the actual original Reluctant Heroes from Season 1, which does not appear in any of
      these listings because everything else here is better in some way or another.

- name: 0Sk
  tags: Original
  url: https://www.youtube.com/watch?v=nY7YSWWPmkQ
  creators: Hiroyuki Sawano

- name: Yamanaiame (Original)
  tags: Original
  url: https://www.youtube.com/watch?v=O_mvk2_MXtA
  creators: Hiroyuki Sawano

- name: Guren no Yumiya (Original)
  tags: Original
  url: https://www.youtube.com/watch?v=CgAeJxvFubI
  creators: Linked Horizon

- name: Jiyu no Tsubasa
  tags: Original
  url: https://www.youtube.com/watch?v=W8UNLOOogU4
  creators: Linked Horizon
  notes: Wish there was a way to remove audience noise.

- name: Call of Silence (Original)
  tags: Original
  url: https://www.youtube.com/watch?v=B-1ZzOp0UUA
  creators: Hiroyuki Sawano

- name: Boku no Sensou (Full)
  tags: Original
  url: https://www.youtube.com/watch?v=sXiOuwlcn3U
  creators: SiM
  notes: aka My War

- name: Barricades (Original)
  tags: Original
  url: https://www.youtube.com/watch?v=BXsjKvdEae4
  creators: Hiroyuki Sawano
  notes: Good backtrack but the vocals fall short of other performers.

- name: The Rumbling (Full)
  tags: Original
  url: https://www.youtube.com/watch?v=s4LqBi563GQ
  creators: SiM

- name: Aftermath (No Regrets)
  tags: Original
  url: https://www.youtube.com/watch?v=iW3NGzslPik
  creators: Hiroyuki Sawano

- name: Under the Tree
  tags: Original
  url: https://www.youtube.com/watch?v=IPX-L2F78fU
  creators: SiM

# These are either background tracks or otherwise can't figure out where best they belong in the Primary tag

- name: Daily Life
  tags: Original, Secondary
  url: https://www.youtube.com/watch?v=S4VIQJq8MCA
  creators: Hiroyuki Sawano

- name: Rittaikidou
  tags: Secondary
  url: https://www.youtube.com/watch?v=Rtzif7t2aHY
  creators: Hurakion

- name: This is Freedom
  tags: Secondary
  url: https://www.youtube.com/watch?v=_7vI-fC1B0Q
  creators: Samuel Kim

- name: Akuma no Ko
  tags: Secondary
  url: https://www.youtube.com/watch?v=zW_tg3tr3ak
  creators: Samuel Kim
  notes: Corresponds to the colors of the world speech at the end, but where should it belong?

- name: Akuma no Ko (English)
  tags: Secondary
  url: https://www.youtube.com/watch?v=m8s0Qp64uM4
  creators: AmaLee
  notes: |
      Sufficiently different from the original Akuma no Ko to exist in the same list.
      Deep piano chords really hit; great vocals too, good lyrical translation.

- name: Beautiful Cruel World
  tags: Secondary
  url: https://www.youtube.com/watch?v=O03MsgW8X1k
  creators: The Evolved
  notes: |
      Groovy.
      Just can't figure out where it could fit in the main listing...
      Amazing how little views this has...

- name: Apple Seed (Epic)
  tags: Secondary
  url: https://www.youtube.com/watch?v=1e_xCN1R2og
  creators: Hurakion
  notes: |
      Crossed with the Hashira (Demon Slayer) theme.
      Sounds great, just can't figure out where it's best in the main order...

- name: Paths
  tags: Secondary
  url: https://www.youtube.com/watch?v=5ahz_GcK6ew
  creators: Hurakion
  notes: Great and epic, just can't figure out where to fit.

- name: Wandering
  tags: Secondary
  url: https://www.youtube.com/watch?v=IjCLodK3Slg
  creators: Hiroyuki Sawano
  notes: Possibly for the time Eren wandered across the sea?

# Alternate versions

- name: Titan Invasion (English)
  tags: Alternate
  url: https://www.youtube.com/watch?v=Gi2Nd9k1CLE
  creators: Crystilo

- name: Eye Water (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=5JKLX-cw9Sw
  creators: Samuel Kim

- name: Counterattack (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=ikmBtnYCvaA
  creators: Tony Anthony
  notes: Higher def, more orchestral.

- name: Counterattack (Slower)
  tags: Alternate
  url: https://www.youtube.com/watch?v=X1Ljz5rEwgA
  creators: Hurakion
  notes: Great acoustics. Maybe too slow?

- name: Beautiful Cruel World
  tags: Alternate
  url: https://www.youtube.com/watch?v=zRq2Wcu1h6U
  creators: AmaLee
  notes: Not as good as The Evolved version, but still decent.

- name: Beautiful Cruel World (Emotional)
  tags: Alternate, Emotional
  url: https://www.youtube.com/watch?v=BYd_6nFWGV4
  creators: BriCie
  notes: Softer than the others.

- name: Weight of Lives
  tags: Alternate
  url: https://www.youtube.com/watch?v=7PUALY6eE7o
  creators: Samuel Kim
  notes: Extended, mixed version of Berserk theme.

- name: Guren no Yumiya (English Metal)
  tags: Alternate
  url: https://www.youtube.com/watch?v=aFcfgHfEEsw
  creators: Jonathan Young

- name: Guren no Yumiya (English Pop)
  tags: Alternate
  url: https://www.youtube.com/watch?v=Czam1dKjoCc
  creators: AmaLee
  notes: "TODO: all AmaLee need intro/outro's clipped"

- name: Shinzou wo Sasageyo (English)
  tags: Alternate
  url: https://www.youtube.com/watch?v=6Lhw-o-iO6g
  creators: NateWantsToBattle

- name: Red Swan (Full English)
  tags: Alternate
  url: https://www.youtube.com/watch?v=QCqV0wtUh1w
  creators: AmaLee

- name: Red Swan (Full English, Male Vocals, Softer)
  tags: Alternate, Emotional
  url: https://www.youtube.com/watch?v=N4jQu3NCQw4
  creators: GoldenBoys
  notes: |
      Longer than AmaLee's, slightly more favorable lyrics.
      Their video gave full credit to Yoshiki & Hyde, unlike AmaLee's.

- name: Zero Eclipse (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=P11TPsyPw3U
  creators: Mike Reed IX
  notes: Partly LoFi? The end diverges into other themes though?

- name: Zero Eclipse (Pure Piano)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=rabg6NUg-wU
  creators: PianoDeuss
  notes: Video has sheet music (unsure about MIDI file), looks like something I could actually learn!

- name: My War (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=4hcagmvPbLw
  creators: Samuel Kim
  notes: |
      TODO: split at the halfway point; has both a pure orchestral and slightly lyrical version here.
      Would REALLY love to get the haunting vocal dissonance in the PelleK or Jenny version added at the start.
      Best orchestral/symphonic integration.

- name: My War
  tags: Alternate
  url: https://www.youtube.com/watch?v=HHZySYoyYL4
  creators: NateWantsToBattle
  notes: Best metal backtrack, vocals are mid.

- name: My War (Metal)
  tags: Alternate
  url: https://www.youtube.com/watch?v=9UoSWia5g6g
  creators: PelleK

- name: Ashes on the Fire (Alternate)
  tags: Alternate
  url: https://www.youtube.com/watch?v=qwkbmJEXQtE
  creators: PianoPrinceOfAnime
  notes: Overall lower sound quality than the Yamamoto one.

- name: Akuma no Ko (Shorter)
  tags: Alternate
  url: https://www.youtube.com/watch?v=ql9bKA8p3uA
  creators: Shayne Orok
  notes: More interesting vocals than the original, but not necessarily better overall.

- name: Call of Silence (Alternate)
  tags: Alternate
  url: https://www.youtube.com/watch?v=xwQBdJod2VI
  creators: Samuel Kim
  notes: Not bad just too thematically similar to other better ones.

- name: Barricades (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=yGgmNBx_koE
  creators: Samuel Kim

- name: The Rumbling (English Metal)
  tags: Alternate, Workout
  url: https://www.youtube.com/watch?v=XobTQPudYRw
  creators: Jonathan Young

- name: The Rumbling (LoFi)
  tags: Alternate, LoFi
  url: https://www.youtube.com/watch?v=osWT-nzR4FE
  creators: Samuel Kim

- name: The Rumbling (Piano LoFi)
  tags: Alternate, LoFi, Piano
  url: https://www.youtube.com/watch?v=oHwahhmqgY0
  creators: Kioshi

- name: The Dogs (Orchestral)
  tags: Original, Alternate, Orchestral
  url: https://www.youtube.com/watch?v=QRDmHhhH1pw
  creators: by Hiroyuki Sawano

- name: The Dogs (Female Vocals)
  tags: Alternate
  url: https://www.youtube.com/watch?v=zIMN92K7ctI
  creators: Chryels

- name: So Ist es Immer (Piano Duet)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=yS-o_J3NPrc
  creators: Samuel Kim
  notes: |
      Better vocals than the original, but the guitar is quite crucial so this falls short.
      TODO: splice out the Anime injections partway.

- name: So Ist es Immer (Piano)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=lwrqFONNxVU
  creators: PianoDeuss
  notes: Looks like it has a flowkey as well! Wish the tempo was a bit faster.

# There are many covers of Vogel im Kafig (no good English versions though, the lyrics are too odd...)

- name: Vogel im Kafig (Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=6Ulso8te6lc
  creators: Samuel Kim

- name: Vogel im Kafig (Grissini Project, Orchestral)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=i9SwzEhfBLc
  creators: Grissini Project
  notes: Remaster, best vocals of any, but the overall mix isn't as good as the one selected above.

- name: Vogel im Kafig (Grissini Project, Quartet)
  tags: Alternate, Orchestral
  url: https://www.youtube.com/watch?v=ajJanul_K4k
  creators: Grissini Project
  notes: |
      Mix is better than other Grissini one, vocals still incredible.
      Slower pace and so closer to what I love about the primary selected one.
      But missing the orchestral element.

- name: Vogel im Kafig (Piano)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=L8YIB2L6g3E
  creators: PianoDeuss
  notes: Looks like it has a flowkey as well!

# There are also so many miscellaneous covers of Reluctant Heroes... Not one of them is completely perfect.
# The biggest issue is the repetitive nature of the lyrics. They could easily be extended to not repeat so much.

- name: Reluctant Heroes (Soft Piano)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=5ESySBbv4B8
  creators: Kato

- name: Reluctant Heroes (LoFi Hip Hop)
  tags: Alternate, LoFi
  url: https://www.youtube.com/watch?v=o_MgS_6nBcg
  creators: Atemu

- name: Reluctant Heroes (Guitar, Folky)
  tags: Alternate, Guitar
  url: https://www.youtube.com/watch?v=fpGMIoFmkxg
  creators: Mica Caldito
  notes: |
      Not crazy about the actual vocals but they aren't terrible.
      Dislike some of the huge swings (too country), nor frequency of the lesser ones.
      Lyrics are pretty good, just slightly over-repetitive.
      Tempo is probably one of the best, though. Not too slow or fast.

- name: Reluctant Heroes (Piano)
  tags: Alternate, Piano
  url: https://www.youtube.com/watch?v=3bepx_LeIuI
  creators: Tara St. Michel
  notes: Not the best vocals. Nice background chords.

- name: Call Your Name (Instrumental)
  tags: Original, Orchestral
  url: https://www.youtube.com/watch?v=8J9j3ZJ2Z1I
  creators: Hiroyuki Sawano

- name: My War (LoFi)
  tags: Alternate, LoFi
  url: https://youtu.be/oCXIEfHR1Qk
  creators: Kijugo

- name: Call of Silence (LoFi)
  tags: Alternate, LoFi
  url: https://music.youtube.com/watch?v=e6yanHub9Jg
  creators: Mik & Samuel Kim

- name: Guren no Yumiya (LoFi)
  tags: Alternate, LoFi
  url: https://music.youtube.com/watch?v=1IFK6tmSGhg
  creators: luvbyrd

- name: Zero Eclipse (LoFi)
  tags: Alternate, LoFi
  url: https://music.youtube.com/watch?v=nyPPSvaCCZQ
  creators: Mik & Samuel Kim

- name: Boku no Sensou (LoFi)
  tags: Anime, LoFi
  creators: kurochuu

- name: Call Your Name (Original)
  tags: Original
  url: https://music.youtube.com/watch?v=oLyXJHsYCq8
  creators: Hiroyuki Sawano
  notes: This is technically the true 'original', but I dislike the vocals (but love the backtrack).

- name: Yamanaiame (Original, Instrumental)
  tags: Original, Instrumental
  url: https://music.youtube.com/watch?v=At4FwcULnDk
  creators: Hiroyuki Sawano
`,"./data/song_metadata/Dark Souls.yaml":`- name: Fading Light
  tags: Games
  url: https://www.youtube.com/watch?v=WCgmF9a9uG0
  creators: Aviators
  notes: SoulSong version.

- name: Dreams of the Deep
  tags: Games
  url: https://www.youtube.com/watch?v=iTJiMHDIrqE
  creators: Aviators

- name: Follow You Down
  tags: Games
  url: https://www.youtube.com/watch?v=qcFED7j_hyA
  creators: Aviators, 4everfreebrony

- name: Dystopian Fiction
  tags: Games
  url: https://www.youtube.com/watch?v=g1On6366zOw
  creators: Aviators

- name: The Wall of Sleep
  tags: Games
  url: https://www.youtube.com/watch?v=j1gFuRbNKHs
  creators: Aviators

- name: Bleeding Sun
  tags: Games
  url: https://www.youtube.com/watch?v=BER5ugMOArg
  creators: Aviators

- name: Fires Fade
  tags: Games
  url: https://www.youtube.com/watch?v=Y_PITYbmrjU
  creators: Miracle of Sound

- name: Dark Souls 1 Prologue
  tags: Games
  url: https://www.youtube.com/watch?v=to90vjaAl2k
  creators: ""

- name: Dark Souls 3 Prologue
  tags: Games
  url: https://www.youtube.com/watch?v=XFbl25KwDLk
  creators: ""

- name: Abyss Watchers
  tags: Games
  url: https://www.youtube.com/watch?v=5qY-gWF9AF8
  creators: Alex Roe
  notes: Great remix of the original.

# Lost two songs here from the original playlist...

- name: Longing
  tags: Games
  url: https://www.youtube.com/watch?v=q3jAHIuulWE
  creators: Motoi Sakuraba

- name: Maiden Astraea
  tags: Games
  url: https://www.youtube.com/watch?v=cXrxWBVdunY
  creators: ""
`,"./data/song_metadata/Disturbed.yaml":`- name: Sound of Silence
  tags: Workout
  url: https://www.youtube.com/watch?v=kh0BWQ4Uo6w
  creators: Disturbed

- name: Inside the Fire
  tags: Workout
  url: https://www.youtube.com/watch?v=kh0BWQ4Uo6w
  creators: Disturbed

- name: Down with the Sickness
  url: https://www.youtube.com/watch?v=Ea6JCPUfito
  creators: Disturbed
  notes: "TODO: clip out annoying part"

- name: Stricken
  url: https://www.youtube.com/watch?v=MsTXcJGeYEg
  creators: Disturbed

- name: Indestructible
  url: https://www.youtube.com/watch?v=tlE8252-xMc
  creators: Disturbed
  notes: "TODO: clip out early part"

- name: The Light
  url: https://www.youtube.com/watch?v=s3hUh558iv4
  creators: Disturbed

- name: The Vengeful One
  url: https://www.youtube.com/watch?v=gFCu_YK6yPE
  creators: Disturbed

- name: Sound of Silence
  url: https://music.youtube.com/watch?v=u9Dg-g7t2l4
  creators: Disturbed
`,"./data/song_metadata/E33 (Curated).yaml":`- name: Alicia
  url: steam
  creators: Lorien Testard

- name: Lumière à l'Aube
  url: steam
  creators: Lorien Testard

- name: Megabot33
  url: steam
  creators: Lorien Testard
`,"./data/song_metadata/E33.yaml":`- name: Alicia
  url: steam
  creators: Lorien Testard

- name: Gustave
  url: steam
  creators: Lorien Testard

- name: Lumière
  url: steam
  creators: Lorien Testard
`,"./data/song_metadata/Elden Ring.yaml":`- name: Elden Ring Trailer
  tags: Games, Trailer
  url: https://www.youtube.com/watch?v=FDnBx6x8q2U
  creators: ""

- name: Elden Ring Theme
  tags: Games
  url: https://www.youtube.com/watch?v=twf_rAEAUAw
  creators: CJ Music

- name: Elden Ring, Final Battle
  tags: Games
  url: https://www.youtube.com/watch?v=2dQJH0znZwI
  creators: REVEN

- name: Regal Ancestor Spirit
  tags: Games, Trailer
  url: https://www.youtube.com/watch?v=hiv5bkcgCtA
  creators: Yuka Kitamura

- name: Erdtree Aflame
  tags: Games
  url: https://www.youtube.com/watch?v=-CIiagdgTxA
  creators: ""

- name: Rune of Death
  tags: Games
  url: https://www.youtube.com/watch?v=kpTc4vtPY0U
  creators: Shoi Miyazawa

- name: Elden Beast
  tags: Games
  url: https://www.youtube.com/watch?v=MCM76Q16WYg
  creators: ""
`,"./data/song_metadata/Games.yaml":`- name: Invincible
  tags: Warcraft
  url: https://www.youtube.com/watch?v=EV46qFZrOzk
  creators: ""

- name: Gotham is Mine
  tags: Batman
  url: https://www.youtube.com/watch?v=av6s4J53rCo
  creators: ""

- name: All Who Follow You
  tags: Batman
  url: https://www.youtube.com/watch?v=oL3sXFeB8YQ
  creators: ""

- name: Fires of War
  tags: Lord of the Rings
  url: https://www.youtube.com/watch?v=QrBihZya6s4
  creators: Nathan Grigg, Kelli Schaefer

- name: Surtr
  tags: Senua
  url: https://www.youtube.com/watch?v=tKEldv3vtcg
  creators: ""

- name: Just Like Sleep
  tags: Senua
  url: https://www.youtube.com/watch?v=x-e-REZr31I
  creators: Passarella Death Squad
`,"./data/song_metadata/Last of Us.yaml":`- name: The Last of Us
  tags: Games
  url: https://www.youtube.com/watch?v=cwDkutphzmU
  creators: ""

- name: Wayfaring Stranger
  tags: Guitar, Emotional, Games
  url: https://www.youtube.com/watch?v=Pb2yXpPC9Qc
  creators: ""

- name: Through the Valley
  tags: Guitar, Emotional, Games
  url: https://www.youtube.com/watch?v=jfSuU4Sibzg
  creators: ""

- name: True Faith
  tags: Guitar, Emotional, Games
  url: https://www.youtube.com/watch?v=bbTu843BQr4
  creators: ""
  notes: Inspired by Lotte Kestner's cover of the song.

- name: Future Days
  tags: Guitar, Duet, Emotional, Games
  url: https://www.youtube.com/watch?v=R4x4RSIVsMc
  creators: ""
`,"./data/song_metadata/Miscellaneous.yaml":`- name: Enemy
  tags: Arcane
  url: https://www.youtube.com/watch?v=IOrbP1OqNsg
  creators: Imagine Dragons

- name: Sardaukar Chant
  tags: Dune
  url: https://www.youtube.com/watch?v=eoOfK6x5s1U
  creators: Hans Zimmer
  notes: "TODO: unfade middle part"

- name: Black Blade
  tags: Epic
  url: https://music.youtube.com/watch?v=skBwn3A3QAw
  creators: Two Steps from Hell
`,"./data/song_metadata/Nostalgic.yaml":`- name: Warriors
  tags: Metal
  url: https://music.youtube.com/watch?v=sw9bRT-ezZA
  creators: Freedom Call

- name: Through the Fire and Flames
  tags: Metal
  url: https://music.youtube.com/watch?v=LYiaOW3YugI
  creators: Dragonforce

- name: Heroes Of Our Time
  tags: Metal
  url: https://music.youtube.com/watch?v=4u5Le989KsQ
  creators: Dragonforce

- name: Scary Monsters and Nice Sprites
  tags: Synth
  url: https://music.youtube.com/watch?v=DXGY5bXBzhg
  creators: Skrillex

- name: The Game Has Changed
  tags: Synth
  url: https://music.youtube.com/watch?v=FKAYXjnqGkU
  creators: Daft Punk

- name: Drive It Like You Stole It
  tags: Synth
  url: https://music.youtube.com/watch?v=FKAYXjnqGkU
  creators: The Glitch Mob

- name: Animus Vox
  tags: Synth
  url: https://music.youtube.com/watch?v=cefY0sXQo0U
  creators: The Glitch Mob

- name: Bad Wings
  tags: Synth
  url: https://music.youtube.com/watch?v=7T4JN8Dgtik
  creators: The Glitch Mob

- name: Fortune Days
  tags: Synth
  url: https://music.youtube.com/watch?v=AckG0JVrYDA
  creators: The Glitch Mob

- name: Rainbow in the Dark
  tags: Rock
  url: https://music.youtube.com/watch?v=cAeDOt8kI4g
  creators: Dio
`,"./data/song_metadata/Rage Against the Machine.yaml":`- name: Wake Up
  url: https://www.youtube.com/watch?v=4lzqUe1Qfec
  creators: Rage Against the Machine
  notes: "TODO: clip out the later part"

- name: Killing in the Name
  url: https://www.youtube.com/watch?v=bWXazVhlyxQ
  creators: Rage Against the Machine

- name: Bulls on Parade
  url: https://www.youtube.com/watch?v=my6bfA14vMQ
  creators: Rage Against the Machine

- name: Sleep Now in the Fire
  url: https://www.youtube.com/watch?v=3ITF4HoRZRY
  creators: Rage Against the Machine

- name: People of the Sun
  url: https://www.youtube.com/watch?v=C_YtCpC12Kg
  creators: Rage Against the Machine

- name: Wake Up (Alternate)
  url: https://www.youtube.com/watch?v=0JrlKcoD1Qw
  creators: Sophia Urista
`,"./data/song_metadata/Workout.yaml":`- name: SPECIALZ
  tags: Anime
  url: https://www.youtube.com/watch?v=5RaU8K8sLTM
  creators: King Gnu
`,"./data/song_metadata/Zevon.yaml":`- name: Muhammed's Radio
  creators: Warren Zevon

- name: Johnny Strikes up the Band
  creators: Warren Zevon

- name: Desperados Under the Eaves
  creators: Warren Zevon

- name: My Shit's Fucked Up
  creators: Warren Zevon

- name: Roland the Headless Thompson Gunner
  creators: Warren Zevon

- name: Werewolves of London
  creators: Warren Zevon
`}),ed=Object.assign({"./data/manual_playlists/E33 (Curated).yaml":`- Alicia
- Lumière à l'Aube
- Megabot33
- Monoco
- Is it a Gestral or a Volleyball
- Déchire la Toile
- Robe de Jour
- Rouge d'Iris
- Une vie à Peindre
- Clair-Obscur
- For Those Who Come After (Instrumental)
`,"./data/manual_playlists/E33.yaml":`- Alicia
- Gustave
- Lumière
- Lumière à l'Aube
- Promenade dans Lumière
- Le Grand Café de Lumière
- Continuer à t'aimer (Lune)
- Rêveries dans Lumière
- Nocturne pour Lumière (Violoncelle)
- The Departure
- Cloud of Anxiety
- Cello Motifs
- Éveil
- Burial of the Lights
- Get Up! For Lumière!
- Linen and Cotton
- Battling Breeze
- Beneath the Blue Tree
- Tomorrow is Here
- Nightfall (Act I)
- Nightfall (Act II)
- L'Aurore aux Doigts de Roses
- Lune
- Taking Down the Paintress
- In Lumière's Name
- Until You're Gone
- Forlorn
- Submerged Lights
- Electric Tides
- Goblu
- Serpenphare
- Rain from the Ground
- The Curator
- Un 33 Décembre à Paris
- Path on the Roots
- Bonzaie Clairing
- Lake
- Gestral Summer Party
- Megabot33
- Entrance of the Village
- Gestral Market
- Gestral Merchant
- Alicia (Gestrals)
- Continuer à t'aimer (Gestrals)
- Golgra's Throne
- Gestral Arena
- Golgra
- Sciel
- Esquie's Bath
- François
- Firecamp - Sciel
- Firecamp - Lune
- The Whale Next to the Cliff
- Missing Hope
- Lights of the Past
- Sandfall
- The Last Thing You'll See
- Warding Blades
- Lampmaster
- Loin d'Elle
- Une vie à t'aimer
- Verso
- Cemetery's Boat
- Lueur Déclinante
- Over the Fallen
- Divided Swords
- Dualliste
- Red Birds are Tied to the Ground
- Lost Voice
- Maelle's First Snow
- Follow the Steps of Monoco
- Grandis Domain
- Ice's Caves
- When the Snow Cries
- Tics Tacs
- Grandis Refuge
- Twirling Voices
- Monoco
- I'd Rather Play Pétanque!
- My Grandma Hits Harder!
- Is it a Gestral or a Volleyball
- Numbers the Hours
- Honey and Clayworks
- Noco's Root
- Cave
- Amber and Sap
- Autumn's Brush
- River Dream
- Déchire la Toile
- Waiting Canvas
- Of Virtuosity and Heart
- Gustave's Legacy
- Lumière s'éteint
- Fragments Tell Stories
- When the Dust Settles
- Révérence
- Eiffel
- L'Amour d'un Père
- Tout ce que je suis, pour toi
- Robe de Jour
- Robe de Nuit
- Tisser la Beauté
- Rouge d'Iris
- Poème d'Amour
- Nocturne pour un Masque de Joie
- Nocturne pour un Masque de Tristesse
- Nocturne pour un Masque de Colère
- Aria pour un Masque de Colère
- Aria pour un Masque de Tristesse
- Aria pour un Masque de Joie
- Idéal Mental
- Portrait Imparfait
- Mains Subtiles
- Peindre la Perfection
- Contre le Coeur
- Fleur de Paris
- L'amour d'une Soeur
- Clea
- Stuck in Maelle's Head
- Naissance des Cendres
- Mémoires
- Vers le Sommet
- Entre les Marais et les Cimes
- Orphelin
- Près de Lui
- Aline
- Paintress
- L'Amour d'une Mère
- Lettre à Maelle
- We Lost
- Dolorosa
- Verso (Music Box)
- Lullaby for my Sister (Music Box)
- Gustave (Music Box)
- Lumière (Music Box)
- Sciel (Music Box)
- Lune (Music Box)
- Alicia (Music Box)
- Continuer à t'aimer (Piano)
- Nuit sur Lumière
- Un Air de Famille
- Our Painted Hatred
- Children of Lumière
- Renoir
- Une vie à Peindre
- Shared Canvas
- Endless Light
- It's Time to Stop Painting
- Our Drafts Collides
- Until Next Life
- Clair-Obscur
- Une vie à rêver
- Aux Lendemains non Écrits
- Maelle
- Nos vies en Lumière
- World Map - Taking Down the Paintress (Instrumental)
- Flying Waters - Avasha Kapasatara
- Our Drafts Unite
- Gestral Village - Fight for the Win (Uno Puncho)
- Gestral Village - Gestral Private Club
- Monoco (Release Date Reveal)
- Le Carousel de Lumière
- Hold me Esquie
- Sciel (Piano)
- Alicia (Violin)
- Whispers of Tomorrow
- Nocturne pour Lumière
- Shadow of the Monolith (Cast Reveal Trailer)
- For Those Who Come After (Release Date Reveal Trailer)
- We are Expedition 33 (Reveal Trailer)
- World Map - Our Painted Death
- For Those Who Come After (Instrumental)
- For Those Who Come After
- Until Next Life (Solo Voice)
- Simon, The Divergent Star
- Alicia (Reveal Trailer)
`,"./data/manual_playlists/Workout.yaml":`- SPECIALZ
- Reluctant Heroes
- Splinter Wolf
- Yamanaiame
- Apple Seed
- The Rumbling
- Dark, Twisted and Cruel
- Inside the Fire
- Barricades
- Call Your Name (Original)
- The Poet and the Muse
- Falling Up
- BELIEVE
- Abyss
- SLUMP (Japanese)
- SLUMP
- Dark Aria
- Irregular God
- Like Flames
- Unlasting (German)
- Mukanjyo (Metal)
- Torches (English)
- Odd Future (Metal)
- Odd Future (Alternative)
`});function td(e){let t=e.slice(e.lastIndexOf(`/`)+1),n=t.lastIndexOf(`.`);return n>0?t.slice(0,n):t}function nd(e){return e.trim()===``?[]:function(e,t){let n=tl(e,t);if(n.length===0)throw new sr(`expected a document, but the input is empty`);if(n.length===1)return n[0];throw new sr(`expected a single document in the stream, but found more`)}(e)??[]}function rd(e){return Object.entries(e).sort(([e],[t])=>e<t?-1:+(e>t))}var id;function ad(){return id??=function(e,t){let n=[];for(let[t,r]of rd(e))n.push(...y(td(t),nd(r)));let r=new Map;for(let[e,n]of rd(t))r.set(td(e),nd(n).map(e=>String(e)));return{songs:n,playlists:o(n,r),manualPlaylists:r}}(du,ed)}var od=`music-app`,sd=`folders`,cd=`music`;function ld(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}async function ud(e,t){let n=await function(){let e=indexedDB.open(od,1);return e.onupgradeneeded=()=>e.result.createObjectStore(sd),ld(e)}();try{return await ld(t(n.transaction(sd,e).objectStore(sd)))}finally{n.close()}}var dd={async get(){return await ud(`readonly`,e=>e.get(cd))??null},async set(e){await ud(`readwrite`,t=>t.put(e,cd))},async clear(){await ud(`readwrite`,e=>e.delete(cd))}};async function ef(e=dd){try{return await e.get()}catch{return null}}async function tf(e,t=dd){try{await t.set(e)}catch{}}async function nf(e=dd){try{await e.clear()}catch{}}async function rf(e){let t={mode:`readwrite`};return e.queryPermission===void 0||await e.queryPermission(t)===`granted`||await e.requestPermission?.(t)===`granted`}var G=Uint8Array,K=Uint16Array,af=Int32Array,of=new G([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sf=new G([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cf=new G([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lf=function(e,t){for(var n=new K(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new af(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},uf=lf(of,2),df=uf.b,ep=uf.r;df[28]=258,ep[258]=28;var tp=lf(sf,0);tp.b;for(var np=tp.r,rp=new K(32768),q=0;q<32768;++q){var J=(q&43690)>>1|(q&21845)<<1;J=(J&52428)>>2|(J&13107)<<2,J=(J&61680)>>4|(J&3855)<<4,rp[q]=((J&65280)>>8|(J&255)<<8)>>1}for(var ip=(function(e,t,n){for(var r=e.length,i=0,a=new K(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new K(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new K(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[rp[d]>>c]=l}else for(s=new K(r),i=0;i<r;++i)e[i]&&(s[i]=rp[o[e[i]-1]++]>>15-e[i]);return s}),ap=new G(288),q=0;q<144;++q)ap[q]=8;for(var q=144;q<256;++q)ap[q]=9;for(var q=256;q<280;++q)ap[q]=7;for(var q=280;q<288;++q)ap[q]=8;for(var op=new G(32),q=0;q<32;++q)op[q]=5;var sp=ip(ap,9,0),cp=ip(op,5,0),lp=function(e){return(e+7)/8|0},up=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new G(e.subarray(t,n))},dp=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],em=function(e,t,n){var r=Error(t||dp[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,em),!n)throw r;return r},Y=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},tm=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},nm=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:lm,l:0};if(i==1){var o=new G(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new K(f+1),m=rm(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,ee=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var _=a[r].s;if(p[_]>t)h+=ee-(1<<m-p[_]),p[_]=t;else break}for(h>>=g;h>0;){var v=a[r].s;p[v]<t?h-=1<<t-p[v]++-1:++r}for(;r>=0&&h;--r){var y=a[r].s;p[y]==t&&(--p[y],++h)}m=t}return{t:new G(p),l:m}},rm=function(e,t,n){return e.s==-1?Math.max(rm(e.l,t,n+1),rm(e.r,t,n+1)):t[e.s]=n},im=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new K(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},am=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},om=function(e,t,n){var r=n.length,i=lp(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},sm=function(e,t,n,r,i,a,o,s,c,l,u){Y(t,u++,n),++i[256];for(var d=nm(i,15),f=d.t,p=d.l,m=nm(a,15),h=m.t,g=m.l,ee=im(f),_=ee.c,v=ee.n,y=im(h),b=y.c,te=y.n,x=new K(19),S=0;S<_.length;++S)++x[_[S]&31];for(var S=0;S<b.length;++S)++x[b[S]&31];for(var C=nm(x,7),w=C.t,ne=C.l,T=19;T>4&&!w[cf[T-1]];--T);var re=l+5<<3,E=am(i,ap)+am(a,op)+o,D=am(i,f)+am(a,h)+o+14+3*T+am(x,w)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&re<=E&&re<=D)return om(t,u,e.subarray(c,c+l));var O,k,A,ie;if(Y(t,u,1+(D<E)),u+=2,D<E){O=ip(f,p,0),k=f,A=ip(h,g,0),ie=h;var ae=ip(w,ne,0);Y(t,u,v-257),Y(t,u+5,te-1),Y(t,u+10,T-4),u+=14;for(var S=0;S<T;++S)Y(t,u+3*S,w[cf[S]]);u+=3*T;for(var j=[_,b],oe=0;oe<2;++oe)for(var se=j[oe],S=0;S<se.length;++S){var M=se[S]&31;Y(t,u,ae[M]),u+=w[M],M>15&&(Y(t,u,se[S]>>5&127),u+=se[S]>>12)}}else O=sp,k=ap,A=cp,ie=op;for(var S=0;S<s;++S){var N=r[S];if(N>255){var M=N>>18&31;tm(t,u,O[M+257]),u+=k[M+257],M>7&&(Y(t,u,N>>23&31),u+=of[M]);var ce=N&31;tm(t,u,A[ce]),u+=ie[ce],ce>3&&(tm(t,u,N>>5&8191),u+=sf[ce])}else tm(t,u,O[N]),u+=k[N]}return tm(t,u,O[256]),u+k[256]},cm=new af([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),lm=new G(0),um=function(e,t,n,r,i,a){var o=a.z||e.length,s=new G(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=cm[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new K(32768),g=a.h||new K(m+1),ee=Math.ceil(n/3),_=2*ee,v=function(t){return(e[t]^e[t+1]<<ee^e[t+2]<<_)&m},y=new af(25e3),b=new K(288),te=new K(32),x=0,S=0,C=a.i||0,w=0,ne=a.w||0,T=0;C+2<o;++C){var re=v(C),E=C&32767,D=g[re];if(h[E]=D,g[re]=E,ne<=C){var O=o-C;if((x>7e3||w>24576)&&(O>423||!l)){u=sm(e,c,0,y,b,te,S,w,T,C-T,u),w=x=S=0,T=C;for(var k=0;k<286;++k)b[k]=0;for(var k=0;k<30;++k)te[k]=0}var A=2,ie=0,ae=p,j=E-D&32767;if(O>2&&re==v(C-j))for(var oe=Math.min(f,O)-1,se=Math.min(32767,C),M=Math.min(258,O);j<=se&&--ae&&E!=D;){if(e[C+A]==e[C+A-j]){for(var N=0;N<M&&e[C+N]==e[C+N-j];++N);if(N>A){if(A=N,ie=j,N>oe)break;for(var ce=Math.min(j,N-2),le=0,k=0;k<ce;++k){var ue=C-j+k&32767,de=ue-h[ue]&32767;de>le&&(le=de,D=ue)}}}E=D,D=h[E],j+=E-D&32767}if(ie){y[w++]=268435456|ep[A]<<18|np[ie];var et=ep[A]&31,tt=np[ie]&31;S+=of[et]+sf[tt],++b[257+et],++te[tt],ne=C+A,++x}else y[w++]=e[C],++b[e[C]]}}for(C=Math.max(C,ne);C<o;++C)y[w++]=e[C],++b[e[C]];u=sm(e,c,l,y,b,te,S,w,T,C-T,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=C,a.w=ne)}else{for(var C=a.w||0;C<o+l;C+=65535){var nt=C+65535;nt>=o&&(c[u/8|0]=l,nt=o),u=om(c,u+1,e.subarray(C,nt))}a.i=o}return up(s,0,r+lp(u)+i)},dm=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),eh=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=dm[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},th=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new G(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return um(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},nh=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},X=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function rh(e,t){return th(e,t||{},0,0)}var ih=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=nh(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new G(0),s],ih(a,o,n,r))}},ah=typeof TextEncoder<`u`&&new TextEncoder,oh=typeof TextDecoder<`u`&&new TextDecoder;try{oh.decode(lm,{stream:!0})}catch{}function sh(e,t){if(t){for(var n=new G(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(ah)return ah.encode(e);for(var i=e.length,a=new G(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new G(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):(l<2048?s(192|l>>6):(l>55295&&l<57344?(l=65536+(l&0xffc00)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63)):s(224|l>>12),s(128|l>>6&63)),s(128|l&63))}return up(a,0,o)}var ch=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&em(9),t+=r+4}return t},lh=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=ch(l);X(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&em(10),X(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(X(e,t,n.crc),X(e,t+4,a<0?-a-2:a),X(e,t+8,n.size)),X(e,t+12,c),X(e,t+14,d),t+=16,o!=null&&(X(e,t,u),X(e,t+6,n.attrs),X(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;X(e,t,+m),X(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},uh=function(e,t,n,r,i){X(e,t,0x6054b50),X(e,t+8,n),X(e,t+10,n),X(e,t+12,r),X(e,t+16,i)},dh=class{root;folders=new Map;constructor(e){this.root=e}async begin(){try{await this.root.removeEntry(`vlc`,{recursive:!0})}catch(e){if(!(e instanceof DOMException&&e.name===`NotFoundError`)){let t=e instanceof Error?`${e.name}: ${e.message}`:String(e);throw Error(`Could not clear the old vlc/ folder (${t}). Close anything using its files, such as iTunes or File Explorer, or delete the folder yourself, then generate again.`)}}this.folders.clear()}folder(e){let t=this.folders.get(e);return t===void 0&&(t=this.root.getDirectoryHandle(e,{create:!0}),this.folders.set(e,t)),t}async write(e,t){let n=e.indexOf(`/`),r=await(await(await this.folder(e.slice(0,n))).getFileHandle(e.slice(n+1),{create:!0})).createWritable();await r.write(t),await r.close()}async finish(){}},eg=class{files={};blob=null;async begin(){this.files={},this.blob=null}async write(e,t){let n=typeof t==`string`?sh(t):t;this.files[e]=[n,{level:e.endsWith(`.wav`)?0:6}]}async finish(){let e=function(e,t){t||={};var n={},r=[];ih(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=sh(o),f=d.length,p=l.comment,m=p&&sh(p),h=m&&m.length,g=ch(l.extra);f>65535&&em(11);var ee=u?rh(c,l):c,_=ee.length,v=eh();v.p(c),r.push(nh(l,{size:c.length,crc:v.d(),c:ee,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+_,a+=76+2*(f+g)+(h||0)+_}for(var y=new G(a+22),b=i,te=a-i,x=0;x<r.length;++x){var d=r[x];lh(y,d.o,d,d.f,d.u,d.c.length);var S=30+d.f.length+ch(d.extra);y.set(d.c,d.o+S),lh(y,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+S+(d.m?d.m.length:0)}return uh(y,i,r.length,te,b),y}(this.files);this.blob=new Blob([e],{type:`application/zip`}),this.files={}}};function tg(e=globalThis){return`showDirectoryPicker`in e}var ng=[`playlists`,`songs`,`build`];function Z(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!==void 0&&n!==!1&&r.setAttribute(e,n===!0?``:n);for(let e of n)e!=null&&e!==!1&&r.append(e);return r}function rg(e,...t){e.replaceChildren(...t.filter(e=>e!=null&&e!==!1))}function Q(e,t=document){let n=t.getElementById(e);if(n===null)throw Error(`Missing element #${e}`);return n}function ig(e){if(e===void 0)return null;let t=function(e){if(e===void 0||e===``||e===`steam`)return null;try{let t=new URL(e);return t.protocol!==`https:`&&t.protocol!==`http:`?null:{href:t.href,label:t.hostname.replace(/^www\./,``)}}catch{return null}}(e.url);return t===null?e.url?Z(`span`,{class:`muted`},e.url):null:Z(`a`,{href:t.href,target:`_blank`,rel:`noopener`},t.label)}function ag(e=document.documentElement){let t=e.getAttribute(`data-theme`)===`dark`?`light`:`dark`;e.setAttribute(`data-theme`,t);try{localStorage.setItem(`theme`,t)}catch{}return t}function og(e,t=document){let n=new Set(e.songs.flatMap(e=>e.tags));Q(`stat_songs`,t).textContent=String(e.songs.length),Q(`stat_playlists`,t).textContent=String(e.playlists.length),Q(`stat_tags`,t).textContent=String(n.size),Q(`stat_manual`,t).textContent=String(e.playlists.filter(e=>e.manual).length)}function sg(e){return[...e].sort((e,t)=>e.name.localeCompare(t.name))}function cg(e,t,n,r=document){let i=Q(`playlist_list`,r),a=t.trim().toLowerCase(),o=sg(e.playlists).filter(e=>e.name.toLowerCase().includes(a)).map(e=>Z(`li`,{},Z(`button`,{type:`button`,class:`playlist-item`,"data-playlist":e.name,"aria-current":e.name===n?`true`:void 0},Z(`span`,{class:`playlist-name`},e.name),Z(`span`,{class:`count`},String(e.songs.length)))));i.replaceChildren(...o.length>0?o:[Z(`li`,{class:`muted empty`},`No playlists match.`)])}function lg(e,t,n=document){let r=Q(`playlist_detail`,n),i=e.playlists.find(e=>e.name===t);if(i===void 0){r.replaceChildren(Z(`p`,{class:`muted empty`},`Select a playlist to see its songs.`));return}let a=new Map(e.songs.map(e=>[e.name,e])),o=new Blob([s(i)],{type:`audio/x-mpegurl`}),c=typeof URL.createObjectURL==`function`?Z(`a`,{class:`button`,href:URL.createObjectURL(o),download:`${i.name}.m3u`},`Download .m3u`):null;rg(r,Z(`header`,{class:`detail-header`},Z(`div`,{},Z(`h2`,{},i.name),Z(`p`,{class:`muted`},`${i.songs.length} songs · ${i.manual?`hand-ordered`:`ordered by metadata`}`)),c),Z(`ol`,{class:`track-list`},...i.songs.map(e=>{let t=a.get(e);return Z(`li`,{},Z(`div`,{class:`track-main`},Z(`span`,{class:`track-name`},e),t?.creators?Z(`span`,{class:`muted`},t.creators):null,t===void 0?Z(`span`,{class:`tag warn`},`not in metadata`):null),Z(`div`,{class:`track-meta`},ig(t)))})))}function ug(e,t,n=document){let r=e.songs.filter(e=>function(e,t){let n=t.trim().toLowerCase();return n===``||[e.name,e.creators??``,...e.tags].some(e=>e.toLowerCase().includes(n))}(e,t));Q(`song_count`,n).textContent=`${r.length} of ${e.songs.length}`,Q(`song_rows`,n).replaceChildren(...r.map(e=>Z(`tr`,{},Z(`td`,{"data-label":`Song`},Z(`span`,{class:`track-name`},e.name),e.notes?Z(`div`,{class:`muted small`},e.notes):null),Z(`td`,{"data-label":`Creators`},e.creators??``),Z(`td`,{"data-label":`Tags`},function(e){return Z(`span`,{class:`tags`},...e.map(e=>Z(`span`,{class:`tag`},e)))}(e.tags)),Z(`td`,{"data-label":`Link`},ig(e)))))}function $(e,t,n=`${t}s`){return e===1?t:n}function dg(e,t,n=`${t}s`){return`${e} ${$(e,t,n)}`}function e_(e,{limit:t=30,tone:n=``}={}){return Z(`ul`,{class:`chip-list`},...e.slice(0,t).map(e=>Z(`li`,{class:n?`chip ${n}`:`chip`},e)),e.length>t?Z(`li`,{class:`chip more`},`+${e.length-t} more`):null)}function t_(e,t,...n){return Z(`section`,{class:`report-section`},Z(`h3`,{},e,` `,Z(`span`,{class:`count`},String(t))),...n)}function n_(e){return Z(`div`,{class:`report-stats`},...e.map(([e,t,n])=>Z(`div`,{class:n?`stat ${n}`:`stat`},Z(`span`,{class:`stat-value`},String(t)),` `,Z(`span`,{},e))))}var r_={success:`✓`,warning:`!`,error:`×`};function i_(e,t,...n){return Z(`div`,{class:`callout ${e}`},Z(`span`,{class:`callout-icon`,"aria-hidden":`true`},r_[e]),Z(`div`,{class:`callout-body`},Z(`p`,{class:`callout-title`},t),...n))}function a_(e){let t=[...e].sort(([,e],[,t])=>e.length-t.length),n=t.length-10;return Z(`div`,{},Z(`ul`,{class:`report-rows`},...t.slice(0,10).map(([e,t])=>Z(`li`,{},Z(`span`,{class:`row-name`},e),e_(t,{limit:4,tone:`warn`})))),n>0?Z(`p`,{class:`report-more muted small`},`…and ${dg(n,`more playlist`)}.`):null)}function o_(e){return Z(`p`,{class:`muted small`},e)}function s_(e,t,n=document){let r=function(e,t){let n=new Set(t.songs.map(e=>e.name)),r=[...n].filter(t=>!e.source.has(t)),i=[...e.source.keys()].filter(e=>!n.has(e)),a=new Map(i.map(e=>[m(e),e]));return{missingFromSource:r,notInMetadata:i,orphanedModified:[...e.modified.keys()].filter(t=>!e.source.has(t)),playlistsToSkip:new Map(t.playlists.map(t=>[t.name,t.songs.filter(t=>!e.source.has(t))]).filter(([,e])=>e.length>0)),caseMismatches:new Map(r.flatMap(e=>{let t=a.get(m(e));return t===void 0?[]:[[e,t]]}))}}(e,t),i=Q(`folder_check`,n);i.hidden=!1;let a=e.source.size>0,o=a?r.playlistsToSkip:new Map,s=r.missingFromSource,c=[...r.caseMismatches];rg(i,n_([[`source ${$(e.source.size,`song`)}`,e.source.size],[`modified ${$(e.modified.size,`version`)}`,e.modified.size],[`${$(s.length,`song`)} with no source file`,s.length,a&&s.length>0?`warning`:void 0],[`source ${$(r.notInMetadata.length,`file`)} not in the metadata`,r.notInMetadata.length]]),e.ignored.length>0?o_(`${dg(e.ignored.length,`other file`)} will be ignored.`):null,a&&(s.length>0||o.size>0)?i_(`warning`,o.size>0?`${dg(o.size,`playlist`)} won't be written`:`${dg(s.length,`song`)} with no source file`,Z(`p`,{},o.size>0?`${o.size===1?`It uses`:`Each one uses`} a song with no file in source/. Add the files, named exactly like the songs (capitals count), then choose the folder again.`:`No playlist uses them, so every playlist can still be written.`),c.length>0?t_(`Rename to match the metadata`,c.length,Z(`ul`,{class:`report-rows`},...c.map(([e,t])=>Z(`li`,{},Z(`code`,{},t),Z(`span`,{class:`rename-arrow`,"aria-label":`rename to`},`→`),Z(`code`,{},e))))):null,o.size>0?t_(`Playlists that won't be written`,o.size,a_(o)):null,s.length>0?t_(`Songs with no source file`,s.length,e_(s,{tone:`warn`})):null):null,r.notInMetadata.length>0?t_(`Source files not in the metadata`,r.notInMetadata.length,o_(`These are still converted; a playlist lists them only if it names them exactly.`),e_(r.notInMetadata)):null,r.orphanedModified.length>0?t_(`Modified files with no source file`,r.orphanedModified.length,o_(`These are ignored, since each modified file stands in for a source file of the same name.`),e_(r.orphanedModified)):null)}function c_(e,t=document){let n=e.playlistsIncomplete.size,r=e.errors.length,i=r===0&&n===0&&e.countMismatch===null,a=[[`${$(e.converted.length,`song`)} converted`,e.converted.length],[`copied from modified/`,e.copied.length],[`${$(e.playlistsWritten.length,`playlist`)} written`,e.playlistsWritten.length]];n>0&&a.push([`${$(n,`playlist`)} skipped`,n,`warning`]),r>0&&a.push([`${$(r,`song`)} failed`,r,`error`]),rg(Q(`build_result`,t),i_(i?`success`:`warning`,i?`Build finished`:`Build finished with problems`,n_(a),e.countMismatch?Z(`p`,{class:`error`},`File counts (pre: ${e.countMismatch.pre}, post: ${e.countMismatch.post}) do not match.`):null,r>0?t_(`Songs that failed`,r,o_(`Their error logs are in logs/.`),Z(`ul`,{class:`report-rows`},...e.errors.map(e=>Z(`li`,{},Z(`span`,{class:`row-name`},e.song),Z(`span`,{class:`error`},e.message))))):null,n>0?t_(`Playlists not written`,n,o_(`Any older copy of these, on your phone say, is left without the newer songs.`),a_(e.playlistsIncomplete)):null))}async function l_(e){let t=[];for(let n of[`source`,`modified`]){let r;try{r=await e.getDirectoryHandle(n)}catch{continue}for await(let e of r.values())e.kind===`file`&&t.push({path:`${n}/${e.name}`,file:await e.getFile()})}return t}function u_(e){let[t,...n]=e.replace(/^#/,``).split(`/`),r=n.length>0?decodeURIComponent(n.join(`/`)):null;return{view:ng.includes(t)?t:`playlists`,playlist:r}}(function(e=document,t=ad()){let n=``,r=sg(t.playlists)[0]?.name??null,i=u_(location.hash),a=()=>{{let t=i.view,n=e;for(let e of ng){Q(`view_${e}`,n).hidden=e!==t;let r=Q(`tab_${e}`,n);r.setAttribute(`aria-selected`,String(e===t)),r.tabIndex=e===t?0:-1}}let a=i.playlist??r;cg(t,n,a,e),lg(t,a,e)};og(t,e),ug(t,``,e),a();let o=e=>{var t;i=e,history.replaceState(null,``,(t=i).playlist===null?`#${t.view}`:`#${t.view}/${encodeURIComponent(t.playlist)}`),a()};for(let t of ng)Q(`tab_${t}`,e).addEventListener(`click`,()=>o({...i,view:t}));Q(`playlist_list`,e).addEventListener(`click`,e=>{let t=e.target.closest(`[data-playlist]`);t!==null&&o({view:`playlists`,playlist:t.dataset.playlist??null})}),Q(`playlist_filter`,e).addEventListener(`input`,e=>{n=e.target.value,a()}),Q(`song_filter`,e).addEventListener(`input`,n=>{ug(t,n.target.value,e)}),window.addEventListener(`hashchange`,()=>{i=u_(location.hash),a()}),Q(`theme_toggle_btn`,e).addEventListener(`click`,()=>ag(e.documentElement)),Q(`version_info`,e).textContent=`v1.1.0 (c5b1018a)`,function(e,t,n){let r={layout:null,directory:null,downloadURL:null},i=tg(window),a=Q(`pick_folder_btn`,t),o=Q(`folder_input`,t),s=Q(`generate_btn`,t),c=Q(`download_link`,t),l=Q(`folder_name`,t),u=Q(`reuse_folder_btn`,t),d=Q(`forget_folder_btn`,t),f=Q(`progress`,t),m=Q(`progress_bar`,t),h=Q(`progress_label`,t);Q(`build_mode_note`,t).textContent=i?`This browser can write vlc/ and logs/ straight into the chosen folder; it will ask for permission.`:`This browser cannot write to folders, so the output is offered as a vlc.zip download instead. Everything is held in memory until then, so for a large library use a Chromium-based browser.`;let g=(n,i)=>{r.layout=n,l.textContent=i,s_(n,e,t),s.disabled=n.source.size===0,Q(`build_result`,t).replaceChildren(n.source.size===0?i_(`error`,`No songs found`,Z(`p`,{},`The chosen folder needs a source/ folder holding the songs.`)):``)},_=e=>{Q(`build_result`,t).replaceChildren(i_(`error`,`Something went wrong`,Z(`p`,{},String(e))))},v=async e=>{r.directory=e;let t=await l_(e);g(p(t),e.name)},y=null,b=e=>{y=e,u.hidden=e===null,d.hidden=e===null,u.textContent=e===null?``:`Use "${e.name}" again`,a.textContent=e===null?`Choose music folder…`:`Choose another folder…`,a.className=e===null?`primary`:`secondary`};i&&ef(n).then(b),u.addEventListener(`click`,async()=>{if(y!==null)try{if(!await rf(y)){_(`Access to the folder was not allowed; choose it again or allow access when asked.`);return}await v(y)}catch(e){_(e)}}),d.addEventListener(`click`,async()=>{await nf(n),b(null)}),a.addEventListener(`click`,async()=>{if(!i)o.click();else try{let e=await(0,window.showDirectoryPicker)({mode:`readwrite`,id:`music`});await v(e),await tf(e,n),b(e)}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return;_(e)}}),o.addEventListener(`change`,()=>{let e=[...o.files??[]].map(e=>({path:e.webkitRelativePath||e.name,file:e})),t=e[0]?.path.split(`/`)[0]??``;g(p(e),t)}),s.addEventListener(`click`,async()=>{if(r.layout===null)return;let n=r.directory===null?new eg:new dh(r.directory);s.disabled=!0,a.disabled=!0,u.disabled=!0,c.hidden=!0,r.downloadURL!==null&&URL.revokeObjectURL(r.downloadURL),f.hidden=!1,Q(`build_result`,t).replaceChildren();try{c_(await ee(r.layout,e,n,{onProgress:({done:e,total:t,current:n})=>{m.max=t,m.value=e,h.textContent=`${e} / ${t}${n?` · ${n}`:``}`}}),t),n instanceof eg&&n.blob!==null&&(r.downloadURL=URL.createObjectURL(n.blob),c.href=r.downloadURL,c.hidden=!1,c.click())}catch(e){Q(`build_result`,t).replaceChildren(i_(`error`,`Something went wrong`,Z(`p`,{},String(e))))}finally{s.disabled=!1,a.disabled=!1,u.disabled=!1}})}(t,e)})();