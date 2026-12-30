export default {
  title: 'In town & yesterday', de: 'In der Stadt', focus: 'Talking about the past',
  words: `
die|Stadtmitte|-|city centre|Die Post ist in der Stadtmitte.|The post office is in the city centre.
die|Post|-|post office; post|Ich gehe zur Post.|I’m going to the post office.
die|Bank|Banken|bank|Die Bank schließt um vier Uhr.|The bank closes at four.
das|Konto|Konten|bank account|Ich habe ein Konto.|I have a bank account.
der|Brief|Briefe|letter|Der Brief ist für dich.|The letter is for you.
das|Paket|Pakete|parcel|Das Paket ist schwer.|The parcel is heavy.
die|Briefmarke|Briefmarken|stamp|Ich brauche eine Briefmarke.|I need a stamp.
das|Formular|Formulare|form|Bitte füllen Sie das Formular aus.|Please fill in the form.
die|Unterschrift|Unterschriften|signature|Hier fehlt die Unterschrift.|The signature is missing here.
das|Amt|Ämter|public office|Das Amt ist heute zu.|The office is closed today.
die|Polizei|-|police|Die Polizei hilft uns.|The police help us.
die|Kirche|Kirchen|church|Die Kirche ist sehr alt.|The church is very old.
der|Platz|Plätze|square; seat|Der Platz ist groß.|The square is big.
das|Rathaus|Rathäuser|town hall|Das Rathaus ist am Marktplatz.|The town hall is on the market square.
|gestern|-|yesterday|Gestern war ich krank.|Yesterday I was ill.
|letzte Woche|-|last week|Letzte Woche war ich in Bonn.|Last week I was in Bonn.
|schicken|-|to send|Ich schicke dir ein Foto.|I’ll send you a photo.
|abholen|-|to pick up|Ich hole das Paket ab.|I’m picking up the parcel.
|geschlossen|-|closed|Die Bank ist geschlossen.|The bank is closed.
|geöffnet|-|open|Die Post ist bis 18 Uhr geöffnet.|The post office is open until 6 pm.`,
  tips: [
    { title: 'Perfekt: haben or sein + a ge- word', text: 'To say what you did, put haben in second place and the ge- word at the very end. With going somewhere (gehen, fahren, kommen, fliegen), use sein.', ex: [['Ich |*habe| gestern |*gearbeitet', 'I worked yesterday'], ['Er |*ist| nach Köln |*gefahren', 'He went to Cologne']] },
    { title: 'war and hatte', text: 'For sein and haben, Germans normally use the short past. ich war, du warst, er war, wir waren. ich hatte, du hattest, er hatte, wir hatten.', ex: [['Ich |*war| krank', 'I was ill'], ['Wir |*hatten| keine Zeit', 'We had no time']] }
  ],
  sentences: [
    { en: 'I was in the city yesterday.', de: 'ich|*war|gestern|in der Stadt', alt: ['gestern war ich in der Stadt'] },
    { en: 'We had no time.', de: 'wir|*hatten|keine Zeit' },
    { en: 'I worked yesterday.', de: 'ich|*habe|gestern|*gearbeitet', alt: ['gestern habe ich gearbeitet'] },
    { en: 'She bought a stamp.', de: 'sie|*hat|eine Briefmarke|*gekauft' },
    { en: 'He went to Cologne. (by train or car)', de: 'er|*ist|nach Köln|*gefahren' },
    { en: 'What did you do yesterday? (to a friend)', de: 'was|*hast|du|gestern|*gemacht', end: '?' },
    { en: 'Did you fill in the form? (polite)', de: '*haben|Sie|das Formular|*ausgefüllt', end: '?' },
    { en: 'On Saturday we went to the cinema.', de: 'am Samstag|*sind|wir|ins Kino|*gegangen', alt: ['wir sind am Samstag ins Kino gegangen'] }
  ],
  gaps: [
    { s: 'Gestern ___ ich krank.', a: 'war', o: ['bin', 'hatte'], why: 'sein in the past: ich war.' },
    { s: 'Wir ___ gestern keine Zeit.', a: 'hatten', o: ['haben', 'waren'], why: 'haben in the past: wir hatten.' },
    { s: 'Ich habe einen Brief ___.', a: 'geschrieben', o: ['schreiben', 'schreibt'], why: 'After haben, the ge- word goes at the end.' },
    { s: 'Er ___ nach Hause gegangen.', a: 'ist', o: ['hat', 'war'], why: 'gehen means moving somewhere, so it takes sein.' },
    { s: 'Was ___ du gestern gemacht?', a: 'hast', o: ['bist', 'habt'], why: 'machen takes haben: du hast.' },
    { s: 'Sie hat Suppe ___.', a: 'gekocht', o: ['kocht', 'kochen'], why: 'kochen becomes gekocht.' },
    { s: 'Ich habe das Paket ___.', a: 'abgeholt', o: ['geabholt', 'abholen'], why: 'In split verbs, -ge- goes in the middle.' },
    { s: 'Wir ___ mit dem Zug gefahren.', a: 'sind', o: ['haben', 'seid'], why: 'fahren takes sein: wir sind.' }
  ],
  dialog: { title: 'At the post office', turns: [
    { de: 'Guten Tag! Was kann ich für Sie tun?', en: 'Hello! What can I do for you?' },
    { me: 'Guten Tag! Ich möchte ein Paket abholen.', en: 'Hello! I’d like to pick up a parcel.' },
    { de: 'Haben Sie Ihren Ausweis dabei?', en: 'Do you have your ID with you?' },
    { me: 'Ja, hier ist mein Ausweis.', en: 'Yes, here is my ID.' },
    { de: 'Danke. Bitte unterschreiben Sie hier.', en: 'Thank you. Please sign here.' },
    { me: 'Gern. Ich brauche auch eine Briefmarke.', en: 'Of course. I need a stamp too.' },
    { de: 'Das macht 95 Cent.', en: 'That’s 95 cents.' },
    { me: 'Vielen Dank! Auf Wiedersehen!', en: 'Thank you very much! Goodbye!' } ] },
  story: { title: 'Das Paket', lines: `
Gestern war Samir in der Stadt.|Yesterday Samir was in town.|গতকাল সামির শহরে ছিল।
Zuerst ist er zur Bank gegangen.|First he went to the bank.|প্রথমে সে ব্যাংকে গেছে।
Aber die Bank war geschlossen.|But the bank was closed.|কিন্তু ব্যাংক বন্ধ ছিল।
Dann hat er bei der Post ein Paket abgeholt.|Then he picked up a parcel at the post office.|তারপর সে পোস্ট অফিস থেকে একটা পার্সেল নিয়েছে।
Das Paket war groß und schwer.|The parcel was big and heavy.|পার্সেলটা বড় আর ভারী ছিল।
Samir hatte kein Auto.|Samir had no car.|সামিরের কোনো গাড়ি ছিল না।
Er ist mit dem Bus nach Hause gefahren.|He went home by bus.|সে বাসে বাড়ি ফিরেছে।
Zu Hause hat er das Paket geöffnet.|At home he opened the parcel.|বাড়িতে সে পার্সেলটা খুলেছে।
Seine Mutter hat ihm Tee und Bücher geschickt.|His mother sent him tea and books.|তার মা তাকে চা আর বই পাঠিয়েছেন।
Und einen Brief: „Hast du genug gegessen?“|And a letter: “Have you eaten enough?”|আর একটা চিঠি: “তুমি কি ঠিকমতো খেয়েছ?”
Samir hat gelacht und seine Mutter angerufen.|Samir laughed and phoned his mother.|সামির হেসেছে আর তার মাকে ফোন করেছে।`,
    q: [ { q: 'Wie war die Bank?', en: 'What was the bank like?', o: ['Geöffnet', 'Geschlossen', 'Neu'], a: 1 }, { q: 'Wie ist Samir nach Hause gefahren?', en: 'How did Samir get home?', o: ['Mit dem Bus', 'Mit dem Auto', 'Mit dem Fahrrad'], a: 0 }, { q: 'Wer hat das Paket geschickt?', en: 'Who sent the parcel?', o: ['Die Bank', 'Ein Freund', 'Seine Mutter'], a: 2 } ] }
};
