// 1.5.3 Bioprocesses + 1.6 Psychrometric chart (the "theory" sections that show up as blanks/MCQ in every final)
(function () {
  const R = String.raw, E = window.EB;

  E.page({
    id: 's16', group: 'ARC III', title: '1.5.3 – 1.6 العمليات الحيوية والرطوبة', scope: 'mid', prio: 'hot',
    render: () => R`
<h1>1.5.3 العمليات الحيوية + 1.6 مخطط الرطوبة (Psychrometric chart)</h1>
<p>هذا القسم <b>مسائله قليلة</b>، بس <b>جمله تجي فراغات و MCQ بكل فاينل</b> (2023 و 2024 و 2025). فاحفظ الكلمات المفتاحية بالإنكليزي مثل ما هي.</p>

<h2>1.5.3 Energy Balance for Bioprocesses</h2>
<div class="cards">
${[
  ['ليش مو كثيفة الطاقة؟', 'Bioprocesses are <b>not particularly energy intensive</b>: fermentation و enzyme reactors تشتغل قريب من <b>ambient</b> temperature و pressure.'],
  ['ليش نقلل الطاقة بالـ downstream؟', 'Energy input for downstream processing is minimized <b>to avoid damaging heat-labile products</b> (منتجات تتلف بالحرارة).'],
  ['ليش الحرارة مهمة رغم هذا؟', 'Biological catalysts are <b>very sensitive to heat and changes in temperature</b>.'],
  ['شنو يصير إذا ما شلنا الحرارة؟', 'In large-scale processes, heat released during biochemical reactions can cause <b>cell death of enzymes</b>.'],
  ['شنو فايدة energy accounting؟', 'The <b>law of conservation of energy</b> → energy accounting system to determine the <b>amount of steam or cooling water</b> required to maintain <b>optimum process temperature</b>.']
].map(c => `<div class="card"><b>${c[0]}</b><p class="en" dir="ltr" style="margin:4px 0 0">${c[1]}</p></div>`).join('')}
</div>
<p>والمسألة الوحيدة بهالقسم هي <a href="#/s15">مثال 1.21 (تبريد الدهن)</a> = Final 2024 Q2.</p>

<h2>1.6 Psychrometric Chart — التعاريف (هذني يجن فراغات)</h2>
<p>المخطط يربط بين خواص الهوا الرطب. <b>إذا تعرف أي خاصيتين، تطلع الباقي</b>: تلگى نقطة التقاطع، وتمشي على الخطوط للخواص الثانية.</p>
${E.table(['الخاصية', 'التعريف (بالإنكليزي مثل الكتاب)', 'بالعربي'], [
  ['<b>Dry-bulb temperature</b>', 'Temperature of an air sample as determined by an <b>ordinary thermometer</b>, the bulb being dry. The <b>horizontal axis</b> of the chart. SI: °C, other unit °F.', 'حرارة الهوا بالمحرار العادي'],
  ['<b>Wet-bulb temperature</b>', 'Temperature after the air passes through a <b>constant-pressure, ideal, adiabatic saturation</b> process. In practice: a thermometer whose bulb is covered with a <b>wet sock evaporating into a rapid stream</b> of the air. Equals dry-bulb when the air is <b>saturated with water</b>.', 'محرار بقماشة مبللة'],
  ['<b>Dew point</b>', 'Temperature at which moist air at the same pressure would reach <b>water vapor saturation</b>; vapor begins to <b>condense into liquid water (fog)</b>.', 'حرارة الندى (يبدي التكثف)'],
  ['<b>Relative humidity</b>', 'Ratio of the <b>mole fraction of water vapor</b> to the mole fraction of saturated moist air at the <b>same temperature and pressure</b>. Dimensionless, usually %.', 'الرطوبة النسبية'],
  ['<b>Humidity ratio</b>', 'Also called <b>moisture content, mixing ratio, or specific humidity</b>: mass of water vapor per unit mass of <b>dry air</b>.', 'kg ماي / kg هوا جاف'],
  ['<b>Specific enthalpy</b>', 'Also called <b>heat content per unit mass</b>. Lines of constant enthalpy are <b>parallel to lines of constant wet-bulb</b> temperature.', 'kJ/kg هوا جاف'],
  ['<b>Specific volume</b>', 'Also called <b>inverse density</b>: volume per unit <b>mass</b> of the air sample. SI: <b>m³ per kg</b> of air; other unit: <b>ft³ per pound</b> of dry air.', 'm³/kg هوا جاف']
])}
<div class="box tip"><strong>🧠 حيلة الحفظ</strong> <b>Wet = Dry</b> فقط إذا الهوا <b>saturated (100% RH)</b>. و <b>humidity ratio</b> إله 3 أسماء ثانية: <b>moisture content، mixing ratio، specific humidity</b>.</div>

<h2>أمثلة الكتاب</h2>
${E.ex({
  id: 'e1-22', scope: 'mid', title: 'Example 1.22 Psychrometric Chart', src: 'الكتاب ص 52',
  statement: 'Humid air at 28°C has a dew point of 8°C. Using the psychrometric chart provided, determine the following: relative humidity, absolute humidity, wet-bulb temperature, dry-bulb temperature, humid volume, specific enthalpy, mass of air that contains 2 kg of water, and volume occupied by air that contains 2 kg of water.',
  given: [['T (dry-bulb)', '28°C', ''], ['Dew point', '8°C', '']],
  find: 'RH, humidity, T_wb, humid volume, h, mass and volume of air holding 2 kg water',
  steps: [
    [R`\text{Point: dry-bulb } 28^\circ\text{C} \cap \text{dew point } 8^\circ\text{C} \Rightarrow RH = 30\%,\ \ H = 0.007\ \tfrac{\text{kg water}}{\text{kg dry air}}`, 'نقطة التقاطع على المخطط، ومنها نمشي يمين للرطوبة.'],
    [R`T_{wb} = 16.5^\circ\text{C},\quad \hat V = 0.86\ \tfrac{\text{m}^3}{\text{kg dry air}},\quad \hat h = 46 - 0.3 = 45.7\ \tfrac{\text{kJ}}{\text{kg}}`, 'نتبع خط الإنثالبي الثابت للـ wet-bulb.'],
    [R`m_{air} = \frac{2\ \text{kg water}}{0.007} = 285.7\ \text{kg dry air}`, ''],
    [R`V = 0.86 \times 285.7 = 245.7\ \text{m}^3`, '']
  ],
  answer: R`\[RH = 30\%,\ H = 0.007,\ T_{wb} = 16.5^\circ\text{C},\ \hat V = 0.86,\ \hat h = 45.7,\ 285.7\ \text{kg},\ 245.7\ \text{m}^3\]`,
  trap: 'humidity ratio بالـ kg ماي لكل kg <b>هوا جاف</b>: فالكتلة الهوا = كتلة الماي ÷ H.'
})}

${E.ex({
  id: 'e1-24', scope: 'mid', title: 'Example 1.24 Molar flow of humid air (ideal gas + RH)', src: 'الكتاب ص 56–57 (نص السؤال ناقص بالملزمة، مكتوب من الحل)',
  statement: 'Humid air at 25°C and 3 bar with a relative humidity of 80% enters a process at 0.8 m³/h. Calculate the molar flow rates of water, dry air, and oxygen entering the process. (Vapor pressure of water at 25°C = 0.03 bar.)',
  given: [['T', '25°C', '298 K'], ['P', '3 bar', ''], ['RH', '80%', '0.8'], ['V̇', '0.8 m³/h', ''], ['p*', '0.03 bar', '']],
  find: 'ṅ water, ṅ dry air, ṅ O₂',
  steps: [
    [R`RH = \frac{p_{H_2O}}{p^*_{H_2O}} \Rightarrow p_{H_2O} = 0.8 \times 0.03 = 0.024\ \text{bar}`, 'تعريف الرطوبة النسبية.'],
    [R`y_{H_2O} = \frac{p_{H_2O}}{P} = \frac{0.024}{3} = 0.008,\quad y_{air} = 0.992`, 'الضغط الجزئي = الكسر المولي × الضغط الكلي.'],
    [R`\dot n = \frac{P\dot V}{RT} = \frac{3 \times 0.8}{8.314\times10^{-5} \times 298} = 96.87\ \text{mol/h}`, 'قانون الغاز المثالي.'],
    [R`\dot n_{water} = 0.008 \times 96.87 = 0.78,\quad \dot n_{dry\,air} = 96.1,\quad \dot n_{O_2} = 0.21 \times 96.1 = 20.2\ \text{mol/h}`, 'الأوكسجين 21% من الهوا الجاف.']
  ],
  answer: R`\[\dot n_{H_2O} \approx 0.78,\quad \dot n_{dry\ air} \approx 96.1,\quad \dot n_{O_2} \approx 20.2\ \text{mol/h}\]`,
  trap: 'R بوحدة m³·bar/(mol·K) = 8.314×10⁻⁵ حتى تمشي ويا bar و m³.'
})}

${E.ex({
  id: 'e1-25', scope: 'mid', title: 'Example 1.25 Relative and Absolute Humidity', src: 'الكتاب ص 57',
  statement: 'The dry-bulb temperature is measured as 20°C and the wet-bulb temperature as 15°C. If the total pressure is 1 atm, what are the relative humidity and the absolute humidity? Use the humidity chart.',
  given: [['T dry-bulb', '20°C', ''], ['T wet-bulb', '15°C', ''], ['P', '1 atm', '']],
  find: 'RH and absolute humidity',
  steps: [[R`\text{Chart: } 20^\circ\text{C (dry)} \cap 15^\circ\text{C (wet)} \Rightarrow RH = 59\%,\ H = 0.0087\ \tfrac{\text{kg water}}{\text{kg dry air}}`, 'خاصيتين معلومتين ← نقطة واحدة على المخطط.']],
  answer: R`\[RH = 59\%,\qquad H = 0.0087\ \text{kg water/kg dry air}\]`
})}

<h2>أجوبة كلاميات الفاينلات (من هالقسم)</h2>
${E.table(['الامتحان', 'السؤال', 'الجواب'], [
  ['Final 2023 MCQ 5', 'Wet-bulb temperature is determined by', '<b>b</b>: wet sock evaporating into a rapid stream (و a هو التعريف النظري، الاثنين بالكتاب)'],
  ['Final 2023 MCQ 6', 'Wet-bulb = dry-bulb when', '<b>a</b>: air saturated with water (نفس معنى c: 100% RH)'],
  ['Final 2023 MCQ 7', 'Humidity ratio is also known as', '<b>d</b>: mixing ratio'],
  ['Final 2023 MCQ 7′', 'Heat not removed in large bioprocesses', '<b>a</b>: cell death of enzymes'],
  ['Final 2023 MCQ 8', 'Why energy input minimized downstream', '<b>b</b>: prevent damage to heat-labile products'],
  ['Final 2023 MCQ 9', 'Why energy accounting is important', '<b>a</b>: (الكتاب: steam/cooling water to maintain optimum process temperature)'],
  ['Final 2024 Q5', 'الفراغات 1–10', '1 overheating · 2 conservation of energy · 3 temperature · 4 mixing ratio (moisture content), dry · 5 water vapor saturation, liquid water (fog) · 6 inverse, mass · 7 adiabatic · 8 driving, out of · 9 enters, absorbed · 10 water vapor, temperature'],
  ['Final 2025 Q4', 'الفراغات 1–6', '1 cubic meters, cubic feet · 2 temperature, higher, lower · 3 overheating (cell death) · 4 conservation of energy · 5 inverse, mass · 6 driving, out of']
])}
`
  });
})();
