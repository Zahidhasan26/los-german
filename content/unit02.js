export default {
  title: 'Numbers, time, dates', de: 'Wie spät ist es?', focus: 'um, am, im',
  words: `
die|Uhr|Uhren|clock, o'clock|Es ist acht Uhr.|It is eight o'clock.
die|Stunde|Stunden|hour|Der Kurs dauert eine Stunde.|The course lasts one hour.
die|Minute|Minuten|minute|Ich komme in fünf Minuten.|I'm coming in five minutes.
der|Tag|Tage|day|Der Tag ist lang.|The day is long.
die|Woche|Wochen|week|Die Woche hat sieben Tage.|The week has seven days.
der|Monat|Monate|month|Der Monat hat 30 Tage.|The month has 30 days.
das|Jahr|Jahre|year|Ein Jahr hat zwölf Monate.|A year has twelve months.
der|Morgen|Morgen|morning|Am Morgen trinke ich Tee.|In the morning I drink tea.
der|Abend|Abende|evening|Am Abend lerne ich.|In the evening I study.
das|Wochenende|Wochenenden|weekend|Am Wochenende habe ich Zeit.|I have time at the weekend.
der|Geburtstag|Geburtstage|birthday|Mein Geburtstag ist im Mai.|My birthday is in May.
der|Termin|Termine|appointment|Ich habe heute einen Termin.|I have an appointment today.
die|Zeit|Zeiten|time|Hast du heute Zeit?|Do you have time today?
|heute||today|Heute ist Montag.|Today is Monday.
|morgen||tomorrow|Morgen habe ich frei.|I'm free tomorrow.
|wann||when|Wann beginnt der Film?|When does the film start?
|beginnen||to begin|Der Kurs beginnt um neun Uhr.|The course begins at nine.
|halb||half|Es ist halb acht.|It is half past seven.
|spät||late|Es ist schon spät.|It is already late.
|früh||early|Der Bus kommt früh.|The bus comes early.`,
  tips: [
    { title: 'um for clock times, am for days, im for months', text: 'Also say am Morgen and am Abend, but in der Nacht. Seasons take im: im Sommer.', ex: [['um|acht Uhr', 'at eight o’clock'], ['am|Montag', 'on Monday'], ['im|Mai', 'in May']] },
    { title: 'The verb comes second', text: 'You can start with the time. Then the verb follows, and the person comes after it. Also remember: halb acht is 7:30, half an hour before eight.', ex: [['ich|*lerne|am Abend', 'I study in the evening'], ['am Abend|*lerne|ich', 'In the evening I study']] }
  ],
  sentences: [
    { en: 'The course begins at nine o’clock.', de: 'der Kurs|*beginnt|um neun Uhr', alt: ['um neun Uhr beginnt der Kurs'] },
    { en: 'On Monday I have an appointment.', de: 'am Montag|*habe|ich|einen Termin', alt: ['ich habe am Montag einen Termin'] },
    { en: 'When is your birthday?', de: 'wann|*ist|dein Geburtstag', end: '?' },
    { en: 'My birthday is in May.', de: 'mein Geburtstag|*ist|im Mai', alt: ['im Mai ist mein Geburtstag'] },
    { en: 'It is half past seven.', de: 'es|*ist|halb acht' },
    { en: 'Do you have time today?', de: '*hast|du|heute|Zeit', end: '?' },
    { en: 'In the evening I learn German.', de: 'am Abend|*lerne|ich|Deutsch', alt: ['ich lerne am Abend Deutsch', 'Deutsch lerne ich am Abend'] },
    { en: 'Tomorrow the bus comes early.', de: 'morgen|*kommt|der Bus|früh' }
  ],
  gaps: [
    { s: 'Der Film beginnt ___ acht Uhr.', a: 'um', o: ['am', 'im'], why: 'Clock times take um.' },
    { s: 'Ich komme ___ Freitag.', a: 'am', o: ['um', 'im'], why: 'Days take am.' },
    { s: '___ Juli habe ich Urlaub.', a: 'Im', o: ['Am', 'Um'], why: 'Months take im.' },
    { s: 'Was machst du ___ Abend?', a: 'am', o: ['im', 'um'], why: 'Parts of the day take am.' },
    { s: '9:30 Uhr: Es ist halb ___.', a: 'zehn', o: ['neun', 'elf'], why: 'halb zehn is half an hour before ten.' },
    { s: '10:15 Uhr: Es ist Viertel ___ zehn.', a: 'nach', o: ['vor', 'um'], why: 'nach means after: a quarter past ten.' },
    { s: 'Ein Tag hat 24 ___.', a: 'Stunden', o: ['Uhren', 'Minuten'], why: 'Stunde is a length of time. Uhr is a clock, or o’clock.' },
    { s: '___ Winter ist es kalt.', a: 'Im', o: ['Am', 'Um'], why: 'Seasons take im.' }
  ],
  dialog: { title: 'Make an appointment', turns: [
    { de: 'Praxis Doktor Wolf, guten Morgen!', en: 'Doctor Wolf’s surgery, good morning!' },
    { me: 'Guten Morgen! Ich möchte einen Termin, bitte.', en: 'Good morning! I’d like an appointment, please.' },
    { de: 'Gern. Haben Sie am Dienstag um zehn Uhr Zeit?', en: 'Sure. Are you free on Tuesday at ten?' },
    { me: 'Nein, am Dienstag habe ich keine Zeit.', en: 'No, I have no time on Tuesday.' },
    { de: 'Und am Donnerstag um halb neun?', en: 'And Thursday at half past eight?' },
    { me: 'Ja, das passt gut.', en: 'Yes, that works well.' },
    { de: 'Sehr gut. Dann bis Donnerstag!', en: 'Very good. See you Thursday, then!' },
    { me: 'Vielen Dank! Auf Wiederhören!', en: 'Thank you very much! Goodbye! (on the phone)' } ] },
  story: { title: 'Der Geburtstag', text: 'Heute ist Freitag. Mia hat morgen Geburtstag. Sie wird zwanzig Jahre alt. Am Samstag macht sie eine Party. Die Party beginnt um sieben Uhr. Tom kommt schon um halb sechs, denn er hilft Mia. Aber wo ist Paul? Es ist acht Uhr, und Paul ist nicht da. Mia ruft Paul an. „Paul, wo bist du?“ „Zu Hause. Die Party ist am Sonntag!“ „Nein, Paul. Heute ist Samstag!“',
    q: [ { q: 'Wann ist die Party?', en: 'When is the party?', o: ['Am Freitag', 'Am Samstag', 'Am Sonntag'], a: 1 }, { q: 'Wann kommt Tom?', en: 'When does Tom arrive?', o: ['Um 17:30 Uhr', 'Um 18:30 Uhr', 'Um 19:00 Uhr'], a: 0 }, { q: 'Wo ist Paul?', en: 'Where is Paul?', o: ['Auf der Party', 'Bei Tom', 'Zu Hause'], a: 2 } ] }
};
