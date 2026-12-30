// Level B2: 9 units. The format is explained at the top of a2.js.
export default [
{ t:'Arguing a point|যুক্তি দিয়ে কথা বলা', de:'Dafür spricht, dass …', focus:'Linking arguments: zwar … aber, dennoch, folglich',
  can:['I can build an argument step by step.|ধাপে ধাপে যুক্তি সাজাতে পারি।','I can weigh up different sides of a question.|কোনো প্রশ্নের নানা দিক বিচার করতে পারি।','I can react to counter-arguments.|পাল্টা যুক্তির জবাব দিতে পারি।'],
  w:`
die|These|Thesen|thesis, claim|মূল দাবি|Ihre These ist gewagt.|Your claim is bold.|আপনার দাবিটা সাহসী।
das|Gegenargument|Gegenargumente|counter-argument|পাল্টা যুক্তি|Ein Gegenargument fällt mir sofort ein.|A counter-argument comes to mind at once.|একটা পাল্টা যুক্তি সঙ্গে সঙ্গে মাথায় আসে।
der|Aspekt|Aspekte|aspect|দিক|Dieser Aspekt fehlt noch.|This aspect is still missing.|এই দিকটা এখনো বাদ আছে।
die|Schlussfolgerung|Schlussfolgerungen|conclusion|সিদ্ধান্ত, উপসংহার|Diese Schlussfolgerung ist falsch.|This conclusion is wrong.|এই সিদ্ধান্তটা ভুল।
der|Einwand|Einwände|objection|আপত্তি|Gibt es Einwände gegen den Plan?|Are there any objections to the plan?|পরিকল্পনাটা নিয়ে কোনো আপত্তি আছে?
der|Widerspruch|Widersprüche|contradiction|স্ববিরোধ|Das ist doch ein Widerspruch!|But that’s a contradiction!|এটা তো স্ববিরোধী!
das|Verständnis|-|understanding|বোঝাপড়া, সহানুভূতি|Danke für Ihr Verständnis.|Thank you for your understanding.|বোঝার জন্য ধন্যবাদ।
die|Auseinandersetzung|Auseinandersetzungen|dispute, close study|বিরোধ, গভীর আলোচনা|Die Auseinandersetzung dauerte Jahre.|The dispute lasted for years.|বিরোধটা বহু বছর চলেছে।
die|Überzeugung|Überzeugungen|conviction|দৃঢ় বিশ্বাস|Er handelt aus Überzeugung.|He acts out of conviction.|সে দৃঢ় বিশ্বাস থেকে কাজ করে।
der|Beleg|Belege|evidence, receipt|প্রমাণ, রসিদ|Für diese Behauptung fehlen Belege.|There is no evidence for this claim.|এই দাবির কোনো প্রমাণ নেই।
|argumentieren||to argue (give reasons)|যুক্তি দেওয়া|Sie argumentiert sehr geschickt.|She argues very skilfully.|সে খুব দক্ষতার সঙ্গে যুক্তি দেয়।
|abwägen||to weigh up|বিচার-বিবেচনা করা|Man muss die Vor- und Nachteile abwägen.|You have to weigh up the pros and cons.|সুবিধা-অসুবিধা বিচার করতে হয়।
|widerlegen||to refute|ভুল প্রমাণ করা|Die Theorie wurde widerlegt.|The theory was refuted.|তত্ত্বটা ভুল প্রমাণিত হয়েছে।
|einräumen||to concede|স্বীকার করে নেওয়া|Ich räume ein, dass das schwierig ist.|I concede that it’s difficult.|মানছি যে এটা কঠিন।
|voraussetzen||to presuppose|আগে থেকে ধরে নেওয়া|Der Kurs setzt gute Kenntnisse voraus.|The course presupposes good knowledge.|কোর্সটার জন্য আগে থেকে ভালো জ্ঞান দরকার।
|umstritten||controversial|বিতর্কিত|Das Projekt ist umstritten.|The project is controversial.|প্রকল্পটা বিতর্কিত।
|nachvollziehbar||comprehensible|বোধগম্য, যুক্তিগ্রাহ্য|Ihre Entscheidung ist nachvollziehbar.|Your decision is understandable.|আপনার সিদ্ধান্তটা বোধগম্য।
|entscheidend||decisive|নির্ণায়ক|Das ist der entscheidende Punkt.|That’s the decisive point.|এটাই আসল নির্ণায়ক বিষয়।
|folglich||consequently|ফলে|Er lernte nicht, folglich fiel er durch.|He didn’t study, consequently he failed.|সে পড়েনি, ফলে ফেল করেছে।
|immerhin||at least, after all|অন্তত, তবু তো|Immerhin hast du es versucht.|At least you tried.|অন্তত তুমি চেষ্টা তো করেছ।`,
  tips:[
  { t:'zwar … aber: admit, then object|zwar … aber: মেনে নিয়ে আপত্তি', x:'zwar admits a point and aber brings your own: Das ist zwar teuer, aber es lohnt sich. zwar stands after the verb or in place one.|zwar একটি যুক্তি মেনে নেয়, aber নিজেরটা আনে: Das ist zwar teuer, aber es lohnt sich। zwar ক্রিয়ার পরে বা প্রথম স্থানে বসে।', ex:['der Weg|*ist|zwar|lang,|aber|sehr schön ~ The way may be long, but it’s very beautiful ~ পথটা লম্বা বটে, তবে খুব সুন্দর'] },
  { t:'dennoch, folglich, demnach|dennoch, folglich, demnach', x:'These words link two main sentences and take place one, so the verb follows at once: Es regnete, dennoch gingen wir los.|এই শব্দগুলো দুটি প্রধান বাক্য জোড়ে ও প্রথম স্থান নেয়, তাই ঠিক পরেই ক্রিয়া: Es regnete, dennoch gingen wir los।', ex:['die Kosten|*steigen,|folglich|*müssen|wir|*sparen ~ Costs are rising, consequently we have to save ~ খরচ বাড়ছে, ফলে আমাদের সাশ্রয় করতে হবে'] } ],
  s:`
das Argument|*ist|zwar|interessant,|aber|nicht überzeugend. ~ The argument may be interesting, but it’s not convincing. ~ যুক্তিটা আকর্ষণীয় বটে, তবে বিশ্বাসযোগ্য নয়।
dafür|*spricht,|dass viele Menschen Zeit|*sparen. ~ One point in favour is that many people save time. ~ এর পক্ষে যুক্তি হলো, অনেকের সময় বাঁচে।
dagegen|*spricht,|dass es sehr teuer|*ist. ~ One point against it is that it’s very expensive. ~ এর বিপক্ষে যুক্তি হলো, এটা খুব দামি।
die Zahlen|*sind|schlecht,|dennoch|*bleiben|wir|optimistisch. ~ The figures are bad, nevertheless we remain optimistic. ~ সংখ্যাগুলো খারাপ, তবু আমরা আশাবাদী।
man|*muss|die Vor- und Nachteile|genau|*abwägen. ~ You have to weigh up the pros and cons carefully. ~ সুবিধা-অসুবিধা ভালো করে বিচার করতে হয়।
ich|*räume|*ein,|dass ich mich geirrt|*habe. ~ I admit that I was wrong. ~ স্বীকার করছি, আমার ভুল হয়েছিল।
niemand|*konnte|ihre These|*widerlegen. ~ Nobody could refute her thesis. ~ কেউ তাঁর দাবি খণ্ডন করতে পারেনি।
dieser Punkt|*ist|für mich|entscheidend. ~ This point is decisive for me. ~ এই বিষয়টাই আমার কাছে নির্ণায়ক। ~ für mich ist dieser Punkt entscheidend`,
  g:`
Das Buch ist ___ dick, aber leicht zu lesen. ~ zwar ~ obwohl ~ dennoch ~ zwar … aber belong together. ~ zwar … aber একসঙ্গে চলে।
Er war krank, ___ ging er zur Arbeit. ~ dennoch ~ obwohl ~ weil ~ A main sentence follows with the verb second: dennoch. ~ পরে প্রধান বাক্য, ক্রিয়া দ্বিতীয় স্থানে: dennoch।
Der Strom fiel aus, ___ blieb das Büro geschlossen. ~ folglich ~ weil ~ sodass ~ A result as a main sentence: folglich + verb. ~ প্রধান বাক্যে ফলাফল: folglich + ক্রিয়া।
Gibt es Einwände ___ diesen Vorschlag? ~ gegen ~ für ~ über ~ Einwand goes with gegen. ~ Einwand-এর সঙ্গে gegen।
Für diese Lösung ___, dass sie billig ist. ~ spricht ~ sagt ~ redet ~ für etwas sprechen: to be in favour. ~ für etwas sprechen: পক্ষে যুক্তি হওয়া।
Er bleibt ___ seiner Meinung. ~ bei ~ an ~ mit ~ bei einer Meinung bleiben: to stick to it. ~ bei einer Meinung bleiben: মতে অটল থাকা।
Ich räume ___, dass der Plan riskant ist. ~ ein ~ auf ~ aus ~ einräumen: to concede. ~ einräumen: স্বীকার করা।
Zwar ___ er wenig Zeit, aber er hilft uns. ~ hat ~ habe ~ haben ~ zwar in place one, then the verb: hat er. ~ zwar প্রথম স্থানে, তারপর ক্রিয়া: hat er।`,
  d:['Working from home for ever?|সবসময় ঘরে বসে কাজ?',`
Die Firma will das Homeoffice abschaffen. Was halten Sie davon? ~ The company wants to abolish working from home. What do you think of that? ~ কোম্পানি ঘরে বসে কাজ তুলে দিতে চায়। আপনার কী মত?
+ Wenig. Zwar fehlt manchmal der Kontakt, aber ich arbeite zu Hause konzentrierter. ~ Not much. It’s true that contact is sometimes missing, but I work with more focus at home. ~ তেমন ভালো মনে হয় না। যোগাযোগ কিছুটা কমে বটে, তবে ঘরে আমার মনোযোগ বেশি থাকে।
Dagegen spricht allerdings, dass neue Kollegen niemanden kennenlernen. ~ One point against it, though, is that new colleagues don’t get to know anybody. ~ তবে এর বিপক্ষে যুক্তি হলো, নতুন সহকর্মীরা কাউকে চিনতে পারে না।
+ Das räume ich ein. Dennoch wäre ein Verbot der falsche Weg. ~ I concede that. Still, a ban would be the wrong way. ~ সেটা মানছি। তবু নিষেধ করা ভুল পথ হবে।
Was schlagen Sie stattdessen vor? ~ What do you suggest instead? ~ এর বদলে কী প্রস্তাব করেন?
+ Zwei feste Tage im Büro. Das wäre für alle nachvollziehbar. ~ Two fixed days in the office. Everybody could understand that. ~ সপ্তাহে দুটি নির্দিষ্ট দিন অফিসে। এটা সবার কাছে যুক্তিসংগত হবে।
Ein guter Vorschlag. Haben Sie dafür Belege? ~ A good suggestion. Do you have evidence for it? ~ ভালো প্রস্তাব। এর পক্ষে কোনো প্রমাণ আছে?
+ Ja, unsere eigene Umfrage vom letzten Herbst. ~ Yes, our own survey from last autumn. ~ হ্যাঁ, গত শরতে আমাদের নিজেদের জরিপ।`],
  st:['Der Streit um die Brücke',`
Zwischen den Dörfern Ober- und Unterau fließt ein Fluss, den man nur mit der Fähre überqueren kann.|Between the villages of Oberau and Unterau flows a river that can only be crossed by ferry.|ওবারাউ ও উন্টারাউ গ্রামের মাঝে একটা নদী, যা শুধু ফেরিতে পার হওয়া যায়।
Als der Kreis eine Brücke plante, begann eine heftige Auseinandersetzung.|When the district planned a bridge, a fierce dispute began.|জেলা কর্তৃপক্ষ সেতুর পরিকল্পনা করতেই তুমুল বিরোধ শুরু হলো।
Für die Brücke sprach, dass der Krankenwagen viel schneller wäre.|One point in favour of the bridge was that the ambulance would be much faster.|সেতুর পক্ষে যুক্তি ছিল, অ্যাম্বুলেন্স অনেক তাড়াতাড়ি পৌঁছাবে।
Dagegen sprach, dass der Fährmann Jakob seine Arbeit verlieren würde.|One point against it was that the ferryman Jakob would lose his job.|বিপক্ষে যুক্তি ছিল, মাঝি ইয়াকব কাজ হারাবেন।
Jakob selbst sagte zunächst nichts.|Jakob himself said nothing at first.|ইয়াকব নিজে প্রথমে কিছুই বললেন না।
Erst bei der dritten Versammlung stand er auf.|Only at the third meeting did he stand up.|তৃতীয় সভায় গিয়ে তবে তিনি উঠে দাঁড়ালেন।
„Ich fahre zwar seit vierzig Jahren über diesen Fluss, aber im Winter habe ich jedes Mal Angst um meine Gäste“, begann er.|“It’s true I’ve been crossing this river for forty years, but in winter I fear for my passengers every time,” he began.|“চল্লিশ বছর ধরে এই নদী পার হচ্ছি বটে, কিন্তু শীতে প্রতিবার যাত্রীদের জন্য ভয় করে,” তিনি শুরু করলেন।
Danach konnte niemand mehr das Gegenteil behaupten.|After that nobody could claim the opposite any more.|এরপর আর কেউ উল্টো কথা বলতে পারল না।
Die Brücke wurde gebaut, und Jakob durfte als Erster hinübergehen.|The bridge was built, and Jakob was allowed to be the first to walk across.|সেতু তৈরি হলো, আর ইয়াকব প্রথম সেটা পার হওয়ার সুযোগ পেলেন।
Die alte Fähre liegt nicht im Museum, sondern noch immer am Ufer.|The old ferry is not in a museum but still on the river bank.|পুরোনো ফেরিটা জাদুঘরে নয়, এখনো নদীর পাড়েই আছে।
Im Sommer fährt Jakob damit Touristen, die es nicht eilig haben.|In summer Jakob uses it to take tourists who are in no hurry.|গরমকালে ইয়াকব সেটায় এমন পর্যটকদের ঘোরান, যাদের তাড়া নেই।
„Folglich habe ich jetzt zwei Berufe“, sagt er. „Fährmann und Berühmtheit.“|“Consequently I now have two jobs,” he says. “Ferryman and celebrity.”|“ফলে এখন আমার দুটো পেশা,” তিনি বলেন। “মাঝি আর বিখ্যাত লোক।”`,`
Was sprach gegen die Brücke? ~ What was the point against the bridge? ~ সেতুর বিপক্ষে যুক্তি কী ছিল? ~ Sie wäre zu laut. ~ Jakob würde seine Arbeit verlieren. ~ Der Fluss war zu breit. ~ 1
Wann sprach Jakob zum ersten Mal? ~ When did Jakob speak for the first time? ~ ইয়াকব প্রথম কখন কথা বললেন? ~ Bei der dritten Versammlung ~ Sofort ~ Nach dem Bau ~ 0
Was macht Jakob heute im Sommer? ~ What does Jakob do in summer today? ~ আজকাল গরমকালে ইয়াকব কী করেন? ~ Er arbeitet im Museum. ~ Er fährt den Krankenwagen. ~ Er fährt Touristen mit der Fähre. ~ 2`] },

{ t:'Study and research|পড়াশোনা ও গবেষণা', de:'Laut einer Studie …', focus:'Participles as adjectives',
  can:['I can understand a report about research.|গবেষণার প্রতিবেদন বুঝতে পারি।','I can describe a chart and its figures.|চার্ট ও সংখ্যার বর্ণনা দিতে পারি।','I can talk about studying in Germany.|জার্মানিতে পড়াশোনা নিয়ে কথা বলতে পারি।'],
  w:`
die|Studie|Studien|study (research)|গবেষণা, সমীক্ষা|Die Studie dauerte zehn Jahre.|The study lasted ten years.|গবেষণাটা দশ বছর চলেছে।
der|Hörsaal|Hörsäle|lecture hall|লেকচার হল|Der Hörsaal war bis auf den letzten Platz voll.|The lecture hall was full to the last seat.|লেকচার হলের একটা আসনও খালি ছিল না।
das|Seminar|Seminare|seminar|সেমিনার|Im Seminar diskutieren wir viel.|We discuss a lot in the seminar.|সেমিনারে আমরা অনেক আলোচনা করি।
die|Hausarbeit|Hausarbeiten|term paper|বড় লিখিত কাজ|Ich schreibe gerade eine Hausarbeit.|I’m writing a term paper at the moment.|আমি এখন একটা টার্ম পেপার লিখছি।
der|Dozent|Dozenten|lecturer|প্রভাষক|Der Dozent erklärt alles genau.|The lecturer explains everything precisely.|প্রভাষক সবকিছু নিখুঁতভাবে বোঝান।
das|Fachgebiet|Fachgebiete|field, subject area|বিষয়ের ক্ষেত্র|Ihr Fachgebiet ist die Biologie.|Her field is biology.|তাঁর ক্ষেত্র জীববিজ্ঞান।
die|Zulassung|Zulassungen|admission|ভর্তির অনুমতি|Für die Zulassung braucht man ein Zeugnis.|You need a certificate for admission.|ভর্তির জন্য সনদ লাগে।
die|Untersuchungsmethode|Untersuchungsmethoden|research method|গবেষণা-পদ্ধতি|Die Untersuchungsmethode ist neu.|The research method is new.|গবেষণা-পদ্ধতিটা নতুন।
der|Anteil|Anteile|share, proportion|অংশ, অনুপাত|Der Anteil der Frauen ist gestiegen.|The proportion of women has risen.|নারীদের অনুপাত বেড়েছে।
der|Anstieg|Anstiege|increase|বৃদ্ধি|Man sieht einen starken Anstieg.|You can see a sharp increase.|বড় বৃদ্ধি দেখা যাচ্ছে।
der|Rückgang|Rückgänge|decline|হ্রাস|Der Rückgang überrascht niemanden.|The decline surprises nobody.|এই হ্রাসে কেউ অবাক নয়।
die|Erkenntnis|Erkenntnisse|insight, finding|উপলব্ধি, প্রাপ্ত জ্ঞান|Das ist eine wichtige Erkenntnis.|That’s an important finding.|এটা একটা গুরুত্বপূর্ণ উপলব্ধি।
|nachweisen||to demonstrate, prove|প্রমাণ করা|Die Wirkung konnte nachgewiesen werden.|The effect could be demonstrated.|প্রভাবটা প্রমাণ করা গেছে।
|auswerten||to evaluate|বিশ্লেষণ করা|Wir werten die Daten aus.|We’re evaluating the data.|আমরা তথ্য বিশ্লেষণ করছি।
|ansteigen||to rise|বেড়ে ওঠা|Die Temperaturen steigen weiter an.|Temperatures continue to rise.|তাপমাত্রা আরও বাড়ছে।
|nachlassen||to ease off, decrease|কমে আসা|Der Regen lässt langsam nach.|The rain is slowly easing off.|বৃষ্টি ধীরে ধীরে কমছে।
|betragen||to amount to|পরিমাণ হওয়া|Die Gebühr beträgt fünfzig Euro.|The fee amounts to fifty euros.|ফি পঞ্চাশ ইউরো।
|wissenschaftlich||scientific, academic|বৈজ্ঞানিক|Das ist wissenschaftlich bewiesen.|That is scientifically proven.|এটা বৈজ্ঞানিকভাবে প্রমাণিত।
|zufolge||according to (after the noun)|অনুযায়ী (বিশেষ্যের পরে)|Einer Studie zufolge schlafen wir zu wenig.|According to a study we sleep too little.|একটি গবেষণা অনুযায়ী আমরা খুব কম ঘুমাই।
|umfassend||comprehensive|বিস্তৃত|Sie hat ein umfassendes Wissen.|She has comprehensive knowledge.|তার জ্ঞান বিস্তৃত।`,
  tips:[
  { t:'Participles as adjectives|বিশেষণ হিসেবে participle', x:'Something happening now: basic form + d: die steigenden Preise. Something finished: past participle: die gesammelten Daten. Both take adjective endings.|এখন ঘটছে এমন হলে মূল রূপ + d: die steigenden Preise। শেষ হয়ে গেলে participle: die gesammelten Daten। দুটোতেই বিশেষণের শেষাংশ বসে।', ex:['die steigenden Preise|*machen|vielen Menschen|Sorgen ~ The rising prices worry many people ~ বাড়তে থাকা দাম অনেককে চিন্তায় ফেলছে'] },
  { t:'Describing figures|সংখ্যার বর্ণনা', x:'Say by how much with um, and up to what with auf: Die Zahl ist um zehn Prozent auf 500 gestiegen.|কতটুকু বাড়ল তা um দিয়ে, কততে পৌঁছাল তা auf দিয়ে বলুন: Die Zahl ist um zehn Prozent auf 500 gestiegen।', ex:['der Anteil|*ist|um fünf Prozent|*gesunken ~ The share has fallen by five per cent ~ অংশটা পাঁচ শতাংশ কমেছে'] } ],
  s:`
die gesammelten Daten|*werden|jetzt|*ausgewertet. ~ The data collected is now being evaluated. ~ সংগৃহীত তথ্য এখন বিশ্লেষণ করা হচ্ছে। ~ jetzt werden die gesammelten Daten ausgewertet
laut einer neuen Studie|*schlafen|Jugendliche|zu wenig. ~ According to a new study teenagers sleep too little. ~ নতুন এক গবেষণা অনুযায়ী কিশোর-কিশোরীরা খুব কম ঘুমায়।
die Zahl|*ist|um zehn Prozent|*gestiegen. ~ The number has risen by ten per cent. ~ সংখ্যাটা দশ শতাংশ বেড়েছে।
die wachsende Stadt|*braucht|mehr Wohnungen. ~ The growing city needs more flats. ~ বেড়ে ওঠা শহরটার আরও বাসা দরকার।
sie|*bewirbt|sich|um ein Stipendium. ~ She’s applying for a scholarship. ~ সে একটা বৃত্তির জন্য আবেদন করছে।
die Wirkung|*konnte|nicht|*nachgewiesen werden. ~ The effect could not be demonstrated. ~ প্রভাবটা প্রমাণ করা যায়নি।
das Diagramm|*zeigt|einen deutlichen Anstieg. ~ The chart shows a clear increase. ~ চার্টে স্পষ্ট বৃদ্ধি দেখা যাচ্ছে।
der Anteil|*beträgt|etwa ein Drittel. ~ The share is about a third. ~ অংশটা প্রায় এক-তৃতীয়াংশ।`,
  g:`
Die ___ Kosten sind ein Problem. (steigen) ~ steigenden ~ gestiegen ~ steigen ~ Happening now: steigend + adjective ending. ~ এখন ঘটছে: steigend + বিশেষণের শেষাংশ।
Das gestern ___ Auto war blau. (stehlen) ~ gestohlene ~ stehlende ~ gestohlen ~ Finished: gestohlen + -e. ~ শেষ হয়েছে: gestohlen + -e।
Der Preis ist ___ fünf Euro gestiegen, von zehn auf fünfzehn. ~ um ~ auf ~ in ~ The difference: um. ~ পার্থক্য: um।
Die Zahl sank von hundert ___ achtzig. ~ auf ~ um ~ an ~ The new level: auf. ~ নতুন মান: auf।
Laut ___ Studie hilft Sport gegen Stress. ~ einer ~ eine ~ eines ~ laut takes the dative (or genitive): einer Studie. ~ laut ডেটিভ (বা জেনিটিভ) নেয়: einer Studie।
Er bewirbt sich ___ einen Studienplatz. ~ um ~ an ~ nach ~ sich bewerben goes with um. ~ sich bewerben-এর সঙ্গে um।
Ein ___ Kind soll man nicht wecken. (schlafen) ~ schlafendes ~ geschlafenes ~ schlafen ~ Happening now, das Kind: schlafendes. ~ এখন ঘটছে, das Kind: schlafendes।
Der Anteil der Raucher nimmt ___, es werden immer weniger. ~ ab ~ zu ~ auf ~ abnehmen: to decrease. ~ abnehmen: কমা।`,
  d:['In the office hour|শিক্ষকের সঙ্গে দেখা',`
Guten Tag, Sie wollten über Ihre Hausarbeit sprechen? ~ Hello, you wanted to talk about your term paper? ~ শুভ দিন, আপনি টার্ম পেপার নিয়ে কথা বলতে চেয়েছিলেন?
+ Ja. Ich möchte untersuchen, wie sich das Lernen mit Apps auswirkt. ~ Yes. I’d like to investigate what effect learning with apps has. ~ হ্যাঁ। অ্যাপ দিয়ে শেখার কী প্রভাব পড়ে, তা দেখতে চাই।
Ein spannendes Thema, aber sehr umfassend. ~ An exciting topic, but a very broad one. ~ দারুণ বিষয়, তবে খুব বিস্তৃত।
+ Ich könnte mich auf Wortschatz beschränken. ~ I could limit myself to vocabulary. ~ আমি শুধু শব্দভান্ডারে সীমিত থাকতে পারি।
Das halte ich für sinnvoll. Woher bekommen Sie die Daten? ~ I think that makes sense. Where will you get the data from? ~ সেটা ঠিক হবে। তথ্য পাবেন কোথায়?
+ Ich habe schon vierzig ausgefüllte Fragebögen. ~ I already have forty completed questionnaires. ~ আমার কাছে পূরণ করা চল্লিশটা প্রশ্নপত্র আছে।
Sehr gut. Vergessen Sie nicht, alle Quellen anzugeben. ~ Very good. Don’t forget to state all your sources. ~ খুব ভালো। সব উৎস উল্লেখ করতে ভুলবেন না।
+ Natürlich. Bis wann muss ich die Arbeit abgeben? ~ Of course. When do I have to hand in the paper by? ~ অবশ্যই। কবের মধ্যে জমা দিতে হবে?`],
  st:['Das schlafende Labor',`
Professorin Adler erforschte, warum manche Menschen besser lernen als andere.|Professor Adler was researching why some people learn better than others.|অধ্যাপক আডলার গবেষণা করছিলেন, কেন কিছু মানুষ অন্যদের চেয়ে ভালো শেখে।
Sechzig Studierende lernten für ihre Studie eine erfundene Sprache.|For her study, sixty students learned an invented language.|তাঁর গবেষণার জন্য ষাটজন শিক্ষার্থী একটা বানানো ভাষা শিখল।
Eine Gruppe übte den ganzen Tag, die andere durfte zwischendurch schlafen.|One group practised all day, the other was allowed to sleep in between.|এক দল সারা দিন অনুশীলন করত, অন্য দল মাঝে ঘুমাতে পারত।
Die gesammelten Ergebnisse waren eindeutig.|The results collected were clear.|সংগৃহীত ফলাফল ছিল পরিষ্কার।
Die schlafende Gruppe erinnerte sich an ein Drittel mehr Wörter.|The sleeping group remembered a third more words.|ঘুমানো দলটি এক-তৃতীয়াংশ বেশি শব্দ মনে রাখল।
Ein Journalist fragte, ob man also im Schlaf lernen könne.|A journalist asked whether one could therefore learn while asleep.|এক সাংবাদিক জিজ্ঞেস করলেন, তাহলে কি ঘুমের মধ্যে শেখা যায়?
„Nein“, antwortete die Professorin, „aber ohne Schlaf vergisst man fast alles.“|“No,” the professor answered, “but without sleep you forget almost everything.”|“না,” অধ্যাপক বললেন, “তবে না ঘুমালে প্রায় সবই ভুলে যায়।”
Am nächsten Tag lautete die Schlagzeile: „Forscherin empfiehlt: Schlafen statt lernen!“|The next day the headline read: “Researcher recommends: sleep instead of studying!”|পরদিন শিরোনাম হলো: “গবেষকের পরামর্শ: পড়া নয়, ঘুম!”
In ihrer Vorlesung saßen plötzlich dreihundert begeisterte Zuhörer.|Suddenly three hundred enthusiastic listeners were sitting in her lecture.|তাঁর লেকচারে হঠাৎ তিনশো উৎসাহী শ্রোতা হাজির।
Nach zwanzig Minuten schliefen die ersten ein.|After twenty minutes the first ones fell asleep.|বিশ মিনিট পর কেউ কেউ ঘুমিয়ে পড়ল।
Zum ersten Mal ärgerte sich die Professorin nicht darüber.|For the first time the professor was not annoyed about it.|এই প্রথম অধ্যাপক এতে বিরক্ত হলেন না।
„Sie arbeiten“, flüsterte sie und sprach etwas leiser weiter.|“They are working,” she whispered, and went on a little more quietly.|“ওরা কাজ করছে,” তিনি ফিসফিস করে বললেন, আর একটু নিচু স্বরে বলে চললেন।`,`
Was lernten die Studierenden? ~ What did the students learn? ~ শিক্ষার্থীরা কী শিখেছিল? ~ Eine erfundene Sprache ~ Deutsch ~ Mathematik ~ 0
Welche Gruppe war besser? ~ Which group was better? ~ কোন দল ভালো করেছিল? ~ Beide waren gleich gut. ~ Die Gruppe ohne Pause ~ Die Gruppe, die schlafen durfte ~ 2
Was war an der Schlagzeile falsch? ~ What was wrong with the headline? ~ শিরোনামে ভুল কী ছিল? ~ Der Name der Professorin ~ Man muss trotzdem lernen. ~ Die Zahl der Wörter ~ 1`] },

{ t:'Politics and history|রাজনীতি ও ইতিহাস', de:'Als die Mauer fiel', focus:'Passive in all tenses',
  can:['I can talk about important events in German history.|জার্মান ইতিহাসের গুরুত্বপূর্ণ ঘটনা নিয়ে কথা বলতে পারি।','I can explain how the state works.|রাষ্ট্র কীভাবে চলে তা বোঝাতে পারি।','I can understand historical texts.|ঐতিহাসিক লেখা বুঝতে পারি।'],
  w:`
die|Mauer|Mauern|wall (outside)|প্রাচীর|Die Berliner Mauer fiel 1989.|The Berlin Wall fell in 1989.|বার্লিন প্রাচীর ১৯৮৯ সালে ভেঙে পড়ে।
die|Wiedervereinigung|-|reunification|পুনরেকত্রীকরণ|Am 3. Oktober feiert man die Wiedervereinigung.|Reunification is celebrated on 3 October.|৩ অক্টোবর পুনরেকত্রীকরণ উদ্‌যাপিত হয়।
der|Bundestag|-|German parliament|জার্মান সংসদ|Der Bundestag hat seinen Sitz in Berlin.|The Bundestag has its seat in Berlin.|জার্মান সংসদ বার্লিনে অবস্থিত।
der|Kanzler|Kanzler|chancellor|চ্যান্সেলর|Der Kanzler wird vom Bundestag gewählt.|The chancellor is elected by the Bundestag.|চ্যান্সেলর সংসদের ভোটে নির্বাচিত হন।
das|Bundesland|Bundesländer|federal state|অঙ্গরাজ্য|Deutschland hat sechzehn Bundesländer.|Germany has sixteen federal states.|জার্মানির ষোলোটি অঙ্গরাজ্য আছে।
das|Grundgesetz|-|German constitution|জার্মান সংবিধান|Das Grundgesetz schützt die Freiheit.|The constitution protects freedom.|সংবিধান স্বাধীনতা রক্ষা করে।
der|Weltkrieg|Weltkriege|world war|বিশ্বযুদ্ধ|Der Zweite Weltkrieg endete 1945.|The Second World War ended in 1945.|দ্বিতীয় বিশ্বযুদ্ধ ১৯৪৫ সালে শেষ হয়।
das|Jahrtausend|Jahrtausende|millennium|সহস্রাব্দ|Das neue Jahrtausend begann mit einem Fest.|The new millennium began with a celebration.|নতুন সহস্রাব্দ উৎসব দিয়ে শুরু হয়েছিল।
der|Aufbau|-|building up, structure|গড়ে তোলা, কাঠামো|Der Aufbau der Stadt dauerte Jahre.|Building up the city took years.|শহর গড়ে তুলতে বহু বছর লেগেছে।
der|Zeitzeuge|Zeitzeugen|contemporary witness|সময়ের সাক্ষী|Ein Zeitzeuge erzählte von 1989.|A contemporary witness spoke about 1989.|সেই সময়ের এক সাক্ষী ১৯৮৯ সালের কথা বললেন।
die|Herrschaft|-|rule, reign|শাসন|Unter seiner Herrschaft gab es keine Freiheit.|Under his rule there was no freedom.|তার শাসনে কোনো স্বাধীনতা ছিল না।
|gründen||to found|প্রতিষ্ঠা করা|Die Stadt wurde 1237 gegründet.|The town was founded in 1237.|শহরটা ১২৩৭ সালে প্রতিষ্ঠিত।
|spalten||to split|বিভক্ত করা|Die Frage spaltet das ganze Land.|The question splits the whole country.|প্রশ্নটা পুরো দেশকে বিভক্ত করছে।
|verabschieden||to pass (a law), say goodbye to|আইন পাস করা; বিদায় দেওয়া|Der Bundestag verabschiedete das Gesetz.|The Bundestag passed the law.|সংসদ আইনটা পাস করেছে।
|besetzen||to occupy|দখল করা|Der Stuhl ist leider besetzt.|I’m afraid the chair is taken.|দুঃখিত, চেয়ারটায় কেউ বসেছে।
|befreien||to free|মুক্ত করা|Die Gefangenen wurden befreit.|The prisoners were freed.|বন্দীদের মুক্ত করা হয়েছিল।
|abstimmen||to vote|ভোট দেওয়া|Morgen wird darüber abgestimmt.|There will be a vote on it tomorrow.|কাল এ নিয়ে ভোট হবে।
|historisch||historical|ঐতিহাসিক|Das war ein historischer Moment.|That was a historic moment.|সেটা ছিল এক ঐতিহাসিক মুহূর্ত।
|friedlich||peaceful|শান্তিপূর্ণ|Die Demonstration blieb friedlich.|The demonstration remained peaceful.|বিক্ষোভ শান্তিপূর্ণ ছিল।
|ehemalig||former|সাবেক|Er ist ein ehemaliger Minister.|He is a former minister.|তিনি একজন সাবেক মন্ত্রী।`,
  tips:[
  { t:'Passive: ist … worden|কর্মবাচ্য: ist … worden', x:'In the perfect the passive uses sein + participle + worden: Das Gesetz ist geändert worden. Earlier past: war geändert worden. Note worden, without ge-.|Perfekt কালে কর্মবাচ্য হয় sein + participle + worden: Das Gesetz ist geändert worden। আরও আগের অতীত: war geändert worden। খেয়াল করুন, ge- ছাড়া worden।', ex:['das Gesetz|*ist|gestern|*verabschiedet worden ~ The law was passed yesterday ~ আইনটা গতকাল পাস হয়েছে'] },
  { t:'State or action?|অবস্থা না কাজ?', x:'wird geöffnet is the action, ist geöffnet is the result: Die Tür wird geöffnet (someone is opening it), Die Tür ist geöffnet (it is open).|wird geöffnet হলো কাজ, ist geöffnet হলো ফল: Die Tür wird geöffnet (কেউ খুলছে), Die Tür ist geöffnet (খোলা আছে)।', ex:['das Museum|*ist|seit Montag|*geschlossen ~ The museum has been closed since Monday ~ জাদুঘরটা সোমবার থেকে বন্ধ'] } ],
  s:`
die Mauer|*ist|1961|*gebaut worden. ~ The Wall was built in 1961. ~ প্রাচীরটা ১৯৬১ সালে তৈরি হয়েছিল। ~ 1961 ist die Mauer gebaut worden
die Stadt|*war|im Krieg|*zerstört worden. ~ The city had been destroyed in the war. ~ যুদ্ধে শহরটা ধ্বংস হয়ে গিয়েছিল। ~ im Krieg war die Stadt zerstört worden
das neue Gesetz|*wird|morgen|*verabschiedet. ~ The new law will be passed tomorrow. ~ নতুন আইনটা কাল পাস হবে। ~ morgen wird das neue Gesetz verabschiedet
der Kanzler|*wird|vom Bundestag|*gewählt. ~ The chancellor is elected by the Bundestag. ~ চ্যান্সেলর সংসদের ভোটে নির্বাচিত হন। ~ vom Bundestag wird der Kanzler gewählt
viele Familien|*sind|damals|*getrennt worden. ~ Many families were separated at that time. ~ তখন অনেক পরিবার আলাদা হয়ে গিয়েছিল। ~ damals sind viele Familien getrennt worden
nach dem Krieg|*musste|das Land|neu|*aufgebaut werden. ~ After the war the country had to be rebuilt. ~ যুদ্ধের পর দেশটাকে নতুন করে গড়তে হয়েছিল। ~ das Land musste nach dem Krieg neu aufgebaut werden
die Universität|*wurde|im 14. Jahrhundert|*gegründet. ~ The university was founded in the 14th century. ~ বিশ্ববিদ্যালয়টা চতুর্দশ শতাব্দীতে প্রতিষ্ঠিত। ~ im 14. Jahrhundert wurde die Universität gegründet
über diese Frage|*ist|lange|*gestritten worden. ~ This question was argued about for a long time. ~ এই প্রশ্ন নিয়ে অনেক দিন তর্ক হয়েছে।`,
  g:`
Das Haus ist 1950 gebaut ___. ~ worden ~ geworden ~ werden ~ Passive perfect: gebaut worden. ~ কর্মবাচ্যের Perfekt: gebaut worden।
Bevor wir kamen, ___ alles schon vorbereitet worden. ~ war ~ hatte ~ wurde ~ Earlier past: war … worden. ~ আরও আগের অতীত: war … worden।
Der Präsident wird ___ Volk gewählt. ~ vom ~ beim ~ zum ~ The doer: von + dem: vom. ~ যে করে: von + dem = vom।
Seit gestern ___ die Grenze wieder geöffnet. ~ ist ~ wird ~ hat ~ A state that lasts: ist geöffnet. ~ চলমান অবস্থা: ist geöffnet।
Das Gesetz muss geändert ___. ~ werden ~ worden ~ wird ~ Modal verb + participle + werden. ~ মোডাল ক্রিয়া + participle + werden।
Er ist im letzten Jahr Vater ___. ~ geworden ~ worden ~ werden ~ Not passive: werden: to become, geworden. ~ কর্মবাচ্য নয়: werden = হওয়া, geworden।
Die Brücke ___ letztes Jahr repariert. ~ wurde ~ wird ~ worden ~ Passive in the past: wurde. ~ অতীতের কর্মবাচ্য: wurde।
Morgen wird ___ den Vorschlag abgestimmt. ~ über ~ für ~ um ~ abstimmen goes with über. ~ abstimmen-এর সঙ্গে über।`,
  d:['A walk along the Wall|প্রাচীরের পাশে হাঁটা',`
Hier stand also die Mauer. Kaum zu glauben! ~ So this is where the Wall stood. Hard to believe! ~ তাহলে প্রাচীরটা এখানেই ছিল। বিশ্বাসই হয় না!
+ Ja, sie ist 1961 in einer einzigen Nacht errichtet worden. ~ Yes, it was put up in a single night in 1961. ~ হ্যাঁ, ১৯৬১ সালে এক রাতের মধ্যে খাড়া করা হয়েছিল।
Und was war mit den Menschen, die auf der anderen Seite arbeiteten? ~ And what about the people who worked on the other side? ~ আর যারা ওপারে কাজ করত, তাদের কী হলো?
+ Sie konnten nicht mehr hinüber. Meine Großeltern wurden dadurch getrennt. ~ They couldn’t cross any more. My grandparents were separated by it. ~ তারা আর পার হতে পারেনি। আমার দাদা-দাদি এভাবে আলাদা হয়ে গিয়েছিলেন।
Für immer? ~ For ever? ~ চিরদিনের জন্য?
+ Nein, mein Opa ist zwei Jahre später im Kofferraum eines Autos geflohen. ~ No, my grandpa escaped two years later in the boot of a car. ~ না, দাদা দুই বছর পর একটা গাড়ির ডিকিতে লুকিয়ে পালিয়ে আসেন।
Unglaublich. Wird die Geschichte in der Schule unterrichtet? ~ Incredible. Is this history taught at school? ~ অবিশ্বাস্য। এই ইতিহাস কি স্কুলে পড়ানো হয়?
+ Ja, und oft werden Zeitzeugen eingeladen. ~ Yes, and contemporary witnesses are often invited. ~ হ্যাঁ, আর প্রায়ই সে সময়ের সাক্ষীদের আমন্ত্রণ জানানো হয়।`],
  st:['Die halbe Postkarte',`
Im August 1961 wurde Berlin über Nacht geteilt.|In August 1961 Berlin was divided overnight.|১৯৬১ সালের আগস্টে বার্লিন এক রাতে ভাগ হয়ে গেল।
Die Freundinnen Renate und Gisela wohnten nur drei Straßen voneinander entfernt.|The friends Renate and Gisela lived only three streets away from each other.|দুই বান্ধবী রেনাটে ও গিজেলা থাকত মাত্র তিন রাস্তা দূরে।
Plötzlich lag eine Grenze zwischen ihnen.|Suddenly there was a border between them.|হঠাৎ তাদের মাঝে একটা সীমান্ত এসে গেল।
Am letzten gemeinsamen Nachmittag hatten sie eine Postkarte in zwei Teile zerrissen.|On their last afternoon together they had torn a postcard in two.|একসঙ্গে শেষ বিকেলে তারা একটা পোস্টকার্ড ছিঁড়ে দুই ভাগ করেছিল।
Jede behielt eine Hälfte.|Each of them kept one half.|প্রত্যেকে এক অর্ধেক রেখে দিল।
Achtundzwanzig Jahre lang wurden nur Briefe geschrieben, und viele davon wurden von fremden Augen gelesen.|For twenty-eight years only letters were written, and many of them were read by strangers’ eyes.|আটাশ বছর ধরে শুধু চিঠি লেখা হলো, আর তার অনেকগুলোই অচেনা চোখ পড়ত।
Am 9. November 1989 hörte Gisela im Radio, dass die Grenze geöffnet worden sei.|On 9 November 1989 Gisela heard on the radio that the border had been opened.|১৯৮৯ সালের ৯ নভেম্বর গিজেলা রেডিওতে শুনল সীমান্ত খুলে দেওয়া হয়েছে।
Sie zog den Mantel über das Nachthemd und lief los.|She pulled her coat over her nightdress and ran.|সে রাতের পোশাকের ওপর কোট চাপিয়ে ছুটল।
Auf der Brücke standen Tausende von Menschen, die weinten und lachten.|On the bridge stood thousands of people, crying and laughing.|সেতুতে হাজার হাজার মানুষ দাঁড়িয়ে হাসছিল আর কাঁদছিল।
Mitten in der Menge hielt eine Frau eine halbe Postkarte in die Luft.|In the middle of the crowd a woman was holding half a postcard in the air.|ভিড়ের মাঝে এক নারী আধখানা পোস্টকার্ড উঁচু করে ধরে ছিলেন।
Heute hängt die Karte, wieder zusammengeklebt, in Renates Küche.|Today the card, glued together again, hangs in Renate’s kitchen.|আজ কার্ডটা জোড়া লাগিয়ে রেনাটের রান্নাঘরে ঝোলানো।
Den Riss kann man noch sehen, und das soll auch so bleiben.|You can still see the tear, and that is how it should stay.|ছেঁড়া দাগটা এখনো দেখা যায়, আর সেটা তেমনই থাকা চাই।`,`
Warum konnten sich die Freundinnen nicht mehr treffen? ~ Why could the friends no longer meet? ~ বান্ধবীরা আর দেখা করতে পারত না কেন? ~ Sie hatten sich gestritten. ~ Eine Grenze trennte sie. ~ Gisela zog ins Ausland. ~ 1
Wie erfuhr Gisela von der Öffnung? ~ How did Gisela learn of the opening? ~ সীমান্ত খোলার খবর গিজেলা কীভাবে পেল? ~ Aus dem Radio ~ Aus einem Brief ~ Von einer Nachbarin ~ 0
Woran erkannte sie Renate? ~ How did she recognise Renate? ~ রেনাটেকে সে কীভাবে চিনল? ~ An ihrem Mantel ~ An ihrer Stimme ~ An der halben Postkarte ~ 2`] },

{ t:'Economy and work life|অর্থনীতি ও কর্মজগৎ', de:'Angebot und Nachfrage', focus:'Verbs and nouns with fixed prepositions',
  can:['I can follow news about the economy.|অর্থনীতির খবর বুঝতে পারি।','I can negotiate at work.|কাজের জায়গায় দর-কষাকষি করতে পারি।','I can discuss changes in the world of work.|কর্মজগতের পরিবর্তন নিয়ে আলোচনা করতে পারি।'],
  w:`
die|Wirtschaft|Wirtschaften|economy|অর্থনীতি|Die Wirtschaft wächst langsam.|The economy is growing slowly.|অর্থনীতি ধীরে বাড়ছে।
die|Nachfrage|Nachfragen|demand|চাহিদা|Die Nachfrage nach Fahrrädern ist groß.|Demand for bikes is high.|সাইকেলের চাহিদা অনেক।
der|Handel|-|trade|বাণিজ্য|Der Handel mit Asien nimmt zu.|Trade with Asia is increasing.|এশিয়ার সঙ্গে বাণিজ্য বাড়ছে।
das|Unternehmen|Unternehmen|company|প্রতিষ্ঠান, কোম্পানি|Das Unternehmen hat neunzig Mitarbeiter.|The company has ninety employees.|প্রতিষ্ঠানটির নব্বইজন কর্মী।
der|Umsatz|Umsätze|turnover|মোট বিক্রি|Der Umsatz ist gesunken.|Turnover has dropped.|মোট বিক্রি কমেছে।
der|Gewinn|Gewinne|profit, prize|মুনাফা, পুরস্কার|Die Firma macht wieder Gewinn.|The company is making a profit again.|কোম্পানিটা আবার মুনাফা করছে।
der|Verlust|Verluste|loss|ক্ষতি|Der Verlust war höher als erwartet.|The loss was higher than expected.|ক্ষতি ধারণার চেয়ে বেশি ছিল।
der|Wettbewerb|Wettbewerbe|competition|প্রতিযোগিতা|Der Wettbewerb wird härter.|Competition is getting tougher.|প্রতিযোগিতা আরও কঠিন হচ্ছে।
die|Verhandlung|Verhandlungen|negotiation|দর-কষাকষি|Die Verhandlungen dauerten bis Mitternacht.|The negotiations went on until midnight.|আলোচনা মাঝরাত পর্যন্ত চলেছে।
die|Digitalisierung|-|digitalisation|ডিজিটাল রূপান্তর|Die Digitalisierung verändert viele Berufe.|Digitalisation is changing many jobs.|ডিজিটাল রূপান্তর অনেক পেশা বদলে দিচ্ছে।
der|Fachkräftemangel|-|shortage of skilled workers|দক্ষ কর্মীর অভাব|In der Pflege herrscht Fachkräftemangel.|There is a shortage of skilled workers in nursing.|সেবাখাতে দক্ষ কর্মীর অভাব।
die|Vereinbarung|Vereinbarungen|agreement|সমঝোতা, চুক্তি|Wir haben eine Vereinbarung getroffen.|We have made an agreement.|আমরা একটা সমঝোতা করেছি।
|verhandeln||to negotiate|দর-কষাকষি করা|Über den Preis kann man verhandeln.|The price can be negotiated.|দাম নিয়ে কথা বলা যায়।
|investieren||to invest|বিনিয়োগ করা|Die Stadt investiert in neue Schulen.|The city is investing in new schools.|শহর নতুন স্কুলে বিনিয়োগ করছে।
|sich auswirken||to have an effect|প্রভাব ফেলা|Stress wirkt sich auf die Gesundheit aus.|Stress has an effect on health.|মানসিক চাপ স্বাস্থ্যের ওপর প্রভাব ফেলে।
|verfügen||to have at one’s disposal|অধিকারে থাকা|Sie verfügt über viel Erfahrung.|She has a lot of experience.|তাঁর প্রচুর অভিজ্ঞতা আছে।
|beitragen||to contribute|অবদান রাখা|Jeder kann etwas dazu beitragen.|Everybody can contribute something.|সবাই কিছু না কিছু অবদান রাখতে পারে।
|profitabel||profitable|লাভজনক|Das Geschäft ist endlich profitabel.|The business is finally profitable.|ব্যবসাটা অবশেষে লাভজনক।
|wirtschaftlich||economic, economical|অর্থনৈতিক, সাশ্রয়ী|Das hat wirtschaftliche Gründe.|There are economic reasons for that.|এর পেছনে অর্থনৈতিক কারণ আছে।
|langfristig||in the long term|দীর্ঘমেয়াদে|Langfristig lohnt sich das.|In the long term it’s worth it.|দীর্ঘমেয়াদে এটা লাভজনক।`,
  tips:[
  { t:'Fixed prepositions|নির্দিষ্ট পূর্বপদ', x:'Many verbs and their nouns share a preposition: verzichten auf / der Verzicht auf, teilnehmen an / die Teilnahme an, fragen nach / die Nachfrage nach.|অনেক ক্রিয়া ও তার বিশেষ্য একই পূর্বপদ নেয়: verzichten auf / der Verzicht auf, teilnehmen an / die Teilnahme an, fragen nach / die Nachfrage nach।', ex:['die Nachfrage|nach Wohnungen|*steigt ~ Demand for flats is rising ~ ফ্ল্যাটের চাহিদা বাড়ছে'] },
  { t:'darauf, dass … / darauf, … zu|darauf, dass … / darauf, … zu', x:'If a whole clause follows the preposition, announce it with da(r)-: Wir achten darauf, dass alle pünktlich sind.|পূর্বপদের পরে পুরো বাক্যাংশ এলে আগে da(r)- দিয়ে জানিয়ে দিন: Wir achten darauf, dass alle pünktlich sind।', ex:['es|*kommt|darauf|*an,|wie viel Zeit wir|*haben ~ It depends on how much time we have ~ আমাদের হাতে কত সময় আছে তার ওপর নির্ভর করে'] } ],
  s:`
die Nachfrage nach Elektroautos|*ist|stark|*gestiegen. ~ Demand for electric cars has risen sharply. ~ বৈদ্যুতিক গাড়ির চাহিদা খুব বেড়েছে।
die Krise|*wirkt|sich|auf alle Branchen|*aus. ~ The crisis has an effect on every sector. ~ সংকট সব খাতে প্রভাব ফেলছে।
es|*kommt|darauf|*an,|was der Kunde|*will. ~ It depends on what the customer wants. ~ ক্রেতা কী চান তার ওপর নির্ভর করে।
das Unternehmen|*verfügt|über moderne Maschinen. ~ The company has modern machines. ~ প্রতিষ্ঠানটির আধুনিক যন্ত্রপাতি আছে।
wir|*müssen|über das Gehalt|noch|*verhandeln. ~ We still have to negotiate the salary. ~ বেতন নিয়ে এখনো কথা বলতে হবে। ~ wir müssen noch über das Gehalt verhandeln
alle|*haben|zum Erfolg|*beigetragen. ~ Everybody contributed to the success. ~ সবাই সাফল্যে অবদান রেখেছে।
der Umsatz|*hängt|stark|von der Jahreszeit|*ab. ~ Turnover depends greatly on the season. ~ বিক্রি অনেকটা ঋতুর ওপর নির্ভর করে।
sie|*besteht|darauf,|dass der Vertrag|*geändert wird. ~ She insists that the contract be changed. ~ চুক্তি বদলাতে হবে বলে তিনি জোর দিচ্ছেন।`,
  g:`
Die Nachfrage ___ Pflegekräften ist hoch. ~ nach ~ für ~ an ~ Nachfrage goes with nach. ~ Nachfrage-এর সঙ্গে nach।
Es hängt ___ Wetter ab. ~ vom ~ am ~ beim ~ abhängen goes with von: vom Wetter. ~ abhängen-এর সঙ্গে von: vom Wetter।
Er besteht ___, mit dem Chef zu sprechen. ~ darauf ~ daran ~ darüber ~ bestehen auf: darauf before a clause. ~ bestehen auf: বাক্যাংশের আগে darauf।
Das trägt ___ Umweltschutz bei. ~ zum ~ vom ~ am ~ beitragen goes with zu: zum. ~ beitragen-এর সঙ্গে zu: zum।
Wir verfügen ___ drei Lager. ~ über ~ auf ~ von ~ verfügen goes with über. ~ verfügen-এর সঙ্গে über।
Es kommt ___ an, ob wir genug Geld haben. ~ darauf ~ davon ~ darum ~ ankommen auf: darauf. ~ ankommen auf: darauf।
Lärm wirkt sich ___ die Konzentration aus. ~ auf ~ über ~ in ~ sich auswirken goes with auf. ~ sich auswirken-এর সঙ্গে auf।
Die Stadt investiert ___ den Radverkehr. ~ in ~ an ~ um ~ investieren goes with in + accusative. ~ investieren-এর সঙ্গে in + একুজেটিভ।`,
  d:['Talking about a pay rise|বেতন বাড়ানোর আলোচনা',`
Sie wollten mit mir über Ihr Gehalt sprechen? ~ You wanted to talk to me about your salary? ~ আপনি বেতন নিয়ে কথা বলতে চেয়েছিলেন?
+ Ja. Ich bin seit drei Jahren hier und habe im letzten Jahr zwei Projekte geleitet. ~ Yes. I’ve been here for three years and led two projects last year. ~ হ্যাঁ। আমি তিন বছর ধরে আছি, আর গত বছর দুটো প্রকল্পের নেতৃত্ব দিয়েছি।
Das wissen wir zu schätzen. An welche Summe haben Sie gedacht? ~ We appreciate that. What sum did you have in mind? ~ আমরা এর মূল্য দিই। কত ভেবেছেন?
+ An acht Prozent mehr. Das entspricht dem Durchschnitt in der Branche. ~ Eight per cent more. That matches the average in the sector. ~ আট শতাংশ বেশি। এটা এই খাতের গড়ের সমান।
Acht ist angesichts der Lage schwierig. Was halten Sie von fünf? ~ Eight is difficult given the situation. What do you think of five? ~ এই পরিস্থিতিতে আট কঠিন। পাঁচ হলে কেমন হয়?
+ Unter einer Bedingung: Die Firma bezahlt meine Fortbildung. ~ On one condition: the company pays for my further training. ~ এক শর্তে: কোম্পানি আমার প্রশিক্ষণের খরচ দেবে।
Darauf können wir uns einigen. Ich halte es schriftlich fest. ~ We can agree on that. I’ll put it in writing. ~ এতে আমরা রাজি হতে পারি। আমি লিখিতভাবে রাখছি।
+ Vielen Dank. Ich freue mich auf die neuen Aufgaben. ~ Thank you very much. I look forward to the new tasks. ~ অনেক ধন্যবাদ। নতুন কাজের অপেক্ষায় রইলাম।`],
  st:['Die langsamste Fabrik der Stadt',`
Die Uhrenfabrik Wendt stand kurz vor dem Ende.|The Wendt watch factory was close to the end.|ভেন্ট ঘড়ির কারখানা প্রায় বন্ধ হওয়ার পথে ছিল।
Die Nachfrage nach mechanischen Uhren war seit Jahren gesunken.|Demand for mechanical watches had been falling for years.|যান্ত্রিক ঘড়ির চাহিদা বছরের পর বছর কমছিল।
Ein Berater empfahl, die Produktion zu beschleunigen und die Hälfte der Leute zu entlassen.|A consultant recommended speeding up production and dismissing half of the people.|এক পরামর্শক উৎপাদনের গতি বাড়াতে আর অর্ধেক লোক ছাঁটাই করতে বললেন।
Die junge Chefin Lena Wendt bat um eine Woche Bedenkzeit.|The young boss Lena Wendt asked for a week to think it over.|তরুণ প্রধান লেনা ভেন্ট ভাবার জন্য এক সপ্তাহ সময় চাইলেন।
Sie setzte sich zu den Arbeiterinnen und sah ihnen zu.|She sat down with the workers and watched them.|তিনি কর্মীদের পাশে বসে তাঁদের কাজ দেখলেন।
Für eine einzige Uhr brauchte Frau Sobek neun Stunden.|Mrs Sobek needed nine hours for a single watch.|একটা ঘড়ি বানাতে মিসেস সোবেকের নয় ঘণ্টা লাগত।
„Warum sagen wir den Kunden das nicht?“, fragte Lena.|“Why don’t we tell the customers that?” asked Lena.|“এটা আমরা ক্রেতাদের বলি না কেন?” লেনা জিজ্ঞেস করলেন।
Von da an lag jeder Uhr ein Zettel bei, auf dem Name und Stunden standen.|From then on every watch came with a note giving a name and the hours.|এরপর থেকে প্রতিটি ঘড়ির সঙ্গে একটা চিরকুট থাকত, তাতে নাম আর ঘণ্টা লেখা।
Die Werbung lautete: „Die langsamste Fabrik der Stadt.“|The advertisement read: “The slowest factory in town.”|বিজ্ঞাপনে লেখা হলো: “শহরের সবচেয়ে ধীর কারখানা।”
Langfristig wirkte sich das besser aus als jede neue Maschine.|In the long term that had a better effect than any new machine.|দীর্ঘমেয়াদে এটা যেকোনো নতুন যন্ত্রের চেয়ে ভালো ফল দিল।
Heute wartet man auf eine Wendt-Uhr elf Monate.|Today you wait eleven months for a Wendt watch.|আজ একটা ভেন্ট ঘড়ির জন্য এগারো মাস অপেক্ষা করতে হয়।
Der Berater hat übrigens auch eine bestellt.|The consultant, by the way, has ordered one too.|পরামর্শক ভদ্রলোকও অবশ্য একটা অর্ডার করেছেন।`,`
Was empfahl der Berater? ~ What did the consultant recommend? ~ পরামর্শক কী পরামর্শ দিয়েছিলেন? ~ Schneller zu produzieren ~ Mehr Leute einzustellen ~ Billigere Uhren zu kaufen ~ 0
Was stand auf dem Zettel? ~ What was on the note? ~ চিরকুটে কী লেখা থাকত? ~ Der Preis ~ Der Name und die Arbeitsstunden ~ Eine Anleitung ~ 1
Wie geht es der Fabrik heute? ~ How is the factory doing today? ~ আজ কারখানার অবস্থা কেমন? ~ Sie ist geschlossen. ~ Sie gehört dem Berater. ~ Die Kunden warten lange auf ihre Uhren. ~ 2`] },

{ t:'Compact written style|সংক্ষিপ্ত লিখিত ভাষা', de:'Kurz und sachlich', focus:'Nominal style: turning verbs into nouns',
  can:['I can understand official and academic texts.|দাপ্তরিক ও শিক্ষামূলক লেখা বুঝতে পারি।','I can change between spoken and written style.|কথ্য ও লিখিত ভাষার মধ্যে বদল করতে পারি।','I can take short notes.|সংক্ষেপে নোট নিতে পারি।'],
  w:`
die|Durchführung|Durchführungen|carrying out|সম্পাদন|Die Durchführung war schwierig.|Carrying it out was difficult.|কাজটা সম্পাদন করা কঠিন ছিল।
die|Einführung|Einführungen|introduction|প্রবর্তন, ভূমিকা|Seit Einführung der Regel ist es ruhiger.|It’s been quieter since the rule was introduced.|নিয়মটা চালুর পর থেকে শান্ত আছে।
die|Senkung|Senkungen|reduction|কমানো|Die Senkung der Preise hilft allen.|Lowering prices helps everybody.|দাম কমালে সবার উপকার।
die|Erhöhung|Erhöhungen|increase|বৃদ্ধি|Die Erhöhung der Miete ist erlaubt.|The rent increase is permitted.|ভাড়া বাড়ানো বৈধ।
die|Maßnahme|Maßnahmen|measure|পদক্ষেপ|Diese Maßnahme kam zu spät.|This measure came too late.|এই পদক্ষেপ দেরিতে এসেছে।
die|Nutzung|Nutzungen|use|ব্যবহার|Die Nutzung ist kostenlos.|Use is free of charge.|ব্যবহার বিনা মূল্যে।
die|Teilnahme|Teilnahmen|participation|অংশগ্রহণ|Die Teilnahme ist freiwillig.|Participation is voluntary.|অংশগ্রহণ ঐচ্ছিক।
der|Verzicht|Verzichte|doing without|বর্জন|Der Verzicht auf Zucker fällt schwer.|Doing without sugar is hard.|চিনি বাদ দেওয়া কঠিন।
der|Beginn|-|beginning|শুরু|Zu Beginn sprach die Direktorin.|At the beginning the director spoke.|শুরুতে পরিচালক বললেন।
der|Ablauf|Abläufe|procedure, expiry|কার্যক্রম, মেয়াদ শেষ|Der Ablauf der Prüfung ist bekannt.|The procedure of the exam is known.|পরীক্ষার কার্যক্রম জানা আছে।
die|Berücksichtigung|-|consideration|বিবেচনা|Unter Berücksichtigung aller Fakten ist das richtig.|Taking all the facts into account, that’s right.|সব তথ্য বিবেচনায় এটা ঠিক।
die|Anforderung|Anforderungen|requirement|চাহিদা, শর্ত|Die Anforderungen sind hoch.|The requirements are high.|শর্তগুলো কঠিন।
|erfolgen||to take place (formal)|সম্পন্ন হওয়া|Die Zahlung erfolgt am Monatsende.|Payment is made at the end of the month.|টাকা মাসের শেষে দেওয়া হয়।
|durchführen||to carry out|সম্পাদন করা|Wir führen eine Umfrage durch.|We’re carrying out a survey.|আমরা একটা জরিপ করছি।
|berücksichtigen||to take into account|বিবেচনায় নেওয়া|Bitte berücksichtigen Sie die Frist.|Please take the deadline into account.|সময়সীমাটা বিবেচনায় রাখুন।
|ermöglichen||to make possible|সম্ভব করা|Das Stipendium ermöglicht ihr das Studium.|The scholarship makes her studies possible.|বৃত্তিটা তার পড়াশোনা সম্ভব করেছে।
|sachlich||factual, objective|তথ্যভিত্তিক|Bitte bleiben Sie sachlich.|Please stick to the facts.|দয়া করে তথ্যে থাকুন।
|jeweilig||respective|সংশ্লিষ্ট|Fragen Sie die jeweilige Abteilung.|Ask the respective department.|সংশ্লিষ্ট বিভাগে জিজ্ঞেস করুন।
|bezüglich||regarding|সম্পর্কে, বিষয়ে|Bezüglich Ihrer Frage melde ich mich morgen.|Regarding your question, I’ll be in touch tomorrow.|আপনার প্রশ্নের বিষয়ে কাল যোগাযোগ করব।
|gemäß||according to (a rule)|অনুসারে|Gemäß dem Vertrag haben Sie Urlaub.|According to the contract you have leave.|চুক্তি অনুসারে আপনার ছুটি আছে।`,
  tips:[
  { t:'From verb to noun|ক্রিয়া থেকে বিশেষ্য', x:'Written German packs a clause into a noun: weil die Preise steigen becomes wegen des Anstiegs der Preise; nachdem er angekommen war becomes nach seiner Ankunft.|লিখিত জার্মানে পুরো বাক্যাংশ একটি বিশেষ্যে ভরা হয়: weil die Preise steigen হয় wegen des Anstiegs der Preise; nachdem er angekommen war হয় nach seiner Ankunft।', ex:['nach der Ankunft|des Zuges|*warteten|wir|draußen ~ After the arrival of the train we waited outside ~ ট্রেন আসার পর আমরা বাইরে অপেক্ষা করলাম'] },
  { t:'Which preposition for which clause?|কোন বাক্যাংশে কোন পূর্বপদ?', x:'weil: wegen. obwohl: trotz. während: während. bevor: vor. nachdem: nach. um … zu: zu. wenn: bei.|weil: wegen। obwohl: trotz। während: während। bevor: vor। nachdem: nach। um … zu: zu। wenn: bei।', ex:['bei schlechtem Wetter|*findet|das Fest|drinnen|*statt ~ In bad weather the party takes place indoors ~ আবহাওয়া খারাপ হলে অনুষ্ঠান ভেতরে হবে'] } ],
  s:`
vor Beginn der Prüfung|*müssen|die Handys|*ausgeschaltet werden. ~ Before the start of the exam mobiles must be switched off. ~ পরীক্ষা শুরুর আগে মোবাইল বন্ধ করতে হবে। ~ die Handys müssen vor Beginn der Prüfung ausgeschaltet werden
die Bezahlung|*erfolgt|nach der Lieferung. ~ Payment is made after delivery. ~ মাল পৌঁছানোর পর দাম দেওয়া হয়। ~ nach der Lieferung erfolgt die Bezahlung
trotz aller Schwierigkeiten|*wurde|das Projekt|*beendet. ~ Despite all the difficulties the project was completed. ~ সব অসুবিধা সত্ত্বেও প্রকল্পটা শেষ হয়েছে। ~ das Projekt wurde trotz aller Schwierigkeiten beendet
zur Verbesserung der Luft|*wurden|Bäume|*gepflanzt. ~ Trees were planted to improve the air. ~ বাতাস ভালো করতে গাছ লাগানো হয়েছে। ~ Bäume wurden zur Verbesserung der Luft gepflanzt
die Teilnahme am Kurs|*ist|kostenlos. ~ Taking part in the course is free. ~ কোর্সে অংশ নিতে টাকা লাগে না।
bei Regen|*bleibt|das Schwimmbad|geschlossen. ~ In case of rain the pool stays closed. ~ বৃষ্টি হলে সুইমিং পুল বন্ধ থাকে। ~ das Schwimmbad bleibt bei Regen geschlossen
wir|*haben|alle Wünsche|*berücksichtigt. ~ We have taken all wishes into account. ~ আমরা সব ইচ্ছা বিবেচনায় নিয়েছি।
die neue Technik|*ermöglicht|eine schnellere Produktion. ~ The new technology makes faster production possible. ~ নতুন প্রযুক্তি দ্রুত উৎপাদন সম্ভব করে।`,
  g:`
Weil es stürmte: ___ des Sturms ~ wegen ~ trotz ~ während ~ weil becomes wegen + genitive. ~ weil হয় wegen + জেনিটিভ।
Obwohl er krank war: ___ seiner Krankheit ~ trotz ~ wegen ~ nach ~ obwohl becomes trotz + genitive. ~ obwohl হয় trotz + জেনিটিভ।
Nachdem sie angekommen war: nach ihrer ___ ~ Ankunft ~ Ankommung ~ Angekommen ~ ankommen: die Ankunft. ~ ankommen: die Ankunft।
Bevor der Film beginnt: vor ___ des Films ~ Beginn ~ Beginnung ~ Begonnen ~ beginnen: der Beginn. ~ beginnen: der Beginn।
Wenn man Fieber hat, soll man viel trinken: ___ Fieber viel trinken ~ bei ~ für ~ trotz ~ wenn becomes bei. ~ wenn হয় bei।
Um die Umwelt zu schützen: ___ Schutz der Umwelt ~ zum ~ für ~ beim ~ um … zu becomes zu: zum Schutz. ~ um … zu হয় zu: zum Schutz।
Die Zahl steigt: der ___ der Zahl ~ Anstieg ~ Steigung ~ Steiger ~ For figures: der Anstieg. ~ সংখ্যার ক্ষেত্রে: der Anstieg।
Gemäß ___ Vertrag endet die Arbeit um fünf. ~ dem ~ des ~ den ~ gemäß takes the dative: dem Vertrag. ~ gemäß ডেটিভ নেয়: dem Vertrag।`,
  d:['What does this letter say?|চিঠিতে কী লেখা?',`
Kannst du mir helfen? Diesen Brief verstehe ich nicht. ~ Can you help me? I don’t understand this letter. ~ একটু সাহায্য করবে? এই চিঠিটা বুঝছি না।
+ Zeig mal. „Aufgrund der Durchführung von Bauarbeiten erfolgt eine Sperrung der Straße.“ ~ Let me see. “Owing to the carrying out of building work, a closure of the street will take place.” ~ দেখি। “নির্মাণকাজ সম্পাদনের কারণে সড়কটি বন্ধ থাকিবে।”
Und was heißt das auf Deutsch? ~ And what does that mean in plain German? ~ সোজা জার্মানে এর মানে কী?
+ Die Straße wird gesperrt, weil gebaut wird. ~ The street will be closed because there’s building going on. ~ নির্মাণকাজ চলছে, তাই রাস্তা বন্ধ থাকবে।
Warum schreiben sie das nicht einfach so? ~ Why don’t they just write that? ~ তাহলে সোজা করে লেখে না কেন?
+ Gute Frage! Behörden lieben Nomen. ~ Good question! Public offices love nouns. ~ ভালো প্রশ্ন! সরকারি দপ্তর বিশেষ্য ভালোবাসে।
Und „nach Beendigung der Maßnahme“? ~ And “upon completion of the measure”? ~ আর “কার্যক্রম সমাপনান্তে”?
+ Wenn sie fertig sind. Du siehst, es ist gar nicht so schwer. ~ When they’re finished. You see, it’s not that hard. ~ কাজ শেষ হলে। দেখলে, অত কঠিন না।`],
  st:['Das Amt für einfache Wörter',`
Im Rathaus von Kleinstedt arbeitete Herr Pohl, der die längsten Sätze der Stadt schrieb.|In the town hall of Kleinstedt worked Mr Pohl, who wrote the longest sentences in town.|ক্লাইনস্টেট শহরের পৌরভবনে কাজ করতেন মিস্টার পোল, যিনি শহরের সবচেয়ে লম্বা বাক্য লিখতেন।
Niemand verstand seine Briefe, aber alle hatten Respekt davor.|Nobody understood his letters, but everybody respected them.|তাঁর চিঠি কেউ বুঝত না, তবে সবাই সমীহ করত।
Eines Tages erschien eine alte Dame mit einem dieser Schreiben in der Hand.|One day an old lady appeared with one of these letters in her hand.|একদিন এক বৃদ্ধা তেমন একটা চিঠি হাতে হাজির হলেন।
„Soll ich mich freuen oder weinen?“, fragte sie.|“Should I be happy or cry?” she asked.|“আমি খুশি হব, না কাঁদব?” তিনি জিজ্ঞেস করলেন।
Herr Pohl las den eigenen Brief dreimal und musste zugeben, dass er es selbst nicht wusste.|Mr Pohl read his own letter three times and had to admit that he did not know himself.|মিস্টার পোল নিজের চিঠি তিনবার পড়লেন আর মানতে বাধ্য হলেন যে তিনি নিজেও জানেন না।
In dieser Nacht schlief er schlecht.|That night he slept badly.|সে রাতে তাঁর ভালো ঘুম হলো না।
Am Morgen schrieb er an seine Tür: „Amt für einfache Wörter“.|In the morning he wrote on his door: “Office for simple words”.|সকালে তিনি নিজের দরজায় লিখলেন: “সহজ শব্দের দপ্তর”।
Aus „Ablehnung des Antrags auf Erteilung einer Genehmigung“ wurde „Leider nein“.|“Rejection of the application for the granting of a permit” became “Sorry, no”.|“অনুমোদন প্রদানের আবেদন প্রত্যাখ্যান” হয়ে গেল “দুঃখিত, হবে না”।
Zunächst beschwerten sich die Kollegen über den Verlust an Würde.|At first his colleagues complained about the loss of dignity.|প্রথমে সহকর্মীরা মর্যাদাহানি নিয়ে অভিযোগ করলেন।
Doch nach der Einführung der neuen Briefe kamen nur noch halb so viele Rückfragen.|But after the new letters were introduced, only half as many queries came in.|কিন্তু নতুন চিঠি চালুর পর প্রশ্ন আসা অর্ধেকে নেমে এলো।
Bald schickten andere Städte ihre Texte zu Herrn Pohl.|Soon other towns were sending their texts to Mr Pohl.|শিগগিরই অন্য শহরগুলোও মিস্টার পোলের কাছে তাদের লেখা পাঠাতে লাগল।
Seine Antwort war stets kurz: „Gern!“|His answer was always short: “Gladly!”|তাঁর উত্তর সবসময় ছোট হতো: “সানন্দে!”`,`
Warum kam die alte Dame ins Rathaus? ~ Why did the old lady come to the town hall? ~ বৃদ্ধা পৌরভবনে এসেছিলেন কেন? ~ Sie suchte Arbeit. ~ Sie verstand einen Brief nicht. ~ Sie wollte Herrn Pohl danken. ~ 1
Was änderte Herr Pohl? ~ What did Mr Pohl change? ~ মিস্টার পোল কী বদলালেন? ~ Seine Sprache ~ Seinen Beruf ~ Seine Wohnung ~ 0
Was war die Folge? ~ What was the result? ~ এর ফল কী হলো? ~ Es gab mehr Beschwerden. ~ Das Amt wurde geschlossen. ~ Es gab weniger Rückfragen. ~ 2`] },

{ t:'What others said|অন্যেরা কী বলল', de:'Er sagte, er habe keine Zeit', focus:'Indirect speech: Konjunktiv I',
  can:['I can report what somebody said.|কেউ কী বলেছে তা জানাতে পারি।','I can recognise distance in news reports.|সংবাদে বক্তার দূরত্ব বুঝতে পারি।','I can summarise a conversation.|কথোপকথনের সারাংশ বলতে পারি।'],
  w:`
die|Äußerung|Äußerungen|remark, statement|উক্তি|Diese Äußerung war unklug.|That remark was unwise.|এই উক্তিটা অবিবেচকের মতো ছিল।
der|Sprecher|Sprecher|spokesperson, speaker|মুখপাত্র, বক্তা|Der Sprecher wollte nichts dazu sagen.|The spokesperson did not want to comment.|মুখপাত্র এ নিয়ে কিছু বলতে চাননি।
die|Pressekonferenz|Pressekonferenzen|press conference|সংবাদ সম্মেলন|Die Pressekonferenz beginnt um elf.|The press conference starts at eleven.|সংবাদ সম্মেলন এগারোটায় শুরু।
die|Meldung|Meldungen|news item|সংবাদ|Die Meldung war falsch.|The news item was false.|খবরটা ভুল ছিল।
der|Vorwurf|Vorwürfe|accusation|অভিযোগ, দোষারোপ|Er weist den Vorwurf zurück.|He rejects the accusation.|তিনি অভিযোগ অস্বীকার করছেন।
das|Versprechen|Versprechen|promise|প্রতিশ্রুতি|Sie hat ihr Versprechen gehalten.|She kept her promise.|সে কথা রেখেছে।
die|Aufforderung|Aufforderungen|request, demand|আহ্বান, তাগিদ|Das war keine Bitte, sondern eine Aufforderung.|That was not a request but a demand.|সেটা অনুরোধ নয়, তাগিদ ছিল।
die|Forderung|Forderungen|demand|দাবি|Die Forderung ist unrealistisch.|The demand is unrealistic.|দাবিটা অবাস্তব।
das|Zitat|Zitate|quotation|উদ্ধৃতি|Das Zitat stammt aus einem Roman.|The quotation is from a novel.|উদ্ধৃতিটা একটা উপন্যাসের।
die|Vermutung|Vermutungen|assumption|অনুমান|Das ist nur eine Vermutung.|That’s only an assumption.|এটা শুধু একটা অনুমান।
|schweigen||to be silent|চুপ থাকা|Der Zeuge schwieg lange.|The witness was silent for a long time.|সাক্ষী অনেকক্ষণ চুপ ছিলেন।
|mitteilen||to inform, tell|জানানো|Er teilte uns die Entscheidung mit.|He informed us of the decision.|তিনি আমাদের সিদ্ধান্তটা জানালেন।
|versichern||to assure, insure|আশ্বাস দেওয়া, বীমা করা|Sie versicherte, alles sei in Ordnung.|She assured us that everything was fine.|তিনি আশ্বাস দিলেন যে সব ঠিক আছে।
|leugnen||to deny|অস্বীকার করা|Er leugnet die Tat nicht.|He doesn’t deny the deed.|সে কাজটা অস্বীকার করছে না।
|gestehen||to confess|স্বীকারোক্তি দেওয়া|Der Dieb hat alles gestanden.|The thief confessed everything.|চোরটা সব স্বীকার করেছে।
|ankündigen||to announce|ঘোষণা করা|Die Bahn hat Streiks angekündigt.|The railway has announced strikes.|রেলওয়ে ধর্মঘটের ঘোষণা দিয়েছে।
|erwidern||to reply|জবাব দেওয়া|„Das stimmt nicht“, erwiderte sie.|“That’s not true,” she replied.|“এটা ঠিক না,” সে জবাব দিল।
|angeblich||allegedly|নাকি, কথিত|Angeblich ist er krank.|Allegedly he’s ill.|সে নাকি অসুস্থ।
|wörtlich||literal, word for word|আক্ষরিক|Das darf man nicht wörtlich nehmen.|You mustn’t take that literally.|এটা আক্ষরিক অর্থে নেওয়া যাবে না।
|anonym||anonymous|নামহীন, বেনামি|Der Brief war anonym.|The letter was anonymous.|চিঠিটা বেনামি ছিল।`,
  tips:[
  { t:'Konjunktiv I: er sei, er habe|Konjunktiv I: er sei, er habe', x:'News reports words of others with Konjunktiv I: verb stem + -e for er/sie/es: er habe, er komme, er könne. sein is special: er sei, sie seien.|সংবাদে অন্যের কথা Konjunktiv I দিয়ে জানানো হয়: er/sie/es-এ ক্রিয়ামূল + -e: er habe, er komme, er könne। sein আলাদা: er sei, sie seien।', ex:['der Minister|*sagte,|er|*habe|davon|nichts|*gewusst ~ The minister said he had known nothing about it ~ মন্ত্রী বললেন, তিনি এ বিষয়ে কিছু জানতেন না'] },
  { t:'When it looks like the normal form|সাধারণ রূপের মতো দেখালে', x:'If Konjunktiv I looks the same as the ordinary form, use Konjunktiv II or würde: Sie sagten, sie hätten keine Zeit (not haben).|Konjunktiv I সাধারণ রূপের মতো দেখালে Konjunktiv II বা würde নিন: Sie sagten, sie hätten keine Zeit (haben নয়)।', ex:['die Nachbarn|*sagten,|sie|*hätten|nichts|*gehört ~ The neighbours said they had heard nothing ~ প্রতিবেশীরা বললেন, তাঁরা কিছু শোনেননি'] } ],
  s:`
sie|*sagte,|sie|*sei|sehr müde. ~ She said she was very tired. ~ সে বলল, সে খুব ক্লান্ত।
er|*behauptet,|er|*habe|die Rechnung|*bezahlt. ~ He claims he has paid the bill. ~ তার দাবি, সে বিল দিয়েছে।
der Sprecher|*erklärte,|die Lage|*sei|unter Kontrolle. ~ The spokesperson declared that the situation was under control. ~ মুখপাত্র জানালেন, পরিস্থিতি নিয়ন্ত্রণে।
die Zeugen|*berichteten,|sie|*hätten|einen Knall|*gehört. ~ The witnesses reported that they had heard a bang. ~ সাক্ষীরা জানালেন, তাঁরা একটা বিকট শব্দ শুনেছেন।
er|*fragte,|ob ich ihm helfen|*könne. ~ He asked whether I could help him. ~ সে জিজ্ঞেস করল, আমি তাকে সাহায্য করতে পারি কি না।
die Ärztin|*meinte,|er|*solle|mehr|*trinken. ~ The doctor said he should drink more. ~ ডাক্তার বললেন, তাঁর বেশি পানি পান করা উচিত।
angeblich|*wird|das Kino|bald|*geschlossen. ~ Allegedly the cinema will close soon. ~ সিনেমা হলটা নাকি শিগগিরই বন্ধ হবে। ~ das Kino wird angeblich bald geschlossen
der Mann|*gestand,|dass er gelogen|*hatte. ~ The man confessed that he had lied. ~ লোকটা স্বীকার করল যে সে মিথ্যা বলেছিল।`,
  g:`
Er sagt, er ___ krank. (indirect) ~ sei ~ seien ~ bist ~ sein in Konjunktiv I: er sei. ~ sein-এর Konjunktiv I: er sei।
Sie erklärte, sie ___ allein keine Zeit. (indirect, one woman) ~ habe ~ haben ~ hast ~ haben in Konjunktiv I: sie habe. ~ haben-এর Konjunktiv I: sie habe।
Der Chef meint, wir ___ schneller arbeiten. (indirect) ~ müssten ~ musste ~ gemusst ~ The Konjunktiv I form would look normal, so use müssten. ~ Konjunktiv I সাধারণ রূপের মতো, তাই müssten।
Die Polizei teilte mit, der Täter ___ gefasst worden. (indirect) ~ sei ~ seien ~ habe ~ Passive perfect: sei gefasst worden. ~ কর্মবাচ্যের Perfekt: sei gefasst worden।
Ich habe ihn gefragt, ___ er mitkommt. ~ ob ~ dass ~ wenn ~ A yes/no question: ob. ~ হ্যাঁ/না প্রশ্ন: ob।
Sie sagte zu mir, ich ___ sofort anrufen. (request) ~ solle ~ sollst ~ sollt ~ A reported request uses sollen: ich solle. ~ জানানো অনুরোধে sollen: ich solle।
Er teilte uns ___, dass er kündigt. ~ mit ~ an ~ bei ~ mitteilen: to inform. ~ mitteilen: জানানো।
Die Kinder sagten, sie ___ nichts gesehen. (indirect) ~ hätten ~ hättet ~ habe ~ Plural: hätten instead of haben. ~ বহুবচন: haben-এর বদলে hätten।`,
  d:['Office gossip|অফিসের গুজব',`
Hast du gehört? Angeblich wird unsere Abteilung verkleinert. ~ Have you heard? Allegedly our department is to be made smaller. ~ শুনেছ? আমাদের বিভাগ নাকি ছোট করা হবে।
+ Wer behauptet das denn? ~ Who claims that? ~ কে বলল?
Tim. Er sagt, er habe es vom Fahrer der Chefin gehört. ~ Tim. He says he heard it from the boss’s driver. ~ টিম। সে বলছে, বসের ড্রাইভারের কাছে শুনেছে।
+ Tim hat auch gesagt, der Kaffee werde teurer, und das war falsch. ~ Tim also said the coffee would get more expensive, and that was wrong. ~ টিম এটাও বলেছিল যে কফির দাম বাড়বে, আর সেটা ভুল ছিল।
Stimmt. Aber die Chefin meinte gestern, es gebe bald Veränderungen. ~ True. But the boss said yesterday that there would be changes soon. ~ ঠিক। তবে বস গতকাল বলেছেন, শিগগিরই পরিবর্তন আসছে।
+ Hat sie gesagt, welche? ~ Did she say which? ~ কী পরিবর্তন, বলেছেন?
Nein, sie hat nur versichert, niemand müsse sich Sorgen machen. ~ No, she only assured us that nobody needed to worry. ~ না, শুধু আশ্বাস দিয়েছেন যে কারও চিন্তার কিছু নেই।
+ Dann frage ich sie einfach selbst, statt Gerüchte zu verbreiten. ~ Then I’ll simply ask her myself instead of spreading rumours. ~ তাহলে গুজব না ছড়িয়ে আমি সোজা তাঁকেই জিজ্ঞেস করি।`],
  st:['Stille Post im Hochhaus',`
Am Montag sagte Frau Vogt im Erdgeschoss, ihr Kanarienvogel sei krank.|On Monday Mrs Vogt on the ground floor said her canary was ill.|সোমবার নিচতলার মিসেস ফোগট বললেন, তাঁর ক্যানারি পাখিটা অসুস্থ।
Im zweiten Stock erzählte man, ein Tier im Haus habe eine Krankheit.|On the second floor people said that an animal in the building had a disease.|তিনতলায় শোনা গেল, বাড়ির একটা প্রাণীর রোগ হয়েছে।
Im vierten Stock hieß es, die Krankheit sei ansteckend.|On the fourth floor the word was that the disease was contagious.|পাঁচতলায় কথা ছড়াল, রোগটা ছোঁয়াচে।
Im sechsten behauptete Herr Brandt, das Haus müsse geräumt werden.|On the sixth Mr Brandt claimed the building had to be evacuated.|সাততলায় মিস্টার ব্রান্ট দাবি করলেন, বাড়ি খালি করতে হবে।
Ein anonymer Anrufer teilte der Zeitung mit, zwei Bewohner seien bereits im Krankenhaus.|An anonymous caller told the newspaper that two residents were already in hospital.|এক বেনামি ফোনকারী পত্রিকাকে জানাল, দুই বাসিন্দা নাকি হাসপাতালে।
Am Mittwoch stand eine Reporterin vor der Tür und fragte, ob das stimme.|On Wednesday a reporter stood at the door and asked whether that was true.|বুধবার এক প্রতিবেদক দরজায় এসে জিজ্ঞেস করলেন, কথাটা সত্যি কি না।
Alle versicherten, sie hätten es aus sicherer Quelle.|Everybody assured her that they had it from a reliable source.|সবাই আশ্বাস দিলেন যে তাঁরা নির্ভরযোগ্য সূত্রে জেনেছেন।
Die Reporterin ging Stockwerk für Stockwerk nach unten.|The reporter went down floor by floor.|প্রতিবেদক একেক তলা করে নিচে নামলেন।
Mit jeder Treppe wurde die Geschichte kleiner.|With every flight of stairs the story got smaller.|প্রতি সিঁড়িতে গল্পটা ছোট হতে লাগল।
Schließlich klingelte sie bei Frau Vogt.|Finally she rang Mrs Vogt’s bell.|শেষে তিনি মিসেস ফোগটের দরজায় বেল বাজালেন।
Der Vogel saß in seinem Käfig und sang.|The bird was sitting in its cage and singing.|পাখিটা খাঁচায় বসে গান গাইছিল।
„Er hatte nur schlecht geschlafen“, sagte sie, „aber bitte schreiben Sie das genau so.“|“He had just slept badly,” she said, “but please write it exactly like that.”|“ও শুধু ভালো ঘুমায়নি,” তিনি বললেন, “তবে দয়া করে হুবহু এটাই লিখবেন।”`,`
Was war wirklich passiert? ~ What had really happened? ~ আসলে কী হয়েছিল? ~ Zwei Bewohner waren krank. ~ Ein Vogel hatte schlecht geschlafen. ~ Das Haus brannte. ~ 1
Wer informierte die Zeitung? ~ Who informed the newspaper? ~ পত্রিকাকে কে জানিয়েছিল? ~ Frau Vogt ~ Herr Brandt unter seinem Namen ~ Ein unbekannter Anrufer ~ 2
Wie fand die Reporterin die Wahrheit? ~ How did the reporter find the truth? ~ প্রতিবেদক সত্যটা কীভাবে পেলেন? ~ Sie fragte in jedem Stockwerk. ~ Sie rief das Krankenhaus an. ~ Sie fragte die Polizei. ~ 0`] },

{ t:'Literature and film|সাহিত্য ও চলচ্চিত্র', de:'Ein Buch, das bleibt', focus:'Relative clauses with dessen, deren, was and wo',
  can:['I can write a review of a book or film.|বই বা ছবির সমালোচনা লিখতে পারি।','I can describe characters and plot.|চরিত্র ও কাহিনি বর্ণনা করতে পারি।','I can talk about style and effect.|লেখার ধরন ও প্রভাব নিয়ে কথা বলতে পারি।'],
  w:`
das|Motiv|Motive|motif, motive|মূল ভাব, উদ্দেশ্য|Das Meer ist ein häufiges Motiv.|The sea is a frequent motif.|সমুদ্র একটা প্রচলিত ভাব।
die|Hauptfigur|Hauptfiguren|main character|মূল চরিত্র|Die Hauptfigur bleibt bis zum Schluss allein.|The main character remains alone until the end.|মূল চরিত্র শেষ পর্যন্ত একা থাকে।
der|Erzähler|Erzähler|narrator|কথক|Der Erzähler weiß mehr als wir.|The narrator knows more than we do.|কথক আমাদের চেয়ে বেশি জানেন।
das|Werk|Werke|work (of art), factory|সাহিত্যকর্ম, কারখানা|Das ist sein bekanntestes Werk.|That’s his best-known work.|এটা তাঁর সবচেয়ে পরিচিত কাজ।
die|Strophe|Strophen|verse, stanza|স্তবক|Das Lied hat drei Strophen.|The song has three verses.|গানটায় তিনটি স্তবক।
die|Szene|Szenen|scene|দৃশ্য|Diese Szene vergisst man nicht.|You don’t forget this scene.|এই দৃশ্যটা ভোলা যায় না।
das|Drehbuch|Drehbücher|screenplay|চিত্রনাট্য|Sie hat das Drehbuch selbst geschrieben.|She wrote the screenplay herself.|চিত্রনাট্যটা তিনি নিজেই লিখেছেন।
die|Rezension|Rezensionen|review|সমালোচনা, পর্যালোচনা|Die Rezension war sehr positiv.|The review was very positive.|পর্যালোচনাটা খুব ইতিবাচক ছিল।
die|Neuerscheinung|Neuerscheinungen|new publication|নতুন প্রকাশনা|Die Neuerscheinung liegt schon im Laden.|The new publication is already in the shop.|নতুন বইটা দোকানে এসে গেছে।
der|Verlag|Verlage|publishing house|প্রকাশনা সংস্থা|Kein Verlag wollte das Buch.|No publisher wanted the book.|কোনো প্রকাশক বইটা নিতে চাননি।
die|Spannung|Spannungen|suspense, tension|উত্তেজনা|Die Spannung steigt von Seite zu Seite.|The suspense builds from page to page.|পাতায় পাতায় উত্তেজনা বাড়ে।
|verfilmen||to make into a film|চলচ্চিত্রে রূপ দেওয়া|Der Roman wurde zweimal verfilmt.|The novel was filmed twice.|উপন্যাসটা নিয়ে দুবার ছবি হয়েছে।
|schildern||to describe, portray|বিবরণ দেওয়া|Sie schildert ihre Kindheit.|She portrays her childhood.|তিনি তাঁর ছোটবেলার বিবরণ দেন।
|handeln||to act; (von) to be about|কাজ করা; বিষয় হওয়া|Das Buch handelt von zwei Schwestern.|The book is about two sisters.|বইটা দুই বোনকে নিয়ে।
|erscheinen||to appear, be published|প্রকাশিত হওয়া|Der Roman erscheint im Mai.|The novel comes out in May.|উপন্যাসটা মে মাসে বের হবে।
|deuten||to interpret|ব্যাখ্যা করা|Man kann das Ende verschieden deuten.|The ending can be interpreted in different ways.|শেষটা নানাভাবে ব্যাখ্যা করা যায়।
|fesselnd||gripping|মুগ্ধ করে রাখে এমন|Der Krimi ist wirklich fesselnd.|The thriller is really gripping.|থ্রিলারটা সত্যিই টেনে রাখে।
|vorhersehbar||predictable|আগেই অনুমান করা যায় এমন|Das Ende war leider vorhersehbar.|Unfortunately the ending was predictable.|শেষটা দুঃখের বিষয়, আগেই বোঝা যাচ্ছিল।
|lesenswert||worth reading|পড়ার মতো|Der Artikel ist lesenswert.|The article is worth reading.|লেখাটা পড়ার মতো।
|tiefgründig||profound|গভীর ভাবপূর্ণ|Der Film ist lustig und trotzdem tiefgründig.|The film is funny and yet profound.|ছবিটা মজার, তবু গভীর।`,
  tips:[
  { t:'dessen and deren: whose|dessen ও deren: যার', x:'whose is dessen after a der or das word and deren after a die word or a plural: der Autor, dessen Buch ich lese; die Autorin, deren Buch ich lese.|“যার” হলো der বা das শব্দের পরে dessen, আর die শব্দ বা বহুবচনের পরে deren: der Autor, dessen Buch ich lese; die Autorin, deren Buch ich lese।', ex:['die Autorin,|deren Roman ich|*lese,|*lebt|in Leipzig ~ The author whose novel I’m reading lives in Leipzig ~ যে লেখিকার উপন্যাস পড়ছি তিনি লাইপজিগে থাকেন'] },
  { t:'was and wo in relative clauses|was ও wo', x:'After alles, nichts, etwas and whole sentences use was: alles, was ich weiß. For places use wo: die Stadt, wo ich wohne.|alles, nichts, etwas ও পুরো বাক্যের পরে was: alles, was ich weiß। জায়গার জন্য wo: die Stadt, wo ich wohne।', ex:['das|*ist|alles,|was ich dazu sagen|*kann ~ That’s all I can say about it ~ এ বিষয়ে আমি এটুকুই বলতে পারি'] } ],
  s:`
der Regisseur,|dessen Film gewonnen|*hat,|*ist|erst 25. ~ The director whose film won is only 25. ~ যাঁর ছবি জিতেছে সেই পরিচালকের বয়স মাত্র ২৫।
der Roman|*handelt|von einer Familie|in Hamburg. ~ The novel is about a family in Hamburg. ~ উপন্যাসটা হামবুর্গের এক পরিবারকে নিয়ে।
es|*gibt|nichts,|was mir besser gefallen|*hat. ~ There’s nothing I’ve liked better. ~ এর চেয়ে ভালো আমার আর কিছু লাগেনি।
die Kinder,|deren Eltern|*arbeiten,|*essen|in der Schule. ~ The children whose parents work eat at school. ~ যে বাচ্চাদের মা-বাবা কাজ করেন তারা স্কুলে খায়।
er|*kam|nicht,|was mich sehr|*wunderte. ~ He didn’t come, which surprised me a lot. ~ সে আসেনি, যাতে আমি খুব অবাক হয়েছি।
das Buch|*wurde|in zwanzig Sprachen|*übersetzt. ~ The book was translated into twenty languages. ~ বইটা বিশটি ভাষায় অনূদিত হয়েছে।
das Café,|wo wir uns getroffen|*haben,|*gibt|es|nicht mehr. ~ The café where we met no longer exists. ~ যে ক্যাফেতে আমাদের দেখা হয়েছিল সেটা আর নেই।
die Sprache|*ist|einfach,|aber|sehr wirkungsvoll. ~ The language is simple but very effective. ~ ভাষা সরল, কিন্তু খুব প্রভাবশালী।`,
  g:`
Der Mann, ___ Auto gestohlen wurde, ist wütend. ~ dessen ~ deren ~ den ~ whose, after der Mann: dessen. ~ “যার”, der Mann-এর পরে: dessen।
Die Autorin, ___ Bücher ich liebe, kommt nach Köln. ~ deren ~ dessen ~ die ~ whose, after die Autorin: deren. ~ “যার”, die Autorin-এর পরে: deren।
Alles, ___ er erzählt, ist wahr. ~ was ~ den ~ dass ~ After alles use was. ~ alles-এর পরে was।
Der Film handelt ___ einer Reise nach Indien. ~ von ~ über ~ um ~ handeln von: to be about. ~ handeln von: বিষয় হওয়া।
Sie hat gewonnen, ___ niemand erwartet hatte. ~ was ~ den ~ dass ~ It refers to the whole sentence: was. ~ পুরো বাক্যকে বোঝায়: was।
Es geht im Buch ___ Freundschaft. ~ um ~ von ~ über ~ es geht um: it is about. ~ es geht um: বিষয়টি হলো।
Das Dorf, ___ er geboren wurde, liegt am Meer. ~ wo ~ was ~ dessen ~ A place: wo. ~ জায়গা: wo।
Die Freunde, mit ___ Hilfe ich umgezogen bin, sind müde. ~ deren ~ dessen ~ denen ~ whose, plural: deren. ~ “যাদের”, বহুবচন: deren।`,
  d:['After the film|ছবি দেখার পরে',`
Und, wie fandest du den Film? ~ So, how did you find the film? ~ তো, ছবিটা কেমন লাগল?
+ Fesselnd, vor allem die Szene, in der sie den Brief verbrennt. ~ Gripping, above all the scene in which she burns the letter. ~ টানটান, বিশেষ করে যে দৃশ্যে সে চিঠিটা পোড়ায়।
Ich fand das Ende ziemlich vorhersehbar. ~ I found the ending rather predictable. ~ আমার কাছে শেষটা বেশ অনুমেয় লেগেছে।
+ Wirklich? Mich hat es überrascht. Ich dachte, er kommt zurück. ~ Really? It surprised me. I thought he’d come back. ~ সত্যি? আমি তো অবাক হয়েছি। ভেবেছিলাম সে ফিরে আসবে।
Im Buch kommt er tatsächlich zurück. ~ In the book he does come back. ~ বইয়ে সে সত্যিই ফিরে আসে।
+ Ach, das wusste ich nicht. Ist das Buch besser? ~ Oh, I didn’t know that. Is the book better? ~ ও, জানতাম না। বইটা কি আরও ভালো?
Es ist anders. Man erfährt viel mehr über die Mutter. ~ It’s different. You learn much more about the mother. ~ অন্য রকম। মায়ের ব্যাপারে অনেক বেশি জানা যায়।
+ Dann leih es mir bitte. Das ist etwas, was mich interessiert. ~ Then please lend it to me. That’s something that interests me. ~ তাহলে আমাকে ধার দাও। এই বিষয়টাই আমার আগ্রহ।`],
  st:['Das Buch ohne Ende',`
In einem Antiquariat entdeckte Nadia einen Roman, dessen letzte Seite fehlte.|In a second-hand bookshop Nadia discovered a novel whose last page was missing.|পুরোনো বইয়ের দোকানে নাদিয়া এমন একটা উপন্যাস পেল, যার শেষ পাতা নেই।
Die Geschichte handelte von einer Pianistin, die ihr Gehör verliert.|The story was about a pianist who loses her hearing.|গল্পটা এক পিয়ানোবাদককে নিয়ে, যিনি শ্রবণশক্তি হারান।
Alles, was Nadia wissen wollte, stand auf der fehlenden Seite.|Everything Nadia wanted to know was on the missing page.|নাদিয়া যা জানতে চাইছিল, সবই ছিল সেই হারানো পাতায়।
Der Verlag, dessen Name auf dem Umschlag stand, existierte nicht mehr.|The publisher whose name was on the cover no longer existed.|মলাটে যে প্রকাশকের নাম ছিল, সেটা আর নেই।
Nach langem Suchen fand sie die Tochter des Autors, deren Adresse im Telefonbuch stand.|After a long search she found the author’s daughter, whose address was in the phone book.|অনেক খোঁজের পর সে লেখকের মেয়েকে পেল, যাঁর ঠিকানা ফোনবইয়ে ছিল।
„Es gibt keine letzte Seite“, sagte die alte Frau am Telefon.|“There is no last page,” said the old woman on the phone.|“শেষ পাতা বলে কিছু নেই,” বৃদ্ধা ফোনে বললেন।
„Mein Vater hat sie aus jedem Exemplar selbst herausgeschnitten.“|“My father cut it out of every copy himself.”|“বাবা নিজে প্রতিটি কপি থেকে সেটা কেটে নিয়েছিলেন।”
Nadia war sprachlos, was selten vorkam.|Nadia was speechless, which rarely happened.|নাদিয়া হতবাক, যা কমই ঘটে।
„Er wollte, dass jeder Leser das Ende schreibt, das er braucht.“|“He wanted every reader to write the ending they needed.”|“তিনি চেয়েছিলেন, প্রত্যেক পাঠক নিজের দরকারি শেষটা লিখুক।”
In dieser Nacht setzte sich Nadia an den Tisch und schrieb.|That night Nadia sat down at the table and wrote.|সে রাতে নাদিয়া টেবিলে বসে লিখল।
Bei ihr spielt die Pianistin weiter und spürt die Töne in den Fingern.|In her version the pianist plays on and feels the notes in her fingers.|তার লেখায় পিয়ানোবাদক বাজিয়ে চলেন আর আঙুলে সুর অনুভব করেন।
Danach brachte sie das Buch zurück in den Laden, ohne ihre Seite.|Then she took the book back to the shop, without her page.|তারপর সে বইটা দোকানে ফেরত দিল, নিজের পাতাটা ছাড়াই।`,`
Was war das Besondere an dem Buch? ~ What was special about the book? ~ বইটার বিশেষত্ব কী ছিল? ~ Es war sehr teuer. ~ Es hatte keine letzte Seite. ~ Es war auf Englisch. ~ 1
Warum fehlte die Seite? ~ Why was the page missing? ~ পাতাটা কেন ছিল না? ~ Ein Kind hatte sie verloren. ~ Der Verlag hatte sie vergessen. ~ Der Autor hatte sie selbst entfernt. ~ 2
Was machte Nadia am Ende? ~ What did Nadia do in the end? ~ শেষে নাদিয়া কী করল? ~ Sie schrieb ihr eigenes Ende. ~ Sie verkaufte das Buch teuer. ~ Sie lernte Klavier. ~ 0`] },

{ t:'Formal writing|আনুষ্ঠানিক লেখা', de:'Hiermit bewerbe ich mich …', focus:'Formal phrases and fixed noun-verb pairs',
  can:['I can write a letter of application.|চাকরির আবেদনপত্র লিখতে পারি।','I can write a formal request or statement.|আনুষ্ঠানিক অনুরোধ বা বক্তব্য লিখতে পারি।','I can choose the right tone.|সঠিক ভঙ্গি বেছে নিতে পারি।'],
  w:`
das|Bewerbungsschreiben|Bewerbungsschreiben|letter of application|চাকরির আবেদনপত্র|Das Bewerbungsschreiben hat eine Seite.|The letter of application is one page long.|আবেদনপত্রটা এক পৃষ্ঠার।
die|Stellungnahme|Stellungnahmen|statement, comment|বক্তব্য, অভিমত|Wir bitten um eine Stellungnahme.|We ask for a statement.|আমরা আপনার বক্তব্য চাইছি।
die|Anfrage|Anfragen|enquiry|জিজ্ঞাসা|Vielen Dank für Ihre Anfrage.|Thank you for your enquiry.|আপনার জিজ্ঞাসার জন্য ধন্যবাদ।
die|Qualifikation|Qualifikationen|qualification|যোগ্যতা|Ihre Qualifikation passt genau.|Your qualification fits exactly.|আপনার যোগ্যতা ঠিক মিলে যায়।
der|Werdegang|Werdegänge|career, background|কর্ম ও শিক্ষাজীবন|Erzählen Sie von Ihrem Werdegang.|Tell us about your background.|আপনার কর্ম ও শিক্ষাজীবন নিয়ে বলুন।
die|Anlage|Anlagen|enclosure; facility|সংযুক্তি; স্থাপনা|Den Lebenslauf finden Sie in der Anlage.|You’ll find the CV enclosed.|জীবনবৃত্তান্ত সংযুক্ত আছে।
das|Anliegen|Anliegen|concern, request|অনুরোধ, বক্তব্যের বিষয়|Was ist Ihr Anliegen?|What is your concern?|আপনার বক্তব্যের বিষয় কী?
die|Rücksprache|Rücksprachen|consultation|আলাপ-পরামর্শ|Nach Rücksprache mit dem Chef sage ich zu.|After consulting the boss I agree.|বসের সঙ্গে আলাপের পর আমি রাজি।
der|Bezug|Bezüge|reference|প্রসঙ্গ|Ich nehme Bezug auf Ihren Brief.|I refer to your letter.|আমি আপনার চিঠির প্রসঙ্গে লিখছি।
die|Verfügung|-|disposal (zur Verfügung)|প্রাপ্যতা (zur Verfügung)|Ich stehe Ihnen gern zur Verfügung.|I’m glad to be at your disposal.|আমি সানন্দে আপনার সেবায় আছি।
die|Rücksicht|-|consideration|বিবেচনা, খেয়াল|Bitte nehmen Sie Rücksicht auf die Nachbarn.|Please show consideration for the neighbours.|দয়া করে প্রতিবেশীদের কথা খেয়াল রাখুন।
|sich erkundigen||to enquire|খোঁজ নেওয়া|Ich möchte mich nach dem Preis erkundigen.|I’d like to enquire about the price.|আমি দামের খোঁজ নিতে চাই।
|beabsichtigen||to intend|অভিপ্রায় রাখা|Wir beabsichtigen, das Haus zu verkaufen.|We intend to sell the house.|আমরা বাড়িটা বিক্রি করতে চাই।
|entsprechen||to correspond to|অনুরূপ হওয়া, মিলে যাওয়া|Das entspricht nicht der Wahrheit.|That does not correspond to the truth.|এটা সত্যের সঙ্গে মেলে না।
|zusagen||to accept, agree to come|সম্মতি জানানো|Sie hat gestern zugesagt.|She accepted yesterday.|সে গতকাল সম্মতি জানিয়েছে।
|befürworten||to be in favour of, support|সমর্থন করা|Wir befürworten Ihren Antrag.|We support your application.|আমরা আপনার আবেদন সমর্থন করি।
|hiermit||hereby|এতদ্দ্বারা|Hiermit kündige ich den Vertrag.|I hereby cancel the contract.|এতদ্দ্বারা আমি চুক্তি বাতিল করছি।
|diesbezüglich||in this regard|এ বিষয়ে|Diesbezüglich habe ich eine Frage.|I have a question in this regard.|এ বিষয়ে আমার একটা প্রশ্ন আছে।
|voraussichtlich||expected, probably|সম্ভাব্য|Der Kurs beginnt voraussichtlich im März.|The course is expected to start in March.|কোর্সটা সম্ভবত মার্চে শুরু হবে।
|fristgerecht||within the deadline|সময়সীমার মধ্যে|Bitte zahlen Sie fristgerecht.|Please pay within the deadline.|দয়া করে সময়মতো টাকা দিন।`,
  tips:[
  { t:'Noun-verb pairs|বিশেষ্য-ক্রিয়ার জোড়া', x:'Formal German likes fixed pairs: eine Frage stellen (ask), eine Entscheidung treffen (decide), zur Verfügung stehen (be available), in Betracht ziehen (consider), zur Kenntnis nehmen (take note of).|আনুষ্ঠানিক জার্মানে নির্দিষ্ট জোড়া চলে: eine Frage stellen (প্রশ্ন করা), eine Entscheidung treffen (সিদ্ধান্ত নেওয়া), zur Verfügung stehen (পাওয়া যাওয়া), in Betracht ziehen (বিবেচনা করা), zur Kenntnis nehmen (অবগত হওয়া)।', ex:['wir|*müssen|heute|eine Entscheidung|*treffen ~ We have to make a decision today ~ আজ আমাদের সিদ্ধান্ত নিতে হবে'] },
  { t:'Polite distance|ভদ্র দূরত্ব', x:'Soften requests with würde, wäre and könnte: Über eine Antwort würde ich mich freuen. Ich wäre Ihnen dankbar, wenn …|অনুরোধ নরম করতে würde, wäre, könnte ব্যবহার করুন: Über eine Antwort würde ich mich freuen। Ich wäre Ihnen dankbar, wenn …', ex:['über eine Einladung|*würde|ich|mich|sehr|*freuen ~ I would be very pleased to be invited ~ আমন্ত্রণ পেলে আমি খুব খুশি হব'] } ],
  s:`
hiermit|*bewerbe|ich|mich|um die Stelle|als Köchin. ~ I hereby apply for the job as a cook. ~ এতদ্দ্বারা আমি রাঁধুনির পদে আবেদন করছি।
für Rückfragen|*stehe|ich|Ihnen|gern|zur Verfügung. ~ I am at your disposal for any queries. ~ যেকোনো প্রশ্নের জন্য আমি আপনার সেবায় আছি।
ich|*wäre|Ihnen|dankbar,|wenn Sie mir bald|*antworten würden. ~ I would be grateful if you replied soon. ~ শিগগির উত্তর দিলে কৃতজ্ঞ থাকব।
in der Anlage|*finden|Sie|meine Zeugnisse. ~ You will find my certificates enclosed. ~ সংযুক্তিতে আমার সনদগুলো পাবেন। ~ Sie finden meine Zeugnisse in der Anlage
wir|*haben|Ihre Beschwerde|zur Kenntnis|*genommen. ~ We have taken note of your complaint. ~ আপনার অভিযোগ সম্পর্কে আমরা অবগত হয়েছি।
der Vorstand|*hat|gestern|eine Entscheidung|*getroffen. ~ The board made a decision yesterday. ~ পরিচালনা পর্ষদ গতকাল সিদ্ধান্ত নিয়েছে। ~ gestern hat der Vorstand eine Entscheidung getroffen
ich|*möchte|mich|nach den Öffnungszeiten|*erkundigen. ~ I’d like to enquire about the opening hours. ~ আমি খোলার সময়ের খোঁজ নিতে চাই।
Ihre Erfahrung|*entspricht|genau|unseren Anforderungen. ~ Your experience corresponds exactly to our requirements. ~ আপনার অভিজ্ঞতা আমাদের চাহিদার সঙ্গে হুবহু মেলে।`,
  g:`
Ich möchte Ihnen eine Frage ___. ~ stellen ~ machen ~ geben ~ Fixed pair: eine Frage stellen. ~ নির্দিষ্ট জোড়া: eine Frage stellen।
Wir müssen eine Entscheidung ___. ~ treffen ~ tun ~ nehmen ~ Fixed pair: eine Entscheidung treffen. ~ নির্দিষ্ট জোড়া: eine Entscheidung treffen।
Das Auto steht Ihnen ab morgen zur ___. ~ Verfügung ~ Kenntnis ~ Rücksicht ~ zur Verfügung stehen: to be available. ~ zur Verfügung stehen: পাওয়া যাওয়া।
Bitte nehmen Sie Rücksicht ___ ältere Fahrgäste. ~ auf ~ für ~ über ~ Rücksicht nehmen goes with auf. ~ Rücksicht nehmen-এর সঙ্গে auf।
Ich erkundige mich ___ dem Preis. ~ nach ~ über ~ für ~ sich erkundigen goes with nach. ~ sich erkundigen-এর সঙ্গে nach।
Über eine Antwort ___ ich mich freuen. ~ würde ~ wäre ~ hätte ~ würde + freuen: polite. ~ würde + freuen: ভদ্র রূপ।
Das entspricht nicht ___ Tatsachen. ~ den ~ die ~ der ~ entsprechen takes the dative plural: den Tatsachen. ~ entsprechen ডেটিভ নেয়: den Tatsachen।
Wir ziehen Ihren Vorschlag in ___. ~ Betracht ~ Bezug ~ Kenntnis ~ in Betracht ziehen: to consider. ~ in Betracht ziehen: বিবেচনা করা।`,
  d:['Checking the application|আবেদনপত্র দেখে দেওয়া',`
Liest du bitte mal meine Bewerbung? Sie muss heute raus. ~ Would you read my application? It has to go out today. ~ আমার আবেদনটা একটু পড়বে? আজই পাঠাতে হবে।
+ Klar. „Hallo Leute, ich will den Job.“ Das ist nicht dein Ernst! ~ Sure. “Hi guys, I want the job.” You can’t be serious! ~ অবশ্যই। “হাই, আমি চাকরিটা চাই।” তুমি মজা করছ!
Zu direkt? ~ Too direct? ~ বেশি সোজাসাপটা?
+ Etwas. Schreib lieber: „Mit großem Interesse habe ich Ihre Anzeige gelesen.“ ~ A bit. Better write: “I read your advertisement with great interest.” ~ একটু। বরং লেখো: “গভীর আগ্রহ নিয়ে আপনাদের বিজ্ঞাপন পড়েছি।”
Klingt das nicht langweilig? ~ Doesn’t that sound boring? ~ একঘেয়ে শোনায় না?
+ Der erste Satz schon. Danach kannst du von deinem Projekt erzählen. ~ The first sentence, yes. After that you can talk about your project. ~ প্রথম বাক্যটা একটু। তারপর তোমার প্রকল্পের কথা বলতে পারো।
Und am Schluss? ~ And at the end? ~ আর শেষে?
+ „Über eine Einladung zu einem Gespräch würde ich mich sehr freuen.“ ~ “I would be very pleased to be invited to an interview.” ~ “সাক্ষাৎকারের আমন্ত্রণ পেলে আমি খুব খুশি হব।”`],
  st:['Die hundertste Bewerbung',`
Neunundneunzig Bewerbungen hatte Mehmet geschrieben, und neunundneunzig Absagen hatte er bekommen.|Mehmet had written ninety-nine applications and received ninety-nine rejections.|মেহমেত নিরানব্বইটা আবেদন লিখেছিল, আর নিরানব্বইটা প্রত্যাখ্যান পেয়েছিল।
Alle klangen gleich: „Wir bedauern, Ihnen mitteilen zu müssen …“|They all sounded the same: “We regret to have to inform you …”|সবগুলো একই রকম: “দুঃখের সঙ্গে জানাচ্ছি যে …”
Bei der hundertsten beschloss er, den Spieß umzudrehen.|With the hundredth he decided to turn the tables.|শততমবারে সে উল্টো চাল দেওয়ার সিদ্ধান্ত নিল।
„Sehr geehrte Frau Doktor Seidel, hiermit lehne ich Ihre Absage im Voraus ab“, schrieb er.|“Dear Dr Seidel, I hereby reject your rejection in advance,” he wrote.|“মাননীয় ডক্টর জাইডেল, এতদ্দ্বারা আমি আপনার প্রত্যাখ্যান অগ্রিম প্রত্যাখ্যান করছি,” সে লিখল।
„Nach sorgfältiger Prüfung aller Absagen habe ich leider keinen Platz mehr für weitere.“|“After carefully examining all rejections, I unfortunately have no room for any more.”|“সব প্রত্যাখ্যান যত্ন করে যাচাই করার পর আমার কাছে দুঃখজনকভাবে আর জায়গা নেই।”
„Ich beabsichtige daher, am Montag um neun Uhr bei Ihnen anzufangen.“|“I therefore intend to start work with you on Monday at nine o’clock.”|“তাই আমি সোমবার সকাল নয়টায় আপনাদের এখানে কাজ শুরু করতে চাই।”
Darunter führte er sachlich auf, was er konnte.|Below that he listed factually what he could do.|এর নিচে সে তথ্য দিয়ে লিখল সে কী কী পারে।
Frau Seidel las den Brief zuerst mit Erstaunen und dann laut vor der ganzen Abteilung.|Mrs Seidel read the letter first with astonishment and then aloud to the whole department.|মিসেস জাইডেল চিঠিটা প্রথমে অবাক হয়ে, পরে পুরো বিভাগের সামনে জোরে পড়লেন।
Am Freitag kam ihre Antwort, höflich und formell.|On Friday her reply came, polite and formal.|শুক্রবার তাঁর উত্তর এলো, ভদ্র ও আনুষ্ঠানিক।
„Wir haben Ihre Ablehnung zur Kenntnis genommen und ziehen sie ernsthaft in Betracht.“|“We have taken note of your rejection and are seriously considering it.”|“আমরা আপনার প্রত্যাখ্যান সম্পর্কে অবগত হয়েছি এবং গুরুত্বের সঙ্গে বিবেচনা করছি।”
„Bitte erscheinen Sie am Montag nicht um neun, sondern um halb neun.“|“Please appear on Monday not at nine but at half past eight.”|“দয়া করে সোমবার নয়টায় নয়, সাড়ে আটটায় আসবেন।”
Mehmet war um acht Uhr da.|Mehmet was there at eight o’clock.|মেহমেত আটটায় হাজির ছিল।`,`
Wie viele Absagen hatte Mehmet bekommen? ~ How many rejections had Mehmet received? ~ মেহমেত কতটা প্রত্যাখ্যান পেয়েছিল? ~ Neun ~ Neunundneunzig ~ Hundert ~ 1
Was war an seinem letzten Brief besonders? ~ What was special about his last letter? ~ তার শেষ চিঠিটার বিশেষত্ব কী ছিল? ~ Er lehnte die Absage ab. ~ Er war sehr lang. ~ Er war auf Türkisch. ~ 0
Wann sollte Mehmet kommen? ~ When was Mehmet supposed to come? ~ মেহমেতের কখন আসার কথা ছিল? ~ Um acht ~ Um neun ~ Um halb neun ~ 2`] },

{ t:'Fine shades of meaning|অর্থের সূক্ষ্ম পার্থক্য', de:'Das ist ja wohl klar!', focus:'Small words ja, doch, wohl, and modal verbs for guesses',
  can:['I can understand irony and hints.|ব্যঙ্গ ও ইঙ্গিত বুঝতে পারি।','I can say how sure I am.|কতটা নিশ্চিত তা বলতে পারি।','I can use common idioms.|প্রচলিত বাগধারা ব্যবহার করতে পারি।'],
  w:`
die|Redewendung|Redewendungen|idiom|বাগধারা|Diese Redewendung ist sehr alt.|This idiom is very old.|এই বাগধারাটা খুব পুরোনো।
das|Sprichwort|Sprichwörter|proverb|প্রবাদ|Kennst du dieses Sprichwort?|Do you know this proverb?|এই প্রবাদটা জানো?
die|Ironie|-|irony|ব্যঙ্গ|Er hat die Ironie nicht bemerkt.|He didn’t notice the irony.|সে ব্যঙ্গটা ধরতে পারেনি।
die|Andeutung|Andeutungen|hint|ইঙ্গিত|Sie machte nur eine Andeutung.|She only dropped a hint.|সে শুধু একটা ইঙ্গিত দিয়েছে।
die|Betonung|Betonungen|stress, emphasis|জোর, স্বরাঘাত|Die Betonung liegt auf der ersten Silbe.|The stress is on the first syllable.|জোর প্রথম অক্ষরে।
der|Tonfall|-|tone of voice|গলার সুর|Der Tonfall war freundlich.|The tone of voice was friendly.|গলার সুর বন্ধুসুলভ ছিল।
die|Umgangssprache|Umgangssprachen|colloquial language|কথ্য ভাষা|Das Wort ist Umgangssprache.|The word is colloquial.|শব্দটা কথ্য ভাষার।
die|Nuance|Nuancen|nuance|সূক্ষ্ম তারতম্য|Diese Nuance hört man kaum.|You can hardly hear this nuance.|এই সূক্ষ্ম তারতম্য প্রায় শোনা যায় না।
die|Mundart|Mundarten|dialect|আঞ্চলিক ভাষা|Im Dorf spricht man Mundart.|People speak dialect in the village.|গ্রামে আঞ্চলিক ভাষা চলে।
das|Taktgefühl|-|tact|বিবেচনাবোধ|Ihm fehlt jedes Taktgefühl.|He has no tact at all.|তার একদম বিবেচনাবোধ নেই।
|andeuten||to hint|ইঙ্গিত দেওয়া|Er deutete an, dass er geht.|He hinted that he was leaving.|সে চলে যাওয়ার ইঙ্গিত দিল।
|übertreiben||to exaggerate|বাড়িয়ে বলা|Jetzt übertreibst du aber!|Now you’re exaggerating!|এবার কিন্তু বাড়িয়ে বলছ!
|untertreiben||to understate|কমিয়ে বলা|„Ganz nett“ ist untertrieben.|“Quite nice” is an understatement.|“মোটামুটি” বললে কমিয়ে বলা হয়।
|veräppeln||to pull somebody’s leg (informal)|মজা করা, বোকা বানানো|Willst du mich veräppeln?|Are you pulling my leg?|আমার সঙ্গে মজা করছ?
|durchschauen||to see through|আসল মতলব ধরে ফেলা|Sie hat ihn sofort durchschaut.|She saw through him at once.|সে সঙ্গে সঙ্গে তার মতলব ধরে ফেলেছে।
|mehrdeutig||ambiguous|দ্ব্যর্থক|Der Satz ist mehrdeutig.|The sentence is ambiguous.|বাক্যটা দ্ব্যর্থক।
|treffend||apt|যথাযথ|Das ist ein treffender Vergleich.|That’s an apt comparison.|এটা যথাযথ তুলনা।
|scheinbar||apparently (but not really)|আপাতদৃষ্টিতে|Er schlief nur scheinbar.|He was only apparently asleep.|সে শুধু ঘুমের ভান করছিল।
|anscheinend||apparently, it seems|মনে হচ্ছে|Anscheinend ist niemand zu Hause.|Apparently nobody is home.|মনে হচ্ছে বাসায় কেউ নেই।
|sozusagen||so to speak|বলা যায়|Er ist sozusagen der Chef.|He’s the boss, so to speak.|বলা যায় সে-ই বস।`,
  tips:[
  { t:'ja, doch, wohl, eben|ja, doch, wohl, eben', x:'These small words colour a sentence: ja (as we both know), doch (you should know, contrast), wohl (probably), eben or halt (that’s just how it is). They stand in the middle and carry no stress.|এই ছোট শব্দগুলো বাক্যে রং দেয়: ja (আমরা তো জানিই), doch (আরে, তুমি তো জানো), wohl (সম্ভবত), eben বা halt (ব্যাপারটাই এমন)। এগুলো মাঝখানে বসে, জোর পড়ে না।', ex:['er|*ist|wohl|noch|im Büro ~ He’s probably still at the office ~ সে সম্ভবত এখনো অফিসে'] },
  { t:'How sure am I?|আমি কতটা নিশ্চিত?', x:'Modal verbs show certainty: muss (I am sure), dürfte (very probably), könnte (possibly), kann nicht (impossible). soll means people say so, will means he claims so.|মোডাল ক্রিয়া নিশ্চয়তা দেখায়: muss (নিশ্চিত), dürfte (খুব সম্ভব), könnte (হতে পারে), kann nicht (অসম্ভব)। soll মানে লোকে বলে, will মানে সে দাবি করে।', ex:['sie|*soll|sehr reich|*sein ~ She is said to be very rich ~ তিনি নাকি খুব ধনী','er|*will|nichts|*gesehen haben ~ He claims to have seen nothing ~ তার দাবি, সে কিছু দেখেনি'] } ],
  s:`
das|*ist|ja|eine Überraschung! ~ Well, that is a surprise! ~ এ তো দারুণ চমক!
du|*weißt|doch,|dass ich keinen Fisch|*esse. ~ But you know I don’t eat fish. ~ তুমি তো জানো, আমি মাছ খাই না।
er|*muss|den Zug|*verpasst haben. ~ He must have missed the train. ~ সে নিশ্চয়ই ট্রেন মিস করেছে।
das neue Restaurant|*soll|sehr gut|*sein. ~ The new restaurant is said to be very good. ~ নতুন রেস্তোরাঁটা নাকি খুব ভালো।
sie|*dürfte|inzwischen|zu Hause|*sein. ~ She’s very probably home by now. ~ এতক্ষণে তার বাসায় থাকার কথা। ~ inzwischen dürfte sie zu Hause sein
das|*kann|doch|nicht|dein Ernst|*sein! ~ You can’t be serious! ~ তুমি নিশ্চয়ই মজা করছ!
er|*will|davon|nichts|*gewusst haben. ~ He claims to have known nothing about it. ~ তার দাবি, সে এ বিষয়ে কিছু জানত না।
da|*hast|du|wohl|recht. ~ You’re probably right there. ~ এখানে সম্ভবত তুমিই ঠিক।`,
  g:`
Das Licht ist an. Sie ___ zu Hause sein. ~ muss ~ darf ~ will ~ A sure conclusion: muss. ~ নিশ্চিত সিদ্ধান্ত: muss।
Der Film ___ langweilig sein, sagen alle. ~ soll ~ will ~ darf ~ People say so: soll. ~ লোকে বলে: soll।
Er ___ den Präsidenten persönlich kennen, das behauptet er jedenfalls. ~ will ~ darf ~ mag ~ He claims it himself: will. ~ সে নিজে দাবি করে: will।
Komm ___ mal her! (friendly) ~ doch ~ wohl ~ nicht ~ doch makes a request friendlier. ~ doch অনুরোধকে বন্ধুসুলভ করে।
Das kann nicht stimmen, du musst dich geirrt ___. ~ haben ~ sein ~ hast ~ sich irren takes haben: geirrt haben. ~ sich irren haben নেয়: geirrt haben।
Sie ist noch nicht da. Sie steht ___ im Stau. (I guess) ~ wohl ~ aber ~ denn ~ A guess: wohl. ~ অনুমান: wohl।
Ich verstehe nur ___. (idiom: it’s all Greek to me) ~ Bahnhof ~ Flughafen ~ Haltestelle ~ The idiom is nur Bahnhof verstehen. ~ বাগধারাটি nur Bahnhof verstehen।
Ich drücke dir die ___. (idiom: good luck) ~ Daumen ~ Hände ~ Finger ~ The idiom is die Daumen drücken. ~ বাগধারাটি die Daumen drücken।`,
  d:['Reading between the lines|কথার ভেতরের কথা',`
Dein Nachbar ist ja wirklich sehr musikalisch. ~ Your neighbour really is very musical. ~ তোমার প্রতিবেশী তো সত্যিই খুব সংগীতপ্রেমী।
+ Das ist eine nette Art zu sagen, dass er zu laut ist. ~ That’s a nice way of saying that he’s too loud. ~ সে যে বেশি আওয়াজ করে, তা ভদ্রভাবে বললে।
Du hast mich durchschaut. Übt er etwa jeden Abend? ~ You’ve seen through me. Don’t tell me he practises every evening? ~ ধরে ফেলেছ। সে কি রোজ সন্ধ্যায় বাজায়?
+ Jeden! Er will früher in einer berühmten Band gespielt haben. ~ Every one! He claims to have played in a famous band. ~ রোজ! তার দাবি, আগে নাকি বিখ্যাত ব্যান্ডে বাজাত।
Das muss lange her sein. ~ That must have been a long time ago. ~ সে নিশ্চয়ই বহুদিন আগের কথা।
+ Ich habe schon mal angedeutet, dass meine Wände dünn sind. ~ I’ve already hinted that my walls are thin. ~ আমি একবার ইঙ্গিত দিয়েছি যে আমার দেয়াল পাতলা।
Und? ~ And? ~ তারপর?
+ Er meinte, dann hätte ich ja sozusagen einen Gratisplatz im Konzert. ~ He said that in that case I had a free seat at the concert, so to speak. ~ সে বলল, তাহলে তো বলা যায় আমি বিনা পয়সায় কনসার্ট শুনছি।`],
  st:['Ganz nett',`
Als Priya nach Norddeutschland zog, nahm sie jedes Wort wörtlich.|When Priya moved to northern Germany, she took every word literally.|প্রিয়া উত্তর জার্মানিতে এসে প্রতিটি কথা আক্ষরিক অর্থে নিত।
Ihre Kollegin Wiebke probierte ihr bestes Curry und sagte: „Kann man essen.“|Her colleague Wiebke tried her best curry and said: “It’s edible.”|তার সহকর্মী ভিবকে তার সেরা কারি চেখে বলল: “খাওয়া যায়।”
Priya war so gekränkt, dass sie wochenlang nichts mehr mitbrachte.|Priya was so hurt that she brought nothing else for weeks.|প্রিয়া এত কষ্ট পেল যে সপ্তাহের পর সপ্তাহ আর কিছু আনল না।
Schließlich fragte Wiebke vorsichtig, ob das Curry wohl ausverkauft sei.|Eventually Wiebke asked cautiously whether the curry was perhaps sold out.|শেষে ভিবকে সাবধানে জিজ্ঞেস করল, কারি কি ফুরিয়ে গেছে?
„Aber es hat dir doch nicht geschmeckt!“, rief Priya.|“But you didn’t like it!” cried Priya.|“কিন্তু তোমার তো ভালো লাগেনি!” প্রিয়া বলে উঠল।
Wiebke sah sie entsetzt an: „Das war ein riesiges Lob!“|Wiebke looked at her in horror: “That was huge praise!”|ভিবকে আঁতকে উঠে তাকাল: “ওটা ছিল বিরাট প্রশংসা!”
Von da an führte Priya ein Heft mit zwei Spalten.|From then on Priya kept a notebook with two columns.|এরপর থেকে প্রিয়া দুই কলামের একটা খাতা রাখত।
Links stand, was die Leute sagten, rechts, was sie meinten.|On the left was what people said, on the right what they meant.|বাঁয়ে লোকে যা বলে, ডানে যা বোঝায়।
„Da müsste man mal schauen“ hieß wohl „nein“, und „nicht schlecht“ hieß „großartig“.|“One would have to take a look” probably meant “no”, and “not bad” meant “fantastic”.|“দেখতে হবে” মানে সম্ভবত “না”, আর “মন্দ না” মানে “অসাধারণ”।
Beim Abschiedsfest nach fünf Jahren hielt der Chef eine Rede.|At the farewell party five years later the boss gave a speech.|পাঁচ বছর পর বিদায় অনুষ্ঠানে বস বক্তৃতা দিলেন।
„Mit Priya konnte man arbeiten“, sagte er und setzte sich wieder.|“You could work with Priya,” he said, and sat down again.|“প্রিয়ার সঙ্গে কাজ করা যেত,” বলে তিনি আবার বসে পড়লেন।
Priya weinte vor Glück, denn sie brauchte ihr Heft nicht mehr.|Priya wept with happiness, for she no longer needed her notebook.|প্রিয়া আনন্দে কেঁদে ফেলল, কারণ খাতাটা আর তার লাগত না।`,`
Was meinte Wiebke mit „Kann man essen“? ~ What did Wiebke mean by “It’s edible”? ~ “খাওয়া যায়” বলে ভিবকে কী বোঝাতে চেয়েছিল? ~ Das Essen war schlecht. ~ Das Essen war sehr gut. ~ Sie hatte keinen Hunger. ~ 1
Was schrieb Priya in ihr Heft? ~ What did Priya write in her notebook? ~ প্রিয়া খাতায় কী লিখত? ~ Rezepte ~ Neue Telefonnummern ~ Was die Leute wirklich meinten ~ 2
Warum weinte Priya am Ende? ~ Why did Priya cry at the end? ~ শেষে প্রিয়া কেঁদেছিল কেন? ~ Sie verstand das Lob. ~ Der Chef war unfreundlich. ~ Sie hatte ihr Heft verloren. ~ 0`] }
];
