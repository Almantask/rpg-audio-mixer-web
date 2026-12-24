import { GLOW } from './sceneKit'
import { L, P } from './primitives'

/** The parts the seven original scenes were drawn with. */
export const glow=(x:number,y:number,rx:number,ry:number)=>`<ellipse class="lt" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${GLOW}"/>`;
export function trunk(x:number,w:number,c:string,lean=0,rim=0){
  const l=lean,d=`M${x-w*1.2} 226 C${x-w*.6} 212 ${x-w*.5} 186 ${x-w*.42+l*.3} 120 C${x-w*.4+l*.7} 70 ${x-w*.38+l} 30 ${x-w*.5+l} -10 H${x+w*.5+l} C${x+w*.36+l} 30 ${x+w*.4+l*.7} 70 ${x+w*.42+l*.3} 120 C${x+w*.5} 186 ${x+w*.7} 212 ${x+w*1.4} 226Z`;
  let s=P(c,d);
  if(rim)s+=L('r',Math.max(1.4,w*.09),rim>0?`M${x+w*.36+l} 0 C${x+w*.34+l} 36 ${x+w*.38+l*.7} 74 ${x+w*.4+l*.3} 120 C${x+w*.47} 180 ${x+w*.62} 206 ${x+w*1.1} 221`:`M${x-w*.36+l} 0 C${x-w*.34+l} 36 ${x-w*.38+l*.7} 74 ${x-w*.4+l*.3} 120 C${x-w*.47} 180 ${x-w*.56} 206 ${x-w} 221`);
  return s;
}
export function canopy(c:string,base:number,seed:number,sc=1){
  let d=`M-20 -20 H620 V${base}`,x=620,i=0;
  while(x>-20){const w=(26+((seed*(i+3)*37)%30))*sc,h=8+((seed*(i+7)*23)%22);const nx=x-w,ny=base-6+((seed*(i+5)*41)%26)-13;d+=` C${x} ${base+h+12} ${nx} ${ny+h+14} ${nx} ${ny}`;x=nx;i++}
  return P(c,d+'Z');
}
export const fly=(pts:number[][],cls='vh2')=>pts.map(([x,y,r],i)=>`<circle class="${cls} fly" style="--d:${-i*.7}s" cx="${x}" cy="${y}" r="${r}"/>`).join('');
