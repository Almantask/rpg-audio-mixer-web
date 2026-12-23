/** The party at the gate, 1280 x 860, for the title spread. */
export function drawFrontispiece(): string {
  const pine=(x:number,y:number,h:number,c:string)=>{const w=h*.3;return `<path fill="${c}" d="M${x} ${y-h} C${x+w*.12} ${y-h*.8} ${x+w*.3} ${y-h*.7} ${x+w*.42} ${y-h*.66} L${x+w*.2} ${y-h*.66} C${x+w*.4} ${y-h*.46} ${x+w*.6} ${y-h*.38} ${x+w*.74} ${y-h*.35} L${x+w*.36} ${y-h*.35} C${x+w*.6} ${y-h*.14} ${x+w*.8} ${y-h*.06} ${x+w} ${y} H${x-w} C${x-w*.8} ${y-h*.06} ${x-w*.6} ${y-h*.14} ${x-w*.36} ${y-h*.35} L${x-w*.74} ${y-h*.35} C${x-w*.6} ${y-h*.38} ${x-w*.4} ${y-h*.46} ${x-w*.2} ${y-h*.66} L${x-w*.42} ${y-h*.66} C${x-w*.3} ${y-h*.7} ${x-w*.12} ${y-h*.8} ${x} ${y-h}Z"/>`};
  const stave=[-2,-1,0,1,2].map(k=>`<path d="M340 ${430+k*3} C420 ${330+k*7} 540 ${330+k*11} 660 ${246+k*14} S 900 ${70+k*17} 1290 ${150+k*20}" stroke-width="2.6"/>`).join('');
  const note=(x:number,y:number,k:number,id:string,d:number)=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="float" style="--d:${d}s"><use href="#gm-${id}" x="-12" y="-12" width="24" height="24" fill="#e6fff9"/></g></g>`;
  const rim='stroke="#c9fff4" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const who=(x:number,y:number,k:number,b:string,r:string)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="${b}" fill="#02110f"/>${r}</g>`;
  const rune='M0 -9 V9 M0 -9 L7 -3 L0 2|M-5 -9 V9 M5 -9 V9 M-5 -2 L5 4|M0 -9 V9 M-6 -4 L0 -9 L6 -4|M-5 -9 L5 0 L-5 9|M-4 -9 V9 M-4 -9 L5 -4 L-4 1 L5 9|M0 -9 V9 M-6 -5 L6 5|M-5 -8 L5 8 M5 -8 L-5 8'.split('|');
  return `<svg viewBox="0 0 1280 860" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
  <rect width="1280" height="860" fill="#0b2f36"/><rect width="1280" height="860" fill="url(#gm-hSky)"/>
  <g fill="#dffff8">${[[60,60],[130,130],[210,50],[480,70],[560,140],[610,40],[720,80],[84,220],[600,230],[400,40],[790,210],[930,60],[1080,50],[1190,110]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${1.4+i%3*.6}" opacity="${.5+i%3*.2}"/>`).join('')}</g>
  <path fill="#1c6a6d" d="M0 470 L70 380 L118 420 L196 300 L250 370 L340 260 L430 380 L500 310 L566 400 L640 350 L720 430 L820 330 L900 420 L1010 320 L1100 430 L1200 360 L1280 420 V860 H0Z"/>
  <path fill="#2b8b88" opacity=".55" d="M196 300 L176 372 L204 356 L190 420 L250 370Z M340 260 L320 330 L352 320 L330 400 L430 380Z M500 310 L486 370 L512 356 L500 420 L566 400Z M820 330 L806 390 L836 372 L828 430 L900 420Z M1010 320 L990 392 L1024 370 L1012 440 L1100 430Z"/>
  <g class="drift"><path fill="#3fb3a6" opacity=".35" d="M-80 500 C100 450 220 520 380 480 C560 440 700 520 860 480 C1040 440 1160 500 1360 470 V600 H-80Z"/></g>
  <path fill="#0f474b" d="M0 560 C120 520 240 560 340 560 C520 560 640 520 800 550 C980 580 1140 530 1280 560 V860 H0Z"/>
  ${[[24,600,190],[70,590,150],[112,600,210],[574,600,200],[624,592,160],[672,606,230],[730,600,170],[790,612,210],[850,604,160],[910,616,200],[980,610,150],[1050,620,190],[1130,612,150],[1210,622,190]].map(([x,y,h],i)=>pine(x,y+10,h,i%2?'#0c3a3f':'#0a3036')).join('')}
  <path d="M248 660 V262 A92 92 0 0 1 432 262 V660Z" fill="url(#gm-hGate)"/>
  <ellipse cx="340" cy="430" rx="330" ry="360" fill="url(#gm-gHome)"/>
  <path d="M248 660 H432 L640 870 H40Z" fill="url(#gm-hRay)"/>
  <path fill="#052024" d="M156 672 V262 A184 184 0 0 1 340 78 L346 170 A92 92 0 0 0 248 262 V672Z"/>
  <path fill="#052024" d="M524 672 V262 A184 184 0 0 0 470 132 L408 200 A92 92 0 0 1 432 262 V672Z"/>
  <path fill="#0b3a3f" d="M156 672 V262 A184 184 0 0 1 340 78 L341 92 A170 170 0 0 0 176 262 V672Z M524 672 V262 A184 184 0 0 0 470 132 L462 142 A170 170 0 0 1 506 262 V672Z"/>
  <path fill="#052024" d="M138 672 V624 H262 V672Z M418 672 V624 H542 V672Z M140 276 V250 H258 V276Z M422 276 V250 H540 V276Z"/>
  <g stroke="#11565a" stroke-width="3" fill="none"><path d="M158 330 H248 M158 400 H248 M158 470 H248 M158 540 H248 M200 276 V330 M212 330 V400 M194 400 V470 M214 470 V540 M198 540 V624 M432 330 H522 M432 400 H522 M432 470 H522 M432 540 H522 M476 276 V330 M466 330 V400 M486 400 V470 M468 470 V540 M482 540 V624 M168 196 L256 224 M204 138 L278 194 M260 96 L306 174 M506 196 L424 226"/></g>
  <path ${rim} d="M249 624 V276 M258 250 V262 A92 92 0 0 1 346 171 M262 624 H249 M431 624 V276 M422 250 V262 A92 92 0 0 0 408 201 M418 624 H431 M262 625 V670 M418 625 V670" stroke-width="3.4"/>
  <g ${rim} stroke-width="4.2">${rune.map((d,i)=>{const a=Math.PI*(1.04+i*.077);return `<path transform="translate(${(340+138*Math.cos(a)).toFixed(1)} ${(262+138*Math.sin(a)).toFixed(1)}) rotate(${(a*180/Math.PI+90).toFixed(0)}) scale(1.15)" d="${d}"/>`}).join('')}<path transform="translate(476 218) rotate(68) scale(1.15)" d="${rune[1]}"/></g>
  ${[[372,96,48,34,12,0],[424,62,30,24,-24,-1.7],[452,112,22,18,30,-3],[520,86,20,16,-10,-2.2],[560,150,14,12,20,-4]].map(([x,y,w,h,r,d])=>`<g transform="translate(${x} ${y}) rotate(${r})"><g class="float" style="--d:${d}s"><path fill="#06262a" d="M0 0 L${w} -6 L${w+4} ${h} L-4 ${h-4}Z"/><path ${rim} stroke-width="2.6" d="M-4 ${h-4} L${w+4} ${h}"/></g></g>`).join('')}
  <path fill="#0a3337" d="M118 700 V672 H562 V700Z M84 734 V700 H596 V734Z M44 776 V734 H636 V776Z"/><path fill="#052024" d="M118 700 V682 H562 V700Z M84 734 V712 H596 V734Z M44 776 V748 H636 V776Z"/>
  <path d="M236 672 H444 L470 700 H210Z M206 700 H474 L506 734 H174Z M168 734 H512 L552 776 H128Z" fill="#7ff6e3" opacity=".5"/>
  <g ${rim}><path d="M210 672 H470 M176 700 H504 M130 734 H550" stroke-width="3"/></g>
  <path fill="#041a1d" d="M0 790 C60 770 130 780 200 778 C330 772 470 776 560 780 C700 786 900 760 1280 800 V860 H0Z"/>
  <path fill="url(#gm-hRay2)" d="M150 778 H530 L620 860 H70Z"/>
  ${who(252,790,1.34,'M-20 0 C-18 -26 -16 -46 -10 -58 C-5 -64 5 -64 10 -58 C16 -46 18 -26 20 0 C8 4 -8 4 -20 0Z M-7 -60 V-74 H7 V-60Z M-21 -70 C-8 -79 8 -79 21 -70 C13 -76 9 -81 8 -87 C9 -97 4 -105 -7 -109 C-4 -99 -7 -89 -9 -82 C-11 -77 -15 -73 -21 -70Z',`<path d="M27 2 L29 -98" stroke="#02110f" stroke-width="3.6"/><circle cx="29" cy="-102" r="19" fill="#62f3dd" opacity=".38"/><circle cx="29" cy="-102" r="7" fill="#f2fffb"/><path ${rim} stroke-width="1.5" d="M10 -58 C16 -46 18 -26 20 -2 M8 -87 C9 -97 4 -105 -7 -109 M8 -76 C13 -75 17 -73 21 -70"/>`)}
  ${who(326,798,1.38,'M-16 0 C-18 -22 -20 -42 -15 -56 C-9 -63 9 -63 15 -56 C20 -42 18 -22 16 0 L7 -3 L0 1 L-7 -3Z M-8 -60 V-74 C-8 -85 8 -85 8 -74 V-60Z M2 -82 C-2 -95 -15 -98 -23 -88 C-13 -90 -8 -84 -4 -78Z M-38 -54 H-14 V-34 C-14 -22 -22 -14 -26 -11 C-31 -15 -38 -24 -38 -34Z',`<path d="M19 -36 L32 0" stroke="#02110f" stroke-width="5" stroke-linecap="round"/><path ${rim} stroke-width="1.5" d="M-38 -34 V-54 H-16 M15 -56 C19 -46 19 -30 17 -6 M4 -83 C8 -81 8 -78 8 -64 M2 -82 C-2 -95 -15 -98 -23 -88 M22 -36 L34 -3"/>`)}
  ${who(396,794,1.36,'M-14 0 C-13 -28 -15 -48 -10 -58 C-13 -74 -5 -83 1 -87 C9 -82 13 -72 10 -58 C15 -46 14 -24 14 0 C6 3 -6 3 -14 0Z',`<path d="M-14 -84 C10 -66 24 -40 24 -12" stroke="#02110f" stroke-width="3.6" fill="none" stroke-linecap="round"/><path ${rim} stroke-width="1" d="M-14 -84 L24 -12"/><path ${rim} stroke-width="1.5" d="M1 -87 C9 -82 13 -72 10 -58 C15 -46 14 -24 14 -3"/>`)}
  ${who(462,800,1.36,'M-18 0 L-21 -32 C-17 -46 17 -46 21 -32 L18 0 H6 L0 -9 L-6 0Z M-11 -40 C-12 -62 12 -62 11 -40Z M-10 -52 C-19 -54 -23 -62 -21 -70 C-17 -62 -12 -60 -6 -59Z M10 -52 C19 -54 23 -62 21 -70 C17 -62 12 -60 6 -59Z',`<path d="M16 -8 L38 -66" stroke="#02110f" stroke-width="4"/><path fill="#02110f" d="M28 -64 C38 -78 54 -70 52 -52 L38 -53Z"/><path ${rim} stroke-width="1.5" d="M30 -67 C40 -77 53 -69 52 -53 M13 -43 C17 -41 20 -37 21 -32 L18 -4 M10 -54 C18 -55 23 -62 21 -70"/>`)}
  <path fill="#020f12" d="M-10 870 V726 C20 706 58 716 76 744 C108 740 136 768 146 800 C172 812 190 836 200 870Z M500 870 C530 826 580 806 620 822 C650 790 720 796 760 830 C800 836 860 850 900 870Z"/><path d="M-10 727 C20 706 58 716 76 744 C108 740 136 768 146 800" ${rim} stroke-width="2" opacity=".45"/>
  <g fill="none" stroke="#6ff5e0" stroke-opacity=".3">${stave}</g>
  <g fill="none" stroke="#c9fff4" stroke-opacity=".5"><path d="M340 430 C420 330 540 330 660 246 S 900 70 1290 150" stroke-width="2"/></g>
  ${note(500,322,1.7,'n1',0)}${note(592,262,2.1,'n2',-1)}${note(806,150,2.7,'n2',-3)}${note(920,112,2.2,'n1',-1.5)}${note(1050,122,2.6,'n1',-2.6)}${note(1176,112,2.2,'n2',-.6)}
  </svg>`;
}
