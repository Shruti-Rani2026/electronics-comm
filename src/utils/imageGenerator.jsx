import React from 'react';

// Color maps for realistic product tints
const colorHex = {
  'natural titanium':'#c2b8a3','black titanium':'#1a1a1e','white titanium':'#e8e6e1','desert titanium':'#c9a87a',
  'titanium gray':'#8a8d93','titanium black':'#0f1115','titanium violet':'#7a6f8a','obsidian':'#0b0b0c','porcelain':'#f1ece6','hazel':'#9a8c7a',
  'midnight ocean':'#0f2530','arctic dawn':'#dbeafe','black eclipse':'#0a0a0a','space black':'#0b0e14','silver':'#d1d5db','platinum':'#e5e7eb','graphite':'#2a2f3a',
  'nightfall black':'#0a0a0a','nocturne blue':'#1e3a5f','eclipse gray':'#2e3440','moonlight white':'#f5f7fa','black':'#0a0a0a','white':'#ffffff','blue':'#0ea5e9','green':'#10b981','cream':'#fef9c3','slate gray':'#475569','amber':'#f59e0b','titan black':'#111827','dark steel silver':'#9ca3af','beige':'#f5f1e8','midnight blue':'#0f172a','white smoke':'#f5f5f5','sandstone':'#d6c7b8','neon':'#00e5ff'
};
function hexFor(name){ if(!name) return '#0a0a0a'; return colorHex[name.toLowerCase()]||'#0a0a0a'; }

// Helpers
function hashStr(s){ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h; }

// Generic wrapper with premium background
function Frame({children, bg='transparent'}){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg" role="img" className="w-full h-full">
    <rect width="600" height="600" rx="24" fill={bg}/>
    <g filter="url(#shadow)">{children}</g>
    <defs>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="22" floodOpacity="0.14"/>
        <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.10"/>
      </filter>
    </defs>
  </svg>;
}

// SMARTPHONE - front variant
function SmartphoneSVG({color='#0a0a0a', variant=0}){
  const frame=color;
  if(variant===0){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <g>
        <rect x="165" y="48" width="270" height="504" rx="42" fill={frame} stroke="#0a0a0a" strokeOpacity="0.9"/>
        <rect x="175" y="60" width="250" height="480" rx="32" fill="url(#scr)"/>
        <rect x="240" y="60" width="120" height="22" rx="11" fill="#000"/>
        <circle cx="300" cy="71" r="5" fill="#1a1d24"/>
        <rect x="182" y="120" width="236" height="160" rx="18" fill="white" opacity="0.06"/>
        <g opacity="0.9">
          <circle cx="300" cy="200" r="28" fill="none" stroke="white" strokeOpacity="0.14" strokeWidth="1"/>
          <circle cx="300" cy="200" r="8" fill="white" opacity="0.08"/>
        </g>
        <rect x="435" y="130" width="5" height="42" rx="2.5" fill="#0a0a0a"/>
        <rect x="435" y="186" width="5" height="64" rx="2.5" fill="#0a0a0a"/>
        <rect x="160" y="150" width="5" height="36" rx="2.5" fill="#0a0a0a"/>
        <path d="M 180 70 Q 200 68 215 80 L 210 82 Q 195 70 180 72 Z" fill="white" opacity="0.10"/>
      </g>
      <defs>
        <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b1220"/><stop offset="55%" stopColor="#0e1a2e"/><stop offset="100%" stopColor="#1e2a44"/>
        </linearGradient>
      </defs>
    </svg>
  } else {
    // back
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="165" y="48" width="270" height="504" rx="42" fill={frame} stroke="#0a0a0a" strokeOpacity="0.9"/>
      <rect x="190" y="78" width="88" height="88" rx="18" fill="#0a0a0a" stroke="white" strokeOpacity="0.08"/>
      <circle cx="212" cy="100" r="16" fill="#111827" stroke="white" strokeOpacity="0.12"/><circle cx="212" cy="100" r="7" fill="#0ea5e9" opacity="0.9"/>
      <circle cx="250" cy="108" r="14" fill="#111827" stroke="white" strokeOpacity="0.12"/><circle cx="250" cy="108" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="212" cy="144" r="14" fill="#111827" stroke="white" strokeOpacity="0.12"/><circle cx="212" cy="144" r="6" fill="#a855f7" opacity="0.9"/>
      <circle cx="250" cy="144" r="6" fill="white" opacity="0.18"/>
      <rect x="258" y="82" width="12" height="12" rx="6" fill="#f59e0b" opacity="0.9"/>
      <path d="M 420 400 L 420 520 Q 420 546 394 546 L 206 546 Q 180 546 180 520 L 180 500" fill="none" stroke="white" opacity="0.06" strokeWidth="2"/>
    </svg>
  }
}

