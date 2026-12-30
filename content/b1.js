// Level B1: 9 units. The format is explained at the top of a2.js.
export default [
{ t:'Opinions and discussions|মতামত ও আলোচনা', de:'Was meinst du dazu?', focus:'Indirect questions: ob, was, warum',
  can:['I can give my opinion and reasons.|আমি আমার মতামত ও কারণ জানাতে পারি।','I can agree and disagree politely.|ভদ্রভাবে একমত ও দ্বিমত হতে পারি।','I can ask questions indirectly.|পরোক্ষভাবে প্রশ্ন করতে পারি।'],
  w:`
die|Ansicht|Ansichten|view, opinion|দৃষ্টিভঙ্গি, মত|Ich bin anderer Ansicht.|I take a different view.|আমার মত ভিন্ন।
der|Standpunkt|Standpunkte|point of view|অবস্থান, মতামত|Ich verstehe deinen Standpunkt.|I understand your point of view.|আমি তোমার অবস্থান বুঝি।
das|Argument|Argumente|argument (reason)|যুক্তি|Das ist ein gutes Argument.|That’s a good argument.|এটা একটা ভালো যুক্তি।
die|Diskussion|Diskussionen|discussion|আলোচনা|Die Diskussion war lang.|The discussion was long.|আলোচনাটা লম্বা ছিল।
der|Kompromiss|Kompromisse|compromise|আপস|Wir haben einen Kompromiss gefunden.|We found a compromise.|আমরা একটা আপসে এসেছি।
die|Kritik|-|criticism|সমালোচনা|Deine Kritik ist fair.|Your criticism is fair.|তোমার সমালোচনা ন্যায্য।
das|Vorurteil|Vorurteile|prejudice|পূর্বধারণা, কুসংস্কার|Viele Menschen haben Vorurteile.|Many people have prejudices.|অনেক মানুষের পূর্বধারণা থাকে।
die|Tatsache|Tatsachen|fact|বাস্তব সত্য|Das ist eine Tatsache.|That’s a fact.|এটা একটা বাস্তব সত্য।
die|Mehrheit|Mehrheiten|majority|সংখ্যাগরিষ্ঠ|Die Mehrheit ist dafür.|The majority is in favour.|বেশির ভাগ এর পক্ষে।
der|Zweifel|Zweifel|doubt|সন্দেহ|Ich habe keinen Zweifel.|I have no doubt.|আমার কোনো সন্দেহ নেই।
|zustimmen||to agree|একমত হওয়া|Ich stimme dir zu.|I agree with you.|আমি তোমার সঙ্গে একমত।
|ablehnen||to reject, refuse|প্রত্যাখ্যান করা|Sie hat das Angebot abgelehnt.|She refused the offer.|সে প্রস্তাবটা প্রত্যাখ্যান করেছে।
|überzeugen||to convince|রাজি করানো, বিশ্বাস করানো|Das überzeugt mich nicht.|That doesn’t convince me.|এটা আমাকে সন্তুষ্ট করতে পারছে না।
|widersprechen||to contradict|বিরোধিতা করা|Da muss ich dir widersprechen.|I have to contradict you there.|এখানে তোমার বিরোধিতা করতেই হচ্ছে।
|bezweifeln||to doubt|সন্দেহ করা|Ich bezweifle, dass das stimmt.|I doubt that that’s true.|এটা সত্যি কি না আমার সন্দেহ আছে।
|begründen||to give reasons for|কারণ দেখানো|Können Sie Ihre Meinung begründen?|Can you give reasons for your opinion?|আপনার মতের কারণ বলতে পারেন?
|einverstanden||in agreement|রাজি, একমত|Bist du damit einverstanden?|Do you agree with that?|তুমি কি এতে রাজি?
|vernünftig||sensible|যুক্তিসংগত|Das ist ein vernünftiger Vorschlag.|That’s a sensible suggestion.|এটা একটা যুক্তিসংগত প্রস্তাব।
|einerseits||on the one hand|একদিকে|Einerseits ist es teuer, andererseits praktisch.|On the one hand it’s expensive, on the other it’s practical.|একদিকে এটা দামি, অন্যদিকে সুবিধাজনক।
|offensichtlich||obviously|স্পষ্টতই|Offensichtlich hat er recht.|Obviously he’s right.|স্পষ্টতই সে ঠিক বলছে।`,
  tips:[
  { t:'Indirect questions|পরোক্ষ প্রশ্ন', x:'After Ich weiß nicht, Können Sie mir sagen and similar openers, a question becomes a sentence with the verb at the end. Yes/no questions use ob, others keep their question word.|Ich weiß nicht, Können Sie mir sagen ইত্যাদির পরে প্রশ্নটি এমন বাক্য হয় যার ক্রিয়া শেষে। হ্যাঁ/না প্রশ্নে ob বসে, অন্যগুলোতে প্রশ্নশব্দ থাকে।', ex:['ich|*weiß|nicht,|ob er heute|*kommt ~ I don’t know whether he’s coming today ~ সে আজ আসবে কি না আমি জানি না','*können|Sie|mir|*sagen,|wo der Bahnhof|*ist? ~ Can you tell me where the station is? ~ স্টেশনটা কোথায় বলতে পারেন?'] },
  { t:'Useful phrases for opinions|মতামতের দরকারি বাক্যাংশ', x:'meiner Meinung nach and ich finde, dass … give your opinion. After meiner Meinung nach the verb follows directly, because the phrase takes place one.|মতামত দিতে meiner Meinung nach আর ich finde, dass …। meiner Meinung nach প্রথম স্থান নেয়, তাই ঠিক পরেই ক্রিয়া আসে।', ex:['meiner Meinung nach|*ist|das|zu teuer ~ In my opinion that’s too expensive ~ আমার মতে এটা বেশি দামি'] } ],
  s:`
ich|*weiß|nicht,|ob das Geschäft offen|*ist. ~ I don’t know whether the shop is open. ~ দোকানটা খোলা কি না আমি জানি না।
*können|Sie|mir|*sagen,|wann der Zug|*fährt? ~ Can you tell me when the train leaves? ~ ট্রেন কখন ছাড়ে বলতে পারেন?
meiner Meinung nach|*sollten|alle Kinder|Musik|*lernen. ~ In my opinion all children should learn music. ~ আমার মতে সব বাচ্চার গান শেখা উচিত।
ich|*stimme|dir|nicht|*zu. ~ I don’t agree with you. ~ আমি তোমার সঙ্গে একমত নই।
sie|*fragt,|warum du nicht|*anrufst. ~ She’s asking why you don’t call. ~ তুমি কেন ফোন করো না, সে জিজ্ঞেস করছে।
einerseits|*ist|die Arbeit|interessant,|andererseits|sehr anstrengend. ~ On the one hand the work is interesting, on the other very tiring. ~ একদিকে কাজটা আকর্ষণীয়, অন্যদিকে খুব ক্লান্তিকর।
wir|*haben|lange|darüber|*diskutiert. ~ We discussed it for a long time. ~ আমরা এ নিয়ে অনেকক্ষণ আলোচনা করেছি।
ich|*bin|davon|überzeugt,|dass wir es|*schaffen. ~ I’m convinced that we’ll manage it. ~ আমি নিশ্চিত যে আমরা পারব।`,
  g:`
Weißt du, ___ Anna heute kommt? ~ ob ~ dass ~ wenn ~ An open yes/no question: ob. ~ হ্যাঁ/না প্রশ্ন: ob।
Ich möchte wissen, wo er ___. ~ wohnt ~ wohnen ~ wohne ~ er wohnt, and the verb goes to the end. ~ er wohnt, আর ক্রিয়া শেষে যায়।
Meiner Meinung nach ___ das falsch. ~ ist ~ dass ~ sein ~ The phrase is place one, so the verb follows. ~ বাক্যাংশটি প্রথম স্থানে, তাই পরে ক্রিয়া।
Ich bin ___ den Plan. ~ gegen ~ mit ~ von ~ gegen den Plan: against the plan. ~ gegen den Plan: পরিকল্পনার বিরুদ্ধে।
Er fragt, ___ das Essen kostet. ~ was ~ dass ~ ob ~ was kostet das? keeps was. ~ was kostet das? প্রশ্নের was থাকে।
Ich stimme ___ zu. (Sie) ~ Ihnen ~ Sie ~ Ihr ~ zustimmen takes the dative: Ihnen. ~ zustimmen ডেটিভ নেয়: Ihnen।
Einerseits ist es billig, ___ schlecht gemacht. ~ andererseits ~ deshalb ~ sondern ~ einerseits … andererseits belong together. ~ einerseits … andererseits একসঙ্গে চলে।
Bist du ___ einverstanden? ~ damit ~ dafür ~ darüber ~ einverstanden goes with mit: damit. ~ einverstanden-এর সঙ্গে mit: damit।`,
  d:['A car-free city?|গাড়িমুক্ত শহর?',`
Hast du gelesen? Die Innenstadt soll autofrei werden. ~ Have you read this? The city centre is to become car-free. ~ পড়েছ? শহরের কেন্দ্র নাকি গাড়িমুক্ত হবে।
+ Ja, und ich finde, dass das eine gute Idee ist. ~ Yes, and I think that’s a good idea. ~ হ্যাঁ, আর আমার মনে হয় এটা ভালো বুদ্ধি।
Ich weiß nicht. Was machen dann alte Menschen? ~ I don’t know. What will old people do then? ~ কী জানি। তখন বয়স্ক মানুষেরা কী করবে?
+ Meiner Meinung nach brauchen wir mehr Busse. ~ In my opinion we need more buses. ~ আমার মতে আমাদের আরও বাস দরকার।
Da stimme ich dir zu. Aber wer soll das bezahlen? ~ I agree with you there. But who’s supposed to pay for that? ~ এতে আমি একমত। কিন্তু টাকা দেবে কে?
+ Die Stadt spart doch Geld, wenn weniger Autos fahren. ~ But the city saves money if fewer cars drive. ~ গাড়ি কম চললে তো শহরের টাকা বাঁচে।
Das bezweifle ich. Vielleicht sollten wir es zuerst testen. ~ I doubt that. Maybe we should test it first. ~ আমার সন্দেহ আছে। হয়তো আগে পরীক্ষা করে দেখা উচিত।
+ Einverstanden. Das ist ein guter Kompromiss. ~ Agreed. That’s a good compromise. ~ রাজি। এটা একটা ভালো আপস।`],
  st:['Der Baum im Hof',`
Im Hof unseres Hauses steht ein alter Kastanienbaum.|In the courtyard of our building there is an old chestnut tree.|আমাদের বাড়ির উঠানে একটা পুরোনো চেস্টনাট গাছ আছে।
Im Frühling schlug Herr Klein vor, ihn zu fällen.|In spring Mr Klein suggested cutting it down.|বসন্তে মিস্টার ক্লাইন গাছটা কেটে ফেলার প্রস্তাব দিলেন।
„Einerseits ist er schön, andererseits macht er alles dunkel“, sagte er.|“On the one hand it’s beautiful, on the other it makes everything dark,” he said.|“একদিকে এটা সুন্দর, অন্যদিকে সব অন্ধকার করে রাখে,” তিনি বললেন।
Außerdem brauchte er einen Parkplatz.|Besides, he needed a parking space.|তা ছাড়া তাঁর গাড়ি রাখার জায়গা দরকার ছিল।
Frau Demir widersprach sofort.|Mrs Demir contradicted him at once.|মিসেস দেমির সঙ্গে সঙ্গে আপত্তি করলেন।
Sie fragte, ob er wisse, wie viele Vögel dort wohnen.|She asked whether he knew how many birds lived there.|তিনি জিজ্ঞেস করলেন, সেখানে কত পাখি থাকে তা তিনি জানেন কি না।
Drei Stunden lang diskutierte das ganze Haus.|The whole building argued for three hours.|পুরো বাড়ির লোক তিন ঘণ্টা ধরে আলোচনা করল।
Schließlich hatte die kleine Ella eine Idee.|In the end little Ella had an idea.|শেষে ছোট্ট এলার মাথায় একটা বুদ্ধি এলো।
„Warum schneiden wir nicht nur ein paar Äste ab?“|“Why don’t we just cut off a few branches?”|“আমরা শুধু কয়েকটা ডাল কাটি না কেন?”
Alle waren einverstanden, sogar Herr Klein.|Everybody agreed, even Mr Klein.|সবাই রাজি হলো, এমনকি মিস্টার ক্লাইনও।
Im Sommer saß er jeden Tag unter dem Baum im Schatten.|In summer he sat in the shade under the tree every day.|গরমকালে তিনি রোজ গাছটার ছায়ায় বসতেন।
„Meiner Meinung nach“, sagte er, „war das immer ein schöner Baum.“|“In my opinion,” he said, “it was always a beautiful tree.”|“আমার মতে,” তিনি বললেন, “গাছটা বরাবরই সুন্দর ছিল।”`,`
Warum wollte Herr Klein den Baum fällen? ~ Why did Mr Klein want to cut down the tree? ~ মিস্টার ক্লাইন কেন গাছটা কাটতে চেয়েছিলেন? ~ Er mochte keine Vögel. ~ Er wollte mehr Licht und einen Parkplatz. ~ Der Baum war krank. ~ 1
Wer hatte die beste Idee? ~ Who had the best idea? ~ সবচেয়ে ভালো বুদ্ধি কার ছিল? ~ Ella ~ Frau Demir ~ Herr Klein ~ 0
Was macht Herr Klein im Sommer? ~ What does Mr Klein do in summer? ~ গরমকালে মিস্টার ক্লাইন কী করেন? ~ Er zieht um. ~ Er parkt im Hof. ~ Er sitzt unter dem Baum. ~ 2`] },

{ t:'News and society|সংবাদ ও সমাজ', de:'Aus den Nachrichten', focus:'Simple past in writing',
  can:['I can understand the main points of news reports.|সংবাদের মূল বিষয় বুঝতে পারি।','I can retell an event in writing.|লিখে কোনো ঘটনা বর্ণনা করতে পারি।','I can talk about life in society.|সমাজজীবন নিয়ে কথা বলতে পারি।'],
  w:`
die|Schlagzeile|Schlagzeilen|headline|শিরোনাম|Hast du die Schlagzeile gesehen?|Did you see the headline?|শিরোনামটা দেখেছ?
die|Gesellschaft|Gesellschaften|society|সমাজ|Unsere Gesellschaft verändert sich.|Our society is changing.|আমাদের সমাজ বদলাচ্ছে।
die|Regierung|Regierungen|government|সরকার|Die Regierung plant neue Regeln.|The government is planning new rules.|সরকার নতুন নিয়মের পরিকল্পনা করছে।
die|Wahl|Wahlen|election, choice|নির্বাচন, পছন্দ|Im Herbst sind Wahlen.|There are elections in the autumn.|শরতে নির্বাচন।
das|Gesetz|Gesetze|law|আইন|Das neue Gesetz gilt ab Januar.|The new law applies from January.|নতুন আইন জানুয়ারি থেকে কার্যকর।
der|Bürger|Bürger|citizen|নাগরিক|Die Bürger durften mitreden.|The citizens were allowed to have a say.|নাগরিকেরা মত দিতে পেরেছেন।
die|Demonstration|Demonstrationen|demonstration|বিক্ষোভ মিছিল|Tausende kamen zur Demonstration.|Thousands came to the demonstration.|হাজারো মানুষ বিক্ষোভে এসেছিল।
das|Verbrechen|Verbrechen|crime|অপরাধ|Die Polizei klärte das Verbrechen auf.|The police solved the crime.|পুলিশ অপরাধটার রহস্য উদ্ঘাটন করেছে।
der|Dieb|Diebe|thief|চোর|Der Dieb wurde schnell gefasst.|The thief was caught quickly.|চোরটা তাড়াতাড়ি ধরা পড়েছে।
der|Zeuge|Zeugen|witness|সাক্ষী|Ein Zeuge rief die Polizei.|A witness called the police.|একজন সাক্ষী পুলিশ ডেকেছিল।
das|Opfer|Opfer|victim|ভুক্তভোগী|Das Opfer blieb unverletzt.|The victim was not hurt.|ভুক্তভোগী অক্ষত ছিলেন।
die|Spende|Spenden|donation|দান|Die Spenden halfen vielen Familien.|The donations helped many families.|দানগুলো অনেক পরিবারকে সাহায্য করেছে।
der|Freiwillige|Freiwilligen|volunteer|স্বেচ্ছাসেবক|Viele Freiwillige halfen mit.|Many volunteers helped.|অনেক স্বেচ্ছাসেবক সাহায্য করেছেন।
|sich ereignen||to happen, occur|ঘটা|Der Unfall ereignete sich gestern.|The accident happened yesterday.|দুর্ঘটনাটা গতকাল ঘটেছে।
|fordern||to demand|দাবি জানানো|Die Arbeiter forderten mehr Geld.|The workers demanded more money.|শ্রমিকেরা বেশি টাকা দাবি করেছিল।
|veröffentlichen||to publish|প্রকাশ করা|Die Zeitung veröffentlichte den Brief.|The newspaper published the letter.|পত্রিকাটি চিঠিটা প্রকাশ করেছে।
|flüchten||to flee|পালিয়ে যাওয়া|Der Täter flüchtete zu Fuß.|The culprit fled on foot.|অপরাধী পায়ে হেঁটে পালিয়েছে।
|öffentlich||public|সরকারি, উন্মুক্ত|Das Treffen ist öffentlich.|The meeting is public.|সভাটা সবার জন্য উন্মুক্ত।
|gesellschaftlich||social|সামাজিক|Das ist ein gesellschaftliches Problem.|That’s a social problem.|এটা একটা সামাজিক সমস্যা।
|aktuell||current, up to date|সাম্প্রতিক|Hier sind die aktuellen Zahlen.|Here are the current figures.|এই যে সাম্প্রতিক সংখ্যা।`,
  tips:[
  { t:'Simple past of regular verbs|নিয়মিত ক্রিয়ার Präteritum', x:'News, stories and reports use the simple past. Regular verbs add -te: ich machte, du machtest, er machte, wir machten. ich and er are always the same.|খবর, গল্প ও প্রতিবেদনে Präteritum ব্যবহার হয়। নিয়মিত ক্রিয়ায় -te যোগ হয়: ich machte, du machtest, er machte, wir machten। ich আর er-এর রূপ সবসময় এক।', ex:['die Polizei|*suchte|den Mann|drei Tage ~ The police looked for the man for three days ~ পুলিশ তিন দিন লোকটাকে খুঁজেছিল'] },
  { t:'Simple past of irregular verbs|অনিয়মিত ক্রিয়ার Präteritum', x:'Irregular verbs change their vowel and take no ending for ich and er: gehen, ging; kommen, kam; sehen, sah; finden, fand; schreiben, schrieb; fahren, fuhr. Learn them in groups.|অনিয়মিত ক্রিয়ায় স্বর বদলায়, আর ich ও er-এ কিছু যোগ হয় না: gehen, ging; kommen, kam; sehen, sah; finden, fand; schreiben, schrieb; fahren, fuhr। দলে দলে শিখুন।', ex:['ein Mann|*fand|die Tasche|und|*brachte|sie|zur Polizei ~ A man found the bag and took it to the police ~ একজন ব্যাগটা পেয়ে পুলিশের কাছে নিয়ে গেল'] } ],
  s:`
der Unfall|*passierte|am frühen Morgen. ~ The accident happened early in the morning. ~ দুর্ঘটনাটা ভোরে ঘটেছিল। ~ am frühen Morgen passierte der Unfall
die Polizei|*fand|das gestohlene Auto. ~ The police found the stolen car. ~ পুলিশ চুরি হওয়া গাড়িটা খুঁজে পেয়েছে।
viele Menschen|*kamen|zur Demonstration. ~ Many people came to the demonstration. ~ অনেক মানুষ বিক্ষোভে এসেছিল।
der Dieb|*lief|weg,|als er die Zeugin|*sah. ~ The thief ran away when he saw the witness. ~ সাক্ষীকে দেখে চোরটা পালিয়ে গেল।
die Bürger|*wählten|gestern|eine neue Regierung. ~ The citizens elected a new government yesterday. ~ নাগরিকেরা গতকাল নতুন সরকার নির্বাচন করেছে। ~ gestern wählten die Bürger eine neue Regierung
niemand|*wusste|die Antwort. ~ Nobody knew the answer. ~ কেউ উত্তর জানত না।
sie|*schrieb|einen Brief|an die Zeitung. ~ She wrote a letter to the newspaper. ~ সে পত্রিকায় একটা চিঠি লিখেছিল।
nach dem Brand|*halfen|viele Nachbarn. ~ After the fire many neighbours helped. ~ আগুন লাগার পর অনেক প্রতিবেশী সাহায্য করেছিল। ~ viele Nachbarn halfen nach dem Brand`,
  g:`
Gestern ___ ein Mann in die Bank. ~ ging ~ geht ~ gegangen ~ gehen in the simple past: er ging. ~ gehen-এর Präteritum: er ging।
Die Kinder ___ im Park. ~ spielten ~ spielteten ~ gespielt ~ Regular verb: spielten. ~ নিয়মিত ক্রিয়া: spielten।
Er ___ seinen Schlüssel nicht und rief die Polizei. ~ fand ~ findete ~ gefunden ~ finden changes its vowel: fand. ~ finden-এর স্বর বদলায়: fand।
Letztes Jahr ___ die Stadt eine neue Schule. ~ baute ~ gebaut ~ bauteten ~ Regular verb: baute. ~ নিয়মিত ক্রিয়া: baute।
Wir ___ den Zeugen lange zu. ~ hörten ~ gehört ~ hörte ~ wir takes -ten: hörten zu. ~ wir-এর সঙ্গে -ten: hörten zu।
Der Zug ___ mit zwei Stunden Verspätung an. ~ kam ~ kommte ~ gekommen ~ ankommen: er kam an. ~ ankommen: er kam an।
Niemand ___, was passiert war. ~ wusste ~ wissen ~ wisste ~ wissen changes to wusste. ~ wissen বদলে wusste হয়।
Sie ___ einen Artikel über das Fest. ~ schrieb ~ schreibte ~ geschrieben ~ schreiben changes to schrieb. ~ schreiben বদলে schrieb হয়।`,
  d:['Talking about the news|খবর নিয়ে কথা',`
Hast du heute schon die Nachrichten gehört? ~ Have you heard the news today? ~ আজকের খবর শুনেছ?
+ Nein, was ist denn passiert? ~ No, what happened? ~ না, কী হয়েছে?
In der Nordstadt gab es gestern einen großen Brand. ~ There was a big fire in the north of the city yesterday. ~ গতকাল শহরের উত্তরে বড় আগুন লেগেছিল।
+ Oh nein! Wurde jemand verletzt? ~ Oh no! Was anybody hurt? ~ আহা! কেউ কি আহত হয়েছে?
Zum Glück nicht. Eine Nachbarin rief sofort die Feuerwehr. ~ Luckily not. A neighbour called the fire brigade at once. ~ ভাগ্যিস না। এক প্রতিবেশী সঙ্গে সঙ্গে ফায়ার সার্ভিস ডাকেন।
+ Und was passiert jetzt mit den Familien? ~ And what will happen to the families now? ~ এখন পরিবারগুলোর কী হবে?
Sie wohnen vorerst in einer Schule. Man kann Kleidung spenden. ~ They’re staying in a school for now. You can donate clothes. ~ আপাতত একটা স্কুলে আছে। কাপড় দান করা যায়।
+ Dann bringe ich morgen ein paar warme Jacken vorbei. ~ Then I’ll drop off a few warm jackets tomorrow. ~ তাহলে আমি কাল কয়েকটা গরম জ্যাকেট দিয়ে আসব।`],
  st:['Der ehrliche Finder',`
Am Montagabend stieg der Taxifahrer Ali Reza aus seinem Wagen.|On Monday evening the taxi driver Ali Reza got out of his car.|সোমবার সন্ধ্যায় ট্যাক্সিচালক আলী রেজা তাঁর গাড়ি থেকে নামলেন।
Auf dem Rücksitz lag eine schwarze Tasche.|On the back seat lay a black bag.|পেছনের সিটে একটা কালো ব্যাগ পড়ে ছিল।
Er öffnete sie und erschrak.|He opened it and got a fright.|তিনি সেটা খুলে চমকে গেলেন।
In der Tasche waren zwanzigtausend Euro.|There were twenty thousand euros in the bag.|ব্যাগে ছিল বিশ হাজার ইউরো।
Ali dachte an seine alte Heizung und an die Miete.|Ali thought of his old heating and the rent.|আলী তাঁর পুরোনো হিটিং আর বাসাভাড়ার কথা ভাবলেন।
Dann fuhr er direkt zur Polizei.|Then he drove straight to the police.|তারপর তিনি সোজা পুলিশের কাছে গেলেন।
Das Geld gehörte einer älteren Dame.|The money belonged to an elderly lady.|টাকাটা ছিল এক বয়স্ক মহিলার।
Sie wollte damit eine Operation für ihren Mann bezahlen.|She wanted to pay for an operation for her husband with it.|তা দিয়ে তিনি স্বামীর অপারেশনের খরচ দিতে চেয়েছিলেন।
Als die Zeitung darüber berichtete, riefen viele Leute an.|When the newspaper reported on it, many people called.|পত্রিকায় খবরটা বেরোলে অনেকে ফোন করল।
Eine Firma schenkte Ali eine neue Heizung.|A company gave Ali new heating as a present.|একটা কোম্পানি আলীকে নতুন হিটিং উপহার দিল।
Die Dame besuchte ihn jeden Monat mit einem Kuchen.|The lady visited him every month with a cake.|মহিলা প্রতি মাসে কেক নিয়ে তাঁর সঙ্গে দেখা করতে আসতেন।
„Ich habe nichts Besonderes getan“, sagte Ali nur.|“I didn’t do anything special,” was all Ali said.|আলী শুধু বললেন, “আমি বিশেষ কিছু করিনি।”`,`
Was fand Ali im Taxi? ~ What did Ali find in the taxi? ~ আলী ট্যাক্সিতে কী পেলেন? ~ Ein Handy ~ Einen Kuchen ~ Eine Tasche mit Geld ~ 2
Wofür brauchte die Dame das Geld? ~ What did the lady need the money for? ~ মহিলার টাকাটা কেন দরকার ছিল? ~ Für eine Operation ~ Für eine Heizung ~ Für die Miete ~ 0
Was bekam Ali von einer Firma? ~ What did Ali get from a company? ~ একটা কোম্পানি আলীকে কী দিল? ~ Ein neues Taxi ~ Eine neue Heizung ~ Zwanzigtausend Euro ~ 1`] },

{ t:'Environment|পরিবেশ', de:'Die Umwelt schützen', focus:'Purpose: um … zu and damit',
  can:['I can talk about environmental problems.|পরিবেশের সমস্যা নিয়ে কথা বলতে পারি।','I can say why I do something.|কোনো কাজ কেন করি তা বলতে পারি।','I can suggest how to save energy.|শক্তি বাঁচানোর উপায় বলতে পারি।'],
  w:`
die|Umwelt|-|environment|পরিবেশ|Wir müssen die Umwelt schützen.|We must protect the environment.|আমাদের পরিবেশ রক্ষা করতে হবে।
der|Umweltschutz|-|environmental protection|পরিবেশ রক্ষা|Umweltschutz geht alle an.|Environmental protection concerns everyone.|পরিবেশ রক্ষা সবার দায়িত্ব।
der|Klimawandel|-|climate change|জলবায়ু পরিবর্তন|Der Klimawandel ist ein großes Thema.|Climate change is a big topic.|জলবায়ু পরিবর্তন একটা বড় বিষয়।
die|Energie|Energien|energy|শক্তি|Wir sparen Energie.|We save energy.|আমরা শক্তি বাঁচাই।
die|Verschmutzung|-|pollution|দূষণ|Die Verschmutzung der Flüsse nimmt ab.|River pollution is decreasing.|নদীর দূষণ কমছে।
der|Abfall|Abfälle|waste|বর্জ্য|Wohin kommt dieser Abfall?|Where does this waste go?|এই বর্জ্য কোথায় যাবে?
die|Verpackung|Verpackungen|packaging|মোড়ক|Die Verpackung ist aus Papier.|The packaging is made of paper.|মোড়কটা কাগজের।
die|Mülltonne|Mülltonnen|dustbin|ময়লার ড্রাম|Die blaue Mülltonne ist für Papier.|The blue bin is for paper.|নীল ড্রামটা কাগজের জন্য।
das|Pfand|-|deposit (on bottles)|বোতলের জামানত|Auf der Flasche ist Pfand.|There’s a deposit on the bottle.|বোতলটায় জামানত আছে।
das|Kraftwerk|Kraftwerke|power station|বিদ্যুৎকেন্দ্র|Das alte Kraftwerk ist geschlossen.|The old power station is closed.|পুরোনো বিদ্যুৎকেন্দ্রটা বন্ধ।
die|Solaranlage|Solaranlagen|solar panels|সৌর প্যানেল|Auf dem Dach ist eine Solaranlage.|There are solar panels on the roof.|ছাদে সৌর প্যানেল আছে।
der|Verbrauch|-|consumption|ব্যবহার, খরচ (পরিমাণ)|Der Verbrauch ist gesunken.|Consumption has gone down.|ব্যবহার কমেছে।
|schützen||to protect|রক্ষা করা|Wälder schützen das Klima.|Forests protect the climate.|বন জলবায়ু রক্ষা করে।
|trennen||to separate|আলাদা করা|In Deutschland trennt man den Müll.|In Germany people separate their rubbish.|জার্মানিতে ময়লা আলাদা করা হয়।
|wegwerfen||to throw away|ফেলে দেওয়া|Wirf das Brot nicht weg!|Don’t throw the bread away!|রুটিটা ফেলে দিয়ো না!
|verschwenden||to waste|অপচয় করা|Wir verschwenden zu viel Wasser.|We waste too much water.|আমরা খুব বেশি পানি অপচয় করি।
|vermeiden||to avoid|এড়িয়ে চলা|Man kann viel Müll vermeiden.|You can avoid a lot of waste.|অনেক বর্জ্য এড়ানো যায়।
|umweltfreundlich||environmentally friendly|পরিবেশবান্ধব|Fahrräder sind umweltfreundlich.|Bikes are environmentally friendly.|সাইকেল পরিবেশবান্ধব।
|schädlich||harmful|ক্ষতিকর|Das Gas ist schädlich.|The gas is harmful.|গ্যাসটা ক্ষতিকর।
|erneuerbar||renewable|নবায়নযোগ্য|Wind ist eine erneuerbare Energie.|Wind is a renewable energy.|বায়ু একটি নবায়নযোগ্য শক্তি।`,
  tips:[
  { t:'um … zu: in order to|um … zu: করার জন্য', x:'To give a purpose with the same person in both parts, use um … zu + basic form at the end: Ich spare Strom, um Geld zu sparen. With split verbs, zu goes in the middle: um einzukaufen.|দুই অংশে একই ব্যক্তি হলে উদ্দেশ্য বোঝাতে um … zu + শেষে মূল রূপ: Ich spare Strom, um Geld zu sparen। ভাগ হওয়া ক্রিয়ায় zu মাঝখানে বসে: um einzukaufen।', ex:['ich|*fahre|Rad,|um die Umwelt|*zu schützen ~ I cycle in order to protect the environment ~ পরিবেশ রক্ষার জন্য আমি সাইকেল চালাই'] },
  { t:'damit: when the person changes|damit: ব্যক্তি আলাদা হলে', x:'If the two parts have different people, use damit with the verb at the end.|দুই অংশে ভিন্ন ব্যক্তি হলে damit ব্যবহার করুন, ক্রিয়া শেষে।', ex:['wir|*sparen|Wasser,|damit unsere Kinder genug|*haben ~ We save water so that our children have enough ~ আমরা পানি বাঁচাই যাতে আমাদের সন্তানেরা যথেষ্ট পায়'] } ],
  s:`
ich|*nehme|das Fahrrad,|um Geld|*zu sparen. ~ I take the bike to save money. ~ টাকা বাঁচাতে আমি সাইকেলে যাই।
wir|*trennen|den Müll,|damit man ihn wieder benutzen|*kann. ~ We separate the rubbish so that it can be used again. ~ আমরা ময়লা আলাদা করি যাতে তা আবার ব্যবহার করা যায়।
sie|*macht|das Licht|*aus,|um Strom|*zu sparen. ~ She turns the light off to save electricity. ~ বিদ্যুৎ বাঁচাতে সে আলো নিভিয়ে দেয়।
man|*sollte|weniger Plastik|*benutzen. ~ People should use less plastic. ~ মানুষের কম প্লাস্টিক ব্যবহার করা উচিত।
er|*geht|auf den Markt,|um frisches Obst|*zu kaufen. ~ He goes to the market to buy fresh fruit. ~ তাজা ফল কিনতে সে বাজারে যায়।
der Klimawandel|*ist|für alle|ein Problem. ~ Climate change is a problem for everyone. ~ জলবায়ু পরিবর্তন সবার জন্য একটা সমস্যা। ~ für alle ist der Klimawandel ein Problem
ich|*erkläre|es|noch einmal,|damit ihr es|*versteht. ~ I’ll explain it again so that you understand it. ~ তোমরা যাতে বোঝো, আমি আবার বুঝিয়ে বলছি।
viele Leute|*werfen|zu viel Essen|*weg. ~ Many people throw away too much food. ~ অনেক মানুষ খুব বেশি খাবার ফেলে দেয়।`,
  g:`
Ich lerne Deutsch, ___ in Österreich zu arbeiten. ~ um ~ damit ~ für ~ zu + basic form goes with um. ~ zu + মূল রূপের সঙ্গে um।
Wir sprechen leise, ___ das Baby schläft. ~ damit ~ um ~ dass ~ Two different people: damit. ~ দুই ভিন্ন ব্যক্তি: damit।
Er spart, um ein Auto ___ kaufen. ~ zu ~ für ~ zum ~ um … zu + basic form. ~ um … zu + মূল রূপ।
Sie steht früh auf, um ___. ~ einzukaufen ~ zu einkaufen ~ einkaufen zu ~ Split verb: zu goes in the middle. ~ ভাগ হওয়া ক্রিয়া: zu মাঝখানে।
Plastik ist schädlich ___ die Umwelt. ~ für ~ gegen ~ um ~ schädlich goes with für. ~ schädlich-এর সঙ্গে für।
Man sollte ___ Fleisch essen. ~ weniger ~ wenigsten ~ kleiner ~ wenig changes to weniger. ~ wenig বদলে weniger হয়।
Wirf die Flasche nicht ___! ~ weg ~ ab ~ aus ~ wegwerfen: to throw away. ~ wegwerfen: ফেলে দেওয়া।
Der Müll wird getrennt, damit man ihn wieder benutzen ___. ~ kann ~ können ~ zu können ~ After damit the verb is at the end: man kann. ~ damit-এর পরে ক্রিয়া শেষে: man kann।`,
  d:['Which bin?|কোন ড্রামে?',`
Entschuldigung, das Papier gehört nicht in die gelbe Tonne. ~ Excuse me, paper doesn’t go in the yellow bin. ~ মাফ করবেন, কাগজ হলুদ ড্রামে যায় না।
+ Oh, das wusste ich nicht. Wohin kommt es denn? ~ Oh, I didn’t know that. Where does it go then? ~ ওহ, জানতাম না। তাহলে কোথায় যাবে?
In die blaue. Und in die gelbe kommen Verpackungen. ~ In the blue one. And packaging goes in the yellow one. ~ নীলটায়। আর হলুদটায় মোড়ক।
+ Und was mache ich mit den Flaschen? ~ And what do I do with the bottles? ~ আর বোতলগুলো কী করব?
Auf vielen ist Pfand. Die bringen Sie zurück in den Supermarkt. ~ Many have a deposit. You take those back to the supermarket. ~ অনেকগুলোয় জামানত আছে। সেগুলো সুপারমার্কেটে ফেরত দেবেন।
+ Ach so! Warum macht man das alles? ~ I see! Why do people do all this? ~ ও আচ্ছা! এত কিছু কেন করা হয়?
Damit man das Material noch einmal benutzen kann. ~ So that the material can be used again. ~ যাতে জিনিসগুলো আবার ব্যবহার করা যায়।
+ Das finde ich vernünftig. Danke für die Erklärung! ~ I think that’s sensible. Thanks for explaining! ~ যুক্তিসংগত মনে হচ্ছে। বোঝানোর জন্য ধন্যবাদ!`],
  st:['Ein Monat ohne Müll',`
Familie Krause wollte einen Monat lang keinen Müll machen.|The Krause family wanted to produce no rubbish for a month.|ক্রাউজে পরিবার এক মাস কোনো ময়লা না করতে চেয়েছিল।
Die Idee kam von der zwölfjährigen Tochter Marie.|The idea came from their twelve-year-old daughter Marie.|বুদ্ধিটা ছিল বারো বছরের মেয়ে মারির।
„Wir machen das, damit unser Planet gesund bleibt“, erklärte sie.|“We’re doing this so that our planet stays healthy,” she explained.|“আমাদের গ্রহ যাতে সুস্থ থাকে, তাই এটা করছি,” সে বলল।
Der Vater ging mit Gläsern und Taschen einkaufen, um Verpackungen zu vermeiden.|The father went shopping with jars and bags to avoid packaging.|মোড়ক এড়াতে বাবা কাচের বয়াম আর ব্যাগ নিয়ে বাজারে যেতেন।
Die Mutter machte Seife und Joghurt selbst.|The mother made soap and yoghurt herself.|মা নিজেই সাবান আর দই বানাতেন।
In der ersten Woche stritten sie sich oft.|In the first week they often argued.|প্রথম সপ্তাহে তারা প্রায়ই ঝগড়া করত।
Der kleine Bruder vermisste seine Chips.|The little brother missed his crisps.|ছোট ভাইয়ের চিপসের কথা খুব মনে পড়ত।
Dann lernten sie, zusammen Kartoffelchips zu machen.|Then they learned to make potato crisps together.|তারপর তারা একসঙ্গে আলুর চিপস বানাতে শিখল।
Am Ende des Monats passte der ganze Müll in ein Glas.|At the end of the month all the rubbish fitted into one jar.|মাস শেষে সব ময়লা একটা বয়ামে এঁটে গেল।
Marie stellte das Glas in der Schule vor.|Marie presented the jar at school.|মারি বয়ামটা স্কুলে দেখাল।
Heute machen elf Familien aus ihrer Straße mit.|Today eleven families from her street are taking part.|আজ তার রাস্তার এগারোটি পরিবার এতে অংশ নিচ্ছে।
Nur die Chips schmecken bei Krauses am besten.|Only the crisps taste best at the Krauses’.|শুধু চিপসটা ক্রাউজেদের বাড়িতেই সবচেয়ে মজার।`,`
Wer hatte die Idee? ~ Who had the idea? ~ বুদ্ধিটা কার ছিল? ~ Der Vater ~ Die Tochter ~ Die Lehrerin ~ 1
Warum nahm der Vater Gläser mit? ~ Why did the father take jars along? ~ বাবা কেন বয়াম সঙ্গে নিতেন? ~ Um Verpackungen zu vermeiden ~ Um sie zu verkaufen ~ Um Wasser zu holen ~ 0
Wie viel Müll gab es am Ende? ~ How much rubbish was there at the end? ~ শেষে কতটুকু ময়লা ছিল? ~ Gar keinen ~ Eine ganze Tonne ~ So viel, wie in ein Glas passt ~ 2`] },

{ t:'Working in Germany|জার্মানিতে কাজ করা', de:'Neu in der Firma', focus:'What happened first: nachdem, bevor',
  can:['I can describe my career so far.|আমার এ পর্যন্ত কর্মজীবনের বর্ণনা দিতে পারি।','I can put events in order.|ঘটনাগুলো ক্রমানুসারে বলতে পারি।','I can talk with colleagues about tasks and problems.|সহকর্মীদের সঙ্গে কাজ ও সমস্যা নিয়ে কথা বলতে পারি।'],
  w:`
der|Arbeitnehmer|Arbeitnehmer|employee|কর্মী|Jeder Arbeitnehmer hat Urlaub.|Every employee gets holiday.|প্রত্যেক কর্মীর ছুটি থাকে।
der|Vorgesetzte|Vorgesetzten|superior, line manager|ঊর্ধ্বতন কর্মকর্তা|Fragen Sie Ihren Vorgesetzten.|Ask your manager.|আপনার ঊর্ধ্বতনকে জিজ্ঞেস করুন।
die|Probezeit|Probezeiten|probation period|শিক্ষানবিশকাল|Die Probezeit dauert sechs Monate.|The probation period lasts six months.|শিক্ষানবিশকাল ছয় মাস।
die|Einarbeitung|-|training for a new job|কাজ শেখানোর পর্ব|Die Einarbeitung war gut.|The introductory training was good.|কাজ শেখানোর পর্বটা ভালো ছিল।
die|Aufenthaltserlaubnis|Aufenthaltserlaubnisse|residence permit|বসবাসের অনুমতিপত্র|Meine Aufenthaltserlaubnis gilt zwei Jahre.|My residence permit is valid for two years.|আমার বসবাসের অনুমতি দুই বছরের।
die|Anerkennung|Anerkennungen|recognition|স্বীকৃতি|Die Anerkennung meines Abschlusses dauerte lange.|The recognition of my degree took a long time.|আমার ডিগ্রির স্বীকৃতি পেতে অনেক সময় লেগেছে।
die|Voraussetzung|Voraussetzungen|requirement|পূর্বশর্ত|Gute Deutschkenntnisse sind eine Voraussetzung.|Good German is a requirement.|ভালো জার্মান জানা একটা পূর্বশর্ত।
die|Verantwortung|-|responsibility|দায়িত্ব|Sie trägt viel Verantwortung.|She carries a lot of responsibility.|তাঁর ওপর অনেক দায়িত্ব।
die|Fortbildung|Fortbildungen|further training|উচ্চতর প্রশিক্ষণ|Ich mache eine Fortbildung.|I’m doing further training.|আমি একটা উচ্চতর প্রশিক্ষণ নিচ্ছি।
die|Beförderung|Beförderungen|promotion|পদোন্নতি|Er hofft auf eine Beförderung.|He’s hoping for a promotion.|সে পদোন্নতির আশা করছে।
der|Kundendienst|-|customer service|গ্রাহকসেবা|Rufen Sie den Kundendienst an.|Call customer service.|গ্রাহকসেবায় ফোন করুন।
die|Frist|Fristen|deadline|সময়সীমা|Die Frist endet am Freitag.|The deadline is Friday.|সময়সীমা শুক্রবার শেষ।
|sich einarbeiten||to learn the ropes|নতুন কাজ রপ্ত করা|Ich muss mich erst einarbeiten.|I first have to learn the ropes.|আমাকে আগে কাজটা রপ্ত করতে হবে।
|zusammenarbeiten||to work together|একসঙ্গে কাজ করা|Wir arbeiten gut zusammen.|We work well together.|আমরা ভালোভাবে একসঙ্গে কাজ করি।
|beantragen||to apply for (officially)|আবেদন করা (দাপ্তরিক)|Du musst den Urlaub früh beantragen.|You must apply for leave early.|ছুটির আবেদন আগেভাগে করতে হবে।
|einhalten||to keep to, meet|মেনে চলা|Wir müssen die Frist einhalten.|We have to meet the deadline.|আমাদের সময়সীমা মানতে হবে।
|übernehmen||to take on|দায়িত্ব নেওয়া|Ich übernehme diese Aufgabe.|I’ll take on this task.|আমি এই কাজটা নিচ্ছি।
|qualifiziert||qualified|যোগ্যতাসম্পন্ন|Sie ist sehr gut qualifiziert.|She is very well qualified.|সে খুব যোগ্য।
|beruflich||professional, for work|পেশাগত|Er ist beruflich in Berlin.|He’s in Berlin for work.|সে কাজের জন্য বার্লিনে আছে।
|erfolgreich||successful|সফল|Das Projekt war erfolgreich.|The project was successful.|প্রকল্পটা সফল হয়েছে।`,
  tips:[
  { t:'hatte + ge-: before that|hatte + ge-: তারও আগে', x:'If something had already happened before another past event, use hatte or war + participle. It often comes with nachdem (after).|অতীতের একটি ঘটনার আগেই কিছু ঘটে থাকলে hatte বা war + participle বলুন। এটি প্রায়ই nachdem (পরে)-এর সঙ্গে আসে।', ex:['nachdem ich die Prüfung bestanden|*hatte,|*suchte|ich|eine Stelle ~ After I had passed the exam, I looked for a job ~ পরীক্ষায় পাস করার পর আমি চাকরি খুঁজলাম'] },
  { t:'bevor and während|bevor ও während', x:'bevor (before) and während (while) also send the verb to the end. With bevor both parts can stay in the same tense.|bevor (আগে) ও während (চলাকালে) ক্রিয়াকে শেষে পাঠায়। bevor-এর সঙ্গে দুই অংশ একই কালে থাকতে পারে।', ex:['bevor ich|*anfange,|*trinke|ich|einen Kaffee ~ Before I start, I drink a coffee ~ শুরু করার আগে আমি এক কাপ কফি খাই'] } ],
  s:`
nachdem er gegessen|*hatte,|*ging|er|wieder ins Büro. ~ After he had eaten, he went back to the office. ~ খাওয়ার পর সে আবার অফিসে গেল।
bevor Sie|*unterschreiben,|*lesen|Sie|bitte|den Vertrag. ~ Before you sign, please read the contract. ~ সই করার আগে চুক্তিটা পড়ুন।
während ich|*telefoniere,|*macht|sie|das Protokoll. ~ While I’m on the phone, she takes the minutes. ~ আমি যখন ফোনে কথা বলি, সে কার্যবিবরণী লেখে।
ich|*hatte|vorher|in einer Bank|*gearbeitet. ~ I had worked in a bank before that. ~ এর আগে আমি একটা ব্যাংকে কাজ করতাম। ~ vorher hatte ich in einer Bank gearbeitet
wir|*müssen|die Frist|*einhalten. ~ We have to meet the deadline. ~ আমাদের সময়সীমা মানতে হবে।
sie|*hat|eine neue Aufgabe|*übernommen. ~ She has taken on a new task. ~ সে একটা নতুন কাজ নিয়েছে।
als ich|*ankam,|*war|der Chef|schon|*gegangen. ~ When I arrived, the boss had already left. ~ আমি যখন পৌঁছালাম, বস ততক্ষণে চলে গেছেন।
mein Abschluss|*ist|in Deutschland|*anerkannt. ~ My degree is recognised in Germany. ~ আমার ডিগ্রি জার্মানিতে স্বীকৃত।`,
  g:`
Nachdem sie gekündigt ___, machte sie eine Reise. ~ hatte ~ hat ~ war ~ Earlier past with haben: hatte gekündigt. ~ haben-সহ আগের অতীত: hatte gekündigt।
Als wir kamen, ___ der Zug schon abgefahren. ~ war ~ hatte ~ wurde ~ abfahren takes sein: war abgefahren. ~ abfahren sein নেয়: war abgefahren।
___ du gehst, mach bitte das Licht aus. ~ Bevor ~ Nachdem ~ Als ~ First the light, then you go: bevor. ~ আগে আলো, তারপর যাওয়া: bevor।
Während ich ___, hörte er Musik. ~ arbeitete ~ gearbeitet ~ zu arbeiten ~ After während the verb is at the end. ~ während-এর পরে ক্রিয়া শেষে।
Ich bin ___ Verkauf verantwortlich. ~ für den ~ über den ~ an den ~ verantwortlich goes with für. ~ verantwortlich-এর সঙ্গে für।
Sie arbeitet ___ zwei Jahren bei uns. ~ seit ~ vor ~ für ~ Started then and still going: seit. ~ তখন শুরু, এখনো চলছে: seit।
Nachdem wir ___ waren, aßen wir etwas. ~ angekommen ~ ankommen ~ angekamen ~ war + participle: angekommen. ~ war + participle: angekommen।
Er hofft ___ eine Beförderung. ~ auf ~ für ~ über ~ hoffen goes with auf. ~ hoffen-এর সঙ্গে auf।`,
  d:['The first week|প্রথম সপ্তাহ',`
Und, wie war Ihre erste Woche bei uns? ~ So, how was your first week with us? ~ তো, আমাদের এখানে আপনার প্রথম সপ্তাহ কেমন গেল?
+ Sehr gut, danke. Alle haben mir viel geholfen. ~ Very good, thank you. Everybody helped me a lot. ~ খুব ভালো, ধন্যবাদ। সবাই আমাকে অনেক সাহায্য করেছে।
Haben Sie sich schon in das Programm eingearbeitet? ~ Have you got used to the software yet? ~ প্রোগ্রামটা কি রপ্ত হয়েছে?
+ Fast. Nachdem Herr Lutz es mir erklärt hatte, war es einfacher. ~ Almost. After Mr Lutz had explained it to me, it was easier. ~ প্রায়। মিস্টার লুটস বুঝিয়ে দেওয়ার পর সহজ লেগেছে।
Schön. Könnten Sie nächste Woche ein kleines Projekt übernehmen? ~ Good. Could you take on a small project next week? ~ বেশ। আগামী সপ্তাহে একটা ছোট প্রকল্প নিতে পারবেন?
+ Gern. Bis wann muss es fertig sein? ~ Gladly. When does it have to be finished by? ~ অবশ্যই। কবের মধ্যে শেষ করতে হবে?
Die Frist ist der zwanzigste Mai. ~ The deadline is the twentieth of May. ~ সময়সীমা বিশে মে।
+ Das schaffe ich. Bevor ich anfange, habe ich noch zwei Fragen. ~ I can do that. Before I start, I have two more questions. ~ পারব। শুরু করার আগে আমার আরও দুটো প্রশ্ন আছে।`],
  st:['Doktor Rahman',`
In Dhaka war Farhana Rahman Ärztin gewesen.|In Dhaka Farhana Rahman had been a doctor.|ঢাকায় ফারহানা রহমান ডাক্তার ছিলেন।
Nachdem sie nach Deutschland gekommen war, durfte sie zuerst nicht als Ärztin arbeiten.|After she had come to Germany, she was not allowed to work as a doctor at first.|জার্মানিতে আসার পর প্রথমে তাঁর ডাক্তার হিসেবে কাজ করার অনুমতি ছিল না।
Ihr Abschluss musste noch anerkannt werden.|Her degree still had to be recognised.|তাঁর ডিগ্রির স্বীকৃতি তখনো বাকি ছিল।
Während sie wartete, arbeitete sie in einer Bäckerei.|While she was waiting, she worked in a bakery.|অপেক্ষার সময় তিনি একটা বেকারিতে কাজ করতেন।
Jeden Morgen stand sie um drei Uhr auf.|Every morning she got up at three o’clock.|রোজ ভোর তিনটায় তিনি উঠতেন।
Abends lernte sie die deutschen Wörter für Krankheiten.|In the evenings she learned the German words for illnesses.|সন্ধ্যায় তিনি রোগের জার্মান নাম শিখতেন।
Eines Tages wurde ein Kunde im Laden plötzlich blass.|One day a customer in the shop suddenly turned pale.|একদিন দোকানে এক ক্রেতা হঠাৎ ফ্যাকাশে হয়ে গেলেন।
Bevor der Krankenwagen kam, hatte Farhana ihm schon geholfen.|Before the ambulance came, Farhana had already helped him.|অ্যাম্বুলেন্স আসার আগেই ফারহানা তাঁকে সাহায্য করেছিলেন।
Der Mann war Professor an der Universitätsklinik.|The man was a professor at the university hospital.|লোকটি ছিলেন বিশ্ববিদ্যালয় হাসপাতালের অধ্যাপক।
„Sobald Ihre Papiere da sind, rufen Sie mich an“, sagte er.|“As soon as your papers are there, call me,” he said.|“আপনার কাগজপত্র এলেই আমাকে ফোন করবেন,” তিনি বললেন।
Ein Jahr später bekam sie ihre erste Stelle in der Klinik.|A year later she got her first job at the hospital.|এক বছর পর তিনি হাসপাতালে প্রথম চাকরি পেলেন।
Zum Frühstück bringt sie den Kollegen noch heute Brötchen mit.|To this day she brings rolls for her colleagues’ breakfast.|আজও তিনি সহকর্মীদের নাশতার জন্য রুটি নিয়ে আসেন।`,`
Warum arbeitete Farhana zuerst in einer Bäckerei? ~ Why did Farhana work in a bakery at first? ~ ফারহানা প্রথমে বেকারিতে কাজ করতেন কেন? ~ Sie wollte Bäckerin werden. ~ Ihr Abschluss war noch nicht anerkannt. ~ Die Klinik war geschlossen. ~ 1
Was passierte im Laden? ~ What happened in the shop? ~ দোকানে কী ঘটেছিল? ~ Einem Kunden ging es schlecht. ~ Es gab einen Brand. ~ Farhana wurde krank. ~ 0
Wer half Farhana, eine Stelle zu finden? ~ Who helped Farhana find a job? ~ চাকরি পেতে ফারহানাকে কে সাহায্য করলেন? ~ Der Bäcker ~ Eine Kollegin ~ Ein Professor ~ 2`] },

{ t:'Describing people and things|মানুষ ও জিনিসের বর্ণনা', de:'Der Mensch, der mir half', focus:'Relative clauses',
  can:['I can describe somebody in detail.|কাউকে বিস্তারিত বর্ণনা করতে পারি।','I can join two pieces of information in one sentence.|দুটি তথ্য এক বাক্যে জুড়তে পারি।','I can explain a word I don’t know.|অজানা শব্দ ঘুরিয়ে বোঝাতে পারি।'],
  w:`
die|Eigenschaft|Eigenschaften|quality, characteristic|বৈশিষ্ট্য|Geduld ist eine gute Eigenschaft.|Patience is a good quality.|ধৈর্য একটা ভালো গুণ।
das|Aussehen|-|appearance|চেহারা|Das Aussehen ist nicht so wichtig.|Looks aren’t so important.|চেহারা অতটা গুরুত্বপূর্ণ নয়।
der|Bekanntenkreis|Bekanntenkreise|circle of acquaintances|পরিচিতদের গণ্ডি|Sie hat einen großen Bekanntenkreis.|She has a large circle of acquaintances.|তার অনেক পরিচিত মানুষ আছে।
der|Kamerad|Kameraden|comrade, mate|সঙ্গী, সাথি|Er war ein guter Kamerad.|He was a good comrade.|সে ভালো সঙ্গী ছিল।
der|Gegenstand|Gegenstände|object|বস্তু|Wie heißt dieser Gegenstand?|What is this object called?|এই বস্তুটার নাম কী?
die|Beschreibung|Beschreibungen|description|বর্ণনা|Die Beschreibung passt genau.|The description fits exactly.|বর্ণনাটা হুবহু মিলে যায়।
die|Form|Formen|shape, form|আকার|Der Tisch hat eine runde Form.|The table has a round shape.|টেবিলটা গোল আকারের।
das|Material|Materialien|material|উপাদান|Aus welchem Material ist das?|What material is that made of?|এটা কী উপাদানের তৈরি?
das|Fundbüro|Fundbüros|lost property office|হারানো জিনিসের অফিস|Fragen Sie im Fundbüro.|Ask at the lost property office.|হারানো জিনিসের অফিসে জিজ্ঞেস করুন।
das|Vorbild|Vorbilder|role model|আদর্শ ব্যক্তি|Meine Oma ist mein Vorbild.|My grandma is my role model.|আমার দাদি আমার আদর্শ।
|beschreiben||to describe|বর্ণনা করা|Können Sie den Mann beschreiben?|Can you describe the man?|লোকটার বর্ণনা দিতে পারেন?
|sich verhalten||to behave|আচরণ করা|Er verhält sich seltsam.|He’s behaving strangely.|সে অদ্ভুত আচরণ করছে।
|bewundern||to admire|প্রশংসা করা, মুগ্ধ হওয়া|Ich bewundere ihren Mut.|I admire her courage.|আমি তার সাহসের প্রশংসা করি।
|ähneln||to resemble|মিল থাকা|Sie ähnelt ihrer Mutter.|She resembles her mother.|মায়ের সঙ্গে তার মিল আছে।
|verlässlich||dependable|ভরসাযোগ্য|Er ist ein verlässlicher Freund.|He’s a dependable friend.|সে ভরসাযোগ্য বন্ধু।
|großzügig||generous|উদার|Unser Nachbar ist sehr großzügig.|Our neighbour is very generous.|আমাদের প্রতিবেশী খুব উদার।
|bescheiden||modest|বিনয়ী|Trotz ihres Erfolgs bleibt sie bescheiden.|Despite her success she remains modest.|সাফল্যের পরও সে বিনয়ী।
|selbstbewusst||self-confident|আত্মবিশ্বাসী|Sie wirkt sehr selbstbewusst.|She comes across as very confident.|তাকে খুব আত্মবিশ্বাসী মনে হয়।
|seltsam||strange|অদ্ভুত|Das ist eine seltsame Geschichte.|That’s a strange story.|এটা একটা অদ্ভুত গল্প।
|eckig||angular, square|কোনাকৃতি|Der Teller ist eckig.|The plate is square.|প্লেটটা চারকোনা।`,
  tips:[
  { t:'der, die, das: who, which, that|der, die, das: যে, যা', x:'A relative clause describes a noun. The small word has the gender of that noun, and the verb goes to the end. If it is the object of the clause, der becomes den.|সম্পর্কসূচক বাক্যাংশ একটি বিশেষ্যকে বর্ণনা করে। ছোট শব্দটি সেই বিশেষ্যের লিঙ্গ নেয়, আর ক্রিয়া শেষে যায়। বাক্যাংশের কর্ম হলে der হয় den।', ex:['das|*ist|der Mann,|der mir geholfen|*hat ~ That’s the man who helped me ~ এই সেই লোক যে আমাকে সাহায্য করেছে','das|*ist|der Film,|den ich gesehen|*habe ~ That’s the film that I saw ~ এটা সেই ছবি যেটা আমি দেখেছি'] },
  { t:'With a preposition or dative|পূর্বপদ বা ডেটিভসহ', x:'The preposition comes first and decides the case: der Freund, mit dem ich reise; die Firma, für die ich arbeite. In the dative plural the word is denen.|পূর্বপদ আগে বসে ও কারক ঠিক করে: der Freund, mit dem ich reise; die Firma, für die ich arbeite। ডেটিভ বহুবচনে শব্দটি denen।', ex:['die Firma,|für die ich|*arbeite,|*ist|sehr klein ~ The company I work for is very small ~ আমি যে কোম্পানিতে কাজ করি সেটা খুব ছোট'] } ],
  s:`
das|*ist|die Frau,|die neben mir|*wohnt. ~ That’s the woman who lives next to me. ~ এই সেই নারী যিনি আমার পাশে থাকেন।
ich|*suche|den Schlüssel,|den ich gestern verloren|*habe. ~ I’m looking for the key that I lost yesterday. ~ গতকাল যে চাবি হারিয়েছি সেটা খুঁজছি।
der Kollege,|mit dem ich|*arbeite,|*kommt|aus Polen. ~ The colleague I work with comes from Poland. ~ যে সহকর্মীর সঙ্গে আমি কাজ করি সে পোল্যান্ডের।
*kennst|du|das Kind,|das dort|*spielt? ~ Do you know the child who’s playing there? ~ ওখানে যে বাচ্চাটা খেলছে তাকে চেনো?
die Freunde,|denen ich geschrieben|*habe,|*wohnen|in Graz. ~ The friends I wrote to live in Graz. ~ যে বন্ধুদের আমি লিখেছি তারা গ্রাৎসে থাকে।
ein Föhn|*ist|ein Gerät,|mit dem man Haare|*trocknet. ~ A hairdryer is a device you dry hair with. ~ হেয়ার ড্রায়ার এমন যন্ত্র যা দিয়ে চুল শুকানো হয়।
das Buch,|das du mir geschenkt|*hast,|*ist|spannend. ~ The book that you gave me is exciting. ~ তুমি যে বইটা উপহার দিয়েছ সেটা রোমাঞ্চকর।
sie|*ist|ein Mensch,|dem man vertrauen|*kann. ~ She is a person you can trust. ~ সে এমন মানুষ যাকে বিশ্বাস করা যায়।`,
  g:`
Der Mann, ___ dort steht, ist mein Chef. ~ der ~ den ~ dem ~ He is doing the standing: der. ~ তিনিই দাঁড়িয়ে আছেন: der।
Der Film, ___ wir gesehen haben, war lang. ~ den ~ der ~ dem ~ Object of the clause: den Film. ~ বাক্যাংশের কর্ম: den Film।
Die Frau, ___ ich geholfen habe, heißt Ida. ~ der ~ die ~ dem ~ helfen takes the dative: der Frau. ~ helfen ডেটিভ নেয়: der Frau।
Das Haus, in ___ wir wohnen, ist alt. ~ dem ~ das ~ den ~ in + dative: in dem Haus. ~ in + ডেটিভ: in dem Haus।
Die Leute, mit ___ ich reise, sind nett. ~ denen ~ den ~ die ~ Dative plural in relative clauses: denen. ~ সম্পর্কসূচক বাক্যে ডেটিভ বহুবচন: denen।
Das ist das Auto, ___ ich kaufen will. ~ das ~ dass ~ den ~ das Auto, so das with one s. ~ das Auto, তাই এক s-এর das।
Der Kurs, für ___ ich mich interessiere, ist voll. ~ den ~ der ~ dem ~ für takes the accusative: den Kurs. ~ für একুজেটিভ নেয়: den Kurs।
Ein Kellner ist jemand, ___ im Restaurant arbeitet. ~ der ~ den ~ das ~ jemand takes der. ~ jemand-এর সঙ্গে der।`,
  d:['At the lost property office|হারানো জিনিসের অফিসে',`
Guten Tag, Fundbüro. Was haben Sie verloren? ~ Hello, lost property office. What have you lost? ~ শুভ দিন, হারানো জিনিসের অফিস। কী হারিয়েছেন?
+ Einen Rucksack, den ich im Zug vergessen habe. ~ A backpack that I left on the train. ~ একটা ব্যাকপ্যাক, যেটা ট্রেনে ফেলে এসেছি।
Können Sie ihn beschreiben? ~ Can you describe it? ~ একটু বর্ণনা দিতে পারেন?
+ Er ist dunkelblau und hat eine Tasche, die kaputt ist. ~ It’s dark blue and has a pocket that’s broken. ~ গাঢ় নীল, আর একটা পকেট ছেঁড়া।
In welchem Zug waren Sie? ~ Which train were you on? ~ কোন ট্রেনে ছিলেন?
+ In dem Zug, der um neun Uhr aus Ulm gekommen ist. ~ On the train that came from Ulm at nine o’clock. ~ নয়টায় উলম থেকে যে ট্রেনটা এসেছে, সেটায়।
Einen Moment. Ist es vielleicht der hier? ~ One moment. Is it perhaps this one? ~ এক মিনিট। এটাই কি?
+ Ja, das ist er! Sie sind meine Rettung! ~ Yes, that’s it! You’ve saved me! ~ হ্যাঁ, এটাই! আপনি আমাকে বাঁচালেন!`],
  st:['Die Frau mit dem gelben Mantel',`
Jeden Morgen saß im Bus eine Frau, die einen gelben Mantel trug.|Every morning there was a woman on the bus who wore a yellow coat.|রোজ সকালে বাসে হলুদ কোট পরা এক নারী বসে থাকতেন।
Sie las immer ein Buch, das sehr dick war.|She was always reading a book that was very thick.|তিনি সবসময় খুব মোটা একটা বই পড়তেন।
Theo, der jeden Tag mit diesem Bus fuhr, war neugierig.|Theo, who took this bus every day, was curious.|থিও, যে রোজ এই বাসে যেত, কৌতূহলী ছিল।
Eines Tages lag auf ihrem Platz nur ein Zettel.|One day there was only a note on her seat.|একদিন তাঁর সিটে শুধু একটা চিরকুট পড়ে ছিল।
„Für den Mann, der immer am Fenster sitzt“, stand darauf.|“For the man who always sits by the window,” it said.|তাতে লেখা: “যে মানুষটি সবসময় জানালার পাশে বসেন, তাঁর জন্য।”
Auf der Rückseite war eine Adresse, die Theo nicht kannte.|On the back was an address that Theo did not know.|উল্টো পিঠে একটা ঠিকানা, যা থিওর অচেনা।
Es war eine kleine Buchhandlung, in der es nach Kaffee roch.|It was a small bookshop that smelled of coffee.|সেটা ছিল কফির গন্ধভরা একটা ছোট বইয়ের দোকান।
Hinter der Kasse stand die Frau, die er suchte.|Behind the till stood the woman he was looking for.|ক্যাশের পেছনে দাঁড়িয়ে ছিলেন সেই নারী, যাঁকে সে খুঁজছিল।
„Ich habe das Buch zu Ende geschrieben“, sagte sie.|“I have finished writing the book,” she said.|“বইটা লেখা শেষ করেছি,” তিনি বললেন।
Sie hatte nicht gelesen, sondern korrigiert!|She had not been reading but correcting!|তিনি পড়ছিলেন না, সংশোধন করছিলেন!
Es war ein Roman über Menschen, die jeden Tag denselben Bus nehmen.|It was a novel about people who take the same bus every day.|সেটা ছিল এমন মানুষদের নিয়ে উপন্যাস, যারা রোজ একই বাসে যায়।
Auf Seite eins saß ein Mann am Fenster.|On page one a man was sitting by the window.|প্রথম পৃষ্ঠায় একজন লোক জানালার পাশে বসে ছিল।`,`
Was machte die Frau im Bus wirklich? ~ What was the woman really doing on the bus? ~ নারীটি বাসে আসলে কী করতেন? ~ Sie lernte Deutsch. ~ Sie korrigierte ihr eigenes Buch. ~ Sie schlief. ~ 1
Wo fand Theo sie? ~ Where did Theo find her? ~ থিও তাঁকে কোথায় পেল? ~ In einem Café ~ Im Bus ~ In einer Buchhandlung ~ 2
Worum geht es in dem Roman? ~ What is the novel about? ~ উপন্যাসটা কী নিয়ে? ~ Um Menschen im Bus ~ Um eine Reise ans Meer ~ Um einen gelben Mantel ~ 0`] },

{ t:'Wishes and politeness|ইচ্ছা ও ভদ্রতা', de:'Wenn ich mehr Zeit hätte …', focus:'Konjunktiv II',
  can:['I can talk about dreams and unreal situations.|স্বপ্ন ও অবাস্তব পরিস্থিতি নিয়ে কথা বলতে পারি।','I can give careful advice.|নরমভাবে পরামর্শ দিতে পারি।','I can make polite suggestions.|ভদ্রভাবে প্রস্তাব দিতে পারি।'],
  w:`
der|Traum|Träume|dream|স্বপ্ন|Mein Traum ist ein Haus am Meer.|My dream is a house by the sea.|সমুদ্রের ধারে একটা বাড়ি আমার স্বপ্ন।
die|Wirklichkeit|Wirklichkeiten|reality|বাস্তবতা|Die Wirklichkeit ist oft anders.|Reality is often different.|বাস্তবতা প্রায়ই অন্য রকম।
die|Fantasie|Fantasien|imagination|কল্পনা|Kinder haben viel Fantasie.|Children have a lot of imagination.|বাচ্চাদের কল্পনাশক্তি অনেক।
der|Vorschlag|Vorschläge|suggestion|প্রস্তাব|Ich hätte einen Vorschlag.|I have a suggestion.|আমার একটা প্রস্তাব আছে।
der|Lottogewinn|Lottogewinne|lottery win|লটারি জেতা|Mit einem Lottogewinn würde ich reisen.|With a lottery win I would travel.|লটারি জিতলে আমি ভ্রমণ করতাম।
das|Vermögen|Vermögen|fortune, assets|সম্পদ|Er hat ein großes Vermögen.|He has a large fortune.|তার অনেক সম্পদ আছে।
das|Abenteuer|Abenteuer|adventure|অভিযান|Die Reise war ein Abenteuer.|The trip was an adventure.|ভ্রমণটা ছিল এক অভিযান।
die|Freiheit|Freiheiten|freedom|স্বাধীনতা|Freiheit bedeutet mir viel.|Freedom means a lot to me.|স্বাধীনতা আমার কাছে অনেক কিছু।
das|Risiko|Risiken|risk|ঝুঁকি|Das Risiko ist mir zu groß.|The risk is too big for me.|ঝুঁকিটা আমার জন্য বেশি বড়।
die|Ausrede|Ausreden|excuse|অজুহাত|Das ist nur eine Ausrede.|That’s just an excuse.|এটা শুধু অজুহাত।
|träumen||to dream|স্বপ্ন দেখা|Sie träumt von einer Weltreise.|She dreams of a trip around the world.|সে বিশ্বভ্রমণের স্বপ্ন দেখে।
|verändern||to change|পরিবর্তন করা|Das würde mein Leben verändern.|That would change my life.|এটা আমার জীবন বদলে দিত।
|verzichten||to do without|ছেড়ে দেওয়া, বাদ দেওয়া|Ich könnte nie auf Kaffee verzichten.|I could never do without coffee.|আমি কখনো কফি ছাড়তে পারতাম না।
|riskieren||to risk|ঝুঁকি নেওয়া|Ich würde das nicht riskieren.|I wouldn’t risk that.|আমি এই ঝুঁকি নিতাম না।
|bereuen||to regret|অনুতাপ করা|Du wirst es nicht bereuen.|You won’t regret it.|তুমি আফসোস করবে না।
|zögern||to hesitate|দ্বিধা করা|An deiner Stelle würde ich nicht zögern.|If I were you, I wouldn’t hesitate.|তোমার জায়গায় হলে আমি দ্বিধা করতাম না।
|realistisch||realistic|বাস্তবসম্মত|Der Plan ist nicht realistisch.|The plan isn’t realistic.|পরিকল্পনাটা বাস্তবসম্মত নয়।
|unmöglich||impossible|অসম্ভব|Das ist leider unmöglich.|Unfortunately that’s impossible.|দুঃখের বিষয়, এটা অসম্ভব।
|vermutlich||presumably|সম্ভবত, অনুমান করা যায়|Vermutlich hat er es vergessen.|Presumably he forgot.|সে সম্ভবত ভুলে গেছে।
|spontan||spontaneous|স্বতঃস্ফূর্ত|Wir sind spontan ans Meer gefahren.|We went to the sea on the spur of the moment.|আমরা হুট করে সমুদ্রে গিয়েছিলাম।`,
  tips:[
  { t:'What if: wäre, hätte, würde|যদি হতো: wäre, hätte, würde', x:'For unreal situations use wäre (would be), hätte (would have) and würde + verb. In both parts of the sentence: Wenn ich Zeit hätte, würde ich mehr lesen.|অবাস্তব পরিস্থিতিতে wäre (হতো), hätte (থাকত) আর würde + ক্রিয়া ব্যবহার করুন। বাক্যের দুই অংশেই: Wenn ich Zeit hätte, würde ich mehr lesen।', ex:['wenn ich reich|*wäre,|*würde|ich|die Welt|*sehen ~ If I were rich, I would see the world ~ ধনী হলে আমি পৃথিবী দেখতাম'] },
  { t:'an deiner Stelle|তোমার জায়গায় হলে', x:'For careful advice say An deiner Stelle würde ich … (If I were you, I would …) or Du könntest … (You could …).|নরম পরামর্শে বলুন An deiner Stelle würde ich … (তোমার জায়গায় হলে আমি …) বা Du könntest … (তুমি … পারো)।', ex:['an deiner Stelle|*würde|ich|mit ihr|*sprechen ~ If I were you, I’d talk to her ~ তোমার জায়গায় হলে আমি তার সঙ্গে কথা বলতাম'] } ],
  s:`
wenn ich mehr Zeit|*hätte,|*würde|ich|Klavier|*lernen. ~ If I had more time, I’d learn the piano. ~ আরও সময় থাকলে আমি পিয়ানো শিখতাম।
an deiner Stelle|*würde|ich|den Arzt|*anrufen. ~ If I were you, I’d call the doctor. ~ তোমার জায়গায় হলে আমি ডাক্তারকে ফোন করতাম।
wenn das Wetter besser|*wäre,|*könnten|wir|*grillen. ~ If the weather were better, we could have a barbecue. ~ আবহাওয়া ভালো হলে আমরা গ্রিল করতে পারতাম।
*wäre|es|möglich,|den Termin|*zu verschieben? ~ Would it be possible to postpone the appointment? ~ অ্যাপয়েন্টমেন্টটা কি পেছানো সম্ভব হবে?
ich|*wäre|jetzt|gern|am Strand. ~ I’d like to be on the beach now. ~ এখন সৈকতে থাকলে ভালো লাগত। ~ jetzt wäre ich gern am Strand
wir|*könnten|heute Abend|ins Kino|*gehen. ~ We could go to the cinema this evening. ~ আজ সন্ধ্যায় আমরা সিনেমায় যেতে পারি। ~ heute Abend könnten wir ins Kino gehen
was|*würdest|du|mit so viel Geld|*machen? ~ What would you do with that much money? ~ এত টাকা দিয়ে তুমি কী করতে?
ich|*hätte|gern|einen Hund. ~ I’d like to have a dog. ~ আমার একটা কুকুর থাকলে ভালো লাগত।`,
  g:`
Wenn ich Flügel ___, würde ich fliegen. ~ hätte ~ habe ~ wäre ~ Unreal, with haben: hätte. ~ অবাস্তব, haben-সহ: hätte।
Wenn er hier ___, könnte er uns helfen. ~ wäre ~ ist ~ hätte ~ Unreal, with sein: wäre. ~ অবাস্তব, sein-সহ: wäre।
An deiner Stelle ___ ich das nicht tun. ~ würde ~ werde ~ wäre ~ Advice: würde + basic form. ~ পরামর্শ: würde + মূল রূপ।
Was ___ du machen, wenn du reich wärst? ~ würdest ~ wirst ~ würde ~ du takes würdest. ~ du-এর সঙ্গে würdest।
Wir ___ morgen einen Ausflug machen, wenn du Lust hast. ~ könnten ~ konnten ~ gekonnt ~ A suggestion: könnten. ~ প্রস্তাব: könnten।
Es wäre schön, wenn du mitkommen ___. ~ würdest ~ wirst ~ würde ~ du in the wenn part: würdest at the end. ~ wenn অংশে du: শেষে würdest।
Sie träumt ___ einer Weltreise. ~ von ~ über ~ an ~ träumen goes with von. ~ träumen-এর সঙ্গে von।
Ich könnte nicht ___ mein Handy verzichten. ~ auf ~ von ~ ohne ~ verzichten goes with auf. ~ verzichten-এর সঙ্গে auf।`,
  d:['A big decision|বড় সিদ্ধান্ত',`
Ich habe ein Angebot aus Zürich bekommen. Was würdest du machen? ~ I’ve had an offer from Zurich. What would you do? ~ জুরিখ থেকে একটা প্রস্তাব পেয়েছি। তুমি হলে কী করতে?
+ An deiner Stelle würde ich hinfahren und mir alles ansehen. ~ If I were you, I’d go there and look at everything. ~ তোমার জায়গায় হলে আমি গিয়ে সব দেখে আসতাম।
Das Gehalt wäre viel höher als hier. ~ The salary would be much higher than here. ~ বেতন এখানকার চেয়ে অনেক বেশি হতো।
+ Ja, aber die Miete wäre auch teurer. ~ Yes, but the rent would be more expensive too. ~ হ্যাঁ, তবে ভাড়াও বেশি হতো।
Stimmt. Und ich hätte dort keine Freunde. ~ True. And I’d have no friends there. ~ ঠিক। আর সেখানে আমার কোনো বন্ধু থাকত না।
+ Du könntest es doch ein Jahr lang probieren. ~ You could try it for a year. ~ এক বছরের জন্য চেষ্টা করে দেখতে পারো।
Würdest du mich denn besuchen? ~ Would you come and visit me? ~ তুমি কি আমাকে দেখতে আসতে?
+ Natürlich! Ich wollte schon immer die Alpen sehen. ~ Of course! I’ve always wanted to see the Alps. ~ অবশ্যই! আল্পস দেখার ইচ্ছা আমার বহুদিনের।`],
  st:['Der Lottoschein',`
Die vier Kollegen aus der Werkstatt spielten seit Jahren zusammen Lotto.|The four colleagues from the workshop had played the lottery together for years.|ওয়ার্কশপের চার সহকর্মী বছরের পর বছর একসঙ্গে লটারি খেলতেন।
In der Pause stellten sie sich vor, was sie mit dem Geld machen würden.|In the break they imagined what they would do with the money.|বিরতিতে তাঁরা ভাবতেন টাকা পেলে কী করবেন।
„Ich würde ein Boot kaufen“, sagte Holger.|“I would buy a boat,” said Holger.|“আমি একটা নৌকা কিনতাম,” হোলগার বলতেন।
„Und ich hätte endlich Zeit für meine Enkel“, meinte Rosa.|“And I would finally have time for my grandchildren,” said Rosa.|“আর আমি অবশেষে নাতি-নাতনিদের সময় দিতে পারতাম,” রোজা বলতেন।
Nur Emil sagte: „Wenn ich reich wäre, würde ich trotzdem arbeiten.“|Only Emil said: “If I were rich, I would still work.”|শুধু এমিল বলতেন: “ধনী হলেও আমি কাজ করতাম।”
Im März gewannen sie wirklich, aber nur achthundert Euro.|In March they really won, but only eight hundred euros.|মার্চে তাঁরা সত্যিই জিতলেন, তবে মাত্র আটশো ইউরো।
Zuerst waren alle enttäuscht.|At first everybody was disappointed.|প্রথমে সবাই হতাশ হলেন।
Dann mieteten sie für einen Tag ein kleines Boot.|Then they hired a small boat for a day.|তারপর তাঁরা এক দিনের জন্য একটা ছোট নৌকা ভাড়া করলেন।
Rosa brachte ihre drei Enkel mit.|Rosa brought her three grandchildren along.|রোজা তাঁর তিন নাতি-নাতনিকে সঙ্গে আনলেন।
Emil reparierte unterwegs den Motor und war glücklich.|Emil repaired the engine on the way and was happy.|এমিল পথে ইঞ্জিন সারালেন আর খুব খুশি হলেন।
„Wenn wir Millionäre wären, wäre es auch nicht schöner“, sagte Holger.|“If we were millionaires, it wouldn’t be any nicer,” said Holger.|“কোটিপতি হলেও এর চেয়ে সুন্দর হতো না,” হোলগার বললেন।
Am Montag kauften sie trotzdem einen neuen Lottoschein.|On Monday they bought a new lottery ticket all the same.|সোমবার তাঁরা তবু নতুন একটা লটারির টিকিট কিনলেন।`,`
Was wollte Holger kaufen? ~ What did Holger want to buy? ~ হোলগার কী কিনতে চাইতেন? ~ Ein Haus ~ Ein Boot ~ Eine Werkstatt ~ 1
Wie viel Geld gewannen die Kollegen? ~ How much money did the colleagues win? ~ সহকর্মীরা কত টাকা জিতলেন? ~ Eine Million Euro ~ Achtzig Euro ~ Achthundert Euro ~ 2
Was machten sie mit dem Geld? ~ What did they do with the money? ~ টাকা দিয়ে তাঁরা কী করলেন? ~ Sie machten einen Ausflug mit dem Boot. ~ Sie hörten auf zu arbeiten. ~ Sie kauften ein Auto. ~ 0`] },

{ t:'How things are made|জিনিস কীভাবে তৈরি হয়', de:'Wie wird das gemacht?', focus:'Passive',
  can:['I can describe a process step by step.|কোনো প্রক্রিয়া ধাপে ধাপে বর্ণনা করতে পারি।','I can say what is done without naming who does it.|কে করে তা না বলে কী করা হয় তা বলতে পারি।','I can understand instructions.|নির্দেশনা বুঝতে পারি।'],
  w:`
die|Herstellung|-|production|উৎপাদন|Die Herstellung dauert zwei Tage.|Production takes two days.|উৎপাদনে দুই দিন লাগে।
das|Produkt|Produkte|product|পণ্য|Das Produkt wird weltweit verkauft.|The product is sold worldwide.|পণ্যটা সারা বিশ্বে বিক্রি হয়।
die|Erfindung|Erfindungen|invention|আবিষ্কার, উদ্ভাবন|Das Rad ist eine alte Erfindung.|The wheel is an old invention.|চাকা একটা পুরোনো উদ্ভাবন।
der|Erfinder|Erfinder|inventor|উদ্ভাবক|Der Erfinder wurde berühmt.|The inventor became famous.|উদ্ভাবক বিখ্যাত হলেন।
die|Anleitung|Anleitungen|instructions|নির্দেশিকা|Lesen Sie zuerst die Anleitung.|Read the instructions first.|আগে নির্দেশিকা পড়ুন।
der|Schritt|Schritte|step|ধাপ|Der erste Schritt ist einfach.|The first step is easy.|প্রথম ধাপটা সহজ।
die|Zutat|Zutaten|ingredient|উপকরণ|Alle Zutaten werden gemischt.|All the ingredients are mixed.|সব উপকরণ মেশানো হয়।
der|Teig|Teige|dough|খামির|Der Teig muss eine Stunde ruhen.|The dough has to rest for an hour.|খামির এক ঘণ্টা রেখে দিতে হয়।
der|Rohstoff|Rohstoffe|raw material|কাঁচামাল|Die Rohstoffe kommen aus Afrika.|The raw materials come from Africa.|কাঁচামাল আফ্রিকা থেকে আসে।
das|Lager|Lager|warehouse|গুদাম|Die Ware liegt im Lager.|The goods are in the warehouse.|পণ্য গুদামে আছে।
die|Lieferung|Lieferungen|delivery|সরবরাহ|Die Lieferung kommt morgen.|The delivery is coming tomorrow.|মাল কাল আসবে।
|herstellen||to produce|উৎপাদন করা|Hier werden Möbel hergestellt.|Furniture is made here.|এখানে আসবাব তৈরি হয়।
|erfinden||to invent|উদ্ভাবন করা|Wer hat das Telefon erfunden?|Who invented the telephone?|টেলিফোন কে উদ্ভাবন করেছেন?
|mischen||to mix|মেশানো|Mischen Sie Mehl und Wasser.|Mix flour and water.|ময়দা ও পানি মেশান।
|verpacken||to pack, wrap|মোড়কে ভরা|Die Geschenke werden schön verpackt.|The presents are wrapped nicely.|উপহারগুলো সুন্দর করে মোড়ানো হয়।
|transportieren||to transport|পরিবহন করা|Das Holz wird mit dem Schiff transportiert.|The wood is transported by ship.|কাঠ জাহাজে পরিবহন করা হয়।
|prüfen||to check|যাচাই করা|Jedes Gerät wird genau geprüft.|Every device is checked carefully.|প্রতিটি যন্ত্র ভালো করে যাচাই করা হয়।
|verwenden||to use|ব্যবহার করা|Wofür wird das verwendet?|What is this used for?|এটা কিসে ব্যবহার করা হয়?
|weltweit||worldwide|বিশ্বব্যাপী|Die Firma ist weltweit bekannt.|The company is known worldwide.|কোম্পানিটা বিশ্বজুড়ে পরিচিত।
|sorgfältig||careful, thorough|যত্নসহকারে|Sie arbeitet sehr sorgfältig.|She works very carefully.|সে খুব যত্ন নিয়ে কাজ করে।`,
  tips:[
  { t:'wird + ge-: is done|wird + ge-: করা হয়', x:'When the action matters more than the person, use werden + participle at the end: Das Brot wird gebacken. In the past: Das Brot wurde gebacken.|ব্যক্তির চেয়ে কাজটি গুরুত্বপূর্ণ হলে werden + শেষে participle: Das Brot wird gebacken। অতীতে: Das Brot wurde gebacken।', ex:['hier|*werden|Autos|*gebaut ~ Cars are built here ~ এখানে গাড়ি তৈরি হয়','das Haus|*wurde|1920|*gebaut ~ The house was built in 1920 ~ বাড়িটা ১৯২০ সালে তৈরি হয়েছিল'] },
  { t:'With modal verbs, and von|মোডাল ক্রিয়া ও von', x:'With modal verbs: participle + werden at the end: Das muss geprüft werden. To name who did it, add von + dative: von einem Kind gemalt.|মোডাল ক্রিয়ার সঙ্গে: শেষে participle + werden: Das muss geprüft werden। কে করেছে বলতে von + ডেটিভ যোগ করুন: von einem Kind gemalt।', ex:['der Müll|*muss|*getrennt werden ~ The rubbish has to be separated ~ ময়লা আলাদা করতে হবে'] } ],
  s:`
das Brot|*wird|jeden Morgen|frisch|*gebacken. ~ The bread is baked fresh every morning. ~ রুটি রোজ সকালে তাজা বানানো হয়।
die Schule|*wurde|vor zehn Jahren|*gebaut. ~ The school was built ten years ago. ~ স্কুলটা দশ বছর আগে তৈরি হয়েছিল। ~ vor zehn Jahren wurde die Schule gebaut
in Österreich|*wird|Deutsch|*gesprochen. ~ German is spoken in Austria. ~ অস্ট্রিয়ায় জার্মান বলা হয়। ~ Deutsch wird in Österreich gesprochen
das Fahrrad|*muss|*repariert werden. ~ The bike has to be repaired. ~ সাইকেলটা মেরামত করতে হবে।
das Bild|*wurde|von einem Kind|*gemalt. ~ The picture was painted by a child. ~ ছবিটা একটা বাচ্চা এঁকেছে।
zuerst|*werden|alle Zutaten|*gemischt. ~ First all the ingredients are mixed. ~ প্রথমে সব উপকরণ মেশানো হয়। ~ alle Zutaten werden zuerst gemischt
wo|*wird|dieses Auto|*hergestellt? ~ Where is this car made? ~ এই গাড়িটা কোথায় তৈরি হয়?
hier|*darf|nicht|*geraucht werden. ~ Smoking is not allowed here. ~ এখানে ধূমপান করা যাবে না।`,
  g:`
Hier ___ Möbel hergestellt. ~ werden ~ wird ~ sind ~ Möbel is plural: werden. ~ Möbel বহুবচন: werden।
Das Telefon ___ im 19. Jahrhundert erfunden. ~ wurde ~ wird ~ war ~ Passive in the past: wurde. ~ অতীতের কর্মবাচ্য: wurde।
Der Brief wird heute ___. ~ geschrieben ~ schreiben ~ schrieb ~ werden + participle. ~ werden + participle।
Die Rechnung muss bis Montag bezahlt ___. ~ werden ~ wird ~ worden ~ Modal verb: bezahlt werden. ~ মোডাল ক্রিয়া: bezahlt werden।
Das Lied wurde ___ einer jungen Frau gesungen. ~ von ~ bei ~ aus ~ The doer comes with von. ~ যে করে তার আগে von।
Die Fenster ___ gestern geputzt. ~ wurden ~ wurde ~ werden ~ Plural and yesterday: wurden. ~ বহুবচন ও গতকাল: wurden।
Käse wird ___ Milch gemacht. ~ aus ~ von ~ bei ~ Material: aus. ~ উপাদান: aus।
Hier darf nicht ___ werden. ~ geparkt ~ parken ~ parkt ~ participle + werden. ~ participle + werden।`,
  d:['In the chocolate factory|চকলেট কারখানায়',`
Willkommen in unserer Fabrik! Hier werden jeden Tag zehn Tonnen Schokolade gemacht. ~ Welcome to our factory! Ten tonnes of chocolate are made here every day. ~ আমাদের কারখানায় স্বাগতম! এখানে রোজ দশ টন চকলেট তৈরি হয়।
+ Beeindruckend! Woher kommen die Bohnen? ~ Impressive! Where do the beans come from? ~ দারুণ! বীজগুলো কোথা থেকে আসে?
Sie werden aus Ghana geliefert und hier geröstet. ~ They’re delivered from Ghana and roasted here. ~ ঘানা থেকে আসে, আর এখানে ভাজা হয়।
+ Und was passiert danach? ~ And what happens after that? ~ তারপর কী হয়?
Dann werden sie gemahlen und mit Zucker gemischt. ~ Then they’re ground and mixed with sugar. ~ তারপর গুঁড়ো করে চিনির সঙ্গে মেশানো হয়।
+ Wird die Schokolade auch getestet? ~ Is the chocolate tested too? ~ চকলেট কি পরীক্ষাও করা হয়?
Ja, jede Stunde. Das wird von unserem Team gemacht. ~ Yes, every hour. That’s done by our team. ~ হ্যাঁ, প্রতি ঘণ্টায়। আমাদের দলই এটা করে।
+ Suchen Sie vielleicht noch jemanden für diesen Job? ~ Are you perhaps looking for somebody else for that job? ~ এই কাজের জন্য কি আর কাউকে খুঁজছেন?`],
  st:['Die Erfindung aus Versehen',`
Nicht jede Erfindung wird lange geplant.|Not every invention is planned for a long time.|সব উদ্ভাবন অনেক দিন ধরে পরিকল্পনা করা হয় না।
In einer kleinen Bäckerei wurde einmal ein Teig vergessen.|In a small bakery a dough was once forgotten.|একবার এক ছোট বেকারিতে একটা খামিরের কথা সবাই ভুলে গিয়েছিল।
Er stand die ganze Nacht neben dem warmen Ofen.|It stood next to the warm oven all night.|সেটা সারা রাত গরম ওভেনের পাশে ছিল।
Am Morgen war er sauer und voller kleiner Blasen.|In the morning it was sour and full of small bubbles.|সকালে সেটা টক হয়ে ছোট ছোট বুদবুদে ভরে গিয়েছিল।
„Das muss weggeworfen werden“, sagte der Meister.|“That has to be thrown away,” said the master baker.|“এটা ফেলে দিতে হবে,” প্রধান কারিগর বললেন।
Aber die junge Bäckerin Paula wollte nichts verschwenden.|But the young baker Paula did not want to waste anything.|কিন্তু তরুণী বেকার পাউলা কিছু অপচয় করতে চাননি।
Heimlich wurde aus dem Teig ein Brot gebacken.|Secretly a loaf was baked from the dough.|লুকিয়ে সেই খামির দিয়ে একটা রুটি বানানো হলো।
Es wurde aus Versehen an eine alte Kundin verkauft.|By mistake it was sold to an old customer.|ভুল করে সেটা এক পুরোনো ক্রেতার কাছে বিক্রি হয়ে গেল।
Am nächsten Tag kam sie mit fünf Nachbarinnen zurück.|The next day she came back with five neighbours.|পরদিন তিনি পাঁচ প্রতিবেশীকে নিয়ে ফিরে এলেন।
Alle wollten genau dieses Brot haben.|They all wanted exactly this bread.|সবাই ঠিক ওই রুটিটাই চাইলেন।
Heute wird es in der ganzen Stadt verkauft.|Today it is sold in the whole town.|আজ সেটা সারা শহরে বিক্রি হয়।
Auf der Tüte steht: „Seit einer vergessenen Nacht.“|On the bag it says: “Since a forgotten night.”|ঠোঙায় লেখা থাকে: “এক ভুলে যাওয়া রাত থেকে।”`,`
Was passierte mit dem Teig? ~ What happened to the dough? ~ খামিরের কী হয়েছিল? ~ Er wurde verkauft. ~ Er wurde über Nacht vergessen. ~ Er wurde verbrannt. ~ 1
Was wollte der Meister machen? ~ What did the master baker want to do? ~ প্রধান কারিগর কী করতে চেয়েছিলেন? ~ Den Teig wegwerfen ~ Neues Brot erfinden ~ Den Laden schließen ~ 0
Warum kamen die Nachbarinnen? ~ Why did the neighbours come? ~ প্রতিবেশীরা কেন এসেছিলেন? ~ Sie wollten sich beschweren. ~ Sie suchten Arbeit. ~ Sie wollten das Brot kaufen. ~ 2`] },

{ t:'Letters and complaints|চিঠি ও অভিযোগ', de:'Sehr geehrte Damen und Herren', focus:'Genitive, wegen and trotz',
  can:['I can write a formal email or letter.|আনুষ্ঠানিক ইমেইল বা চিঠি লিখতে পারি।','I can complain politely about a product or service.|পণ্য বা সেবা নিয়ে ভদ্রভাবে অভিযোগ করতে পারি।','I can ask for a solution.|সমাধান চাইতে পারি।'],
  w:`
die|Beschwerde|Beschwerden|complaint|অভিযোগ|Ich habe eine Beschwerde.|I have a complaint.|আমার একটা অভিযোগ আছে।
die|Reklamation|Reklamationen|complaint about goods|পণ্য নিয়ে অভিযোগ|Reklamationen bitte an der Kasse.|Complaints at the till, please.|পণ্য নিয়ে অভিযোগ ক্যাশে জানান।
der|Schaden|Schäden|damage|ক্ষতি|Wer bezahlt den Schaden?|Who’s paying for the damage?|ক্ষতির টাকা কে দেবে?
der|Mangel|Mängel|defect, lack|ত্রুটি, অভাব|Das Gerät hat einen Mangel.|The device has a defect.|যন্ত্রটায় একটা ত্রুটি আছে।
der|Ersatz|-|replacement|বদলি|Ich möchte Ersatz für das Gerät.|I’d like a replacement for the device.|আমি যন্ত্রটার বদলি চাই।
die|Erstattung|Erstattungen|refund|টাকা ফেরত|Wir bitten um eine Erstattung.|We’re asking for a refund.|আমরা টাকা ফেরত চাইছি।
das|Schreiben|Schreiben|letter (formal)|চিঠি (আনুষ্ঠানিক)|Vielen Dank für Ihr Schreiben.|Thank you for your letter.|আপনার চিঠির জন্য ধন্যবাদ।
der|Betreff|Betreffe|subject line|বিষয় (চিঠির)|Der Betreff muss kurz sein.|The subject line must be short.|চিঠির বিষয় ছোট হতে হয়।
die|Bestellung|Bestellungen|order|অর্ডার|Meine Bestellung ist nicht angekommen.|My order hasn’t arrived.|আমার অর্ডার আসেনি।
die|Bestätigung|Bestätigungen|confirmation|নিশ্চিতকরণ|Sie bekommen eine Bestätigung per E-Mail.|You’ll get a confirmation by email.|ইমেইলে নিশ্চিতকরণ পাবেন।
|sich beschweren||to complain|অভিযোগ করা|Er hat sich beim Chef beschwert.|He complained to the boss.|সে বসের কাছে অভিযোগ করেছে।
|sich beziehen||to refer to|প্রসঙ্গ টানা|Ich beziehe mich auf Ihre Anzeige.|I’m referring to your advert.|আপনার বিজ্ঞাপনের প্রসঙ্গে লিখছি।
|beifügen||to enclose, attach|সঙ্গে যুক্ত করা|Ich habe ein Foto beigefügt.|I’ve attached a photo.|আমি একটা ছবি যুক্ত করেছি।
|erstatten||to refund|টাকা ফেরত দেওয়া|Bitte erstatten Sie mir den Betrag.|Please refund me the amount.|আমার টাকাটা ফেরত দিন।
|bestätigen||to confirm|নিশ্চিত করা|Bitte bestätigen Sie den Termin.|Please confirm the appointment.|অ্যাপয়েন্টমেন্টটা নিশ্চিত করুন।
|bedauern||to regret|দুঃখ প্রকাশ করা|Wir bedauern den Fehler.|We regret the mistake.|ভুলের জন্য আমরা দুঃখিত।
|defekt||faulty|ত্রুটিপূর্ণ|Das Kabel war defekt.|The cable was faulty.|কেবলটা নষ্ট ছিল।
|vollständig||complete|সম্পূর্ণ|Die Unterlagen sind nicht vollständig.|The documents aren’t complete.|কাগজপত্র সম্পূর্ণ নয়।
|umgehend||immediately (formal)|অবিলম্বে|Bitte antworten Sie umgehend.|Please reply immediately.|অবিলম্বে উত্তর দিন।
|trotz||despite|সত্ত্বেও|Trotz des Regens kamen viele Gäste.|Despite the rain many guests came.|বৃষ্টি সত্ত্বেও অনেক অতিথি এসেছিলেন।`,
  tips:[
  { t:'The genitive: des, der|জেনিটিভ: des, der', x:'The genitive shows belonging: der and das become des and the noun takes -s or -es; die becomes der. der Name des Kunden is an exception with -n.|জেনিটিভ মালিকানা বোঝায়: der ও das হয় des, আর বিশেষ্যে -s বা -es বসে; die হয় der। der Name des Kunden ব্যতিক্রম, এতে -n বসে।', ex:['die Qualität|der Ware|*ist|schlecht ~ The quality of the goods is poor ~ পণ্যের মান খারাপ','die Farbe|des Autos|*gefällt|mir ~ I like the colour of the car ~ গাড়িটার রং আমার পছন্দ'] },
  { t:'wegen, trotz, während + genitive|wegen, trotz, während + জেনিটিভ', x:'wegen (because of), trotz (despite) and während (during) take the genitive: wegen des Fehlers, trotz der Kälte, während der Pause.|wegen (কারণে), trotz (সত্ত্বেও) ও während (চলাকালে) জেনিটিভ নেয়: wegen des Fehlers, trotz der Kälte, während der Pause।', ex:['wegen des Streiks|*fahren|keine Züge ~ Because of the strike no trains are running ~ ধর্মঘটের কারণে কোনো ট্রেন চলছে না'] } ],
  s:`
ich|*möchte|mich|über den Service|*beschweren. ~ I’d like to complain about the service. ~ আমি সেবা নিয়ে অভিযোগ করতে চাই।
wegen des schlechten Wetters|*kam|das Paket|zu spät. ~ Because of the bad weather the parcel arrived too late. ~ খারাপ আবহাওয়ার কারণে পার্সেলটা দেরিতে এসেছে। ~ das Paket kam wegen des schlechten Wetters zu spät
bitte|*schicken|Sie|mir|ein neues Gerät. ~ Please send me a new device. ~ দয়া করে আমাকে একটা নতুন যন্ত্র পাঠান।
trotz der Reparatur|*funktioniert|die Maschine|nicht. ~ Despite the repair the machine doesn’t work. ~ মেরামতের পরও যন্ত্রটা কাজ করছে না। ~ die Maschine funktioniert trotz der Reparatur nicht
ich|*habe|die Rechnung|*beigefügt. ~ I have attached the invoice. ~ আমি রসিদটা যুক্ত করেছি।
das|*ist|das Büro|des Direktors. ~ That is the director’s office. ~ এটা পরিচালকের অফিস।
wir|*bitten|um eine schnelle Antwort. ~ We ask for a quick reply. ~ আমরা দ্রুত উত্তর চাইছি।
während der Garantie|*ist|die Reparatur|kostenlos. ~ During the guarantee the repair is free. ~ গ্যারান্টির মেয়াদে মেরামত বিনা মূল্যে। ~ die Reparatur ist während der Garantie kostenlos`,
  g:`
Das ist das Auto ___ Nachbarn. ~ meines ~ meinen ~ meiner ~ Genitive of der Nachbar: meines Nachbarn. ~ der Nachbar-এর জেনিটিভ: meines Nachbarn।
Wegen ___ Fehlers bekam ich Ersatz. ~ des ~ dem ~ der ~ wegen + genitive: des Fehlers. ~ wegen + জেনিটিভ: des Fehlers।
Die Farbe ___ Tasche gefällt mir nicht. ~ der ~ die ~ des ~ die Tasche in the genitive: der Tasche. ~ die Tasche-এর জেনিটিভ: der Tasche।
Trotz ___ Verspätung waren alle freundlich. ~ der ~ die ~ des ~ trotz + genitive: der Verspätung. ~ trotz + জেনিটিভ: der Verspätung।
Der Brief beginnt so: Sehr ___ Frau Klein! ~ geehrte ~ geehrter ~ geehrten ~ To a woman: Sehr geehrte Frau. ~ নারীকে: Sehr geehrte Frau।
Ich beschwere mich ___ den Lärm. ~ über ~ auf ~ für ~ sich beschweren goes with über. ~ sich beschweren-এর সঙ্গে über।
Am Ende des ___ kommt die Rechnung. ~ Monats ~ Monat ~ Monate ~ Genitive: des Monats. ~ জেনিটিভ: des Monats।
Am Ende des Briefes steht: Mit freundlichen ___. ~ Grüßen ~ Grüße ~ Gruß ~ mit + dative plural: Grüßen. ~ mit + ডেটিভ বহুবচন: Grüßen।`,
  d:['Complaining in the shop|দোকানে অভিযোগ',`
Guten Tag, wie kann ich Ihnen helfen? ~ Hello, how can I help you? ~ শুভ দিন, কীভাবে সাহায্য করতে পারি?
+ Ich habe letzte Woche diesen Toaster gekauft, und er ist defekt. ~ I bought this toaster last week, and it’s faulty. ~ গত সপ্তাহে এই টোস্টারটা কিনেছি, আর এটা নষ্ট।
Das tut mir leid. Haben Sie die Quittung dabei? ~ I’m sorry about that. Do you have the receipt with you? ~ দুঃখিত। রসিদটা কি সঙ্গে আছে?
+ Ja, hier. Trotz der Anleitung konnte ich ihn nicht einschalten. ~ Yes, here. Despite the instructions I couldn’t turn it on. ~ হ্যাঁ, এই যে। নির্দেশিকা পড়েও এটা চালু করতে পারিনি।
Wir können das Gerät reparieren lassen. ~ We can have the device repaired. ~ আমরা যন্ত্রটা মেরামত করিয়ে দিতে পারি।
+ Mir wäre ein neues Gerät lieber. Oder mein Geld zurück. ~ I’d prefer a new one. Or my money back. ~ আমি বরং নতুন একটা চাই। অথবা টাকা ফেরত।
Selbstverständlich. Ich hole Ihnen einen neuen. ~ Of course. I’ll get you a new one. ~ অবশ্যই। আমি একটা নতুন এনে দিচ্ছি।
+ Vielen Dank für die schnelle Hilfe. ~ Thank you for the quick help. ~ দ্রুত সাহায্যের জন্য অনেক ধন্যবাদ।`],
  st:['Der höflichste Beschwerdebrief',`
Herr Lindner bestellte im Internet einen grünen Sessel.|Mr Lindner ordered a green armchair on the internet.|মিস্টার লিন্ডনার ইন্টারনেটে একটা সবুজ আরামকেদারা অর্ডার করলেন।
Nach drei Wochen kam ein Paket, das viel zu klein war.|After three weeks a parcel came that was much too small.|তিন সপ্তাহ পরে একটা পার্সেল এলো, যা খুবই ছোট।
Darin war ein grüner Sessel für Puppen.|In it was a green armchair for dolls.|ভেতরে ছিল পুতুলের জন্য একটা সবুজ আরামকেদারা।
Herr Lindner schrieb einen Brief an die Firma.|Mr Lindner wrote a letter to the company.|মিস্টার লিন্ডনার কোম্পানিকে একটা চিঠি লিখলেন।
„Sehr geehrte Damen und Herren, die Farbe des Sessels ist wunderbar.“|“Dear Sir or Madam, the colour of the armchair is wonderful.”|“মাননীয় মহোদয়, আরামকেদারাটির রং চমৎকার।”
„Wegen seiner Größe kann ich leider nur mit einem Finger darauf sitzen.“|“Because of its size I can unfortunately only sit on it with one finger.”|“তবে আকারের কারণে আমি দুঃখজনকভাবে শুধু একটা আঙুল দিয়ে তাতে বসতে পারি।”
Die Chefin der Firma las den Brief und lachte laut.|The head of the company read the letter and laughed out loud.|কোম্পানির প্রধান চিঠিটা পড়ে জোরে হাসলেন।
Sie hängte ihn an die Wand des Büros.|She hung it on the office wall.|তিনি সেটা অফিসের দেয়ালে টাঙালেন।
Zwei Tage später bekam Herr Lindner den richtigen Sessel.|Two days later Mr Lindner got the right armchair.|দুই দিন পর মিস্টার লিন্ডনার ঠিক আরামকেদারাটা পেলেন।
Wegen des Fehlers musste er nichts bezahlen.|Because of the mistake he did not have to pay anything.|ভুলটার কারণে তাঁকে কোনো টাকা দিতে হয়নি।
Den kleinen Sessel wollte die Firma nicht zurückhaben.|The company did not want the small armchair back.|ছোট আরামকেদারাটা কোম্পানি ফেরত চায়নি।
Dort schläft jetzt die Katze der Nachbarin.|The neighbour’s cat sleeps there now.|সেখানে এখন প্রতিবেশীর বিড়াল ঘুমায়।`,`
Was war falsch an dem Sessel? ~ What was wrong with the armchair? ~ আরামকেদারাটায় কী ভুল ছিল? ~ Die Farbe ~ Die Größe ~ Der Preis ~ 1
Wie war der Brief von Herrn Lindner? ~ What was Mr Lindner’s letter like? ~ মিস্টার লিন্ডনারের চিঠিটা কেমন ছিল? ~ Wütend ~ Sehr lang ~ Höflich und lustig ~ 2
Was passierte mit dem kleinen Sessel? ~ What happened to the small armchair? ~ ছোট আরামকেদারাটার কী হলো? ~ Eine Katze schläft darin. ~ Er wurde weggeworfen. ~ Er ging zurück an die Firma. ~ 0`] },

{ t:'Giving a presentation|উপস্থাপনা দেওয়া', de:'Mein Thema heute ist …', focus:'Pairs of joining words and je … desto',
  can:['I can present a topic clearly.|কোনো বিষয় পরিষ্কারভাবে উপস্থাপন করতে পারি।','I can compare advantages and disadvantages.|সুবিধা ও অসুবিধা তুলনা করতে পারি।','I can answer questions from the audience.|শ্রোতাদের প্রশ্নের উত্তর দিতে পারি।'],
  w:`
die|Präsentation|Präsentationen|presentation|উপস্থাপনা|Meine Präsentation hat drei Teile.|My presentation has three parts.|আমার উপস্থাপনার তিনটি অংশ।
der|Vortrag|Vorträge|talk, lecture|বক্তৃতা|Der Vortrag war spannend.|The talk was exciting.|বক্তৃতাটা দারুণ ছিল।
die|Einleitung|Einleitungen|introduction|ভূমিকা|Die Einleitung sollte kurz sein.|The introduction should be short.|ভূমিকা ছোট হওয়া উচিত।
der|Hauptteil|Hauptteile|main part|মূল অংশ|Im Hauptteil geht es um Beispiele.|The main part is about examples.|মূল অংশে আছে উদাহরণ।
der|Schluss|Schlüsse|ending, conclusion|উপসংহার|Zum Schluss danke ich Ihnen.|Finally, I thank you.|শেষে আপনাদের ধন্যবাদ জানাই।
die|Gliederung|Gliederungen|outline, structure|রূপরেখা|Hier sehen Sie die Gliederung.|Here you see the outline.|এখানে রূপরেখা দেখছেন।
die|Folie|Folien|slide|স্লাইড|Auf dieser Folie sehen Sie Zahlen.|On this slide you see figures.|এই স্লাইডে সংখ্যা দেখছেন।
das|Diagramm|Diagramme|chart|চার্ট|Das Diagramm zeigt den Verbrauch.|The chart shows consumption.|চার্টটা ব্যবহারের পরিমাণ দেখায়।
der|Zuhörer|Zuhörer|listener|শ্রোতা|Die Zuhörer stellten viele Fragen.|The listeners asked many questions.|শ্রোতারা অনেক প্রশ্ন করেছেন।
der|Überblick|Überblicke|overview|সামগ্রিক চিত্র|Ich gebe Ihnen einen Überblick.|I’ll give you an overview.|আমি একটা সামগ্রিক চিত্র দিচ্ছি।
die|Rückmeldung|Rückmeldungen|feedback|মতামত, প্রতিক্রিয়া|Danke für Ihre Rückmeldung!|Thank you for your feedback!|আপনার মতামতের জন্য ধন্যবাদ!
|präsentieren||to present|উপস্থাপন করা|Sie präsentiert ihre Ergebnisse.|She’s presenting her results.|সে তার ফলাফল উপস্থাপন করছে।
|zusammenfassen||to summarise|সংক্ষেপে বলা|Ich fasse kurz zusammen.|I’ll summarise briefly.|আমি সংক্ষেপে বলছি।
|erwähnen||to mention|উল্লেখ করা|Wie schon erwähnt, ist das wichtig.|As already mentioned, that’s important.|আগেই বলেছি, এটা গুরুত্বপূর্ণ।
|betonen||to stress|জোর দেওয়া|Ich möchte einen Punkt betonen.|I’d like to stress one point.|আমি একটা বিষয়ে জোর দিতে চাই।
|sich vorbereiten||to prepare|প্রস্তুতি নেওয়া|Hast du dich gut vorbereitet?|Have you prepared well?|ভালো প্রস্তুতি নিয়েছ?
|deutlich||clear|স্পষ্ট|Sprich bitte laut und deutlich.|Please speak loudly and clearly.|জোরে ও স্পষ্ট করে বলো।
|hauptsächlich||mainly|প্রধানত|Es geht hauptsächlich um Kinder.|It’s mainly about children.|এটা প্রধানত বাচ্চাদের নিয়ে।
|folgend||following|নিম্নলিখিত|Beachten Sie die folgenden Punkte.|Note the following points.|নিচের বিষয়গুলো খেয়াল করুন।
|zunächst||first of all|প্রথমত|Zunächst möchte ich mich vorstellen.|First of all I’d like to introduce myself.|প্রথমে নিজের পরিচয় দিতে চাই।`,
  tips:[
  { t:'Pairs: sowohl … als auch|জোড়া শব্দ: sowohl … als auch', x:'Some joining words come in pairs: sowohl … als auch (both … and), entweder … oder (either … or), weder … noch (neither … nor), nicht nur … sondern auch (not only … but also).|কিছু সংযোজক জোড়ায় আসে: sowohl … als auch (দুটোই), entweder … oder (হয় … নয়), weder … noch (না … না), nicht nur … sondern auch (শুধু … নয়, … ও)।', ex:['sie|*spricht|sowohl Deutsch|als auch Französisch ~ She speaks both German and French ~ সে জার্মান ও ফরাসি দুটোই বলে','er|*hat|weder Zeit|noch Geld ~ He has neither time nor money ~ তার না আছে সময়, না আছে টাকা'] },
  { t:'je … desto: the more … the more|je … desto: যত … তত', x:'je + comparative, verb at the end; then desto + comparative + verb: Je mehr ich übe, desto besser spreche ich.|je + তুলনামূলক রূপ, ক্রিয়া শেষে; তারপর desto + তুলনামূলক রূপ + ক্রিয়া: Je mehr ich übe, desto besser spreche ich।', ex:['je mehr ich|*übe,|desto sicherer|*werde|ich ~ The more I practise, the more confident I get ~ যত অনুশীলন করি, তত আত্মবিশ্বাসী হই'] } ],
  s:`
mein Vortrag|*besteht|aus drei Teilen. ~ My talk consists of three parts. ~ আমার বক্তৃতার তিনটি অংশ।
je länger ich hier|*wohne,|desto besser|*gefällt|es|mir. ~ The longer I live here, the more I like it. ~ এখানে যত থাকি, তত ভালো লাগে।
das Handy|*ist|nicht nur|teuer,|sondern auch|zu groß. ~ The phone is not only expensive but also too big. ~ ফোনটা শুধু দামি নয়, বেশি বড়ও।
wir|*können|entweder|heute|oder|morgen|*fahren. ~ We can go either today or tomorrow. ~ আমরা হয় আজ, নয় কাল যেতে পারি।
zum Schluss|*möchte|ich|alles kurz|*zusammenfassen. ~ Finally I’d like to summarise everything briefly. ~ শেষে আমি সব সংক্ষেপে বলতে চাই। ~ ich möchte zum Schluss alles kurz zusammenfassen
er|*isst|weder|Fleisch|noch|Fisch. ~ He eats neither meat nor fish. ~ সে না মাংস খায়, না মাছ।
auf dieser Folie|*sehen|Sie|die Ergebnisse. ~ On this slide you see the results. ~ এই স্লাইডে ফলাফল দেখছেন। ~ Sie sehen die Ergebnisse auf dieser Folie
*haben|Sie|noch|Fragen|zu meinem Thema? ~ Do you have any more questions about my topic? ~ আমার বিষয় নিয়ে আর কোনো প্রশ্ন আছে?`,
  g:`
Je früher wir gehen, ___ besser. ~ desto ~ als ~ dann ~ je … desto belong together. ~ je … desto একসঙ্গে চলে।
Sie spricht sowohl Englisch ___ Spanisch. ~ als auch ~ und auch ~ noch ~ sowohl … als auch. ~ sowohl … als auch।
Ich trinke weder Kaffee ___ Tee. ~ noch ~ oder ~ und ~ weder … noch: neither … nor. ~ weder … noch: না … না।
Entweder du kommst jetzt, ___ wir gehen ohne dich. ~ oder ~ und ~ noch ~ entweder … oder. ~ entweder … oder।
Das ist nicht nur schön, ___ auch praktisch. ~ sondern ~ aber ~ oder ~ nicht nur … sondern auch. ~ nicht nur … sondern auch।
In meinem Vortrag geht es ___ gesundes Essen. ~ um ~ über ~ von ~ es geht um: it is about. ~ es geht um: বিষয়টি হলো।
Je mehr du übst, desto ___ wirst du. ~ besser ~ gut ~ am besten ~ desto + comparative. ~ desto + তুলনামূলক রূপ।
Ich bereite mich ___ die Prüfung vor. ~ auf ~ über ~ zu ~ sich vorbereiten goes with auf. ~ sich vorbereiten-এর সঙ্গে auf।`,
  d:['Questions after the talk|বক্তৃতার পরে প্রশ্ন',`
Vielen Dank für Ihren Vortrag. Darf ich etwas fragen? ~ Thank you for your talk. May I ask something? ~ বক্তৃতার জন্য ধন্যবাদ। কিছু জিজ্ঞেস করতে পারি?
+ Ja, natürlich, gern. ~ Yes, of course, please do. ~ হ্যাঁ, অবশ্যই।
Sie haben gesagt, dass Radfahren gesund ist. Ist es nicht auch gefährlich? ~ You said that cycling is healthy. Isn’t it dangerous too? ~ আপনি বলেছেন সাইকেল চালানো স্বাস্থ্যকর। বিপজ্জনকও তো?
+ Das ist eine gute Frage. Je mehr Radwege es gibt, desto sicherer wird es. ~ That’s a good question. The more cycle paths there are, the safer it gets. ~ ভালো প্রশ্ন। সাইকেলের পথ যত বাড়বে, তত নিরাপদ হবে।
Und wie ist das in Ihrem Heimatland? ~ And what’s it like in your home country? ~ আপনার দেশে কেমন?
+ Dort fahren sowohl Kinder als auch Erwachsene Rad, aber es gibt kaum Wege. ~ There both children and adults cycle, but there are hardly any paths. ~ সেখানে বাচ্চা-বড় সবাই সাইকেল চালায়, তবে আলাদা পথ প্রায় নেই।
Was könnte man dagegen tun? ~ What could be done about that? ~ এর জন্য কী করা যায়?
+ Man müsste zunächst die großen Straßen ändern. ~ First of all the big roads would have to be changed. ~ প্রথমত বড় রাস্তাগুলো বদলাতে হবে।`],
  st:['Zehn Minuten',`
Samira hatte Angst vor ihrer ersten Präsentation auf Deutsch.|Samira was afraid of her first presentation in German.|জার্মানে প্রথম উপস্থাপনা নিয়ে সামিরা ভয়ে ছিল।
Zehn Minuten sollte sie über ihr Hobby sprechen, das Kochen.|She was to talk about her hobby, cooking, for ten minutes.|তাকে তার শখ রান্না নিয়ে দশ মিনিট বলতে হতো।
Je öfter sie übte, desto nervöser wurde sie.|The more often she practised, the more nervous she became.|যত বেশি সে অনুশীলন করত, তত নার্ভাস হতো।
Am Dienstag stand sie vor zwanzig Kollegen.|On Tuesday she stood in front of twenty colleagues.|মঙ্গলবার সে বিশজন সহকর্মীর সামনে দাঁড়াল।
Der Computer funktionierte weder beim ersten noch beim zweiten Mal.|The computer worked neither the first nor the second time.|কম্পিউটার প্রথমবারেও চলল না, দ্বিতীয়বারেও না।
Ohne Folien wusste Samira nicht, was sie tun sollte.|Without slides Samira did not know what to do.|স্লাইড ছাড়া কী করবে সামিরা বুঝতে পারছিল না।
Dann sah sie die Dose mit Gewürzen in ihrer Tasche.|Then she saw the tin of spices in her bag.|তারপর সে ব্যাগে মসলার কৌটাটা দেখল।
Sie ging durch den Raum und ließ jeden daran riechen.|She walked through the room and let everybody smell it.|সে ঘরে ঘুরে সবাইকে তার গন্ধ নিতে দিল।
Zu jedem Gewürz erzählte sie eine Geschichte aus ihrer Kindheit.|For each spice she told a story from her childhood.|প্রতিটি মসলা নিয়ে সে ছোটবেলার একটা গল্প বলল।
Niemand schaute auf die Uhr, auch Samira nicht.|Nobody looked at the clock, not even Samira.|কেউ ঘড়ির দিকে তাকাল না, সামিরাও না।
Aus zehn Minuten wurden vierzig.|Ten minutes turned into forty.|দশ মিনিট হয়ে গেল চল্লিশ।
„Entweder du machst das wieder“, sagte ihr Chef, „oder wir bestellen nie mehr Pizza.“|“Either you do that again,” said her boss, “or we’ll never order pizza again.”|“হয় তুমি আবার এটা করবে,” তার বস বললেন, “নয় আমরা আর কখনো পিৎজা অর্ডার করব না।”`,`
Worüber sollte Samira sprechen? ~ What was Samira supposed to talk about? ~ সামিরার কী নিয়ে বলার কথা ছিল? ~ Über Computer ~ Über das Kochen ~ Über ihre Firma ~ 1
Was war das Problem? ~ What was the problem? ~ সমস্যাটা কী ছিল? ~ Der Computer ging nicht. ~ Niemand kam. ~ Sie war krank. ~ 0
Wie lange dauerte der Vortrag? ~ How long did the talk last? ~ বক্তৃতাটা কতক্ষণ চলেছিল? ~ Zehn Minuten ~ Zwanzig Minuten ~ Vierzig Minuten ~ 2`] }
];
