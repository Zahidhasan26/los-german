export default {
  title: 'Work and professions', de: 'Bei der Arbeit', focus: 'können, müssen',
  words: `
der|Beruf|Berufe|profession|Was sind Sie von Beruf?|What is your profession?
die|Arbeit|Arbeiten|work|Die Arbeit macht Spaß.|The work is fun.
der|Lehrer|Lehrer|teacher (male)|Der Lehrer erklärt das Wort.|The teacher explains the word.
die|Lehrerin|Lehrerinnen|teacher (female)|Meine Lehrerin ist nett.|My teacher is nice.
der|Arzt|Ärzte|doctor (male)|Der Arzt hat heute keine Zeit.|The doctor has no time today.
die|Ärztin|Ärztinnen|doctor (female)|Sie ist Ärztin.|She is a doctor.
der|Verkäufer|Verkäufer|shop assistant|Der Verkäufer hilft mir.|The shop assistant helps me.
der|Kollege|Kollegen|colleague (male)|Mein Kollege heißt Tim.|My colleague is called Tim.
die|Kollegin|Kolleginnen|colleague (female)|Die Kollegin ist krank.|The colleague is ill.
der|Chef|Chefs|boss|Der Chef kommt um neun.|The boss comes at nine.
die|Firma|Firmen|company|Die Firma ist in Bremen.|The company is in Bremen.
das|Büro|Büros|office|Das Büro ist im zweiten Stock.|The office is on the second floor.
der|Computer|Computer|computer|Der Computer ist neu.|The computer is new.
das|Telefon|Telefone|telephone|Das Telefon klingelt.|The phone is ringing.
das|Geld|-|money|Er verdient viel Geld.|He earns a lot of money.
|arbeiten||to work|Ich arbeite in einem Büro.|I work in an office.
|können||can, to be able to|Kannst du gut kochen?|Can you cook well?
|müssen||must, to have to|Ich muss heute arbeiten.|I have to work today.
|helfen||to help|Können Sie mir helfen?|Can you help me?
|frei||free, off|Morgen habe ich frei.|I have tomorrow off.`,
  tips: [
    { title: 'können and müssen push the other verb to the end', text: 'können means can, müssen means must. They stand in place 2. The second verb goes to the end and keeps its -en.', ex: [['ich|*kann|gut|*kochen', 'I can cook well'], ['er|*muss|heute|*arbeiten', 'He has to work today']] },
    { title: 'ich and er have the same form', text: 'With these verbs there is no ending for ich or er: ich kann, er kann. The others: du kannst, wir können, ihr könnt.', ex: [['ich|*muss', 'I must'], ['du|*musst', 'you must'], ['er|*muss', 'he must'], ['wir|*müssen', 'we must']] }
  ],
  sentences: [
    { en: 'I have to work today.', de: 'ich|*muss|heute|*arbeiten', alt: ['heute muss ich arbeiten'] },
    { en: 'Can you help me? (polite)', de: '*können|Sie|mir|*helfen', end: '?' },
    { en: 'She works in an office.', de: 'sie|*arbeitet|in einem Büro', alt: ['in einem Büro arbeitet sie'] },
    { en: 'He can speak German well.', de: 'er|*kann|gut|Deutsch|*sprechen' },
    { en: 'What is your profession? (polite)', de: 'was|*sind|Sie|von Beruf', end: '?' },
    { en: 'Tomorrow I don’t have to work.', de: 'morgen|*muss|ich|nicht|*arbeiten', alt: ['ich muss morgen nicht arbeiten'] },
    { en: 'We have to begin at eight.', de: 'wir|*müssen|um acht Uhr|*beginnen', alt: ['um acht Uhr müssen wir beginnen'] },
    { en: 'Can you come on Friday? (to a friend)', de: '*kannst|du|am Freitag|*kommen', end: '?' }
  ],
  gaps: [
    { s: 'Ich ___ gut schwimmen.', a: 'kann', o: ['kannst', 'können'], why: 'ich kann, with no ending.' },
    { s: '___ du mir helfen?', a: 'Kannst', o: ['Kann', 'Könnt'], why: 'du kannst.' },
    { s: 'Er ___ heute lange arbeiten.', a: 'muss', o: ['musst', 'müssen'], why: 'er muss, with no ending.' },
    { s: 'Wir ___ um neun im Büro sein.', a: 'müssen', o: ['muss', 'müsst'], why: 'wir müssen.' },
    { s: 'Können Sie das bitte ___?', a: 'erklären', o: ['erklärt', 'erkläre'], why: 'The second verb keeps its full form.' },
    { s: 'Anna ist ___ in Köln.', a: 'Lehrerin', o: ['Lehrer', 'eine Lehrer'], why: 'Women’s job names usually end in -in.' },
    { s: 'Tim ___ bei einer Firma in Bremen.', a: 'arbeitet', o: ['arbeit', 'arbeitest'], why: 'arbeiten adds an extra e: er arbeitet.' },
    { s: 'Morgen ist Sonntag. Ich muss nicht ___.', a: 'arbeiten', o: ['arbeite', 'arbeitet'], why: 'After müssen, the verb keeps its full form.' }
  ],
  dialog: { title: 'First day at work', turns: [
    { de: 'Guten Morgen! Sind Sie der neue Kollege?', en: 'Good morning! Are you the new colleague?' },
    { me: 'Ja, ich bin heute neu hier.', en: 'Yes, I’m new here today.' },
    { de: 'Willkommen! Was sind Sie von Beruf?', en: 'Welcome! What’s your profession?' },
    { me: 'Ich bin Verkäufer von Beruf.', en: 'I’m a shop assistant by profession.' },
    { de: 'Können Sie auch am Samstag arbeiten?', en: 'Can you also work on Saturday?' },
    { me: 'Ja, am Samstag kann ich arbeiten.', en: 'Yes, I can work on Saturday.' },
    { de: 'Sehr gut. Haben Sie noch Fragen?', en: 'Very good. Do you have any questions?' },
    { me: 'Ja, wann ist die Pause?', en: 'Yes, when is the break?' } ] },
  story: { title: 'Der erste Tag', text: 'Heute ist Noras erster Tag im Büro. Sie ist ein bisschen nervös. Der Chef heißt Herr Berg. Er zeigt Nora den Computer und das Telefon. „Können Sie gut Englisch?“, fragt er. „Ja, das kann ich“, sagt Nora. Dann klingelt das Telefon. Eine Frau spricht sehr schnell. Nora versteht nichts. „Können Sie bitte langsam sprechen?“, fragt sie. Die Frau lacht. „Natürlich! Ich bin Ihre Kollegin Eva. Kommen Sie mit in die Pause?“',
    q: [ { q: 'Wer ist Herr Berg?', en: 'Who is Mr Berg?', o: ['Der Chef', 'Ein Lehrer', 'Ein Kunde'], a: 0 }, { q: 'Warum versteht Nora die Frau nicht?', en: 'Why doesn’t Nora understand the woman?', o: ['Sie spricht Englisch.', 'Sie spricht leise.', 'Sie spricht schnell.'], a: 2 }, { q: 'Was möchte Eva?', en: 'What does Eva want?', o: ['Einen Termin machen', 'Pause machen', 'Den Computer haben'], a: 1 } ] }
};
