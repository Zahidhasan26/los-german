export default {
  title: 'Clothes', de: 'Was ziehe ich an?', focus: 'Plural forms',
  words: `
die|Kleidung|-|clothes|Die Kleidung ist zu teuer.|The clothes are too expensive.
das|Hemd|Hemden|shirt|Das Hemd ist weiß.|The shirt is white.
die|Hose|Hosen|trousers|Die Hose ist zu lang.|The trousers are too long.
das|Kleid|Kleider|dress|Das Kleid ist schön.|The dress is beautiful.
der|Rock|Röcke|skirt|Der Rock ist kurz.|The skirt is short.
die|Jacke|Jacken|jacket|Ich brauche eine Jacke.|I need a jacket.
der|Mantel|Mäntel|coat|Der Mantel ist warm.|The coat is warm.
der|Schuh|Schuhe|shoe|Die Schuhe sind neu.|The shoes are new.
der|Pullover|Pullover|jumper|Der Pullover ist blau.|The jumper is blue.
die|Mütze|Mützen|hat, cap|Die Mütze ist rot.|The hat is red.
die|Tasche|Taschen|bag|Meine Tasche ist schwarz.|My bag is black.
die|Größe|Größen|size|Welche Größe haben Sie?|What size are you?
das|Geschäft|Geschäfte|shop|Das Geschäft ist geschlossen.|The shop is closed.
die|Farbe|Farben|colour|Die Farbe ist schön.|The colour is nice.
|tragen||to wear, to carry|Sie trägt eine Brille.|She wears glasses.
|kosten||to cost|Was kostet das Hemd?|How much is the shirt?
|brauchen||to need|Er braucht neue Schuhe.|He needs new shoes.
|teuer||expensive|Das ist mir zu teuer.|That's too expensive for me.
|billig||cheap|Die Mütze ist billig.|The hat is cheap.
|gefallen||to please, to like|Die Jacke gefällt mir.|I like the jacket.`,
  tips: [
    { title: 'Learn each word with its plural', text: 'German has several plural endings: -e, -n or -en, -er, -s, or none. Most die words take -n or -en. The article for every plural is die.', ex: [['der Schuh', 'die Schuhe'], ['die Jacke', 'die Jacken'], ['das Kleid', 'die Kleider'], ['der Pullover', 'die Pullover']] },
    { title: 'nicht or kein?', text: 'Use kein for a thing that would have ein or no article. Use nicht for everything else: it stands before a description.', ex: [['das|*ist|nicht|teuer', 'That’s not expensive'], ['ich|*brauche|keine Jacke', 'I don’t need a jacket']] }
  ],
  sentences: [
    { en: 'How much are the shoes?', de: 'was|*kosten|die Schuhe', end: '?' },
    { en: 'I need a new jacket.', de: 'ich|*brauche|eine neue Jacke', alt: ['eine neue Jacke brauche ich'] },
    { en: 'She is wearing a blue dress today.', de: 'sie|*trägt|heute|ein blaues Kleid', alt: ['heute trägt sie ein blaues Kleid', 'ein blaues Kleid trägt sie heute'] },
    { en: 'The trousers are too long.', de: 'die Hose|*ist|zu lang' },
    { en: 'That is not expensive.', de: 'das|*ist|nicht|teuer' },
    { en: 'I like the shoes.', de: 'die Schuhe|*gefallen|mir', alt: ['mir gefallen die Schuhe'] },
    { en: 'Do you have the jumper in size M? (polite)', de: '*haben|Sie|den Pullover|in Größe M', end: '?' },
    { en: 'I don’t need a coat.', de: 'ich|*brauche|keinen Mantel', alt: ['keinen Mantel brauche ich'] }
  ],
  gaps: [
    { s: 'ein Schuh, zwei ___', a: 'Schuhe', o: ['Schuhen', 'Schuhs'], why: 'der Schuh, die Schuhe.' },
    { s: 'ein Kleid, drei ___', a: 'Kleider', o: ['Kleids', 'Kleide'], why: 'das Kleid, die Kleider.' },
    { s: 'eine Jacke, zwei ___', a: 'Jacken', o: ['Jacke', 'Jackes'], why: 'die words that end in -e take -n.' },
    { s: '___ Hemden sind billig.', a: 'Die', o: ['Das', 'Der'], why: 'Every plural takes die.' },
    { s: 'Die Hose ist ___ teuer.', a: 'nicht', o: ['kein', 'keine'], why: 'teuer is a description, so nicht.' },
    { s: 'Ich habe ___ Mütze.', a: 'keine', o: ['nicht', 'keinen'], why: 'die Mütze is a thing, so keine.' },
    { s: 'Was ___ das Hemd?', a: 'kostet', o: ['kosten', 'kostest'], why: 'One shirt: das Hemd kostet.' },
    { s: 'Die Schuhe ___ mir.', a: 'gefallen', o: ['gefällt', 'gefalle'], why: 'Schuhe is plural, so gefallen.' }
  ],
  dialog: { title: 'Buy a jumper', turns: [
    { de: 'Guten Tag! Kann ich Ihnen helfen?', en: 'Hello! Can I help you?' },
    { me: 'Ja, ich suche einen Pullover.', en: 'Yes, I’m looking for a jumper.' },
    { de: 'Welche Größe haben Sie?', en: 'What size are you?' },
    { me: 'Ich habe Größe M.', en: 'I’m a size M.' },
    { de: 'Hier ist ein Pullover in Blau.', en: 'Here is a jumper in blue.' },
    { me: 'Der gefällt mir. Was kostet er?', en: 'I like it. How much is it?' },
    { de: 'Er kostet 35 Euro.', en: 'It costs 35 euros.' },
    { me: 'Gut, ich nehme ihn.', en: 'Good, I’ll take it.' } ] },
  story: { title: 'Die rote Mütze', lines: `
Es ist Winter, und Paul braucht eine Mütze.|It is winter, and Paul needs a hat.|এখন শীতকাল, আর পলের একটা টুপি দরকার।
Im Geschäft gefällt ihm eine rote Mütze.|In the shop he likes a red hat.|দোকানে একটা লাল টুপি তার পছন্দ হয়।
„Was kostet die Mütze?“, fragt er.|“How much is the hat?” he asks.|সে জিজ্ঞেস করে, “টুপিটার দাম কত?”
„Zwölf Euro“, sagt die Verkäuferin.|“Twelve euros,” says the shop assistant.|দোকানের বিক্রেতা বলেন, “বারো ইউরো।”
„Das ist nicht teuer.“|“That’s not expensive.”|“এটা দামি নয়।”
Paul kauft die Mütze und geht nach Hause.|Paul buys the hat and goes home.|পল টুপিটা কিনে বাড়ি যায়।
Da kommt seine Freundin Mia.|Then his friend Mia arrives.|তখন তার বান্ধবী মিয়া আসে।
Sie hat ein Geschenk für Paul.|She has a present for Paul.|সে পলের জন্য একটা উপহার এনেছে।
Er öffnet die Tasche und lacht.|He opens the bag and laughs.|সে ব্যাগটা খুলে হেসে ফেলে।
Es ist eine rote Mütze!|It is a red hat!|এটা একটা লাল টুপি!
Jetzt hat Paul zwei Mützen.|Now Paul has two hats.|এখন পলের দুটো টুপি।`,
    q: [ { q: 'Was braucht Paul?', en: 'What does Paul need?', o: ['Eine Tasche', 'Eine Mütze', 'Eine Jacke'], a: 1 }, { q: 'Was kostet die Mütze?', en: 'How much is the hat?', o: ['2 Euro', '10 Euro', '12 Euro'], a: 2 }, { q: 'Was ist in der Tasche?', en: 'What is in the bag?', o: ['Eine Mütze', 'Geld', 'Schuhe'], a: 0 } ] }
};
