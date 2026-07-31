/* Reference data: Ross target table and heat-stress zones
   Effective Temperature Console — Bjerg et al. (2017) x Ross 308
*/

/* ===================== DATA ===================== */
const ROSS = {
  age:[0,3,6,9,12,15,18,21,24,27],
  rh40:[36,33.7,32.5,31.3,30.2,29,27.7,26.9,25.7,24.8],
  rh50:[33.2,31.2,29.9,28.6,27.8,26.8,25.5,24.7,23.5,22.7],
  rh60:[30.8,28.9,27.7,26.7,25.7,24.8,23.6,22.7,21.7,20.7],
  rh70:[29.2,27.3,26,25,24,23,21.9,21.3,20.2,19.3],
  rh80:[27,26,24,23,23,22,21,20,19,18]
};
const ZONES=[
  {max:-3,cls:'cold',key:'zn0'},
  {max:0, cls:'ok',  key:'zn1'},
  {max:2, cls:'watch',key:'zn2'},
  {max:4, cls:'stress',key:'zn3'},
  {max:Infinity,cls:'danger',key:'zn4'}
];
const ZC={cold:'#3E8FA8',ok:'#2E8B62',watch:'#C9A227',stress:'#D9752B',danger:'#B7332B'};
