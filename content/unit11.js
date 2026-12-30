export default {
  title: 'Travel and transport', de: 'Gute Reise!', focus: 'mit, nach, zu, aus',
  words: `
der|Zug|Züge|train|Der Zug kommt um zehn.|The train comes at ten.
der|Bahnhof|Bahnhöfe|railway station|Der Bahnhof ist im Zentrum.|The station is in the centre.
das|Gleis|Gleise|platform|Der Zug fährt von Gleis drei.|The train leaves from platform three.
die|Fahrkarte|Fahrkarten|ticket|Ich brauche eine Fahrkarte.|I need a ticket.
das|Auto|Autos|car|Das Auto ist rot.|The car is red.
das|Fahrrad|Fahrräder|bicycle|Ich fahre gern Fahrrad.|I like cycling.
das|Flugzeug|Flugzeuge|aeroplane|Das Flugzeug fliegt nach Rom.|The plane is flying to Rome.
der|Flughafen|Flughäfen|airport|Der Flughafen ist weit weg.|The airport is far away.
die|Haltestelle|Haltestellen|bus or tram stop|Wo ist die Haltestelle?|Where is the stop?
der|Koffer|Koffer|suitcase|Mein Koffer ist schwer.|My suitcase is heavy.
das|Hotel|Hotels|hotel|Das Hotel ist sehr ruhig.|The hotel is very quiet.
der|Urlaub|Urlaube|holiday|Im Juli haben wir Urlaub.|We're on holiday in July.
die|Reise|Reisen|journey, trip|Die Reise war schön.|The trip was lovely.
der|Ausweis|Ausweise|ID card|Ihren Ausweis, bitte.|Your ID, please.
|fliegen||to fly|Wir fliegen nach Wien.|We're flying to Vienna.
|umsteigen||to change (trains)|Sie müssen in Köln umsteigen.|You have to change in Cologne.
|links||left|Gehen Sie nach links.|Go left.
|rechts||right|Das Hotel ist rechts.|The hotel is on the right.
|geradeaus||straight on|Gehen Sie geradeaus.|Go straight on.
|weit||far|Ist es weit?|Is it far?`,
  tips: [
    { title: 'mit takes dem and der', text: 'Use mit to say how you travel. der and das become dem, die becomes der.', ex: [['mit|dem Zug', 'by train'], ['mit|dem Auto', 'by car'], ['mit|der U-Bahn', 'by underground']] },
    { title: 'nach, zu or aus?', text: 'nach goes with cities and most countries. zu goes with people and places in town: zum for der and das, zur for die. aus says where you come from. Going home is nach Hause.', ex: [['nach|Berlin', 'to Berlin'], ['zum|Bahnhof', 'to the station'], ['zur|Haltestelle', 'to the stop'], ['aus|Spanien', 'from Spain']] }
  ],
  sentences: [
    { en: 'I am travelling to Berlin by train.', de: 'ich|*fahre|mit dem Zug|nach Berlin', alt: ['mit dem Zug fahre ich nach Berlin', 'nach Berlin fahre ich mit dem Zug'] },
    { en: 'How do I get to the station?', de: 'wie|*komme|ich|zum Bahnhof', end: '?' },
    { en: 'Go straight on and then left. (polite)', de: '*gehen|Sie|geradeaus|und|dann|links', end: '!' },
    { en: 'When does the train to Munich leave?', de: 'wann|*fährt|der Zug|nach München', end: '?' },
    { en: 'We are flying to Spain in July.', de: 'wir|*fliegen|im Juli|nach Spanien', alt: ['im Juli fliegen wir nach Spanien'] },
    { en: 'You have to change in Cologne. (polite)', de: 'Sie|*müssen|in Köln|*umsteigen', alt: ['in Köln müssen Sie umsteigen'] },
    { en: 'A ticket to Hamburg, please.', de: 'eine Fahrkarte|nach Hamburg|bitte' },
    { en: 'She goes to work by bicycle.', de: 'sie|*fährt|mit dem Fahrrad|zur Arbeit', alt: ['mit dem Fahrrad fährt sie zur Arbeit'] }
  ],
  gaps: [
    { s: 'Wir fahren ___ dem Bus.', a: 'mit', o: ['nach', 'aus'], why: 'mit says how you travel.' },
    { s: 'Ich fliege morgen ___ Wien.', a: 'nach', o: ['zu', 'in'], why: 'Cities take nach.' },
    { s: 'Wie komme ich ___ Bahnhof?', a: 'zum', o: ['zur', 'nach'], why: 'der Bahnhof: zu dem becomes zum.' },
    { s: 'Ich gehe ___ Haltestelle.', a: 'zur', o: ['zum', 'nach'], why: 'die Haltestelle: zu der becomes zur.' },
    { s: 'Er kommt ___ Spanien.', a: 'aus', o: ['mit', 'nach'], why: 'aus says where you come from.' },
    { s: 'Sie fährt mit ___ Auto.', a: 'dem', o: ['der', 'das'], why: 'das Auto: after mit it is dem.' },
    { s: 'Wir fahren mit ___ U-Bahn.', a: 'der', o: ['dem', 'die'], why: 'die U-Bahn: after mit it is der.' },
    { s: 'Ich bin müde. Ich gehe ___ Hause.', a: 'nach', o: ['zu', 'zum'], why: 'Going home is nach Hause. Being at home is zu Hause.' }
  ],
  dialog: { title: 'Buy a train ticket', turns: [
    { de: 'Guten Morgen! Wohin möchten Sie fahren?', en: 'Good morning! Where would you like to go?' },
    { me: 'Eine Fahrkarte nach München, bitte.', en: 'A ticket to Munich, please.' },
    { de: 'Einfach oder hin und zurück?', en: 'One way or return?' },
    { me: 'Hin und zurück, bitte.', en: 'Return, please.' },
    { de: 'Das kostet 58 Euro.', en: 'That’s 58 euros.' },
    { me: 'Wann fährt der nächste Zug?', en: 'When does the next train leave?' },
    { de: 'Um 10:15 Uhr, von Gleis sieben.', en: 'At 10:15, from platform seven.' },
    { me: 'Muss ich umsteigen?', en: 'Do I have to change?' },
    { de: 'Nein, der Zug fährt direkt.', en: 'No, the train is direct.' } ] },
  story: { title: 'Der falsche Zug', lines: `
Heute fährt Sami mit dem Zug nach Hamburg.|Today Sami is taking the train to Hamburg.|আজ সামি ট্রেনে করে হামবুর্গ যাচ্ছে।
Er besucht dort seinen Bruder.|He is visiting his brother there.|সে সেখানে তার ভাইকে দেখতে যাচ্ছে।
Am Bahnhof kauft er eine Fahrkarte.|At the station he buys a ticket.|স্টেশনে সে একটা টিকিট কেনে।
Der Zug fährt von Gleis acht.|The train leaves from platform eight.|ট্রেনটা আট নম্বর প্ল্যাটফর্ম থেকে ছাড়ে।
Sami hört Musik und schläft im Zug.|Sami listens to music and sleeps on the train.|সামি গান শোনে আর ট্রেনে ঘুমিয়ে পড়ে।
Nach zwei Stunden kommt eine Frau.|After two hours a woman comes.|দুই ঘণ্টা পর একজন মহিলা আসেন।
„Die Fahrkarte, bitte!“|“Your ticket, please!”|“টিকিট, প্লিজ!”
„Oh, Sie möchten nach Hamburg?“|“Oh, you want to go to Hamburg?”|“ওহ, আপনি হামবুর্গ যেতে চান?”
„Dieser Zug fährt nach München!“|“This train goes to Munich!”|“এই ট্রেন তো মিউনিখ যায়!”
Sami ruft seinen Bruder an und lacht.|Sami phones his brother and laughs.|সামি তার ভাইকে ফোন করে হাসে।
„Ich komme morgen“, sagt er.|“I’m coming tomorrow,” he says.|সে বলে, “আমি কাল আসছি।”
„Heute mache ich Urlaub in München!“|“Today I’m on holiday in Munich!”|“আজ আমি মিউনিখে ছুটি কাটাচ্ছি!”`,
    q: [ { q: 'Wen möchte Sami besuchen?', en: 'Who does Sami want to visit?', o: ['Seinen Bruder', 'Seine Mutter', 'Eine Frau'], a: 0 }, { q: 'Was macht Sami im Zug?', en: 'What does Sami do on the train?', o: ['Er liest.', 'Er schläft.', 'Er isst.'], a: 1 }, { q: 'Wohin fährt der Zug?', en: 'Where is the train going?', o: ['Nach Hamburg', 'Nach Berlin', 'Nach München'], a: 2 } ] }
};
