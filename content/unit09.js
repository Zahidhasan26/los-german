export default {
  title: 'Health and body', de: 'Beim Arzt', focus: 'Questions and requests',
  words: `
der|Kopf|Köpfe|head|Mein Kopf tut weh.|My head hurts.
das|Auge|Augen|eye|Seine Augen sind blau.|His eyes are blue.
die|Hand|Hände|hand|Meine Hände sind kalt.|My hands are cold.
der|Arm|Arme|arm|Der Arm tut weh.|The arm hurts.
das|Bein|Beine|leg|Mein Bein ist müde.|My leg is tired.
der|Fuß|Füße|foot|Der Fuß ist dick.|The foot is swollen.
der|Rücken|Rücken|back|Mein Rücken tut weh.|My back hurts.
der|Bauch|Bäuche|stomach|Mein Bauch tut weh.|My stomach hurts.
der|Zahn|Zähne|tooth|Der Zahn muss raus.|The tooth has to come out.
der|Hals|Hälse|throat, neck|Mein Hals tut weh.|My throat hurts.
die|Schmerzen|=|pain|Ich habe starke Schmerzen.|I am in a lot of pain.
das|Fieber|-|fever|Das Kind hat Fieber.|The child has a fever.
die|Tablette|Tabletten|tablet|Nehmen Sie eine Tablette.|Take a tablet.
die|Apotheke|Apotheken|pharmacy|Die Apotheke ist gleich hier.|The pharmacy is right here.
die|Praxis|Praxen|doctor's surgery|Die Praxis öffnet um acht.|The surgery opens at eight.
|krank||ill|Ich bin heute krank.|I'm ill today.
|gesund||healthy|Obst ist gesund.|Fruit is healthy.
|wehtun||to hurt|Wo tut es weh?|Where does it hurt?
|bleiben||to stay|Bleiben Sie im Bett.|Stay in bed.
|warum||why|Warum kommst du nicht?|Why aren't you coming?`,
  tips: [
    { title: 'Ask someone to do something', text: 'With Sie, put the verb first and keep Sie: Kommen Sie! With du, drop the -st and the word du: Komm! Add bitte to be friendly.', ex: [['*nehmen|Sie|eine Tablette', 'Take a tablet (polite)'], ['*trink|viel Tee', 'Drink lots of tea (to a friend)']] },
    { title: 'Two kinds of questions', text: 'For a yes or no answer the verb comes first. With a question word like wo, wann or warum, the verb comes second.', ex: [['*haben|Sie|Fieber', 'Do you have a fever?'], ['wo|*tut|es|*weh', 'Where does it hurt?']] }
  ],
  sentences: [
    { en: 'My head hurts.', de: 'mein Kopf|*tut|*weh' },
    { en: 'Please stay in bed. (polite)', de: '*bleiben|Sie|bitte|im Bett', end: '!' },
    { en: 'Where does it hurt?', de: 'wo|*tut|es|*weh', end: '?' },
    { en: 'Do you have a fever? (polite)', de: '*haben|Sie|Fieber', end: '?' },
    { en: 'Drink a lot of water! (to a friend)', de: '*trink|viel Wasser', end: '!' },
    { en: 'I’m ill and can’t come.', de: 'ich|*bin|krank|und|*kann|nicht|*kommen' },
    { en: 'Take a tablet in the evening. (polite)', de: '*nehmen|Sie|am Abend|eine Tablette', end: '!', alt: ['nehmen Sie eine Tablette am Abend'] },
    { en: 'Why are you not going to the doctor? (to a friend)', de: 'warum|*gehst|du|nicht|zum Arzt', end: '?' }
  ],
  gaps: [
    { s: '___ Sie bitte Platz!', a: 'Nehmen', o: ['Nimm', 'Nimmst'], why: 'With Sie, the verb keeps -en.' },
    { s: '___ viel Tee, Mia!', a: 'Trink', o: ['Trinken', 'Trinkst'], why: 'To a friend: du trinkst becomes Trink!' },
    { s: '___ tut es weh? Am Bein.', a: 'Wo', o: ['Wann', 'Wer'], why: 'The answer is a place, so wo.' },
    { s: '___ kommst du nicht? Ich bin krank.', a: 'Warum', o: ['Wo', 'Wer'], why: 'The answer is a reason, so warum.' },
    { s: 'Meine Augen ___ weh.', a: 'tun', o: ['tut', 'tust'], why: 'Augen is plural, so tun.' },
    { s: '___ du Fieber?', a: 'Hast', o: ['Hat', 'Haben'], why: 'haben: du hast.' },
    { s: 'Ich gehe heute ___ Arzt.', a: 'zum', o: ['nach', 'im'], why: 'Going to a person takes zu: zum Arzt.' },
    { s: '___ Sie im Bett!', a: 'Bleiben', o: ['Bleib', 'Bleibt'], why: 'With Sie, the verb keeps -en.' }
  ],
  dialog: { title: 'See the doctor', turns: [
    { de: 'Guten Tag! Was fehlt Ihnen?', en: 'Hello! What’s wrong?' },
    { me: 'Mein Hals tut weh.', en: 'My throat hurts.' },
    { de: 'Haben Sie auch Fieber?', en: 'Do you have a fever too?' },
    { me: 'Ja, ich habe seit gestern Fieber.', en: 'Yes, I’ve had a fever since yesterday.' },
    { de: 'Dann bleiben Sie drei Tage im Bett.', en: 'Then stay in bed for three days.' },
    { me: 'Muss ich Tabletten nehmen?', en: 'Do I have to take tablets?' },
    { de: 'Ja, morgens und abends eine Tablette.', en: 'Yes, one tablet in the morning and one in the evening.' },
    { me: 'Vielen Dank! Auf Wiedersehen!', en: 'Thank you very much! Goodbye!' } ] },
  story: { title: 'Zu viel Sport', lines: `
Ben macht nie Sport.|Ben never does any sport.|বেন কখনো ব্যায়াম করে না।
Aber heute hat er eine Idee.|But today he has an idea.|কিন্তু আজ তার মাথায় একটা বুদ্ধি আসে।
Er läuft zwei Stunden im Park.|He runs in the park for two hours.|সে পার্কে দুই ঘণ্টা দৌড়ায়।
Am Morgen tut alles weh.|In the morning everything hurts.|সকালে তার সবকিছু ব্যথা করে।
Seine Beine, sein Rücken und seine Füße tun weh.|His legs, his back and his feet hurt.|তার পা, পিঠ আর পায়ের পাতা ব্যথা করে।
Er ruft seine Schwester an.|He phones his sister.|সে তার বোনকে ফোন করে।
Sie ist Ärztin.|She is a doctor.|তার বোন ডাক্তার।
„Bin ich krank?“, fragt er.|“Am I ill?” he asks.|সে জিজ্ঞেস করে, “আমি কি অসুস্থ?”
„Nein, du bist gesund“, sagt sie.|“No, you’re healthy,” she says.|বোন বলে, “না, তুমি সুস্থ আছ।”
„Bleib heute zu Hause und trink viel Wasser.“|“Stay at home today and drink lots of water.”|“আজ বাড়িতে থাকো আর অনেক পানি খাও।”
„Und morgen gehst du wieder in den Park, aber nur zehn Minuten!“|“And tomorrow you go to the park again, but only for ten minutes!”|“আর কাল আবার পার্কে যাবে, তবে মাত্র দশ মিনিট!”`,
    q: [ { q: 'Was macht Ben im Park?', en: 'What does Ben do in the park?', o: ['Er schläft.', 'Er läuft.', 'Er liest.'], a: 1 }, { q: 'Was ist seine Schwester von Beruf?', en: 'What is his sister’s job?', o: ['Ärztin', 'Lehrerin', 'Verkäuferin'], a: 0 }, { q: 'Was soll Ben heute machen?', en: 'What should Ben do today?', o: ['Sport machen', 'Tabletten nehmen', 'Zu Hause bleiben'], a: 2 } ] }
};