function LaptopSVG({color='#0a0a0a', variant=0}){
  if(variant===0){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <g>
        <rect x="84" y="72" width="432" height="276" rx="16" fill="#0a0a0a" stroke="#111827"/>
        <rect x="96" y="84" width="408" height="252" rx="10" fill="url(#lscr)"/>
        <rect x="288" y="90" width="24" height="6" rx="3" fill="white" opacity="0.18"/>
        <rect x="52" y="348" width="496" height="22" rx="7" fill={color} stroke="#0a0a0a" strokeOpacity="0.7"/>
        <rect x="52" y="360" width="496" height="10" rx="3" fill="#000" opacity="0.35"/>
        <g opacity="0.95">
          {Array.from({length:4}).map((_,r)=> Array.from({length:12}).map((_,c)=> <rect key={`${r}-${c}`} x={98 + c*32} y={366 + r*4} width={c===5? 28: 22} height={3} rx={1.2} fill="white" opacity={c%3===0?0.18:0.08}/> ))}
        </g>
        <rect x="252" y="388" width="96" height="18" rx="4" fill="white" opacity="0.10"/>
      </g>
      <defs>
        <linearGradient id="lscr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b1220"/><stop offset="100%" stopColor="#1d2f4a"/>
        </linearGradient>
      </defs>
    </svg>
  } else {
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="102" y="108" width="396" height="252" rx="14" fill={color} stroke="#0a0a0a"/>
      <circle cx="300" cy="122" r="4" fill="white" opacity="0.7"/>
      <rect x="118" y="138" width="364" height="210" rx="8" fill="#0b1220"/>
      <rect x="140" y="380" width="320" height="16" rx="8" fill={color} stroke="#0a0a0a"/>
    </svg>
  }
}

function TabletSVG({color='#0a0a0a', variant=0}){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <rect x="128" y="58" width="344" height="484" rx="26" fill={color} stroke="#0a0a0a"/>
    <rect x="142" y="74" width="316" height="452" rx="16" fill="url(#tscr)"/>
    <circle cx="300" cy="542" r="10" fill="white" opacity="0.14" stroke="white" strokeOpacity="0.2"/>
    <defs><linearGradient id="tscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0b1220"/><stop offset="100%" stopColor="#233553"/></linearGradient></defs>
  </svg>
}

function HeadphoneSVG({color='#0a0a0a'}){
  const cup=color;
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <g>
      <path d="M 170 280 C 170 170 240 90 300 90 C 360 90 430 170 430 280" fill="none" stroke={cup} strokeWidth="28" strokeLinecap="round"/>
      <path d="M 170 280 C 170 170 240 90 300 90 C 360 90 430 170 430 280" fill="none" stroke="white" strokeOpacity="0.10" strokeWidth="28" strokeLinecap="round"/>
      <rect x="116" y="220" width="86" height="168" rx="32" fill={cup} stroke="#0a0a0a" strokeOpacity="0.6"/>
      <rect x="126" y="236" width="66" height="136" rx="24" fill="#0a0a0a"/>
      <rect x="140" y="254" width="38" height="100" rx="16" fill={cup} opacity="0.9"/>
      <rect x="398" y="220" width="86" height="168" rx="32" fill={cup} stroke="#0a0a0a" strokeOpacity="0.6"/>
      <rect x="408" y="236" width="66" height="136" rx="24" fill="#0a0a0a"/>
      <rect x="422" y="254" width="38" height="100" rx="16" fill={cup} opacity="0.9"/>
      <rect x="186" y="302" width="8" height="24" rx="4" fill="white" opacity="0.12"/>
    </g>
  </svg>
}

