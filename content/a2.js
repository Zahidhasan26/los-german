// Level A2: 9 units. Format, fields separated by " ~ ":
// w: article|word|plural|English|Bangla|example|English|Bangla     s: German chunks (| between chunks, * before the verb) ~ English ~ Bangla ~ other correct orders
// g: gap sentence ~ answer ~ wrong ~ wrong ~ why ~ why in Bangla    d: + marks the learner's lines    q: question ~ English ~ Bangla ~ options ~ number of the right one (0-2)
export default [
{ t:'My life so far|আমার জীবনের গল্প', de:'Mein Leben bisher', focus:'Perfekt and simple past',
  can:['I can talk about important moments in my life.|আমি জীবনের গুরুত্বপূর্ণ মুহূর্তের কথা বলতে পারি।','I can say when and where something happened.|কখন ও কোথায় কিছু ঘটেছিল তা বলতে পারি।','I can ask others about their past.|অন্যদের অতীত সম্পর্কে জিজ্ঞেস করতে পারি।'],
  w:`
die|Kindheit|-|childhood|শৈশব|Meine Kindheit war schön.|My childhood was happy.|আমার শৈশব সুন্দর ছিল।
die|Jugend|-|youth|তারুণ্য|In meiner Jugend habe ich viel Sport gemacht.|In my youth I did a lot of sport.|তরুণ বয়সে আমি অনেক খেলাধুলা করেছি।
die|Erinnerung|Erinnerungen|memory|স্মৃতি|Das ist eine schöne Erinnerung.|That is a lovely memory.|এটি একটি সুন্দর স্মৃতি।
das|Ereignis|Ereignisse|event|ঘটনা|Die Hochzeit war ein großes Ereignis.|The wedding was a big event.|বিয়েটা একটা বড় ঘটনা ছিল।
der|Geburtsname|Geburtsnamen|birth name|জন্মসূত্রে পাওয়া নাম|Ihr Geburtsname ist Meier.|Her birth name is Meier.|তার জন্মগত নাম মায়ার।
die|Geburt|Geburten|birth|জন্ম|Die Geburt unserer Tochter war im Mai.|Our daughter was born in May.|আমাদের মেয়ের জন্ম মে মাসে।
der|Abschied|Abschiede|goodbye, farewell|বিদায়|Der Abschied war schwer.|Saying goodbye was hard.|বিদায় নেওয়া কঠিন ছিল।
die|Generation|Generationen|generation|প্রজন্ম|In diesem Haus wohnen drei Generationen.|Three generations live in this house.|এই বাড়িতে তিন প্রজন্ম থাকে।
das|Schicksal|Schicksale|fate|ভাগ্য, নিয়তি|Das war Schicksal.|That was fate.|এটা নিয়তি ছিল।
die|Entscheidung|Entscheidungen|decision|সিদ্ধান্ত|Das war eine gute Entscheidung.|That was a good decision.|এটা ভালো সিদ্ধান্ত ছিল।
|aufwachsen||to grow up|বেড়ে ওঠা|Ich bin auf dem Land aufgewachsen.|I grew up in the country.|আমি গ্রামে বড় হয়েছি।
|passieren||to happen|ঘটা|Was ist passiert?|What happened?|কী হয়েছে?
|verlassen||to leave|ছেড়ে যাওয়া|Er hat seine Heimat verlassen.|He left his home country.|সে তার দেশ ছেড়েছে।
|erleben||to experience|অভিজ্ঞতা হওয়া|Wir haben viel erlebt.|We have experienced a lot.|আমাদের অনেক অভিজ্ঞতা হয়েছে।
|sich erinnern||to remember|মনে পড়া|Ich erinnere mich gut an die Schule.|I remember school well.|স্কুলের কথা আমার ভালোই মনে আছে।
|sich verlieben||to fall in love|প্রেমে পড়া|Sie haben sich im Urlaub verliebt.|They fell in love on holiday.|ছুটিতে তারা প্রেমে পড়েছে।
|damals||back then|তখন, সেই সময়ে|Damals hatte ich kein Handy.|Back then I had no mobile phone.|তখন আমার মোবাইল ছিল না।
|früher||in the past|আগে, অতীতে|Früher haben wir in Köln gewohnt.|We used to live in Cologne.|আগে আমরা কোলনে থাকতাম।
|plötzlich||suddenly|হঠাৎ|Plötzlich war es dunkel.|Suddenly it was dark.|হঠাৎ অন্ধকার হয়ে গেল।
|endlich||finally, at last|অবশেষে|Endlich bist du da!|You are here at last!|অবশেষে তুমি এলে!`,
  tips:[
  { t:'Perfekt of verbs without ge-|ge- ছাড়া Perfekt', x:'Verbs that start with be-, er-, ver-, ent-, ge- or zer-, and verbs ending in -ieren, take no extra ge-: verkaufen, verkauft; studieren, studiert.|যেসব ক্রিয়া be-, er-, ver-, ent-, ge- বা zer- দিয়ে শুরু, আর যেগুলো -ieren দিয়ে শেষ, সেগুলোতে বাড়তি ge- বসে না: verkaufen, verkauft; studieren, studiert।', ex:['ich|*habe|in Berlin|*studiert ~ I studied in Berlin ~ আমি বার্লিনে পড়েছি','wir|*haben|viel|*erlebt ~ We have experienced a lot ~ আমাদের অনেক অভিজ্ঞতা হয়েছে'] },
  { t:'als: when in the past|als: অতীতে “যখন”', x:'For one time or period in the past, say als. The verb goes to the end of that part. After the comma the main verb comes first.|অতীতের একটি সময় বা পর্বের জন্য als বলুন। সেই অংশে ক্রিয়া শেষে যায়। কমার পরে মূল ক্রিয়া সবার আগে আসে।', ex:['als ich ein Kind|*war,|*hatte|ich einen Hund ~ When I was a child, I had a dog ~ ছোটবেলায় আমার একটা কুকুর ছিল'] } ],
  s:`
ich|*bin|in einem Dorf|*aufgewachsen. ~ I grew up in a village. ~ আমি একটা গ্রামে বড় হয়েছি। ~ in einem Dorf bin ich aufgewachsen
was|*ist|gestern|*passiert? ~ What happened yesterday? ~ গতকাল কী হয়েছিল?
sie|*hat|in München|*studiert. ~ She studied in Munich. ~ সে মিউনিখে পড়েছে। ~ in München hat sie studiert
wir|*haben|unser altes Auto|*verkauft. ~ We sold our old car. ~ আমরা আমাদের পুরোনো গাড়িটা বিক্রি করেছি। ~ unser altes Auto haben wir verkauft
als ich klein|*war,|*wohnten|wir|in Köln. ~ When I was little, we lived in Cologne. ~ আমি যখন ছোট ছিলাম, আমরা কোলনে থাকতাম।
früher|*hatte|ich|lange Haare. ~ I used to have long hair. ~ আগে আমার লম্বা চুল ছিল। ~ ich hatte früher lange Haare
wann|*habt|ihr|euch|*kennengelernt? ~ When did you two meet? ~ তোমাদের কবে পরিচয় হয়েছে?
er|*hat|mit 25 Jahren|*geheiratet. ~ He got married at 25. ~ সে ২৫ বছর বয়সে বিয়ে করেছে। ~ mit 25 Jahren hat er geheiratet`,
  g:`
Ich habe zwei Jahre in Wien ___. ~ studiert ~ gestudiert ~ studieren ~ Verbs ending in -ieren take no ge-. ~ -ieren দিয়ে শেষ ক্রিয়ায় ge- বসে না।
Er hat sein Fahrrad ___. ~ verkauft ~ geverkauft ~ verkaufen ~ ver- verbs take no ge-. ~ ver- যুক্ত ক্রিয়ায় ge- বসে না।
Wir ___ in Hamburg aufgewachsen. ~ sind ~ haben ~ seid ~ aufwachsen is a change, so it takes sein. ~ aufwachsen একটি পরিবর্তন, তাই sein বসে।
Was ist gestern ___? ~ passiert ~ gepassiert ~ passieren ~ passieren ends in -ieren, so no ge-. ~ passieren-এর শেষে -ieren, তাই ge- নেই।
___ ich ein Kind war, hatte ich einen Hund. ~ Als ~ Wenn ~ Wann ~ One period in the past: als. ~ অতীতের একটি পর্ব: als।
Als ich zehn Jahre alt ___, sind wir umgezogen. ~ war ~ bin ~ hatte ~ Age in the past: ich war zehn Jahre alt. ~ অতীতের বয়স: ich war zehn Jahre alt।
Früher ___ wir kein Auto. ~ hatten ~ haben ~ waren ~ früher needs the past: wir hatten. ~ früher থাকলে অতীত কাল: wir hatten।
Sie hat ihren Mann im Kurs ___. ~ kennengelernt ~ gekennenlernt ~ kennenlernen ~ In split verbs -ge- goes in the middle. ~ ভাগ হওয়া ক্রিয়ায় -ge- মাঝখানে বসে।`,
  d:['Talk about the past|অতীতের কথা বলা',`
Wo bist du aufgewachsen? ~ Where did you grow up? ~ তুমি কোথায় বড় হয়েছ?
+ In einem kleinen Dorf. Wir hatten viele Tiere. ~ In a small village. We had lots of animals. ~ একটা ছোট গ্রামে। আমাদের অনেক পশুপাখি ছিল।
Schön! Und wann bist du nach Deutschland gekommen? ~ Lovely! And when did you come to Germany? ~ বাহ! আর জার্মানিতে কবে এসেছ?
+ Vor drei Jahren. Zuerst habe ich in Bremen gewohnt. ~ Three years ago. First I lived in Bremen. ~ তিন বছর আগে। প্রথমে আমি ব্রেমেনে থাকতাম।
Was hast du dort gemacht? ~ What did you do there? ~ সেখানে কী করতে?
+ Ich habe Deutsch gelernt und in einem Café gearbeitet. ~ I learnt German and worked in a café. ~ আমি জার্মান শিখেছি আর একটা ক্যাফেতে কাজ করেছি।
War das schwer am Anfang? ~ Was it hard at the beginning? ~ শুরুতে কি কঠিন ছিল?
+ Ja, aber ich habe schnell Freunde gefunden. ~ Yes, but I made friends quickly. ~ হ্যাঁ, তবে তাড়াতাড়ি বন্ধু পেয়েছি।`],
  st:['Das alte Foto',`
Gestern hat Lea ihren Keller aufgeräumt.|Yesterday Lea tidied her cellar.|গতকাল লেয়া তার বেসমেন্ট গুছিয়েছে।
In einer alten Tasche hat sie ein Foto gefunden.|In an old bag she found a photo.|একটা পুরোনো ব্যাগে সে একটা ছবি পেয়েছে।
Auf dem Foto war sie sieben Jahre alt.|In the photo she was seven years old.|ছবিতে তার বয়স সাত বছর।
Neben ihr stand ein Junge mit einem roten Ball.|Next to her stood a boy with a red ball.|তার পাশে লাল বল হাতে একটা ছেলে দাঁড়িয়ে ছিল।
Das war Jan, ihr bester Freund damals.|That was Jan, her best friend back then.|সে ছিল ইয়ান, তখনকার সবচেয়ে ভালো বন্ধু।
Als Lea zehn war, ist Jans Familie umgezogen.|When Lea was ten, Jan’s family moved away.|লেয়ার বয়স যখন দশ, ইয়ানের পরিবার অন্য জায়গায় চলে যায়।
Seitdem hat sie ihn nicht mehr gesehen.|She has not seen him since.|তারপর সে আর তাকে দেখেনি।
Lea hat seinen Namen im Internet gesucht.|Lea looked for his name on the internet.|লেয়া ইন্টারনেটে তার নাম খুঁজেছে।
Nach fünf Minuten hat sie ihn gefunden.|After five minutes she found him.|পাঁচ মিনিট পরে সে তাকে খুঁজে পেয়েছে।
Er wohnt in derselben Stadt, nur zwei Straßen weiter!|He lives in the same town, only two streets away!|সে একই শহরে থাকে, মাত্র দুই রাস্তা দূরে!
Lea hat ihm das Foto geschickt.|Lea sent him the photo.|লেয়া তাকে ছবিটা পাঠিয়েছে।
Seine Antwort war kurz: „Den Ball habe ich noch!“|His answer was short: “I still have the ball!”|তার উত্তর ছিল ছোট: “বলটা এখনো আমার কাছে আছে!”`,`
Wo hat Lea das Foto gefunden? ~ Where did Lea find the photo? ~ লেয়া ছবিটা কোথায় পেয়েছে? ~ Im Internet ~ In einer alten Tasche ~ Bei Jan ~ 1
Warum hat Lea Jan nicht mehr gesehen? ~ Why did Lea not see Jan any more? ~ লেয়া কেন ইয়ানকে আর দেখেনি? ~ Seine Familie ist umgezogen. ~ Er war krank. ~ Sie hatten Streit. ~ 0
Wo wohnt Jan heute? ~ Where does Jan live today? ~ ইয়ান এখন কোথায় থাকে? ~ In einem Dorf ~ Im Ausland ~ Ganz in der Nähe ~ 2`] },

{ t:'School and training|স্কুল ও প্রশিক্ষণ', de:'Schule und Ausbildung', focus:'Modal verbs in the past',
  can:['I can describe my school days.|আমি আমার স্কুলজীবনের বর্ণনা দিতে পারি।','I can say what I had to do and was allowed to do.|আমাকে কী করতে হতো আর কী করার অনুমতি ছিল তা বলতে পারি।','I can talk about training and plans.|প্রশিক্ষণ ও পরিকল্পনা নিয়ে কথা বলতে পারি।'],
  w:`
das|Fach|Fächer|school subject|বিষয় (স্কুলের)|Mein liebstes Fach war Kunst.|My favourite subject was art.|আমার প্রিয় বিষয় ছিল চারুকলা।
das|Zeugnis|Zeugnisse|school report|স্কুলের ফলাফলপত্র|Heute bekommen die Kinder ihre Zeugnisse.|Today the children get their reports.|আজ বাচ্চারা তাদের ফলাফলপত্র পাবে।
der|Abschluss|Abschlüsse|qualification, degree|শিক্ষা সমাপনী সনদ|Sie hat einen guten Abschluss.|She has a good degree.|তার ভালো একটা ডিগ্রি আছে।
das|Abitur|-|A levels, school-leaving exam|উচ্চমাধ্যমিক সমাপনী পরীক্ষা|Er hat letztes Jahr Abitur gemacht.|He took his A levels last year.|সে গত বছর আবিটুর পাস করেছে।
der|Stundenplan|Stundenpläne|timetable (school)|ক্লাস রুটিন|Der Stundenplan ist neu.|The timetable is new.|ক্লাস রুটিনটা নতুন।
der|Klassenraum|Klassenräume|classroom|শ্রেণিকক্ষ|Der Klassenraum ist im ersten Stock.|The classroom is on the first floor.|শ্রেণিকক্ষটা দোতলায়।
der|Direktor|Direktoren|head teacher, director|প্রধান শিক্ষক, পরিচালক|Der Direktor war sehr streng.|The head teacher was very strict.|প্রধান শিক্ষক খুব কড়া ছিলেন।
die|Mathematik|-|mathematics|গণিত|Mathematik war schwer für mich.|Maths was hard for me.|গণিত আমার জন্য কঠিন ছিল।
die|Geschichte|Geschichten|history, story|ইতিহাস, গল্প|Er erzählt eine lange Geschichte.|He is telling a long story.|সে একটা লম্বা গল্প বলছে।
die|Kunst|Künste|art|শিল্পকলা|Kunst macht mir Spaß.|I enjoy art.|শিল্পকলা আমার ভালো লাগে।
der|Auszubildende|Auszubildenden|trainee, apprentice|প্রশিক্ষণার্থী|Der Auszubildende lernt drei Jahre.|The trainee learns for three years.|প্রশিক্ষণার্থী তিন বছর শেখে।
die|Berufsschule|Berufsschulen|vocational school|কারিগরি বিদ্যালয়|Zweimal pro Woche geht sie in die Berufsschule.|Twice a week she goes to vocational school.|সপ্তাহে দুবার সে কারিগরি বিদ্যালয়ে যায়।
das|Semester|Semester|semester|সেমিস্টার|Das Semester beginnt im Oktober.|The semester starts in October.|সেমিস্টার অক্টোবরে শুরু হয়।
die|Ferien|=|school holidays|স্কুলের ছুটি|In den Ferien fahren wir ans Meer.|In the holidays we go to the sea.|ছুটিতে আমরা সমুদ্রে যাই।
|durchfallen||to fail (an exam)|ফেল করা|Er ist durch die Prüfung gefallen.|He failed the exam.|সে পরীক্ষায় ফেল করেছে।
|sich konzentrieren||to concentrate|মনোযোগ দেওয়া|Ich kann mich nicht konzentrieren.|I can’t concentrate.|আমি মনোযোগ দিতে পারছি না।
|aufpassen||to pay attention, look after|খেয়াল রাখা|Pass bitte gut auf!|Please pay attention!|ভালো করে খেয়াল রাখো!
|streng||strict|কড়া|Unsere Lehrerin war streng.|Our teacher was strict.|আমাদের শিক্ষিকা কড়া ছিলেন।
|gerecht||fair|ন্যায্য|Die Note war nicht gerecht.|The mark was not fair.|নম্বরটা ন্যায্য ছিল না।
|mindestens||at least|অন্তত|Du musst mindestens zwei Stunden lernen.|You have to study at least two hours.|তোমাকে অন্তত দুই ঘণ্টা পড়তে হবে।`,
  tips:[
  { t:'konnte, musste, durfte|konnte, musste, durfte', x:'In the past, modal verbs lose their dots and take -te: können, konnte; müssen, musste; dürfen, durfte; wollen, wollte; sollen, sollte. The second verb stays at the end.|অতীতে মোডাল ক্রিয়ার ওপরের দুই ফোঁটা চলে যায় আর -te বসে: können, konnte; müssen, musste; dürfen, durfte; wollen, wollte; sollen, sollte। দ্বিতীয় ক্রিয়া শেষেই থাকে।', ex:['ich|*musste|jeden Tag|*lernen ~ I had to study every day ~ আমাকে প্রতিদিন পড়তে হতো','wir|*durften|nicht|*sprechen ~ We weren’t allowed to talk ~ আমাদের কথা বলার অনুমতি ছিল না'] },
  { t:'möchte in the past is wollte|möchte-র অতীত হলো wollte', x:'möchte has no past form of its own. To say what you wanted, use wollte: ich wollte, du wolltest, er wollte, wir wollten.|möchte-র নিজের কোনো অতীত রূপ নেই। কী চেয়েছিলেন তা বলতে wollte ব্যবহার করুন: ich wollte, du wolltest, er wollte, wir wollten।', ex:['sie|*wollte|Ärztin|*werden ~ She wanted to become a doctor ~ সে ডাক্তার হতে চেয়েছিল'] } ],
  s:`
wir|*mussten|viele Hausaufgaben|*machen. ~ We had to do a lot of homework. ~ আমাদের অনেক বাড়ির কাজ করতে হতো।
ich|*durfte|abends|nicht|*fernsehen. ~ I wasn’t allowed to watch TV in the evenings. ~ সন্ধ্যায় আমার টিভি দেখার অনুমতি ছিল না। ~ abends durfte ich nicht fernsehen
als Kind|*wollte|er|Pilot|*werden. ~ As a child he wanted to become a pilot. ~ ছোটবেলায় সে পাইলট হতে চেয়েছিল। ~ er wollte als Kind Pilot werden
*konntest|du|mit fünf Jahren|*lesen? ~ Could you read when you were five? ~ পাঁচ বছর বয়সে কি তুমি পড়তে পারতে?
die Schüler|*sollten|leise|*sein. ~ The pupils were supposed to be quiet. ~ ছাত্রদের চুপ থাকার কথা ছিল।
sie|*hat|eine Ausbildung als Köchin|*gemacht. ~ She trained as a cook. ~ সে রাঁধুনির প্রশিক্ষণ নিয়েছে।
er|*konnte|sich|nicht|*konzentrieren. ~ He couldn’t concentrate. ~ সে মনোযোগ দিতে পারেনি।
in den Ferien|*mussten|wir|nicht|*lernen. ~ In the holidays we didn’t have to study. ~ ছুটিতে আমাদের পড়তে হতো না। ~ wir mussten in den Ferien nicht lernen`,
  g:`
Früher ___ ich jeden Tag um sechs aufstehen. ~ musste ~ muss ~ müsste ~ früher is past: ich musste. ~ früher মানে অতীত: ich musste।
Damals ___ wir im Unterricht nicht essen. ~ durften ~ dürfen ~ durfte ~ wir takes -ten: durften. ~ wir-এর সঙ্গে -ten: durften।
Als Kind ___ sie nicht schwimmen. ~ konnte ~ kannte ~ kann ~ können in the past is konnte. ~ können-এর অতীত konnte।
Er ___ Arzt werden, aber jetzt ist er Lehrer. ~ wollte ~ will ~ möchte ~ möchte and will in the past: wollte. ~ möchte ও will-এর অতীত: wollte।
Du ___ doch gestern anrufen! ~ solltest ~ sollst ~ sollte ~ du takes -test: solltest. ~ du-এর সঙ্গে -test: solltest।
Ich habe die Prüfung ___. ~ bestanden ~ gebestanden ~ besteht ~ be- verbs take no ge-. ~ be- যুক্ত ক্রিয়ায় ge- বসে না।
Mein Bruder hat eine Ausbildung ___ Mechaniker gemacht. ~ als ~ wie ~ zu ~ A job role takes als. ~ পেশার ভূমিকা বোঝাতে als।
Wir mussten leise ___. ~ sein ~ waren ~ gewesen ~ After a modal verb, the basic form stands at the end. ~ মোডাল ক্রিয়ার পরে মূল রূপ শেষে বসে।`,
  d:['Old school days|স্কুলের পুরোনো দিন',`
Wie war deine Schule früher? ~ What was your school like back then? ~ তোমার স্কুল কেমন ছিল?
+ Ziemlich streng. Wir mussten eine Uniform tragen. ~ Quite strict. We had to wear a uniform. ~ বেশ কড়া। আমাদের ইউনিফর্ম পরতে হতো।
Wirklich? Bei uns gab es das nicht. ~ Really? We didn’t have that. ~ সত্যি? আমাদের এমন ছিল না।
+ Und wir durften im Unterricht nicht sprechen. ~ And we weren’t allowed to talk in class. ~ আর ক্লাসে আমাদের কথা বলার অনুমতি ছিল না।
Was war dein Lieblingsfach? ~ What was your favourite subject? ~ তোমার প্রিয় বিষয় কী ছিল?
+ Kunst. Ich konnte gut zeichnen. ~ Art. I was good at drawing. ~ চারুকলা। আমি ভালো আঁকতে পারতাম।
Wolltest du Künstler werden? ~ Did you want to become an artist? ~ তুমি কি শিল্পী হতে চেয়েছিলে?
+ Ja, aber dann habe ich eine Ausbildung als Koch gemacht. ~ Yes, but then I trained as a cook. ~ হ্যাঁ, কিন্তু পরে আমি রাঁধুনির প্রশিক্ষণ নিয়েছি।`],
  st:['Die zweite Prüfung',`
Omar wollte Elektriker werden.|Omar wanted to become an electrician.|ওমর ইলেকট্রিশিয়ান হতে চেয়েছিল।
Drei Jahre lang hat er in einer kleinen Firma gelernt.|For three years he trained in a small company.|তিন বছর সে একটা ছোট কোম্পানিতে শিখেছে।
Zweimal pro Woche musste er in die Berufsschule gehen.|Twice a week he had to go to vocational school.|সপ্তাহে দুবার তাকে কারিগরি বিদ্যালয়ে যেতে হতো।
Die Arbeit konnte er schnell, aber die Theorie war schwer.|He picked up the work quickly, but the theory was hard.|কাজটা সে তাড়াতাড়ি শিখেছে, কিন্তু তত্ত্ব কঠিন ছিল।
Im Sommer ist er durch die Prüfung gefallen.|In the summer he failed the exam.|গ্রীষ্মে সে পরীক্ষায় ফেল করে।
Omar war traurig und wollte aufhören.|Omar was sad and wanted to give up.|ওমর মন খারাপ করে সব ছেড়ে দিতে চেয়েছিল।
Aber seine Chefin hat ihm geholfen.|But his boss helped him.|কিন্তু তার বস তাকে সাহায্য করেছেন।
Jeden Freitag durfte er zwei Stunden im Büro lernen.|Every Friday he was allowed to study in the office for two hours.|প্রতি শুক্রবার সে অফিসে দুই ঘণ্টা পড়ার অনুমতি পেত।
Im Winter hat er die Prüfung noch einmal gemacht.|In the winter he took the exam again.|শীতে সে আবার পরীক্ষা দেয়।
Dieses Mal hat er bestanden, sogar mit einer guten Note.|This time he passed, even with a good mark.|এবার সে পাস করেছে, এমনকি ভালো নম্বর পেয়ে।
Seine Chefin hat einen Kuchen mitgebracht.|His boss brought a cake.|তার বস একটা কেক এনেছিলেন।
Darauf stand: „Endlich Strom!“|On it was written: “Power at last!”|তাতে লেখা ছিল: “অবশেষে বিদ্যুৎ!”`,`
Was wollte Omar werden? ~ What did Omar want to become? ~ ওমর কী হতে চেয়েছিল? ~ Lehrer ~ Elektriker ~ Bäcker ~ 1
Was war schwer für ihn? ~ What was hard for him? ~ তার জন্য কী কঠিন ছিল? ~ Die Theorie ~ Die Arbeit ~ Der Weg zur Firma ~ 0
Wer hat ihm geholfen? ~ Who helped him? ~ কে তাকে সাহায্য করেছে? ~ Seine Mutter ~ Ein Freund ~ Seine Chefin ~ 2`] },

{ t:'Media and messages|মিডিয়া ও যোগাযোগ', de:'Immer online?', focus:'Two objects: who gets what',
  can:['I can talk about how I use media.|আমি মিডিয়া কীভাবে ব্যবহার করি তা বলতে পারি।','I can say who I give or send something to.|কাকে কিছু দিই বা পাঠাই তা বলতে পারি।','I can write short messages and replies.|ছোট বার্তা ও উত্তর লিখতে পারি।'],
  w:`
das|Netz|Netze|network, internet|নেটওয়ার্ক, ইন্টারনেট|Hier habe ich kein Netz.|I have no signal here.|এখানে আমার নেটওয়ার্ক নেই।
die|App|Apps|app|অ্যাপ|Diese App ist sehr praktisch.|This app is very handy.|এই অ্যাপটা খুব কাজের।
das|Video|Videos|video|ভিডিও|Kannst du mir das Video schicken?|Can you send me the video?|আমাকে ভিডিওটা পাঠাতে পারো?
der|Ton|Töne|sound|শব্দ, আওয়াজ|Der Ton ist zu leise.|The sound is too quiet.|আওয়াজ খুব কম।
das|Gerät|Geräte|device|যন্ত্র|Das Gerät ist kaputt.|The device is broken.|যন্ত্রটা নষ্ট।
das|Kabel|Kabel|cable|তার, কেবল|Wo ist das Kabel für mein Handy?|Where is the cable for my phone?|আমার ফোনের কেবলটা কোথায়?
der|Akku|Akkus|rechargeable battery|ব্যাটারি (রিচার্জেবল)|Mein Akku ist leer.|My battery is flat.|আমার ফোনের চার্জ শেষ।
der|Nutzer|Nutzer|user|ব্যবহারকারী|Die App hat viele Nutzer.|The app has many users.|অ্যাপটার অনেক ব্যবহারকারী আছে।
der|Kommentar|Kommentare|comment|মন্তব্য|Sie hat einen netten Kommentar geschrieben.|She wrote a nice comment.|সে একটা সুন্দর মন্তব্য লিখেছে।
die|Werbung|-|advertising, adverts|বিজ্ঞাপন|Es gibt zu viel Werbung.|There are too many adverts.|বিজ্ঞাপন খুব বেশি।
der|Bericht|Berichte|report|প্রতিবেদন|Der Bericht war interessant.|The report was interesting.|প্রতিবেদনটা আকর্ষণীয় ছিল।
die|Öffentlichkeit|-|the public|জনসাধারণ|Er spricht nicht gern in der Öffentlichkeit.|He doesn’t like speaking in public.|সে জনসমক্ষে কথা বলতে পছন্দ করে না।
|herunterladen||to download|ডাউনলোড করা|Ich habe die App heruntergeladen.|I downloaded the app.|আমি অ্যাপটা ডাউনলোড করেছি।
|teilen||to share|ভাগ করা, শেয়ার করা|Wir teilen die Fotos mit der Familie.|We share the photos with the family.|আমরা ছবিগুলো পরিবারের সঙ্গে শেয়ার করি।
|aufladen||to charge|চার্জ দেওয়া|Ich muss mein Handy aufladen.|I have to charge my phone.|আমার ফোন চার্জ দিতে হবে।
|funktionieren||to work, function|কাজ করা (যন্ত্র)|Das Internet funktioniert nicht.|The internet isn’t working.|ইন্টারনেট কাজ করছে না।
|leihen||to lend, borrow|ধার দেওয়া, ধার নেওয়া|Kannst du mir dein Tablet leihen?|Can you lend me your tablet?|তোমার ট্যাবলেটটা ধার দেবে?
|praktisch||practical, handy|কাজের, সুবিধাজনক|Ein Laptop ist praktisch.|A laptop is practical.|ল্যাপটপ সুবিধাজনক।
|digital||digital|ডিজিটাল|Heute ist fast alles digital.|Today almost everything is digital.|আজকাল প্রায় সবকিছু ডিজিটাল।
|ständig||constantly|সারাক্ষণ|Er schaut ständig auf sein Handy.|He constantly looks at his phone.|সে সারাক্ষণ ফোনের দিকে তাকিয়ে থাকে।`,
  tips:[
  { t:'First the person, then the thing|আগে মানুষ, পরে জিনিস', x:'Verbs like geben, schicken, zeigen and leihen have two objects. The person who gets something is in the dative (mir, dir, ihm, ihr, uns), the thing is in the accusative. The person normally comes first.|geben, schicken, zeigen, leihen-এর মতো ক্রিয়ার দুটি কর্ম থাকে। যে কিছু পায় সে ডেটিভে (mir, dir, ihm, ihr, uns), জিনিসটি একুজেটিভে। সাধারণত মানুষ আগে আসে।', ex:['ich|*schicke|dir|ein Foto ~ I’ll send you a photo ~ আমি তোমাকে একটা ছবি পাঠাব','sie|*zeigt|ihrem Vater|die App ~ She shows her father the app ~ সে তার বাবাকে অ্যাপটা দেখায়'] },
  { t:'es comes before mir|es বসে mir-এর আগে', x:'If the thing is a short word (ihn, sie, es), it comes before the person: Ich gebe es dir. Not: Ich gebe dir es.|জিনিসটি যদি ছোট শব্দ হয় (ihn, sie, es), তবে সেটি মানুষের আগে বসে: Ich gebe es dir। এভাবে নয়: Ich gebe dir es।', ex:['ich|*gebe|es|dir|morgen ~ I’ll give it to you tomorrow ~ আমি কাল তোমাকে এটা দেব'] } ],
  s:`
*kannst|du|mir|das Video|*schicken? ~ Can you send me the video? ~ আমাকে ভিডিওটা পাঠাতে পারো?
ich|*habe|meiner Schwester|eine Nachricht|*geschrieben. ~ I wrote my sister a message. ~ আমি আমার বোনকে একটা বার্তা লিখেছি।
er|*zeigt|uns|seine Fotos. ~ He shows us his photos. ~ সে আমাদের তার ছবিগুলো দেখায়।
*leihst|du|mir|dein Kabel? ~ Will you lend me your cable? ~ তোমার কেবলটা আমাকে ধার দেবে?
ich|*gebe|es|dir|morgen. ~ I’ll give it to you tomorrow. ~ আমি কাল তোমাকে এটা দেব। ~ morgen gebe ich es dir
sie|*hat|dem Kind|ein Tablet|*geschenkt. ~ She gave the child a tablet. ~ সে বাচ্চাটাকে একটা ট্যাবলেট উপহার দিয়েছে।
das Internet|*funktioniert|heute|nicht. ~ The internet isn’t working today. ~ আজ ইন্টারনেট কাজ করছে না। ~ heute funktioniert das Internet nicht
wir|*haben|den Nachbarn|die App|*gezeigt. ~ We showed the neighbours the app. ~ আমরা প্রতিবেশীদের অ্যাপটা দেখিয়েছি।`,
  g:`
Ich schicke ___ eine E-Mail. (du) ~ dir ~ dich ~ du ~ The person who gets something is dative: dir. ~ যে পায় সে ডেটিভে: dir।
Er schenkt ___ Mutter ein Handy. ~ seiner ~ seine ~ seinen ~ die Mutter in the dative: seiner Mutter. ~ die Mutter ডেটিভে: seiner Mutter।
Zeigst du mir ___ Bericht? ~ den ~ dem ~ der ~ The thing is accusative: den Bericht. ~ জিনিসটি একুজেটিভে: den Bericht।
Sie gibt ___ Kind das Tablet. ~ dem ~ das ~ den ~ das Kind in the dative: dem Kind. ~ das Kind ডেটিভে: dem Kind।
Das Buch? Ich gebe ___ dir morgen. ~ es ~ ihm ~ ihn ~ das Buch becomes es. ~ das Buch-এর বদলে es।
Wir schreiben ___ Freunden oft Nachrichten. ~ unseren ~ unsere ~ unserem ~ Dative plural: unseren Freunden. ~ ডেটিভ বহুবচন: unseren Freunden।
Kannst du ___ helfen? (ich) ~ mir ~ mich ~ ich ~ helfen always takes the dative. ~ helfen সবসময় ডেটিভ নেয়।
Ich habe die App ___. ~ heruntergeladen ~ geherunterladen ~ herunterladen ~ In split verbs -ge- goes in the middle. ~ ভাগ হওয়া ক্রিয়ায় -ge- মাঝখানে বসে।`,
  d:['Phone trouble|ফোনের সমস্যা',`
Warum hast du mir nicht geantwortet? ~ Why didn’t you answer me? ~ তুমি আমাকে উত্তর দাওনি কেন?
+ Tut mir leid, mein Akku war leer. ~ Sorry, my battery was flat. ~ দুঃখিত, আমার ফোনের চার্জ শেষ ছিল।
Hast du kein Kabel dabei? ~ Don’t you have a cable with you? ~ তোমার সঙ্গে কেবল নেই?
+ Nein. Kannst du mir deins leihen? ~ No. Can you lend me yours? ~ না। তোমারটা ধার দেবে?
Klar, hier. Hast du die Fotos von der Party gesehen? ~ Sure, here. Have you seen the photos from the party? ~ অবশ্যই, এই নাও। পার্টির ছবিগুলো দেখেছ?
+ Noch nicht. Schickst du sie mir bitte? ~ Not yet. Will you send them to me, please? ~ এখনো না। আমাকে একটু পাঠাবে?
Mache ich. Aber teile sie bitte nicht im Internet. ~ I will. But please don’t share them online. ~ পাঠাচ্ছি। তবে ইন্টারনেটে শেয়ার কোরো না।
+ Keine Sorge, ich zeige sie nur meiner Schwester. ~ Don’t worry, I’ll only show them to my sister. ~ চিন্তা কোরো না, শুধু আমার বোনকে দেখাব।`],
  st:['Ein Tag ohne Handy',`
Nina hatte ihr Handy immer in der Hand.|Nina always had her phone in her hand.|নিনার হাতে সবসময় ফোন থাকত।
Sogar beim Essen hat sie Nachrichten gelesen.|Even while eating she read messages.|এমনকি খাওয়ার সময়ও সে বার্তা পড়ত।
Am Sonntag hat ihr Opa gesagt: „Gib mir dein Handy.“|On Sunday her grandpa said: “Give me your phone.”|রবিবার তার দাদা বললেন: “তোমার ফোনটা আমাকে দাও।”
„Nur für einen Tag. Ich gebe es dir morgen zurück.“|“Just for one day. I’ll give it back to you tomorrow.”|“শুধু এক দিনের জন্য। কাল ফেরত দেব।”
Zuerst war Nina sehr nervös.|At first Nina was very nervous.|প্রথমে নিনা খুব অস্থির ছিল।
Dann hat Opa ihr eine alte Kamera gezeigt.|Then Grandpa showed her an old camera.|তারপর দাদা তাকে একটা পুরোনো ক্যামেরা দেখালেন।
Sie sind zusammen in den Wald gegangen.|They went to the forest together.|তারা একসঙ্গে বনে গেল।
Nina durfte nur zwölf Fotos machen.|Nina was only allowed to take twelve photos.|নিনা মাত্র বারোটা ছবি তুলতে পারত।
Also hat sie genau geschaut und lange gewartet.|So she looked carefully and waited a long time.|তাই সে মন দিয়ে দেখল আর অনেকক্ষণ অপেক্ষা করল।
Am Abend hat Opa ihr viele Geschichten erzählt.|In the evening Grandpa told her many stories.|সন্ধ্যায় দাদা তাকে অনেক গল্প বললেন।
Am nächsten Tag hat er ihr das Handy gebracht.|The next day he brought her the phone.|পরদিন তিনি তাকে ফোনটা এনে দিলেন।
„Danke“, hat Nina gesagt, „aber kann ich auch die Kamera haben?“|“Thanks,” said Nina, “but can I have the camera too?”|“ধন্যবাদ,” নিনা বলল, “কিন্তু ক্যামেরাটাও কি পেতে পারি?”`,`
Wie lange wollte Opa das Handy behalten? ~ How long did Grandpa want to keep the phone? ~ দাদা কতক্ষণ ফোনটা রাখতে চেয়েছিলেন? ~ Eine Stunde ~ Einen Tag ~ Eine Woche ~ 1
Wie viele Fotos durfte Nina machen? ~ How many photos was Nina allowed to take? ~ নিনা কতগুলো ছবি তুলতে পারত? ~ Zwei ~ Zehn ~ Zwölf ~ 2
Was möchte Nina am Ende? ~ What does Nina want at the end? ~ শেষে নিনা কী চায়? ~ Die Kamera ~ Ein neues Handy ~ Ein Buch ~ 0`] },

{ t:'Feelings and relationships|অনুভূতি ও সম্পর্ক', de:'Wie fühlst du dich?', focus:'Verbs with sich',
  can:['I can say how I feel and why.|আমার কেমন লাগছে ও কেন, তা বলতে পারি।','I can comfort or congratulate somebody.|কাউকে সান্ত্বনা বা অভিনন্দন জানাতে পারি।','I can talk about friendship and arguments.|বন্ধুত্ব ও ঝগড়া নিয়ে কথা বলতে পারি।'],
  w:`
das|Gefühl|Gefühle|feeling|অনুভূতি|Das ist ein gutes Gefühl.|That’s a good feeling.|এটা একটা ভালো অনুভূতি।
die|Angst|Ängste|fear|ভয়|Ich habe Angst vor Hunden.|I’m afraid of dogs.|আমি কুকুর ভয় পাই।
die|Freude|Freuden|joy|আনন্দ|Kinder machen viel Freude.|Children bring a lot of joy.|বাচ্চারা অনেক আনন্দ দেয়।
der|Streit|-|argument|ঝগড়া|Sie hatten einen Streit.|They had an argument.|তাদের ঝগড়া হয়েছিল।
die|Sorge|Sorgen|worry|দুশ্চিন্তা|Mach dir keine Sorgen!|Don’t worry!|চিন্তা কোরো না!
das|Vertrauen|-|trust|বিশ্বাস, আস্থা|Vertrauen ist wichtig.|Trust is important.|বিশ্বাস গুরুত্বপূর্ণ।
die|Beziehung|Beziehungen|relationship|সম্পর্ক|Sie haben eine gute Beziehung.|They have a good relationship.|তাদের সম্পর্ক ভালো।
das|Paar|Paare|couple, pair|জুটি, জোড়া|Die beiden sind ein Paar.|The two of them are a couple.|ওরা দুজন জুটি।
die|Trennung|Trennungen|separation|বিচ্ছেদ|Nach der Trennung war er traurig.|After the separation he was sad.|বিচ্ছেদের পর সে দুঃখী ছিল।
der|Rat|Ratschläge|advice|পরামর্শ, উপদেশ|Danke für deinen Rat.|Thank you for your advice.|তোমার পরামর্শের জন্য ধন্যবাদ।
|sich ärgern||to be annoyed|বিরক্ত হওয়া|Ich ärgere mich über den Lärm.|I’m annoyed about the noise.|আমি শব্দের জন্য বিরক্ত।
|sich streiten||to argue|ঝগড়া করা|Die Kinder streiten sich oft.|The children often argue.|বাচ্চারা প্রায়ই ঝগড়া করে।
|sich entschuldigen||to apologise|ক্ষমা চাওয়া|Er hat sich entschuldigt.|He apologised.|সে ক্ষমা চেয়েছে।
|sich trennen||to split up|আলাদা হয়ে যাওয়া|Sie haben sich getrennt.|They have split up.|তারা আলাদা হয়ে গেছে।
|vermissen||to miss (a person)|অভাব বোধ করা|Ich vermisse meine Familie.|I miss my family.|আমার পরিবারের কথা খুব মনে পড়ে।
|trösten||to comfort|সান্ত্বনা দেওয়া|Die Mutter tröstet ihr Kind.|The mother comforts her child.|মা তার সন্তানকে সান্ত্বনা দেন।
|wütend||furious, angry|ক্ষুব্ধ|Warum bist du so wütend?|Why are you so angry?|তুমি এত রেগে আছ কেন?
|einsam||lonely|নিঃসঙ্গ|Am Anfang war sie einsam.|At first she was lonely.|শুরুতে সে নিঃসঙ্গ ছিল।
|überrascht||surprised|অবাক|Wir waren sehr überrascht.|We were very surprised.|আমরা খুব অবাক হয়েছিলাম।
|stolz||proud|গর্বিত|Ich bin stolz auf dich.|I’m proud of you.|আমি তোমাকে নিয়ে গর্বিত।`,
  tips:[
  { t:'mich, dich, sich|mich, dich, sich', x:'Some verbs need a small word that points back to the person: ich freue mich, du freust dich, er freut sich, wir freuen uns, ihr freut euch, sie freuen sich. It comes right after the verb.|কিছু ক্রিয়ার সঙ্গে একটি ছোট শব্দ লাগে যা মানুষটির দিকেই ফেরে: ich freue mich, du freust dich, er freut sich, wir freuen uns, ihr freut euch, sie freuen sich। এটি ক্রিয়ার ঠিক পরে বসে।', ex:['ich|*fühle|mich|heute|gut ~ I feel good today ~ আজ আমার ভালো লাগছে','sie|*haben|sich|*gestritten ~ They argued ~ তারা ঝগড়া করেছে'] },
  { t:'Verbs with a fixed little word|নির্দিষ্ট ছোট শব্দসহ ক্রিয়া', x:'Learn these together: sich freuen auf (look forward to), sich freuen über (be happy about), sich ärgern über (be annoyed about), Angst haben vor (be afraid of).|এগুলো একসঙ্গে শিখুন: sich freuen auf (কিছুর অপেক্ষায় খুশি), sich freuen über (কিছু পেয়ে খুশি), sich ärgern über (কিছু নিয়ে বিরক্ত), Angst haben vor (কিছুকে ভয় পাওয়া)।', ex:['wir|*freuen|uns|auf den Urlaub ~ We’re looking forward to the holiday ~ আমরা ছুটির অপেক্ষায় আছি'] } ],
  s:`
ich|*fühle|mich|heute|nicht gut. ~ I don’t feel well today. ~ আজ আমার ভালো লাগছে না। ~ heute fühle ich mich nicht gut
wir|*freuen|uns|auf das Wochenende. ~ We’re looking forward to the weekend. ~ আমরা সপ্তাহান্তের অপেক্ষায় আছি।
er|*hat|sich|bei ihr|*entschuldigt. ~ He apologised to her. ~ সে তার কাছে ক্ষমা চেয়েছে।
*ärgerst|du|dich|über deinen Chef? ~ Are you annoyed with your boss? ~ তুমি কি তোমার বসের ওপর বিরক্ত?
sie|*haben|sich|gestern|*gestritten. ~ They argued yesterday. ~ গতকাল তারা ঝগড়া করেছে। ~ gestern haben sie sich gestritten
meine Tochter|*hat|Angst|vor Hunden. ~ My daughter is afraid of dogs. ~ আমার মেয়ে কুকুর ভয় পায়।
ich|*vermisse|meine Freunde. ~ I miss my friends. ~ আমার বন্ধুদের কথা মনে পড়ে। ~ meine Freunde vermisse ich
sie|*freut|sich|über das Geschenk. ~ She is happy about the present. ~ সে উপহারটা পেয়ে খুশি।`,
  g:`
Ich freue ___ auf den Sommer. ~ mich ~ mir ~ sich ~ ich freue mich. ~ ich freue mich।
Wir haben ___ gestern getroffen. ~ uns ~ sich ~ unser ~ wir goes with uns. ~ wir-এর সঙ্গে uns।
Er ärgert sich ___ das Wetter. ~ über ~ auf ~ vor ~ sich ärgern goes with über. ~ sich ärgern-এর সঙ্গে über।
Hast du Angst ___ der Prüfung? ~ vor ~ über ~ auf ~ Angst haben goes with vor. ~ Angst haben-এর সঙ্গে vor।
Die Kinder freuen sich ___ die Ferien nächste Woche. ~ auf ~ über ~ vor ~ Something still to come: auf. ~ যা এখনো আসবে: auf।
Danke! Ich freue mich ___ die Blumen. ~ über ~ auf ~ vor ~ Something you have now: über. ~ যা এখন পেয়েছেন: über।
Lisa hat ___ entschuldigt. ~ sich ~ ihr ~ mir ~ Lisa is she, so sich. ~ Lisa মানে সে, তাই sich।
Ich bin stolz ___ meinen Sohn. ~ auf ~ über ~ für ~ stolz goes with auf. ~ stolz-এর সঙ্গে auf।`,
  d:['A friend is sad|বন্ধুর মন খারাপ',`
Du siehst traurig aus. Was ist los? ~ You look sad. What’s wrong? ~ তোমাকে মনমরা দেখাচ্ছে। কী হয়েছে?
+ Ich habe mich mit meinem Bruder gestritten. ~ I had an argument with my brother. ~ আমার ভাইয়ের সঙ্গে ঝগড়া হয়েছে।
Oh nein. Worüber denn? ~ Oh no. What about? ~ আহা। কী নিয়ে?
+ Er hat meinen Geburtstag vergessen. ~ He forgot my birthday. ~ সে আমার জন্মদিন ভুলে গেছে।
Das tut mir leid. Hat er sich entschuldigt? ~ I’m sorry. Has he apologised? ~ শুনে খারাপ লাগল। সে কি ক্ষমা চেয়েছে?
+ Nein, und ich ärgere mich immer noch. ~ No, and I’m still annoyed. ~ না, আর আমি এখনো বিরক্ত।
Ruf ihn doch an! Vielleicht freut er sich. ~ Why don’t you call him? Maybe he’ll be pleased. ~ ওকে ফোন করো না! হয়তো সে খুশি হবে।
+ Das ist ein guter Rat. Danke dir! ~ That’s good advice. Thank you! ~ ভালো পরামর্শ। ধন্যবাদ তোমাকে!`],
  st:['Die Nachbarn im dritten Stock',`
Frau Berger und Herr Sato wohnten im selben Haus.|Mrs Berger and Mr Sato lived in the same building.|মিসেস বার্গার ও মিস্টার সাতো একই বাড়িতে থাকতেন।
Jeden Abend hat Herr Sato Klavier gespielt.|Every evening Mr Sato played the piano.|প্রতি সন্ধ্যায় মিস্টার সাতো পিয়ানো বাজাতেন।
Frau Berger hat sich über die Musik geärgert.|Mrs Berger was annoyed by the music.|মিসেস বার্গার গানের শব্দে বিরক্ত হতেন।
Sie hat laut an die Wand geklopft.|She knocked loudly on the wall.|তিনি দেয়ালে জোরে টোকা দিতেন।
Eines Abends war es ganz still.|One evening it was completely quiet.|এক সন্ধ্যায় সব একদম চুপচাপ ছিল।
Auch am nächsten Tag hat niemand gespielt.|The next day nobody played either.|পরদিনও কেউ বাজায়নি।
Frau Berger hat sich Sorgen gemacht und geklingelt.|Mrs Berger was worried and rang the bell.|মিসেস বার্গার চিন্তিত হয়ে বেল বাজালেন।
Herr Sato war krank und fühlte sich einsam.|Mr Sato was ill and felt lonely.|মিস্টার সাতো অসুস্থ ছিলেন আর নিঃসঙ্গ বোধ করছিলেন।
Sie hat ihm eine Suppe gekocht und Tee gebracht.|She made him soup and brought tea.|তিনি তাঁর জন্য স্যুপ রাঁধলেন আর চা আনলেন।
Nach einer Woche ging es ihm wieder gut.|After a week he was well again.|এক সপ্তাহ পরে তিনি আবার সুস্থ হলেন।
Am Abend hat es an ihrer Wand geklopft.|In the evening there was a knock on her wall.|সন্ধ্যায় তাঁর দেয়ালে টোকা পড়ল।
Dann hat Herr Sato nur für sie gespielt.|Then Mr Sato played just for her.|তারপর মিস্টার সাতো শুধু তাঁর জন্যই বাজালেন।`,`
Was macht Herr Sato jeden Abend? ~ What does Mr Sato do every evening? ~ মিস্টার সাতো প্রতি সন্ধ্যায় কী করেন? ~ Er kocht Suppe. ~ Er spielt Klavier. ~ Er sieht fern. ~ 1
Warum war es plötzlich still? ~ Why was it suddenly quiet? ~ হঠাৎ কেন চুপচাপ ছিল? ~ Herr Sato war krank. ~ Das Klavier war kaputt. ~ Er war im Urlaub. ~ 0
Was hat Frau Berger gemacht? ~ What did Mrs Berger do? ~ মিসেস বার্গার কী করলেন? ~ Sie ist umgezogen. ~ Sie hat die Polizei gerufen. ~ Sie hat ihm geholfen. ~ 2`] },

{ t:'Comparing things|তুলনা করা', de:'Größer, schöner, besser', focus:'Comparative and superlative',
  can:['I can compare people, things and places.|মানুষ, জিনিস ও জায়গার তুলনা করতে পারি।','I can say what I like best.|আমার সবচেয়ে পছন্দের জিনিস বলতে পারি।','I can explain why I choose something.|কেন কিছু বেছে নিই তা বোঝাতে পারি।'],
  w:`
der|Unterschied|Unterschiede|difference|পার্থক্য|Wo ist der Unterschied?|Where is the difference?|পার্থক্যটা কোথায়?
der|Vorteil|Vorteile|advantage|সুবিধা|Ein Vorteil ist der Preis.|One advantage is the price.|একটা সুবিধা হলো দাম।
der|Nachteil|Nachteile|disadvantage|অসুবিধা|Der Nachteil ist der lange Weg.|The disadvantage is the long journey.|অসুবিধা হলো লম্বা পথ।
die|Auswahl|-|choice, selection|পছন্দের সুযোগ, সংগ্রহ|Der Laden hat eine große Auswahl.|The shop has a big selection.|দোকানটায় অনেক কিছু থেকে বাছার সুযোগ আছে।
die|Marke|Marken|brand|ব্র্যান্ড|Diese Marke ist sehr bekannt.|This brand is very well known.|এই ব্র্যান্ডটা খুব পরিচিত।
das|Modell|Modelle|model|মডেল|Das neue Modell ist leichter.|The new model is lighter.|নতুন মডেলটা হালকা।
die|Garantie|Garantien|guarantee|গ্যারান্টি|Das Gerät hat zwei Jahre Garantie.|The device has a two-year guarantee.|যন্ত্রটার দুই বছরের গ্যারান্টি আছে।
die|Großstadt|Großstädte|big city|বড় শহর|Das Leben in der Großstadt ist teuer.|Life in the big city is expensive.|বড় শহরে থাকা ব্যয়বহুল।
die|Ruhe|-|quiet, peace|নীরবতা, শান্তি|Auf dem Land findet man Ruhe.|In the country you find peace and quiet.|গ্রামে শান্তি পাওয়া যায়।
der|Lärm|-|noise|শব্দ, কোলাহল|Der Lärm stört mich.|The noise bothers me.|শব্দটা আমাকে বিরক্ত করে।
|besser als||better than|এর চেয়ে ভালো|Tee schmeckt mir besser als Kaffee.|I like tea better than coffee.|চা আমার কফির চেয়ে ভালো লাগে।
|genauso||just as|ঠিক ততটাই|Er ist genauso groß wie ich.|He is just as tall as me.|সে ঠিক আমার সমান লম্বা।
|vorziehen||to prefer|বেশি পছন্দ করা|Ich ziehe das Land vor.|I prefer the country.|আমি গ্রামই বেশি পছন্দ করি।
|sich entscheiden||to decide|সিদ্ধান্ত নেওয়া|Ich kann mich nicht entscheiden.|I can’t decide.|আমি সিদ্ধান্ত নিতে পারছি না।
|stören||to disturb|বিরক্ত করা|Störe ich dich?|Am I disturbing you?|আমি কি তোমাকে বিরক্ত করছি?
|sparen||to save (money)|সঞ্চয় করা|Wir sparen für ein Auto.|We’re saving for a car.|আমরা গাড়ির জন্য টাকা জমাচ্ছি।
|preiswert||good value|দামে সাশ্রয়ী|Das Essen hier ist preiswert.|The food here is good value.|এখানকার খাবার দামে সাশ্রয়ী।
|gebraucht||used, second-hand|ব্যবহৃত, পুরোনো|Er kauft ein gebrauchtes Fahrrad.|He’s buying a second-hand bike.|সে একটা পুরোনো সাইকেল কিনছে।
|lebendig||lively, alive|প্রাণবন্ত|Die Stadt ist jung und lebendig.|The city is young and lively.|শহরটা তরুণ ও প্রাণবন্ত।
|eher||rather, more likely|বরং|Ich bin eher ein ruhiger Mensch.|I’m more of a quiet person.|আমি বরং শান্ত স্বভাবের মানুষ।`,
  tips:[
  { t:'-er … als|-er … als', x:'To compare, add -er: klein, kleiner. Short words often take two dots: groß, größer; alt, älter; warm, wärmer. Three are special: gut, besser; viel, mehr; gern, lieber. “Than” is als.|তুলনা করতে -er যোগ করুন: klein, kleiner। ছোট শব্দে প্রায়ই দুই ফোঁটা আসে: groß, größer; alt, älter; warm, wärmer। তিনটি আলাদা: gut, besser; viel, mehr; gern, lieber। “চেয়ে” হলো als।', ex:['mein Bruder|*ist|älter|als ich ~ My brother is older than me ~ আমার ভাই আমার চেয়ে বড়','ich|*trinke|lieber|Tee|als Kaffee ~ I prefer tea to coffee ~ আমি কফির চেয়ে চা বেশি পছন্দ করি'] },
  { t:'am -sten, and so … wie|am -sten, আর so … wie', x:'For the most, use am + -sten: am schnellsten, am besten, am liebsten. For equal things, use so … wie or genauso … wie.|“সবচেয়ে” বোঝাতে am + -sten: am schnellsten, am besten, am liebsten। সমান বোঝাতে so … wie বা genauso … wie।', ex:['der Zug|*ist|am schnellsten ~ The train is the fastest ~ ট্রেন সবচেয়ে দ্রুত','sie|*ist|so groß|wie ihre Mutter ~ She is as tall as her mother ~ সে তার মায়ের সমান লম্বা'] } ],
  s:`
das rote Auto|*ist|schneller|als das blaue. ~ The red car is faster than the blue one. ~ লাল গাড়িটা নীলটার চেয়ে দ্রুত।
ich|*wohne|lieber|in der Stadt. ~ I prefer living in the city. ~ আমি শহরে থাকতে বেশি পছন্দ করি।
welches Handy|*ist|am billigsten? ~ Which phone is the cheapest? ~ কোন ফোনটা সবচেয়ে সস্তা?
heute|*ist|es|wärmer|als gestern. ~ Today it is warmer than yesterday. ~ আজ গতকালের চেয়ে গরম। ~ es ist heute wärmer als gestern
sie|*ist|genauso alt|wie mein Bruder. ~ She is just as old as my brother. ~ সে আমার ভাইয়ের সমবয়সী।
im Sommer|*esse|ich|am liebsten|Eis. ~ In summer I like ice cream best. ~ গরমকালে আমি আইসক্রিম সবচেয়ে বেশি পছন্দ করি। ~ ich esse im Sommer am liebsten Eis
die neue Wohnung|*gefällt|mir|besser. ~ I like the new flat better. ~ নতুন বাসাটা আমার বেশি পছন্দ। ~ mir gefällt die neue Wohnung besser
er|*arbeitet|mehr|als seine Kollegen. ~ He works more than his colleagues. ~ সে তার সহকর্মীদের চেয়ে বেশি কাজ করে।`,
  g:`
Berlin ist größer ___ Bonn. ~ als ~ wie ~ so ~ After -er comes als. ~ -er এর পরে als বসে।
Mein Koffer ist so schwer ___ deiner. ~ wie ~ als ~ denn ~ so … wie for equal things. ~ সমান বোঝাতে so … wie।
Tee ist gut, aber Kaffee ist ___. ~ besser ~ guter ~ am gut ~ gut changes to besser. ~ gut বদলে besser হয়।
Von allen Städten ist Hamburg am ___. ~ schönsten ~ schöner ~ schön ~ The most: am schönsten. ~ সবচেয়ে: am schönsten।
Mein Opa ist ___ als meine Oma. ~ älter ~ alter ~ am ältesten ~ alt takes two dots: älter. ~ alt-এ দুই ফোঁটা: älter।
Ich trinke ___ Wasser als Saft. ~ lieber ~ gerner ~ gern ~ gern changes to lieber. ~ gern বদলে lieber হয়।
Heute habe ich ___ Zeit als gestern. ~ mehr ~ vieler ~ viel ~ viel changes to mehr. ~ viel বদলে mehr হয়।
Was machst du am ___? ~ liebsten ~ lieber ~ besten gern ~ gern, lieber, am liebsten. ~ gern, lieber, am liebsten।`,
  d:['Choosing a flat|বাসা বেছে নেওয়া',`
Welche Wohnung gefällt dir besser? ~ Which flat do you like better? ~ কোন বাসাটা তোমার বেশি পছন্দ?
+ Die erste. Sie ist heller als die zweite. ~ The first. It’s brighter than the second. ~ প্রথমটা। দ্বিতীয়টার চেয়ে এতে আলো বেশি।
Aber sie ist auch teurer. ~ But it’s also more expensive. ~ কিন্তু ভাড়াও বেশি।
+ Das stimmt. Dafür ist der Weg zur Arbeit kürzer. ~ That’s true. On the other hand, the way to work is shorter. ~ ঠিক। তবে কাজে যাওয়ার পথ ছোট।
Die zweite ist ruhiger. Ich mag keinen Lärm. ~ The second is quieter. I don’t like noise. ~ দ্বিতীয়টা বেশি শান্ত। আমার শব্দ ভালো লাগে না।
+ Und welche hat die größte Küche? ~ And which one has the biggest kitchen? ~ আর কোনটার রান্নাঘর সবচেয়ে বড়?
Die dritte. Sie ist auch am billigsten. ~ The third. It’s also the cheapest. ~ তৃতীয়টার। ওটা সবচেয়ে সস্তাও।
+ Dann nehmen wir die dritte! ~ Then let’s take the third one! ~ তাহলে আমরা তৃতীয়টাই নিই!`],
  st:['Stadt oder Land?',`
Jana lebt in Berlin, ihre Schwester Ute in einem Dorf.|Jana lives in Berlin, her sister Ute in a village.|ইয়ানা থাকে বার্লিনে, তার বোন উটে একটা গ্রামে।
„Das Leben in der Stadt ist interessanter“, sagt Jana.|“Life in the city is more interesting,” says Jana.|“শহরের জীবন বেশি আকর্ষণীয়,” ইয়ানা বলে।
„Auf dem Land ist die Luft besser“, antwortet Ute.|“The air is better in the country,” Ute answers.|“গ্রামে বাতাস বেশি ভালো,” উটে উত্তর দেয়।
Sie wollten beide recht haben.|They both wanted to be right.|দুজনেই নিজেকে ঠিক প্রমাণ করতে চেয়েছিল।
Also haben sie für zwei Wochen die Wohnungen getauscht.|So they swapped homes for two weeks.|তাই তারা দুই সপ্তাহের জন্য বাসা বদল করল।
Jana hat im Dorf länger geschlafen als sonst.|Jana slept longer in the village than usual.|গ্রামে ইয়ানা অন্য সময়ের চেয়ে বেশি ঘুমাল।
Aber am Abend war ihr oft langweilig.|But in the evenings she was often bored.|কিন্তু সন্ধ্যায় তার প্রায়ই একঘেয়ে লাগত।
Ute war in Berlin jeden Tag im Museum oder im Theater.|In Berlin Ute went to a museum or the theatre every day.|বার্লিনে উটে প্রতিদিন জাদুঘর বা থিয়েটারে গেছে।
Aber der Lärm hat sie nachts gestört.|But the noise disturbed her at night.|কিন্তু রাতে শব্দে তার অসুবিধা হতো।
Nach zwei Wochen haben sie sich im Zug getroffen.|After two weeks they met on the train.|দুই সপ্তাহ পরে ট্রেনে তাদের দেখা হলো।
„Wo ist es am schönsten?“, hat Jana gefragt.|“Where is it nicest?” asked Jana.|“কোথায় সবচেয়ে সুন্দর?” ইয়ানা জিজ্ঞেস করল।
Beide haben gelacht: „Zu Hause!“|They both laughed: “At home!”|দুজনেই হেসে বলল: “নিজের বাড়িতে!”`,`
Wo wohnt Ute? ~ Where does Ute live? ~ উটে কোথায় থাকে? ~ In Berlin ~ In einem Dorf ~ Am Meer ~ 1
Was war für Jana ein Problem? ~ What was a problem for Jana? ~ ইয়ানার কী সমস্যা ছিল? ~ Der Lärm ~ Die Luft ~ Die Abende waren langweilig. ~ 2
Was finden beide am Ende? ~ What do both think at the end? ~ শেষে দুজনের মত কী? ~ Zu Hause ist es am schönsten. ~ Die Stadt ist besser. ~ Das Land ist besser. ~ 0`] },

{ t:'Culture and events|সংস্কৃতি ও অনুষ্ঠান', de:'Was ist am Wochenende los?', focus:'Where to, where: two-way prepositions',
  can:['I can plan an evening out.|বাইরে সন্ধ্যা কাটানোর পরিকল্পনা করতে পারি।','I can say where something is and where it goes.|কিছু কোথায় আছে ও কোথায় যায় তা বলতে পারি।','I can invite somebody and answer an invitation.|কাউকে দাওয়াত দিতে ও দাওয়াতের উত্তর দিতে পারি।'],
  w:`
die|Veranstaltung|Veranstaltungen|event|অনুষ্ঠান, আয়োজন|Die Veranstaltung beginnt um acht.|The event starts at eight.|অনুষ্ঠান আটটায় শুরু।
die|Eintrittskarte|Eintrittskarten|admission ticket|প্রবেশ টিকিট|Hast du die Eintrittskarten?|Do you have the tickets?|প্রবেশ টিকিটগুলো তোমার কাছে?
die|Bühne|Bühnen|stage|মঞ্চ|Die Sängerin steht auf der Bühne.|The singer is standing on the stage.|গায়িকা মঞ্চে দাঁড়িয়ে আছেন।
das|Publikum|-|audience|দর্শক|Das Publikum war begeistert.|The audience was thrilled.|দর্শকেরা মুগ্ধ ছিল।
der|Künstler|Künstler|artist|শিল্পী|Der Künstler kommt aus Wien.|The artist comes from Vienna.|শিল্পী ভিয়েনা থেকে এসেছেন।
die|Oper|Opern|opera|অপেরা|Wir gehen in die Oper.|We’re going to the opera.|আমরা অপেরা দেখতে যাচ্ছি।
das|Festival|Festivals|festival|উৎসব|Das Festival dauert drei Tage.|The festival lasts three days.|উৎসব তিন দিন চলে।
das|Programm|Programme|programme|কর্মসূচি|Das Programm steht im Internet.|The programme is on the internet.|কর্মসূচি ইন্টারনেটে আছে।
die|Rolle|Rollen|role|ভূমিকা, চরিত্র|Sie spielt die Hauptperson, eine schöne Rolle.|She plays the main character, a lovely role.|সে মূল চরিত্রে আছে, সুন্দর একটা ভূমিকা।
das|Gemälde|Gemälde|painting|চিত্রকর্ম|Das Gemälde hängt an der Wand.|The painting is hanging on the wall.|চিত্রকর্মটা দেয়ালে ঝুলছে।
der|Regisseur|Regisseure|film director|চলচ্চিত্র পরিচালক|Der Regisseur ist noch jung.|The director is still young.|পরিচালক এখনো তরুণ।
die|Handlung|Handlungen|plot|কাহিনি|Die Handlung ist einfach.|The plot is simple.|কাহিনিটা সরল।
die|Tradition|Traditionen|tradition|ঐতিহ্য|Das ist eine alte Tradition.|That’s an old tradition.|এটা পুরোনো ঐতিহ্য।
|stattfinden||to take place|অনুষ্ঠিত হওয়া|Das Konzert findet im Park statt.|The concert takes place in the park.|কনসার্টটা পার্কে হবে।
|absagen||to cancel|বাতিল করা|Sie mussten das Fest absagen.|They had to cancel the party.|তাদের উৎসব বাতিল করতে হয়েছে।
|sich verabreden||to arrange to meet|দেখা করার কথা ঠিক করা|Wir haben uns für acht Uhr verabredet.|We arranged to meet at eight.|আমরা আটটায় দেখা করার কথা ঠিক করেছি।
|klatschen||to clap|হাততালি দেওয়া|Alle haben laut geklatscht.|Everybody clapped loudly.|সবাই জোরে হাততালি দিয়েছে।
|ausverkauft||sold out|সব টিকিট শেষ|Das Konzert ist ausverkauft.|The concert is sold out.|কনসার্টের সব টিকিট শেষ।
|begeistert||enthusiastic, thrilled|মুগ্ধ, উৎসাহী|Ich bin von dem Film begeistert.|I’m thrilled by the film.|ছবিটা দেখে আমি মুগ্ধ।
|berühmt||famous|বিখ্যাত|Das ist ein berühmtes Bild.|That’s a famous picture.|এটা একটা বিখ্যাত ছবি।`,
  tips:[
  { t:'Where to: accusative. Where: dative|কোন দিকে: একুজেটিভ। কোথায়: ডেটিভ', x:'After in, an, auf, unter, über, vor, hinter, neben and zwischen ask yourself: movement to a place (wohin?) takes den, die, das. Being at a place (wo?) takes dem, der, dem.|in, an, auf, unter, über, vor, hinter, neben, zwischen-এর পরে ভাবুন: কোনো জায়গার দিকে যাওয়া (wohin?) হলে den, die, das। জায়গায় থাকা (wo?) হলে dem, der, dem।', ex:['wir|*gehen|ins Kino ~ We’re going to the cinema ~ আমরা সিনেমায় যাচ্ছি','wir|*sind|im Kino ~ We’re at the cinema ~ আমরা সিনেমা হলে আছি'] },
  { t:'stellen or stehen?|stellen নাকি stehen?', x:'Action with movement: stellen, legen, hängen, setzen + accusative. Result, no movement: stehen, liegen, hängen, sitzen + dative.|নড়াচড়ার কাজ: stellen, legen, hängen, setzen + একুজেটিভ। ফলাফল, নড়াচড়া নেই: stehen, liegen, hängen, sitzen + ডেটিভ।', ex:['ich|*stelle|die Vase|auf den Tisch ~ I put the vase on the table ~ আমি ফুলদানিটা টেবিলে রাখছি','die Vase|*steht|auf dem Tisch ~ The vase is on the table ~ ফুলদানিটা টেবিলে আছে'] } ],
  s:`
*gehen|wir|am Samstag|ins Theater? ~ Shall we go to the theatre on Saturday? ~ শনিবার কি আমরা থিয়েটারে যাব?
das Bild|*hängt|an der Wand. ~ The picture is hanging on the wall. ~ ছবিটা দেয়ালে ঝুলছে। ~ an der Wand hängt das Bild
er|*hängt|das Bild|an die Wand. ~ He is hanging the picture on the wall. ~ সে ছবিটা দেয়ালে ঝোলাচ্ছে।
wir|*treffen|uns|vor dem Museum. ~ We’re meeting in front of the museum. ~ আমরা জাদুঘরের সামনে দেখা করছি। ~ vor dem Museum treffen wir uns
das Konzert|*findet|im Park|*statt. ~ The concert takes place in the park. ~ কনসার্টটা পার্কে হবে। ~ im Park findet das Konzert statt
ich|*habe|die Karten|auf den Tisch|*gelegt. ~ I put the tickets on the table. ~ আমি টিকিটগুলো টেবিলে রেখেছি।
die Karten|*liegen|auf dem Tisch. ~ The tickets are on the table. ~ টিকিটগুলো টেবিলে আছে। ~ auf dem Tisch liegen die Karten
wir|*haben|zwischen zwei Freunden|*gesessen. ~ We sat between two friends. ~ আমরা দুই বন্ধুর মাঝখানে বসেছিলাম।`,
  g:`
Wir gehen heute in ___ Oper. ~ die ~ der ~ den ~ Movement to a place: accusative, die Oper. ~ জায়গার দিকে যাওয়া: একুজেটিভ, die Oper।
Die Sängerin steht auf ___ Bühne. ~ der ~ die ~ den ~ Where? Dative: auf der Bühne. ~ কোথায়? ডেটিভ: auf der Bühne।
Ich lege das Programm auf ___ Tisch. ~ den ~ dem ~ der ~ Movement: auf den Tisch. ~ নড়াচড়া: auf den Tisch।
Das Programm liegt auf ___ Tisch. ~ dem ~ den ~ der ~ No movement: auf dem Tisch. ~ নড়াচড়া নেই: auf dem Tisch।
Wir treffen uns ___ dem Kino. ~ vor ~ für ~ ohne ~ vor dem Kino: in front of the cinema. ~ vor dem Kino: সিনেমা হলের সামনে।
Er ___ die Vase auf den Tisch. ~ stellt ~ steht ~ liegt ~ The action is stellen. ~ কাজটি হলো stellen।
Gestern waren wir ___ Museum. ~ im ~ ins ~ in den ~ Where? im Museum. ~ কোথায়? im Museum।
Das Fest findet am Sonntag ___. ~ statt ~ an ~ auf ~ stattfinden splits: findet … statt. ~ stattfinden ভাগ হয়: findet … statt।`,
  d:['Planning an evening|সন্ধ্যার পরিকল্পনা',`
Hast du am Freitag Lust auf ein Konzert? ~ Do you feel like a concert on Friday? ~ শুক্রবার কনসার্টে যাবে?
+ Gern! Wo findet es statt? ~ I’d love to! Where is it? ~ অবশ্যই! কোথায় হবে?
Im Stadtpark, auf der großen Bühne. ~ In the city park, on the big stage. ~ শহরের পার্কে, বড় মঞ্চে।
+ Und was kosten die Karten? ~ And how much are the tickets? ~ আর টিকিটের দাম কত?
Nichts, der Eintritt ist frei. ~ Nothing, admission is free. ~ কিছু না, প্রবেশ বিনা মূল্যে।
+ Super! Wo treffen wir uns? ~ Great! Where shall we meet? ~ দারুণ! আমরা কোথায় দেখা করব?
Um sieben vor dem Eingang? ~ At seven in front of the entrance? ~ সাতটায় প্রবেশপথের সামনে?
+ Abgemacht. Ich bringe eine Decke mit. ~ Deal. I’ll bring a blanket. ~ ঠিক আছে। আমি একটা চাদর নিয়ে আসব।`],
  st:['Karten für zwei',`
Ben wollte Clara ins Theater einladen.|Ben wanted to invite Clara to the theatre.|বেন ক্লারাকে থিয়েটারে নিয়ে যেতে চেয়েছিল।
Er hat zwei teure Karten gekauft.|He bought two expensive tickets.|সে দুটো দামি টিকিট কিনেছিল।
Am Abend hat er die Karten auf den Kühlschrank gelegt.|In the evening he put the tickets on the fridge.|সন্ধ্যায় সে টিকিটগুলো ফ্রিজের ওপর রেখেছিল।
Am nächsten Tag stand er mit Clara vor dem Theater.|The next day he stood in front of the theatre with Clara.|পরদিন সে ক্লারার সঙ্গে থিয়েটারের সামনে দাঁড়িয়ে ছিল।
Er suchte in der Jacke, in der Hose und in der Tasche.|He looked in his jacket, his trousers and his bag.|সে জ্যাকেট, প্যান্ট আর ব্যাগে খুঁজল।
Die Karten lagen noch auf dem Kühlschrank!|The tickets were still on the fridge!|টিকিটগুলো তখনো ফ্রিজের ওপরেই ছিল!
Das Theater war ausverkauft, und es war zu spät.|The theatre was sold out, and it was too late.|থিয়েটারের সব টিকিট শেষ, আর দেরিও হয়ে গেছে।
Ben war rot im Gesicht und entschuldigte sich.|Ben was red in the face and apologised.|বেনের মুখ লাল হয়ে গেল, সে ক্ষমা চাইল।
„Komm“, sagte Clara, „im Park spielt eine Band.“|“Come on,” said Clara, “a band is playing in the park.”|“চলো,” ক্লারা বলল, “পার্কে একটা ব্যান্ড বাজাচ্ছে।”
Sie saßen im Gras und hörten Musik.|They sat on the grass and listened to music.|তারা ঘাসে বসে গান শুনল।
„Das war besser als Theater“, sagte Clara später.|“That was better than the theatre,” said Clara later.|“এটা থিয়েটারের চেয়ে ভালো ছিল,” পরে ক্লারা বলল।
Die Karten hängen heute noch an Bens Kühlschrank.|The tickets are still hanging on Ben’s fridge today.|টিকিটগুলো আজও বেনের ফ্রিজে ঝুলছে।`,`
Wo hat Ben die Karten vergessen? ~ Where did Ben forget the tickets? ~ বেন টিকিটগুলো কোথায় ভুলে এসেছিল? ~ Im Theater ~ In der Tasche ~ Auf dem Kühlschrank ~ 2
Wohin sind Ben und Clara gegangen? ~ Where did Ben and Clara go? ~ বেন ও ক্লারা কোথায় গেল? ~ In den Park ~ Ins Kino ~ Nach Hause ~ 0
Wie fand Clara den Abend? ~ How did Clara find the evening? ~ ক্লারার সন্ধ্যাটা কেমন লেগেছে? ~ Langweilig ~ Besser als Theater ~ Zu laut ~ 1`] },

{ t:'Work and applications|কাজ ও আবেদন', de:'Ich suche eine Stelle', focus:'Polite requests and wishes',
  can:['I can understand simple job adverts.|সহজ চাকরির বিজ্ঞাপন বুঝতে পারি।','I can talk about my experience in an interview.|সাক্ষাৎকারে আমার অভিজ্ঞতার কথা বলতে পারি।','I can make polite requests.|ভদ্রভাবে অনুরোধ করতে পারি।'],
  w:`
das|Vorstellungsgespräch|Vorstellungsgespräche|job interview|চাকরির সাক্ষাৎকার|Morgen habe ich ein Vorstellungsgespräch.|I have a job interview tomorrow.|কাল আমার চাকরির সাক্ষাৎকার আছে।
die|Stellenanzeige|Stellenanzeigen|job advert|চাকরির বিজ্ঞাপন|Ich habe die Stellenanzeige im Internet gelesen.|I read the job advert on the internet.|আমি ইন্টারনেটে চাকরির বিজ্ঞাপনটা পড়েছি।
die|Erfahrung|Erfahrungen|experience|অভিজ্ঞতা|Haben Sie Erfahrung im Verkauf?|Do you have experience in sales?|বিক্রির কাজে আপনার অভিজ্ঞতা আছে?
die|Teilzeit|-|part-time work|খণ্ডকালীন কাজ|Sie arbeitet in Teilzeit.|She works part-time.|সে খণ্ডকালীন কাজ করে।
die|Vollzeit|-|full-time work|পূর্ণকালীন কাজ|Ich suche eine Stelle in Vollzeit.|I’m looking for a full-time job.|আমি পূর্ণকালীন কাজ খুঁজছি।
die|Überstunde|Überstunden|overtime hour|বাড়তি কাজের ঘণ্টা|Diese Woche habe ich vier Überstunden gemacht.|This week I did four hours of overtime.|এই সপ্তাহে আমি চার ঘণ্টা বাড়তি কাজ করেছি।
die|Schicht|Schichten|shift|শিফট|Die Schicht beginnt um sechs.|The shift starts at six.|শিফট ছয়টায় শুরু।
das|Team|Teams|team|দল (কর্মক্ষেত্রের)|Unser Team ist klein.|Our team is small.|আমাদের দলটা ছোট।
die|Unterlage|Unterlagen|document, papers|কাগজপত্র|Bitte schicken Sie uns Ihre Unterlagen.|Please send us your documents.|আপনার কাগজপত্র আমাদের পাঠান।
die|Abteilung|Abteilungen|department|বিভাগ|In welcher Abteilung arbeiten Sie?|Which department do you work in?|আপনি কোন বিভাগে কাজ করেন?
der|Lohn|Löhne|wage|মজুরি|Der Lohn kommt am Monatsende.|The wages come at the end of the month.|মাসের শেষে মজুরি আসে।
die|Kenntnis|Kenntnisse|knowledge, skill|জ্ঞান, দক্ষতা|Er hat gute Kenntnisse in Englisch.|He has good English skills.|ইংরেজিতে তার ভালো দক্ষতা আছে।
der|Traumberuf|Traumberufe|dream job|স্বপ্নের পেশা|Pilotin ist ihr Traumberuf.|Pilot is her dream job.|পাইলট হওয়া তার স্বপ্নের পেশা।
|sich bewerben||to apply|আবেদন করা|Ich bewerbe mich um die Stelle.|I’m applying for the job.|আমি চাকরিটার জন্য আবেদন করছি।
|kündigen||to resign, give notice|চাকরি ছাড়ার নোটিশ দেওয়া|Er hat im Mai gekündigt.|He resigned in May.|সে মে মাসে চাকরি ছেড়েছে।
|einstellen||to hire|নিয়োগ দেওয়া|Die Firma stellt neue Leute ein.|The company is hiring new people.|কোম্পানি নতুন লোক নিচ্ছে।
|erledigen||to get done|কাজ সেরে ফেলা|Ich muss noch etwas erledigen.|I still have something to get done.|আমার আরেকটা কাজ সারতে হবে।
|zuverlässig||reliable|নির্ভরযোগ্য|Sie ist sehr zuverlässig.|She is very reliable.|সে খুব নির্ভরযোগ্য।
|flexibel||flexible|নমনীয়|Meine Arbeitszeiten sind flexibel.|My working hours are flexible.|আমার কাজের সময় নমনীয়।
|erfahren||experienced|অভিজ্ঞ|Wir suchen einen erfahrenen Koch.|We’re looking for an experienced cook.|আমরা একজন অভিজ্ঞ রাঁধুনি খুঁজছি।`,
  tips:[
  { t:'könnte, würde, hätte: polite German|könnte, würde, hätte: ভদ্র জার্মান', x:'To sound polite, use könnten Sie …? (could you), ich hätte gern … (I’d like) and würden Sie …? (would you). The second verb goes to the end.|ভদ্র শোনাতে könnten Sie …? (আপনি কি পারবেন), ich hätte gern … (আমি চাই) আর würden Sie …? (আপনি কি করবেন) ব্যবহার করুন। দ্বিতীয় ক্রিয়া শেষে যায়।', ex:['*könnten|Sie|mir bitte|*helfen? ~ Could you please help me? ~ আপনি কি আমাকে একটু সাহায্য করতে পারবেন?','ich|*hätte|gern|einen Termin ~ I’d like an appointment ~ আমি একটা অ্যাপয়েন্টমেন্ট চাই'] },
  { t:'würde gern: wishes|würde gern: ইচ্ছা', x:'For something you would like to do, say ich würde gern + verb at the end: ich würde, du würdest, er würde, wir würden.|কিছু করতে ইচ্ছা হলে বলুন ich würde gern + শেষে ক্রিয়া: ich würde, du würdest, er würde, wir würden।', ex:['ich|*würde|gern|im Ausland|*arbeiten ~ I’d like to work abroad ~ আমি বিদেশে কাজ করতে চাই'] } ],
  s:`
*könnten|Sie|das bitte|*wiederholen? ~ Could you repeat that, please? ~ আপনি কি এটা আবার বলতে পারবেন?
ich|*hätte|gern|einen Termin|am Montag. ~ I’d like an appointment on Monday. ~ আমি সোমবার একটা অ্যাপয়েন্টমেন্ট চাই। ~ am Montag hätte ich gern einen Termin
sie|*würde|gern|in Teilzeit|*arbeiten. ~ She would like to work part-time. ~ সে খণ্ডকালীন কাজ করতে চায়।
ich|*bewerbe|mich|um die Stelle|als Köchin. ~ I’m applying for the job as a cook. ~ আমি রাঁধুনির চাকরিটার জন্য আবেদন করছি।
wo|*haben|Sie|vorher|*gearbeitet? ~ Where did you work before? ~ আপনি আগে কোথায় কাজ করেছেন?
ich|*habe|drei Jahre|in einem Hotel|*gearbeitet. ~ I worked in a hotel for three years. ~ আমি তিন বছর একটা হোটেলে কাজ করেছি।
*würden|Sie|bitte|hier|*unterschreiben? ~ Would you sign here, please? ~ আপনি কি এখানে একটু সই করবেন?
wir|*suchen|einen freundlichen Kollegen. ~ We’re looking for a friendly colleague. ~ আমরা একজন বন্ধুসুলভ সহকর্মী খুঁজছি।`,
  g:`
___ Sie mir bitte helfen? ~ Könnten ~ Konnten ~ Kannst ~ Polite: könnten with two dots. ~ ভদ্রভাবে: দুই ফোঁটাসহ könnten।
Ich ___ gern einen Kaffee. ~ hätte ~ hatte ~ würde ~ ich hätte gern means I’d like. ~ ich hätte gern মানে আমি চাই।
Er würde gern in Berlin ___. ~ arbeiten ~ arbeitet ~ gearbeitet ~ After würde the basic form stands at the end. ~ würde-এর পরে মূল রূপ শেষে বসে।
Ich bewerbe mich ___ die Stelle. ~ um ~ an ~ über ~ sich bewerben goes with um. ~ sich bewerben-এর সঙ্গে um।
Sie arbeitet seit einem ___ bei uns. ~ Jahr ~ Jahre ~ Jahren ~ seit einem Jahr: one year, dative. ~ seit einem Jahr: এক বছর, ডেটিভ।
Haben Sie ___ im Verkauf? ~ Erfahrung ~ Erfahrungs ~ erfahren ~ The noun is die Erfahrung. ~ বিশেষ্যটি die Erfahrung।
Wir suchen ___ zuverlässige Kollegin. ~ eine ~ einen ~ einer ~ die Kollegin, accusative: eine. ~ die Kollegin, একুজেটিভ: eine।
___ du mir kurz helfen? ~ Würdest ~ Würde ~ Würden ~ du takes würdest. ~ du-এর সঙ্গে würdest।`,
  d:['A job interview|চাকরির সাক্ষাৎকার',`
Guten Tag! Bitte setzen Sie sich. Erzählen Sie etwas über sich. ~ Hello! Please sit down. Tell me something about yourself. ~ শুভ দিন! বসুন। নিজের সম্পর্কে কিছু বলুন।
+ Gern. Ich habe drei Jahre in einem Hotel gearbeitet. ~ Of course. I worked in a hotel for three years. ~ অবশ্যই। আমি তিন বছর একটা হোটেলে কাজ করেছি।
Warum möchten Sie bei uns arbeiten? ~ Why would you like to work here? ~ আপনি আমাদের এখানে কেন কাজ করতে চান?
+ Ihr Restaurant hat einen sehr guten Ruf, und ich koche gern. ~ Your restaurant has a very good reputation, and I like cooking. ~ আপনার রেস্তোরাঁর খুব সুনাম, আর আমি রাঁধতে ভালোবাসি।
Könnten Sie auch am Wochenende arbeiten? ~ Could you work at weekends too? ~ আপনি কি সপ্তাহান্তেও কাজ করতে পারবেন?
+ Ja, das ist kein Problem. Ich bin flexibel. ~ Yes, that’s no problem. I’m flexible. ~ হ্যাঁ, সমস্যা নেই। আমার সময় নমনীয়।
Wann könnten Sie anfangen? ~ When could you start? ~ আপনি কবে শুরু করতে পারবেন?
+ Am ersten März. Ich würde mich sehr freuen. ~ On the first of March. I’d be very happy. ~ পয়লা মার্চ। আমি খুব খুশি হব।`],
  st:['Der falsche Raum',`
Yusuf hatte ein Vorstellungsgespräch bei einer großen Firma.|Yusuf had a job interview at a big company.|একটা বড় কোম্পানিতে ইউসুফের চাকরির সাক্ষাৎকার ছিল।
Er wollte im Büro arbeiten.|He wanted to work in the office.|সে অফিসে কাজ করতে চেয়েছিল।
Am Morgen war er sehr nervös.|In the morning he was very nervous.|সকালে সে খুব নার্ভাস ছিল।
Er ging in Raum 205 und setzte sich.|He went into room 205 and sat down.|সে ২০৫ নম্বর কক্ষে গিয়ে বসল।
Eine Frau fragte: „Können Sie gut kochen?“|A woman asked: “Can you cook well?”|এক নারী জিজ্ঞেস করলেন: “আপনি কি ভালো রাঁধতে পারেন?”
Yusuf war überrascht, aber er sagte die Wahrheit.|Yusuf was surprised, but he told the truth.|ইউসুফ অবাক হলো, তবে সত্যিটাই বলল।
„Ja, ich koche jeden Tag für meine Familie.“|“Yes, I cook for my family every day.”|“হ্যাঁ, আমি প্রতিদিন পরিবারের জন্য রাঁধি।”
Sie sprachen lange über Gewürze und Rezepte.|They talked for a long time about spices and recipes.|তাঁরা মসলা ও রেসিপি নিয়ে অনেকক্ষণ কথা বললেন।
Dann sagte die Frau: „Wir suchen einen Koch für die Kantine.“|Then the woman said: “We are looking for a cook for the canteen.”|তারপর তিনি বললেন: “আমরা ক্যান্টিনের জন্য একজন রাঁধুনি খুঁজছি।”
Yusuf war im falschen Raum!|Yusuf was in the wrong room!|ইউসুফ ভুল কক্ষে ছিল!
Er lachte und dachte kurz nach.|He laughed and thought for a moment.|সে হেসে একটু ভাবল।
Heute ist er der beliebteste Koch in der Firma.|Today he is the most popular cook in the company.|আজ সে কোম্পানির সবচেয়ে জনপ্রিয় রাঁধুনি।`,`
Welche Arbeit wollte Yusuf zuerst? ~ What work did Yusuf want at first? ~ ইউসুফ প্রথমে কী কাজ চেয়েছিল? ~ Arbeit im Büro ~ Arbeit als Koch ~ Arbeit als Fahrer ~ 0
Was war das Problem? ~ What was the problem? ~ সমস্যাটা কী ছিল? ~ Er war zu spät. ~ Er war im falschen Raum. ~ Er war krank. ~ 1
Was macht Yusuf heute? ~ What does Yusuf do today? ~ ইউসুফ এখন কী করে? ~ Er sucht noch Arbeit. ~ Er arbeitet im Büro. ~ Er kocht in der Kantine. ~ 2`] },

{ t:'Health and sport|স্বাস্থ্য ও খেলাধুলা', de:'Bleib gesund!', focus:'Giving advice, and genitive names',
  can:['I can describe health problems in detail.|স্বাস্থ্যের সমস্যা বিস্তারিত বলতে পারি।','I can give and understand advice.|পরামর্শ দিতে ও বুঝতে পারি।','I can talk about sport and a healthy life.|খেলাধুলা ও সুস্থ জীবন নিয়ে কথা বলতে পারি।'],
  w:`
die|Ernährung|-|diet, nutrition|খাদ্যাভ্যাস, পুষ্টি|Eine gute Ernährung ist wichtig.|A good diet is important.|ভালো খাদ্যাভ্যাস গুরুত্বপূর্ণ।
die|Bewegung|Bewegungen|exercise, movement|শরীরচর্চা, নড়াচড়া|Du brauchst mehr Bewegung.|You need more exercise.|তোমার আরও শরীরচর্চা দরকার।
das|Gewicht|Gewichte|weight|ওজন|Er möchte Gewicht verlieren.|He wants to lose weight.|সে ওজন কমাতে চায়।
der|Muskel|Muskeln|muscle|পেশি|Meine Muskeln tun weh.|My muscles hurt.|আমার পেশিতে ব্যথা।
die|Verletzung|Verletzungen|injury|আঘাত|Die Verletzung ist nicht schlimm.|The injury isn’t bad.|আঘাতটা গুরুতর নয়।
der|Verband|Verbände|bandage|ব্যান্ডেজ|Der Arzt macht einen Verband.|The doctor puts on a bandage.|ডাক্তার ব্যান্ডেজ করছেন।
die|Untersuchung|Untersuchungen|examination|পরীক্ষা (ডাক্তারি)|Die Untersuchung dauert zehn Minuten.|The examination takes ten minutes.|পরীক্ষায় দশ মিনিট লাগে।
die|Tropfen|=|drops (medicine)|ড্রপ (ওষুধ)|Nehmen Sie die Tropfen dreimal täglich.|Take the drops three times a day.|দিনে তিনবার ড্রপ নিন।
der|Wettkampf|Wettkämpfe|competition|প্রতিযোগিতা|Am Sonntag ist der Wettkampf.|The competition is on Sunday.|রবিবার প্রতিযোগিতা।
das|Tor|Tore|goal, gate|গোল, ফটক|Sie hat ein Tor geschossen.|She scored a goal.|সে একটা গোল করেছে।
der|Stress|-|stress|মানসিক চাপ|Ich habe viel Stress im Büro.|I have a lot of stress at the office.|অফিসে আমার অনেক চাপ।
der|Schlaf|-|sleep|ঘুম|Acht Stunden Schlaf sind gut.|Eight hours of sleep are good.|আট ঘণ্টা ঘুম ভালো।
|abnehmen||to lose weight|ওজন কমানো|Er hat fünf Kilo abgenommen.|He has lost five kilos.|সে পাঁচ কেজি ওজন কমিয়েছে।
|zunehmen||to gain weight|ওজন বাড়া|Im Winter nehme ich immer zu.|I always gain weight in winter.|শীতে আমার সবসময় ওজন বাড়ে।
|sich verletzen||to hurt oneself|আঘাত পাওয়া|Sie hat sich am Knie verletzt.|She hurt her knee.|সে হাঁটুতে আঘাত পেয়েছে।
|sich bewegen||to move, exercise|নড়াচড়া করা, শরীরচর্চা করা|Ich bewege mich zu wenig.|I don’t get enough exercise.|আমি খুব কম নড়াচড়া করি।
|atmen||to breathe|শ্বাস নেওয়া|Atmen Sie tief ein!|Breathe in deeply!|গভীর শ্বাস নিন!
|verschreiben||to prescribe|ওষুধ লিখে দেওয়া|Die Ärztin hat mir Tabletten verschrieben.|The doctor prescribed me tablets.|ডাক্তার আমাকে ট্যাবলেট লিখে দিয়েছেন।
|fit||fit|ফিট, সবল|Sie ist mit siebzig noch sehr fit.|She’s still very fit at seventy.|সত্তরেও তিনি খুব ফিট।
|ungesund||unhealthy|অস্বাস্থ্যকর|Zu viel Zucker ist ungesund.|Too much sugar is unhealthy.|বেশি চিনি অস্বাস্থ্যকর।`,
  tips:[
  { t:'du solltest: advice|du solltest: পরামর্শ', x:'For friendly advice, use sollte + verb at the end: ich sollte, du solltest, er sollte, Sie sollten. An order is stronger: Trink mehr Wasser!|বন্ধুসুলভ পরামর্শে sollte + শেষে ক্রিয়া: ich sollte, du solltest, er sollte, Sie sollten। আদেশ আরও জোরালো: Trink mehr Wasser!', ex:['du|*solltest|mehr|*schlafen ~ You should sleep more ~ তোমার আরও ঘুমানো উচিত','Sie|*sollten|zum Arzt|*gehen ~ You should see a doctor ~ আপনার ডাক্তারের কাছে যাওয়া উচিত'] },
  { t:'Orders to du, ihr and Sie|du, ihr ও Sie-কে আদেশ', x:'du: take away -st and du (du trinkst, Trink!). Verbs with e to i keep the i: Nimm! Iss! ihr: the same form without ihr (Trinkt!). Sie: verb + Sie (Trinken Sie!).|du: -st ও du বাদ দিন (du trinkst, Trink!)। e থেকে i হওয়া ক্রিয়ায় i থাকে: Nimm! Iss! ihr: ihr ছাড়া একই রূপ (Trinkt!)। Sie: ক্রিয়া + Sie (Trinken Sie!)।', ex:['*nimm|die Tabletten|nach dem Essen ~ Take the tablets after eating ~ খাওয়ার পরে ট্যাবলেট খাও'] } ],
  s:`
du|*solltest|mehr Wasser|*trinken. ~ You should drink more water. ~ তোমার আরও পানি খাওয়া উচিত।
*nehmen|Sie|die Tropfen|dreimal täglich! ~ Take the drops three times a day! ~ দিনে তিনবার ড্রপ নিন!
sie|*hat|sich|beim Sport|*verletzt. ~ She hurt herself doing sport. ~ খেলতে গিয়ে সে আঘাত পেয়েছে।
seit wann|*haben|Sie|die Schmerzen? ~ How long have you had the pain? ~ আপনার ব্যথা কবে থেকে?
*iss|nicht|so viel Zucker! ~ Don’t eat so much sugar! ~ এত চিনি খেয়ো না!
wir|*sollten|uns|mehr|*bewegen. ~ We should exercise more. ~ আমাদের আরও শরীরচর্চা করা উচিত।
die Ärztin|*hat|mir|ein Medikament|*verschrieben. ~ The doctor prescribed me medicine. ~ ডাক্তার আমাকে একটা ওষুধ লিখে দিয়েছেন।
*geht|früher|ins Bett,|Kinder! ~ Go to bed earlier, children! ~ তাড়াতাড়ি ঘুমাতে যাও, বাচ্চারা!`,
  g:`
Du ___ weniger arbeiten. ~ solltest ~ sollte ~ sollten ~ du takes solltest. ~ du-এর সঙ্গে solltest।
___ mehr Obst, Tim! ~ Iss ~ Esst ~ Essen ~ Order to one friend: Iss! ~ একজন বন্ধুকে আদেশ: Iss!
___ Sie bitte tief ein! ~ Atmen ~ Atme ~ Atmet ~ Polite order: verb + Sie. ~ ভদ্র আদেশ: ক্রিয়া + Sie।
Ich habe seit drei ___ Fieber. ~ Tagen ~ Tage ~ Tag ~ seit takes the dative: drei Tagen. ~ seit-এর পরে ডেটিভ: drei Tagen।
Er hat sich am Fuß ___. ~ verletzt ~ geverletzt ~ verletzen ~ ver- verbs take no ge-. ~ ver- যুক্ত ক্রিয়ায় ge- বসে না।
Kinder, ___ bitte leise! ~ seid ~ sei ~ sind ~ Order to several friends: seid! ~ কয়েকজনকে আদেশ: seid!
Nehmen Sie die Tabletten ___ dem Essen. ~ nach ~ für ~ ohne ~ nach takes the dative: nach dem Essen. ~ nach-এর পরে ডেটিভ: nach dem Essen।
Im letzten Jahr habe ich fünf Kilo ___. ~ abgenommen ~ geabnehmen ~ abnehmen ~ abnehmen, abgenommen: -ge- in the middle. ~ abnehmen, abgenommen: -ge- মাঝখানে।`,
  d:['At the doctor’s|ডাক্তারের কাছে',`
Was fehlt Ihnen denn? ~ What’s the matter? ~ আপনার কী সমস্যা?
+ Mein Rücken tut seit einer Woche weh. ~ My back has been hurting for a week. ~ এক সপ্তাহ ধরে আমার পিঠে ব্যথা।
Sitzen Sie viel bei der Arbeit? ~ Do you sit a lot at work? ~ কাজে কি অনেক বসে থাকেন?
+ Ja, acht Stunden am Tag am Computer. ~ Yes, eight hours a day at the computer. ~ হ্যাঁ, দিনে আট ঘণ্টা কম্পিউটারের সামনে।
Sie sollten sich mehr bewegen. Schwimmen Sie gern? ~ You should move more. Do you like swimming? ~ আপনার আরও নড়াচড়া করা উচিত। সাঁতার ভালো লাগে?
+ Ja, aber ich habe wenig Zeit. ~ Yes, but I don’t have much time. ~ হ্যাঁ, কিন্তু সময় কম।
Zweimal pro Woche reicht. Und machen Sie öfter eine Pause. ~ Twice a week is enough. And take a break more often. ~ সপ্তাহে দুবারই যথেষ্ট। আর ঘন ঘন বিরতি নিন।
+ Gut, das versuche ich. Vielen Dank! ~ All right, I’ll try that. Thank you very much! ~ ঠিক আছে, চেষ্টা করব। অনেক ধন্যবাদ!`],
  st:['Der langsamste Läufer',`
Herr Vogel war fünfzig und hat sich fast nie bewegt.|Mr Vogel was fifty and hardly ever exercised.|মিস্টার ফোগেলের বয়স পঞ্চাশ, আর তিনি প্রায় কখনোই শরীরচর্চা করতেন না।
„Sie sollten Sport machen“, hat seine Ärztin gesagt.|“You should do some sport,” his doctor said.|“আপনার খেলাধুলা করা উচিত,” তাঁর ডাক্তার বলেছিলেন।
Also ist er jeden Morgen im Park gelaufen.|So he ran in the park every morning.|তাই তিনি রোজ সকালে পার্কে দৌড়াতেন।
Zuerst nur fünf Minuten, dann zehn, dann dreißig.|At first only five minutes, then ten, then thirty.|প্রথমে মাত্র পাঁচ মিনিট, তারপর দশ, তারপর ত্রিশ।
Ein alter Hund ist immer neben ihm gelaufen.|An old dog always ran next to him.|একটা বুড়ো কুকুর সবসময় তাঁর পাশে দৌড়াত।
Nach einem Jahr hat sich Herr Vogel für einen Lauf angemeldet.|After a year Mr Vogel signed up for a race.|এক বছর পরে মিস্টার ফোগেল একটা দৌড়ে নাম লেখালেন।
Zehn Kilometer! Seine Freunde haben gelacht.|Ten kilometres! His friends laughed.|দশ কিলোমিটার! তাঁর বন্ধুরা হেসেছিল।
Am Sonntag war er der langsamste von allen.|On Sunday he was the slowest of all.|রবিবার তিনি ছিলেন সবার মধ্যে সবচেয়ে ধীর।
Aber er hat nicht aufgehört.|But he did not stop.|কিন্তু তিনি থামেননি।
Am Ziel haben alle laut geklatscht.|At the finish everybody clapped loudly.|শেষ সীমায় সবাই জোরে হাততালি দিল।
Dort wartete auch der alte Hund.|The old dog was waiting there too.|সেখানে বুড়ো কুকুরটাও অপেক্ষা করছিল।
Seitdem wohnt er bei Herrn Vogel.|Since then it has lived with Mr Vogel.|তারপর থেকে সে মিস্টার ফোগেলের সঙ্গেই থাকে।`,`
Warum hat Herr Vogel mit Sport angefangen? ~ Why did Mr Vogel start doing sport? ~ মিস্টার ফোগেল কেন খেলাধুলা শুরু করলেন? ~ Seine Ärztin hat es gesagt. ~ Sein Hund brauchte Bewegung. ~ Seine Freunde wollten es. ~ 0
Wie weit war der Lauf? ~ How long was the race? ~ দৌড়টা কত দূরের ছিল? ~ Fünf Kilometer ~ Zehn Kilometer ~ Dreißig Kilometer ~ 1
Wie ist der Lauf für ihn ausgegangen? ~ How did the race end for him? ~ দৌড়ে তাঁর ফল কী হলো? ~ Er hat gewonnen. ~ Er hat aufgehört. ~ Er war der Langsamste, aber er ist angekommen. ~ 2`] },

{ t:'Because, that, when, if|weil, dass, wenn: লম্বা বাক্য', de:'Ich glaube, dass …', focus:'Longer sentences',
  can:['I can give reasons.|কারণ বলতে পারি।','I can say what I think or hope.|আমি কী ভাবি বা আশা করি তা বলতে পারি।','I can say what happens when or if something is true.|কোনো শর্তে কী হয় তা বলতে পারি।'],
  w:`
die|Meinung|Meinungen|opinion|মতামত|Was ist deine Meinung?|What’s your opinion?|তোমার মতামত কী?
die|Hoffnung|Hoffnungen|hope|আশা|Wir haben noch Hoffnung.|We still have hope.|আমাদের এখনো আশা আছে।
der|Wunsch|Wünsche|wish|ইচ্ছা|Mein größter Wunsch ist ein Garten.|My biggest wish is a garden.|আমার সবচেয়ে বড় ইচ্ছা একটা বাগান।
das|Ziel|Ziele|goal, destination|লক্ষ্য, গন্তব্য|Mein Ziel ist die B1-Prüfung.|My goal is the B1 exam.|আমার লক্ষ্য B1 পরীক্ষা।
die|Zukunft|-|future|ভবিষ্যৎ|Sie macht Pläne für die Zukunft.|She’s making plans for the future.|সে ভবিষ্যতের পরিকল্পনা করছে।
die|Bedingung|Bedingungen|condition|শর্ত|Das ist die einzige Bedingung.|That’s the only condition.|এটাই একমাত্র শর্ত।
die|Möglichkeit|Möglichkeiten|possibility|সম্ভাবনা, সুযোগ|Es gibt zwei Möglichkeiten.|There are two possibilities.|দুটো সুযোগ আছে।
die|Gelegenheit|Gelegenheiten|opportunity|সুযোগ|Das ist eine gute Gelegenheit.|That’s a good opportunity.|এটা একটা ভালো সুযোগ।
|dass||that|যে|Ich weiß, dass du recht hast.|I know that you’re right.|আমি জানি যে তুমি ঠিক বলছ।
|deshalb||that’s why, therefore|তাই, এ জন্য|Es regnet, deshalb bleiben wir zu Hause.|It’s raining, so we’re staying at home.|বৃষ্টি হচ্ছে, তাই আমরা বাসায় থাকছি।
|trotzdem||nevertheless|তবু|Es ist kalt, trotzdem gehe ich schwimmen.|It’s cold, but I’m going swimming anyway.|ঠান্ডা, তবু আমি সাঁতার কাটতে যাচ্ছি।
|obwohl||although|যদিও|Er arbeitet, obwohl er krank ist.|He’s working although he’s ill.|সে অসুস্থ হলেও কাজ করছে।
|sonst||otherwise|নইলে|Beeil dich, sonst kommen wir zu spät!|Hurry up, otherwise we’ll be late!|তাড়াতাড়ি করো, নইলে দেরি হবে!
|falls||in case, if|যদি|Falls du Zeit hast, ruf mich an.|If you have time, call me.|সময় পেলে আমাকে ফোন কোরো।
|merken||to notice|টের পাওয়া|Ich habe nichts gemerkt.|I didn’t notice anything.|আমি কিছু টের পাইনি।
|beschließen||to decide|সিদ্ধান্ত নেওয়া|Wir haben beschlossen umzuziehen.|We decided to move.|আমরা বাসা বদলানোর সিদ্ধান্ত নিয়েছি।
|sich vorstellen||to imagine, introduce oneself|কল্পনা করা, নিজের পরিচয় দেওয়া|Das kann ich mir gut vorstellen.|I can well imagine that.|সেটা আমি ভালোই কল্পনা করতে পারি।
|behaupten||to claim|দাবি করা|Er behauptet, dass er alles weiß.|He claims that he knows everything.|সে দাবি করে যে সে সব জানে।
|sicher||sure, safe|নিশ্চিত, নিরাপদ|Bist du sicher?|Are you sure?|তুমি কি নিশ্চিত?
|wahrscheinlich||probably|সম্ভবত|Wahrscheinlich kommt sie später.|She’ll probably come later.|সে সম্ভবত পরে আসবে।`,
  tips:[
  { t:'weil and dass send the verb to the end|weil ও dass ক্রিয়াকে শেষে পাঠায়', x:'After weil (because), dass (that), wenn (if, when) and obwohl (although), the verb moves to the very end of that part. There is always a comma.|weil (কারণ), dass (যে), wenn (যদি, যখন) ও obwohl (যদিও)-এর পরে ক্রিয়া সেই অংশের একদম শেষে যায়। সবসময় একটি কমা থাকে।', ex:['ich|*bleibe|zu Hause,|weil ich krank|*bin ~ I’m staying at home because I’m ill ~ আমি অসুস্থ বলে বাসায় থাকছি','ich|*glaube,|dass er heute|*kommt ~ I think that he’s coming today ~ আমার মনে হয় সে আজ আসবে'] },
  { t:'Starting with wenn; and deshalb|wenn দিয়ে শুরু; আর deshalb', x:'If you start with the wenn part, the main verb comes straight after the comma. deshalb and trotzdem count as place one, so the verb follows them directly.|wenn অংশ দিয়ে শুরু করলে কমার ঠিক পরেই মূল ক্রিয়া আসে। deshalb ও trotzdem প্রথম স্থান নেয়, তাই তার ঠিক পরেই ক্রিয়া বসে।', ex:['wenn es|*regnet,|*bleiben|wir|zu Hause ~ If it rains, we stay at home ~ বৃষ্টি হলে আমরা বাসায় থাকি','ich|*bin|müde,|deshalb|*gehe|ich|ins Bett ~ I’m tired, so I’m going to bed ~ আমি ক্লান্ত, তাই ঘুমাতে যাচ্ছি'] } ],
  s:`
ich|*lerne|Deutsch,|weil ich in Wien|*arbeite. ~ I’m learning German because I work in Vienna. ~ আমি ভিয়েনায় কাজ করি বলে জার্মান শিখছি।
sie|*sagt,|dass sie keine Zeit|*hat. ~ She says that she has no time. ~ সে বলে যে তার সময় নেই।
wenn ich Zeit|*habe,|*besuche|ich|dich. ~ If I have time, I’ll visit you. ~ সময় পেলে আমি তোমার কাছে যাব।
er|*geht|zur Arbeit,|obwohl er krank|*ist. ~ He’s going to work although he’s ill. ~ সে অসুস্থ হলেও কাজে যাচ্ছে।
es|*regnet,|deshalb|*nehmen|wir|den Bus. ~ It’s raining, so we’re taking the bus. ~ বৃষ্টি হচ্ছে, তাই আমরা বাসে যাচ্ছি।
ich|*hoffe,|dass du bald gesund|*wirst. ~ I hope that you get well soon. ~ আশা করি তুমি তাড়াতাড়ি সুস্থ হবে।
warum|*kommst|du|nicht|*mit? ~ Why aren’t you coming along? ~ তুমি সঙ্গে আসছ না কেন?
wir|*bleiben|zu Hause,|weil das Wetter schlecht|*ist. ~ We’re staying at home because the weather is bad. ~ আবহাওয়া খারাপ বলে আমরা বাসায় থাকছি।`,
  g:`
Ich komme nicht, ___ ich krank bin. ~ weil ~ denn ~ deshalb ~ The verb is at the end, so weil. ~ ক্রিয়া শেষে, তাই weil।
Ich glaube, dass er morgen ___. ~ kommt ~ kommen ~ komm ~ After dass the verb is at the end: er kommt. ~ dass-এর পরে ক্রিয়া শেষে: er kommt।
Wenn es kalt ist, ___ ich Tee. ~ trinke ~ ich trinke ~ trinken ~ After the comma the main verb comes first. ~ কমার পরে মূল ক্রিয়া আগে আসে।
Er ist müde, ___ geht er ins Bett. ~ deshalb ~ weil ~ dass ~ deshalb + verb in place two. ~ deshalb + দ্বিতীয় স্থানে ক্রিয়া।
Sie arbeitet, ___ sie Ferien hat. ~ obwohl ~ deshalb ~ trotzdem ~ A surprise, verb at the end: obwohl. ~ অপ্রত্যাশিত, ক্রিয়া শেষে: obwohl।
Es ist teuer, ___ kaufe ich es. ~ trotzdem ~ obwohl ~ weil ~ trotzdem + verb in place two. ~ trotzdem + দ্বিতীয় স্থানে ক্রিয়া।
Ich weiß, ___ du recht hast. ~ dass ~ das ~ denn ~ dass with two s joins sentences. ~ দুটি s-সহ dass বাক্য জোড়ে।
Beeil dich, ___ verpassen wir den Zug! ~ sonst ~ weil ~ wenn ~ sonst means otherwise. ~ sonst মানে নইলে।`,
  d:['Plans for the future|ভবিষ্যতের পরিকল্পনা',`
Warum lernst du eigentlich Deutsch? ~ Why are you learning German, actually? ~ তুমি আসলে জার্মান শিখছ কেন?
+ Weil ich in Deutschland studieren möchte. ~ Because I’d like to study in Germany. ~ কারণ আমি জার্মানিতে পড়তে চাই।
Toll! Und was machst du, wenn du fertig bist? ~ Great! And what will you do when you’ve finished? ~ দারুণ! আর পড়া শেষ হলে কী করবে?
+ Ich hoffe, dass ich dort eine Stelle finde. ~ I hope that I’ll find a job there. ~ আশা করি সেখানে একটা চাকরি পাব।
Ich glaube, dass du das schaffst. ~ I believe you can do it. ~ আমার বিশ্বাস তুমি পারবে।
+ Danke! Obwohl die Grammatik manchmal schwer ist. ~ Thanks! Although the grammar is sometimes hard. ~ ধন্যবাদ! যদিও ব্যাকরণ মাঝে মাঝে কঠিন।
Wenn du willst, können wir zusammen lernen. ~ If you want, we can study together. ~ চাইলে আমরা একসঙ্গে পড়তে পারি।
+ Das ist eine gute Idee, dann macht es mehr Spaß. ~ That’s a good idea, then it’s more fun. ~ ভালো বুদ্ধি, তাহলে আরও মজা হবে।`],
  st:['Der Brief an mich',`
Als Mira fünfzehn war, hat sie einen Brief geschrieben.|When Mira was fifteen, she wrote a letter.|মীরার বয়স যখন পনেরো, সে একটা চিঠি লিখেছিল।
Der Brief war an sie selbst, zehn Jahre später.|The letter was to herself, ten years later.|চিঠিটা ছিল নিজের কাছে, দশ বছর পরের মীরার কাছে।
Heute ist sie fünfundzwanzig und öffnet ihn.|Today she is twenty-five and opens it.|আজ তার বয়স পঁচিশ, আর সে চিঠিটা খোলে।
„Ich hoffe, dass du Tierärztin bist“, steht dort.|“I hope that you are a vet,” it says.|সেখানে লেখা: “আশা করি তুমি পশু চিকিৎসক হয়েছ।”
Mira lächelt, weil sie heute Busfahrerin ist.|Mira smiles because today she is a bus driver.|মীরা হাসে, কারণ সে এখন বাসচালক।
„Ich glaube, dass du in Paris wohnst.“|“I think that you live in Paris.”|“আমার মনে হয় তুমি প্যারিসে থাকো।”
Aber sie wohnt noch immer in Dortmund.|But she still lives in Dortmund.|কিন্তু সে এখনো ডর্টমুন্ডেই থাকে।
Zuerst ist Mira ein bisschen traurig.|At first Mira is a little sad.|প্রথমে মীরার একটু মন খারাপ হয়।
Dann liest sie den letzten Satz.|Then she reads the last sentence.|তারপর সে শেষ বাক্যটা পড়ে।
„Wenn alles anders ist, ist es auch gut. Hauptsache, du lachst oft.“|“If everything is different, that’s fine too. The main thing is that you laugh often.”|“সবকিছু অন্য রকম হলেও ভালো। আসল কথা, তুমি যেন প্রায়ই হাসো।”
Mira denkt an ihre Freunde, ihre Katze und die Kinder im Bus.|Mira thinks of her friends, her cat and the children on the bus.|মীরা তার বন্ধুদের, বিড়াল আর বাসের বাচ্চাদের কথা ভাবে।
Dann nimmt sie ein Blatt Papier und schreibt einen neuen Brief.|Then she takes a sheet of paper and writes a new letter.|তারপর সে একটা কাগজ নিয়ে নতুন চিঠি লেখে।`,`
Wer hat den Brief geschrieben? ~ Who wrote the letter? ~ চিঠিটা কে লিখেছে? ~ Mira selbst ~ Miras Mutter ~ Eine Freundin ~ 0
Was ist Mira heute von Beruf? ~ What is Mira’s job today? ~ মীরার পেশা এখন কী? ~ Tierärztin ~ Lehrerin ~ Busfahrerin ~ 2
Was ist im Brief am wichtigsten? ~ What matters most in the letter? ~ চিঠিতে সবচেয়ে গুরুত্বপূর্ণ কী? ~ Viel Geld ~ Oft lachen ~ In Paris leben ~ 1`] }
];
