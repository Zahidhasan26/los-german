# Los! Learn German

A German course from A1 to B2 with English and Bangla help. A plain website: no build tools, no server, no account.

## Put it online

**Vercel:** on vercel.com choose Add New > Project, import the Git repository (or drag this folder in), framework "Other", no build command, output folder left empty. Deploy.

**GitHub Pages:** upload these files to a repository, then Settings > Pages > Deploy from a branch > main, folder `/ (root)`.

Do not add the textbook PDFs to the repository. Anyone with the link could download them. Each learner opens their own PDFs in the app under Stories; the files stay on their device.

To try it on a computer: run `python3 -m http.server` in this folder and open http://localhost:8000.

## Change the content

| What | File |
|---|---|
| Unit 1 to 12: words, tips, sentences, talk, story | `content/unit01.js` … |
| Bangla for each unit | `content/bn/unit01.js` … (same order as the unit file) |
| A2, B1, B2 lessons (units 13 to 39) | `content/a2.js`, `b1.js`, `b2.js` |
| Extra words by topic, A1 | `content/wordbank.js`, `wordbank2.js` |
| Extra words by topic, A2 to B2 | `content/a2words.js`, `b1words.js`, `b2words.js` |
| Verb forms | `content/verbs.js` |
| Extra grammar | `content/grammar.js` |
| Alphabet, sounds, numbers, phrases | `content/basics.js` |
| The longer book | `content/book1.js` |
| Meanings when a story word is tapped | `content/glossary.js` |
| Practice exams | `content/exam.js` (A1), `examA2.js`, `examB1.js`, `examB2.js` |
| Level plan, and which levels are open (`ready: true`) | `content/levels.js` |
| Which textbook page goes with which unit | `content/mybooks.js` |

After a change run `node validate.mjs` (finds missing translations and mistakes) and `node build.mjs` (so installed apps get the new version).

New or changed text has no recorded voice until it is recorded again. Until then the device's own voice reads it. Recordings are in `audio/`, one file per unit and language, with `audio/index.json` saying where each sentence is.

## Progress and a database later

Progress is saved in the browser (`js/store.js`). To use a database such as Firebase, replace the small `adapter` object at the top of that file.

## Credits

Single German words: recordings from Wikimedia Commons, trimmed, levelled and joined; every speaker, licence and source file is listed in `content/recordings.json` and on the app's credits page. Changed recordings are shared under the same licences (mostly CC BY-SA). Voices: ElevenLabs "Lea" (the alphabet, short phrases and about 600 words without a real recording), Supertonic 3 (German sentences; model by Supertone Inc., OpenRAIL-M), Piper "Thorsten" (German letters and a few words, CC0), Piper "LJSpeech" (English, public domain), Coqui VITS Bangla female by mobassir94 (Apache 2.0). Fonts: Inter, Jost, Noto Sans Bengali (SIL Open Font License). PDF viewer: PDF.js by Mozilla (Apache 2.0). Lessons, stories and the practice exams are original. The exams copy the format of the Goethe certificates and are not official Goethe-Institut exams.
