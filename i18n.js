/* English / Arabic strings
   Effective Temperature Console — Bjerg et al. (2017) x Ross 308
*/

/* ===================== i18n ===================== */
const AR={
 eyebrow:'Bjerg 2017 × أهداف Ross 308 × Stull 2011',
 title:'درجة الحرارة الفعّالة',
 sub:'ما يشعر به الطائر فعلياً — الحرارة الجافة والرطوبة وسرعة الهواء في رقم واحد، مقارَناً بهدف Ross لعمره.',
 print:'طباعة التقرير',
 h_live:'القراءة الحالية', t_live:'القسم أ — عنبر واحد',
 g_measured:'المقاس داخل العنبر',
 l_age:'عمر الطائر', u_day:'يوم',
 l_tdb:'الحرارة الجافة', h_tdb:'من الكنترول أو الحساس عند مستوى الطائر',
 l_rh:'الرطوبة النسبية', h_rh:'نفس الحساس ونفس اللحظة',
 l_v:'سرعة الهواء على الطائر', h_v:'أنيمومتر على ارتفاع 15–20 سم من الفرشة',
 g_cool:'الخلايا التبخيرية — تشغيل متقطع',
 l_coolon:'التبريد يعمل',
 l_ontime:'زمن التشغيل (ث)', l_offtime:'زمن الإيقاف (ث)', l_eff:'كفاءة الخلايا',
 g_coef:'معاملات النموذج — Bjerg 2017',
 l_a:'وزن الحرارة الجافة في THI', l_c:'معامل تأثير الهواء',
 l_d:'حد تأثير الهواء (°م)', l_e:'أس سرعة الهواء',
 h_coef:'قيم القطيع: c = 0.15 و e = 1. الطائر المنفرد: c = 0.31 و e = 0.5.',
 l_interp:'استيفاء هدف Ross بين أعمار الجدول',
 h_interp:'إيقاف = بحث تدريجي مطابق للملف. تشغيل = خط مستقيم بين صفوف الثلاثة أيام.',
 reset:'إعادة القيم الافتراضية',
 k_et:'الحرارة الفعّالة', k_target:'هدف Ross لهذا العمر', k_dev:'الانحراف',
 z0:'أقل من −3 · بارد', z1:'−3 إلى 0 · مثالي', z2:'0 إلى +2 · مراقبة',
 z3:'+2 إلى +4 · إجهاد', z4:'أعلى من +4 · خطر',
 h_wf:'كيف يُبنى الرقم',
 th_step:'القيمة الوسيطة', th_res:'الناتج', th_eq:'المعادلة',
 h_act:'ما الذي يجب تغييره', t_act:'القسم ب — محلول من نفس النموذج',
 h_cool:'التبريد التبخيري — قبل وبعد', t_cool:'القسم ج — نفس الرطوبة المطلقة وحرارة جافة أقل',
 h_curve:'منحنيات الاستجابة', t_curve:'القسم د — متغير واحد في كل مرة',
 c1:'سرعة الهواء', c1c:'بقية القيم ثابتة عند القراءة الحالية.',
 c2:'الرطوبة', c2c:'الحرارة الجافة وسرعة الهواء ثابتتان.',
 c3:'العمر', c3c:'الهدف ينخفض مع العمر بينما ظروف العنبر لا تتغير.',
 h_scan:'مسح العنابر', t_scan:'القسم هـ — امشِ في المزرعة واملأ الصفوف',
 th_house:'العنبر', th_age:'العمر', th_et:'الفعّالة', th_tgt:'الهدف', th_stat:'الحالة',
 b_add:'إضافة عنبر', b_use:'إضافة القراءة الحالية', b_sort:'ترتيب حسب الانحراف', b_csv:'تصدير CSV',
 h_ref:'جدول أهداف Ross', t_ref:'القسم و — الحرارة الجافة المستهدفة حسب العمر والرطوبة',
 th_ageD:'العمر (يوم)', th_optet:'الحرارة الفعّالة المستهدفة', th_span:'الفارق 40→80%',
 refnote:'لون الخلية يمثل قيمة الحرارة الجافة نفسها على نفس التدرج الحراري المستخدم في شريط المناطق. عمود الهدف محسوب عند رطوبة 40% وسرعة هواء 0.2 م/ث — وهو المرجع الثابت الذي يُقاس عليه الانحراف، فلا يتحرك بتغير رطوبة العنبر أو المراوح.'
};
const EN={};
document.querySelectorAll('[data-i18n]').forEach(el=>EN[el.dataset.i18n]=el.innerHTML);
let LANG='en';

