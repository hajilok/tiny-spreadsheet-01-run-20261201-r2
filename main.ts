import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const N=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const A0={e:'#VALUE!'},A1={e:'#NUM!'},A2={e:'#DIV/0!'},A3={e:'#N/A'},A4={e:'#REF!'},A5={e:'#NAME?'},A6={e:'#CIRC!'},J=v=>v&&typeof v=='object'&&'e'in v,Y=x=>Number.isFinite(x)?x:A1,W=v=>J(v)?v:Math.trunc(v),C=(a,l,h)=>a.length>=l&&a.length<=h,$n=v=>typeof v=='number',$s=v=>typeof v=='string',$b=v=>v===!0||v===!1;
function P(s){const t=[];let m;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);let i=0;const o=v=>t[i]?.[5]==v;const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};const p=()=>{const a=t[i++];if(a[1])return['l',+a[1]];if(a[2])return['l',a[2].slice(1,-1).replaceAll('""','"')];if(a[3]){const[q,z]=a[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)&31,+s.slice(1)]);if(!z)return['r',q[0],q[1]];return['g',[Math.min(q[0],z[0]),Math.min(q[1],z[1]),Math.max(q[0],z[0]),Math.max(q[1],z[1])]]}if(a[4]){const y=a[4].toUpperCase();if(o('(')){i++;const g=[];while(!o(')')){g.push(A());if(o(','))i++;else break}i++;return['f',y,g]}return y=='TRUE'?['l',!0]:y=='FALSE'?['l',!1]:['w',y]}const d=A();i++;return d};const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p());const c=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};const A=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return A()}
function w(t){
const S=new Map(),L=[];
for(const n of t.split('\n')){
if(!n)continue;
const a=n.indexOf('\t'),r=n.slice(0,a),s=n.slice(a+1),x={c:r.charCodeAt(0)&31,r:+r.slice(1)};
if(s[0]=='='){x.a=P(s.slice(1));L.push([r,x.c,x.r])}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(x.r*32+x.c,x)}
const Z=[...S.values()].filter(x=>x.a);
const rf=n=>{const o=[];const k=x=>{
if(x[0]=='r'){const g=S.get(x[2]*32+x[1]);if(g?.a)o.push(g)}
else if(x[0]=='g'){const q=x[1];for(const g of Z)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.push(g)}
else if(x[0]=='b'){k(x[2]);k(x[3])}
else if(x[0]=='n')k(x[2]);
else if(x[0]=='p')k(x[1]);
else if(x[0]=='f')for(const a of x[2])k(a)};
k(n);return o};
const cc=new Set();
for(const f of Z){
const s=rf(f.a),v=new Set();
while(s.length){const y=s.pop();if(y==f){cc.add(f);break}if(v.has(y))continue;v.add(y);s.push(...rf(y.a))}}
const g=(c,r)=>{
const x=S.get(r*32+c);
if(!x||!x.a)return x?x.v:null;
if(cc.has(x))return A6;
if(x.v===undefined&&(x.v=$(x.a))===null)x.v=0;
return x.v};
let m;
const n=v=>$n(v)?v:v===null?0:J(v)?v:$b(v)?v?1:0:((m=N.exec(v))===null?A0:m[5]?+m[1]/100:+m[1]);
const s=v=>$s(v)?v:v===null?'':J(v)?v:$b(v)?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const b=v=>$b(v)?v:J(v)?v:v===null?!1:$n(v)?v!==0:((v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:A0);
const O=(a,b)=>{
if(a===null||b===null){
if(a===b)return 0;
if(a===null)a=$n(b)?0:$s(b)?'':!1;else b=$n(a)?0:$s(a)?'':!1}
const x=$n(a)?0:$s(a)?1:2,y=$n(b)?0:$s(b)?1:2;
if(x!==y)return x<y?-1:1;
if(x==1){const l=a.toLowerCase(),q=b.toLowerCase();return l<q?-1:l>q?1:0}
const p=Number(a),t=Number(b);
return p<t?-1:p>t?1:0};
const q=e=>e[0]=='g'?e[1]:e[0]=='r'?[e[1],e[2],e[1],e[2]]:null;
const a=o=>{const e=[];for(let r=o[1],c;r<=o[3];r++)for(c=o[0];c<=o[2];c++)e.push(g(c,r));return e};
const d=x=>{const o=[];for(const e of x){const y=q(e);if(y){for(const v of a(y)){if(J(v))return v;$n(v)&&o.push(v)}}else{const v=n($(e));if(J(v))return v;o.push(v)}}return o};
const l=(v,x,t)=>{let f=-1;const w=$n(v)?0:$s(v)?1:2;for(let k=0;k<x.length;k++){const y=x[k];if(y===null||J(y)||($n(y)?0:$s(y)?1:2)!==w)continue;const o=O(y,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const h=(x,le)=>{if(!C(x,1,2))return A0;const t=s($(x[0]));if(J(t))return t;const e=x.length==2?wn(x[1]):1;if(J(e))return e;if(e<0)return A0;return le?t.slice(0,e):e==0?'':t.slice(-e)};
const p=(x,k)=>{if(!C(x,1,1))return A0;let e=wn(x[0]);if(J(e))return e;if(e<61||e>2958465)return A1;const d=new Date((e-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const wn=e=>W(n($(e)));
const X={
SUM:x=>{const a=d(x);return J(a)?a:Y(a.reduce((s,v)=>s+v,0))},
AVERAGE:x=>{const a=d(x);return J(a)?a:!a.length?A2:Y(a.reduce((s,v)=>s+v,0)/a.length)},
MIN:x=>{const a=d(x);return J(a)?a:a.length?Math.min(...a):0},
MAX:x=>{const a=d(x);return J(a)?a:a.length?Math.max(...a):0},
COUNT(x){let t=0;for(const e of x){const y=q(e);if(y){for(const v of a(y))t+=$n(v);continue}const v=$(e);t+=$n(v)||$b(v)||$s(v)&&!J(n(v))?1:0}return t},
IF(x){if(!C(x,2,3))return A0;const c=b($(x[0]));if(J(c))return c;return c?$(x[1]):x.length==3?$(x[2]):!1},
VLOOKUP(x){
if(!C(x,3,4))return A0;
const v=$(x[0]);
if(J(v))return v;
if(v===null)return A3;
const y=q(x[1]);
if(!y)return A0;
const c=wn(x[2]);
if(J(c))return c;
const p=x.length==4?b($(x[3])):!0;
if(J(p))return p;
if(c<1||c>y[2]-y[0]+1)return c<1?A0:A4;
const k=l(v,a([y[0],y[1],y[0],y[3]]),p?1:0);
if(k<0)return A3;
return g(y[0]+c-1,y[1]+k)},
INDEX(x){
if(!C(x,2,3))return A0;
const y=q(x[0]);
if(!y)return A0;
let r=wn(x[1]);
if(J(r))return r;
let c=1;
if(x.length==3){c=wn(x[2]);if(J(c))return c}
else if(y[1]==y[3]&&y[2]>y[0]){c=r;r=1}
if(r<1||c<1||r>y[3]-y[1]+1||c>y[2]-y[0]+1)return r<1||c<1?A0:A4;
return g(y[0]+c-1,y[1]+r-1)},
MATCH(x){
if(!C(x,2,3))return A0;
const v=$(x[0]);
if(J(v))return v;
if(v===null)return A3;
const y=q(x[1]);
if(!y)return A0;
let t=1;
if(x.length==3){t=wn(x[2]);if(J(t))return t;t=Math.sign(t)}
if(y[1]!=y[3]&&y[0]!=y[2])return A3;
const k=l(v,a(y),t);
return k<0?A3:k+1},
CONCAT(x){let o='';for(const e of x){const y=q(e);for(const v of y?a(y):[$(e)]){const t=s(v);if(J(t))return t;o+=t}}return o},
LEFT:x=>h(x,!0),
RIGHT:x=>h(x,!1),
LEN:x=>{if(!C(x,1,1))return A0;const t=s($(x[0]));return J(t)?t:t.length},
DATE(x){
if(!C(x,3,3))return A0;
const p=[];
for(const e of x){const v=wn(e);if(J(v))return v;p.push(v)}
const[y,mo,da]=p;
if(y<1900||y>9999)return A1;
const s=Date.UTC(y,mo-1,da)/864e5+25569;
if(s<61||s>2958465)return A1;
return s},
YEAR:x=>p(x,0),
MONTH:x=>p(x,1),
DAY:x=>p(x,2)};
const bn=(o,a,b)=>{
if(o=='&'){const x=s(a);if(J(x))return x;const y=s(b);return J(y)?y:x+y}
if(/^[=<>]/.test(o)){
if(J(a))return a;
if(J(b))return b;
const k=O(a,b);
return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}
const x=n(a);
if(J(x))return x;
const y=n(b);
if(J(y))return y;
if(o=='+'||o=='-'||o=='*')return Y(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?A2:Y(x/y);
if(x==0&&y<=0)return y?A2:A1;
const p=Math.pow(x,y);
return p!=p?A1:Y(p)};
function $(x){
const k=x[0];
if(k=='l')return x[1];
if(k=='r')return g(x[1],x[2]);
if(k=='g')return A0;
if(k=='w')return A5;
if(k=='n'){const v=$(x[2]);if(x[1]=='+')return v;const y=n(v);return J(y)?y:-y||0}
if(k=='p'){const y=n($(x[1]));return J(y)?y:y/100}
if(k=='f')return Object.hasOwn(X,x[1])?X[x[1]](x[2]):A5;
return bn(x[1],$(x[2]),$(x[3]))}
const ft=v=>J(v)?v.e:$b(v)?v?'TRUE':'FALSE':$s(v)?JSON.stringify(v):v===null?'0':String(v||0);
return L.map(([r,c,e])=>r+'\t'+ft(g(c,e))+'\n').join('')}
for(const i of fs.readdirSync(I)){fs.mkdirSync(U+'/'+i,{recursive:!0});fs.writeFileSync(U+'/'+i+'/values.txt',w(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
