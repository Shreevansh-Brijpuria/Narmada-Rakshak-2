/* ==========================================================================
   Project Narmada – Jabalpur's Lifeline
   Interactive Logic: Language Toggle, Ghat Tracker, Threat Cards,
   Digital Pledge & PNG Certificate Generator, Volunteer Modal & Slot Counter
   ========================================================================== */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------
  let currentLang = "en";
  let currentGhatKey = "gwarighat";
  let pledgeCount = 12400;
  let lastGeneratedPledge = null;

  const driveSlots = {
    "gwarighat-sun": 14,
    "bhedaghat-sat": 9,
    "tilwara-sun": 18,
  };

  // --------------------------------------------------------------------------
  // Bilingual Content Dictionary (English & Hindi)
  // --------------------------------------------------------------------------
  const i18n = {
    en: {
      "nav.city": "Jabalpur",
      "nav.crisis": "The Crisis",
      "nav.ghats": "Jabalpur Ghats",
      "nav.help": "How You Can Help",
      "nav.drives": "Upcoming Drives",
      "nav.pledge": "Take the Pledge",

      "hero.badge": "Citizen-Led River Conservation · Jabalpur, MP",
      "hero.headline": "Maa Narmada Sustains Jabalpur. Now It’s Our Turn to Protect Her.",
      "hero.subheadline":
        "A citizen-led movement uniting Jabalpur's youth, families, and devotees to keep our ghats plastic-free, pollution-free, and thriving.",
      "hero.ctaPledge": "Take the Narmada Pledge",
      "hero.ctaDrive": "Join Weekend Ghat Drive",

      "stats.pledged": "Citizens Pledged",
      "stats.tons": "Tons",
      "stats.plastic": "Plastic Cleared",
      "stats.ghats": "Ghats Adopted",
      "stats.drives": "Clean-Up Drives",

      "crisis.eyebrow": "The Crisis",
      "crisis.title": "Why Jabalpur Needs to Act Now",
      "crisis.subtitle":
        "From morning water supply to sacred evening Aarti, Jabalpur breathes with Maa Narmada. Understanding the three biggest threats at our ghats is the first step toward lasting change.",
      "crisis.c1Title": "Single-Use Plastics at Ghats",
      "crisis.c1Desc": "Polythene bags, wrappers, and cups left behind after picnics and daily visits.",
      "crisis.c1Stat": "High impact during weekends & Amavasya",
      "crisis.c1Detail":
        "Thin carry bags and disposable thermocol cups blow directly into the river current, breaking into microplastics that enter Jabalpur's drinking water intake and choke fish habitats.",
      "crisis.c2Title": "Non-Biodegradable Worship Waste",
      "crisis.c2Desc":
        "Synthetic flowers, plaster-of-Paris (PoP) idols, and plastic packets immersed during festivals.",
      "crisis.c2Stat": "Spikes post Ganeshotsav & Navratri",
      "crisis.c2Detail":
        "Chemical paints with heavy metals and non-dissolving PoP settle on the riverbed, depleting dissolved oxygen, while polythene-wrapped offerings stay trapped along ghat steps.",
      "crisis.c3Title": "Untreated Runoff & Litter",
      "crisis.c3Desc": "Drain waste and soap/detergent washing near riverbanks harming aquatic life.",
      "crisis.c3Stat": "Continuous riverbank stressor",
      "crisis.c3Detail":
        "Phosphate-rich detergents and open nullah runoff trigger algal blooms in calmer stretches of the Narmada, suffocating native mahseer and freshwater turtles.",
      "crisis.inspect": "Explore Jabalpur Impact",

      "ghats.eyebrow": "Know Your Ghats",
      "ghats.title": "Interactive Jabalpur Ghat Tracker",
      "ghats.subtitle":
        "Every stretch of the Narmada around Jabalpur has a unique heritage and distinct environmental pressure. Select a river spot below to inspect its local reality.",
      "ghats.t1Tag": "Sacred Aarti Hub",
      "ghats.t2Tag": "Marble Gorge",
      "ghats.t3Tag": "Historic Freedom Site",
      "ghats.t4Tag": "Geo-Heritage Bank",
      "ghats.t5Tag": "Lifeline Reservoir",
      "ghats.sigLabel": "Cultural & Ecological Significance",
      "ghats.chalLabel": "Primary Pollution Challenge",
      "ghats.tipLabel": "Local Citizen Action Tip",
      "ghats.volunteerBtn": "Volunteer at this Ghat",

      "guide.eyebrow": "How You Can Help",
      "guide.title": "Do's & Don'ts at the River",
      "guide.subtitle":
        "Small, mindful choices by every Jabalpur family protect kilometers of river water. Keep these simple habits on every ghat visit.",
      "guide.doTitle": "What To Do (Narmada Rakshak Habits)",
      "guide.doSub": "Mindful reverence that keeps the water pure",
      "guide.d1Title": "Use clay / eco-friendly idols",
      "guide.d1Desc":
        "Choose unpainted river-clay (shadu mitti) idols and perform symbolic home immersion whenever possible.",
      "guide.d2Title": "Carry a cloth bag for prasad",
      "guide.d2Desc": "Refuse thin polythene bags from vendors; bring reusable cloth thailis and steel bottles.",
      "guide.d3Title": "Use designated Nirmalya Kalash bins",
      "guide.d3Desc":
        "Deposit flowers, leaves, and puja offerings into Nirmalya Kalash bins so they are turned into organic compost.",
      "guide.d4Title": "Float biodegradable leaf diyas only",
      "guide.d4Desc": "Pick sun-dried clay or sal-leaf diyas without plastic bases, foil, or synthetic thermocol.",
      "guide.d5Title": "Pack out every picnic wrapper",
      "guide.d5Desc":
        "Leave Bhedaghat, Tilwara, and Bargi cleaner than you found them by taking all snack trash home.",
      "guide.dontTitle": "What To Avoid (Harmful Practices)",
      "guide.dontSub": "Habits that silently choke our river ecosystem",
      "guide.n1Title": "Never immerse PoP or chemical-painted idols",
      "guide.n1Desc":
        "Plaster of Paris does not dissolve easily and leaches toxic lead and chromium into the water.",
      "guide.n2Title": "Don't throw plastic-wrapped offerings in water",
      "guide.n2Desc": "Even sacred items trapped inside polythene packets pollute the stream for decades.",
      "guide.n3Title": "Avoid soap, shampoo & detergent on ghats",
      "guide.n3Desc":
        "Chemical lather and laundry runoff directly into the river harms fish and degrades water quality.",
      "guide.n4Title": "Don't use single-use cups or thermocol plates",
      "guide.n4Desc":
        "Avoid disposable cups for chai, water, or bhandaras near ghat steps; switch to kulhads or steel.",
      "guide.n5Title": "Never burn trash or dump debris on riverbanks",
      "guide.n5Desc": "Ash and half-burnt plastic wash straight into the Narmada with the first monsoon shower.",

      "pledge.eyebrow": "Digital Narmada Pledge",
      "pledge.title": "Become a Jabalpur Narmada Rakshak",
      "pledge.subtitle":
        "Stand with thousands of fellow Jabalpurians. Sign the citizen pledge below to generate your official digital certificate and add your name to the wall.",
      "pledge.signedSoFar": "citizens have pledged so far",
      "pledge.oathText":
        "“I pledge to protect Maa Narmada — Jabalpur's sacred lifeline. I will keep our ghats free of single-use plastics, use eco-friendly worship materials, dispose of offerings responsibly, and inspire my family and neighborhood to keep her waters pure.”",
      "pledge.nameLabel": "Your Full Name",
      "pledge.localityLabel": "Jabalpur Locality / Neighborhood",
      "pledge.localityPlaceholder": "Select your Jabalpur locality",
      "pledge.localityOtherOption": "Other Jabalpur Address...",
      "pledge.customLocalityLabel": "Enter Your Colony / Address in Jabalpur",
      "pledge.checkboxLabel":
        "I solemnly commit to keeping Maa Narmada and Jabalpur's ghats plastic-free and pollution-free.",
      "pledge.submitBtn": "Sign Pledge & Generate Certificate",
      "pledge.wallTitle": "Recent Narmada Rakshaks",
      "pledge.wallSub": "Live Jabalpur Citizens",

      "cert.kicker": "CERTIFICATE OF CITIZEN COMMITMENT",
      "cert.heading": "Jabalpur Narmada Rakshak",
      "cert.presented": "Proudly awarded to",
      "cert.residentOf": "Proud Resident of",
      "cert.body":
        "For pledging to safeguard Maa Narmada by refusing single-use plastics at ghats, practicing eco-friendly worship, and championing clean riverbanks across Jabalpur.",
      "cert.dateLabel": "Date Pledged",
      "cert.movementLabel": "Citizen Collective",
      "cert.downloadBtn": "Download Certificate (PNG)",
      "cert.shareBtn": "Share Pledge",
      "cert.helperDefault":
        "Fill in your name and Jabalpur locality on the left to unlock your personalized PNG certificate.",
      "cert.helperReady":
        "Your Narmada Rakshak certificate is ready! Download it as a PNG or share your commitment.",

      "drives.eyebrow": "Ground Action",
      "drives.title": "Upcoming Ghat Clean-Up Drives & Events",
      "drives.subtitle":
        "Bring comfortable shoes and a reusable water bottle — gloves, biodegradable collection sacks, and morning refreshments are provided on-site.",
      "drives.slotsLeft": "slots left",
      "drives.d1Title": "Gwarighat Sunrise Shramdaan",
      "drives.d1Desc":
        "Focus on removing trapped polythene from stone steps, sorting Nirmalya flower bins, and distributing cloth bags to morning devotees.",
      "drives.d2Title": "Bhedaghat Marble Gorge Plastic Sweep",
      "drives.d2Desc":
        "Clearing tourist snack wrappers and bottles from marble crevices before the winter holiday crowd peaks.",
      "drives.d3Title": "Tilwara & Lamhetaghat Bank Restoration",
      "drives.d3Desc":
        "Joint cleanup of picnic litter and installation of bamboo awareness signboards along the heritage riverbank.",
      "drives.registerBtn": "Register as Volunteer",

      "footer.mission":
        "Our mission is to awaken civic pride and river stewardship across every ward of Jabalpur—protecting Maa Narmada from plastics, worship waste, and untreated runoff through citizen action.",
      "footer.helplineTitle": "Jabalpur River Dumping Helplines",
      "footer.helplineNote":
        "Spot illegal waste dumping or drain discharge near a ghat? Snap a geotagged photo and report immediately.",
      "footer.linksTitle": "Quick Links",
      "footer.love": "Made with love for Jabalpur & Maa Narmada",

      "modal.eyebrow": "Weekend Ghat Shramdaan",
      "modal.title": "Register as a Ghat Volunteer",
      "modal.subtitle":
        "Join fellow Jabalpur citizens this weekend. We provide reusable gloves, jute collection bags, and drinking water.",
      "modal.nameLabel": "Full Name",
      "modal.phoneLabel": "WhatsApp / Mobile Number",
      "modal.localityLabel": "Locality",
      "modal.driveLabel": "Select Clean-Up Drive",
      "modal.groupLabel": "Joining As",
      "modal.submitBtn": "Confirm Volunteer Registration",
      "modal.successTitle": "You’re Registered, Narmada Rakshak!",
      "modal.doneBtn": "Done",
    },

    hi: {
      "nav.city": "जबलपुर",
      "nav.crisis": "संकट",
      "nav.ghats": "जबलपुर के घाट",
      "nav.help": "आप कैसे मदद करें",
      "nav.drives": "आगामी अभियान",
      "nav.pledge": "संकल्प लें",

      "hero.badge": "नागरिक-नेतृत्व नदी संरक्षण अभियान · जबलपुर, म.प्र.",
      "hero.headline": "माँ नर्मदा जबलपुर को जीवन देती हैं। अब हमारी बारी है उनकी रक्षा करने की।",
      "hero.subheadline":
        "जबलपुर के युवाओं, परिवारों और श्रद्धालुओं को एकजुट करने वाला जन-आंदोलन, ताकि हमारे घाट प्लास्टिक-मुक्त, प्रदूषण-मुक्त और निर्मल रहें।",
      "hero.ctaPledge": "नर्मदा रक्षा संकल्प लें",
      "hero.ctaDrive": "सप्ताहांत घाट अभियान से जुड़ें",

      "stats.pledged": "नागरिकों ने संकल्प लिया",
      "stats.tons": "टन",
      "stats.plastic": "प्लास्टिक हटाया गया",
      "stats.ghats": "घाट गोद लिए गए",
      "stats.drives": "स्वच्छता अभियान",

      "crisis.eyebrow": "वर्तमान संकट",
      "crisis.title": "जबलपुर को अभी कदम क्यों उठाना होगा",
      "crisis.subtitle":
        "सुबह के पेयजल से लेकर संध्या आरती तक, जबलपुर की धड़कन माँ नर्मदा से जुड़ी है। घाटों के तीन प्रमुख खतरों को समझना ही समाधान की पहली सीढ़ी है।",
      "crisis.c1Title": "घाटों पर सिंगल-यूज़ प्लास्टिक",
      "crisis.c1Desc": "पिकनिक और दैनिक आगमन के बाद छोड़ी गई पॉलीथिन थैलियाँ, रैपर और डिस्पोजेबल कप।",
      "crisis.c1Stat": "सप्ताहांत व अमावस्या पर सर्वाधिक असर",
      "crisis.c1Detail":
        "पतली पन्नियाँ और थर्मोकोल कप सीधे नदी की धारा में बह जाते हैं, जो माइक्रोप्लास्टिक बनकर जबलपुर के पेयजल और जलीय जीवों के लिए खतरा बनते हैं।",
      "crisis.c2Title": "अजैव-अपघटनीय पूजन सामग्री",
      "crisis.c2Desc":
        "त्योहारों में विसर्जित कृत्रिम फूल, प्लास्टर ऑफ पेरिस (PoP) मूर्तियाँ और प्लास्टिक की थैलियाँ।",
      "crisis.c2Stat": "गणेशोत्सव और नवरात्रि के बाद वृद्धि",
      "crisis.c2Detail":
        "रासायनिक रंगों में मौजूद भारी धातुएँ और न घुलने वाला PoP नदी की तलहटी में जम जाता है, जिससे जल में ऑक्सीजन कम होती है।",
      "crisis.c3Title": "अनुपचारित नाले और साबुन-डिटर्जेंट",
      "crisis.c3Desc": "घाटों के पास नालों का गंदा पानी और साबुन/डिटर्जेंट का उपयोग जलीय जीवन को नुकसान पहुँचाता है।",
      "crisis.c3Stat": "नदी तट पर निरंतर दबाव",
      "crisis.c3Detail":
        "फॉस्फेट-युक्त डिटर्जेंट और नालों के प्रवाह से शांत जल में शैवाल पनपते हैं, जिससे महाशीर मछली और कछुओं का आवास प्रभावित होता है।",
      "crisis.inspect": "जबलपुर पर प्रभाव देखें",

      "ghats.eyebrow": "अपने घाटों को जानें",
      "ghats.title": "इंटरैक्टिव जबलपुर घाट ट्रैकर",
      "ghats.subtitle":
        "जबलपुर के आसपास माँ नर्मदा के हर तट की अपनी सांस्कृतिक पहचान और पर्यावरणीय चुनौती है। स्थानीय स्थिति जानने के लिए नीचे घाट चुनें।",
      "ghats.t1Tag": "पावन आरती केंद्र",
      "ghats.t2Tag": "संगमरमर वादी",
      "ghats.t3Tag": "ऐतिहासिक स्वतंत्रता स्थल",
      "ghats.t4Tag": "भू-विरासत तट",
      "ghats.t5Tag": "जीवनरेखा जलाशय",
      "ghats.sigLabel": "सांस्कृतिक एवं पारिस्थितिक महत्व",
      "ghats.chalLabel": "प्रमुख प्रदूषण चुनौती",
      "ghats.tipLabel": "नागरिकों के लिए स्थानीय सुझाव",
      "ghats.volunteerBtn": "इस घाट पर श्रमदान करें",

      "guide.eyebrow": "आप कैसे मदद करें",
      "guide.title": "नदी तट पर क्या करें और क्या न करें",
      "guide.subtitle":
        "जबलपुर के हर परिवार के छोटे और जागरूक कदम किलोमीटरों लंबी जलधारा की रक्षा कर सकते हैं।",
      "guide.doTitle": "क्या करें (नर्मदा रक्षक आदतें)",
      "guide.doSub": "श्रद्धा जो जल को निर्मल बनाए रखे",
      "guide.d1Title": "मिट्टी की इको-फ्रेंडली मूर्तियाँ अपनाएँ",
      "guide.d1Desc": "बिना रासायनिक रंग वाली मिट्टी की मूर्ति चुनें और संभव हो तो घर पर प्रतीकात्मक विसर्जन करें।",
      "guide.d2Title": "प्रसाद के लिए कपड़े का थैला साथ रखें",
      "guide.d2Desc": "दुकानों से पतली पॉलीथिन लेने से मना करें; अपना कपड़े का थैला और स्टील की बोतल लाएँ।",
      "guide.d3Title": "निर्माल्य कलश का ही उपयोग करें",
      "guide.d3Desc": "फूल, बेलपत्र और पूजन सामग्री को निर्माल्य कलश में डालें ताकि उनसे जैविक खाद बन सके।",
      "guide.d4Title": "केवल मिट्टी या पत्ते के दोने के दीप प्रवाहित करें",
      "guide.d4Desc": "प्लास्टिक बेस, फॉइल या थर्मोकोल रहित शुद्ध मिट्टी व पत्तों के दीये चुनें।",
      "guide.d5Title": "पिकनिक का सारा कचरा वापस साथ ले जाएँ",
      "guide.d5Desc": "भेड़ाघाट, तिलवारा या बरगी से लौटते समय हर रैपर और बोतल डस्टबिन या घर ले जाएँ।",
      "guide.dontTitle": "क्या न करें (हानिकारक प्रथाएँ)",
      "guide.dontSub": "आदतें जो चुपचाप हमारी नदी को नुकसान पहुँचाती हैं",
      "guide.n1Title": "PoP या केमिकल पेंट वाली मूर्ति विसर्जित न करें",
      "guide.n1Desc": "प्लास्टर ऑफ पेरिस घुलता नहीं है और जल में विषैले तत्व छोड़ता है।",
      "guide.n2Title": "प्लास्टिक थैली में लिपटा पूजन सामान जल में न डालें",
      "guide.n2Desc": "पॉलीथिन में बंद सामग्री दशकों तक जलधारा को प्रदूषित करती रहती है।",
      "guide.n3Title": "घाट पर साबुन, शैम्पू व डिटर्जेंट का प्रयोग न करें",
      "guide.n3Desc": "रासायनिक झाग मछलियों और नर्मदा के प्राकृतिक जल संतुलन को बिगाड़ता है।",
      "guide.n4Title": "सिंगल-यूज़ कप या थर्मोकोल प्लेट का उपयोग न करें",
      "guide.n4Desc": "घाट पर चाय या भंडारे में डिस्पोजेबल कप की जगह कुल्हड़ या स्टील बर्तन अपनाएँ।",
      "guide.n5Title": "नदी किनारे कचरा न जलाएँ और न मलबा डालें",
      "guide.n5Desc": "जली हुई प्लास्टिक की राख पहली बारिश के साथ सीधे नर्मदा में बह जाती है।",

      "pledge.eyebrow": "डिजिटल नर्मदा संकल्प",
      "pledge.title": "बनें जबलपुर के ‘नर्मदा रक्षक’",
      "pledge.subtitle":
        "हजारों जबलपुरवासियों के साथ जुड़ें। नीचे अपना संकल्प दर्ज करें, तुरंत डिजिटल प्रमाण-पत्र प्राप्त करें और रक्षक दीवार पर अपना नाम जोड़ें।",
      "pledge.signedSoFar": "नागरिक अब तक संकल्प ले चुके हैं",
      "pledge.oathText":
        "“मैं जबलपुर की जीवनरेखा माँ नर्मदा की रक्षा का संकल्प लेता/लेती हूँ। मैं घाटों को सिंगल-यूज़ प्लास्टिक से मुक्त रखूँगा/रखूँगी, पर्यावरण-अनुकूल पूजन सामग्री अपनाऊँगा/अपनाऊँगी और अपने परिवार व मोहल्ले को भी जल निर्मल रखने के लिए प्रेरित करूँगा/करूँगी।”",
      "pledge.nameLabel": "आपका पूरा नाम",
      "pledge.localityLabel": "जबलपुर का क्षेत्र / मोहल्ला",
      "pledge.localityPlaceholder": "अपना जबलपुर क्षेत्र चुनें",
      "pledge.localityOtherOption": "अन्य जबलपुर पता...",
      "pledge.customLocalityLabel": "अपनी कॉलोनी / पता लिखें (जबलपुर)",
      "pledge.checkboxLabel":
        "मैं माँ नर्मदा और जबलपुर के घाटों को प्लास्टिक-मुक्त व प्रदूषण-मुक्त रखने का दृढ़ संकल्प लेता/लेती हूँ।",
      "pledge.submitBtn": "संकल्प लें और प्रमाण-पत्र बनाएँ",
      "pledge.wallTitle": "नए नर्मदा रक्षक",
      "pledge.wallSub": "सक्रिय जबलपुर नागरिक",

      "cert.kicker": "नागरिक संकल्प प्रमाण-पत्र",
      "cert.heading": "जबलपुर नर्मदा रक्षक",
      "cert.presented": "ससम्मान प्रदान किया जाता है",
      "cert.residentOf": "निवासी:",
      "cert.body":
        "घाटों पर सिंगल-यूज़ प्लास्टिक के त्याग, पर्यावरण-अनुकूल पूजन और जबलपुर में स्वच्छ नदी तटों के संरक्षण का संकल्प लेने हेतु।",
      "cert.dateLabel": "संकल्प तिथि",
      "cert.movementLabel": "नागरिक समूह",
      "cert.downloadBtn": "प्रमाण-पत्र डाउनलोड करें (PNG)",
      "cert.shareBtn": "संकल्प साझा करें",
      "cert.helperDefault":
        "अपना व्यक्तिगत PNG प्रमाण-पत्र प्राप्त करने के लिए बाईं ओर नाम और क्षेत्र भरें।",
      "cert.helperReady":
        "आपका नर्मदा रक्षक प्रमाण-पत्र तैयार है! इसे PNG के रूप में डाउनलोड या साझा करें।",

      "drives.eyebrow": "ज़मीनी श्रमदान",
      "drives.title": "आगामी घाट स्वच्छता अभियान एवं कार्यक्रम",
      "drives.subtitle":
        "आरामदायक जूते और अपनी पानी की बोतल साथ लाएँ — दस्ताने, जूट के बोरे और सुबह का जलपान स्थल पर उपलब्ध रहेगा।",
      "drives.slotsLeft": "स्थान शेष",
      "drives.d1Title": "ग्वारीघाट सूर्योदय श्रमदान",
      "drives.d1Desc":
        "पत्थर की सीढ़ियों से फँसी पॉलीथिन हटाना, निर्माल्य कलश छँटाई और श्रद्धालुओं को कपड़े के थैले वितरित करना।",
      "drives.d2Title": "भेड़ाघाट संगमरमर वादी प्लास्टिक सफ़ाई",
      "drives.d2Desc":
        "शीतकालीन पर्यटन भीड़ से पहले संगमरमर की चट्टानों के बीच फंसे रैपर और बोतलें साफ करना।",
      "drives.d3Title": "तिलवारा एवं लम्हेटाघाट तट संरक्षण",
      "drives.d3Desc":
        "पिकनिक कचरे की सामूहिक सफ़ाई और ऐतिहासिक नदी तट पर बाँस के जागरूकता बोर्ड लगाना।",
      "drives.registerBtn": "स्वयंसेवक के रूप में पंजीकरण करें",

      "footer.mission":
        "हमारा उद्देश्य जबलपुर के हर वार्ड में नागरिक गौरव और नदी संरक्षण की भावना जगाना है—ताकि जन-भागीदारी से माँ नर्मदा प्लास्टिक और प्रदूषण से मुक्त रहें।",
      "footer.helplineTitle": "जबलपुर नदी कचरा शिकायत हेल्पलाइन",
      "footer.helplineNote":
        "घाट के पास अवैध कचरा या नाला प्रवाह दिखे? तुरंत फोटो लेकर नगर निगम हेल्पलाइन पर सूचित करें।",
      "footer.linksTitle": "त्वरित लिंक",
      "footer.love": "जबलपुर और माँ नर्मदा के प्रति प्रेम से निर्मित",

      "modal.eyebrow": "सप्ताहांत घाट श्रमदान",
      "modal.title": "घाट स्वयंसेवक पंजीकरण",
      "modal.subtitle":
        "इस सप्ताहांत जबलपुर के नागरिकों के साथ जुड़ें। दस्ताने, जूट बैग और पेयजल की व्यवस्था हमारी ओर से रहेगी।",
      "modal.nameLabel": "पूरा नाम",
      "modal.phoneLabel": "व्हाट्सएप / मोबाइल नंबर",
      "modal.localityLabel": "क्षेत्र / मोहल्ला",
      "modal.driveLabel": "स्वच्छता अभियान चुनें",
      "modal.groupLabel": "किस रूप में जुड़ रहे हैं",
      "modal.submitBtn": "पंजीकरण की पुष्टि करें",
      "modal.successTitle": "पंजीकरण सफल, नर्मदा रक्षक!",
      "modal.doneBtn": "पूर्ण",
    },
  };

  // --------------------------------------------------------------------------
  // Jabalpur Ghat Tracker Data (5 spots, bilingual)
  // --------------------------------------------------------------------------
  const ghatData = {
    gwarighat: {
      coords: "23.1095° N, 79.9277° E",
      driveValue: "Gwarighat Main Steps (Sun, 6:30 AM)",
      driveId: "gwarighat-sun",
      en: {
        title: "Gwarighat",
        status: "High Footfall · Adopted Ghat",
        tagline:
          "Spiritual heart of Jabalpur, hosting daily Sandhya Narmada Aarti and thousands of devotees.",
        significance:
          "Center of Jabalpur's spiritual life and Narmada Parikrama pilgrimage route, supporting riverine fish sanctuaries and evening Aarti traditions.",
        challenge:
          "Heavy accumulation of plastic diyas, polythene prasad bags, synthetic garlands, and soap use along crowded bathing steps.",
        tip:
          "Use leaf-bowl (dona) diyas for Aarti, drop garlands in the Nirmalya Kalash near the main steps, and join the Sunday 6:30 AM clean-up squad.",
        focus: "Weekly Nirmalya composting & plastic-free prasad stalls.",
      },
      hi: {
        title: "ग्वारीघाट",
        status: "सर्वाधिक श्रद्धालु आवागमन · गोद लिया घाट",
        tagline:
          "जबलपुर का आध्यात्मिक केंद्र, जहाँ प्रतिदिन भव्य संध्या नर्मदा आरती और हजारों श्रद्धालुओं का आगमन होता है।",
        significance:
          "नर्मदा परिक्रमा पथ का प्रमुख पड़ाव और जबलपुर की आस्था का केंद्र, जो जलीय जीव संरक्षण से भी जुड़ा है।",
        challenge:
          "आरती के बाद प्लास्टिक दीये, पॉलीथिन प्रसाद थैलियाँ, सिंथेटिक मालाएँ और स्नान सीढ़ियों पर साबुन का उपयोग।",
        tip:
          "आरती के लिए पत्ते के दोने का दीया उपयोग करें, फूल-माला निर्माल्य कलश में डालें और रविवार सुबह 6:30 बजे श्रमदान से जुड़ें।",
        focus: "साप्ताहिक निर्माल्य खाद निर्माण व प्लास्टिक-मुक्त प्रसाद स्टॉल।",
      },
    },
    bhedaghat: {
      coords: "23.1306° N, 79.8012° E",
      driveValue: "Bhedaghat & Dhuandhar (Sat, 7:00 AM)",
      driveId: "bhedaghat-sat",
      en: {
        title: "Bhedaghat & Dhuandhar",
        status: "Eco-Tourism Heritage · Priority Gorge",
        tagline:
          "Iconic 100-foot white marble cliffs and the roaring Dhuandhar Falls — Jabalpur's pride on the world map.",
        significance:
          "UNESCO-recognized geo-heritage canyon where the Narmada carves through pure magnesium-limestone marble rocks.",
        challenge:
          "Tourist snack wrappers, PET water bottles, and disposable plates wedged between marble crevices and viewpoint railings.",
        tip:
          "Carry a refillable steel bottle past the Dhuandhar ropeway plaza and never toss coins or wrappers from the falls walkway.",
        focus: "Zero-plastic tourist pledge & marble crevice sweep drives.",
      },
      hi: {
        title: "भेड़ाघाट एवं धुआँधार",
        status: "पर्यावरण-पर्यटन धरोहर · प्राथमिक वादी",
        tagline:
          "100 फीट ऊँची सफेद संगमरमर की चट्टानें और गर्जना करता धुआँधार जलप्रपात — विश्व मानचित्र पर जबलपुर की पहचान।",
        significance:
          "यूनेस्को-मान्यता प्राप्त भू-विरासत कैन्यन, जहाँ माँ नर्मदा शुद्ध संगमरमर की वादियों से होकर प्रवाहित होती हैं।",
        challenge:
          "पर्यटकों द्वारा छोड़े गए चिप्स के रैपर, प्लास्टिक बोतलें और डिस्पोजेबल प्लेटें जो संगमरमर की दरारों में फँस जाती हैं।",
        tip:
          "धुआँधार परिसर में स्टील की बोतल साथ रखें और व्यू-पॉइंट से नीचे कोई भी प्लास्टिक या रैपर न फेंकें।",
        focus: "जीरो-प्लास्टिक पर्यटन संकल्प व संगमरमर दरार स्वच्छता अभियान।",
      },
    },
    tilwara: {
      coords: "23.1112° N, 79.8749° E",
      driveValue: "Tilwara Ghat (Sun, 6:30 AM)",
      driveId: "tilwara-sun",
      en: {
        title: "Tilwara Ghat",
        status: "Historic Landmark · Community Adopted",
        tagline:
          "Serene historic ghat where Mahatma Gandhi's ashes were immersed and the 1939 Tripuri Congress convened.",
        significance:
          "Deeply tied to India's freedom movement while offering crucial sandbars and calmer currents for native river birds.",
        challenge:
          "Weekend picnic litter, vehicle-washing near approach banks, and post-festival idol remnants along shallow water.",
        tip:
          "Park vehicles away from the sandy shoreline, avoid washing bikes/cars at the bank, and carry all picnic leftovers back.",
        focus: "Bank restoration & plastic-free Gandhi Memorial surroundings.",
      },
      hi: {
        title: "तिलवारा घाट",
        status: "ऐतिहासिक धरोहर · सामुदायिक संरक्षण",
        tagline:
          "पावन ऐतिहासिक घाट जहाँ राष्ट्रपिता महात्मा गांधी की अस्थियाँ विसर्जित की गई थीं और 1939 का त्रिपुरी अधिवेशन हुआ था।",
        significance:
          "स्वतंत्रता संग्राम की अमूल्य स्मृति और नदी तट के पक्षियों व रेत के टीलों का शांत प्राकृतिक आवास।",
        challenge:
          "सप्ताहांत पिकनिक का कचरा, किनारों पर वाहनों की धुलाई और त्योहारों के बाद उथले पानी में मूर्तियों के अवशेष।",
        tip:
          "रेतीले तट से दूर वाहन पार्क करें, नदी किनारे गाड़ियाँ न धोएँ और पिकनिक का सारा कचरा वापस साथ ले जाएँ।",
        focus: "नदी तट पुनर्स्थापन एवं गांधी स्मारक परिसर को प्लास्टिक-मुक्त बनाना।",
      },
    },
    lamheta: {
      coords: "23.1186° N, 79.8404° E",
      driveValue: "Tilwara Ghat (Sun, 6:30 AM)",
      driveId: "tilwara-sun",
      en: {
        title: "Lamhetaghat",
        status: "Geological Treasure · Vulnerable Bank",
        tagline:
          "World-famous Lameta geological formation along a tranquil, emerald bend of the Narmada.",
        significance:
          "Globally significant paleontological site preserving dinosaur-era sedimentary rock layers beside thriving riparian vegetation.",
        challenge:
          "Unmonitored immersion of synthetic puja items, alcohol/snack bottles on quiet banks, and detergent runoff.",
        tip:
          "Keep quiet stretches free of glass and plastic bottles, and report illegal dumping immediately via the JMC 1969 helpline.",
        focus: "Geo-heritage bank watch & youth eco-monitoring.",
      },
      hi: {
        title: "लम्हेटाघाट",
        status: "भू-वैज्ञानिक धरोहर · संवेदनशील तट",
        tagline:
          "माँ नर्मदा के शांत मोड़ पर स्थित विश्व-प्रसिद्ध लमेटा भू-वैज्ञानिक चट्टानों वाला सुरम्य तट।",
        significance:
          "डायनासोर युग के जीवाश्मों व तलछटी चट्टानों के लिए अंतरराष्ट्रीय स्तर पर महत्वपूर्ण क्षेत्र और हरित नदी तट।",
        challenge:
          "सुनसान किनारों पर कांच/प्लास्टिक की बोतलें, सिंथेटिक पूजन कचरा और कपड़े धोने से होने वाला प्रदूषण।",
        tip:
          "शांत तटों पर कांच व प्लास्टिक न छोड़ें और किसी भी अवैध डंपिंग की सूचना तुरंत 1969 हेल्पलाइन पर दें।",
        focus: "भू-विरासत तट निगरानी व युवा पर्यावरण प्रहरी दल।",
      },
    },
    bargi: {
      coords: "22.9419° N, 79.9225° E",
      driveValue: "Gwarighat Main Steps (Sun, 6:30 AM)",
      driveId: "gwarighat-sun",
      en: {
        title: "Bargi Dam",
        status: "Drinking Water & Irrigation Lifeline",
        tagline:
          "Massive upstream reservoir regulating Jabalpur's water security, fisheries, and clean river flow.",
        significance:
          "Supplies drinking water, sustains thousands of fisherfolk families, and supports migratory birds across its vast backwaters.",
        challenge:
          "Picnic thermocol plates, floating plastic bottles from lakeside outings, and agricultural chemical runoff.",
        tip:
          "Choose reusable steel tiffins during Bargi picnics and encourage boatmen and lakeside stalls to avoid single-use cups.",
        focus: "Reservoir shore clean-ups & fisherfolk zero-plastic partnership.",
      },
      hi: {
        title: "बरगी बांध",
        status: "पेयजल व सिंचाई जीवनरेखा",
        tagline:
          "जबलपुर की जल सुरक्षा, मत्स्य पालन और नर्मदा के अविरल प्रवाह को संभालने वाला विशाल जलाशय।",
        significance:
          "जबलपुर के पेयजल का मुख्य स्रोत, हजारों मछुआरा परिवारों की आजीविका और प्रवासी पक्षियों का आश्रय।",
        challenge:
          "झील किनारे पिकनिक के थर्मोकोल दोने-पत्तल, तैरती प्लास्टिक बोतलें और कृषि रसायनों का प्रवाह।",
        tip:
          "बरगी पिकनिक पर स्टील के टिफिन ले जाएँ और नौका व स्टॉल संचालकों को डिस्पोजेबल कप न रखने के लिए प्रेरित करें।",
        focus: "जलाशय तट सफ़ाई व स्थानीय नाविकों के साथ प्लास्टिक-मुक्त साझेदारी।",
      },
    },
  };

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const langToggleBtn = document.getElementById("lang-toggle");

  const heroPledgeCountEl = document.getElementById("hero-pledge-count");
  const pledgeWallCountEl = document.getElementById("pledge-wall-count");

  const threatCards = document.querySelectorAll(".threat-card");
  const ghatTabs = document.querySelectorAll(".ghat-tab");

  const pledgeForm = document.getElementById("pledge-form");
  const pledgeNameInput = document.getElementById("pledge-name");
  const pledgeLocalitySelect = document.getElementById("pledge-locality");
  const customLocalityGroup = document.getElementById("custom-locality-group");
  const pledgeCustomLocalityInput = document.getElementById("pledge-custom-locality");
  const pledgeCommitCheckbox = document.getElementById("pledge-commit");
  const pledgeError = document.getElementById("pledge-error");

  const certCard = document.getElementById("certificate-card");
  const certRecipientEl = document.getElementById("cert-recipient");
  const certLocalityEl = document.getElementById("cert-locality");
  const certIdEl = document.getElementById("cert-id");
  const certDateEl = document.getElementById("cert-date");
  const certHelperNote = document.getElementById("cert-helper-note");
  const downloadCertBtn = document.getElementById("download-cert-btn");
  const shareCertBtn = document.getElementById("share-cert-btn");
  const rakshakChips = document.getElementById("rakshak-chips");
  const certCanvas = document.getElementById("cert-canvas");

  const volunteerModal = document.getElementById("volunteer-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  const volunteerFormView = document.getElementById("volunteer-form-view");
  const volunteerSuccessView = document.getElementById("volunteer-success-view");
  const volunteerForm = document.getElementById("volunteer-form");
  const volDriveSelect = document.getElementById("vol-drive");
  const volunteerError = document.getElementById("volunteer-error");
  const volunteerPass = document.getElementById("volunteer-pass");
  const toastEl = document.getElementById("toast");

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function formatNumber(num) {
    return num.toLocaleString("en-IN");
  }

  function formatTodayDate() {
    return new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  // --------------------------------------------------------------------------
  // Sticky Header & Mobile Menu
  // --------------------------------------------------------------------------
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // --------------------------------------------------------------------------
  // Dark / Light Mode Toggle
  // --------------------------------------------------------------------------
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("narmada-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    const attrTheme = document.documentElement.getAttribute("data-theme");
    if (attrTheme === "dark" || attrTheme === "light") return attrTheme;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggleBtn.setAttribute(
      "title",
      theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
    );
    if (persist) {
      try {
        localStorage.setItem("narmada-theme", theme);
      } catch (e) {}
    }
  }

  applyTheme(getInitialTheme(), false);

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, true);
    const msg =
      currentLang === "hi"
        ? next === "dark"
          ? "डार्क मोड (संध्या आरती थीम) सक्रिय"
          : "लाइट मोड सक्रिय"
        : next === "dark"
        ? "Dark mode enabled"
        : "Light mode enabled";
    showToast(msg);
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      try {
        if (!localStorage.getItem("narmada-theme")) {
          applyTheme(e.matches ? "dark" : "light", false);
        }
      } catch (err) {}
    });
  }

  // --------------------------------------------------------------------------
  // Language Toggle (English / हिंदी)
  // --------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "hi" ? "hi" : "en";

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update helper note depending on whether certificate has been generated
    if (lastGeneratedPledge) {
      certHelperNote.textContent = dict["cert.helperReady"];
    }

    // Toggle pill visuals
    langToggleBtn.setAttribute("aria-pressed", String(lang === "hi"));
    langToggleBtn.querySelectorAll(".lang-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-lang") === lang);
    });

    // Re-render current Ghat panel in active language
    renderGhatPanel(currentGhatKey);
  }

  langToggleBtn.addEventListener("click", () => {
    const nextLang = currentLang === "en" ? "hi" : "en";
    applyLanguage(nextLang);
    showToast(nextLang === "hi" ? "भाषा हिंदी में बदली गई" : "Switched to English");
  });

  // --------------------------------------------------------------------------
  // Section 1: Interactive Threat Cards
  // --------------------------------------------------------------------------
  threatCards.forEach((card) => {
    const activateCard = () => {
      const wasActive = card.classList.contains("is-active");
      threatCards.forEach((c) => {
        c.classList.remove("is-active");
        const btn = c.querySelector(".threat-toggle-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      if (!wasActive) {
        card.classList.add("is-active");
        const btn = card.querySelector(".threat-toggle-btn");
        if (btn) btn.setAttribute("aria-expanded", "true");
      }
    };

    card.addEventListener("click", activateCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateCard();
      }
    });
  });

  // --------------------------------------------------------------------------
  // Section 2: Interactive Jabalpur Ghat Tracker
  // --------------------------------------------------------------------------
  const ghatStatusBadge = document.getElementById("ghat-status-badge");
  const ghatCoords = document.getElementById("ghat-coords");
  const ghatPanelTitle = document.getElementById("ghat-panel-title");
  const ghatPanelTagline = document.getElementById("ghat-panel-tagline");
  const ghatSignificance = document.getElementById("ghat-significance");
  const ghatChallenge = document.getElementById("ghat-challenge");
  const ghatTip = document.getElementById("ghat-tip");
  const ghatFocusNote = document.getElementById("ghat-focus-note");
  const ghatVolunteerBtn = document.getElementById("ghat-volunteer-btn");

  function renderGhatPanel(key) {
    const ghat = ghatData[key];
    if (!ghat) return;
    currentGhatKey = key;
    const copy = ghat[currentLang];

    ghatStatusBadge.textContent = copy.status;
    ghatCoords.textContent = ghat.coords;
    ghatPanelTitle.textContent = copy.title;
    ghatPanelTagline.textContent = copy.tagline;
    ghatSignificance.textContent = copy.significance;
    ghatChallenge.textContent = copy.challenge;
    ghatTip.textContent = copy.tip;

    const focusLabel = currentLang === "hi" ? "अभियान फोकस:" : "Adopt-a-Ghat Focus:";
    ghatFocusNote.innerHTML = `<strong>${focusLabel}</strong> ${copy.focus}`;
    ghatVolunteerBtn.setAttribute("data-drive", ghat.driveValue);
    ghatVolunteerBtn.setAttribute("data-drive-id", ghat.driveId);

    ghatTabs.forEach((tab) => {
      const active = tab.getAttribute("data-ghat") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  ghatTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-ghat");
      renderGhatPanel(key);
    });
  });

  // --------------------------------------------------------------------------
  // Section 4: Digital Narmada Pledge & Certificate PNG Generator
  // --------------------------------------------------------------------------
  certDateEl.textContent = formatTodayDate();

  function drawCertificateCanvas({ name, locality, certId, dateStr }) {
    const ctx = certCanvas.getContext("2d");
    const W = certCanvas.width;
    const H = certCanvas.height;

    // Cream sandstone background
    ctx.fillStyle = "#FAF8F5";
    ctx.fillRect(0, 0, W, H);

    // Subtle radial water & marigold glow
    const cyanGlow = ctx.createRadialGradient(W - 140, 120, 20, W - 140, 120, 420);
    cyanGlow.addColorStop(0, "rgba(46, 196, 182, 0.22)");
    cyanGlow.addColorStop(1, "rgba(46, 196, 182, 0)");
    ctx.fillStyle = cyanGlow;
    ctx.fillRect(0, 0, W, H);

    const marigoldGlow = ctx.createRadialGradient(140, H - 120, 20, 140, H - 120, 380);
    marigoldGlow.addColorStop(0, "rgba(227, 100, 20, 0.16)");
    marigoldGlow.addColorStop(1, "rgba(227, 100, 20, 0)");
    ctx.fillStyle = marigoldGlow;
    ctx.fillRect(0, 0, W, H);

    // Outer & inner frames
    ctx.strokeStyle = "#0F4C5C";
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.strokeStyle = "#2EC4B6";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // Top emblem (river waves + marigold diya dot)
    ctx.save();
    ctx.translate(140, 125);
    ctx.strokeStyle = "#0F4C5C";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#E36414";
    ctx.beginPath();
    ctx.arc(0, -16, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#2EC4B6";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.bezierCurveTo(-10, -12, 0, 12, 12, 0);
    ctx.bezierCurveTo(18, -6, 22, -4, 24, -2);
    ctx.stroke();

    ctx.strokeStyle = "#0F4C5C";
    ctx.beginPath();
    ctx.moveTo(-22, 13);
    ctx.bezierCurveTo(-10, 1, 0, 25, 12, 13);
    ctx.bezierCurveTo(18, 7, 22, 9, 24, 11);
    ctx.stroke();
    ctx.restore();

    // Header meta
    ctx.textAlign = "right";
    ctx.fillStyle = "#0F4C5C";
    ctx.font = "700 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("PROJECT NARMADA · JABALPUR", W - 100, 116);
    ctx.fillStyle = "#4A626A";
    ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(certId, W - 100, 146);

    // Titles
    ctx.textAlign = "center";
    ctx.fillStyle = "#E36414";
    ctx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("CERTIFICATE OF CITIZEN COMMITMENT", W / 2, 245);

    ctx.fillStyle = "#09323D";
    ctx.font = "700 62px 'Playfair Display', Georgia, serif";
    ctx.fillText("Jabalpur Narmada Rakshak", W / 2, 325);

    ctx.fillStyle = "#4A626A";
    ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Proudly awarded to", W / 2, 390);

    // Recipient name
    ctx.fillStyle = "#E36414";
    ctx.font = "700 58px 'Playfair Display', Georgia, serif";
    ctx.fillText(name, W / 2, 470);

    // Underline
    ctx.strokeStyle = "#2EC4B6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 280, 495);
    ctx.lineTo(W / 2 + 280, 495);
    ctx.stroke();

    // Locality
    ctx.fillStyle = "#09323D";
    ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Proud Resident of ${locality}, Jabalpur (M.P.)`, W / 2, 545);

    // Body copy
    ctx.fillStyle = "#4A626A";
    ctx.font = "400 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(
      "For pledging to safeguard Maa Narmada by refusing single-use plastics at ghats,",
      W / 2,
      625
    );
    ctx.fillText(
      "practicing eco-friendly worship, and championing clean riverbanks across Jabalpur.",
      W / 2,
      662
    );

    // Bottom divider
    ctx.strokeStyle = "#E2DDD3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(110, 745);
    ctx.lineTo(W - 110, 745);
    ctx.stroke();

    // Footer Left: Date
    ctx.textAlign = "left";
    ctx.fillStyle = "#4A626A";
    ctx.font = "600 17px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("DATE PLEDGED", 110, 795);
    ctx.fillStyle = "#09323D";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(dateStr, 110, 830);

    // Footer Center: Seal
    ctx.save();
    ctx.translate(W / 2, 815);
    ctx.fillStyle = "#FDF0E6";
    ctx.strokeStyle = "#E36414";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#E36414";
    ctx.font = "800 13px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("MAA NARMADA", 0, -6);
    ctx.fillStyle = "#09323D";
    ctx.font = "800 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("RAKSHAK", 0, 16);
    ctx.restore();

    // Footer Right: Collective
    ctx.textAlign = "right";
    ctx.fillStyle = "#4A626A";
    ctx.font = "600 17px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("CITIZEN COLLECTIVE", W - 110, 795);
    ctx.fillStyle = "#09323D";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Narmada Seva · JBP", W - 110, 830);
  }

  pledgeLocalitySelect.addEventListener("change", () => {
    const isOther = pledgeLocalitySelect.value === "__other__";
    customLocalityGroup.hidden = !isOther;
    pledgeCustomLocalityInput.required = isOther;
    if (isOther) {
      pledgeCustomLocalityInput.focus();
    }
  });

  pledgeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = pledgeNameInput.value.trim();
    const selectedLocality = pledgeLocalitySelect.value.trim();
    const isOtherLocality = selectedLocality === "__other__";
    const locality = isOtherLocality
      ? pledgeCustomLocalityInput.value.trim()
      : selectedLocality;
    const committed = pledgeCommitCheckbox.checked;

    if (!name || name.length < 2) {
      pledgeError.textContent =
        currentLang === "hi"
          ? "कृपया अपना पूरा नाम दर्ज करें।"
          : "Please enter your full name.";
      pledgeError.hidden = false;
      pledgeNameInput.focus();
      return;
    }

    if (!selectedLocality) {
      pledgeError.textContent =
        currentLang === "hi"
          ? "कृपया जबलपुर का अपना क्षेत्र चुनें।"
          : "Please select your Jabalpur locality.";
      pledgeError.hidden = false;
      pledgeLocalitySelect.focus();
      return;
    }

    if (isOtherLocality && (!locality || locality.length < 2)) {
      pledgeError.textContent =
        currentLang === "hi"
          ? "कृपया अपनी कॉलोनी या पता दर्ज करें।"
          : "Please enter your Jabalpur colony or address.";
      pledgeError.hidden = false;
      pledgeCustomLocalityInput.focus();
      return;
    }

    if (!committed) {
      pledgeError.textContent =
        currentLang === "hi"
          ? "कृपया संकल्प चेकबॉक्स पर टिक करें।"
          : "Please check the commitment box to sign the Narmada Pledge.";
      pledgeError.hidden = false;
      pledgeCommitCheckbox.focus();
      return;
    }

    pledgeError.hidden = true;

    // Increment live counters
    pledgeCount += 1;
    heroPledgeCountEl.textContent = `${formatNumber(pledgeCount)}+`;
    pledgeWallCountEl.textContent = formatNumber(pledgeCount);
    heroPledgeCountEl.classList.add("is-bumped");
    setTimeout(() => heroPledgeCountEl.classList.remove("is-bumped"), 700);

    const certId = `CERT #JBP-NR-${pledgeCount}`;
    const dateStr = formatTodayDate();

    // Update certificate preview
    certRecipientEl.textContent = name;
    certLocalityEl.textContent = `${locality}, Jabalpur`;
    certIdEl.textContent = certId;
    certDateEl.textContent = dateStr;
    certCard.classList.add("is-generated");

    lastGeneratedPledge = { name, locality, certId, dateStr };
    downloadCertBtn.disabled = false;
    shareCertBtn.disabled = false;
    certHelperNote.textContent = i18n[currentLang]["cert.helperReady"];

    // Add to Recent Rakshaks wall safely
    const chip = document.createElement("span");
    chip.className = "rakshak-chip is-new";
    const strong = document.createElement("strong");
    strong.textContent = name;
    chip.appendChild(strong);
    chip.appendChild(document.createTextNode(` · ${locality}`));
    rakshakChips.prepend(chip);
    if (rakshakChips.children.length > 7) {
      rakshakChips.lastElementChild.remove();
    }

    showToast(
      currentLang === "hi"
        ? `बधाई हो ${name}! आपका नर्मदा रक्षक प्रमाण-पत्र तैयार है।`
        : `Thank you, ${name}! Your Narmada Rakshak certificate is ready.`
    );
  });

  downloadCertBtn.addEventListener("click", () => {
    if (!lastGeneratedPledge) return;
    drawCertificateCanvas(lastGeneratedPledge);
    const dataUrl = certCanvas.toDataURL("image/png");
    const safeName = lastGeneratedPledge.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `Jabalpur-Narmada-Rakshak-${safeName || "Certificate"}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(
      currentLang === "hi"
        ? "प्रमाण-पत्र PNG डाउनलोड हो गया!"
        : "Certificate PNG downloaded!"
    );
  });

  shareCertBtn.addEventListener("click", async () => {
    if (!lastGeneratedPledge) return;
    const shareText = `I just became a Jabalpur Narmada Rakshak (${lastGeneratedPledge.certId})! Join me in keeping Maa Narmada and Jabalpur's ghats plastic-free and thriving.`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Project Narmada – Jabalpur's Lifeline",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch (err) {
        // User cancelled or share unsupported; fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast("Pledge message copied to clipboard — ready to share!");
    } catch (err) {
      showToast("Share ready: " + shareText);
    }
  });

  // --------------------------------------------------------------------------
  // Section 5 & Modal: Volunteer Registration
  // --------------------------------------------------------------------------
  function openVolunteerModal(presetDrive) {
    volunteerFormView.hidden = false;
    volunteerSuccessView.hidden = true;
    volunteerError.hidden = true;

    if (presetDrive) {
      for (const option of volDriveSelect.options) {
        if (option.value === presetDrive || option.value.includes(presetDrive)) {
          volDriveSelect.value = option.value;
          break;
        }
      }
    }

    volunteerModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      document.getElementById("vol-name").focus();
    }, 50);
  }

  function closeVolunteerModal() {
    volunteerModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-volunteer-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const driveName = btn.getAttribute("data-drive");
      openVolunteerModal(driveName);
    });
  });

  modalCloseBtn.addEventListener("click", closeVolunteerModal);
  modalDoneBtn.addEventListener("click", closeVolunteerModal);

  volunteerModal.addEventListener("click", (e) => {
    if (e.target === volunteerModal) {
      closeVolunteerModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !volunteerModal.hidden) {
      closeVolunteerModal();
    }
  });

  volunteerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const volName = document.getElementById("vol-name").value.trim();
    const volPhone = document.getElementById("vol-phone").value.trim();
    const volLocality = document.getElementById("vol-locality").value.trim();
    const selectedOption = volDriveSelect.options[volDriveSelect.selectedIndex];
    const driveName = selectedOption.value;
    const driveId = selectedOption.getAttribute("data-drive-id");
    const groupType = document.getElementById("vol-group").value;

    if (!volName || volPhone.length < 10 || !volLocality) {
      volunteerError.textContent =
        currentLang === "hi"
          ? "कृपया नाम, 10-अंकीय मोबाइल नंबर और क्षेत्र सही से भरें।"
          : "Please enter your name, a valid 10-digit phone number, and your Jabalpur locality.";
      volunteerError.hidden = false;
      return;
    }

    volunteerError.hidden = true;

    // Decrement slots on matching Drive Card
    if (driveId && typeof driveSlots[driveId] === "number" && driveSlots[driveId] > 0) {
      driveSlots[driveId] -= 1;
      const card = document.querySelector(`.drive-card[data-drive-id="${driveId}"]`);
      if (card) {
        const slotStrong = card.querySelector(".drive-slots-badge strong");
        if (slotStrong) slotStrong.textContent = String(driveSlots[driveId]);
      }
    }

    volunteerPass.innerHTML = "";
    const lines = [
      ["Volunteer", volName],
      ["Locality", `${volLocality}, Jabalpur`],
      ["Assigned Drive", driveName],
      ["Group", groupType],
      ["Check-in Note", "Arrive 10 mins early. Gloves & jute bags provided on-site."],
    ];
    lines.forEach(([label, value]) => {
      const p = document.createElement("div");
      const b = document.createElement("strong");
      b.textContent = `${label}: `;
      p.appendChild(b);
      p.appendChild(document.createTextNode(value));
      volunteerPass.appendChild(p);
    });

    volunteerFormView.hidden = true;
    volunteerSuccessView.hidden = false;
    volunteerForm.reset();

    showToast(`Volunteer slot confirmed for ${volName}!`);
  });

  // --------------------------------------------------------------------------
  // Smooth Scroll Reveal Animations
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
