export default {
  title: 'খাবার ও পানীয়',
  can: ['I can order food and drinks.|আমি খাবার ও পানীয় অর্ডার করতে পারি।', 'I can say what I like and don’t like to eat.|আমি কী খেতে পছন্দ করি আর করি না তা বলতে পারি।', 'I can ask for the bill and pay.|আমি বিল চাইতে ও দাম দিতে পারি।'],
  words: `
কফি|আমি একটা কফি খাচ্ছি।
চা|চা-টা গরম।
কেক|কেকটা খেতে ভালো।
আপেল|আমি একটা আপেল খাচ্ছি।
পনির|পনিরটা সুইজারল্যান্ড থেকে আসে।
ওয়েটার|ওয়েটার মেনু নিয়ে আসে।
বিল|বিলটা দিন, প্লিজ!
মেনু, কার্ড|মেনুটা দিন, প্লিজ।
দুধ|দুধ ফ্রিজে আছে।
স্যুপ|স্যুপটা বেশি নোনতা।
বোতল|এক বোতল পানি দিন, প্লিজ।
পানি|আমি একটা পানি চাই।
রুটি|রুটিটা তাজা।
ডিম|আমি একটা ডিম খাচ্ছি।
টুকরা|এক টুকরা কেক দিন, প্লিজ।
সকালের নাশতা|নাশতা আটটায়।
খাওয়া|তুমি কী খেতে পছন্দ করো?
পান করা|আপনি কী খাবেন (পান করবেন)?
দাম দেওয়া|আমরা দাম দিতে চাই।
সুস্বাদু|স্যুপটা দারুণ মজা!`,
  tips: [
    { title: 'der শব্দে ein হয়ে যায় einen', text: 'যখন কিছু চান, আপনার কাছে থাকে, খান বা পান করেন, তখন এটা হয়। শুধু der শব্দ বদলায়। die ও das শব্দ একই থাকে।', ex: 'আমি একটা কফি চাই|আমি একটা স্যুপ চাই|আমি একটা পানি চাই' },
    { title: 'কোনো জিনিস “নেই” বোঝাতে kein', text: 'kein চলে ein-এর মতোই: keinen Kaffee, keine Milch, kein Brot।', ex: 'আমি কফি খাই না|আমাদের দুধ নেই|সে রুটি খায় না' } ],
  sentences: `
আমি একটা কফি চাই।
সোমবার আমি রুটি কিনব।
আপনি কী চান?
সে এক টুকরা কেক খাচ্ছে।
আমি দুধ খাই না।
আমরা দাম দিতে চাই।
আজ আমি বিল দিচ্ছি।
তুমি কি পনির খেতে পছন্দ করো?`,
  whys: `
der Tee, তাই einen।
die Suppe, তাই eine।
das Brot, তাই ein।
der Käse, তাই keinen।
die Milch, তাই keine।
du-এর সঙ্গে möchtest।
essen বদলে যায়: ich esse, du isst, er isst।
der Apfel, তাই einen।`,
  dialogTitle: 'ক্যাফেতে অর্ডার করা',
  turns: `
শুভ দিন! আপনি কী চান?
আমি একটা কফি চাই, প্লিজ।
নিশ্চয়ই। আপনি কি কিছু খেতেও চান?
হ্যাঁ, এক টুকরা কেক দিন, প্লিজ।
এই নিন। মজা করে খান!
ধন্যবাদ! আমি দাম দিতে চাই।
সাত ইউরো পঞ্চাশ সেন্ট হয়েছে।
আট ইউরো নিন। বাকিটা রেখে দিন!`,
  story: `
Es ist Samstag.|It is Saturday.|আজ শনিবার।
Lena und Karim sind im Café.|Lena and Karim are in the café.|লেনা আর করিম ক্যাফেতে আছে।
Karim nimmt die Karte.|Karim takes the menu.|করিম মেনুটা নেয়।
„Ich möchte einen Kaffee und ein Stück Kuchen“, sagt er.|“I’d like a coffee and a piece of cake,” he says.|সে বলে, “আমি একটা কফি আর এক টুকরা কেক চাই।”
Lena trinkt keinen Kaffee.|Lena doesn’t drink coffee.|লেনা কফি খায় না।
Sie nimmt einen Tee.|She has a tea.|সে একটা চা নেয়।
Der Kellner kommt.|The waiter comes.|ওয়েটার আসে।
„Zusammen oder getrennt?“, fragt er.|“Together or separately?” he asks.|সে জিজ্ঞেস করে, “একসঙ্গে নাকি আলাদা?”
„Zusammen, bitte“, sagt Lena.|“Together, please,” says Lena.|লেনা বলে, “একসঙ্গে, প্লিজ।”
„Heute bezahle ich die Rechnung!“|“I’m paying the bill today!”|“আজ বিল আমি দেব!”`,
  q: ['লেনা কী পান করে?', 'করিম কী খায়?', 'দাম কে দেয়?']
};
