(()=>{'use strict';
const q=(s,e=document)=>e.querySelector(s),qa=(s,e=document)=>[...e.querySelectorAll(s)];
const fmt=(v,n=3)=>Number(v).toLocaleString('en-US',{maximumFractionDigits:n});
const pct=v=>`${(100*v).toFixed(2)}%`;
function stats(items){return '<div class="statgrid">'+items.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')+'</div>'}
const demos={
 kalman:({p,r})=>{const k=p/(p+r);return stats([['Kalman 增益',fmt(k,4)],['融合估计',fmt(10+4*k,4)],['融合方差',fmt(p*r/(p+r),4)]])},
 turing:({d})=>{const disc=(d-3)**2-4*d;return stats([['扩散比',fmt(d,2)],['线性失稳',d>9?'存在':d===9?'临界':'无'],['不稳定 q² 区间',d>9?`${fmt((d-3-Math.sqrt(disc))/(2*d),4)} – ${fmt((d-3+Math.sqrt(disc))/(2*d),4)}`:'—']])},
 proof:({a})=>{const v=10**a;return stats([['前向速率',fmt(v,4)],['正确底物通过率',pct((v/(v+1))**2)],['错误/正确产物比',((v+1)/(v+100))**2<.001?(((v+1)/(v+100))**2).toExponential(3):fmt(((v+1)/(v+100))**2,5)]])},
 lorenz:({e,l})=>stats([['预测时间',fmt(-e*Math.log(10)/l,3)],['初值精度提高 100 倍的增量',fmt(Math.log(100)/l,3)]]),
 brown:({r,v,t})=>{const D=1.380649e-23*298/(6*Math.PI*v*1e-3*r*1e-6)*1e12;return stats([['D (μm²/s)',fmt(D,4)],['RMS 位移 (μm)',fmt(Math.sqrt(2*D*t),4)]])},
 cooper:({g})=>stats([['Cooper Eᵦ/W',(2/Math.expm1(2/g)).toExponential(3)],['BCS Δ/W',(1/Math.sinh(1/g)).toExponential(3)]]),
 bkt:({t})=>stats([['π−2kBT/ρs',fmt(Math.PI-2*t,4)],['对数自由能斜率',t<Math.PI/2?'正：能量占优':'负或零：熵占优或临界']]),
 berry:({a})=>{const o=2*(1-Math.cos(a*Math.PI/180));return stats([['立体角 Ω/π',fmt(o,4)],['正能量态几何相位 γ/π',fmt(-o/2,4)]])},
 jarzynski:({a,n})=>{const p=1/(1+Math.exp(a));return stats([['罕见事件概率',p.toExponential(3)],['漏采概率',pct(Math.exp(Math.round(10**n)*Math.log1p(-p)))],['指数平均中的贡献','50%']])},
 landauer:({p,t})=>{const h=p===0||p===1?0:-p*Math.log(p)-(1-p)*Math.log(1-p);return stats([['初态信息熵 (bit)',fmt(h/Math.log(2),4)],['理想擦除热量 (zJ)',fmt(1.380649e-23*t*h*1e21,4)]])},
 lac:({r,l})=>stats([['表达率',pct((1+10**l)/(1+10**l+r))],['无诱导表达率',pct(1/(1+r))]]),
 k41:({r})=>stats([['η/L',(10**(-.75*r)).toExponential(3)],['空间自由度估计',(10**(2.25*r)).toExponential(3)]]),
 lora:({d,r})=>stats([['完整更新参数',fmt(d*d,0)],['低秩更新参数',fmt(2*d*r,0)],['参数数量比',fmt(d/(2*r),2)]]),
 haze:({t,j})=>stats([['观测暗通道 / 大气光',fmt(1-t+t*j)],['零暗点假设估计 t',fmt(t*(1-j))],['绝对偏差',fmt(t*j)]]),
 logic:({a,b})=>stats([['原电路',Number((a&&b)||(a&&!b))],['化简电路',Number(a)]]),
 phase:({phi})=>stats([['相对相位',`${phi}°`],['相干概率',pct((1+Math.cos(phi*Math.PI/180))/2)],['非相干概率之和','50%']]),
 sparse:({a})=>stats([['自由参数',fmt(a,2)],['可行向量',`(${fmt(.75*(1-a))}, ${fmt(.75*(1-a))}, ${fmt(a)})`],['L1',fmt(1.5*Math.abs(1-a)+Math.abs(a))],['L2²',fmt(1.125*(1-a)**2+a*a)]]),
 gowers:({p})=>stats([['素数 p',fmt(p,0)],['最大 Fourier 系数',(p**-.5).toFixed(4)],['U² 范数',(p**-.25).toFixed(4)],['U³ 范数','1']]),
 fft:({p})=>stats([['N',fmt(2**p,0)],['N²',fmt(2**(2*p),0)],['N log₂ N',fmt(p*2**p,0)],['抽象成本比',fmt(2**p/p,1)]]),
 jl:({n,e})=>{const N=10**n;return stats([['点数 N',fmt(N,0)],['平方距离失真',pct(e)],['充分目标维数',fmt(Math.ceil(8/e**2*Math.log(N*(N-1)/.01)),0)],['保证最近邻排序的距离比',fmt(Math.sqrt((1+e)/(1-e)),4)]])},
 maxent:({c})=>stats([['关联 c',fmt(c,2)],['耦合 J',fmt(Math.atanh(c))],['P(↑↑) = P(↓↓)',pct((1+c)/4)],['P(↑↓) = P(↓↑)',pct((1-c)/4)]]),
 dna:({g})=>{const rows=g===0?[[[1,1]],[[1,1]],[[1,1]]]:[[[0,1-2**(-g)],[1,2**(-g)]],g===1?[[.5,1]]:[[0,1-2**(1-g)],[.5,2**(1-g)]],[[2**(-g),1]]];return `<strong>第 ${g} 代</strong>`+rows.map((b,i)=>`<div class="band-row"><span>${['保守','半保留','理想分散'][i]}</span><div class="band">${b.map(([x,w])=>`<i title="重氮比例 ${fmt(x)}；分子占比 ${pct(w)}" style="left:${4+92*x}%;opacity:${.22+.78*w}"></i>`).join('')}</div></div><div class="note">${b.map(([x,w])=>`重氮 ${pct(x)}：占 ${pct(w)}`).join('；')}</div>`).join('')+'<div class="band-axis"><span>轻</span><span>中间</span><span>重</span></div>'},
 bell:({v})=>stats([['可见度',fmt(v,2)],['CHSH |S|',fmt(2*Math.SQRT2*v,4)],['局域界','2'],['该组测量',2*Math.SQRT2*v>2?'违反局域界':'未违反局域界']]),
 scaling:({c})=>{const C=10**c;return stats([['计算预算 C',fmt(C,1)],['方法 A 误差',fmt(.2*C**(-.3)+.02,6)],['方法 B 误差',fmt(C**(-.8)+.002,6)]])},
 residual:({a,n})=>stats([['普通线性堆叠 |a|ⁿ',Math.abs(a**n).toExponential(3)],['残差堆叠 |1+a|ⁿ',Math.abs((1+a)**n).toExponential(3)]]),
 cluster:({k})=>stats([['K',fmt(k,2)],['同向边激活概率',pct(1-Math.exp(-2*k))],['反向边激活概率','0%']]),
 triangle:({a,b,c})=>stats([['dᵢⱼ + dⱼₖ',fmt(a+b,2)],['|dᵢⱼ − dⱼₖ|',fmt(Math.abs(a-b),2)],['三角条件',c>=Math.abs(a-b)-1e-9&&c<=a+b+1e-9?'满足（等号为退化三角形）':'不满足']]),
 mae:({r,m})=>stats([['最小线性 MSE',fmt(1-r*r,4)],['可见比例',pct(1-m)],['attention 二次交互比例',pct((1-m)**2)]]),
 jit:({d,r})=>stats([['内在维数','2'],['环境维数',fmt(d,0)],['瓶颈秩',fmt(r,0)],['不可观察噪声方向下界',fmt(Math.max(0,d-2-r),0)]]),
 puct:({c})=>{const aa=[['A',.5,.45,45],['B',.35,.30,12],['C',.15,.15,2]].map(([name,p,q,n])=>[name,q+c*p*Math.sqrt(59)/(1+n)]);return stats([...aa.map(([a,v])=>['动作 '+a,fmt(v,4)]),['最高分动作',aa.reduce((x,y)=>x[1]>=y[1]?x:y)[0]]])},
 attention:({t})=>{const es=[2,1,0,-1].map(x=>Math.exp(x/t));const z=es.reduce((a,b)=>a+b,0);return stats(es.map((e,i)=>['对象 '+(i+1),pct(e/z)]))},
 moco:({m,s})=>stats([['动量系数',fmt(m,4)],['初始参数剩余权重',pct(m**s)],['特征时间（步）',fmt(-1/Math.log(m),1)]]),
 zero:({p,d})=>stats([['普通数据并行',fmt(16*p,2)+' GB'],['Stage 1',fmt((4+12/d)*p,2)+' GB'],['Stage 2',fmt((2+14/d)*p,2)+' GB'],['Stage 3',fmt(16*p/d,2)+' GB']]),
 guided:({s,e})=>{const a=1/(1+10**(e-s));return stats([['结构保留系数 a',fmt(a,4)],['局部平均系数 1−a',fmt(1-a,4)]])},
 roi:({u,v})=>stats([['最近网格点',u<.5?(v<.5?10:20):(v<.5?30:50)],['双线性插值',fmt((1-u)*(1-v)*10+u*(1-v)*30+(1-u)*v*20+u*v*50,3)]]),
 rubber:({t,f})=>{const x=Math.tanh(300*f/t);return stats([['相对伸长 x/(Na)',fmt(x,5)],['相对于 300 K 的变化',pct(x/Math.tanh(f)-1)]])},
 analogy:({d,r})=>stats([['衰减指数',fmt(d-1,0)],['归一化通量密度',fmt(r**(1-d),6)]]),
 capacity:({p,r})=>{const h=p===0?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);const c=1-h;return stats([['信道容量',fmt(c,5)+' bit/次'],['目标码率与容量的差',fmt(c-r,5)],['渐近区域',Math.abs(c-r)<1e-9?'容量边界':r<c?'存在趋零错误率的编码':'高于容量']])},
 capillary:({r})=>stats([['静态毛细高度 cm',fmt(2*.072/(1000*9.81*r*1e-6)*100,4)],['理想早期浸润高度 mm',fmt(Math.sqrt(r*1e-6*.072*.01/(2*.001))*1000,4)]]),
 shape:({a,b,c})=>{const p=[[-1,0],[-.7,-.1],[-.35,-.38],[.15,-.45],[.65,-.25],[1,0],[.65,.25],[.15,.45],[-.35,.38],[-.7,.1],[-1,0],[-1.35,.35],[-1.35,-.35]];const poly=(trans)=>p.map(([x,y])=>{const [u,v]=trans?[a*x+b*y,c*y]:[x,y];return `${trans?250+35*u:85+35*u},${70+35*v}`}).join(' ');return `<svg viewBox="0 0 340 145" role="img" aria-label="原轮廓与变形轮廓"><polygon points="${poly(false)}" fill="#548dbb" fill-opacity=".25" stroke="#548dbb" stroke-width="2"/><polygon points="${poly(true)}" fill="#398675" fill-opacity=".25" stroke="#398675" stroke-width="2"/><text x="85" y="133" text-anchor="middle" fill="currentColor">原轮廓</text><text x="250" y="133" text-anchor="middle" fill="currentColor">变形轮廓</text></svg>`+stats([['面积变化倍数',fmt(a*c,4)]])},
 photo:({phi,nu})=>{const e=.4135667696*nu-phi;return stats([['单光子阈值频率 10¹⁴ Hz',fmt(phi/.4135667696,4)],['最大动能',e>=0?fmt(e,4)+' eV':'低于阈值'],['理想遏止电压',e>=0?fmt(e,4)+' V':'—']])},
 bohr:({z,m})=>{const r=10973731.568160*m/(m+1);return stats([['约化质量/电子质量',fmt(m/(m+1),7)],['3→2 真空波长 nm',fmt(1e9/(r*z*z*(1/4-1/9)),4)]])},
 roton:({k,a})=>{const s=1-Math.exp(-k)+a*Math.exp(-(((k-2.25)/.4)**2));return stats([['教学 S(k)',fmt(s,5)],['无量纲变分能 k²/S(k)',fmt(k*k/s,5)]])},
 revision:({a,x,tol})=>stats([['原理论 y=x',fmt(x,4)],['扩展理论 y=x+ax³',fmt(x+a*x**3,4)],['相对修正',pct(a*x*x)],['有效区 |x|≤',fmt(Math.sqrt(tol/a),4)]]),
 juggle:({b,t})=>{const f=(b-1)*t/2;return stats([['飞行时间 s',fmt(f,4)],['理想高度 m',fmt(9.81*f*f/8,4)],['抛球事件率 /s',fmt(2/t,3)]])},
 life:({s,t})=>{const p=s===0?[[3,2],[4,3],[2,4],[3,4],[4,4]]:s===1?[[6,5],[6,6],[6,7]]:[[6,6],[7,6],[6,7],[7,7]];let live=new Set(p.map(([x,y])=>16*y+x));for(let g=0;g<t;g++){const next=new Set();for(let y=0;y<16;y++)for(let x=0;x<16;x++){let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&x+dx>=0&&x+dx<16&&y+dy>=0&&y+dy<16&&live.has(16*(y+dy)+x+dx))n++;if(n===3||(n===2&&live.has(16*y+x)))next.add(16*y+x)}live=next}const cells=Array.from({length:256},(_,i)=>`<rect x="${(i%16)*13+66}" y="${Math.floor(i/16)*13+5}" width="12" height="12" rx="1" fill="${live.has(i)?'#398675':'#94a3b8'}" fill-opacity="${live.has(i)?1:.14}"/>`).join('');return `<svg viewBox="0 0 340 219" role="img" aria-label="第 ${t} 代生命游戏">${cells}</svg>`+stats([['代数',t],['存活格点',live.size]])},
 luria:({t})=>stats([['分裂代数',t],['独立诱导（稀有极限）','≈ 1'],['增长期突变 Fano factor',fmt((2**t-1)/t,2)]])
};
qa('.demo').forEach(el=>{const render=()=>{const vals={};qa('[data-param]',el).forEach(x=>vals[x.dataset.param]=x.type==='checkbox'?x.checked:Number(x.value));const f=demos[el.dataset.demo];if(f)q('output',el).innerHTML=f(vals);};qa('[data-param]',el).forEach(x=>x.addEventListener('input',render));render()});
let done=new Set();try{done=new Set(JSON.parse(localStorage.getItem('rt-public-progress-v1')||'[]'))}catch{};const links=qa('nav a[data-chapter]');
function progress(){const count=links.filter(a=>done.has(a.dataset.chapter)).length;q('#progress').textContent=`本版完成阅读 ${count} / ${links.length} 章`;q('#progressBar').style.width=`${100*count/links.length}%`;links.forEach(a=>a.classList.toggle('done',done.has(a.dataset.chapter)));qa('button[data-read]').forEach(b=>{const yes=done.has(b.dataset.read);b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'已读 ✓ · 点击取消':'标记已读'});try{localStorage.setItem('rt-public-progress-v1',JSON.stringify([...done]))}catch{}};
qa('button[data-read]').forEach(b=>b.addEventListener('click',()=>{done.has(b.dataset.read)?done.delete(b.dataset.read):done.add(b.dataset.read);progress()}));progress();
q('#tocSearch').addEventListener('input',e=>{const s=e.target.value.toLowerCase().trim();links.forEach(a=>{const section=document.getElementById(a.dataset.chapter);a.classList.toggle('hidden',!(a.textContent+' '+section.textContent).toLowerCase().includes(s))})});
q('#menuToggle').addEventListener('click',()=>{const yes=q('aside').classList.toggle('open');q('#menuToggle').setAttribute('aria-expanded',String(yes))});links.forEach(a=>a.addEventListener('click',()=>{q('aside').classList.remove('open');q('#menuToggle').setAttribute('aria-expanded','false')}));q('#print').addEventListener('click',()=>window.print());
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.dataset.chapter===entry.target.id))})},{rootMargin:'-20% 0px -65% 0px'});qa('article').forEach(x=>observer.observe(x))}
})();
