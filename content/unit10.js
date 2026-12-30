export default {
  title: 'Weather and seasons', de: 'Wie ist das Wetter?', focus: 'Sentence order with time',
  words: `
das|Wetter|-|weather|Das Wetter ist schön.|The weather is nice.
die|Sonne|-|sun|Die Sonne scheint.|The sun is shining.
der|Regen|-|rain|Der Regen ist kalt.|The rain is cold.
der|Schnee|-|snow|Der Schnee ist weiß.|The snow is white.
der|Wind|Winde|wind|Der Wind ist stark.|The wind is strong.
die|Wolke|Wolken|cloud|Die Wolken sind grau.|The clouds are grey.
das|Grad|-|degree|Es sind zwanzig Grad.|It is twenty degrees.
der|Frühling|-|spring|Der Frühling beginnt im März.|Spring begins in March.
der|Sommer|Sommer|summer|Der Sommer ist heiß.|Summer is hot.
der|Herbst|-|autumn|Im Herbst regnet es oft.|It often rains in autumn.
der|Winter|Winter|winter|Der Winter ist lang.|The winter is long.
die|Natur|-|nature|Ich liebe die Natur.|I love nature.
der|Park|Parks|park|Der Park ist groß.|The park is big.
der|Regenschirm|Regenschirme|umbrella|Nimm einen Regenschirm mit!|Take an umbrella with you!
|regnen||to rain|Es regnet heute.|It's raining today.
|schneien||to snow|Morgen schneit es.|It will snow tomorrow.
|kalt||cold|Mir ist kalt.|I'm cold.
|warm||warm|Heute ist es warm.|It's warm today.
|heiß||hot|Im August ist es heiß.|It's hot in August.
|oft||often|Wir gehen oft in den Park.|We often go to the park.`,
  tips: [
    { title: 'Weather uses es', text: 'Es stands for no real thing here, just like English “it”.', ex: [['es|*regnet', 'It’s raining'], ['heute|*ist|es|kalt', 'It’s cold today'], ['es|*sind|zehn Grad', 'It’s ten degrees']] },
    { title: 'Time comes before place', text: 'After the verb, say when first and then where. If you start with the time, the verb still comes second.', ex: [['wir|*gehen|heute|in den Park', 'We’re going to the park today'], ['heute|*gehen|wir|in den Park', 'Today we’re going to the park']] }
  ],
  sentences: [
    { en: 'It is raining today.', de: 'es|*regnet|heute', alt: ['heute regnet es'] },
    { en: 'In winter it often snows.', de: 'im Winter|*schneit|es|oft', alt: ['es schneit oft im Winter', 'es schneit im Winter oft'] },
    { en: 'What is the weather like tomorrow?', de: 'wie|*ist|das Wetter|morgen', end: '?', alt: ['wie ist morgen das Wetter'] },
    { en: 'We are going to the park today.', de: 'wir|*gehen|heute|in den Park', alt: ['heute gehen wir in den Park'] },
    { en: 'It is very hot in August.', de: 'im August|*ist|es|sehr heiß', alt: ['es ist im August sehr heiß'] },
    { en: 'The sun is shining, but it is cold.', de: 'die Sonne|*scheint,|aber|es|*ist|kalt' },
    { en: 'Tomorrow it will be twenty degrees.', de: 'morgen|*sind|es|zwanzig Grad', alt: ['es sind morgen zwanzig Grad'] },
    { en: 'In spring I often go for walks in the park.', de: 'im Frühling|*gehe|ich|oft|im Park|*spazieren', alt: ['ich gehe im Frühling oft im Park spazieren'] }
  ],
  gaps: [
    { s: 'Heute ___ es.', a: 'regnet', o: ['regnen', 'Regen'], why: 'es takes the ending -t.' },
    { s: 'Im Winter ist ___ kalt.', a: 'es', o: ['er', 'sie'], why: 'Weather always uses es.' },
    { s: 'Die Sonne ___.', a: 'scheint', o: ['scheinen', 'scheinst'], why: 'die Sonne is one thing, so -t.' },
    { s: 'Es ___ dreißig Grad.', a: 'sind', o: ['ist', 'seid'], why: 'Thirty degrees is plural, so sind.' },
    { s: '___ Sommer fahren wir ans Meer.', a: 'Im', o: ['Am', 'Um'], why: 'Seasons take im.' },
    { s: 'Morgen ___ ich in den Park.', a: 'gehe', o: ['gehen', 'geht'], why: 'The verb is second and matches ich.' },
    { s: 'Es regnet. Nimm den ___ mit!', a: 'Regenschirm', o: ['Schnee', 'Sommer'], why: 'You take an umbrella when it rains.' },
    { s: 'Ich gehe ___ in den Park.', a: 'heute', o: ['heiß', 'Herbst'], why: 'Time comes before place.' }
  ],
  dialog: { title: 'Plan a trip', turns: [
    { de: 'Was machen wir am Samstag?', en: 'What shall we do on Saturday?' },
    { me: 'Wie ist das Wetter am Samstag?', en: 'What’s the weather like on Saturday?' },
    { de: 'Die Sonne scheint, und es sind zwanzig Grad.', en: 'It’s sunny and twenty degrees.' },
    { me: 'Super! Dann gehen wir in den Park.', en: 'Great! Then let’s go to the park.' },
    { de: 'Gute Idee! Und was machen wir am Sonntag?', en: 'Good idea! And what shall we do on Sunday?' },
    { me: 'Am Sonntag regnet es leider.', en: 'Unfortunately it’s raining on Sunday.' },
    { de: 'Dann können wir zusammen kochen.', en: 'Then we can cook together.' },
    { me: 'Ja, gern! Ich bringe Kuchen mit.', en: 'Yes, I’d love to! I’ll bring cake.' } ] },
  story: { title: 'Der Regenschirm', lines: `
Es ist April, und das Wetter ist verrückt.|It is April, and the weather is crazy.|এখন এপ্রিল মাস, আর আবহাওয়াটা পাগলাটে।
Am Morgen scheint die Sonne.|In the morning the sun is shining.|সকালে রোদ ওঠে।
Clara geht ohne Regenschirm zur Arbeit.|Clara goes to work without an umbrella.|ক্লারা ছাতা ছাড়াই কাজে যায়।
Um zehn Uhr regnet es stark.|At ten o’clock it rains hard.|দশটার সময় জোরে বৃষ্টি নামে।
In der Pause kauft Clara einen Regenschirm.|During the break Clara buys an umbrella.|বিরতিতে ক্লারা একটা ছাতা কেনে।
Er kostet zwanzig Euro.|It costs twenty euros.|সেটার দাম বিশ ইউরো।
Jetzt scheint die Sonne wieder.|Now the sun is shining again.|এখন আবার রোদ উঠেছে।
Am Nachmittag schneit es sogar!|In the afternoon it even snows!|বিকেলে এমনকি তুষারও পড়ে!
Am Abend fährt Clara mit dem Bus nach Hause.|In the evening Clara takes the bus home.|সন্ধ্যায় ক্লারা বাসে বাড়ি ফেরে।
Es regnet wieder, aber wo ist der Regenschirm?|It is raining again, but where is the umbrella?|আবার বৃষ্টি হচ্ছে, কিন্তু ছাতাটা কোথায়?
Er ist noch im Büro.|It is still in the office.|সেটা এখনো অফিসেই।`,
    q: [ { q: 'Wie ist das Wetter um zehn Uhr?', en: 'What is the weather like at ten?', o: ['Die Sonne scheint.', 'Es schneit.', 'Es regnet.'], a: 2 }, { q: 'Was kauft Clara?', en: 'What does Clara buy?', o: ['Einen Regenschirm', 'Eine Jacke', 'Einen Kaffee'], a: 0 }, { q: 'Wo ist der Regenschirm am Abend?', en: 'Where is the umbrella in the evening?', o: ['Im Bus', 'Im Büro', 'Zu Hause'], a: 1 } ] }
};