function EarbudsSVG(){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <rect x="142" y="170" width="176" height="320" rx="42" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
    <rect x="162" y="200" width="136" height="230" rx="28" fill="#f9fafb" stroke="#e5e7eb"/>
    <g>
      <ellipse cx="210" cy="296" rx="28" ry="36" fill="white" stroke="#111827" strokeOpacity="0.15"/>
      <ellipse cx="210" cy="300" rx="14" ry="18" fill="#111827"/>
      <rect x="202" y="328" width="16" height="64" rx="8" fill="white" stroke="#e5e7eb"/>
      <ellipse cx="250" cy="286" rx="28" ry="36" fill="white" stroke="#111827" strokeOpacity="0.15"/>
      <ellipse cx="250" cy="290" rx="14" ry="18" fill="#111827"/>
      <rect x="242" y="318" width="16" height="64" rx="8" fill="white" stroke="#e5e7eb"/>
    </g>
    <circle cx="230" cy="415" r="10" fill="#0ea5e9" opacity="0.2"/>
  </svg>
}

function WatchSVG({color='#0a0a0a'}){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <g>
      <rect x="210" y="72" width="180" height="88" rx="22" fill={color} stroke="#0a0a0a"/>
      <rect x="210" y="440" width="180" height="88" rx="22" fill={color} stroke="#0a0a0a"/>
      <rect x="168" y="152" width="264" height="296" rx="44" fill="#0a0a0a" stroke="#111827"/>
      <rect x="182" y="166" width="236" height="268" rx="34" fill="url(#wscr)"/>
      <circle cx="300" cy="300" r="70" fill="none" stroke="white" strokeOpacity="0.14"/>
      <rect x="296" y="230" width="8" height="70" rx="4" fill="white"/>
      <rect x="300" y="296" width="54" height="8" rx="4" fill="white" opacity="0.9"/>
      <circle cx="300" cy="300" r="8" fill="#0ea5e9"/>
      <g fill="white" opacity="0.9">
        <rect x="298" y="188" width="4" height="10" rx="2"/><rect x="298" y="402" width="4" height="10" rx="2"/>
        <rect x="190" y="298" width="10" height="4" rx="2"/><rect x="400" y="298" width="10" height="4" rx="2"/>
      </g>
    </g>
    <defs><radialGradient id="wscr" cx="50%" cy="45%"><stop offset="0%" stopColor="#0f1a2c"/><stop offset="100%" stopColor="#020617"/></radialGradient></defs>
  </svg>
}

function CameraSVG(){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <g>
      <rect x="118" y="168" width="364" height="248" rx="22" fill="#0a0a0a" stroke="#111827"/>
      <rect x="252" y="138" width="96" height="34" rx="6" fill="#0a0a0a"/>
      <rect x="272" y="148" width="56" height="14" rx="7" fill="#1f2937"/>
      <circle cx="300" cy="292" r="94" fill="#05070a" stroke="#1f2937" strokeWidth="4"/>
      <circle cx="300" cy="292" r="78" fill="#0a0a0a" stroke="white" strokeOpacity="0.08"/>
      <circle cx="300" cy="292" r="62" fill="none" stroke="white" strokeOpacity="0.12"/>
      <circle cx="300" cy="292" r="44" fill="url(#lens)"/>
      <circle cx="300" cy="292" r="18" fill="black" opacity="0.85"/>
      <circle cx="314" cy="278" r="6" fill="white" opacity="0.18"/>
      <rect x="448" y="198" width="18" height="54" rx="6" fill="#0a0a0a"/>
      <circle cx="158" cy="208" r="10" fill="#1f2937" stroke="white" strokeOpacity="0.1"/>
      <rect x="132" y="360" width="56" height="18" rx="4" fill="#111827"/>
    </g>
    <defs><radialGradient id="lens" cx="42%" cy="38%"><stop offset="0%" stopColor="#38bdf8"/><stop offset="38%" stopColor="#0ea5e9"/><stop offset="100%" stopColor="#020618"/></radialGradient></defs>
  </svg>
}

