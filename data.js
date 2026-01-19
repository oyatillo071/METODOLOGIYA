// Savollari randomize qiluvchi funksiya
function randomizeQuestions(questions) {
  return questions.map((q) => {
    const correctText = q.options[q.correct];
    const shuffled = [...q.options].sort(() => Math.random() - 0.5);
    const newCorrectIndex = shuffled.indexOf(correctText);

    return {
      ...q,
      options: shuffled,
      correct: newCorrectIndex,
    };
  });
}

// MA'LUMOTLAR BAZASI

const quizDatabase = {
  topic1: {
    title: "1-Bo'lim",
    questions: randomizeQuestions([
      {
        q: "“Soft skills” (mobil ko'nikmalar) tizimining fundamental tavsifi qaysi javobda to'g'ri ifodalangan?",
        options: [
          "Muayyan texnik operatsiyalarni algoritmik ijro etish va sertifikatlashtirilgan bilimlar majmui.",
          "Shaxsning ijtimoiy-psixologik determinatsiyasini belgilovchi, muloqot va jamoaviy hamkorlikka yo'naltirilgan universal xususiyatlar integratsiyasi.",
          "Faqatgina xorijiy tillarni bilish va kompyuter savodxonligi darajasi.",
          "Kasbiy faoliyatda qo'llaniladigan qat’iy me’yoriy va huquqiy hujjatlar bilan ishlash malakasi.",
        ],
        correct: 1,
      },
      {
        q: "“Hard skills” (qattiq ko'nikmalar) tizimining o'ziga xos xususiyatini aniqlang:",
        options: [
          "Hissiy intellektga (EQ) tayanishi va vaziyatga qarab o'zgaruvchanligi.",
          "Insonning shaxsiy fazilatlari va empatiya darajasi bilan o'lchanishi.",
          "O'rganilishi va o'lchanishi oson bo'lgan, muayyan sohadagi texnik va maxsus bilimlar tizimi.",
          "Jamoada nizolarni bartaraf etish va vaqtni boshqarish qobiliyati.",
        ],
        correct: 2,
      },
      {
        q: "Maqsad va orzuning o'zaro differensial jihatlari qaysi mezonlarda namoyon bo'ladi?",
        options: [
          "Xayolotning kengligi va moddiy resurslarning yetarliligida.",
          "Realizm (aniqlik va amalga oshuvchanlik) hamda subyektning faol tashabbusi (harakati)da.",
          "Faqatgina vaqt o'lchovi va natijaning kutilmaganligida.",
          "Ijtimoiy mavqe va jamiyatdagi e’tirof darajasida.",
        ],
        correct: 1,
      },
      {
        q: "SMART texnologiyasidagi “S” (Specific) kriteriyasi subyektdan nimani talab qiladi?",
        options: [
          "Maqsadni umumiy va keng qamrovli tarzda ifodalashni.",
          "Natijaning parametrik jihatdan noaniqligini saqlab qolishni.",
          "Maqsadning maksimal darajada aniq, tushunarli va shaffof ifodalanishini.",
          "Maqsadni amalga oshirish muddatini faqatgina xayolda belgilashni.",
        ],
        correct: 2,
      },
      {
        q: "“Measurable” (O'lchanadigan) talabining mohiyati nimadan iborat?",
        options: [
          "Maqsadning ma’naviy qiymatini o'lchovsiz deb e’tirof etish.",
          "Amalga oshirilish darajasini baholash imkonini beruvchi aniq ko'rsatkichlar yoki indikatorlarning mavjudligi.",
          "Faqatgina moddiy xarajatlarni hisob-kitob qilish.",
          "Maqsadga erishish yo'lidagi qiyinchiliklarni matematik tahlil qilish.",
        ],
        correct: 1,
      },
      {
        q: "“Attainable” (Erishish mumkin bo'lgan) prinsipi maqsadga qanday nisbat beradi?",
        options: [
          "Maqsadning utopik va erishib bo'lmas darajada baland bo'lishiga.",
          "Mavjud resurslar va imkoniyatlar doirasida maqsadning hayotiyligini ta’minlashga.",
          "Faqatgina omad omiliga tayangan holda rejalashtirishga.",
          "Boshqalarning yordamisiz mutlaqo amalga oshmaydigan vazifalarni belgilashga.",
        ],
        correct: 1,
      },
      {
        q: "SMART modelidagi “Relevant” (Muvofiq) talabi nimani ifodalaydi?",
        options: [
          "Maqsadning hozirgi vaqtdagi dolzarbligi va hayotiy strategiyalarga mosligini.",
          "Maqsadning faqatgina qog'ozda chiroyli ko'rinishini.",
          "Natijaning boshqa shaxslar uchun qanchalik qiziqarliligini.",
          "Maqsadning murakkablik darajasi o'ta yuqoriligini.",
        ],
        correct: 0,
      },
      {
        q: "SMARTER tizimidagi “Reasonable” elementi maqsadning qaysi tomonini kuchaytiradi?",
        options: [
          "Maqsadning mantiqiyligi va o'zgaruvchan kon’yunkturaga moslashuvchanligini.",
          "Maqsadning qat’iy va o'zgarmas (rigid) ekanligini.",
          "Faqatgina hissiy jozibadorlikni.",
          "Muddatlarning noaniqligini.",
        ],
        correct: 0,
      },
      {
        q: "Murakkab va yirik maqsadlarning destruktiv ta’sirini kamaytirish usuli qaysi javobda to'g'ri berilgan?",
        options: [
          "Resurslarni bir vaqtning o'zida barcha yo'nalishlarga safarbar etish.",
          "Maqsadni dekompozitsiya qilish – uni kichik, o'lchovli va konkret qadamlarga bo'lish.",
          "Maqsadni amalga oshirishni cheksiz muddatga kechiktirish.",
          "Faqatgina natija haqida o'ylash, jarayonni e’tiborsiz qoldirish.",
        ],
        correct: 1,
      },
      {
        q: "Maqsadga erishishning 100 foizli qoidasida “Piramida usuli”ning strukturaviy mantiqi qanday?",
        options: [
          "Kundalik mayda ishlarni tartibsiz bajarish orqali yirik natija kutish.",
          "Bosh maqsadni aniqlash va uni ierarxik tarzda quyi qatlamdagi kichik vazifalarga izchil bo'lish.",
          "Barcha maqsadlarni bir xil ahamiyat darajasida ko'rish.",
          "Faqatgina piramidaning asosi (mayda ishlar) bilan cheklanish.",
        ],
        correct: 1,
      },
      {
        q: "“Uch Harvard savoli” texnikasi va uning muallifi haqidagi to'g'ri ma’lumotni toping:",
        options: [
          "Vaqtni tejash texnikasi; muallifi - Charles Duhigg.",
          "Muloqot san’ati; muallifi - Zohidov M.S.",
          "Kreativlik nazariyasi; muallifi - Aristotel.",
          "Iqtisodiy prognozlash; muallifi - Adam Smit.",
        ],
        correct: 0,
      },
      {
        q: "“Sug'urtachi hikoyasi”dagi qahramonning muvaffaqiyat determinanti nima edi?",
        options: [
          "Tasodifiy omad va katta meros.",
          "Kuchli sezgi (intuitsiya) va muammolarni konstruktiv hal qilish qobiliyati.",
          "Faqatgina qat’iy belgilangan qoidalar asosida ish yuritish.",
          "Tashqi yordam va do'stlarining ko'magi.",
        ],
        correct: 1,
      },
      {
        q: "Hard skills va Soft skills o'rtasidagi funksional nisbat qaysi formulada to'g'ri aks etgan?",
        options: [
          "Hard skills – ishda saqlanish asosi, Soft skills – ishga kirish asosi.",
          "Hard skills – ishga kirishning asosi, Soft skills – ishda saqlanishning (muvaffaqiyatning) asosi.",
          "Ikkalasi ham bir xil funksiyani bajaradi, farqi yo'q.",
          "Soft skills faqat rahbarlar uchun, Hard skills faqat ishchilar uchun.",
        ],
        correct: 1,
      },
      {
        q: "“Empatiya” tushunchasining psixologik interpretatsiyasi qaysi javobda berilgan?",
        options: [
          "O'z manfaatlarini boshqalardan ustun qo'yish qobiliyati.",
          "Boshqa shaxsning subyektiv holati va his-tuyg'ularini tushunish va unga hamdard bo'lish malakasi.",
          "Muloqotda o'z irodasini boshqalarga o'tkazish mahorati.",
          "Faqatgina rasmiy muloqot qoidalariga rioya qilish.",
        ],
        correct: 1,
      },
      {
        q: "O'zbekiston iqtisodiyoti rivojida iqtisodiy-huquqiy islohotlardan tashqari qaysi faktor hal qiluvchi hisoblanadi?",
        options: [
          "Tabiiy boyliklarning ko'pligi.",
          "“Inson kapitali” (Human capital) faktori.",
          "Tashqi qarzlarning miqdori.",
          "Ma’muriy buyruqbozlik tizimi.",
        ],
        correct: 1,
      },
      {
        q: "Muloqot jarayonida insonlar mutaxassisning professional bilimlaridan avval nimasiga e’tibor qaratadilar?",
        options: [
          "Uning kiyinish uslubi va boyligiga.",
          "Suhbatdoshning so'zlashuv madaniyati va islohotlarga tayyorlik (moslashuvchanlik) darajasiga.",
          "Diplomining qaysi universitetdan ekanligiga.",
          "Uning yoshi va ish stajiga.",
        ],
        correct: 1,
      },
      {
        q: "Yuristlarning shaxslararo munosabatlar maydoni asosan kimlarni qamrab oladi?",
        options: [
          "Faqatgina sudya va prokurorlarni.",
          "Mijozlar va professional hamkorlarni.",
          "Faqatgina oila a’zolarini.",
          "Xalqaro ekspertlar va talabalarni.",
        ],
        correct: 1,
      },
      {
        q: "2017-yilda nashr etilgan “Yuristlar uchun Soft skills” kitobining muallifi kim?",
        options: [
          "Charles Duhigg.",
          "M.S. Zohidov.",
          "Sh.M. Mirziyoyev.",
          "A. Toynbi.",
        ],
        correct: 1,
      },
      {
        q: "Ijobiy shaxsiy imijni shakllantirish usullari talabalar tomonidan qaysi yo'nalishda chuqurroq o'zlashtiriladi?",
        options: [
          "Matematik modellashtirish modulida.",
          "Kompetentlikni oshirish va shaxsiy rivojlanish mashg'ulotlarida.",
          "Faqatgina jismoniy tarbiya darslarida.",
          "Arxiv ishi va hujjatshunoslikda.",
        ],
        correct: 1,
      },
      {
        q: "Davlat xizmatchilari uchun Soft skills nima sababdan ustuvor ahamiyatga ega?",
        options: [
          "Faqatgina kompyuterda tez yozish uchun.",
          "Ijtimoiy vaziyatlarni boshqarish, samarali muloqot va aholiga sifatli xizmat ko'rsatish zaruriyati tufayli.",
          "Ish haqini doimiy oshirib borish uchun.",
          "Siyosiy partiyalarga a’zo bo'lish uchun.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunos faoliyatida “tashabbuskorlik” nima bilan tavsiflanadi?",
        options: [
          "Faqat berilgan buyruqlarni ijro etish bilan.",
          "Yangi g'oyalar ishlab chiqish, imkoniyatlarni izlash va faoliyatni rivojlantirishdagi proaktivlik bilan.",
          "Ishga vaqtida kelib-ketish bilan.",
          "Qonunlarni yodlab olish qobiliyati bilan.",
        ],
        correct: 1,
      },
      {
        q: "Kreativlik qobiliyatining huquqshunos uchun kognitiv ahamiyati nimada?",
        options: [
          "Eski andozalarni mutlaq saqlab qolishda.",
          "Noyob g'oyalar yaratish va mavjud usullarni yangicha, samarali tarzda qo'llashda.",
          "Faqatgina badiiy adabiyot o'qishda.",
          "Hujjatlarni standart qoliplar asosida to'ldirishda.",
        ],
        correct: 1,
      },
      {
        q: "Professional huquqshunosda eng ko'p talab qilinadigan shaxsiy fazilatlar majmuini ko'rsating:",
        options: [
          "Lojaydlik, qo'pollik, turg'unlik.",
          "Axloqiylik, tashabbuskorlik, mas’uliyatlilik (responsabillik) va kommunikativlik.",
          "Faqatgina jismoniy kuch va chidamlilik.",
          "O'zaro nizolarni qo'zg'atish va ijtimoiy izolyatsiya.",
        ],
        correct: 1,
      },
      {
        q: "“SMART” texnologiyasidagi “T” (Time-bound) talabi nima uchun zarur?",
        options: [
          "Vaqtning cheksizligini isbotlash uchun.",
          "Maqsadni aniq muddat bilan chegaralash orqali mas’uliyatni oshirish va natijani tezlashtirish uchun.",
          "Faqatgina o'tmishni tahlil qilish uchun.",
          "Ish kunini qisqartirish uchun.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunosning ijtimoiy imiji (image) uning faoliyatiga qanday ta’sir qiladi?",
        options: [
          "Hech qanday ta’sir ko'rsatmaydi.",
          "Mijozlarning ishonchini qozonish va jamiyatda professional nufuzni ta’minlash asosi bo'lib xizmat qiladi.",
          "Faqatgina uning daromadini kamaytiradi.",
          "Uni professional hamjamiyatdan ajratib qo'yadi.",
        ],
        correct: 1,
      },
    ]),
  },
  topic2: {
    title: "2-Bo'lim:",
    questions: randomizeQuestions([
      {
        q: "Huquqshunos faoliyatining yakuniy obyekti va subyektiga oid deterministik fikrni to‘ldiring: “Huquqshunos ... bilan, uning ... bilan ishlashiga to‘g‘ri keladi”.",
        options: [
          "Davlat organi / siyosiy mafkurasi",
          "Mijoz / huquqiy ehtiyojlari",
          "Sudya / protsessual huquqlari",
          "Qonun hujjatlari / tahririy xatolari",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunosning kasbiy yetuklik (professional maturity) darajasiga erishish mexanizmi qaysi javobda to‘liq ko‘rsatilgan?",
        options: [
          "Faqatgina oliy ma’lumot to‘g‘risidagi diplomga ega bo‘lish orqali.",
          "Uzluksiz ta’lim, amaliy tajriba va tizimli ravishda muvaffaqiyatli ish olib borish sintezi evaziga.",
          "Faqatgina huquqni muhofaza qiluvchi organlarda uzoq yillar xizmat qilish orqali.",
          "Xorijiy tillarni mukammal o‘rganish va chet elga sayohat qilish evaziga.",
        ],
        correct: 1,
      },
      {
        q: "“Ignorantia legis neminem excusat” (Huquqiy bilimsizlik ...) tamoyilining mazmuni nima?",
        options: [
          "Javobgarlikni yengillashtiradi.",
          "Shaxsni huquqiy javobgarlikdan ozod qilmaydi.",
          "Faqatgina fuqarolik ishlarida amal qiladi.",
          "Davlat xizmatchilariga nisbatan qo‘llanilmaydi.",
        ],
        correct: 1,
      },
      {
        q: "Fuqarolarning huquqiy madaniyatini yuksaltirishning eng konstruktiv metodologiyasi qaysi?",
        options: [
          "Faqatgina jarimalar miqdorini oshirish.",
          "Tarbiyaviy va ta’lim metodlari, huquqiy axborot diffuziyasi va amaliy maslahatlar.",
          "Hamma qonunlarni majburiy yodlatish.",
          "Sud majlislarini yopiq tarzda o‘tkazish.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunosning kreativligi va tashabbuskorligi qaysi funksional doirada namoyon bo‘lishi strategik ahamiyatga ega?",
        options: [
          "Faqatgina badiiy asarlar yozishda.",
          "Yuridik kolliziyalarni (ziddiyatlarni) hal qilish va innovatsion huquqiy yechimlar ishlab chiqishda.",
          "Siyosiy partiyalar reklamasida.",
          "Mijozlardan ko‘proq haq olish usullarini o‘ylab topishda.",
        ],
        correct: 1,
      },
      {
        q: "Huquq sohasidagi rivojlangan davlatlar ierarxiyasiga kirishda asosiy drayver (harakatlantiruvchi kuch) kimlar?",
        options: [
          "Faqatgina iqtisodchilar.",
          "Huquqshunoslar (yuristlar).",
          "Texnik muhandislar.",
          "Xorijiy investorlar.",
        ],
        correct: 1,
      },
      {
        q: "Prezentatsiya tayyorlashning fundamental boshlang‘ich nuqtasi nima?",
        options: [
          "Slaydlarga rang tanlash.",
          "Maqsadni qat’iy aniqlash va maqsadli auditoriyani chuqur tahlil qilish.",
          "Interfaol o‘yinlar tayyorlash.",
          "Prezentatsiya uchun eng qimmat noutbuk sotib olish.",
        ],
        correct: 1,
      },
      {
        q: "Prezentatsiyaga tayyorgarlik ko‘rishning to‘g‘ri algoritmik ketma-ketligini aniqlang:",
        options: [
          "Slayd yaratish → Mashq qilish → Maqsadni aniqlash.",
          "Maqsadni aniqlash → Auditoriya tahlili → Kontentni ishlab chiqish → Slaydlar yaratish → Mashq qilish.",
          "Mashq qilish → Slayd yaratish → Auditoriya tahlili.",
          "Auditoriya tahlili → Slayd yaratish → Maqsadni aniqlash.",
        ],
        correct: 1,
      },
      {
        q: "Slaydlar dizaynida “vizual axlat” (visual clutter) deb nimaga aytiladi?",
        options: [
          "Faqatgina oq fonga.",
          "Me’yoridan ortiq matn, asossiz ko‘p rasmlar va murakkab grafiklar.",
          "Logotipning kichkina o‘lchamiga.",
          "Slaydlar sonining 5 tadan kamligiga.",
        ],
        correct: 1,
      },
      {
        q: "Dunyodagi eng muvaffaqiyatli prezentatsiyalarning aksariyati (15 tadan 8 tasi) qaysi formatga tegishli?",
        options: [
          "Universitet ma’ruzalari.",
          "TED Talks.",
          "Hukumat hisobotlari.",
          "Tijorat reklamalari.",
        ],
        correct: 1,
      },
      {
        q: "Prezentatsiyaning dastlabki soniyalari (birinchi slayd) qanday yuklamaga ega bo‘lishi kerak?",
        options: [
          "Tinglovchini zeriktirib, uxlab qolishiga sharoit yaratish.",
          "Auditoriya diqqatini magnit kabi tortish va qiziqish uyg‘otish.",
          "Faqatgina muallifning biografiyasini batafsil bayon etish.",
          "Hech qanday ma’lumot bermasligi kerak.",
        ],
        correct: 1,
      },
      {
        q: "Prezentatsiya dizaynida ranglar gammasi qanday tanlanishi professional hisoblanadi?",
        options: [
          "Kamida 10 xil yorqin rangdan foydalanish.",
          "Oddiy, ko‘zga yoqadigan, matn o‘qilishini qiyinlashtirmaydigan va brend ranglariga mos.",
          "Faqat qora va oq ranglardan foydalanish.",
          "Har bir slaydda ranglarni tubdan o‘zgartirish.",
        ],
        correct: 1,
      },
      {
        q: "Muvaffaqiyatli taqdimot uchun slaydlarning optimal miqdori qancha deb hisoblanadi?",
        options: [
          "Kamida 50 ta.",
          "10-15 ta atrofida.",
          "2 tadan ko‘p bo‘lmasligi kerak.",
          "Slaydlar sonining ahamiyati yo‘q.",
        ],
        correct: 1,
      },
      {
        q: "Shaxsiy SWOT tahlilining ichki faktorlariga qaysilar kiradi?",
        options: [
          "Strengths (Kuchli tomonlar) va Threats (Xavflar).",
          "Strengths (Kuchli tomonlar) va Weaknesses (Zaif tomonlar).",
          "Weaknesses (Zaif tomonlar) va Opportunities (Imkoniyatlar).",
          "Opportunities (Imkoniyatlar) va Threats (Xavflar).",
        ],
        correct: 1,
      },
      {
        q: "SWOT tahlilidagi “Threats” (Xavf-xatarlar) qismini yurist qanday to‘ldirishi kerak?",
        options: [
          "O‘zining dangasaligi va bilimsizligi bilan.",
          "Bozordagi o‘zgarishlar, raqobat kuchayishi va texnologik transformatsiyalar bilan.",
          "Bolalikdagi qo‘rquvlari bilan.",
          "Faqatgina ob-havo sharoitlari bilan.",
        ],
        correct: 1,
      },
      {
        q: "PEST tahlili SWOT tahlilidan fundamental jihatdan nimasi bilan farq qiladi?",
        options: [
          "Hech qanday farqi yo‘q.",
          "PEST faqat makro-muhit (Siyosiy, Iqtisodiy, Sotsial, Texnologik) omillarini tahlil qiladi.",
          "SWOT faqat qog‘ozda, PEST esa og‘zaki qilinadi.",
          "PEST faqat o‘tmishni, SWOT esa kelajakni tahlil qiladi.",
        ],
        correct: 1,
      },
      {
        q: "PEST tahlilining “Political Factors” qismiga huquqshunos uchun nimalar kiradi?",
        options: [
          "Davlatning huquqiy siyosati, qonunchilikdagi o‘zgarishlar va hukumat strategiyasi.",
          "Shaxsiy siyosiy qarashlari.",
          "Siyosiy partiyalarning a’zolik badallari.",
          "Chet eldagi siyosiy namoyishlar.",
        ],
        correct: 0,
      },
      {
        q: "“Economic Factors” qismida nimalar tahlil qilinishi lozim?",
        options: [
          "Faqatgina shaxsiy hamyonidagi pullar.",
          "Inflyatsiya, iqtisodiy o‘sish, mehnat bozoridagi talab va taklif.",
          "Dunyo bankining barcha xodimlari ro‘yxati.",
          "Valyuta birjasidagi barcha raqamlar.",
        ],
        correct: 1,
      },
      {
        q: "Karera missiyasi (Career Mission) nima?",
        options: [
          "Faqatgina yuqori maosh olish istagi.",
          "Shaxsning professional maqsadi, qadriyatlari va kelajakdagi natijalari haqidagi konseptual tasavvuri.",
          "Ishga kirish uchun beriladigan ariza shakli.",
          "Boshliqlarning buyruqlari to‘plami.",
        ],
        correct: 1,
      },
      {
        q: "Qisqa muddatli, aniq qadamlardan iborat rivojlanish rejasi qanday nomlanadi?",
        options: [
          "Strategik reja.",
          "Operatsion yoki taktik reja.",
          "Mifologik reja.",
          "Xayoliy reja.",
        ],
        correct: 1,
      },
      {
        q: "PEST tahlilining “Social” (Sotsial) qismida qaysi savolga javob izlanadi?",
        options: [
          "“Qonunlar qachon o‘zgaradi?”",
          "“Insonlar yashash tarzining o‘zgarishi natijasida tanlagan kareramga talab o‘zgarishi mumkinmi?”",
          "“Yangi texnologiyalar ishni osonlashtiradimi?”",
          "“Dollar kursi necha pul bo‘ladi?”",
        ],
        correct: 1,
      },
      {
        q: "Qog‘ozga yoki raqamli vositaga tushirilgan kundalik vazifalar ierarxiyasi nima deb ataladi?",
        options: ["Shopping list.", "To-do list.", "Black list.", "Wish list."],
        correct: 1,
      },
      {
        q: "“Karera missiyangiz” qismida yoziladigan eng muhim savol qaysi?",
        options: [
          "“Men qanday mutaxassis bo‘lishni xohlayman va qanday natijalarga erishmoqchiman?”",
          "“Menga kim yordam berishi kerak?”",
          "“Eng arzon diplom qayerda beriladi?”",
          "“Qachon ta’tilga chiqaman?”",
        ],
        correct: 0,
      },
      {
        q: "Prezentatsiyada “Persuasive” (ishontirish) turi qachon qo‘llaniladi?",
        options: [
          "Faqatgina ma’lumot berish kerak bo‘lganda.",
          "Auditoriyani biror fikrga qo‘shilishga yoki aniq harakat qilishga undashda.",
          "Tinglovchilarni uxlashga tayyorlashda.",
          "Slaydlar rangini ko‘rsatishda.",
        ],
        correct: 1,
      },
      {
        q: "Yomon prezentatsiyalarning umumiy yakuni qanday xarakterlanadi?",
        options: [
          "Qarsaklar bilan.",
          "Diqqatning yo‘qolishi va taqdimotning mutlaqo esda qolmasligi bilan.",
          "Yangi shartnomalar imzolanishi bilan.",
          "Tinglovchilarning savollari bilan.",
        ],
        correct: 1,
      },
      {
        q: "PEST tahlilidagi “Technological Factors” yuristga qanday daxldor?",
        options: [
          "Huquqshunos faqat qog‘ozda ishlashi kerakligi bilan.",
          "Sun’iy intellekt, LegalTech va raqamli platformalarning huquqiy xizmatlarga ta’siri bilan.",
          "Faqatgina yangi telefon sotib olish bilan.",
          "Elektr energiyasi narxi bilan.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunosning kreativ yaratuvchanligi nima orqali o‘lchanadi?",
        options: [
          "Yozgan she’rlari soni bilan.",
          "Yuridik muammolarga kutilmagan, qonuniy va samarali yechimlar taklif etishi bilan.",
          "Kiygan kostyumining brendi bilan.",
          "Gapirgan so‘zlari soni bilan.",
        ],
        correct: 1,
      },
      {
        q: "PEST tahlili natijalari SWOT tahlilining qaysi qismiga kiradi?",
        options: [
          "Faqat Strengths qismiga.",
          "Opportunities (Imkoniyatlar) va Threats (Xavflar) qismiga.",
          "Faqat Weaknesses qismiga.",
          "Hech qaysi qismiga kirmaydi.",
        ],
        correct: 1,
      },
      {
        q: "Taqdimotda ranglar kontrasti (farqi) nima uchun muhim?",
        options: [
          "Slaydni chiroyli ko‘rsatish uchun.",
          "Matnni orqa fondan ajratib, o‘qilishini osonlashtirish uchun.",
          "Proyektorning chirog‘ini tejash uchun.",
          "Auditoriyaning ko‘zini charchatish uchun.",
        ],
        correct: 1,
      },
      {
        q: "Professional huquqshunos uzoq istiqboldagi harakatlarini rejalashtirishdan avval nimani amalga oshirishi shart?",
        options: [
          "Chet elga ketish haqida o‘ylashi.",
          "O‘zining mavjud holatini (SWOT va PEST) xolis baholashi va maqsadlarini aniqlashi.",
          "Faqatgina reklama berishi.",
          "Boshqa yuristlarning xatolarini qidirishi.",
        ],
        correct: 1,
      },
    ]),
  },
  topic3: {
    title: "4-Bo'lim",
    questions: randomizeQuestions([
      {
        q: "Taym-menejmentda “Oraliq vaqt” (intermediate time) tushunchasining mazmuni qaysi javobda to‘g‘ri ochib berilgan?",
        options: [
          "O‘tmishdagi xatolarni tahlil qilish uchun ajratilgan vaqt.",
          "Muayyan topshiriqni ijro etishning o‘rta bosqichidagi muddat hamda joriy/yaqin kelajakdagi operativ rejalashtirish davri.",
          "Faqat dam olish va o‘z-o‘zini tiklash uchun xizmat qiluvchi vaqt segmenti.",
          "Strategik maqsadlarga erishish uchun belgilangan 10 yillik davr.",
        ],
        correct: 1,
      },
      {
        q: "Eyzenxauer matritsasiga ko‘ra, shaxsiy samaradorlikni oshirish uchun qaysi kvadrantdagi ishlar ustuvor (prioritet) hisoblanadi?",
        options: [
          "Shoshilinch, lekin muhim bo‘lmagan ishlar.",
          "Muhim, lekin shoshilinch bo‘lmagan (strategik rivojlanish) ishlar.",
          "Ham shoshilinch, ham muhim (fors-major) ishlar.",
          "Muhim ham, shoshilinch ham bo‘lmagan ishlar.",
        ],
        correct: 1,
      },
      {
        q: "Vaqt resursi cheklangan vaziyatda uchinchi shaxslarning asossiz iltimoslariga qanday javob berish professional yondashuv hisoblanadi?",
        options: [
          "Qat’iy va qo‘pol rad javobini berish.",
          "“Afsuski, hozirda resurslarim cheklangan, ammo kelajakda ko‘rib chiqishimiz mumkin” qabilidagi diplomatik rad etish.",
          "Barcha ishlarni tashlab, iltimosni bajarish.",
          "Savolga javob bermasdan suhbatni tark etish.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunoslikda shaxsiy karera va muvaffaqiyatning fundamentini tashkil etuvchi asosiy resurslar qaysilar?",
        options: [
          "Moddiy mablag‘ va tashqi tanishlar.",
          "Vaqt va uzluksiz rivojlanayotgan intellektual salohiyat (bilim).",
          "Faqatgina omad va tasodifiy imkoniyatlar.",
          "Ma’muriy buyruqbozlik va qat’iy ierarxiya.",
        ],
        correct: 1,
      },
      {
        q: "Ko‘plab mutaxassislarda kuzatiladigan “ishlarga ulgurmaslik” (prokrastinatsiya va vaqt tanqisligi)ning asosiy etiologiyasi nima?",
        options: [
          "Ish kunining qisqaligi.",
          "Vaqtni noto‘g‘ri menejment qilish va ustuvorliklarni belgilashdagi kognitiv xatolar.",
          "Texnik vositalarning yetishmasligi.",
          "Hukumat qarorlarining ko‘pligi.",
        ],
        correct: 1,
      },
      {
        q: "Shaxsiy muvaffaqiyatga erishishda taym-menejmentning strategik vazifasi nima?",
        options: [
          "Barcha ishlarni bir kunda bajarishga harakat qilish.",
          "Vaqtni optimallashtirish, vazifalarni ierarxik tartiblash va samaradorlikni oshirish.",
          "Ish vaqtini imkon qadar qisqartirish.",
          "Faqatgina boshliqlar topshirig‘ini bajarish.",
        ],
        correct: 1,
      },
      {
        q: "“Retorika” termini notiqlik san’atining qaysi jihatini ifodalaydi?",
        options: [
          "Faqatgina ovozning balandligini.",
          "Nutqning badiiyligi, isbotlanishi va ta’sirchanligi haqidagi fan.",
          "Yozma hujjatlarni rasmiylashtirish qoidalari.",
          "Chet tillaridagi terminologiya.",
        ],
        correct: 1,
      },
      {
        q: "Stiven Kovi tomonidan ilgari surilgan “7 ta samarali odat” konsepsiyasining o‘zagi nimaga tayangan?",
        options: [
          "Faqat jismoniy tarbiya bilan shug‘ullanishga.",
          "O‘z-o‘zini boshqarish (shaxsiy g‘alaba) va ijtimoiy hamkorlik (umumiy g‘alaba) tamoyillariga.",
          "Tez boyib ketish usullariga.",
          "Xotirani kuchaytirish mashqlariga.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunosning ommaviy nutqi sifatiga salbiy transformatsiya olib keluvchi omillarni aniqlang:",
        options: [
          "Aniq dalillar va mantiqiy xulosalar.",
          "Lingvistik xatolar, noaniq argumentatsiya va kognitiv dissonans (diqqat tarqoqligi).",
          "Ovozning o‘rtacha balandligi va sokinlik.",
          "Mavzuni chuqur tushunish va tayyorgarlik.",
        ],
        correct: 1,
      },
      {
        q: "Omma oldida so‘zlashning eng fundamental (ekzistensial) talabi nima?",
        options: [
          "Faqatgina chiroyli kostyum kiyish.",
          "Tinglovchilarning empatiyasini uyg‘otish, diqqatini jalb qilish va ishonch devorini barpo etish.",
          "Matnni qog‘ozdan o‘qib berish.",
          "Tez-tez pauza qilish.",
        ],
        correct: 1,
      },
      {
        q: "Oliy ta’lim muassasalarida o‘qiladigan ma’ruzalar notiqlikning qaysi janriga mansub?",
        options: [
          "Sud notiqligi.",
          "Akademik notiqlik.",
          "Ijtimoiy-maishiy notiqlik.",
          "Diniy notiqlik.",
        ],
        correct: 1,
      },
      {
        q: "Davlat ayblovchisining (prokurorning) sud jarayonidagi instrumental quroli nima?",
        options: [
          "Hissiyotlar va taxminlar.",
          "Prosessional dalillar, mantiqiy tahlil va qonuniy asoslar.",
          "Baland ovozda gapirish va bosim o‘tkazish.",
          "Tuhmat va uydirmalar.",
        ],
        correct: 1,
      },
      {
        q: "Advokatning himoya nutqi qanday mantiqiy konstruksiyaga asoslanishi shart?",
        options: [
          "Faqatgina mijozning aybsizligini yolg‘on bilan yashirishga.",
          "Dalillarni mantiqan va huquqiy jihatdan (verifikatsiya) isbotlashga.",
          "Sudyaning rahmini keltirishga.",
          "Boshqa advokatlarni tanqid qilishga.",
        ],
        correct: 1,
      },
      {
        q: "Notiq va auditoriya o‘rtasidagi “ishonchsizlik devori”ni bartaraf etishning kaliti nima?",
        options: [
          "Suhbatdoshni mensimaslik.",
          "Ishonchli argumentlar, tushunarlilik, samimiylik va professional o‘zini tutish.",
          "Faqatgina raqamli ma’lumotlarni ko‘p ishlatish.",
          "Nutqni uzoq davom ettirish.",
        ],
        correct: 1,
      },
      {
        q: "Ijtimoiy-maishiy notiqlik turkumiga kirmaydigan nutq shaklini toping:",
        options: [
          "To‘y tabrigi va yubiley nutqi.",
          "Rasmiy davlat bayonoti yoki qonun loyihasi taqdimoti.",
          "Ta’ziya nutqi.",
          "Do‘stona suhbat.",
        ],
        correct: 1,
      },
      {
        q: "Akademik notiqlikning asosiy janrini aniqlang:",
        options: [
          "Mitingdagi nutq.",
          "Ilmiy ma’ruza (lecture).",
          "Mijoz bilan konsultatsiya.",
          "Xizmat hisoboti.",
        ],
        correct: 1,
      },
      {
        q: "Hisobot nutqi (report speech) klassifikatsiyasiga ko‘ra qaysi turkumga mansub?",
        options: [
          "Akademik nutq.",
          "Rasmiy (ish yuritish) nutqi.",
          "Ma’naviy-marifiy nutq.",
          "Harbiy nutq.",
        ],
        correct: 1,
      },
      {
        q: "“Kishining go‘zalligi uning libosida emas, balki tilida (nutqida) aks etadi” fikri muallifini aniqlang:",
        options: ["Arximed.", "Konfutsiy.", "Sokrat.", "Gandi."],
        correct: 1,
      },
      {
        q: "“Mening siyosatchi bo‘lishimni tabiat belgilab bergan... chunki men 1-aprelda tug‘ilganman” degan kinoyali jumla muallifi kim?",
        options: [
          "U. Cherchill.",
          "V.I. Lenin.",
          "I.V. Stalin.",
          "B. Franklin.",
        ],
        correct: 1,
      },
      {
        q: "Teatral pauza va nutq mahorati haqidagi “Yo‘tali esidan chiqib qolsin” degan o‘xshatish kimga tegishli?",
        options: [
          "K. Stanislavskiy.",
          "Sergey Yesenin.",
          "V. Mayakovskiy.",
          "A. Chexov.",
        ],
        correct: 1,
      },
      {
        q: "“Yomon so‘zki kelib jong‘a urg‘ay, ki jondin ham o‘tib, imong‘a urg‘ay” bayti muallifi kim?",
        options: [
          "Z.M. Bobur.",
          "Alisher Navoiy.",
          "Abdulla Qodiriy.",
          "Cho‘lpon.",
        ],
        correct: 1,
      },
      {
        q: "Huquqshunos nutq tayyorlashda qaysi dialektik usullardan foydalanishi maqsadga muvofiq?",
        options: [
          "Faqatgina an’anaviy metodlar.",
          "An’anaviy va noan’anaviy (innovatsion) metodlar sintezi hamda mantiqiy tahlil.",
          "Faqatgina hissiy ta’sir ko‘rsatish.",
          "Ma’lumotlarni yashirish usuli.",
        ],
        correct: 1,
      },
      {
        q: "“Mantiq” (logika) fanining etimologik va lug‘aviy ma’nosi nima?",
        options: [
          "Chiroyli so‘zlash san’ati.",
          "Fikrlashning to‘g‘ri, izchil va isbotlangan qonuniyatlari haqidagi ta’limot.",
          "Raqamlar bilan ishlash mahorati.",
          "Inson psixologiyasini o‘rganish.",
        ],
        correct: 1,
      },
      {
        q: "Tafakkur qonunlari to‘liq va to‘g‘ri ko‘rsatilgan qatorni aniqlang:",
        options: [
          "Ayniyat, ziddiyat, istisno, tezlik.",
          "Ayniyat, ziddiyat, uchinchi istisno va yetarli asos qonunlari.",
          "Faqatgina sabab va oqibat qonuni.",
          "Inkorni inkor va miqdorning sifatga o‘tish qonuni.",
        ],
        correct: 1,
      },
      {
        q: "Aristotel mantiq fanining asoschisi sifatida tafakkurning qaysi qonunlarini tizimlashtirgan?",
        options: [
          "Faqat yetarli asos qonunini.",
          "Ayniyat, ziddiyat va uchinchi istisno qonunlarini.",
          "Matematik mantiq qonunlarini.",
          "Nisbiylik qonunini.",
        ],
        correct: 1,
      },
      {
        q: "“Yetarli asos qonuni” (law of sufficient reason) mantiq faniga kim tomonidan kiritilgan?",
        options: [
          "Aristotel.",
          "Gottfrid Leybnits (ayrim manbalarda J.S. Mill ham tilga olinadi).",
          "Immanuil Kant.",
          "Rene Dekart.",
        ],
        correct: 1,
      },
      {
        q: "Ayniyat qonunining (Law of Identity) mohiyati nimada?",
        options: [
          "Fikrning doimiy o‘zgarib turishida.",
          "Muhokama jarayonida har bir tushuncha va fikr o‘z-o‘ziga aynan (bir xil) bo‘lishi shartligida.",
          "Ziddiyatli fikrlarning bir vaqtda to‘g‘ri bo‘lishida.",
          "Hech qanday asosga ega bo‘lmaslikda.",
        ],
        correct: 1,
      },
      {
        q: "Uchinchi istisno qonuni (Law of Excluded Middle) qanday holatda qo‘llaniladi?",
        options: [
          "Ikki ziddiyatli fikr o‘rtasida uchinchi o‘rta variant (haqiqat) mavjud bo‘lmaganda.",
          "Faqatgina uchta variant to‘g‘ri bo‘lganda.",
          "Fikrning noaniq bo‘lishida.",
          "Har qanday javob xato bo‘lganda.",
        ],
        correct: 0,
      },
      {
        q: "Eyzenxauer matritsasidagi “D” kvadranti (shoshilinch emas, muhim emas) qanday nomlanadi?",
        options: [
          "Vaqt dushmanlari (vaqtni o‘ldiruvchilar).",
          "Strategik rejalashtirish.",
          "Krizislar boshqaruvi.",
          "Delegatsiya qilinadigan ishlar.",
        ],
        correct: 0,
      },
      {
        q: "Prokurorning ayblov nutqida mantiqiy xatolikka yo‘l qo‘yishi qanday huquqiy oqibatga olib kelishi mumkin?",
        options: [
          "Ayblovning yanada kuchayishiga.",
          "Dalillar zanjirining uzilishiga va ayblovning sud oldida rad etilishiga.",
          "Hech qanday oqibatga olib kelmaydi.",
          "Advokatning ishdan chetlatilishiga.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy “ziddiyat qonuni” nimani taqiqlaydi?",
        options: [
          "Bir vaqtning o‘zida bir-biriga zid bo‘lgan ikki fikrning ham haqiqat (chin) bo‘lishini.",
          "Savol-javob qilishni.",
          "Argumentlardan foydalanishni.",
          "Xulosa chiqarishni.",
        ],
        correct: 0,
      },
    ]),
  },
  topic4: {
    title: "4-Bo'lim",
    questions: randomizeQuestions([
      {
        q: "Tafakkurning 'Yetarli asos qonuni' (Law of Sufficient Reason) nega huquqiy argumentatsiyada hal qiluvchi ahamiyatga ega?",
        options: [
          "U har qanday fikrning hech qanday isbotsiz qabul qilinishini talab qiladi.",
          "U har qanday chin fikrning mantiqan asoslangan bo'lishi shartligini qat'iy belgilaydi.",
          "U faqatgina sudya xohishiga tayanadi.",
          "U qonunlarning o'zaro ziddiyatini yo'qotadi.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy fikrlashning izchillik talabi nimani anglatadi?",
        options: [
          "Fikrlarning tartibsiz va kutilmagan bo'lishini.",
          "Xulosalarning avvalgi mulohazalardan mantiqiy kelib chiqishi va ziddiyatga bormasligini.",
          "Faqatgina qog'ozda yozilgan matnning chiroyliligini.",
          "Tinglovchining his-tuyg'ulariga ta'sir o'tkazishni.",
        ],
        correct: 1,
      },
      {
        q: "Rene Dekartning 'Cogito ergo sum' (Men fikrlayapman, demak, men mavjudman) iborasi falsafiy mantiqda nimani ifodalaydi?",
        options: [
          "Insonning faqat jismoniy mavjudligini.",
          "Tafakkur inson borlig'ining va haqiqatni bilishning birlamchi asosi ekanligini.",
          "Hamma narsaga shubhasiz ishonish kerakligini.",
          "Bilimning faqat kitoblardan olinishini.",
        ],
        correct: 1,
      },
      {
        q: "Tanqidiy fikrlashning (Critical Thinking) yurist faoliyatidagi eng asosiy funksiyasi nima?",
        options: [
          "Boshqalarni asossiz ayblash.",
          "Axborotni tahlil qilish, uning ishonchliligini baholash va asosli qaror qabul qilish.",
          "Faqatgina qonunlarni yod olish.",
          "Sud jarayonida baland ovozda gapirish.",
        ],
        correct: 1,
      },
      {
        q: "Yunonchadan olingan 'Analogi' (Analogiya) tushunchasining mantiqiy mohiyati qaysi javobda to'g'ri ko'rsatilgan?",
        options: [
          "Ikki narsa o'rtasidagi mutlaqo farqli jihatlarni topish.",
          "Narsa va hodisalar o'rtasidagi o'xshashlikka tayanib xulosa chiqarish usuli.",
          "Faqatgina raqamli farqlarni o'rganish.",
          "Qarama-qarshi fikrlarni birlashtirish.",
        ],
        correct: 1,
      },
      {
        q: "Ratsional bilish (Rational Cognition) jarayoniga xos bo'lmagan elementni toping:",
        options: [
          "Tushuncha (Concept).",
          "Muhokama (Judgment).",
          "Hissiy tuyg'u (Emotion).",
          "Xulosa (Inference).",
        ],
        correct: 2,
      },
      {
        q: "Umumiylikdan xususiylikka qarab boruvchi mantiqiy xulosa chiqarish shakli qanday nomlanadi?",
        options: ["Induksiya.", "Deduksiya.", "Abduksiya.", "Gipotiza."],
        correct: 1,
      },
      {
        q: "Xususiylikdan (faktlardan) umumiylikka (qoidaga) qarab boruvchi xulosa chiqarish shakli qaysi?",
        options: ["Deduksiya.", "Induksiya.", "Sillogizm.", "Ayniyat."],
        correct: 1,
      },
      {
        q: "Sherlok Xolms usuli sifatida mashhur bo'lgan 'xulosa chiqarish san'ati' aslida qaysi mantiqiy shaklga yaqinroq?",
        options: [
          "To'liqsiz induksiya.",
          "Deduktiv xulosa.",
          "Faqatgina g'ayritabiiy sezgi.",
          "Analogiya.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy isbotlash tarkibiga (Structure of Proof) qaysi elementlar kiradi?",
        options: [
          "Tezis, argument (dalil) va demonstratsiya (isbotlash usuli).",
          "Faqatgina chiroyli so'zlar.",
          "Savol va javob.",
          "Mualif va o'quvchi.",
        ],
        correct: 0,
      },
      {
        q: "Yuridik argumentatsiyada 'Pretsedent' nima?",
        options: [
          "Mantiqiy xatolik.",
          "Avvalgi o'xshash holat bo'yicha chiqarilgan va namunaviy kuchga ega qaror.",
          "Sudyaning shaxsiy fikri.",
          "Qonunning bekor qilinishi.",
        ],
        correct: 1,
      },
      {
        q: "Tanqidiy fikrlashning 3 ta asosiy fazasini to'g'ri ketma-ketlikda ko'rsating:",
        options: [
          "Baholash → Tahlil → Qaror.",
          "Tahlil (Analysis) → Baholash (Evaluation) → Xulosa chiqarish (Inference).",
          "Xulosa → Tahlil → Baholash.",
          "Savol → Javob → Bahs.",
        ],
        correct: 1,
      },
      {
        q: "Psixologiyadagi 'Ratsionalizatsiya' tushunchasining salbiy tomoni nimada?",
        options: [
          "U faqat ilm-fanda qo'llaniladi.",
          "Inson o'zining xato va asossiz harakatlarini mantiqiy niqob ostida oqlashga urinadi.",
          "U mantiqiy fikrlashni kuchaytiradi.",
          "U faqat matematikada mavjud.",
        ],
        correct: 1,
      },
      {
        q: "Reflektivlik (Reflexivity) tushunchasi huquqshunosga nima uchun kerak?",
        options: [
          "Mijozlarni aldash uchun.",
          "O'z fikr va harakatlarini tanqidiy tahlil qilib, xatolardan xulosa chiqarish uchun.",
          "Tezroq gapirish uchun.",
          "Qonunlarni yodda saqlash uchun.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy 'Sintez' usuli 'Analiz' (Tahlil) usulidan nimasi bilan farq qiladi?",
        options: [
          "Farqi yo'q.",
          "Analiz qismlarga ajratsa, Sintez qismlarni bir butunlikka birlashtiradi.",
          "Sintez faqat kimyoda qo'llaniladi.",
          "Analiz faqat yozma ravishda bo'ladi.",
        ],
        correct: 1,
      },
      {
        q: "Pedagogik nuqtai nazardan tanqidiy fikrlash qanday qobiliyat?",
        options: [
          "Faqat xatolarni topish qobiliyati.",
          "Mustaqil fikrlash va axborotni kognitiv qayta ishlash qobiliyati.",
          "Kitobni tez o'qish.",
          "Chiroyli husnixat bilan yozish.",
        ],
        correct: 1,
      },
      {
        q: "CV (Curriculum Vitae) va Rezyume o'rtasidagi asosiy farq (xalqaro standartda) nimada?",
        options: [
          "Hech qanday farqi yo'q.",
          "CV batafsil va uzoqroq (akademik tarix), Rezyume qisqa va aniq (muayyan ish uchun).",
          "CV faqat rus tilida yoziladi.",
          "Rezyumeda rasm bo'lmaydi.",
        ],
        correct: 1,
      },
      {
        q: "Rezyume tayyorlashda 'Hard Skills' deganda nima tushuniladi?",
        options: [
          "Muloqotga kirishuvchanlik.",
          "Kasbiy va texnik ko'nikmalar (masalan, yuridik tahlil, chet tili, dasturlash).",
          "Xushmuomalalik.",
          "Vaqtni boshqarish.",
        ],
        correct: 1,
      },
      {
        q: "Jamoa (Team) va oddiy guruh o'rtasidagi fundamental farq nima?",
        options: [
          "Odamlar soni.",
          "Yagona umumiy maqsad, rollar taqsimoti va o'zaro hamkorlik darajasi.",
          "Boshliqning borligi.",
          "Ish joyining manzili.",
        ],
        correct: 1,
      },
      {
        q: "Meredit Belbin bo'yicha jamoada 'Innovator' (Yangilik kirituvchi) qanday vazifani bajaradi?",
        options: [
          "Faqat hujjatlarni tekshiradi.",
          "Murakkab muammolarga kutilmagan va yangi g'oyalar taklif etadi.",
          "Jamoani intizomga chaqiradi.",
          "Mijozlar bilan uchrashadi.",
        ],
        correct: 1,
      },
      {
        q: "Jamoa rahbarining (Leader) 'Vakolatlilik' (Delegation) prinsipi nima uchun muhim?",
        options: [
          "Hammani ishdan bo'shatish uchun.",
          "Mas'uliyat va vazifalarni xodimlarning salohiyatiga ko'ra taqsimlash uchun.",
          "O'zi ishlamaslik uchun.",
          "Yuridik hujjatlarni yashirish uchun.",
        ],
        correct: 1,
      },
      {
        q: "Shaxs imiji tushunchasidagi 'Aks imij' nima?",
        options: [
          "Insonning ko'zgudagi aksi.",
          "Boshqa odamlarning biz haqimizdagi tasavvuri va munosabati.",
          "Bizning o'zimiz haqimizdagi xayolimiz.",
          "Raqibimizning kiyinish uslubi.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy 'Ayniyat qonuni' (Law of Identity) buzilsa nima sodir bo'ladi?",
        options: [
          "Nutq chiroyli bo'ladi.",
          "Tushunchalar bir-biri bilan almashib ketadi va fikr chalkashadi.",
          "Mantiqiy xulosa tezlashadi.",
          "Sudya qarori o'zgarmaydi.",
        ],
        correct: 1,
      },
      {
        q: "Hissiy bilish (Sensory Cognition) shakllariga qaysilar kiradi?",
        options: [
          "Tushuncha, Muhokama.",
          "Sezgi, Idrok, Tasavvur.",
          "Analiz, Sintez.",
          "Induksiya, Deduksiya.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy 'Sillogizm' nima?",
        options: [
          "Faqat bitta mulohazadan iborat fikr.",
          "Ikki yoki undan ortiq ma'lum mulohazalardan yangi xulosa chiqarish.",
          "Noto'g'ri o'ylash usuli.",
          "Savol berish san'ati.",
        ],
        correct: 1,
      },
      {
        q: "John Deweyga ko'ra, tanqidiy fikrlashning eng asosiy belgisi nima?",
        options: [
          "Tez qaror qabul qilish.",
          "Vazminlik, mantiq va maqsadga yo'naltirilganlik.",
          "Hamma narsani inkor qilish.",
          "Boshliqning fikriga so'zsiz qo'shilish.",
        ],
        correct: 1,
      },
      {
        q: "CV topshirayotganda 'Soft Skills' qismiga nimalarni kiritish mumkin?",
        options: [
          "Microsoft Wordda ishlash.",
          "Muloqot qobiliyati, jamoada ishlash, liderlik, kreativlik.",
          "Huquqshunoslik diplomi.",
          "Haydovchilik guvohnomasi.",
        ],
        correct: 1,
      },
      {
        q: "Belbin bo'yicha 'Tashkiliy rahbar' (Coordinator) ning asosiy xususiyati?",
        options: [
          "Faqat yangi g'oyalar o'ylab topadi.",
          "Jamoa diqqatini maqsadga yo'naltiradi va vazifalarni adolatli taqsimlaydi.",
          "Doim hammani tanqid qiladi.",
          "Texnik ishlarni bajaradi.",
        ],
        correct: 1,
      },
      {
        q: "Epiktetning 'Yaxshi insonga o'xshashga intilish' haqidagi fikri qaysi mavzuga tegishli?",
        options: [
          "Mantiqiy xulosa chiqarishga.",
          "Imij yaratish va shaxsiy etika rivojlanishiga.",
          "CV yozish qoidalariga.",
          "Sudda nutq so'zlashga.",
        ],
        correct: 1,
      },
      {
        q: "Tanqidiy fikrlashda 'Xulosa chiqarish' (Inference) fazasi nimani anglatadi?",
        options: [
          "Faqatgina ma'lumot to'plashni.",
          "Mavjud faktlar va mantiqiy bog'liqliklar asosida yakuniy hukmga kelishni.",
          "Savol berishni to'xtatishni.",
          "Boshqalarning fikrini ko'chirishni.",
        ],
        correct: 1,
      },
      {
        q: "Hissiy tajriba va Empatiya qaysi bilish turiga daxldor?",
        options: [
          "Ratsional bilish.",
          "Hissiy bilish.",
          "Mantiqiy bilish.",
          "Abstrakt bilish.",
        ],
        correct: 1,
      },
      {
        q: "Artur Konan Doyl qahramoni Sherlok Xolms aslida qaysi mantiqiy usul ustasi edi?",
        options: [
          "Taxmin qilish.",
          "Deduksiya (umumiy qoidalardan aniq xulosaga kelish).",
          "Mifologik bilish.",
          "Ijtimoiy so'rovnomalar.",
        ],
        correct: 1,
      },
      {
        q: "Kollektivlik hissi (Team Spirit) jamoada qanday natija beradi?",
        options: [
          "O'zaro raqobatni kuchaytiradi.",
          "Sinergiya effekti yaratadi va umumiy samaradorlikni oshiradi.",
          "Ish haqini kamaytiradi.",
          "Vaqtni ko'p yo'qotadi.",
        ],
        correct: 1,
      },
      {
        q: "Yuridik argumentatsiyada 'Tezis' nima?",
        options: [
          "Isbotlanishi kerak bo'lgan asosiy fikr yoki da'vo.",
          "Faqatgina qonun nomi.",
          "Mijozning ismi-sharifi.",
          "Sud qarorining sanasi.",
        ],
        correct: 0,
      },
      {
        q: "Mantiqiy fikrlashni rivojlantirishga 'mos kelmaydigan' harakat?",
        options: [
          "Analitik o'yinlar o'ynash.",
          "Tasodifiy va emotsional qarorlar qabul qilish.",
          "Turli nuqtai nazarlarni tahlil qilish.",
          "Mantiqiy masalalar yechish.",
        ],
        correct: 1,
      },
      {
        q: "Tanqidiy fikrlashning 'Baholash' (Evaluation) bosqichida nima qilinadi?",
        options: [
          "Axborotni shunchaki yodlanadi.",
          "Dalillarning kuchi, argumentlarning ishonchliligi va mantiqiy asoslari tekshiriladi.",
          "Rasmlar chiziladi.",
          "Nutq tayyorlanadi.",
        ],
        correct: 1,
      },
      {
        q: "Induktiv xulosaning zaif tomoni nimada?",
        options: [
          "U juda qiyin.",
          "U har doim ham 100% mutlaq haqiqatni kafolatlamaydi (ehtimolli xarakterga ega).",
          "U faqat matematikada ishlaydi.",
          "U o'tmishga tegishli emas.",
        ],
        correct: 1,
      },
      {
        q: "Shaxs rivojlanishidagi 'Ikki xil ichki kuch' (Ruhiy va Jismoniy) qanday bog'liq?",
        options: [
          "Ular bir-biriga mutlaqo qarama-qarshi.",
          "Inson kamoloti uchun ikkalasining ham uyg'un rivojlanishi shart.",
          "Faqat jismoniy kuch muhim.",
          "Faqat ruhiy kuch muhim.",
        ],
        correct: 1,
      },
      {
        q: "CVda 'Ma'lumotnoma' (Reference) qismi nima uchun kerak?",
        options: [
          "Ota-onaning ismini yozish uchun.",
          "Avvalgi ish beruvchilar yoki ustozlarning nomzod haqidagi ijobiy tavsiyalari uchun.",
          "Maktab baholarini ko'rsatish uchun.",
          "Hobbilar haqida yozish uchun.",
        ],
        correct: 1,
      },
      {
        q: "Yuridik sohada 'Sintez' usulidan qachon foydalaniladi?",
        options: [
          "Bitta qonunni o'qiyotganda.",
          "Turli moddalar, dalillar va normalarni birlashtirib, yaxlit huquqiy pozitsiya yaratishda.",
          "Faqat sud majlisini tugatishda.",
          "Mijoz bilan xayrlashishda.",
        ],
        correct: 1,
      },
    ]),
  },

  topic5: {
    title: "5-Bo'lim",
    questions: randomizeQuestions([
      {
        q: "Imijmejkingda 'Joriy imij' (Current image) tushunchasi qanday tavsiflanadi?",
        options: [
          "Insonning kelajakda erishmoqchi bo'lgan ideal holati.",
          "Hozirgi vaqtda atrofdagilar ongida shakllangan, shaxsning xatti-harakati va uslubini aks ettiruvchi real tasavvur.",
          "Faqatgina insonning kiyinish uslubi.",
          "Insonning o'z-o'ziga bergan sub'ektiv bahosi.",
        ],
        correct: 1,
      },
      {
        q: "'Ajoyib ko'nikmalarga o'rgatish' (Raving Fans/Training) asari muallifi kim?",
        options: [
          "Stiven Kovi.",
          "Ken Blanchard.",
          "Brayan Treysi.",
          "Dale Karnegi.",
        ],
        correct: 1,
      },
      {
        q: "Shaxsning strategik maqsadlariga xizmat qiluvchi, atrofdagilarda ijobiy taassurot qoldirish uchun ongli ravishda modellashtirilgan qiyofa qanday nomlanadi?",
        options: [
          "Aks imij.",
          "Istalgan (Ideal) imij.",
          "Joriy imij.",
          "Ko'zguli imij.",
        ],
        correct: 1,
      },
      {
        q: "'To'dadan chiqib ketish hech qachon kech emas. Orzungga ergash...' motivatsion fikrlari muallifi kim?",
        options: [
          "Robert Kiyosaki.",
          "Brayan Treysi.",
          "Eton Mask.",
          "Bill Geyts.",
        ],
        correct: 1,
      },
      {
        q: "Korporativ imijning (Corporate image) asosiy funksiyasi nimadan iborat?",
        options: [
          "Faqat xodimlarga oylik berish.",
          "Kompaniyaning bozordagi nufuzini, brendga bo'lgan ishonchni va jamoatchilikdagi ijobiy tasavvurini shakllantirish.",
          "Raqobatchilarni qonuniy jazolash.",
          "Kompaniya binosini bezatish.",
        ],
        correct: 1,
      },
      {
        q: "AQShning 5 nafar prezidenti va ko'plab siyosatchilarning imijini shakllantirishda ishtirok etgan mashhur maslahatchi kim?",
        options: [
          "Genri Kissinjer.",
          "Kenneth Feinberg (ba'zan imij-konsultantlar kontekstida Kenneth muloqot ustasi sifatida tilga olinadi).",
          "Jorj Bush.",
          "Barak Obama.",
        ],
        correct: 1,
      },
      {
        q: "Axloq (Morality) va Huquq (Law) munosabatida axloqning o'ziga xosligi nimada?",
        options: [
          "U davlat majburlov kuchi bilan ta'minlanadi.",
          "U insonning ichki e'tiqodi, yaxshilik va yomonlik haqidagi sub'ektiv va ijtimoiy qarashlariga tayanadi.",
          "U faqat yozma shaklda bo'ladi.",
          "U faqat sudlarda qo'llaniladi.",
        ],
        correct: 1,
      },
      {
        q: "Huquqiy normalarning axloqiy normalardan fundamental farqi nimada?",
        options: [
          "Huquq normalari ixtiyoriy bajariladi.",
          "Huquq — davlat tomonidan o'rnatilgan va majburlov kuchi bilan ta'minlangan qat'iy qoidalar tizimidir.",
          "Huquq faqat vijdon amridir.",
          "Farqi yo'q.",
        ],
        correct: 1,
      },
      {
        q: "Arab tilidan tarjima qilinganda 'javobgarlik', 'biror ish uchun mas'ul bo'lish' ma'nosini beruvchi so'zni toping:",
        options: ["Adolat.", "Mas'uliyat.", "Huquq.", "Vazifa."],
        correct: 1,
      },
      {
        q: "O'zbekiston Respublikasining 'Korrupsiyaga qarshi kurashish to'g'risida'gi Qonuni qachon qabul qilingan? (Eslatma: O'zbekistonda ushbu qonun 2017-yil 3-yanvarda qabul qilingan, foydalanuvchi ma'lumotida 2005-yil deb ko'rsatilgan bo'lishi mumkin, ammo rasmiy sana 2017-yil)",
        options: [
          "1991-yil.",
          "2017-yil 3-yanvar (Savolda berilgan 2005-yil xalqaro konventsiyalarga tegishli bo'lishi mumkin).",
          "2020-yil.",
          "1996-yil.",
        ],
        correct: 1,
      },
      {
        q: "Korrupsiyaga qarshi kurashish to'g'risidagi qonunning qaysi moddasida 'Manfaatlar to'qnashuvi' tushunchasiga huquqiy ta'rif berilgan?",
        options: [
          "1-modda.",
          "4-modda (Amaldagi qonunda 4-modda, foydalanuvchi ma'lumotida 6-modda deb keltirilgan).",
          "10-modda.",
          "25-modda.",
        ],
        correct: 1,
      },
      {
        q: "Mantiqiy va falsafiy tushuncha bo'lgan 'Kategoriya' so'zining ma'nosi nima?",
        options: [
          "Faqat sportdagi daraja.",
          "Narsa va hodisalarni umumiy xususiyatlariga ko'ra guruhlash, eng umumiy tushuncha.",
          "Chiroyli gapirish usuli.",
          "Qonuniy jazo turi.",
        ],
        correct: 1,
      },
      {
        q: "O'zbekiston Respublikasining 'Advokatura to'g'risida'gi Qonuni qachon qabul qilingan?",
        options: ["1991-yil.", "1996-yil 27-dekabr.", "2008-yil.", "2023-yil."],
        correct: 1,
      },
      {
        q: "'Sudyalik kursisini egallashga loyiqligingga dilingdan iqror bo'lmaguningcha, boshqalarni sudlama' hikmatli so'zlari muallifi kim?",
        options: [
          "Amir Temur.",
          "Mirzo Ulug'bek.",
          "Alisher Navoiy.",
          "Imom Buxoriy.",
        ],
        correct: 1,
      },
      {
        q: "'Advokatning kasb etikasi qoidalari' (Advokatlar palatasi tomonidan) qachon tasdiqlangan?",
        options: [
          "1996-yil.",
          "2009-yil (konferensiya qarori bilan).",
          "2015-yil.",
          "1992-yil.",
        ],
        correct: 1,
      },
      {
        q: "Yuristlar uchun muhim bo'lgan 'Soft Skills for the Effective Lawyers' asari muallifi kim?",
        options: [
          "Robert L. Nelson.",
          "Randal Kiser.",
          "Garrat Hardin.",
          "Jon Lokk.",
        ],
        correct: 0,
      },
      {
        q: "Simpatiya (Sympathy) tushunchasining psixologik mohiyati nima?",
        options: [
          "Boshqalarga nisbatan nafrat his qilish.",
          "Boshqa shaxsga nisbatan moyillik, xayrihohlik va hissiy yaqinlik tuyg'usi.",
          "Faqatgina buyruq berish.",
          "Muloqotni qat'iy cheklash.",
        ],
        correct: 1,
      },
      {
        q: "Muayyan shaxs yoki guruhga nisbatan asossiz qo'rquv, rad etish va hurmatsizlik bilan ifodalanadigan kompleks qanday nomlanadi?",
        options: [
          "Simpatiya.",
          "Disfobiya (yoki ijtimoiy fobiyaning o'ziga xos ko'rinishi).",
          "Altruizm.",
          "Empatiya.",
        ],
        correct: 1,
      },
      {
        q: "Empatiyaning (Empathy) 'Kognitiv' turi nimani anglatadi?",
        options: [
          "Boshqaning dardiga qo'shilib yig'lashni.",
          "Boshqa insonning holati va nuqtai nazarini intellektual darajada tushunishni.",
          "Boshqalarga pul berishni.",
          "Boshqalardan o'zini ustun qo'yishni.",
        ],
        correct: 1,
      },
      {
        q: "O'z manfaatlaridan voz kechib, beg'araz ravishda boshqalarga yordam berish tamoyili qanday nomlanadi?",
        options: ["Egoizm.", "Altruizm.", "Narsisizm.", "Praktitsizm."],
        correct: 1,
      },
      {
        q: "HR-menedjerlar nomzodlarni suhbatdan o'tkazishda eng ko'p e'tibor beradigan 'Kompetentlik' sohasi qaysi?",
        options: [
          "Faqat diplom ballari.",
          "Ijtimoiy ko'nikmalar (Soft skills) va hissiy intellekt.",
          "Nomzodning kiyimi brendi.",
          "Nomzodning turar joyi.",
        ],
        correct: 1,
      },
      {
        q: "Nizolarni tahlil qilishdagi STAR texnikasida 'S' (Situation) bosqichi vazifasi nima?",
        options: [
          "Yechimni taklif qilish.",
          "Muammoli vaziyatni va kontekstni aniq ta'riflab berish.",
          "Natijani baholash.",
          "Boshqalarni ayblash.",
        ],
        correct: 1,
      },
      {
        q: "STAR texnikasidagi 'T' (Task) harfi nimani anglatadi?",
        options: [
          "Vaqtni o'lchash (Time).",
          "Oldinga qo'yilgan aniq vazifa yoki maqsad.",
          "Choy ichish (Tea).",
          "Suhbatdoshni tinglash.",
        ],
        correct: 1,
      },
      {
        q: "STAR texnikasining 'A' (Action) bosqichida nima yoritiladi?",
        options: [
          "Boshqalarning xatosi.",
          "Muammoni hal qilish uchun shaxsan amalga oshirilgan aniq harakatlar.",
          "Faqatgina reja.",
          "Hujjatlar ro'yxati.",
        ],
        correct: 1,
      },
      {
        q: "STAR texnikasidagi 'R' (Result) bosqichining maqsadi nima?",
        options: [
          "Harakatlar natijasida erishilgan ijobiy samara va xulosalarni ko'rsatish.",
          "Yangi nizo boshlash.",
          "Vaziyatdan qochish.",
          "Hech nima qilmaslik.",
        ],
        correct: 0,
      },
      {
        q: "Muzokaralar (Negotiations) jarayonining klassik bosqichlari to'g'ri tartibda berilgan qatorni toping:",
        options: [
          "Kelishuv → Tayyorgarlik → Bahs.",
          "Tayyorgarlik → Vaziyat tahlili → Takliflar ishlab chiqish → Kelishuvga erishish.",
          "Faqat uchrashuv va shartnoma.",
          "Suhbat → Choyxo'rlik → Qaror.",
        ],
        correct: 1,
      },
      {
        q: "Muzokara jarayonini samarali tashkil etishda qo'llaniladigan yordamchi vositalar (aksessuarlar) nimalardan iborat?",
        options: [
          "Faqat oziq-ovqatlar.",
          "Texnik vositalar, qaydnomalar, vizual materiallar va qoralamalar.",
          "Faqat mobil telefon.",
          "Hech qanday vosita kerak emas.",
        ],
        correct: 1,
      },
      {
        q: "Psixofiziologik nuqtai nazardan, eng muhim va murakkab uchrashuvlarni kunning qaysi vaqtiga belgilash tavsiya etiladi?",
        options: [
          "Kechki payt, hamma charchaganda.",
          "Erta tongda, miya faoliyati intellektual pik (cho'qqi) holatida bo'lganda.",
          "Tushlik vaqtida.",
          "Yarim tunda.",
        ],
        correct: 1,
      },
      {
        q: "Amerikalik muzokarachilarga xos bo'lgan muloqot uslubini aniqlang:",
        options: [
          "O'ta yopiqlik va sirli gapirish.",
          "To'g'ridan-to'g'ri, ochiq, pragmatik va vaqtni qadrlovchi aloqa.",
          "Faqat imo-ishoralar bilan gapirish.",
          "Uzoq vaqt davomida qaror qabul qilmaslik.",
        ],
        correct: 1,
      },
      {
        q: "Professional imijni saqlash maqsadida matbuot va OAV bilan muloqotga kimlar eng ko'p e'tibor qaratishadi?",
        options: [
          "Faqat talabalar.",
          "Yuqori martabali siyosatchilar, jamoat arboblari va yirik kompaniya rahbarlari.",
          "Faqat texnik xodimlar.",
          "Hech kim e'tibor bermaydi.",
        ],
        correct: 1,
      },
      {
        q: "Nemis muzokarachilarining professional portretiga xos bo'lgan eng kuchli sifat qaysi?",
        options: [
          "Hissiyotga beriluvchanlik.",
          "Temir intizom, aniqlik, mantiqiylik va punktuallik.",
          "Vaqtga beparvolik.",
          "Hazilkashlik.",
        ],
        correct: 1,
      },
      {
        q: "Nemis muzokarachilari amerikaliklardan farqli o'laroq, muzokaraning qaysi jihatiga ko'p vaqt ajratishadi?",
        options: [
          "Faqat tanishishga.",
          "Tafsilotlarni (detallarni) chuqur tahlil qilish va har bir bandni mantiqiy asoslashga.",
          "Siyosiy yangiliklarni muhokama qilishga.",
          "Uzoq ovqatlanishga.",
        ],
        correct: 1,
      },
      {
        q: "Qaysi davlat vakillari o'z milliy g'ururi va tiliga bo'lgan hurmati tufayli muzokaralarni ko'pincha o'z ona tilida olib borishni afzal ko'radilar?",
        options: [
          "Faqat inglizlar.",
          "Nemislar (Germaniya vakillari).",
          "Amerikaliklar.",
          "Hindistonliklar.",
        ],
        correct: 1,
      },
      {
        q: "Yapon muzokara madaniyatida 'Yo'q' so'zining kam ishlatilishi nimadan dalolat beradi?",
        options: [
          "Ularning hamma narsaga rozi ekanligidan.",
          "Xushmuomalalikni saqlash va suhbatdoshni to'g'ridan-to'g'ri rad etib, ko'nglini og'ritmaslikka intilishdan.",
          "Tilni yaxshi bilmaslikdan.",
          "Faqat 'Ha' deb javob berish majburiyatidan.",
        ],
        correct: 1,
      },
      {
        q: "Yaponlar bilan muzokara olib borishda qaysi jihatga tayyor bo'lish kerak?",
        options: [
          "Juda tez qaror qabul qilinishiga.",
          "Muzokaralarning uzoq davom etishiga va ochiq tanqiddan qochishga.",
          "Muloqotning juda qo'polligiga.",
          "Hamma narsa 5 minutda bitishiga.",
        ],
        correct: 1,
      },
      {
        q: "Nutq madaniyatida 'Varvarizmlar' tushunchasi nimani anglatadi?",
        options: [
          "Chiroyli o'xshatishlar.",
          "O'z ona tilida ekvivalenti bo'la turib, boshqa tillardan o'rinsiz kiritilgan va til sofligini buzuvchi so'zlar.",
          "Faqat qadimiy so'zlar.",
          "Shevadagi so'zlar.",
        ],
        correct: 1,
      },
    ]),
  },

  // topic12: {
  //   title: "12-Mavzu: FUQAROLIK JAMIYATI BO'YICHA TEST SAVOLLARI",
  //   questions: [
  //     {
  //       q: "Fuqarolik jamiyati tushunchasining eng to'liq ta'rifi qaysi javobda berilgan?",
  //       options: [
  //         "Davlat organlari tomonidan boshqariladigan ijtimoiy tashkilotlar yig'indisi.",
  //         "Davlatdan mustaqil ravishda faoliyat yurituvchi, o'z manfaatlari va erkinliklarini himoya qiluvchi ijtimoiy birliklar majmui.",
  //         "Faqatgina tadbirkorlar va mulkdorlar qatlamidan iborat bo'lgan jamiyat.",
  //         "Saylov huquqiga ega bo'lgan barcha fuqarolarning siyosiy birlashmasi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyati tuzilmasi nechta asosiy tizimdan iborat?",
  //       options: ["2 ta.", "3 ta.", "4 ta.", "5 ta."],
  //       correct: 2,
  //     },
  //     {
  //       q: "Ijtimoiy tizimning birinchi bloki qaysi institutni o'z ichiga oladi?",
  //       options: [
  //         "Siyosiy partiyalarni.",
  //         "Oila institutini.",
  //         "Ommaviy axborot vositalarini.",
  //         "Diniy muassasalarni.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Iqtisodiy tizimning birlamchi qatlami (poydevori) nima hisoblanadi?",
  //       options: [
  //         "Davlat byudjeti.",
  //         "Mulk munosabatlari (xususiy mulk).",
  //         "Xalqaro kreditlar.",
  //         "Soliq imtiyozlari.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Siyosiy tizimning fuqarolik jamiyatidagi mohiyatli qatlamini nima tashkil etadi?",
  //       options: [
  //         "Madaniy merosni saqlash.",
  //         "Hokimiyatga oid munosabatlar va siyosiy pluralizm.",
  //         "Faqatgina ko'cha namoyishlari.",
  //         "Xorijiy investitsiyalarni jalb qilish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Ma'naviy-madaniy tizim tarkibiga quyidagilarning qaysi biri kirmaydi?",
  //       options: [
  //         "Ta'lim va fan.",
  //         "Madaniyat va san'at.",
  //         "Din va diniy muassasalar.",
  //         "Davlat bojxona xizmati.",
  //       ],
  //       correct: 3,
  //     },
  //     {
  //       q: "Fuqarolik jamiyatining nechta asosiy huquqiy instituti mavjud?",
  //       options: ["4 ta.", "5 ta.", "6 ta.", "8 ta."],
  //       correct: 2,
  //     },
  //     {
  //       q: "Fuqarolik jamiyatining asosiy huquqiy institutlariga nimalar kiradi?",
  //       options: [
  //         "Shaxsiy mulk, mehnat, korporatsiyalar, mahalliy o'zini o'zi boshqarish, oila va fuqarolar birlashmalari.",
  //         "Politsiya, sud, prokuratura va armiya.",
  //         "Vazirliklar, davlat qo'mitalari va agentliklar.",
  //         "Faqatgina xalqaro nodavlat tashkilotlar.",
  //       ],
  //       correct: 0,
  //     },
  //     {
  //       q: "Nodavlat notijorat tashkilotlari (NNT) ning asosiy maqsadi nima?",
  //       options: [
  //         "Siyosiy hokimiyatni egallash.",
  //         "Jamiyatda erkinlikni ta'minlash va ijtimoiy muammolarni ixtiyoriy hal etish.",
  //         "Tadbirkorlik orqali katta foyda olish.",
  //         "Davlat qonunlarini bekor qilish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Iqtisodiy sohada fuqarolik jamiyatining asosiy tamoyili nima?",
  //       options: [
  //         "Hamma mulkning davlat tasarrufida bo'lishi.",
  //         "Iqtisodiy erkinlik va mulk shakllarining xilma-xilligi.",
  //         "Faqatgina qishloq xo'jaligini rivojlantirish.",
  //         "Narxlarni qat'iy davlat tomonidan belgilanishi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyatida shaxsning holati qanday bo'lishi kerak?",
  //       options: [
  //         "Davlatga to'liq bo'ysunuvchi tobe shaxs.",
  //         "O'z huquqlarini anglagan, erkin va mas'uliyatli sub'ekt.",
  //         "Faqatgina saylov paytida faollashadigan fuqaro.",
  //         "Siyosatdan butunlay uzoqlashgan shaxs.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyatining shakllanishi uchun eng muhim siyosiy shart nima?",
  //       options: [
  //         "Yagona mafkuraning hukmronligi.",
  //         "Demokratik siyosiy rejim va huquqiy davlat.",
  //         "Hokimiyatning bir qo'lda to'planishi.",
  //         "Diniy tashkilotlarning davlatni boshqarishi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Axborot tizimining fuqarolik jamiyatidagi roli nimadan iborat?",
  //       options: [
  //         "Faqatgina davlat targ'ibotini yuritish.",
  //         "Erkin axborot almashinuvi va jamoatchilik fikrini shakllantirish.",
  //         "Internet tarmoqlarini butunlay yopib qo'yish.",
  //         "Senzura orqali yangiliklarni saralash.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Mahalliy o'zini o'zi boshqarish organlari (masalan, Mahalla) qaysi tizimga kiradi?",
  //       options: [
  //         "Markaziy davlat apparatiga.",
  //         "Fuqarolik jamiyati institutlariga.",
  //         "Faqatgina sud tizimiga.",
  //         "Xalqaro diplomatik korpusga.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyati va davlat o'rtasidagi bog'liqlik qanday bo'lishi lozim?",
  //       options: [
  //         "Davlat jamiyat ustidan cheksiz nazorat o'rnatishi kerak.",
  //         "Ular o'zaro hamkorlik va 'tiyib turish' mexanizmi asosida harakat qilishi kerak.",
  //         "Fuqarolik jamiyati davlatni butunlay almashtirishi kerak.",
  //         "Ular bir-biri bilan hech qanday aloqada bo'lmasligi kerak.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyati rivojlanish darajasining asosiy ko'rsatkichi nima?",
  //       options: [
  //         "Davlat xizmatchilarining soni.",
  //         "Inson huquqlarining amaldagi himoyalanganligi va ijtimoiy faollik.",
  //         "Yirik sanoat korxonalarining miqdori.",
  //         "Harbiy qudratning yuqoriligi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Pluralizm tushunchasi fuqarolik jamiyatida nimani anglatadi?",
  //       options: [
  //         "Yagona fikrga hamma majburiy qo'shilishi.",
  //         "Fikrlar, qarashlar va tashkilotlarning xilma-xilligi.",
  //         "Siyosiy partiyalarning taqiqlanishi.",
  //         "Iqtisodiy inqiroz holati.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Fuqarolik jamiyatining ma'naviy asosi nima?",
  //       options: [
  //         "Diniy aqidaparastlik.",
  //         "Umuminsoniy qadriyatlar, insonparvarlik va tolerantlik (bag'rikenglik).",
  //         "Faqatgina milliy ayirmachilik g'oyalari.",
  //         "Hamma uchun majburiy bo'lgan yagona madaniyat.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "O'zbekistonda fuqarolik jamiyatini rivojlantirishning huquqiy asosi qaysi hujjatda mustahkamlangan?",
  //       options: [
  //         "Faqatgina Soliq kodeksida.",
  //         "Konstitutsiya va tegishli qonunlarda.",
  //         "Xalqaro banklarning nizomlarida.",
  //         "Mehnat shartnomalarida.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Ijtimoiy nazorat funksiyasini kimlar amalga oshiradi?",
  //       options: [
  //         "Faqat prokuratura organlari.",
  //         "NNTlar, OAV va faol fuqarolar.",
  //         "Faqatgina harbiy tuzilmalar.",
  //         "Chet el razvedka xizmatlari.",
  //       ],
  //       correct: 1,
  //     },
  //   ],
  // },
  // topic13: {
  //   title:
  //     "13-Mavzu: DAVLAT, JAMIYAT VA HUQUQNING O'ZARO MUNOSABATI BO'YICHA TEST SAVOLLARI",
  //   questions: [
  //     {
  //       q: "Jamiyat, davlat va huquq o'rtasidagi munosabatlarning mohiyati qaysi javobda to'g'ri ifodalangan?",
  //       options: [
  //         "Ular bir-biriga mutlaqo bog'liq bo'lmagan alohida hodisalardir.",
  //         "Ular bir-biri bilan uzviy bog'liq, ammo nisbatan mustaqil va bir-biriga ta'sir o'tkazuvchi tizimlardir.",
  //         "Huquq faqat jamiyatga, davlat esa faqat siyosatga tegishli tushunchalardir.",
  //         "Davlat jamiyatni to'liq qamrab oladi va undan tashqarida jamiyat mavjud emas.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "O'zbekiston Respublikasi Konstitutsiyasiga ko'ra, manfaatlar ustuvorligi qaysi ketma-ketlikda belgilangan?",
  //       options: [
  //         "Davlat -> Jamiyat -> Shaxs.",
  //         "Jamiyat -> Shaxs -> Davlat.",
  //         "Shaxs -> Jamiyat -> Davlat.",
  //         "Davlat -> Shaxs -> Jamiyat.",
  //       ],
  //       correct: 2,
  //     },
  //     {
  //       q: "Jamiyat va davlatning paydo bo'lish vaqti haqida qaysi fikr to'g'ri?",
  //       options: [
  //         "Davlat jamiyatdan oldin shakllangan.",
  //         "Jamiyat davlatdan ancha oldin shakllangan.",
  //         "Ular bir kunda, shartnoma asosida paydo bo'lgan.",
  //         "Avval huquq, keyin davlat, eng oxirida jamiyat paydo bo'lgan.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqning jamiyatdagi asosiy vazifasi (funksiyasi) nimadan iborat?",
  //       options: [
  //         "Faqatgina jazolash va qo'rqitish.",
  //         "Ijtimoiy munosabatlarni tartibga solish, himoya qilish va adolatni qaror toptirish.",
  //         "Davlat organlari uchun xarajatlar smetasini tuzish.",
  //         "Siyosiy partiyalar o'rtasida raqobatni yo'qotish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Etatistik yondashuvga ko'ra, davlat va huquq munosabati qanday talqin qilinadi?",
  //       options: [
  //         "Huquq davlatdan ustun turadi.",
  //         "Davlat huquqdan ustun turadi va uni o'zi yaratadi.",
  //         "Davlat va huquq bir-biridan mustaqil rivojlanadi.",
  //         "Huquq faqat xalq irodasi bilan yaratiladi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Liberal yondashuvda davlat va huquq munosabati qanday?",
  //       options: [
  //         "Davlat huquqni cheklaydi.",
  //         "Huquq davlatdan ustun turadi va davlat hokimiyatini cheklaydi.",
  //         "Huquq faqat jinoyatchilarga nisbatan qo'llaniladi.",
  //         "Davlat huquqdan butunlay voz kechadi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Davlatning huquqqa ta'siri nimada namoyon bo'ladi?",
  //       options: [
  //         "Huquq normalarini qabul qilish (legallashtirish) va ularning ijrosini ta'minlashda.",
  //         "Faqatgina xalqaro huquq normalarini inkor etishda.",
  //         "Huquqni faqat og'zaki buyruqlar orqali amalga oshirishda.",
  //         "Sudyalarning shaxsiy fikrini qonunga aylantirishda.",
  //       ],
  //       correct: 0,
  //     },
  //     {
  //       q: "Huquqning davlatga ta'siri qanday ifodalanadi?",
  //       options: [
  //         "Davlatga cheksiz vakolatlar berish orqali.",
  //         "Davlat faoliyatini qonuniy asosga solish va hokimiyatni tiyib turish orqali.",
  //         "Davlatni butunlay tugatish orqali.",
  //         "Faqat soliq yig'ish tartibini belgilash orqali.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqqa necha xil asosiy yondashuv mavjud?",
  //       options: ["2 ta.", "3 ta.", "4 ta.", "5 ta."],
  //       correct: 1,
  //     },
  //     {
  //       q: "Dualistik yondashuvga ko'ra, davlat va huquqning aloqasi qanday?",
  //       options: [
  //         "Ular bir-biriga qarama-qarshi kuchlardir.",
  //         "Ular bir-birisiz mavjud bo'la olmaydigan, o'zaro bog'liq hodisalardir.",
  //         "Huquq faqat qog'ozda, davlat esa faqat amalda mavjud.",
  //         "Ularning o'rtasida hech qanday munosabat yo'q.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Jamiyatning ijtimoiy asosi davlat uchun nimani anglatadi?",
  //       options: [
  //         "Faqat aholi sonini.",
  //         "Davlatning ijtimoiy guruhlar, sinflar va qatlamlar bilan aloqasini.",
  //         "Hamma odamlarning bir xil kiyinishini.",
  //         "Davlatning barcha korxonalarga egalik qilishini.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqning tartibga solish funksiyasi nima?",
  //       options: [
  //         "Faqat qamoqxonalar qurish.",
  //         "Ijtimoiy munosabatlarni qonuniy yo'nalishga solish va rivojlantirish.",
  //         "Odamlarning fikrlashini nazorat qilish.",
  //         "Siyosiy chiqishlarni taqiqlash.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquq va axloqning o'xshash jihati nimada?",
  //       options: [
  //         "Ikkalasi ham davlat tomonidan majburiy ijro etiladi.",
  //         "Ikkalasi ham ijtimoiy xulq-atvor me'yorlari hisoblanadi.",
  //         "Ikkalasi ham faqat yozma shaklda bo'ladi.",
  //         "Ikkalasi ham bir vaqtda - insoniyat paydo bo'lishi bilan vujudga kelgan.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqiy davlatning asosiy belgisi nima?",
  //       options: [
  //         "Qurolli kuchlarning ko'pligi.",
  //         "Qonun ustuvorligi va inson huquqlarining kafolatlanishi.",
  //         "Faqat bitta siyosiy partiyaning mavjudligi.",
  //         "Iqtisodiyotning faqat davlat tomonidan boshqarilishi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqning gumanistik funksiyasi nima?",
  //       options: [
  //         "Davlatning tashqi aloqalarini yaxshilash.",
  //         "Inson qadri, erkinligi va huquqlarini oliy qadriyat deb bilish.",
  //         "Faqat xayriya fondlarini tashkil etish.",
  //         "Jinoyatchilarni afv etishni taqiqlash.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Siyosiy tizimda huquq qanday rol o'ynaydi?",
  //       options: [
  //         "Siyosiy hokimiyatni amalga oshirishning huquqiy asosi bo'lib xizmat qiladi.",
  //         "Faqat saylov byulletenlarini chop etishda qo'llaniladi.",
  //         "Siyosiy partiyalar faoliyatini butunlay to'xtatadi.",
  //         "Hokimiyatni faqat bitta shaxs qo'lida to'playdi.",
  //       ],
  //       correct: 0,
  //     },
  //     {
  //       q: "Davlat va jamiyat munosabatlarida 'ijtimoiy shartnoma' nazariyasi nimani ilgari suradi?",
  //       options: [
  //         "Davlat xudo tomonidan yaratilganini.",
  //         "Davlat odamlar o'rtasidagi kelishuv asosida, umumiy xavfsizlik uchun tuzilganini.",
  //         "Davlat faqat kuchli xalqlar tomonidan zaiflar ustidan o'rnatilishini.",
  //         "Davlat va jamiyat o'rtasida hech qanday aloqa yo'qligini.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquqiy ong nima?",
  //       options: [
  //         "Faqat sudyalarning bilimi.",
  //         "Odamlarning huquqqa, qonunlarga va adolatga bo'lgan qarashlari va his-tuyg'ulari.",
  //         "Qonunlarni yodlab olish qobiliyati.",
  //         "Davlatning rasmiy mafkurasi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Davlatning ijtimoiy yo'naltirilganligi nimani anglatadi?",
  //       options: [
  //         "Faqat boy qatlamni qo'llab-quvvatlashni.",
  //         "Inson munosib hayot kechirishi uchun sharoit yaratish va ijtimoiy himoyani ta'minlashni.",
  //         "Jamiyatdagi barcha tabaqalarni yo'qotishni.",
  //         "Hamma fuqarolarni bir xil ish bilan ta'minlashni.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Huquq va davlat o'rtasidagi o'zaro muvozanat buzilsa nima sodir bo'ladi?",
  //       options: [
  //         "Iqtisodiy yuksalish bo'ladi.",
  //         "Diktatura yoki anarxiya kelib chiqadi, inson huquqlari buziladi.",
  //         "Jamiyatda madaniyat rivojlanadi.",
  //         "Xalqaro hamkorlik kuchayadi.",
  //       ],
  //       correct: 1,
  //     },
  //   ],
  // },

  // topic14: {
  //   title:
  //     "14-Mavzu: GLOBALLAŞUV ŞAROITIDA DAVLATNING ROLI BO'YICHA TEST SAVOLLARI",
  //   questions: [
  //     {
  //       q: "Globallashuv tushunchasiga berilgan eng to'g'ri ta'rifni ko'rsating:",
  //       options: [
  //         "Faqatgina davlatlar o'rtasidagi harbiy ittifoqlarning kuchayishi.",
  //         "Iqtisodiy, siyosiy, madaniy va ijtimoiy jarayonlarning butun dunyo miqyosida o'zaro bog'lanishi va integratsiyalashuvi.",
  //         "Davlat chegaralarini butunlay yo'q qilib, yagona jahon hukumatini tuzish jarayoni.",
  //         "Faqatgina internet tarmog'ining dunyo bo'ylab kengayishi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv jarayoni davlat suverenitetiga qanday ta'sir ko'rsatadi?",
  //       options: [
  //         "Davlat suverenitetini yanada mustahkamlaydi va mutlaq qiladi.",
  //         "Iqtisodiy suverenitetning ma'lum ma'noda cheklanishi va xalqaro standartlarga moslashish zaruriyatini tug'diradi.",
  //         "Suverenitet tushunchasini butunlay bekor qiladi.",
  //         "Faqatgina orol davlatlarning suverenitetiga ta'sir qiladi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv sharoitida davlatning xavfsizlik funksiyasi qanday transformatsiyaga uchramoqda?",
  //       options: [
  //         "Faqatgina quruqlikdagi qo'shinlarni ko'paytirish bilan cheklanmoqda.",
  //         "An'anaviy harbiy xavfsizlikdan kompleks xavfsizlikka (kiberxavfsizlik, ekologik va iqtisodiy xavfsizlik) o'tilmoqda.",
  //         "Xavfsizlik funksiyasi butunlay xususiy kompaniyalarga topshirilmoqda.",
  //         "Davlat endi o'z xavfsizligi uchun javobgar emas.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Davlatning iqtisodiy funksiyasidagi o'zgarishlar nimada namoyon bo'ladi?",
  //       options: [
  //         "Barcha ishlab chiqarish korxonalarini davlat tasarrufiga qaytarishda.",
  //         "To'g'ridan-to'g'ri boshqaruvdan strategik tartibga solish va qulay investitsiya muhitini yaratishga o'tishda.",
  //         "Tashqi savdoni butunlay taqiqlashda.",
  //         "Faqatgina qog'oz pullarni muomaladan chiqarishda.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv sharoitida davlatning qaysi yangi funksiyalari paydo bo'lmoqda?",
  //       options: [
  //         "Faqatgina qishloq xo'jaligini nazorat qilish.",
  //         "Raqamli transformatsiya va intellektual mulkni himoya qilish.",
  //         "Aholi sonini majburiy kamaytirish.",
  //         "Yangi dinlarni yaratish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Xalqaro hamkorlikda 'multilateralizm' tamoyili nimani anglatadi?",
  //       options: [
  //         "Faqat bitta davlat bilan do'st bo'lish.",
  //         "Ko'p tomonlama hamkorlik va xalqaro tashkilotlar doirasida faol ishtirok etish.",
  //         "Barcha xalqaro shartnomalardan chiqib ketish.",
  //         "Hokimiyatning uchga bo'linishi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "O'zbekistonda keng qamrovli islohotlar strategiyasi qaysi yildan boshlab yangi bosqichga ko'tarildi?",
  //       options: ["2000-yil.", "2010-yil.", "2017-yil.", "2022-yil."],
  //       correct: 2,
  //     },
  //     {
  //       q: "Davlat boshqaruvida 'Elektron hukumat' tizimining joriy etilishi qaysi maqsadga xizmat qiladi?",
  //       options: [
  //         "Byurokratiyani oshirish va jarayonlarni qiyinlashtirish.",
  //         "Davlat xizmatlari ochiqligini ta'minlash, korrupsiyani kamaytirish va samaradorlikni oshirish.",
  //         "Faqatgina kompyuter savdosini rivojlantirish.",
  //         "Fuqarolarning shaxsiy hayotini pinhona kuzatish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Global muammolarga qarshi kurashda davlatning roli qaysi sohada yaqqol ko'rinadi?",
  //       options: [
  //         "Iqlim o'zgarishi, pandemiya va xalqaro terrorizmga qarshi birgalikda kurashishda.",
  //         "Faqatgina milliy bayramlarni nishonlashda.",
  //         "Soliq stavkalarini har kuni o'zgartirishda.",
  //         "Kosmosni yakka tartibda egallashda.",
  //       ],
  //       correct: 0,
  //     },
  //     {
  //       q: "Kelajakda davlatlar duch kelishi kutilayotgan 'texnologik ishsizlik' muammosi nima bilan bog'liq?",
  //       options: [
  //         "Odamlarning ishlashni xohlamasligi bilan.",
  //         "Ishlab chiqarishning avtomatlashuvi va sun'iy intellektning joriy etilishi bilan.",
  //         "Elektr energiyasining yetishmovchiligi bilan.",
  //         "Maktablarning yopilishi bilan.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv sharoitida davlatning ijtimoiy roli qanday o'zgaradi?",
  //       options: [
  //         "Ijtimoiy himoyadan butunlay voz kechiladi.",
  //         "Inson kapitalini rivojlantirish va ta'lim tizimini zamonaviy talablarga moslashtirish ustuvor bo'ladi.",
  //         "Faqatgina pensionerlarga yordam berish bilan cheklanadi.",
  //         "Davlat ijtimoiy sohani xususiy sektorga to'liq sotib yuboradi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Transmilliy korporatsiyalar (TMK) davlatga qanday ta'sir o'tkazishi mumkin?",
  //       options: [
  //         "Ular davlat qonunlariga mutlaqo daxl qila olmaydi.",
  //         "Davlatning iqtisodiy siyosatiga va bozor kon'yunkturasiga sezilarli ta'sir ko'rsatadi.",
  //         "TMKlar faqat xayriya bilan shug'ullanadi.",
  //         "Ular davlat byudjetini to'liq shakllantiradi.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuvda 'Raqamli tafovut' (Digital divide) muammosi nimani anglatadi?",
  //       options: [
  //         "Kompyuterlarning narxi oshishini.",
  //         "Axborot texnologiyalaridan foydalanish imkoniyati bor va yo'q davlatlar/qatlamlar o'rtasidagi farqni.",
  //         "Internet tezligining hamma joyda bir xilligini.",
  //         "Dasturchilarning ko'payib ketishini.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Davlatning strategik yo'nalishlarida 'innovatsiya' nima uchun muhim?",
  //       options: [
  //         "Faqatgina zamonaviy binolar qurish uchun.",
  //         "Global raqobatbardoshlikni oshirish va iqtisodiy o'sishni ta'minlash uchun.",
  //         "Eski qonunlarni saqlab qolish uchun.",
  //         "Chet eldan ko'p qarz olish uchun.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv sharoitida 'ochiq hukumat' tushunchasi nimani anglatadi?",
  //       options: [
  //         "Hukumat binolarining eshiklari har doim ochiq turishini.",
  //         "Davlat faoliyatining shaffofligi va fuqarolarning qarorlar qabul qilishda ishtiroki.",
  //         "Hukumat a'zolarining chet elda yashashini.",
  //         "Barcha davlat sirlarining internetga qo'yilishini.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Inson kapitaliga investitsiya kiritish nima?",
  //       options: [
  //         "Faqatgina aholiga naqd pul tarqatish.",
  //         "Ta'lim, sog'liqni saqlash va malaka oshirishga mablag' yo'naltirish.",
  //         "Odamlarni chet elga ishlashga yuborish.",
  //         "Yangi turar-joy binolarini qurish.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuvning madaniy sohaga ta'siri qanday?",
  //       options: [
  //         "Madaniyatlarning o'zaro boyishi yoki milliy o'ziga xoslikning yo'qolish xavfi (madaniy ekspansiya).",
  //         "Faqatgina milliy cholg'u asboblarining takomillashishi.",
  //         "Dunyo bo'ylab faqat bitta tilning qolishi.",
  //         "Madaniyatning iqtisodiyotdan butunlay ajralishi.",
  //       ],
  //       correct: 0,
  //     },
  //     {
  //       q: "Davlatning kiberxavfsizlik sohasidagi vazifasi nima?",
  //       options: [
  //         "Faqatgina antiviruslar sotish.",
  //         "Muhim axborot infratuzilmasini va fuqarolarning ma'lumotlarini kiberhujumlardan himoya qilish.",
  //         "Internetni butunlay o'chirib qo'yish.",
  //         "Faqatgina xorijiy saytlarni bloklash.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "Globallashuv sharoitida milliy davlatlar roli haqidagi 'giperglobalist' qarash nima deydi?",
  //       options: [
  //         "Davlatlar roli yanada oshadi.",
  //         "Milliy davlatlar o'z ahamiyatini yo'qotadi va 'bozor agenti'ga aylanadi.",
  //         "Davlatlar faqat urush bilan shug'ullanishi kerak.",
  //         "Davlatlar faqat ijtimoiy himoya bilan shug'ullanishi kerak.",
  //       ],
  //       correct: 1,
  //     },
  //     {
  //       q: "O'zbekistonning jahon hamjamiyatiga integratsiyalashuvidagi asosiy qadamlardan biri nima?",
  //       options: [
  //         "Boshqa davlatlar bilan aloqalarni uzish.",
  //         "Jahon Savdo Tashkilotiga (JST) a'zo bo'lish jarayonining jadallashishi.",
  //         "Faqatgina qo'shni davlatlar bilan chegaralarni yopish.",
  //         "Valyuta ayirboshlashni taqiqlash.",
  //       ],
  //       correct: 1,
  //     },
  //   ],
  // },
};
