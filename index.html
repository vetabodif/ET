/* Psychrometrics and the effective-temperature model
   Effective Temperature Console — Bjerg et al. (2017) x Ross 308
*/

/* ===================== PHYSICS ===================== */
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const f1=n=>(Math.round(n*10)/10).toFixed(1);
const f2=n=>(Math.round(n*100)/100).toFixed(2);

// Stull (2011) wet-bulb from dry bulb + RH, arctan in radians
function twb(T,RH){
  RH=clamp(RH,1,100);
  return T*Math.atan(0.151977*Math.sqrt(RH+8.313659))
       + Math.atan(T+RH) - Math.atan(RH-1.676331)
       + 0.00391838*Math.pow(RH,1.5)*Math.atan(0.023101*RH) - 4.686035;
}
// Magnus dew point
function tdew(T,RH){
  RH=clamp(RH,1,100);
  const g=Math.log(RH/100)+17.625*T/(243.04+T);
  return 243.04*g/(17.625-g);
}
function rhFromDew(T,Td){
  return 100*Math.exp(17.625*Td/(243.04+Td))/Math.exp(17.625*T/(243.04+T));
}
// Ross reference dry bulb at RH 40%
function rossTdb(age,interp){
  const A=ROSS.age,V=ROSS.rh40;
  if(age<=A[0])return V[0];
  if(age>=A[A.length-1])return V[V.length-1];
  let i=0; while(i<A.length-1&&age>=A[i+1])i++;
  if(!interp)return V[i];
  const t=(age-A[i])/(A[i+1]-A[i]);
  return V[i]+t*(V[i+1]-V[i]);
}
// full ET from the Bjerg chain
function etOf(Tdb,RH,v,K){
  const Twb=twb(Tdb,RH);
  const THI=K.a*Tdb+(1-K.a)*Twb;
  const et02=THI+0.042*Tdb+0.70;
  const dv=K.c*(K.d-Tdb)*(Math.pow(v,K.e)-Math.pow(0.2,K.e));
  return {Twb,THI,et02,dv,et:et02-dv};
}
function targetET(age,K,interp){
  const Tr=rossTdb(age,interp);
  const Twr=twb(Tr,40);
  return {Tr,Twr,et:K.a*Tr+(1-K.a)*Twr+0.042*Tr+0.70};
}
function zoneOf(dev){ for(const z of ZONES) if(dev<z.max) return z; return ZONES[4]; }
