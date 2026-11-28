window.SETS = window.SETS || {};
const INK='#4a2a3f', ROSE='#e86a92', ROSE2='#fde4ec', LAV='#b6a6e6';
const S = {
 c:'<svg class="i" width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#f27aa0"/></svg>',
 s:'<svg class="i" width="17" height="17" viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="#f5b82e"/></svg>',
 d:'<svg class="i" width="16" height="16" viewBox="0 0 16 16"><path d="M8 1l7 7-7 7-7-7z" fill="#5fb89a"/></svg>',
 b:'<svg class="i" width="19" height="19" viewBox="0 0 18 18"><rect x="1.5" y="1.5" width="15" height="15" rx="4" fill="#8e6cc0"/></svg>',
 t:'<svg class="i" width="18" height="16" viewBox="0 0 18 16"><path d="M9 1l8 14H1z" fill="#ff9a5c"/></svg>',
 q:'<svg class="i" width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="#5aa7d6"/></svg>'
};
const pg = (rows, sym) => `<table class="pg">${rows.map(([l,n])=>`<tr><td class="l">${l}</td><td style="min-width:230px">${S[sym].repeat(n)}</td></tr>`).join('')}</table>`;
const big = rows => `<table class="pg">${rows.map(([l,b,c])=>`<tr><td class="l">${l}</td><td style="min-width:230px">${b<0?'':S.b.repeat(b)+S.c.repeat(c)}</td></tr>`).join('')}</table>`;
const key = (...items) => `<div class="key">${items.map(x=>`<span>${x}</span>`).join('')}</div>`;
function tally(n){
 const g=Math.floor(n/5),r=n%5;let out='';
 const grp=k=>{let p='';for(let i=0;i<k;i++)p+=`<line x1="${4+i*7}" y1="3" x2="${4+i*7}" y2="23" stroke="${INK}" stroke-width="2"/>`;return p};
 for(let i=0;i<g;i++)out+=`<svg width="34" height="26">${grp(4)}<line x1="0" y1="20" x2="30" y2="6" stroke="${INK}" stroke-width="2"/></svg>`;
 if(r)out+=`<svg width="${r*7+4}" height="26">${grp(r)}</svg>`;
 return `<span class="tally">${out}</span>`;
}
const tb = rows => `<table class="d">${rows.map((r,i)=>`<tr>${r.map((c,j)=>i===0?`<th${j===0?' class="l"':''}>${c}</th>`:`<td${j===0?' class="l"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P = (...lines) => lines.map(l=>`<p>${l}</p>`).join('');
const svg = (w,h,inner) => `<svg class="fig" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const ln = (x1,y1,x2,y2,c=INK,sw=2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${sw}"/>`;
const TH = ['ก','ข','ค','ง','จ'];

// Original mascot "น้องฮูกฮู" — lavender owl with round glasses. poses: read | think | cheer | wink
function owl(size, pose='read'){
 const eyeL = pose==='wink' ? '<path d="M39 54 Q45 48 51 54" stroke="#4a2a3f" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
   : pose==='think' ? '<circle cx="49" cy="50" r="6" fill="#4a2a3f"/><circle cx="51" cy="48" r="2" fill="#fff"/>'
   : '<circle cx="47" cy="54" r="6" fill="#4a2a3f"/><circle cx="49" cy="52" r="2" fill="#fff"/>';
 const eyeR = pose==='think' ? '<circle cx="79" cy="50" r="6" fill="#4a2a3f"/><circle cx="81" cy="48" r="2" fill="#fff"/>' : '<circle cx="77" cy="54" r="6" fill="#4a2a3f"/><circle cx="79" cy="52" r="2" fill="#fff"/>';
 const beak = pose==='cheer' ? '<path d="M53 64 Q60 76 67 64Z" fill="#ff9a5c" stroke="#4a2a3f" stroke-width="2" stroke-linejoin="round"/>' : '<path d="M55 64 L60 72 L65 64Z" fill="#ff9a5c" stroke="#4a2a3f" stroke-width="2" stroke-linejoin="round"/>';
 const wingL = pose==='cheer' ? '<path d="M24 62 Q6 46 12 32 Q24 42 30 56" fill="#9b89d8" stroke="#4a2a3f" stroke-width="3" stroke-linejoin="round"/>' : '<path d="M22 66 Q10 76 18 90 Q26 84 28 76" fill="#9b89d8" stroke="#4a2a3f" stroke-width="3" stroke-linejoin="round"/>';
 const wingR = pose==='cheer' ? '<path d="M96 62 Q114 46 108 32 Q96 42 90 56" fill="#9b89d8" stroke="#4a2a3f" stroke-width="3" stroke-linejoin="round"/>'
   : pose==='think' ? '<path d="M92 70 Q100 62 92 58 Q84 62 86 74" fill="#9b89d8" stroke="#4a2a3f" stroke-width="3" stroke-linejoin="round"/>'
   : '<g transform="rotate(-35 100 76)"><rect x="94" y="56" width="10" height="38" rx="2" fill="#ffe7a3" stroke="#4a2a3f" stroke-width="2.5"/><path d="M94 94 L99 104 L104 94Z" fill="#fbd3a4" stroke="#4a2a3f" stroke-width="2.5" stroke-linejoin="round"/><rect x="94" y="52" width="10" height="7" rx="2" fill="#ffc9d9" stroke="#4a2a3f" stroke-width="2.5"/></g><path d="M92 70 Q104 76 100 88 Q94 84 92 78" fill="#9b89d8" stroke="#4a2a3f" stroke-width="3" stroke-linejoin="round"/>';
 const extra = pose==='think' ? '<text x="104" y="26" font-size="26" font-family="Itim" fill="#e86a92">?</text>'
   : pose==='cheer' ? '<path d="M10 14 l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#f5b82e"/><path d="M104 8 l2.5 5 5 .8-3.7 3.4.9 5-4.7-2.5-4.7 2.5.9-5-3.7-3.4 5-.8z" fill="#f27aa0"/>' : '';
 return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" style="flex:none">
 <ellipse cx="60" cy="112" rx="34" ry="5" fill="#f6d3df"/>
 <path d="M22 70 Q20 30 40 22 L44 10 L52 22 Q60 19 68 22 L76 10 L80 22 Q100 30 98 70 Q98 104 60 106 Q22 104 22 70Z" fill="${LAV}" stroke="#4a2a3f" stroke-width="3"/>
 <path d="M38 78 Q60 96 82 78 Q82 100 60 101 Q38 100 38 78Z" fill="#fff4d6"/>
 <path d="M46 84 l4 4 l4 -4 M56 88 l4 4 l4 -4 M66 84 l4 4 l4 -4" stroke="#e0c47a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <circle cx="45" cy="52" r="15" fill="#fff" stroke="#4a2a3f" stroke-width="3"/><circle cx="75" cy="52" r="15" fill="#fff" stroke="#4a2a3f" stroke-width="3"/>
 <path d="M58 50 Q60 47 62 50" stroke="#4a2a3f" stroke-width="3" fill="none"/>
 ${eyeL}${eyeR}${beak}
 <circle cx="33" cy="68" r="5" fill="#ffb3c8"/><circle cx="87" cy="68" r="5" fill="#ffb3c8"/>
 ${wingL}${wingR}${extra}</svg>`;
}
const star = f => `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2.5l2.8 6 6.6.7-5 4.5 1.4 6.5L12 17l-5.8 3.2 1.4-6.5-5-4.5 6.6-.7z" fill="${f}" stroke="#e8a23a" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