function ConsoleSVG({variant=0}){
  if(variant===0){
    // PS5 slim white
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <g>
        <rect x="188" y="98" width="224" height="384" rx="28" fill="white" stroke="#e5e7eb"/>
        <rect x="210" y="112" width="180" height="356" rx="18" fill="#0a0a0a"/>
        <rect x="298" y="112" width="4" height="356" fill="#0ea5e9" opacity="0.9"/>
        <circle cx="300" cy="442" r="8" fill="#0ea5e9"/>
      </g>
    </svg>
  } else {
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="148" y="228" width="304" height="164" rx="18" fill="#0a0a0a" stroke="#1f2937"/>
      <circle cx="198" cy="310" r="22" fill="#1f2937" stroke="white" strokeOpacity="0.12"/><circle cx="198" cy="310" r="8" fill="white" opacity="0.9"/>
      <rect x="258" y="278" width="56" height="56" rx="12" fill="#1f2937"/>
      <circle cx="400" cy="304" r="14" fill="#0ea5e9"/><circle cx="430" cy="304" r="14" fill="#22c55e"/><circle cx="415" cy="278" r="14" fill="#f59e0b"/><circle cx="415" cy="330" r="14" fill="#ef4444"/>
    </svg>
  }
}

function SwitchSVG(){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <g>
      <rect x="92" y="208" width="88" height="184" rx="18" fill="#0ea5e9" stroke="#0284c7"/>
      <rect x="420" y="208" width="88" height="184" rx="18" fill="#ef4444" stroke="#dc2626"/>
      <rect x="172" y="188" width="256" height="224" rx="18" fill="#0a0a0a" stroke="#111827"/>
      <rect x="184" y="200" width="232" height="200" rx="12" fill="url(#sscr)"/>
      <circle cx="128" cy="300" r="18" fill="#0a0a0a"/><circle cx="128" cy="300" r="8" fill="white" opacity="0.9"/>
      <circle cx="464" cy="300" r="18" fill="#0a0a0a"/>
    </g>
    <defs><linearGradient id="sscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0b1220"/><stop offset="100%" stopColor="#1e293b"/></linearGradient></defs>
  </svg>
}

function TVSVG(){
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <g>
      <rect x="64" y="98" width="472" height="286" rx="14" fill="#0a0a0a" stroke="#111827"/>
      <rect x="76" y="110" width="448" height="262" rx="8" fill="url(#tvscr)"/>
      <rect x="240" y="384" width="120" height="18" rx="3" fill="#1f2937"/>
      <rect x="180" y="402" width="240" height="10" rx="5" fill="#0a0a0a"/>
      <circle cx="300" cy="242" r="36" fill="white" opacity="0.06"/>
      <rect x="272" y="232" width="56" height="20" rx="10" fill="white" opacity="0.08"/>
    </g>
    <defs><linearGradient id="tvscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#020617"/><stop offset="100%" stopColor="#0f172a"/></linearGradient></defs>
  </svg>
}

function SpeakerSVG({variant=0}){
  if(variant===0){
    // cylindrical
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <g>
        <rect x="182" y="118" width="236" height="364" rx="42" fill="#0a0a0a" stroke="#111827"/>
        <rect x="182" y="148" width="236" height="300" rx="0" fill="#111113"/>
        {Array.from({length:14}).map((_,i)=> <rect key={i} x="202" y={168 + i*20} width="196" height="10" rx="5" fill="#1f1f23"/>)}
        <rect x="182" y="118" width="236" height="22" rx="11" fill="#1a1a1e"/>
        <rect x="248" y="124" width="104" height="10" rx="5" fill="white" opacity="0.10"/>
        <rect x="230" y="500" width="140" height="14" rx="7" fill="#0a0a0a"/>
      </g>
    </svg>
  } else {
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="128" y="198" width="344" height="204" rx="28" fill="#0a0a0a" stroke="#111827"/>
      <rect x="148" y="218" width="304" height="164" rx="20" fill="#0f0f10"/>
      {Array.from({length:6}).map((_,i)=> <rect key={i} x={168 + i*48} y="238" width="28" height="124" rx="14" fill="#1f1f23"/>)}
      <circle cx="292" cy="352" r="8" fill="#0ea5e9"/>
    </svg>
  }
}