const T={
 en:{
  zn0:'Cooler than target',zn1:'Optimal',zn2:'Slightly warm',zn3:'Heat stress',zn4:'Danger',
  msg0:'Below the Ross target for this age. Check bird distribution and activity before adding heat — huddling is the confirmation, not the thermometer.',
  msg1:'Inside the comfort window. Hold the current settings and keep sampling at bird level, not at the controller.',
  msg2:'Above target but still workable. Raise air speed before touching the setpoint, and watch water intake through the afternoon.',
  msg3:'Real heat stress. Panting and wing-lifting will show within the hour. Increase air velocity now; feed withdrawal over the hottest window if it holds.',
  msg4:'Danger. Mortality risk in this house. Maximum tunnel velocity, cooling on, and physically check the flock before anything else.',
  st_twb:'Wet-bulb temperature',st_thi:'Temperature–humidity index',st_et02:'ET at reference air speed',
  st_dv:'Air-speed correction',st_tr:'Ross dry bulb at RH 40%',st_tgt:'Target effective temperature',
  wf_db:'Dry-bulb share',wf_wb:'Wet-bulb share',wf_off:'Model offset',wf_air:'Air-speed relief',wf_tot:'Effective temperature',
  cool_before:'ET without cooling',cool_after:'ET with cooling',cool_gain:'Gain from cooling',
  cool_dt:'Dry-bulb drop',cool_rh:'RH after pad',cool_duty:'Duty cycle',
  a_hold:'Hold current settings',a_air:'Raise air speed',a_airmax:'Air speed is not enough on its own',
  a_temp:'Lower dry bulb',a_duty:'Change the pad cycle',a_warm:'House is running cool',
  a_nofix:'Air movement cannot help at this dry bulb',
  csvname:'house-scan',
  worst:'Worst house',ok_n:'houses in range',warn_n:'need attention'
 },
 ar:{
  zn0:'أبرد من الهدف',zn1:'مثالي',zn2:'أدفأ قليلاً',zn3:'إجهاد حراري',zn4:'خطر',
  msg0:'أقل من هدف Ross لهذا العمر. راجع توزيع الطيور ونشاطها قبل رفع الحرارة — التكتل هو الدليل وليس الترمومتر.',
  msg1:'داخل نطاق الراحة. حافظ على الإعدادات الحالية وواصل القياس عند مستوى الطائر لا عند الكنترول.',
  msg2:'أعلى من الهدف لكنه ما زال قابلاً للإدارة. ارفع سرعة الهواء قبل تغيير نقطة الضبط، وراقب استهلاك الماء بعد الظهر.',
  msg3:'إجهاد حراري حقيقي. سيظهر اللهاث ورفع الأجنحة خلال ساعة. ارفع سرعة الهواء الآن، وامنع العلف خلال أشد ساعات اليوم إن استمر.',
  msg4:'خطر. احتمال نفوق في هذا العنبر. أقصى سرعة نفقية مع تشغيل التبريد، وافحص القطيع ميدانياً قبل أي إجراء آخر.',
  st_twb:'حرارة البصيلة الرطبة',st_thi:'دليل الحرارة والرطوبة',st_et02:'الحرارة الفعّالة عند السرعة المرجعية',
  st_dv:'تصحيح سرعة الهواء',st_tr:'حرارة Ross الجافة عند رطوبة 40%',st_tgt:'الحرارة الفعّالة المستهدفة',
  wf_db:'نصيب الحرارة الجافة',wf_wb:'نصيب البصيلة الرطبة',wf_off:'إزاحة النموذج',wf_air:'تخفيف سرعة الهواء',wf_tot:'الحرارة الفعّالة',
  cool_before:'الفعّالة بدون تبريد',cool_after:'الفعّالة مع التبريد',cool_gain:'المكتسب من التبريد',
  cool_dt:'انخفاض الحرارة الجافة',cool_rh:'الرطوبة بعد الخلايا',cool_duty:'نسبة التشغيل',
  a_hold:'حافظ على الإعدادات الحالية',a_air:'ارفع سرعة الهواء',a_airmax:'سرعة الهواء وحدها لا تكفي',
  a_temp:'اخفض الحرارة الجافة',a_duty:'عدّل دورة الخلايا',a_warm:'العنبر أبرد من اللازم',
  a_nofix:'حركة الهواء لا تفيد عند هذه الحرارة الجافة',
  csvname:'مسح-العنابر',
  worst:'أسوأ عنبر',ok_n:'عنبر داخل النطاق',warn_n:'يحتاج تدخلاً'
 }
};
const t=k=>T[LANG][k]||k;
