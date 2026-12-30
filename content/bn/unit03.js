export default {
  title: 'পরিবার ও বন্ধু',
  can: ['I can introduce my family.|আমি আমার পরিবারের পরিচয় দিতে পারি।', 'I can say who something belongs to.|কোনো কিছু কার তা আমি বলতে পারি।', 'I can ask people about their family and age.|আমি মানুষকে তাদের পরিবার ও বয়স সম্পর্কে জিজ্ঞেস করতে পারি।'],
  words: `
পরিবার|আমার পরিবার বড়।
মা|আমার মায়ের নাম আনা।
বাবা|আমার বাবা অনেক কাজ করেন।
বাবা-মা|আমার বাবা-মা বনে থাকেন।
ভাই|তোমার কি ভাই আছে?
বোন|আমার বোনের বয়স দশ।
শিশু, সন্তান|শিশুটি খেলছে।
ছেলে, পুত্র|তার ছেলের বয়স তিন বছর।
মেয়ে, কন্যা|তার মেয়ের নাম এমা।
মেয়ে, বালিকা|মেয়েটি পড়ছে।
ছেলে, বালক|ছেলেটি আমার ভাই।
বন্ধু (ছেলে)|আমার বন্ধু আজ আসছে।
বান্ধবী|আমার বান্ধবী এখানে থাকে।
দাদি, নানি|আমার দাদির বয়স ৮০।
দাদা, নানা|আমার দাদা রান্না করতে ভালোবাসেন।
বিবাহিত|আপনি কি বিবাহিত?
অবিবাহিত|না, আমি অবিবাহিত।
বয়স্ক, পুরোনো|তোমার বয়স কত?
তরুণ, কম বয়সী|আমার খালার বয়স এখনো কম।
থাকা (আমার আছে)|আমার দুই ভাই আছে।`,
  tips: [
    { title: 'mein নাকি meine?', text: 'der ও das শব্দের সঙ্গে mein বসে। die শব্দ ও সব বহুবচনের সঙ্গে meine বসে। dein, sein ও ihr-ও একই নিয়মে চলে।', ex: 'আমার বাবা|আমার সন্তান|আমার মা|আমার বাবা-মা' },
    { title: 'sein মানে ছেলেটির, ihr মানে মেয়েটির', text: 'বাংলায় দুটোই “তার”। আগে দেখুন জিনিসটি কার: পুরুষ হলে sein, নারী হলে ihr। তারপর die শব্দ হলে -e যোগ করুন। বড় হাতের Ihr মানে “আপনার”।', ex: 'তার (পুরুষের) ছেলে|তার (পুরুষের) মেয়ে|তার (নারীর) ছেলে|তার (নারীর) মেয়ে' } ],
  sentences: `
আমার বোন হামবুর্গে থাকে।
তোমার ভাইয়ের বয়স কত?
তার (ছেলেটির) বাবা শিক্ষক।
আপনার কি সন্তান আছে?
তার (মেয়েটির) বাবা-মা কাল আসবেন।
আমার এক ভাই ও এক বোন আছে।
আমার বন্ধু বিবাহিত নয়।
আজ আমার দাদি রান্না করছেন।`,
  whys: `
die Mutter, তাই meine।
der Bruder, তাই dein।
পল পুরুষ, তাই sein-। die Tochter, তাই শেষে -e।
আনা নারী, তাই ihr। der Sohn, তাই কিছু যোগ হয় না।
সব বহুবচনের সঙ্গে -e বসে।
haben: ich habe।
haben: er hat।
das Kind, তাই dein।`,
  dialogTitle: 'পরিবারের ছবি দেখানো',
  turns: `
সুন্দর ছবি! ইনি কে?
এটা আমার পরিবার।
আর এই মহিলাটি কে?
ও আমার বোন। ওর নাম সারা।
সে কি বিবাহিত?
হ্যাঁ, তার দুটি সন্তান আছে।
তোমারও কি সন্তান আছে?
না, আমার সন্তান নেই।`,
  story: `
Lena zeigt Karim ein Foto.|Lena shows Karim a photo.|লেনা করিমকে একটা ছবি দেখায়।
„Das ist meine Familie“, sagt sie.|“This is my family,” she says.|সে বলে, “এটা আমার পরিবার।”
„Links ist mein Vater.“|“On the left is my father.”|“বাঁ দিকে আমার বাবা।”
„Er heißt Jan und ist Koch.“|“His name is Jan and he is a cook.”|“তাঁর নাম ইয়ান, তিনি একজন রাঁধুনি।”
„Meine Mutter heißt Eva. Sie ist Ärztin.“|“My mother’s name is Eva. She is a doctor.”|“আমার মায়ের নাম এফা। তিনি ডাক্তার।”
„Und das Mädchen?“, fragt Karim.|“And the girl?” asks Karim.|করিম জিজ্ঞেস করে, “আর মেয়েটি?”
„Das ist meine Schwester Lisa. Sie ist zwölf Jahre alt.“|“That’s my sister Lisa. She is twelve years old.”|“ও আমার বোন লিসা। ওর বয়স বারো বছর।”
„Wer ist der Mann mit dem Hund?“|“Who is the man with the dog?”|“কুকুর সঙ্গে লোকটি কে?”
„Mein Großvater. Er ist schon achtzig.“|“My grandfather. He is already eighty.”|“আমার দাদা। তাঁর বয়স এখন আশি।”
„Und wo bist du?“|“And where are you?”|“আর তুমি কোথায়?”
Lena lacht. „Ich mache das Foto!“|Lena laughs. “I’m taking the photo!”|লেনা হাসে। “ছবিটা তো আমিই তুলছি!”`,
  q: ['লেনার মায়ের পেশা কী?', 'লিসার বয়স কত?', 'ছবিটা কে তুলছে?']
};