function AccessorySVG({product}){
  const name=(product.name||'').toLowerCase();
  if(name.includes('power') || name.includes('powercore') || name.includes('power bank')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="168" y="168" width="264" height="264" rx="26" fill="#0a0a0a" stroke="#111827"/>
      <rect x="186" y="190" width="228" height="220" rx="16" fill="#111113"/>
      <rect x="200" y="210" width="48" height="8" rx="4" fill="white" opacity="0.14"/>
      <rect x="200" y="230" width="200" height="10" rx="5" fill="white" opacity="0.08"/>
      <rect x="200" y="250" width="180" height="10" rx="5" fill="white" opacity="0.06"/>
      <g>
        <rect x="200" y="286" width="40" height="40" rx="8" fill="#0ea5e9" opacity="0.22"/><rect x="212" y="298" width="16" height="16" rx="3" fill="#0ea5e9"/>
        <rect x="252" y="286" width="40" height="40" rx="8" fill="#22c55e" opacity="0.22"/><circle cx="272" cy="306" r="8" fill="#22c55e"/>
        <rect x="304" y="286" width="40" height="40" rx="8" fill="#a855f7" opacity="0.22"/><rect x="316" y="298" width="16" height="16" rx="8" fill="#a855f7"/>
      </g>
      <rect x="248" y="408" width="104" height="10" rx="5" fill="white" opacity="0.08"/>
    </svg>
  }
  if(name.includes('mouse')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <ellipse cx="300" cy="324" rx="118" ry="148" fill="#0a0a0a" stroke="#111827"/>
      <ellipse cx="300" cy="300" rx="118" ry="148" fill="#0f0f12" stroke="#0a0a0a"/>
      <path d="M 216 248 C 240 232 360 232 384 248 L 384 260 C 360 244 240 244 216 260 Z" fill="white" opacity="0.08"/>
      <ellipse cx="300" cy="282" rx="10" ry="16" fill="#1f2937"/>
      <rect x="296" y="306" width="8" height="42" rx="4" fill="#1f2937"/>
      <circle cx="242" cy="336" r="6" fill="white" opacity="0.12"/>
    </svg>
  }
  if(name.includes('keyboard')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="72" y="202" width="456" height="196" rx="16" fill="#0a0a0a" stroke="#111827"/>
      <rect x="82" y="212" width="436" height="176" rx="12" fill="#111113"/>
      {Array.from({length:5}).map((_,r)=> Array.from({length:14}).map((_,c)=> <rect key={`${r}-${c}`} x={90 + c*30} y={222 + r*32} width={c===13? 20: 24} height={22} rx={4} fill={r===0? "#1f2937":"#0a0a0a"} stroke="white" strokeOpacity="0.06"/>))}
      <rect x="210" y="354" width="180" height="16" rx="4" fill="#1f2937"/>
    </svg>
  }
  if(name.includes('ssd') || name.includes('shield') || name.includes('extreme') || name.includes('ssd')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="148" y="218" width="304" height="164" rx="18" fill="#0a0a0a" stroke="#111827"/>
      <rect x="148" y="218" width="84" height="164" rx="18" fill="#1a1a1e"/>
      <rect x="172" y="258" width="36" height="84" rx="6" fill="#0a0a0a" stroke="white" strokeOpacity="0.08"/>
      <text x="252" y="292" fontFamily="monospace" fontSize="22" fontWeight="800" fill="white" opacity="0.92">SSD</text>
      <text x="252" y="314" fontFamily="monospace" fontSize="11" fill="white" opacity="0.45">2TB • 1050 MB/s</text>
      <rect x="420" y="258" width="12" height="48" rx="4" fill="#0ea5e9"/>
    </svg>
  }
  if(name.includes('hub') || name.includes('737')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="108" y="248" width="384" height="104" rx="18" fill="#0a0a0a" stroke="#111827"/>
      <rect x="124" y="268" width="52" height="64" rx="8" fill="#1f2937"/><rect x="136" y="282" width="28" height="36" rx="4" fill="#0a0a0a"/>
      <rect x="192" y="268" width="52" height="64" rx="8" fill="#1f2937"/><circle cx="218" cy="300" r="12" fill="#0a0a0a" stroke="white" strokeOpacity="0.12"/>
      <rect x="260" y="268" width="52" height="64" rx="8" fill="#1f2937"/><rect x="272" y="284" width="28" height="32" rx="4" fill="#0ea5e9" opacity="0.9"/>
      <rect x="328" y="268" width="52" height="64" rx="8" fill="#1f2937"/><rect x="340" y="284" width="28" height="32" rx="4" fill="white" opacity="0.14"/>
      <rect x="396" y="268" width="52" height="64" rx="8" fill="#111113"/><rect x="408" y="288" width="28" height="24" rx="12" fill="#0ea5e9"/>
    </svg>
  }
  if(name.includes('charger') || name.includes('gan')){
    return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
      <rect x="200" y="168" width="200" height="264" rx="20" fill="white" stroke="#e5e7eb"/>
      <rect x="200" y="168" width="200" height="86" rx="20" fill="#0a0a0a"/>
      <rect x="244" y="144" width="24" height="28" rx="4" fill="#d1d5db"/><rect x="332" y="144" width="24" height="28" rx="4" fill="#d1d5db"/>
      <rect x="224" y="266" width="152" height="10" rx="5" fill="#e5e7eb"/><rect x="224" y="282" width="120" height="10" rx="5" fill="#f3f4f6"/>
      <rect x="224" y="310" width="56" height="56" rx="12" fill="#0a0a0a"/><circle cx="252" cy="338" r="14" fill="none" stroke="white" opacity="0.9" strokeWidth="2"/><path d="M252 330 L246 338 L252 338 L258 346" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  }
  // generic accessory
  return <svg viewBox="0 0 600 600" width="600" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="600" rx="28" fill="#f6f7f9"/>
    <rect x="168" y="188" width="264" height="224" rx="20" fill="#0a0a0a" stroke="#111827"/>
    <rect x="188" y="210" width="224" height="180" rx="12" fill="#111113"/>
    <circle cx="300" cy="300" r="44" fill="none" stroke="white" opacity="0.10"/><circle cx="300" cy="300" r="18" fill="white" opacity="0.08"/>
  </svg>
}

