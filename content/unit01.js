// Word lines:  article | word | plural | English | example | example in English
// Leave the article empty for verbs and other words. Plural "-" means no plural, "=" means the word is only plural.
// Sentences:   parts split by |, the verb starts with *. "alt" lists other correct orders.
export default {
  title: 'Greetings', de: 'Hallo!', focus: 'Pronouns, sein, heißen',
  words: `
der|Name|Namen|name|Mein Name ist Amir.|My name is Amir.
der|Vorname|Vornamen|first name|Wie ist Ihr Vorname?|What is your first name?
der|Familienname|Familiennamen|surname|Mein Familienname ist Klein.|My surname is Klein.
die|Frau|Frauen|woman, Ms|Das ist Frau Klein.|This is Ms Klein.
der|Mann|Männer|man|Der Mann heißt Paul.|The man is called Paul.
das|Land|Länder|country|Das Land ist sehr schön.|The country is very beautiful.
die|Stadt|Städte|city|Köln ist eine große Stadt.|Cologne is a big city.
die|Sprache|Sprachen|language|Deutsch ist eine schöne Sprache.|German is a beautiful language.
die|Adresse|Adressen|address|Hier ist meine Adresse.|Here is my address.
die|Straße|Straßen|street|Die Straße heißt Gartenweg.|The street is called Gartenweg.
|heißen||to be called|Ich heiße Lena.|My name is Lena.
|kommen||to come|Ich komme aus Wien.|I come from Vienna.
|wohnen||to live|Wir wohnen in Berlin.|We live in Berlin.
|sprechen||to speak|Sie spricht Deutsch und Englisch.|She speaks German and English.
|lernen||to learn|Ich lerne Deutsch.|I am learning German.
|danke||thank you|Danke, gut!|Fine, thanks!
|bitte||please, you're welcome|Noch einmal, bitte.|Once more, please.
|neu||new|Ich bin neu hier.|I am new here.
|woher||where from|Woher kommst du?|Where do you come from?
|wer||who|Wer ist das?|Who is that?`,
  tips: [
    { title: 'The verb changes with the person', text: 'Take off -en and add a new ending: ich -e, du -st, er and sie -t, wir -en, ihr -t, sie and Sie -en.', ex: [['ich|*komme', 'I come'], ['du|*kommst', 'you come'], ['er|*kommt', 'he comes'], ['wir|*kommen', 'we come']] },
    { title: 'sein means “to be”', text: 'This verb is irregular, so learn it by heart. Use du with friends and Sie with adults you don’t know.', ex: [['ich|*bin', 'I am'], ['du|*bist', 'you are'], ['er|*ist', 'he is'], ['Sie|*sind', 'you are (polite)']] }
  ],
  sentences: [
    { en: 'My name is Lena.', de: 'ich|*heiße|Lena' },
    { en: 'I come from Austria.', de: 'ich|*komme|aus Österreich', alt: ['aus Österreich komme ich'] },
    { en: 'What’s your name? (polite)', de: 'wie|*heißen|Sie', end: '?' },
    { en: 'Where do you come from? (to a friend)', de: 'woher|*kommst|du', end: '?' },
    { en: 'We live in Berlin now.', de: 'wir|*wohnen|jetzt|in Berlin', alt: ['jetzt wohnen wir in Berlin', 'in Berlin wohnen wir jetzt'] },
    { en: 'Do you speak German? (polite)', de: '*sprechen|Sie|Deutsch', end: '?' },
    { en: 'He is new here.', de: 'er|*ist|neu|hier', alt: ['er ist hier neu', 'hier ist er neu'] },
    { en: 'This is Mr Klein.', de: 'das|*ist|Herr Klein' }
  ],
  gaps: [
    { s: 'Ich ___ aus Köln.', a: 'komme', o: ['kommst', 'kommt'], why: 'ich takes the ending -e.' },
    { s: 'Wo ___ du?', a: 'wohnst', o: ['wohne', 'wohnen'], why: 'du takes the ending -st.' },
    { s: 'Er ___ Paul.', a: 'heißt', o: ['heiße', 'heißen'], why: 'er takes the ending -t.' },
    { s: 'Wir ___ Deutsch.', a: 'lernen', o: ['lernt', 'lerne'], why: 'wir takes the ending -en.' },
    { s: 'Ich ___ neu hier.', a: 'bin', o: ['ist', 'bist'], why: 'sein: ich bin.' },
    { s: '___ Sie Frau Klein?', a: 'Sind', o: ['Bist', 'Ist'], why: 'Polite Sie goes with sind.' },
    { s: '___ du aus Wien?', a: 'Bist', o: ['Bin', 'Sind'], why: 'sein: du bist.' },
    { s: 'Lena und Paul ___ in Berlin.', a: 'sind', o: ['ist', 'bist'], why: 'Two people means sie, so sind.' }
  ],
  dialog: { title: 'Meet a new neighbour', turns: [
    { de: 'Hallo! Ich bin Jana. Und wie heißt du?', en: 'Hi! I’m Jana. And what’s your name?' },
    { me: 'Hallo! Ich heiße Amir.', en: 'Hi! My name is Amir.' },
    { de: 'Freut mich! Woher kommst du?', en: 'Nice to meet you! Where are you from?' },
    { me: 'Ich komme aus Marokko.', en: 'I come from Morocco.' },
    { de: 'Und welche Sprachen sprichst du?', en: 'And which languages do you speak?' },
    { me: 'Ich spreche Arabisch und ein bisschen Deutsch.', en: 'I speak Arabic and a little German.' },
    { de: 'Super! Bis bald!', en: 'Great! See you soon!' },
    { me: 'Tschüss! Bis bald!', en: 'Bye! See you soon!' } ] },
  story: { title: 'Neu im Haus', text: 'Amir ist neu in Berlin. Er wohnt jetzt in der Gartenstraße. Heute trifft er eine Frau im Haus. „Guten Tag! Ich heiße Jana Klein“, sagt sie. „Und wie heißen Sie?“ „Mein Name ist Amir Saidi. Ich komme aus Marokko.“ „Ah, schön! Sprechen Sie Französisch?“ „Ja, und Arabisch. Deutsch lerne ich jetzt.“ „Sie sprechen schon gut!“, sagt Jana. Amir ist glücklich.',
    q: [ { q: 'Wo wohnt Amir jetzt?', en: 'Where does Amir live now?', o: ['In Berlin', 'In Marokko', 'In Köln'], a: 0 }, { q: 'Wie heißt die Frau?', en: 'What is the woman’s name?', o: ['Lena Saidi', 'Jana Klein', 'Jana Berlin'], a: 1 }, { q: 'Was lernt Amir?', en: 'What is Amir learning?', o: ['Arabisch', 'Französisch', 'Deutsch'], a: 2 } ] }
};
