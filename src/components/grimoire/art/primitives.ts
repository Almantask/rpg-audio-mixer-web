/** Small string builders for the hand-drawn SVG art. Everything here is static, trusted markup. */
export const P=(c:string,d:string,x='')=>`<path class="${c}" d="${d}" ${x}/>`;
export const C=(c:string,x:number,y:number,r:number,e='')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}" ${e}/>`;
export const G=(t:string,s:string,e='')=>`<g transform="${t}" ${e}>${s}</g>`;
export const L=(c:string,w:number,d:string,x='')=>`<path class="${c}" stroke-width="${w}" d="${d}" ${x}/>`;
export const star=(x:number,y:number,R:number,r:number,n:number,c:string)=>{let d='';for(let i=0;i<n*2;i++){const q=i%2?r:(i%4===0?R:R*.62),a=Math.PI*i/n-Math.PI/2;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return P(c,d+'Z')};
