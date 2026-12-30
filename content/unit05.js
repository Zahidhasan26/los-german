export default {
  title: 'Daily routine', de: 'Mein Tag', focus: 'Regular and irregular verbs',
  words: `
der|Alltag|-|everyday life|Mein Alltag ist ruhig.|My everyday life is calm.
der|Bus|Busse|bus|Ich nehme den Bus.|I take the bus.
der|Supermarkt|Supermärkte|supermarket|Der Supermarkt ist um die Ecke.|The supermarket is round the corner.
der|Film|Filme|film|Der Film ist lang.|The film is long.
die|Schule|Schulen|school|Die Schule beginnt um acht.|School starts at eight.
die|Zeitung|Zeitungen|newspaper|Mein Vater liest die Zeitung.|My father reads the newspaper.
die|Pause|Pausen|break|Die Pause dauert zehn Minuten.|The break lasts ten minutes.
die|Musik|-|music|Ich höre gern Musik.|I like listening to music.
das|Buch|Bücher|book|Das Buch ist gut.|The book is good.
das|Mittagessen|Mittagessen|lunch|Das Mittagessen ist fertig.|Lunch is ready.
das|Hobby|Hobbys|hobby|Mein Hobby ist Kochen.|My hobby is cooking.
|aufstehen||to get up|Ich stehe um sieben auf.|I get up at seven.
|einkaufen||to shop|Wir kaufen am Samstag ein.|We go shopping on Saturday.
|fernsehen||to watch TV|Er sieht am Abend fern.|He watches TV in the evening.
|schlafen||to sleep|Das Kind schläft schon.|The child is already asleep.
|lesen||to read|Liest du gern?|Do you like reading?
|fahren||to go, to drive|Sie fährt nach Hause.|She is driving home.
|kochen||to cook|Heute koche ich.|I'm cooking today.
|müde||tired|Ich bin sehr müde.|I am very tired.
|immer||always|Er kommt immer spät.|He always comes late.`,
  tips: [
    { title: 'Some verbs change their vowel', text: 'This only happens with du and with er, sie, es. e turns into i or ie, and a turns into ä.', ex: [['du|*liest', 'lesen'], ['er|*schläft', 'schlafen'], ['sie|*fährt', 'fahren'], ['du|*nimmst', 'nehmen']] },
    { title: 'Some verbs split in two', text: 'aufstehen, einkaufen and fernsehen split. The main part stays in place 2 and the small part goes to the very end.', ex: [['ich|*stehe|um sieben|*auf', 'I get up at seven'], ['wir|*kaufen|heute|*ein', 'We’re shopping today']] }
  ],
  sentences: [
    { en: 'He reads the newspaper.', de: 'er|*liest|die Zeitung', alt: ['die Zeitung liest er'] },
    { en: 'My sister always sleeps long.', de: 'meine Schwester|*schläft|immer|lange' },
    { en: 'Do you take the bus? (to a friend)', de: '*nimmst|du|den Bus', end: '?' },
    { en: 'After school I listen to music.', de: 'nach der Schule|*höre|ich|Musik', alt: ['ich höre nach der Schule Musik', 'ich höre Musik nach der Schule', 'Musik höre ich nach der Schule'] },
    { en: 'I get up at seven.', de: 'ich|*stehe|um sieben|*auf', alt: ['um sieben stehe ich auf'] },
    { en: 'We go shopping on Saturday.', de: 'wir|*kaufen|am Samstag|*ein', alt: ['am Samstag kaufen wir ein'] },
    { en: 'When do you get up? (to a friend)', de: 'wann|*stehst|du|*auf', end: '?' },
    { en: 'In the evening he watches TV.', de: 'am Abend|*sieht|er|*fern', alt: ['er sieht am Abend fern'] }
  ],
  gaps: [
    { s: 'Emma ___ ein Buch.', a: 'liest', o: ['lest', 'lese'], why: 'lesen: sie liest.' },
    { s: 'Der Bus ___ um acht Uhr.', a: 'fährt', o: ['fahrt', 'fahre'], why: 'fahren: er fährt.' },
    { s: 'Wie lange ___ du?', a: 'schläfst', o: ['schlafst', 'schlaft'], why: 'schlafen: du schläfst.' },
    { s: 'Ich stehe um sechs Uhr ___.', a: 'auf', o: ['ein', 'an'], why: 'aufstehen: auf goes to the end.' },
    { s: 'Wir kaufen im Supermarkt ___.', a: 'ein', o: ['auf', 'fern'], why: 'einkaufen: ein goes to the end.' },
    { s: 'Paul ___ den Bus.', a: 'nimmt', o: ['nehmt', 'nehme'], why: 'nehmen: er nimmt.' },
    { s: 'Am Abend ___ Mia fern.', a: 'sieht', o: ['seht', 'sehe'], why: 'fernsehen: sie sieht fern.' },
    { s: 'Ihr ___ sehr gut!', a: 'kocht', o: ['kochst', 'kochen'], why: 'ihr takes the ending -t.' }
  ],
  dialog: { title: 'Talk about your day', turns: [
    { de: 'Wann stehst du auf?', en: 'When do you get up?' },
    { me: 'Ich stehe um sieben Uhr auf.', en: 'I get up at seven.' },
    { de: 'Oh, früh! Und was machst du dann?', en: 'Oh, early! And what do you do then?' },
    { me: 'Ich frühstücke und fahre zur Arbeit.', en: 'I have breakfast and go to work.' },
    { de: 'Was machst du am Abend?', en: 'What do you do in the evening?' },
    { me: 'Am Abend koche ich und lese ein Buch.', en: 'In the evening I cook and read a book.' },
    { de: 'Siehst du auch fern?', en: 'Do you watch TV too?' },
    { me: 'Nein, ich sehe nicht gern fern.', en: 'No, I don’t like watching TV.' } ] },
  story: { title: 'Ein Tag ohne Handy', text: 'Tom steht jeden Tag um sieben Uhr auf. Er nimmt sein Handy und liest Nachrichten. Aber heute ist das Handy kaputt! Tom frühstückt langsam und hört Musik im Radio. Im Bus liest er ein Buch. In der Pause spricht er mit Anna. Sie ist neu in der Firma. Am Abend kochen sie zusammen Suppe. Um elf Uhr geht Tom ins Bett. „Das Handy ist kaputt“, denkt er, „aber der Tag war schön.“',
    q: [ { q: 'Was macht Tom im Bus?', en: 'What does Tom do on the bus?', o: ['Er schläft.', 'Er liest.', 'Er hört Musik.'], a: 1 }, { q: 'Wer ist Anna?', en: 'Who is Anna?', o: ['Toms Schwester', 'Eine Ärztin', 'Eine neue Kollegin'], a: 2 }, { q: 'Was kochen Tom und Anna?', en: 'What do Tom and Anna cook?', o: ['Suppe', 'Eier', 'Kaffee'], a: 0 } ] }
};
