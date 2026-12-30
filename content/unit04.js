export default {
  title: 'Food and drinks', de: 'Im Café', focus: 'möchten, einen and eine',
  words: `
der|Kaffee|Kaffees|coffee|Ich trinke einen Kaffee.|I'm drinking a coffee.
der|Tee|Tees|tea|Der Tee ist heiß.|The tea is hot.
der|Kuchen|Kuchen|cake|Der Kuchen schmeckt gut.|The cake tastes good.
der|Apfel|Äpfel|apple|Ich esse einen Apfel.|I'm eating an apple.
der|Käse|-|cheese|Der Käse kommt aus der Schweiz.|The cheese comes from Switzerland.
der|Kellner|Kellner|waiter|Der Kellner bringt die Karte.|The waiter brings the menu.
die|Rechnung|Rechnungen|bill|Die Rechnung, bitte!|The bill, please!
die|Karte|Karten|menu, card|Die Karte, bitte.|The menu, please.
die|Milch|-|milk|Die Milch ist im Kühlschrank.|The milk is in the fridge.
die|Suppe|Suppen|soup|Die Suppe ist zu salzig.|The soup is too salty.
die|Flasche|Flaschen|bottle|Eine Flasche Wasser, bitte.|A bottle of water, please.
das|Wasser|-|water|Ich möchte ein Wasser.|I'd like a water.
das|Brot|Brote|bread|Das Brot ist frisch.|The bread is fresh.
das|Ei|Eier|egg|Ich esse ein Ei.|I'm eating an egg.
das|Stück|Stücke|piece|Ein Stück Kuchen, bitte.|A piece of cake, please.
das|Frühstück|Frühstücke|breakfast|Das Frühstück ist um acht Uhr.|Breakfast is at eight.
|essen||to eat|Was isst du gern?|What do you like to eat?
|trinken||to drink|Was trinken Sie?|What are you drinking?
|bezahlen||to pay|Wir möchten bezahlen.|We'd like to pay.
|lecker||tasty|Die Suppe ist lecker!|The soup is tasty!`,
  tips: [
    { title: 'ein becomes einen for der words', text: 'This happens when you want, have, eat or drink something. Only der words change. die and das words stay the same.', ex: [['ich möchte|einen|Kaffee', 'der Kaffee'], ['ich möchte|eine|Suppe', 'die Suppe'], ['ich möchte|ein|Wasser', 'das Wasser']] },
    { title: 'Say no to a thing with kein', text: 'kein works like ein: keinen Kaffee, keine Milch, kein Brot.', ex: [['ich|*trinke|keinen Kaffee', 'I don’t drink coffee'], ['wir|*haben|keine Milch', 'We have no milk'], ['er|*isst|kein Brot', 'He doesn’t eat bread']] }
  ],
  sentences: [
    { en: 'I would like a coffee.', de: 'ich|*möchte|einen Kaffee', alt: ['einen Kaffee möchte ich'] },
    { en: 'On Monday I’m buying bread.', de: 'am Montag|*kaufe|ich|Brot', alt: ['ich kaufe am Montag Brot', 'ich kaufe Brot am Montag', 'Brot kaufe ich am Montag'] },
    { en: 'What would you like? (polite)', de: 'was|*möchten|Sie', end: '?' },
    { en: 'He is eating a piece of cake.', de: 'er|*isst|ein Stück Kuchen', alt: ['ein Stück Kuchen isst er'] },
    { en: 'I don’t drink milk.', de: 'ich|*trinke|keine Milch', alt: ['keine Milch trinke ich'] },
    { en: 'We would like to pay.', de: 'wir|*möchten|*bezahlen' },
    { en: 'Today I’m paying the bill.', de: 'heute|*bezahle|ich|die Rechnung', alt: ['ich bezahle heute die Rechnung', 'die Rechnung bezahle ich heute'] },
    { en: 'Do you like eating cheese? (to a friend)', de: '*isst|du|gern|Käse', end: '?', alt: ['isst du Käse gern'] }
  ],
  gaps: [
    { s: 'Ich möchte ___ Tee, bitte.', a: 'einen', o: ['ein', 'eine'], why: 'der Tee, so einen.' },
    { s: 'Sie isst ___ Suppe.', a: 'eine', o: ['einen', 'ein'], why: 'die Suppe, so eine.' },
    { s: 'Er kauft ___ Brot.', a: 'ein', o: ['einen', 'eine'], why: 'das Brot, so ein.' },
    { s: 'Wir haben ___ Käse.', a: 'keinen', o: ['kein', 'keine'], why: 'der Käse, so keinen.' },
    { s: 'Lena trinkt ___ Milch.', a: 'keine', o: ['keinen', 'kein'], why: 'die Milch, so keine.' },
    { s: 'Was ___ du?', a: 'möchtest', o: ['möchte', 'möchten'], why: 'du möchtest.' },
    { s: 'Paul ___ einen Apfel.', a: 'isst', o: ['esst', 'esse'], why: 'essen changes: ich esse, du isst, er isst.' },
    { s: 'Möchten Sie ___ Apfel?', a: 'einen', o: ['ein', 'eine'], why: 'der Apfel, so einen.' }
  ],
  dialog: { title: 'Order in a café', turns: [
    { de: 'Guten Tag! Was möchten Sie?', en: 'Hello! What would you like?' },
    { me: 'Ich möchte einen Kaffee, bitte.', en: 'I’d like a coffee, please.' },
    { de: 'Gern. Möchten Sie auch etwas essen?', en: 'Sure. Would you like something to eat too?' },
    { me: 'Ja, ein Stück Kuchen, bitte.', en: 'Yes, a piece of cake, please.' },
    { de: 'Hier, bitte. Guten Appetit!', en: 'Here you are. Enjoy!' },
    { me: 'Danke! Ich möchte bitte bezahlen.', en: 'Thanks! I’d like to pay, please.' },
    { de: 'Das macht sieben Euro fünfzig.', en: 'That’s seven euros fifty.' },
    { me: 'Acht Euro. Stimmt so!', en: 'Eight euros. Keep the change!' } ] },
  story: { title: 'Im Café', text: 'Es ist Samstag. Lena und Karim sind im Café. Karim nimmt die Karte. „Ich möchte einen Kaffee und ein Stück Kuchen“, sagt er. Lena trinkt keinen Kaffee. Sie nimmt einen Tee. Der Kellner kommt. „Zusammen oder getrennt?“, fragt er. „Zusammen, bitte“, sagt Lena. „Heute bezahle ich die Rechnung!“',
    q: [ { q: 'Was trinkt Lena?', en: 'What does Lena drink?', o: ['Kaffee', 'Tee', 'Wasser'], a: 1 }, { q: 'Was isst Karim?', en: 'What does Karim eat?', o: ['Kuchen', 'Brot', 'Suppe'], a: 0 }, { q: 'Wer bezahlt?', en: 'Who pays?', o: ['Karim', 'Der Kellner', 'Lena'], a: 2 } ] }
};
