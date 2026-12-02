import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)],F=Math.floor,G=Math.trunc;
const VA={e:'#VALUE!'},DV={e:'#DIV/0!'},RF={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NUM!'},NE={e:'#NAME?'},CI={e:'#CIRC!'};
const K=v=>v!==null&&typeof v=='object'&&'e' in v,Q=x=>Number.isFinite(x)?x:NM,X=v=>K(v)?v:G(v);
function P(s){const t=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);let i=0;
const L={'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
const ex=d=>{let a=d>4?un():ex(d+1);while(t[i]&&L[t[i][5]]===d){const k=t[i++];a=['b',k[5],a,ex(d+1)]}return a};
const un=()=>{const k=t[i];if(k&&/[-+]/.test(k[5])){i++;return['n',k[5],un()]}let a=pr();while(t[i]&&t[i][5]==='%'){i++;a=['p',a]}return a};
const pr=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[p,q]=u[3].replaceAll('$','').split(':').map(A);if(!q)return['r',p[0],p[1]];return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}
if(u[4]){const w=u[4].toUpperCase();if(t[i]&&t[i][5]==='('){i++;const a=[];if(!(t[i]&&t[i][5]===')')){a.push(ex(0));while(t[i]&&t[i][5]===','){i++;a.push(ex(0))}}i++;return['f',w,a]}return['w',w]}
const e=ex(0);i++;return e};
return ex(0)}
const D=(y,m,d)=>{y-=m<=2?1:0;const e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const H=D(1899,12,30);
function W(x){const L=new Map(),O2=[];for(const w of x.split('\n')){if(!w)continue;const[f,s]=w.split('\t'),[c,r]=A(f),v={c,r};if(s[0]==='='){v.a=P(s.slice(1));O2.push([f,c,r])}else v.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;L.set(r*32+c,v)}
const M=[...L.values()].filter(v=>v.a),Y=new Map();
for(const f of M){const S=[],R=[],k=[f.a];while(k.length){const n=k.pop(),t=n[0];if(t==='r')S.push(n);else if(t==='g')R.push(n);else k.push(...(t==='b'?[n[2],n[3]]:t==='n'?[n[2]]:t==='p'?[n[1]]:t==='f'?n[2]:[]))}const o=new Set();for(const s of S){const g=L.get(s[2]*32+s[1]);if(g&&g.a)o.add(g)}for(const q of R)for(const g of M)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);Y.set(f,[...o])}
const Z=new Set();for(const f of M){const S=new Set,T2=[f];let y=false;while(T2.length&&!y){const u=T2.pop();if(S.has(u))continue;S.add(u);for(const w of Y.get(u)){if(w===f){y=true;break}T2.push(w)}}if(y)Z.add(f)}
const g=(c,r)=>{const x=L.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return CI;if(x.v==null)x.v=e(x.a)??0;return x.v};
const n2=v=>typeof v==='number'?v:v===null?0:K(v)?v:typeof v==='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:VA)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const s2=v=>typeof v==='string'?v:v===null?'':K(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15));
const b2=v=>typeof v==='boolean'?v:K(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VA)(v.toUpperCase());
const R3=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const o2=(a,b)=>{a=a===null?typeof b==='number'?0:typeof b==='string'?'':false:a;b=b===null?typeof a==='number'?0:typeof a==='string'?'':false:b;const r=R3(a),y=R3(b);if(r!==y)return r<y?-1:1;if(r===1){const x=a.toLowerCase(),z=b.toLowerCase();return x<z?-1:x>z?1:0}const x=Number(a),z=Number(b);return x<z?-1:x>z?1:0};
const q=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const c2=v=>{const o=[];for(let r=v[1];r<=v[3];r++)for(let c=v[0];c<=v[2];c++)o.push(g(c,r));return o};
const n3=a=>{const o=[];for(const x of a){const v=q(x);if(v!==null)for(const z of c2(v)){if(K(z))return z;if(typeof z==='number')o.push(z)}else{const z=n2(e(x));if(K(z))return z;o.push(z)}}return o};
const l=(v,a,t)=>{let f=-1;const w=R3(v);for(let k=0;k<a.length;k++){const x=a[k];if(x===null||K(x)||R3(x)!==w)continue;const o=o2(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const s3=(a,l2)=>{if(a.length-1>>>0>1)return VA;const t=s2(e(a[0]));if(K(t))return t;const n=a.length===2?X(n2(e(a[1]))):1;if(K(n))return n;if(n<0)return VA;return l2?t.slice(0,n):n===0?'':t.slice(-n)};
const p2=(a,k)=>{if(a.length!==1)return VA;let n=n2(e(a[0]));if(K(n))return n;n=F(n);if(n<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const Z2=(a,k)=>{const x=n3(a);if(K(x))return x;let s=k<2?0:x.length?x[0]:0;for(const v of x)s=k<2?s+v:k===2?v<s?v:s:k===3?v>s?v:s:s;return k===1?x.length?Q(s/x.length):DV:k===0?Q(s):s};
const J={
SUM:a=>Z2(a,0),AVERAGE:a=>Z2(a,1),MIN:a=>Z2(a,2),MAX:a=>Z2(a,3),
COUNT:a=>{let n=0;for(const x of a){const v=q(x);if(v!==null)for(const z of c2(v))n+=typeof z==='number'?1:0;else{const z=e(x);n+=typeof z==='number'||typeof z==='boolean'?1:typeof z==='string'&&!K(n2(z))?1:0}}return n},
IF:a=>{if(a.length-2>>>0>1)return VA;const c=b2(e(a[0]));if(K(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(a.length-3>>>0>1)return VA;const v=e(a[0]);if(K(v))return v;if(v===null)return NA;const t=q(a[1]);if(t===null)return VA;const c=X(n2(e(a[2])));if(K(c))return c;const p=a.length===4?b2(e(a[3])):true;if(K(p))return p;if(c<1||c>t[2]-t[0]+1)return c<1?VA:RF;const k=l(v,c2([t[0],t[1],t[0],t[3]]),p?1:0);if(k<0)return NA;return g(t[0]+c-1,t[1]+k)},
INDEX:a=>{if(a.length-2>>>0>1)return VA;const t=q(a[0]);if(t===null)return VA;let r=X(n2(e(a[1])));if(K(r))return r;let c=1;if(a.length===3){c=X(n2(e(a[2])));if(K(c))return c}else if(t[1]===t[3]&&t[2]>t[0])c=r,r=1;if(r<1||c<1)return VA;if(r>t[3]-t[1]+1||c>t[2]-t[0]+1)return RF;return g(t[0]+c-1,t[1]+r-1)},
MATCH:a=>{if(a.length-2>>>0>1)return VA;const v=e(a[0]);if(K(v))return v;if(v===null)return NA;const t=q(a[1]);if(t===null)return VA;let y=a.length===3?X(n2(e(a[2]))):1;if(K(y))return y;y=Math.sign(y);if(t[1]!==t[3]&&t[0]!==t[2])return NA;const k=l(v,c2(t),y);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const v=q(x);for(const z of v?c2(v):[e(x)]){const t=s2(z);if(K(t))return t;s+=t}}return s},
LEFT:a=>s3(a,true),RIGHT:a=>s3(a,false),
LEN:a=>{if(a.length!==1)return VA;const t=s2(e(a[0]));return K(t)?t:t.length},
DATE:a=>{if(a.length!==3)return VA;const p=a.map(x=>X(n2(e(x))));if(p.some(K))return p.find(K);const[y,m,d]=p;if(y<1900||y>9999)return NM;const o=y*12+m-1,w=F(o/12),s=D(w,o-w*12+1,1)+d-1-H;if(s<61||s>2958465)return NM;return s},
YEAR:a=>p2(a,0),MONTH:a=>p2(a,1),DAY:a=>p2(a,2)};
function e(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[1],n[2]);
if(k==='g')return VA;
if(k==='w')return n[1]==='TRUE'?true:n[1]==='FALSE'?false:NE;
if(k==='n'){if(n[1]==='+')return e(n[2]);const x=n2(e(n[2]));return K(x)?x:x===0?0:-x}
if(k==='p'){const x=n2(e(n[1]));return K(x)?x:x/100}
if(k==='f'){const f=J[n[1]];return f?f(n[2]):NE}
return B(n[1],e(n[2]),e(n[3]))}
function B(o,a,b){if(o==='&'){const s=s2(a);if(K(s))return s;const t=s2(b);return K(t)?t:s+t}
if(/^[=<>]/.test(o)){if(K(a))return a;if(K(b))return b;const x=o2(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=n2(a);if(K(x))return x;const y=n2(b);if(K(y))return y;
return o==='/'?y===0?DV:Q(x/y):o==='+'?Q(x+y):o==='-'?Q(x-y):o==='*'?Q(x*y):x===0&&y===0?NM:x===0&&y<0?DV:(p=>Number.isNaN(p)?NM:Q(p))(Math.pow(x,y))}
const f2=v=>K(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
return O2.map(([f,c,r])=>f+'\t'+f2(g(c,r))+'\n').join('')}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
