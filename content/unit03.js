export default {
  title: 'Family and friends', de: 'Meine Familie', focus: 'mein, dein, sein, ihr',
  words: `
die|Familie|Familien|family|Meine Familie ist groß.|My family is big.
die|Mutter|Mütter|mother|Meine Mutter heißt Anna.|My mother is called Anna.
der|Vater|Väter|father|Mein Vater arbeitet viel.|My father works a lot.
die|Eltern|=|parents|Meine Eltern wohnen in Bonn.|My parents live in Bonn.
der|Bruder|Brüder|brother|Hast du einen Bruder?|Do you have a brother?
die|Schwester|Schwestern|sister|Meine Schwester ist zehn.|My sister is ten.
das|Kind|Kinder|child|Das Kind spielt.|The child is playing.
der|Sohn|Söhne|son|Ihr Sohn ist drei Jahre alt.|Her son is three years old.
die|Tochter|Töchter|daughter|Seine Tochter heißt Emma.|His daughter is called Emma.
das|Mädchen|Mädchen|girl|Das Mädchen liest.|The girl is reading.
der|Junge|Jungen|boy|Der Junge ist mein Bruder.|The boy is my brother.
der|Freund|Freunde|friend (male)|Mein Freund kommt heute.|My friend is coming today.
die|Freundin|Freundinnen|friend (female)|Meine Freundin wohnt hier.|My friend lives here.
die|Großmutter|Großmütter|grandmother|Meine Großmutter ist 80.|My grandmother is 80.
der|Großvater|Großväter|grandfather|Mein Großvater kocht gern.|My grandfather likes cooking.
|verheiratet||married|Sind Sie verheiratet?|Are you married?
|ledig||single|Nein, ich bin ledig.|No, I'm single.
|alt||old|Wie alt bist du?|How old are you?
|jung||young|Meine Tante ist noch jung.|My aunt is still young.
|haben||to have|Ich habe zwei Brüder.|I have two brothers.`,
  tips: [
    { title: 'mein or meine?', text: 'Use mein with der and das words. Use meine with die words and with every plural. The same goes for dein, sein and ihr.', ex: [['mein|Vater', 'my father'], ['mein|Kind', 'my child'], ['meine|Mutter', 'my mother'], ['meine|Eltern', 'my parents']] },
    { title: 'sein is “his”, ihr is “her”', text: 'First ask who owns it: a man takes sein, a woman takes ihr. Then add -e for die words. Ihr with a capital letter is the polite “your”.', ex: [['sein|Sohn', 'his son'], ['seine|Tochter', 'his daughter'], ['ihr|Sohn', 'her son'], ['ihre|Tochter', 'her daughter']] }
  ],
  sentences: [
    { en: 'My sister lives in Hamburg.', de: 'meine Schwester|*wohnt|in Hamburg', alt: ['in Hamburg wohnt meine Schwester'] },
    { en: 'How old is your brother?', de: 'wie alt|*ist|dein Bruder', end: '?' },
    { en: 'His father is a teacher.', de: 'sein Vater|*ist|Lehrer' },
    { en: 'Do you have children? (polite)', de: '*haben|Sie|Kinder', end: '?' },
    { en: 'Her parents come tomorrow.', de: 'ihre Eltern|*kommen|morgen', alt: ['morgen kommen ihre Eltern'] },
    { en: 'I have a brother and a sister.', de: 'ich|*habe|einen Bruder|und|eine Schwester', alt: ['einen Bruder und eine Schwester habe ich'] },
    { en: 'My friend is not married.', de: 'mein Freund|*ist|nicht|verheiratet' },
    { en: 'Today my grandmother is cooking.', de: 'heute|*kocht|meine Großmutter', alt: ['meine Großmutter kocht heute'] }
  ],
  gaps: [
    { s: 'Das ist ___ Mutter. (my)', a: 'meine', o: ['mein', 'meinen'], why: 'die Mutter, so meine.' },
    { s: 'Wie heißt ___ Bruder? (your)', a: 'dein', o: ['deine', 'deinen'], why: 'der Bruder, so dein.' },
    { s: 'Paul und ___ Tochter sind da. (his)', a: 'seine', o: ['ihre', 'sein'], why: 'Paul is a man, so sein-. die Tochter adds -e.' },
    { s: 'Anna und ___ Sohn sind da. (her)', a: 'ihr', o: ['sein', 'ihre'], why: 'Anna is a woman, so ihr. der Sohn adds nothing.' },
    { s: '___ Eltern wohnen in Bonn. (my)', a: 'Meine', o: ['Mein', 'Meinen'], why: 'Every plural takes -e.' },
    { s: 'Ich ___ zwei Schwestern.', a: 'habe', o: ['bin', 'hat'], why: 'haben: ich habe.' },
    { s: 'Mein Bruder ___ drei Kinder.', a: 'hat', o: ['habt', 'haben'], why: 'haben: er hat.' },
    { s: 'Ist das ___ Kind? (your)', a: 'dein', o: ['deine', 'dich'], why: 'das Kind, so dein.' }
  ],
  dialog: { title: 'Show a family photo', turns: [
    { de: 'Ein schönes Foto! Wer ist das?', en: 'A nice photo! Who is that?' },
    { me: 'Das ist meine Familie.', en: 'That is my family.' },
    { de: 'Und wer ist die Frau hier?', en: 'And who is the woman here?' },
    { me: 'Das ist meine Schwester. Sie heißt Sara.', en: 'That is my sister. Her name is Sara.' },
    { de: 'Ist sie verheiratet?', en: 'Is she married?' },
    { me: 'Ja, sie hat zwei Kinder.', en: 'Yes, she has two children.' },
    { de: 'Und hast du auch Kinder?', en: 'And do you have children too?' },
    { me: 'Nein, ich habe keine Kinder.', en: 'No, I don’t have children.' } ] },
  story: { title: 'Das Foto', text: 'Lena zeigt Karim ein Foto. „Das ist meine Familie“, sagt sie. „Links ist mein Vater. Er heißt Jan und ist Koch. Meine Mutter heißt Eva. Sie ist Ärztin.“ „Und das Mädchen?“, fragt Karim. „Das ist meine Schwester Lisa. Sie ist zwölf Jahre alt.“ „Wer ist der Mann mit dem Hund?“ „Mein Großvater. Er ist schon achtzig, aber er geht jeden Tag mit dem Hund spazieren.“ „Und wo bist du?“ Lena lacht. „Ich mache das Foto!“',
    q: [ { q: 'Was ist Lenas Mutter von Beruf?', en: 'What is Lena’s mother’s job?', o: ['Köchin', 'Ärztin', 'Lehrerin'], a: 1 }, { q: 'Wie alt ist Lisa?', en: 'How old is Lisa?', o: ['Zwei', 'Zwanzig', 'Zwölf'], a: 2 }, { q: 'Wer macht das Foto?', en: 'Who is taking the photo?', o: ['Lena', 'Karim', 'Der Großvater'], a: 0 } ] }
};
