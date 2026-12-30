// Which pages of the learner's own books go with each unit. Only titles and page numbers; no book content.
// offset: PDF page = printed page + offset.  match: words used to recognise the file name.
export const books = [
  { id: 'ws', name: 'Wortschatz A1', match: ['wortschatz'], offset: -1 },
  { id: 'ga', name: 'Grammatik A1', match: ['grammatik a1'], not: ['aktiv', 'intensivtrainer'], offset: -1 },
  { id: 'nn', name: 'Netzwerk neu A1', match: ['netzwerk'], offset: 1 },
  { id: 'gk', name: 'Grammatik Aktiv A1–B1', match: ['aktiv'], offset: -2 },
  { id: 'dl', name: 'Deutsch ganz leicht A1', match: ['ganz leicht'], offset: 1 }
];
// unit: [book id, printed page, what is there]
export const pages = {
  1: [['ws', 7, 'Person'], ['ga', 25, 'Verben: Präsens'], ['nn', 8, 'Guten Tag!'], ['gk', 10, 'Konjugation Präsens'], ['dl', 5, 'Lektion 1–2']],
  2: [['ws', 64, 'Zeit, Uhr, Woche'], ['ga', 60, 'Präpositionen: Zeit'], ['nn', 54, 'Alltag und Familie'], ['gk', 74, 'Temporale Präpositionen']],
  3: [['ws', 11, 'Familie und Freunde'], ['ga', 54, 'kein, mein, dein'], ['nn', 54, 'Alltag und Familie'], ['gk', 46, 'Possessivartikel'], ['dl', 57, 'Lektion 14']],
  4: [['ws', 34, 'Essen und Trinken'], ['ga', 51, 'Nominativ und Akkusativ'], ['nn', 44, 'Guten Appetit!'], ['gk', 42, 'Akkusativ'], ['dl', 53, 'Lektion 13']],
  5: [['ws', 45, 'Kommunikation, Freizeit'], ['ga', 34, 'Trennbare Verben'], ['nn', 64, 'Zeit mit Freunden'], ['gk', 14, 'Verben mit Vokalwechsel']],
  6: [['ws', 55, 'Arbeit und Beruf'], ['ga', 37, 'Modalverben'], ['nn', 80, 'Arbeitsalltag'], ['gk', 16, 'Modalverben'], ['dl', 45, 'Lektion 11–12']],
  7: [['ga', 49, 'Singular und Plural'], ['ga', 53, 'dieser, welcher'], ['gk', 36, 'Plural']],
  8: [['ws', 59, 'Wohnen'], ['ga', 63, 'Wechselpräpositionen'], ['nn', 100, 'Meine Wohnung'], ['gk', 80, 'Wo? Im Kino'], ['dl', 37, 'Lektion 9']],
  9: [['ws', 16, 'Körper, Gesundheit'], ['ga', 45, 'Imperativ'], ['nn', 90, 'Fit und gesund'], ['gk', 22, 'Imperativ']],
  10: [['ws', 69, 'Datum, Jahreszeiten, Wetter'], ['ga', 6, 'Aussagesätze'], ['gk', 30, 'Wörter im Satz']],
  11: [['ws', 25, 'Verkehr'], ['ws', 29, 'Reisen'], ['ga', 61, 'Präpositionen: Ort'], ['nn', 28, 'In Hamburg'], ['dl', 41, 'Lektion 10']],
  12: [['ws', 20, 'Post, Bank, Ämter, Polizei'], ['ga', 40, 'Perfekt'], ['ga', 44, 'war und hatte'], ['gk', 58, 'Ich war, ich hatte']]
};
