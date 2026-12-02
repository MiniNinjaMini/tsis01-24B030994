// Lists optional personal items that are still empty (education major, high school, hobbies, achievements).
global.window = {};
require('../src/assets/i18n.js');
const I = window.I18N;
const optional = ['edu.major', 'edu.school', 'act.hobbies', 'act.achievements'];
let missing = 0;
for (const lang of ['kk', 'ru', 'en']) for (const k of optional) if (!I[lang][k]) { console.log(`EMPTY  ${lang}  ${k}`); missing++; }
console.log(missing ? `\n${missing} optional item(s) empty: fill them in src/assets/i18n.js (all three languages) or accept that they stay hidden.` : 'All optional items are filled.');
