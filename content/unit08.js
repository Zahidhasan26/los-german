export default {
  title: 'Housing and furniture', de: 'Meine Wohnung', focus: 'in, auf, neben',
  words: `
die|Wohnung|Wohnungen|flat|Die Wohnung hat drei Zimmer.|The flat has three rooms.
das|Haus|Häuser|house|Das Haus ist alt.|The house is old.
das|Zimmer|Zimmer|room|Mein Zimmer ist klein.|My room is small.
die|Küche|Küchen|kitchen|Die Küche ist modern.|The kitchen is modern.
das|Bad|Bäder|bathroom|Das Bad ist links.|The bathroom is on the left.
das|Schlafzimmer|Schlafzimmer|bedroom|Das Schlafzimmer ist ruhig.|The bedroom is quiet.
der|Tisch|Tische|table|Der Tisch steht in der Küche.|The table is in the kitchen.
der|Stuhl|Stühle|chair|Der Stuhl ist kaputt.|The chair is broken.
das|Bett|Betten|bed|Das Bett ist neu.|The bed is new.
der|Schrank|Schränke|cupboard, wardrobe|Der Schrank ist sehr groß.|The wardrobe is very big.
die|Lampe|Lampen|lamp|Die Lampe ist kaputt.|The lamp is broken.
das|Sofa|Sofas|sofa|Das Sofa ist bequem.|The sofa is comfortable.
das|Fenster|Fenster|window|Das Fenster ist offen.|The window is open.
die|Tür|Türen|door|Die Tür ist zu.|The door is shut.
die|Miete|Mieten|rent|Die Miete ist hoch.|The rent is high.
der|Schlüssel|Schlüssel|key|Wo ist mein Schlüssel?|Where is my key?
|groß||big|Das Zimmer ist groß.|The room is big.
|klein||small|Die Küche ist klein.|The kitchen is small.
|hell||bright|Die Wohnung ist hell.|The flat is bright.
|suchen||to look for|Wir suchen eine Wohnung.|We are looking for a flat.`,
  tips: [
    { title: 'Where is it? dem and der', text: 'After in, auf, neben, unter and vor, the article changes when you say where something is. der and das become dem. die becomes der. in dem is usually im.', ex: [['im|Schrank', 'der Schrank'], ['auf|dem Bett', 'das Bett'], ['in|der Küche', 'die Küche']] },
    { title: 'Say what a place is like', text: 'After ist and sind the description never gets an ending. zu means “too”, sehr means “very”.', ex: [['die Küche|*ist|klein', 'The kitchen is small'], ['die Miete|*ist|zu hoch', 'The rent is too high']] }
  ],
  sentences: [
    { en: 'The flat has three rooms.', de: 'die Wohnung|*hat|drei Zimmer', alt: ['drei Zimmer hat die Wohnung'] },
    { en: 'The table is in the kitchen.', de: 'der Tisch|*steht|in der Küche', alt: ['in der Küche steht der Tisch'] },
    { en: 'Where is my key?', de: 'wo|*ist|mein Schlüssel', end: '?' },
    { en: 'The book is lying on the bed.', de: 'das Buch|*liegt|auf dem Bett', alt: ['auf dem Bett liegt das Buch'] },
    { en: 'The rent is too high.', de: 'die Miete|*ist|zu hoch' },
    { en: 'We are looking for a bright flat.', de: 'wir|*suchen|eine helle Wohnung', alt: ['eine helle Wohnung suchen wir'] },
    { en: 'Is the flat still free?', de: '*ist|die Wohnung|noch|frei', end: '?' },
    { en: 'Next to the sofa there is a lamp.', de: 'neben dem Sofa|*steht|eine Lampe', alt: ['eine Lampe steht neben dem Sofa'] }
  ],
  gaps: [
    { s: 'Das Bett steht im ___.', a: 'Schlafzimmer', o: ['Küche', 'Tür'], why: 'im is for der and das words: das Schlafzimmer.' },
    { s: 'Der Schlüssel liegt auf ___ Tisch.', a: 'dem', o: ['der', 'den'], why: 'der Tisch: where is it? auf dem Tisch.' },
    { s: 'Wir essen in ___ Küche.', a: 'der', o: ['dem', 'die'], why: 'die Küche: where? in der Küche.' },
    { s: 'Die Lampe steht neben ___ Sofa.', a: 'dem', o: ['der', 'das'], why: 'das Sofa: where? neben dem Sofa.' },
    { s: 'Die Zimmer ___ hell.', a: 'sind', o: ['ist', 'seid'], why: 'Zimmer is plural here, so sind.' },
    { s: 'Die Miete ist ___ hoch.', a: 'zu', o: ['kein', 'keine'], why: 'zu hoch means too high.' },
    { s: 'Die Schuhe sind unter ___ Bett.', a: 'dem', o: ['der', 'das'], why: 'das Bett: where? unter dem Bett.' },
    { s: '___ steht der Schrank? Im Schlafzimmer.', a: 'Wo', o: ['Wohin', 'Wer'], why: 'Wo asks for the place where something is.' }
  ],
  dialog: { title: 'Ask about a flat', turns: [
    { de: 'Hausverwaltung Sommer, guten Tag!', en: 'Sommer property management, hello!' },
    { me: 'Guten Tag! Ist die Wohnung noch frei?', en: 'Hello! Is the flat still free?' },
    { de: 'Ja, sie ist noch frei.', en: 'Yes, it’s still free.' },
    { me: 'Wie groß ist die Wohnung?', en: 'How big is the flat?' },
    { de: 'Sie hat zwei Zimmer und eine kleine Küche.', en: 'It has two rooms and a small kitchen.' },
    { me: 'Und wie hoch ist die Miete?', en: 'And how much is the rent?' },
    { de: 'Die Miete ist 600 Euro im Monat.', en: 'The rent is 600 euros a month.' },
    { me: 'Kann ich die Wohnung morgen sehen?', en: 'Can I see the flat tomorrow?' } ] },
  story: { title: 'Wo ist der Schlüssel?', lines: `
Frau Roth sucht ihren Schlüssel.|Ms Roth is looking for her key.|মিসেস রথ তাঁর চাবি খুঁজছেন।
Er liegt nicht auf dem Tisch.|It is not on the table.|সেটা টেবিলের উপর নেই।
Er ist nicht in der Tasche.|It is not in the bag.|সেটা ব্যাগে নেই।
Sie sucht im Schlafzimmer und unter dem Bett.|She looks in the bedroom and under the bed.|তিনি শোবার ঘরে আর খাটের নিচে খোঁজেন।
Dort findet sie nur einen Schuh.|There she only finds a shoe.|সেখানে তিনি শুধু একটা জুতা পান।
Es ist schon halb neun, und ihr Bus kommt gleich.|It is already half past eight, and her bus is coming soon.|এর মধ্যেই সাড়ে আটটা বাজে, আর তাঁর বাস এখনই আসবে।
Da klingelt es an der Tür.|Then the doorbell rings.|তখন দরজায় বেল বাজে।
Es ist der Nachbar, Herr Yilmaz.|It is the neighbour, Mr Yilmaz.|এসেছেন প্রতিবেশী মিস্টার ইলমাজ।
„Guten Morgen, Frau Roth!“|“Good morning, Ms Roth!”|“সুপ্রভাত, মিসেস রথ!”
„Ihr Schlüssel ist hier.“|“Your key is here.”|“আপনার চাবি এখানে।”
„Er steckt in der Tür!“|“It’s in the door!”|“এটা দরজাতেই লাগানো!”`,
    q: [ { q: 'Was sucht Frau Roth?', en: 'What is Ms Roth looking for?', o: ['Ihren Schuh', 'Ihren Schlüssel', 'Ihre Tasche'], a: 1 }, { q: 'Was findet sie unter dem Bett?', en: 'What does she find under the bed?', o: ['Einen Schuh', 'Einen Schlüssel', 'Ein Buch'], a: 0 }, { q: 'Wo ist der Schlüssel?', en: 'Where is the key?', o: ['Auf dem Tisch', 'Im Bus', 'In der Tür'], a: 2 } ] }
};
