// Random-number question generators for แบบฝึกหัด. Each call makes a new question with its own answer and explanation.
// cat: C การคำนวณ, M คูณ–หาร, W โจทย์ปัญหา · lv: 1 ง่าย, 2 กลาง, 3 ท้าทาย · g: 'p2' | 'p3'
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const f=n=>Number(n).toLocaleString('en-US');
const NAMES=['ต้น','ฝน','บีม','มายด์','แนน','โบว์','เจน','ภูมิ','ข้าวหอม','ปลื้ม'];
const ITEMS=[['ดินสอ','แท่ง','กล่อง'],['ขนม','ชิ้น','กล่อง'],['ไข่','ฟอง','แผง'],['ลูกอม','เม็ด','ถุง'],['สติกเกอร์','ดวง','แผ่น'],['ส้ม','ผล','ลัง']];
const p3=g=>g==='p3';
window.GEN=[
 {cat:'C',lv:1,f:g=>{const a=p3(g)?R(1000,4999):R(20,89),b=p3(g)?R(100,2999):R(10,79);
  return {t:P(`จงหาค่าของ &nbsp; ${f(a)} + ${f(b)}`),a:String(a+b),w:`${f(a)} + ${f(b)} = ${f(a+b)} · ตั้งหลักให้ตรงกัน บวกจากหลักหน่วยก่อน`,u:''};}},
 {cat:'C',lv:1,f:g=>{const b=p3(g)?R(500,1999):R(11,49),a=b+(p3(g)?R(300,6000):R(8,50));
  return {t:P(`จงหาค่าของ &nbsp; ${f(a)} − ${f(b)}`),a:String(a-b),w:`${f(a)} − ${f(b)} = ${f(a-b)} (ตรวจ: ${f(a-b)} + ${f(b)} = ${f(a)} ✓)`,u:''};}},
 {ty:'C_box',cat:'C',lv:2,f:g=>{const x=p3(g)?R(200,1500):R(10,60),c=p3(g)?R(100,900):R(5,30),b=c+(p3(g)?R(50,800):R(3,25)),d=x+b-c;
  return {t:P(`☐ + ${f(b)} − ${f(c)} = ${f(d)}`,'จำนวนใน ☐ คือจำนวนใด'),a:String(x),w:`${f(b)} − ${f(c)} = ${f(b-c)} → ☐ + ${f(b-c)} = ${f(d)} → ☐ = ${f(x)}`,u:''};}},
 {ty:'C_series',cat:'C',lv:3,f:g=>{const n=2*R(p3(g)?6:5,p3(g)?15:7),s=n*(n+1)/2;
  return {t:P(`จงหาค่าของ &nbsp; 1 + 2 + 3 + … + ${n}`),a:String(s),w:`จับคู่หัวท้าย 1 + ${n}, 2 + ${n-1}, … ได้ ${n/2} คู่ คู่ละ ${n+1} → ${n/2} × ${n+1} = ${f(s)}`,u:''};}},
 {cat:'M',lv:1,f:g=>{const [it,u,box]=pick(ITEMS),a=p3(g)?R(11,30):R(2,9),b=p3(g)?R(3,12):R(2,9);
  return {t:P(`${it}บรรจุ${box}ละ ${b} ${u} มี ${a} ${box}`,`มี${it}ทั้งหมดกี่${u}`),a:String(a*b),w:`${a} × ${b} = ${f(a*b)} ${u}`,u};}},
 {cat:'M',lv:1,f:g=>{const [it,u]=pick(ITEMS),k=p3(g)?R(3,9):R(2,5),each=p3(g)?R(12,45):R(2,9);
  return {t:P(`มี${it} ${f(k*each)} ${u} แบ่งให้เด็ก ${k} คน คนละเท่า ๆ กัน`,`เด็กแต่ละคนได้${it}กี่${u}`),a:String(each),w:`${f(k*each)} ÷ ${k} = ${each} ${u}`,u};}},
 {ty:'M_rem',cat:'M',lv:2,f:g=>{const k=p3(g)?pick([8,10,12,15,40]):pick([3,4,5,6]);let n=p3(g)?R(50,250):R(13,40);if(n%k===0)n++;const c=Math.ceil(n/k);
  const veh=k===40?'รถบัส':k>=8?'รถตู้':'เรือ';
  return {t:P(`นักเรียน ${f(n)} คน ไปทัศนศึกษา ${veh}นั่งได้คันละ ${k} คน`,`ต้องใช้${veh}อย่างน้อยกี่คัน`),a:String(c),w:`${f(n)} ÷ ${k} = ${Math.floor(n/k)} เศษ ${n%k} · นักเรียนที่เหลือ ${n%k} คนต้องมีที่นั่ง → ${c} คัน<small>กับดัก: ตอบ ${Math.floor(n/k)} เพราะทิ้งเศษ</small>`,u:'คัน'};}},
 {ty:'M_rem',cat:'M',lv:2,f:g=>{const [it,u]=pick(ITEMS),k=p3(g)?R(6,12):R(3,6);let n=p3(g)?R(60,300):R(15,50);if(n%k===0)n+=R(1,k-1);
  return {t:P(`มี${it} ${f(n)} ${u} แบ่งใส่ถุง ถุงละ ${k} ${u} ให้ได้มากที่สุด`,`จะเหลือ${it}ที่ไม่ได้ใส่ถุงกี่${u}`),a:String(n%k),w:`${f(n)} ÷ ${k} = ${Math.floor(n/k)} เศษ ${n%k} → เหลือ ${n%k} ${u}`,u};}},
 {cat:'M',lv:3,f:g=>{const k=pick(p3(g)?[3,4,5,6]:[2,3]),B=k*R(p3(g)?3:2,p3(g)?6:4),L=R(p3(g)?4:2,p3(g)?9:5),tot=L*B;
  return {t:P(`ส้มบรรจุลังละ ${B} ผล มี ${L} ลัง นำมาแบ่งให้ ${k} ห้องเท่า ๆ กัน`,`แต่ละห้องได้ส้มกี่ผล`),a:String(tot/k),w:`ส้มทั้งหมด ${L} × ${B} = ${f(tot)} ผล → ${f(tot)} ÷ ${k} = ${f(tot/k)} ผล`,u:'ผล'};}},
 {cat:'W',lv:1,f:g=>{const A=pick(NAMES),b2=pick(NAMES.filter(x=>x!==A));const n=p3(g)?R(150,900):R(15,80),d=p3(g)?R(20,150):R(3,20);
  return {t:P(`${A}เก็บใบไม้ได้ ${f(n)} ใบ ซึ่งน้อยกว่า${b2}อยู่ ${d} ใบ`,`${b2}เก็บใบไม้ได้กี่ใบ`),a:String(n+d),w:`${A}น้อยกว่า → ${b2}มากกว่า → ${f(n)} + ${d} = ${f(n+d)} ใบ<small>กับดัก: เห็นคำว่า “น้อยกว่า” แล้วลบ ทั้งที่ต้องบวก</small>`,u:'ใบ'};}},
 {ty:'U_money',cat:'W',lv:1,f:g=>{const p=p3(g)?R(12,45):R(3,9),x=p3(g)?R(3,8):R(2,4),q=p3(g)?R(10,35):R(2,8),y=R(2,3),cost=p*x+q*y,N=[20,50,100,500,1000].find(v=>v>cost);
  return {t:P(`ซื้อนม ${x} กล่อง กล่องละ ${p} บาท และขนม ${y} ห่อ ห่อละ ${q} บาท จ่ายเงิน ${f(N)} บาท`,'จะได้เงินทอนกี่บาท'),a:String(N-cost),w:`นม ${x} × ${p} = ${p*x} · ขนม ${y} × ${q} = ${q*y} · รวม ${f(cost)} → ${f(N)} − ${f(cost)} = ${f(N-cost)} บาท`,u:'บาท'};}},
 {cat:'W',lv:2,f:g=>{const s=p3(g)?R(30,60):R(20,40),a=R(5,15),b=R(3,12),c=R(4,12),d=R(2,10);const e=s-a+b-c+d;
  return {t:P(`รถเมล์มีผู้โดยสาร ${s} คน ป้ายแรกลง ${a} คน ขึ้น ${b} คน ป้ายที่สองลง ${c} คน ขึ้น ${d} คน`,'ตอนนี้บนรถมีผู้โดยสารกี่คน'),a:String(e),w:`${s} − ${a} + ${b} − ${c} + ${d} = ${e} คน`,u:'คน'};}},
 {cat:'W',lv:2,f:g=>{const A=pick(NAMES);const t=p3(g)?R(20,60):R(10,25),dk=pick([2,3,4]),dpp=p3(g)?pick([4,5,6,8,10,12,15]):pick([2,4,5]);const pages=t*dpp;
  return {t:P(`หนังสือหนา ${f(pages)} หน้า ${A}อ่านวันละ ${dpp} หน้า`,`${A}อ่านจบในกี่วัน`),a:String(t),w:`${f(pages)} ÷ ${dpp} = ${t} วัน`,u:'วัน'};}},
 {ty:'U_strip',cat:'W',lv:3,f:g=>{let L=p3(g)?R(8,20)*5:R(4,10)*2;const k=p3(g)?5:2;const posts=L/k+1;
  return {t:P(`ปลูกต้นไม้ริมรั้วยาว ${L} เมตร ทุก ๆ ${k} เมตร โดยปลูกที่หัวรั้วและท้ายรั้วด้วย`,'ต้องใช้ต้นไม้กี่ต้น'),a:String(posts),w:`มี ${L} ÷ ${k} = ${L/k} ช่วง · ปลูกทั้งหัวและท้าย → ต้นไม้ ${posts} ต้น<small>กับดัก: ตอบ ${L/k} เพราะลืมต้นแรก</small>`,u:'ต้น'};}},
 {ty:'L_sumdiff',cat:'W',lv:3,f:g=>{const small=p3(g)?R(150,600):R(10,40),D=p3(g)?R(20,200):R(2,20),T=2*small+D;
  return {t:P(`พี่กับน้องมีเงินรวมกัน ${f(T)} บาท พี่มีเงินมากกว่าน้อง ${f(D)} บาท`,'พี่มีเงินกี่บาท'),a:String(small+D),w:`(${f(T)} + ${f(D)}) ÷ 2 = ${f(small+D)} บาท (น้อง ${f(small)} บาท ตรวจ: ${f(small+D)} + ${f(small)} = ${f(T)} ✓)`,u:'บาท'};}},
 {ty:'L_legs',cat:'W',lv:3,f:g=>{const cows=R(2,p3(g)?12:5),hens=R(2,p3(g)?15:6),n=cows+hens,legs=cows*4+hens*2;
  return {t:P(`ในฟาร์มมีไก่กับวัวรวมกัน ${n} ตัว นับขาได้ ${legs} ขา`,'มีวัวกี่ตัว'),a:String(cows),w:`ถ้าเป็นไก่หมด ${n*2} ขา ขาดไป ${legs-n*2} ขา · วัวมีขามากกว่าไก่ 2 ขา → วัว ${(legs-n*2)/2} ตัว (ไก่ ${hens}: ${hens*2} + ${cows*4} = ${legs} ✓)`,u:'ตัว'};}},
];
})();
