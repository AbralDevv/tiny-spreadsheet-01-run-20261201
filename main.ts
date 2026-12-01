import*as f from'node:fs'
let e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',m=Math,Y=2958465,
[H,J,K,L,U,W,X]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e})),
RT=/"([^"]|"")*"|\d+(\.\d+)?|\$?[A-Z]\$?[1-9]\d{0,2}(?![\w.(])|[A-Za-z_][\w.]*|<>|<=|>=|\S/g,
RR=/^\$?[A-Z]\$?[1-9]\d{0,2}$/,RN=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
OP=' ^ , * / , + - , & , = <> < > <= >= '.split(','),
h=x=>{throw x},T=v=>(typeof v)[0],u=s=>s.toUpperCase(),ds=n=>n>=61&&n<=Y?n:h(W),
P=s=>(s=s.replace(/\$/g,''),[s.charCodeAt()-64,+s.slice(1)]),
Q=([a,b],[c,d])=>[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d],FN=x=>isFinite(x)?x:h(W),RK=v=>'nsb'.indexOf(T(v)),
CM=(a,b)=>{
if(a==b&&a==null)return 0
a??=[0,'',!1][RK(b)];b??=[0,'',!1][RK(a)]
let p=RK(a),q=RK(b)
return p-q||(p==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))
}
function run(w){
let G=[],C=[]
for(let l of w.split('\n')){
if(!l)continue
let[s,b]=l.split('\t'),[c,r]=P(s),k=r<<5|c
b[0]=='='?C.push(G[k]={s,c,r,T:b.slice(1).match(RT),n:new Set}):G[k]={v:b[0]=="'"?b.slice(1):b=='TRUE'?!0:b=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(b)?+b:b}
}
for(let x of C)for(let t=x.T,i=0;i<t.length;i++)if(RR.test(t[i])&&t[i+1]!='('){
let p=P(t[i]),[a,b,c,d]=Q(p,t[i+1]==':'?P(t[i+=2]):p)
for(let g of C)g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d&&x.n.add(g)
}
for(let x of C){let s=new Set(x.n);for(let y of s)for(let z of y.n)s.add(z);s.has(x)&&(x.v=X)}
let D=(c,r)=>{let x=G[r<<5|c];if(!x)return null;if(!('v'in x))try{x.v=V(E(x.T))??0}catch(e){x.v=e}return x.v},
V=x=>(x?.pop&&(x=x[4]?D(x[0],x[1]):h(J)),x?.e&&h(x),x),
N=v=>(v=V(v)??0,T(v)=='n'?v:T(v)=='b'?+v:(v=RN.exec(v))?v[2]?+v[1]/100:+v[1]:h(J)),Z=v=>m.trunc(N(v)),
S=v=>(v=V(v)??'',T(v)=='s'?v:T(v)=='b'?u(''+v):v?''+ +v.toPrecision(15):'0'),
B=v=>(v=V(v)??!1,T(v)=='b'?v:T(v)=='n'?!!v:(v=u(v),v=='TRUE'?!0:v=='FALSE'?!1:h(J))),
R=(g,k)=>{let q;try{q=g(k)}catch{}return q?.pop?q:h(J)},
cs=([a,b,c,d])=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(D(x,r));return o},
ag=(g,l,f)=>{
let n=0,s=0,v=0,k='SAM'.indexOf(f[0]),p=z=>{s+=z;v=n++?(f[1]=='A'?z>v:z<v)?z:v:z}
for(let i=0;i<l;i++){let x=g(i);if(x?.pop)for(let y of cs(x))y?.e&&h(y),T(y)=='n'&&p(y);else p(N(x))}
return k?k<2?n?FN(s/n):h(H):v:FN(s)
},
lk=(v,A,t)=>{let f=-1,i=0;for(let x of A){if(T(x)==T(v)){let c=CM(x,v);if(!t){if(!c)return i}else if(t*c<=0)f=i;else break}i++}return f<0?h(U):f},
sd=[1,2,(g,l,f)=>{let s=S(g(0)),n=l>1?Z(g(1)):1;return n<0?h(J):f[0]=='L'?s.slice(0,n):n?s.slice(-n):''}],
dp=[1,1,(g,l,f)=>+new Date((ds(m.floor(N(g(0))))-25569)*864e5).toISOString().split(/\D/)['YMD'.indexOf(f[0])]],
F={
SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,LEFT:sd,RIGHT:sd,YEAR:dp,MONTH:dp,DAY:dp,
COUNT:(g,l)=>{let n=0;for(let k=0;k<l;k++)try{let x=g(k),t=T(x);if(x?.pop)for(let v of cs(x))T(v)=='n'&&n++;else t!='o'&&(t!='s'||(N(x),1))&&n++}catch{}return n},
IF:[2,3,(g,l)=>B(g(0))?V(g(1)):l>2?V(g(2)):!1],
VLOOKUP:[3,4,(g,l)=>{let k=V(g(0)),[a,b,c,d]=k==null?h(U):R(g,1),x=Z(g(2)),p=l>3?B(g(3)):!0;return x<1?h(J):x>c-a+1?h(K):D(a+x-1,b+lk(k,cs([a,b,a,d]),+p))}],
INDEX:[2,3,(g,l)=>{let[a,b,c,d]=R(g,0),r=Z(g(1)),x=l>2?Z(g(2)):1;l<3&&b==d&&c>a&&(x=r,r=1);return r<1||x<1?h(J):r>d-b+1||x>c-a+1?h(K):D(a+x-1,b+r-1)}],
MATCH:[2,3,(g,l)=>{let k=V(g(0)),[a,b,c,d]=k==null?h(U):R(g,1),t=l>2?m.sign(Z(g(2))):1;return b!=d&&a!=c?h(U):lk(k,cs([a,b,c,d]),t)+1}],
CONCAT:(g,l)=>{let s='';for(let k=0;k<l;k++){let x=g(k);for(let v of x?.pop?cs(x):[x])s+=S(v)}return s},
LEN:[1,1,g=>S(g(0)).length],
DATE:[3,3,g=>{let y=Z(g(0)),M=Z(g(1)),d=Z(g(2));return y<1900||y>9999?h(W):ds(Date.UTC(y,M-1,d)/864e5+25569)}]
},
E=A=>{
let i=0,k=(d=0)=>{for(let t;(t=A[i])&&(d||t!=')'&&t!=',');i++)d+=(t=='(')-(t==')')},
p=()=>{
let t=A[i++]
if(t=='(')return t=b(4),i++,t
if(t[0]=='"')return t.slice(1,-1).replace(/""/g,'"')
if(/^\d/.test(t))return+t
if(A[i]=='('){
i++;let y=u(t),a=[],n=F[y]
if(A[i]!=')')do a.push(i),k();while(A[i]==','&&++i)
i++;n||h(L)
let j=i,l=a.length,g=x=>(i=a[x],b(4)),r=n[2]?l<n[0]||l>n[1]?h(J):n[2](g,l,y):n(g,l,y)
return i=j,r
}
if(RR.test(t)){let q=P(t);return A[i]==':'?(i+=2,Q(q,P(A[i-1]))):[...q,...q,1]}
return(t=u(t))=='TRUE'?!0:t=='FALSE'?!1:h(L)
},
n=()=>A[i]=='+'?V(n(i++)):A[i]=='-'?-N(n(i++))||0:p(),
c=()=>{let x=n();for(;A[i]=='%';i++)x=N(x)/100;return x},
b=q=>{
let s=()=>q?b(q-1):c(),a=s(),o,z,x,y
for(;OP[q].includes(' '+A[i]+' ');)
o=A[i++],a=o=='&'?S(a)+S(s()):'=<>'.includes(o[0])?(z=CM(V(a),V(s())),o.includes(z<0?'<':z?'>':'=')):(x=N(a),y=N(s()),FN(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y?x/y:h(H):!x&&y<=0?h(y?H:W):x**y))
return a
}
return b(4)
},
fm=v=>v?.e||(T(v)=='b'?u(''+v):T(v)=='s'?JSON.stringify(v):''+(v||0))
return C.map(x=>x.s+'\t'+fm(D(x.c,x.r))+'\n').join('')
}
for(let d of f.readdirSync(I).sort())f.mkdirSync(e=O+'/'+d,{recursive:!0}),f.writeFileSync(e+'/values.txt',run(''+f.readFileSync(I+'/'+d+'/workbook.txt')),{mode:420})
