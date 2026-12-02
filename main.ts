import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[E0,E1,E2,E3,E4,E5,E6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),isE=v=>v?.e;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[],R=[];let m;while(m=TOK.exec(src))t.push(m);let i=0;const op=v=>t[i]&&t[i][5]==v;const L=['=<> < ><= >=','&','+-','*/','^'];const ex=z=>{let a=un();while(t[i]&&(m=L.findIndex(g=>g.includes(t[i][5]))+1)>=z){const o=t[i++][5];a=['b',o,a,ex(m+1)];}return a;};const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(at),r=q||p,g=[Math.min(p[0],r[0]),Math.min(p[1],r[1]),Math.max(p[0],r[0]),Math.max(p[1],r[1])];R.push(g);return['g',g,!q];}if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));return i++,['f',w,a];}return['l',w=='TRUE'?!0:w=='FALSE'?!1:E3];}if(x[5]=='('){const e=ex(1);return i++,e;}throw 0;};const un=()=>{let a=op('-')|op('+')?['n',t[i++][5],un()]:prim();for(;op('%');i++)a=['p',0,a];return a;};const A=ex(1);A.R=R;return A;}
function wb(text){
 const C={},ol=[];
 for(const L of text.split('\n')){if(!L)continue;const[rf,s]=L.split('\t'),[c,r]=at(rf),x={c,r,k:rf};if(s[0]=='='){x.a=parse(s.slice(1));ol.push(x);}else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C[r*32+c]=x;}
 for(const f of ol){const d=[];for(const r of f.a.R)for(const x of ol)if(x.c>=r[0]&&x.c<=r[2]&&x.r>=r[1]&&x.r<=r[3])d.push(x);f.d=d;}
 for(const f of ol){const s=new Set(),q=[...f.d];while(q.length){const v=q.pop();if(v==f){f.ci=1;break;}if(s.has(v))continue;s.add(v);q.push(...v.d);}}
 const gv=x=>!x?null:!x.a?x.v:x.ci?E6:x.v??=ev(x.a)??0;
 const gcr=(c,r)=>gv(C[r*32+c]);
 const fin=x=>isFinite(x)?x:E5;
 const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const cv=(v,k)=>{if(isE(v))return v;if(typeof v=='boolean')return k==2?v:k==1?(v?'TRUE':'FALSE'):+v;if(v==null)return k==2?!1:k==1?'':0;if(typeof v=='number')return k==2?!!v:k==1?(v==0?'0':''+(+v.toPrecision(15))):v;if(k==1)return v;if(k==2)return({TRUE:!0,FALSE:!1})[v.toUpperCase()]??E1;const m=NT.exec(v);return m?m[3]?+m[1]/100:+m[1]:E1;};
 const df=w=>typeof w=='number'?0:typeof w=='string'?'':!1;
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const oc=(a,b)=>{if(a==null)a=df(b);if(b==null)b=df(a);const x=rk(a),y=rk(b);if(x!=y)return(x>y)-(x<y);const f=v=>x==1?v.toLowerCase():+v,s=f(a),t=f(b);return(s>t)-(s<t);};
 const rc=n=>n[0]=='g'?n[1]:null;
 const al=(q,d)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let x=q[0];x<=(d?q[0]:q[2]);x++)o.push(gcr(x,r));return o;};
 const ns=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?al(q):[cv(ev(x),0)]){if(isE(v))return v;(!q||typeof v=='number')&&o.push(v);}}return o;};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=oc(x,v);if(o==0&&t==0)return k;if(t){if(t*o<=0)f=k;else break;}}return f;};
 const ct=(a,l,h)=>a.length>=l&&a.length<=h,Z=a=>{const v=cv(ev(a),0);return isE(v)?v:Math.trunc(v);};
 const it=(a,f)=>{for(const x of a)for(const v of rc(x)?al(rc(x)):[ev(x)]){const r=f(v);if(r!==undefined)return r;}};
 const sd=(a,l)=>{if(!ct(a,1,2))return E1;const t=cv(ev(a[0]),1);if(isE(t))return t;const n=a.length==2?Z(a[1]):1;if(isE(n))return n;if(n<0)return E1;return l?t.slice(0,n):t.slice(-n||1/0);};
 const pt=(a,k)=>{if(!ct(a,1,1))return E1;let n=cv(ev(a[0]),0);if(isE(n))return n;n=Math.trunc(n);if(n<61||n>2958465)return E5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
 const ag=(a,f)=>{const x=ns(a);return isE(x)?x:f(x);};
 const G={
  SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
  AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y)/x.length):E0),
  MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
  MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))typeof v=='number'&&n++;else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(cv(v,0))?1:0;}}return n;},
  IF:a=>{if(!ct(a,2,3))return E1;const c=cv(ev(a[0]),2);if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1;},
  VLOOKUP:a=>{if(!ct(a,3,4))return E1;const v=ev(a[0]);if(isE(v))return v;if(v==null)return E4;const q=rc(a[1]);if(!q)return E1;const c=Z(a[2]);if(isE(c))return c;const p=a.length==4?cv(ev(a[3]),2):1;if(isE(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?E1:E2;const k=lk(v,al(q,1),p);if(k<0)return E4;return gcr(q[0]+c-1,q[1]+k);},
  INDEX:a=>{if(!ct(a,2,3))return E1;const q=rc(a[0]);if(!q)return E1;let r=Z(a[1]);if(isE(r))return r;let c=a.length==3?Z(a[2]):1;if(isE(c))return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?E1:E2;return gcr(q[0]+c-1,q[1]+r-1);},
  MATCH:a=>{if(!ct(a,2,3))return E1;const v=ev(a[0]);if(isE(v))return v;if(v==null)return E4;const q=rc(a[1]);if(!q)return E1;let t=a.length==3?Z(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E4;const k=lk(v,al(q),t);return k<0?E4:k+1;},
  CONCAT:a=>{let s='';const r=it(a,v=>{const t=cv(v,1);if(isE(t))return t;s+=t;});return r===undefined?s:r;},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>{if(!ct(a,1,1))return E1;const t=cv(ev(a[0]),1);return isE(t)?t:t.length;},
  DATE:a=>{if(!ct(a,3,3))return E1;const p=a.map(Z),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return E5;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:E5;},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
 function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?gcr(n[1][0],n[1][1]):E1;if(k=='n'||k=='p'){const v=ev(n[2]),x=cv(v,0);if(k=='n'&&n[1]=='+')return v;return isE(x)?x:k=='n'?(-x||0):x/100;}if(k=='f')return Object.hasOwn(G,n[1])?G[n[1]](n[2]):E3;return bn(n[1],ev(n[2]),ev(n[3]));}
 function bn(o,a,b){const c=o[0];if(c=='&'){const s=cv(a,1),t=isE(s)?0:cv(b,1);return isE(s)?s:isE(t)?t:s+t;}if(c>'9'&&c!='^'){if(isE(a))return a;if(isE(b))return b;const d=oc(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;}const x=cv(a,0);if(isE(x))return x;const y=cv(b,0);if(isE(y))return y;if(o=='/')return y==0?E0:fin(x/y);if(o=='^'){if(x==0)return y==0?E5:y<0?E0:0;const p=x**y;return p!=p?E5:fin(p);}return fin(o=='+'?x+y:o=='-'?x-y:x*y);}
 const fm=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
 return ol.map(x=>x.k+'\t'+fm(gv(x))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