export function ProductVisual({product, variant=0, className='w-full h-full'}){
  const cat=product.category;
  const color=hexFor(product.colors?.[0]);
  const name=(product.name||'').toLowerCase();
  let node=null;
  if(cat==='smartphones') node=<SmartphoneSVG color={color} variant={variant}/>;
  else if(cat==='laptops') node=<LaptopSVG color={color} variant={variant}/>;
  else if(cat==='tablets') node=<TabletSVG color={color} variant={variant}/>;
  else if(cat==='audio'){
    if(name.includes('airpods') || name.includes('buds') || name.includes('earbuds') || name.includes('wf-')) node=<EarbudsSVG/>;
    else node=<HeadphoneSVG color={color}/>;
  }
  else if(cat==='wearables') node=<WatchSVG color={color}/>;
  else if(cat==='cameras') node=<CameraSVG/>;
  else if(cat==='gaming'){
    if(name.includes('switch')||name.includes('steam')||name.includes('ally')||name.includes('legion')) node=<SwitchSVG/>;
    else if(name.includes('controller')||name.includes('dualsense')) node=<ConsoleSVG variant={1}/>;
    else node=<ConsoleSVG variant={variant%2}/>;
  }
  else if(cat==='tvs') node=<TVSVG/>;
  else if(cat==='speakers') node=<SpeakerSVG variant={variant%2}/>;
  else if(cat==='accessories') node=<AccessorySVG product={product}/>;
  else node=<AccessorySVG product={product}/>;

  return <div className={`${className} overflow-hidden rounded-xl bg-[#f6f7f9] dark:bg-zinc-800 flex items-center justify-center`}>
    <div className="w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain">
      {node}
    </div>
  </div>;
}

// Category visual - gradient + icon-like
export function CategoryVisual({category, className='w-full h-full'}){
  const pal={
    smartphones:['#0ea5e9','#0284c7'],laptops:['#0a0a0a','#1f2937'],tablets:['#6366f1','#4338ca'],audio:['#a855f7','#7e22ce'],wearables:['#10b981','#047857'],cameras:['#f59e0b','#d97706'],gaming:['#ef4444','#b91c1c'],tvs:['#0ea5e9','#0f172a'],speakers:['#f97316','#c2410c'],accessories:['#64748b','#334155']
  };
  const c=pal[category.id]||['#0ea5e9','#0284c7'];
  return <div className={`${className} relative overflow-hidden rounded-xl`} style={{background:`linear-gradient(135deg, ${c[0]}, ${c[1]})`}}>
    <div className="absolute inset-0 opacity-[0.08]" style={{background:`radial-gradient(circle at 30% 20%, white 1px, transparent 1px)`, backgroundSize:'18px 18px'}}/>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-3">
      <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur border border-white/20 grid place-items-center text-lg font-black">{category.name[0]}</div>
      <p className="mt-2 text-[12px] font-bold tracking-widest text-white/90 text-center leading-tight">{category.name.toUpperCase()}</p>
    </div>
  </div>;
}

export function toDataUri(svgString){
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
}
