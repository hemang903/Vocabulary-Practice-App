const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());

app.use(express.json());


// Enable CORS so React can access this API


// Vocabulary data (from your image)
const vocabulary = [
  { word: "about", meaning: "के बारे में" },
  { word: "abroad", meaning: "विदेश से" },
  { word: "absent minded", meaning: "विचलित मस्तिष्क वाला" },
  { word: "absorb", meaning: "सोख लेना, समाहित कर लेना" },
  { word: "abuse", meaning: "गाली देना, निंदा करना" },
  { word: "accept", meaning: "स्वीकार करना" },
  { word: "access", meaning: "प्रयोग करने का अधिकार" },
  { word: "accompany", meaning: "साथ जाना" },
  { word: "accomplish", meaning: "पूरा करना" },
  { word: "according to", meaning: "के अनुसार" },
  { word: "accurate", meaning: "सही" },
  { word: "accused", meaning: "अपराधी" },
  { word: "ached", meaning: "दर्द होना" },
  { word: "achieve", meaning: "प्राप्त करना" },
  { word: "acknowledge", meaning: "मानना, स्वीकार करना" },
  { word: "activity", meaning: "कार्यकलाप" },
  { word: "acquaintance", meaning: "परिचित, जानकार" },
  { word: "a bit", meaning: "थोड़ा सा" },
  { word: "a day off", meaning: "एक दिन की छुट्टी" },
  { word: "a loaf of bread", meaning: "एक रोटी का टुकड़ा" },
  { word: "acquire", meaning: "प्राप्त करना" },
  { word: "adage", meaning: "सूक्ति, कहावत" },
  { word: "adapt", meaning: "अनुकूल बनना, परिस्थितियों के अनुसार बदल जाना" },
  { word: "add", meaning: "जोड़, सम्मिलित करना" },
  { word: "addition", meaning: "अतिरिक्त" },
  { word: "address", meaning: "पता" },
  { word: "adequate", meaning: "पर्याप्त" },
  { word: "adjoining", meaning: "साथ वाला" },
  { word: "adjourn", meaning: "स्थगित करना, टालना" },
  { word: "adjust", meaning: "ठीक करना" },
  { word: "administration", meaning: "प्रशासन" },
  { word: "admire", meaning: "प्रशंसा करना" },
  { word: "admit", meaning: "स्वीकार करना" },
  { word: "adopt", meaning: "अनुकूलित करना, स्वीकार करना" },
  { word: "advance", meaning: "आगे बढ़ना, पेशगी" },

  
  {
    word: "aback",
    meaning: "पीछे"
  },
  {
    word: "abandon",
    meaning: "त्यागना"
  },
  {
    word: "abase",
    meaning: "अपमानित करना"
  },
  {
    word: "abhor",
    meaning: "नफ़रत करना, घृणा करना"
  },
  {
    word: "abode",
    meaning: "आवास, घर"
  },
  {
    word: "abort",
    meaning: "निष्फल, रद्द करना"
  },
  {
    word: "abound",
    meaning: "बड़ी संख्या में"
  },
  {
    word: "advantage",
    meaning: "लाभ, फ़ायदेमन्द"
  },
  {
    word: "adventurous",
    meaning: "साहसिक"
  },
  {
    word: "advise",
    meaning: "सलाह देना"
  },
  {
    word: "advocate",
    meaning: "अधिवक्ता"
  },
  {
    word: "affairs",
    meaning: "बातें, मामले, घटनाएँ"
  },
  {
    word: "affect",
    meaning: "प्रभावित करना"
  },
  {
    word: "affection",
    meaning: "स्नेह, प्यार"
  },
  {
    word: "afford",
    meaning: "प्रदान करना"
  },
  {
    word: "afraid",
    meaning: "भयभीत"
  },
  {
    word: "after a while",
    meaning: "कुछ समय पश्चात्"
  },
  {
    word: "afterwards",
    meaning: "बाद में"
  },
  {
    word: "again",
    meaning: "फ़िर से, दोबारा"
  },
  {
    word: "against",
    meaning: "विरुद्व, ख़िलाफ़"
  },
  {
    word: "agency",
    meaning: "अभिकरण"
  },
  {
    word: "aggressively",
    meaning: "गुस्से से, क्रोध से"
  },
  {
    word: "agitate",
    meaning: "विरोध करना"
  },
  {
    word: "agitation",
    meaning: "आन्दोलन"
  },
  {
    word: "agree",
    meaning: "सहमत"
  },
  {
    word: "agreeable",
    meaning: "सहम्मति योग्य"
  },
  {
    word: "agreement",
    meaning: "सुलह, स्वीकार पत्र"
  },
  {
    word: "agriculture",
    meaning: "खेती, कृषि"
  },
  {
    word: "ahead",
    meaning: "आगे, सामने"
  },
  {
    word: "aim",
    meaning: "निशाना, लक्ष्य"
  },
  {
    word: "algebra",
    meaning: "बीजगणित"
  },
  {
    word: "alert",
    meaning: "चेतावनी, सतर्क"
  },
  {
    word: "alien",
    meaning: "विदेशी"
  },
  {
    word: "alive",
    meaning: "जीवित, जीवन्त"
  },
  {
    word: "all the same",
    meaning: "एक समान"
  },
  {
    word: "all",
    meaning: "सभी"
  },
  {
    word: "allot",
    meaning: "देना, आबंटित करना"
  },
  {
    word: "allowance",
    meaning: "भत्ता"
  },
  {
    word: "allow",
    meaning: "अनुमति देना"
  },
  {
    word: "already",
    meaning: "पहले से ही, अभी तक"
  },
  {
    word: "almonds",
    meaning: "बादाम"
  },
  {
    word: "alms",
    meaning: "भीख"
  },
  {
    word: "alone",
    meaning: "अकेला"
  },
  {
    word: "also",
    meaning: "भी"
  },
  {
    word: "altar",
    meaning: "वेदी"
  },
  {
    word: "alter",
    meaning: "परिवर्तित करना"
  },
  {
    word: "although",
    meaning: "हालांकि"
  },
  {
    word: "always",
    meaning: "हमेशा"
  },
  {
    word: "amaze",
    meaning: "आश्चर्य"
  },
  {
    word: "amazing",
    meaning: "आश्चर्यजनक"
  },
  {
    word: "ambassador",
    meaning: "राजदूत"
  },
  {
    word: "ambition",
    meaning: "महत्वाकांक्षा"
  },
  {
    word: "ambitious",
    meaning: "महत्वाकांक्षी"
  },
  {
    word: "amount",
    meaning: "धन, पैसा, राशि"
  },
  {
    word: "anaesthesia",
    meaning: "संज्ञाहीनता उत्पन्न करने वाला पदार्थ"
  },
  {
    word: "analyse",
    meaning: "विश्लेषण"
  },
  {
    word: "ancestor",
    meaning: "पूर्वज"
  },
  {
    word: "ancient",
    meaning: "प्राचीन"
  },
  {
    word: "angry",
    meaning: "क्रोधित"
  },
  {
    word: "announce",
    meaning: "घोलना, घोषणा करना"
  },
  {
    word: "annoy",
    meaning: "चिढ़ाना, तंग करना"
  },
  {
    word: "annually",
    meaning: "प्रतिवर्ष, सालाना"
  },
  {
    word: "answer",
    meaning: "उत्तर"
  },
  {
    word: "antarctica",
    meaning: "दक्षिणी प्रदेश"
  },
  {
    word: "antelope",
    meaning: "बारहसिंगा"
  },
  {
    word: "anthill",
    meaning: "बाँबी"
  },
  {
    word: "anticipation",
    meaning: "पूर्व ज्ञान"
  },
  {
    word: "antidote",
    meaning: "प्रतिकारक, बुरे प्रभाव से वाली वस्तु"
  },
  {
    word: "antagonist",
    meaning: "विरोधी"
  },
  {
    word: "ants",
    meaning: "चींटी"
  },
  {
    word: "anxiety",
    meaning: "बेचैनी"
  },
  {
    word: "anxious",
    meaning: "व्याकुल, चिन्तित"
  },
  {
    word: "anyhow",
    meaning: "किसी भी हालत में"
  },
  {
    word: "anyone",
    meaning: "किसी से"
  },
  {
    word: "apart from",
    meaning: "को अलग करके"
  },
  {
    word: "apologize",
    meaning: "क्षमा माँगना"
  },
  {
    word: "apostle",
    meaning: "प्रचारक, नई शिक्षा देने वाला"
  },
  {
    word: "appear",
    meaning: "प्रकट होना"
  },
  {
    word: "appeal",
    meaning: "निवेदन, आग्रह"
  },
  {
    word: "applause",
    meaning: "प्रशंसा"
  },
  {
    word: "appointment",
    meaning: "नियुक्ति"
  },
  {
    word: "appreciate",
    meaning: "सराहना करना"
  },
  {
    word: "apprenticeship",
    meaning: "प्रशिक्षुता"
  },
  {
    word: "approach",
    meaning: "नजदीक आना"
  },
  {
    word: "appropriate",
    meaning: "उपयुक्त, योग्य"
  },
  {
    word: "approval",
    meaning: "स्वीकृति, समर्थन"
  },
  {
    word: "apricot",
    meaning: "ख़ूबानी"
  },
  {
    word: "architecture",
    meaning: "शिल्प कला, वास्तुशास्त्र"
  },
  {
    word: "area",
    meaning: "क्षेत्र"
  },
  {
    word: "argue",
    meaning: "तर्क देना"
  },
  {
    word: "argument",
    meaning: "तर्क"
  },
  {
    word: "arise",
    meaning: "उत्पन्न"
  },
  {
    word: "armed",
    meaning: "शस्त्रों से लैस"
  },
  {
    word: "arm",
    meaning: "भुजा, बाँह"
  },
  {
    word: "around",
    meaning: "चारों ओर"
  },
  {
    word: "arrange",
    meaning: "व्यवस्था करना"
  },
  {
    word: "arrangement",
    meaning: "प्रबन्ध"
  },
  {
    word: "arrest",
    meaning: "गिरफ्तार करना"
  },
  {
    word: "arrival",
    meaning: "पहुँच"
  },
  {
    word: "arrogance",
    meaning: "घमण्ड"
  },
  {
    word: "arrow",
    meaning: "तीर"
  },
  {
    word: "art",
    meaning: "कला"
  },
  {
    word: "artery",
    meaning: "नस"
  },
  {
    word: "article",
    meaning: "भाग, सामग्री"
  },
  {
    word: "artistic",
    meaning: "कलात्मक"
  },
  {
    word: "as usual",
    meaning: "हमेशा की तरह"
  },
  {
    word: "ashamed",
    meaning: "शर्मिन्दा, लज्जित"
  },
  {
    word: "aside",
    meaning: "पृथक, एक ओर"
  },
  {
    word: "ask",
    meaning: "कहना, पूछना"
  },
  {
    word: "aspect",
    meaning: "पहलू"
  },
  {
    word: "assault",
    meaning: "हमला"
  },
  {
    word: "assignment",
    meaning: "निर्धारित कार्य"
  },
  {
    word: "assist",
    meaning: "सहयोग देना"
  },
  {
    word: "assistant",
    meaning: "सहायक"
  },
  {
    word: "associate",
    meaning: "मिलना, समागम करना"
  },
  {
    word: "association",
    meaning: "संगठन"
  },
  {
    word: "assume",
    meaning: "मानना, कल्पना करना"
  },
  {
    word: "assure",
    meaning: "विश्वास दिलाना, आश्वस्त करना"
  },
  {
    word: "astonishment",
    meaning: "आश्चर्य"
  },
  {
    word: "astrologer",
    meaning: "ज्योतिष शास्त्री"
  },
  {
    word: "astronomy",
    meaning: "ज्योतिष विज्ञान"
  },
  {
    word: "at last",
    meaning: "अन्त में"
  },
  {
    word: "at once",
    meaning: "तुरन्त"
  },
  {
    word: "ate",
    meaning: "खाया"
  },
  {
    word: "athletic",
    meaning: "मज़बूत, हट्टा-कट्टा"
  },
  {
    word: "atmosphere",
    meaning: "वातावरण"
  },
  {
    word: "attain",
    meaning: "उपलब्धि प्राप्त करना"
  },
  {
    word: "attempt",
    meaning: "प्रयास करना"
  },
  {
    word: "attend",
    meaning: "उपस्थित होना"
  },
  {
    word: "attention",
    meaning: "ध्यान"
  },
  {
    word: "attitude",
    meaning: "व्यवहार"
  },
  {
    word: "attract",
    meaning: "आकर्षित करना"
  },
  {
    word: "attraction",
    meaning: "आकर्षण"
  },
  {
    word: "attribute",
    meaning: "श्रेय देना"
  },
  {
    word: "audible",
    meaning: "सुनने योग्य"
  },
  {
    word: "audience",
    meaning: "श्रोता"
  },
  {
    word: "auspicious",
    meaning: "शुभमंगल"
  },
  {
    word: "authoritative",
    meaning: "आधिकारिक, प्रमाणिक"
  },
  {
    word: "authority",
    meaning: "अधिकारी"
  },
  {
    word: "automatic",
    meaning: "स्वचालित, अपने आप"
  },
  {
    word: "available",
    meaning: "प्राप्य, उपलब्ध"
  },
  {
    word: "average",
    meaning: "औसत, सामान्य"
  },
  {
    word: "avert",
    meaning: "होने से रोकना"
  },
  {
    word: "avid",
    meaning: "उत्सुक"
  },
  {
    word: "avoid",
    meaning: "उपेक्षा करना"
  },
  {
    word: "awake",
    meaning: "चेतन"
  },
  {
    word: "award",
    meaning: "इनाम"
  },
  {
    word: "aware",
    meaning: "जानकार"
  },
  {
    word: "away",
    meaning: "दूर"
  },
  {
    word: "awe",
    meaning: "भय"
  },
  {
    word: "awfully",
    meaning: "अत्याधिक"
  },
  {
    word: "awkward",
    meaning: "भद्दा"
  },
  {
    word: "axis",
    meaning: "धुरी, कक्षा"
  },
  {
    word: "back",
    meaning: "वापिस, पीठ"
  },
  {
    word: "backyard",
    meaning: "घर के पीछे का आँगन"
  },
  {
    word: "bad tempered",
    meaning: "गुस्से में, गुस्सैल"
  },
  {
    word: "bade",
    meaning: "कहना"
  },
  {
    word: "balance",
    meaning: "सन्तुलन"
  },
  {
    word: "ban",
    meaning: "प्रतिबन्ध लगाना, पाबन्दी लागू कर देना"
  },
  {
    word: "bane",
    meaning: "विपत्ति, फ़टकार"
  },
  {
    word: "barren",
    meaning: "बंजर, बाँझ"
  },
  {
    word: "barrier",
    meaning: "अवरोध, रोक"
  },
  {
    word: "barrister",
    meaning: "वकील"
  },
  {
    word: "baseness",
    meaning: "कमीनापन"
  },
  {
    word: "bashful",
    meaning: "लज्जाशील, संकोची"
  },
  {
    word: "be calm",
    meaning: "शान्त रहो"
  },
  {
    word: "beak",
    meaning: "चोंच"
  },
  {
    word: "bear",
    meaning: "सहना करना"
  },
  {
    word: "beast",
    meaning: "जानवर"
  },
  {
    word: "become",
    meaning: "होना"
  },
  {
    word: "bed cover",
    meaning: "चादर"
  },
  {
    word: "bedding",
    meaning: "बिस्तर"
  },
  {
    word: "befitting",
    meaning: "योग्य, अनुरूप"
  },
  {
    word: "before",
    meaning: "सामने"
  },
  {
    word: "begin",
    meaning: "प्रारम्भ किया"
  },
  {
    word: "beg",
    meaning: "निवेदन करना, भीख माँगना"
  },
  {
    word: "beggers",
    meaning: "भिखारी"
  },
  {
    word: "behind bars",
    meaning: "सलाखों के पीछे"
  },
  {
    word: "belief",
    meaning: "विश्वास"
  },
  {
    word: "belong",
    meaning: "स्वामित्व होना"
  },
  {
    word: "below",
    meaning: "नीचे"
  },
  {
    word: "bending",
    meaning: "झुकते हुए"
  },
  {
    word: "benefit",
    meaning: "लाभ"
  },
  {
    word: "bereave",
    meaning: "विनाश करना"
  },
  {
    word: "besides",
    meaning: "पास में"
  },
  {
    word: "besides",
    meaning: "इसके अलावा"
  },
  {
    word: "best known",
    meaning: "सर्वाधिक प्रसिद्ध"
  },
  {
    word: "bestow",
    meaning: "प्रतिपादन देना"
  },
  {
    word: "betrayal",
    meaning: "विश्वासघात"
  },
  {
    word: "better off",
    meaning: "धनी, सम्पन्न"
  },
  {
    word: "bid",
    meaning: "बोली लगाना"
  },
  {
    word: "biggest",
    meaning: "सबसे बड़ा"
  },
  {
    word: "bile",
    meaning: "पित्त"
  },
  {
    word: "biography",
    meaning: "जीवनी"
  },
  {
    word: "bit",
    meaning: "अंश"
  },
  {
    word: "bite",
    meaning: "अन्न"
  },
  {
    word: "bitter",
    meaning: "कड़वा"
  },
  {
    word: "black deer",
    meaning: "काला हिरण"
  },
  {
    word: "blade",
    meaning: "पत्ती"
  },
  {
    word: "blame",
    meaning: "दोष"
  },
  {
    word: "blessing",
    meaning: "आशीर्वाद देना, धन्य-धन्य कहना"
  },
  {
    word: "blinds",
    meaning: "खिड़की का पर्दा जो लुढ़काकर खोला जाता है"
  },
  {
    word: "bliss",
    meaning: "आनन्द"
  },
  {
    word: "block",
    meaning: "जाम होना"
  },
  {
    word: "blossom",
    meaning: "विकसित होना, खिलना"
  },
  {
    word: "blow",
    meaning: "प्रहार"
  },
  {
    word: "bluff",
    meaning: "दिखावा"
  },
  {
    word: "boar",
    meaning: "असभ्य, निर्दयी"
  },
  {
    word: "bodyguard",
    meaning: "अंगरक्षक"
  },
  {
    word: "bolt",
    meaning: "बदले की भावना, समर्थन वापस लेना"
  },
  {
    word: "bone",
    meaning: "हड्डी"
  },
  {
    word: "book",
    meaning: "आरक्षित करना"
  },
  {
    word: "boon",
    meaning: "वरदान, उदार"
  },
  {
    word: "boring",
    meaning: "तंग करना, परेशान करना"
  },
  {
    word: "borrow",
    meaning: "उधार लेना"
  },
  {
    word: "boast",
    meaning: "डींग हाँकना"
  },
  {
    word: "bother",
    meaning: "परवाह करना"
  },
  {
    word: "bottom",
    meaning: "पैदा, तलवा"
  },
  {
    word: "bounce",
    meaning: "उछलना"
  },
  {
    word: "bind",
    meaning: "बाँधना"
  },
  {
    word: "boundless",
    meaning: "सीमाहीन"
  },
  {
    word: "bounds",
    meaning: "बन्धन"
  },
  {
    word: "bowing",
    meaning: "झुकाते हुए"
  },
  {
    word: "bow",
    meaning: "झुक कर अभिवादन करना"
  },
  {
    word: "brain",
    meaning: "मस्तिष्क"
  },
  {
    word: "branch",
    meaning: "शाखा"
  },
  {
    word: "brand",
    meaning: "व्यापारिक चिन्ह"
  },
  {
    word: "brave",
    meaning: "बहादुर"
  },
  {
    word: "bravo",
    meaning: "वाह वाह! शाबाश!"
  },
  {
    word: "break",
    meaning: "अवकाश"
  },
  {
    word: "breathe",
    meaning: "श्वास लेना"
  },
  {
    word: "brick",
    meaning: "ईंट"
  },
  {
    word: "bride",
    meaning: "दुल्हन"
  },
  {
    word: "bright",
    meaning: "चमकीला, चमकदार"
  },
  {
    word: "bring",
    meaning: "लाना"
  },
  {
    word: "brisk",
    meaning: "तेज, फ़ुर्तीला"
  },
  {
    word: "broad",
    meaning: "चौड़ा"
  },
  {
    word: "break down",
    meaning: "रो पड़ना"
  },
  {
    word: "break the news",
    meaning: "समाचार देना"
  },
  {
    word: "broom",
    meaning: "झाड़ू"
  },
  {
    word: "broth",
    meaning: "शोरबा"
  },
  {
    word: "bring",
    meaning: "लाना"
  },
  {
    word: "brush",
    meaning: "सहलाना"
  },
  {
    word: "buck",
    meaning: "नर हिरण"
  },
  {
    word: "build high hopes",
    meaning: "बड़ी उम्मीद रखना"
  },
  {
    word: "build",
    meaning: "बनाना"
  },
  {
    word: "bullock",
    meaning: "बैल"
  },
  {
    word: "bundle",
    meaning: "गट्ठर"
  },
  {
    word: "burden",
    meaning: "भार"
  },
  {
    word: "bureaucracy",
    meaning: "नौकरशाही, अधिकारी-वर्ग"
  },
  {
    word: "burning coals",
    meaning: "दहकते अँगारे"
  },
  {
    word: "burst",
    meaning: "फूटना"
  },
  {
    word: "business",
    meaning: "व्यापार, व्यवसाय"
  },
  {
    word: "buyer",
    meaning: "खरीदने वाला"
  },
  {
    word: "by all means",
    meaning: "हर तरह से"
  },
  {
    word: "calculation",
    meaning: "गणना"
  },
  {
    word: "call",
    meaning: "बुलाना"
  },
  {
    word: "calm",
    meaning: "शान्त करना"
  },
  {
    word: "calf",
    meaning: "बछड़ा"
  },
  {
    word: "cajole",
    meaning: "फुसलाना, चापलूसी करना"
  },
  {
    word: "calamity",
    meaning: "आपदा, विपत्ति"
  },
  {
    word: "camp",
    meaning: "खेमा"
  },
  {
    word: "candidate",
    meaning: "प्रत्याशी"
  },
  {
    word: "candy",
    meaning: "मिठाइयाँ"
  },
  {
    word: "cantonment",
    meaning: "छावनी"
  },
  {
    word: "capital",
    meaning: "राजधानी, पूँजी"
  },
  {
    word: "car",
    meaning: "देखभाल"
  },
  {
    word: "career",
    meaning: "भविष्य, व्यवसाय"
  },
  {
    word: "carefree",
    meaning: "चिन्तारहित"
  },
  {
    word: "careful",
    meaning: "सचेत"
  },
  {
    word: "careless",
    meaning: "लापरवाह"
  },
  {
    word: "cargo",
    meaning: "सामान"
  },
  {
    word: "carpet",
    meaning: "गलीचा"
  },
  {
    word: "carry",
    meaning: "ले जाना"
  },
  {
    word: "cart",
    meaning: "बिना ईंधन की गाड़ी"
  },
  {
    word: "case",
    meaning: "मुकदमा, मामला"
  },
  {
    word: "cast around",
    meaning: "चारों ओर नज़र डालना, पासा फेंकना, निंदा"
  },
  {
    word: "caste",
    meaning: "वर्ण, जाति"
  },
  {
    word: "casually",
    meaning: "आकस्मिक रूप से"
  },
  {
    word: "catalogue",
    meaning: "सूचीपत्र"
  },
  {
    word: "cataract",
    meaning: "मोतियाबिन्द"
  },
  {
    word: "catch",
    meaning: "पकड़ना"
  },
  {
    word: "cause",
    meaning: "कारण"
  },
  {
    word: "cave",
    meaning: "गुफ़ा"
  },
  {
    word: "cavity",
    meaning: "छेद, गुहिका, विवर"
  },
  {
    word: "cease",
    meaning: "रुकना, बन्द होना"
  },
  {
    word: "ceiling",
    meaning: "छत भीतरी"
  },
  {
    word: "celebrate",
    meaning: "प्रसिद्ध होना, उत्सव मनाना"
  },
  {
    word: "celebration",
    meaning: "उत्सव"
  },
  {
    word: "cell",
    meaning: "कोशिका"
  },
  {
    word: "central India",
    meaning: "मध्य भारत"
  },
  {
    word: "centred",
    meaning: "केन्द्रित"
  },
  {
    word: "ceremony",
    meaning: "उत्सव"
  },
  {
    word: "certainly",
    meaning: "निश्चित रूप से"
  },
  {
    word: "challenging",
    meaning: "चुनौतीपूर्ण"
  },
  {
    word: "chamber",
    meaning: "प्रकोष्ठ"
  },
  {
    word: "chance",
    meaning: "अवसर"
  },
  {
    word: "change",
    meaning: "बदल जाना"
  },
  {
    word: "character",
    meaning: "चरित्र"
  },
  {
    word: "charge",
    meaning: "हमला करना, आरोप लगाना"
  },
  {
    word: "chariot",
    meaning: "रथ"
  },
  {
    word: "charm",
    meaning: "मन मोह लेना, जादू कर देना"
  },
  {
    word: "chase",
    meaning: "पीछा करना"
  },
  {
    word: "cheap",
    meaning: "सस्ता"
  },
  {
    word: "cheat",
    meaning: "ठगाना, ठगना"
  },
  {
    word: "cheek",
    meaning: "गाल"
  },
  {
    word: "cheer",
    meaning: "खुशी"
  },
  {
    word: "cheerful",
    meaning: "प्रसन्न"
  },
  {
    word: "cheering",
    meaning: "हर्षोल्लास, खुशियाँ मनाना"
  },
  {
    word: "cherish",
    meaning: "संजोना"
  },
  {
    word: "Chief judge",
    meaning: "मुख्य न्यायाधीश"
  },
  {
    word: "china",
    meaning: "चीनी मिट्टी"
  },
  {
    word: "chirp",
    meaning: "चहकना"
  },
  {
    word: "chivalry",
    meaning: "वीरता"
  },
  {
    word: "choice",
    meaning: "इच्छा"
  },
  {
    word: "cholera",
    meaning: "हैजा"
  },
  {
    word: "choose",
    meaning: "चुनना"
  },
  {
    word: "circumstance",
    meaning: "परिस्थिति, दशा"
  },
  {
    word: "circus",
    meaning: "सर्कस"
  },
  {
    word: "cite",
    meaning: "प्रमाण देना"
  },
  {
    word: "civil",
    meaning: "गैरसैनिक"
  },
  {
    word: "civilisation",
    meaning: "सभ्यता"
  },
  {
    word: "clad",
    meaning: "कपड़े पहनना"
  },
  {
    word: "clamour",
    meaning: "हल्ला-हुल्लड़, गुहार करना"
  },
  {
    word: "clang",
    meaning: "आवाज़"
  },
  {
    word: "clasp",
    meaning: "मजबूती से पकड़ना"
  },
  {
    word: "classical music",
    meaning: "शास्त्रीय संगीत"
  },
  {
    word: "clatter",
    meaning: "खड़खड़ करना"
  },
  {
    word: "claw",
    meaning: "पंजा"
  },
  {
    word: "clay",
    meaning: "मिट्टी"
  },
  {
    word: "consume",
    meaning: "नष्ट करना"
  },
  {
    word: "contact",
    meaning: "सम्बन्ध"
  },
  {
    word: "contain",
    meaning: "रखना"
  },
  {
    word: "contaminate",
    meaning: "प्रदूषित करना"
  },
  {
    word: "content",
    meaning: "सन्तुष्ट"
  },
  {
    word: "continue",
    meaning: "जारी रहना"
  },
  {
    word: "contract",
    meaning: "अनुबन्ध"
  },
  {
    word: "contribution",
    meaning: "देन, योगदान"
  },
  {
    word: "contributor",
    meaning: "हिस्सेदार"
  },
  {
    word: "control",
    meaning: "नियन्त्रण"
  },
  {
    word: "convenience",
    meaning: "सहनूलियत, सुविधाएँ"
  },
  {
    word: "conversation",
    meaning: "बातचीत"
  },
  {
    word: "conviction",
    meaning: "दोष सिद्धि"
  },
  {
    word: "convince",
    meaning: "कायम होना, विश्वास दिलाना"
  },
  {
    word: "convincing",
    meaning: "सन्तुष्ट करने वाला"
  },
  {
    word: "cookery",
    meaning: "पाक विद्या"
  },
  {
    word: "cooperative",
    meaning: "सहयोग, संगठन"
  },
  {
    word: "copper",
    meaning: "ताँबा"
  },
  {
    word: "corn",
    meaning: "अनाज"
  },
  {
    word: "corner",
    meaning: "कोना"
  },
  {
    word: "correspondence",
    meaning: "पत्राचार"
  },
  {
    word: "cot",
    meaning: "चारपाई"
  },
  {
    word: "cottage",
    meaning: "मकान, कुटिया"
  },
  {
    word: "cough",
    meaning: "खाँसी"
  },
  {
    word: "count",
    meaning: "गिनना"
  },
  {
    word: "countered",
    meaning: "दूर किया"
  },
  {
    word: "courtesy",
    meaning: "विनम्रता"
  },
  {
    word: "countless",
    meaning: "अनगिनत, असंख्य"
  },
  {
    word: "couple",
    meaning: "दो, जोड़ा"
  },
  {
    word: "courage",
    meaning: "साहस"
  },
  {
    word: "court",
    meaning: "दरबार"
  },
  {
    word: "courteous",
    meaning: "दयालु"
  },
  {
    word: "courtiers",
    meaning: "दरबारीगण"
  },
  {
    word: "courtyard",
    meaning: "चौक"
  },
  {
    word: "covered",
    meaning: "आच्छादित, ढकी हुई"
  },
  {
    word: "cowardice",
    meaning: "कायरता"
  },
  {
    word: "cradle",
    meaning: "झूला, पालना"
  },
  {
    word: "craft",
    meaning: "शिल्प, दस्तकारी"
  },
  {
    word: "cranes",
    meaning: "बगुले"
  },
  {
    word: "crawl",
    meaning: "रेंगना"
  },
  {
    word: "creation",
    meaning: "संरचना"
  },
  {
    word: "creativity",
    meaning: "रचना"
  },
  {
    word: "creature",
    meaning: "प्राणी"
  },
  {
    word: "credit",
    meaning: "लाभ"
  },
  {
    word: "creep",
    meaning: "रेंगना"
  },
  {
    word: "crescendo",
    meaning: "धीरे-धीरे बढ़कर चरम पर ले जाना"
  },
  {
    word: "cry",
    meaning: "चिल्लाना"
  },
  {
    word: "crime",
    meaning: "अपराध"
  },
  {
    word: "cringe",
    meaning: "प्रणाम करना"
  },
  {
    word: "crisis",
    meaning: "संकट, संकटावस्था"
  },
  {
    word: "crisp",
    meaning: "करकरफ़ लगा"
  },
  {
    word: "critical",
    meaning: "शोचनीय"
  },
  {
    word: "crop",
    meaning: "फ़सल"
  },
  {
    word: "crowd",
    meaning: "भीड़"
  },
  {
    word: "crown",
    meaning: "मुकुट"
  },
  {
    word: "cruel",
    meaning: "दुष्ट, निर्दयी"
  },
  {
    word: "cruelty",
    meaning: "निर्दयता"
  },
  {
    word: "crumple",
    meaning: "सिकुड़ना, मुझाना"
  },
  {
    word: "crunch",
    meaning: "चबाना"
  },
  {
    word: "crush",
    meaning: "कुचलना, मिटा देना"
  },
  {
    word: "crystal",
    meaning: "पारदर्शी काँच"
  },
  {
    word: "culprit",
    meaning: "अपराधी"
  },
  {
    word: "cultivate",
    meaning: "विकसित करना"
  },
  {
    word: "cultivator",
    meaning: "किसान, अनाज उत्पन्न करने वाला"
  },
  {
    word: "cultural",
    meaning: "सांस्कृतिक"
  },
  {
    word: "cunning",
    meaning: "चालबाज"
  },
  {
    word: "cupboard door",
    meaning: "अलमारी का दरवाजा"
  },
  {
    word: "cure",
    meaning: "इलाज करना"
  },
  {
    word: "curious",
    meaning: "जिज्ञासा"
  },
  {
    word: "curl",
    meaning: "लपेटना"
  },
  {
    word: "curly",
    meaning: "घुँघराले"
  },
  {
    word: "curse",
    meaning: "अभिशाप"
  },
  {
    word: "deity",
    meaning: "देवता"
  },
  {
    word: "delegate",
    meaning: "प्रतिनिधि"
  },
  {
    word: "delicious",
    meaning: "स्वादिष्ट"
  },
  {
    word: "diligent",
    meaning: "लगन वाला, मेहनती"
  },
  {
    word: "delight",
    meaning: "प्रसन्नता"
  },
  {
    word: "deliver",
    meaning: "देना"
  },
  {
    word: "democracy",
    meaning: "लोकतन्त्र"
  },
  {
    word: "demoralise",
    meaning: "हौसला गिरना, मनोबल गिरना"
  },
  {
    word: "denomination",
    meaning: "मूल्यवर्ग"
  },
  {
    word: "dentist",
    meaning: "दाँतों का डॉक्टर"
  },
  {
    word: "depart",
    meaning: "विरोह"
  },
  {
    word: "departure",
    meaning: "गमन"
  },
  {
    word: "depend",
    meaning: "निर्भर"
  },
  {
    word: "deplorable",
    meaning: "निन्दनीय, बुरा"
  },
  {
    word: "deposit",
    meaning: "जमा करना"
  },
  {
    word: "deport",
    meaning: "देश निकाला, निर्वासित करना"
  },
  {
    word: "derby",
    meaning: "घुड़दौड़ का स्टेडियम इंग्लैण्ड में"
  },
  {
    word: "derive",
    meaning: "लिया जाना"
  },
  {
    word: "descend",
    meaning: "नीचे उतरना"
  },
  {
    word: "descendant",
    meaning: "वंशज"
  },
  {
    word: "desended",
    meaning: "वंशज होना, से उत्पन्न होना"
  },
  {
    word: "describe",
    meaning: "वर्णन करना"
  },
  {
    word: "description",
    meaning: "वर्णन"
  },
  {
    word: "desert",
    meaning: "सुनसान, त्यागना"
  },
  {
    word: "desire",
    meaning: "इच्छा, आकांक्षा"
  },
  {
    word: "desk",
    meaning: "बैठने का स्टूल"
  },
  {
    word: "despair",
    meaning: "निराशा"
  },
  {
    word: "desperate",
    meaning: "निराशाजनक, मायूस"
  },
  {
    word: "despite",
    meaning: "इसके अलावा"
  },
  {
    word: "detach",
    meaning: "अलग या पृथक करना"
  },
  {
    word: "determine",
    meaning: "निश्चय करना"
  },
  {
    word: "develop",
    meaning: "विकसित करना"
  },
  {
    word: "development",
    meaning: "विकास"
  },
  {
    word: "devote",
    meaning: "लगाना"
  },
  {
    word: "devotion",
    meaning: "धर्मनिष्ठा, भक्ति"
  },
  {
    word: "dialect",
    meaning: "स्थानीय बोली भाषा"
  },
  {
    word: "diamond",
    meaning: "हीरा"
  },
  {
    word: "dictate",
    meaning: "लिखवाना, आज्ञा देना"
  },
  {
    word: "dictation",
    meaning: "आदेश, लिखवाई"
  },
  {
    word: "dictionary",
    meaning: "शब्दकोष"
  },
  {
    word: "dig",
    meaning: "खोदना"
  },
  {
    word: "digestion",
    meaning: "हाज़मा, पाचन"
  },
  {
    word: "dignity",
    meaning: "शान"
  },
  {
    word: "dilated",
    meaning: "फैले हुए"
  },
  {
    word: "diligent",
    meaning: "परिश्रमी, एकाग्रचित्त"
  },
  {
    word: "dip",
    meaning: "डुबोना"
  },
  {
    word: "dirt",
    meaning: "धूल"
  },
  {
    word: "disability",
    meaning: "अक्षमता"
  },
  {
    word: "disabled",
    meaning: "अक्षम"
  },
  {
    word: "disappear",
    meaning: "विलुप्त होना"
  },
  {
    word: "disappoint",
    meaning: "निराश करना"
  },
  {
    word: "disaster",
    meaning: "अकस्मात होने वाला विनाश"
  },
  {
    word: "disbelief",
    meaning: "अविश्वास"
  },
  {
    word: "disciple",
    meaning: "अनुयायी, शिष्य"
  },
  {
    word: "discipline",
    meaning: "अनुशासन"
  },
  {
    word: "discomfort",
    meaning: "कष्ट"
  },
  {
    word: "discover",
    meaning: "खोजना"
  },
  {
    word: "discussion",
    meaning: "वाद-विवाद, वार्तालाप"
  },
  {
    word: "disease",
    meaning: "रोग"
  },
  {
    word: "disfiguring",
    meaning: "सौन्दर्य नष्ट करने वाली, कुरूप बनाने वाली"
  },
  {
    word: "disgrace",
    meaning: "अनादर"
  },
  {
    word: "disgusting",
    meaning: "घृणास्पद"
  },
  {
    word: "discharge",
    meaning: "छोड़ देना, मुक्त करना"
  },
  {
    word: "dismiss",
    meaning: "बर्खास्त कर देना"
  },
  {
    word: "dismount",
    meaning: "घोड़े से नीचे उतरना"
  },
  {
    word: "disobey",
    meaning: "आज्ञा का पालन नहीं करना या मना करना"
  },
  {
    word: "dispel",
    meaning: "छिन्न-भिन्न करना, भाग देना"
  },
  {
    word: "dispensing with",
    meaning: "किसी चीज़ के बिना काम चला लेना"
  },
  {
    word: "disperse",
    meaning: "तितर-बितर होना"
  },
  {
    word: "display",
    meaning: "दिखाना"
  },
  {
    word: "displeasure",
    meaning: "नाख़ुशी, अप्रसन्नता"
  },
  {
    word: "disposal",
    meaning: "निकलवाना, निपटाना"
  },
  {
    word: "dispute",
    meaning: "झगड़ा"
  },
  {
    word: "disregard",
    meaning: "अपमान"
  },
  {
    word: "distance",
    meaning: "दूरी"
  },
  {
    word: "distinguish",
    meaning: "भेद करना, अन्तर बताना"
  },
  {
    word: "destiny",
    meaning: "भाग्य"
  },
  {
    word: "distort",
    meaning: "विकृत करना"
  },
  {
    word: "distress",
    meaning: "निराश"
  },
  {
    word: "district",
    meaning: "ज़िला"
  },
  {
    word: "disturb",
    meaning: "विचलित, सताना"
  },
  {
    word: "diversity",
    meaning: "भिन्नता"
  },
  {
    word: "dizzy",
    meaning: "चक्कर आना"
  },
  {
    word: "document",
    meaning: "दस्तावेज़"
  },
  {
    word: "domain",
    meaning: "साम्राज्य"
  },
  {
    word: "dome",
    meaning: "गुम्बद"
  },
  {
    word: "domestic",
    meaning: "घरेलू"
  },
  {
    word: "dominion",
    meaning: "अधिकार क्षेत्र"
  },
  {
    word: "door steps",
    meaning: "दरवाज़े की पैड़ी"
  },
  {
    word: "dormitory",
    meaning: "कई बिस्तरों वाला लम्बा शयनगार"
  },
  {
    word: "double",
    meaning: "दोगुना"
  },
  {
    word: "doubt",
    meaning: "सन्देह"
  },
  {
    word: "down stair",
    meaning: "सीढ़ियों के नीचे"
  },
  {
    word: "downtrodden",
    meaning: "गरीब (दबे हुए)"
  },
  {
    word: "dowry",
    meaning: "दहेज"
  },
  {
    word: "drain",
    meaning: "नाली"
  },
  {
    word: "drainage",
    meaning: "जल निकास"
  },
  {
    word: "dramatic",
    meaning: "नाटकीय"
  },
  {
    word: "dreadful",
    meaning: "भयानक"
  },
  {
    word: "drag",
    meaning: "घसीटना"
  },
  {
    word: "dream",
    meaning: "सपना"
  },
  {
    word: "draw",
    meaning: "खींचना"
  },
  {
    word: "dry",
    meaning: "सूखा"
  },
  {
    word: "drop",
    meaning: "गिरना"
  },
  {
    word: "drive",
    meaning: "लाना, चलाना"
  },
  {
    word: "drowsiness",
    meaning: "झपकी"
  },
  {
    word: "due to",
    meaning: "के कारण से"
  },
  {
    word: "dull",
    meaning: "मन्दबुद्धि"
  },
  {
    word: "duly",
    meaning: "उचित ढंग से"
  },
  {
    word: "dump",
    meaning: "झोंकना, पटकना, ढेर लगाना"
  },
  {
    word: "dung",
    meaning: "गोबर"
  },
  {
    word: "durable",
    meaning: "स्थायी, टिकाऊ"
  },
  {
    word: "during",
    meaning: "के दौरान"
  },
  {
    word: "dust",
    meaning: "मिट्टी"
  },
  {
    word: "duty",
    meaning: "कर्तव्य"
  },
  {
    word: "dynamic",
    meaning: "सक्रिय, गतिशील"
  },
  {
    word: "dynasty",
    meaning: "वंश"
  },
  {
    word: "eager",
    meaning: "उत्सुक"
  },
  {
    word: "earn",
    meaning: "प्राप्त करना"
  },
  {
    word: "earnings",
    meaning: "कमाना"
  },
  {
    word: "ear ring",
    meaning: "झुमका"
  },
  {
    word: "earthenware",
    meaning: "मिट्टी से बने बर्तन व अन्य सामान"
  },
  {
    word: "ease",
    meaning: "आराम से"
  },
  {
    word: "echo",
    meaning: "अनुरूंज"
  },
  {
    word: "eclipse",
    meaning: "ग्रहण"
  },
  {
    word: "economise",
    meaning: "मितव्ययिता"
  },
  {
    word: "ecstasy",
    meaning: "अति आनन्द"
  },
  {
    word: "edge",
    meaning: "किनारा"
  },
  {
    word: "educated",
    meaning: "शिक्षित"
  },
  {
    word: "effectiveness",
    meaning: "प्रभावकारिता"
  },
  {
    word: "effigy",
    meaning: "पुतला"
  },
  {
    word: "effort",
    meaning: "प्रयास"
  },
  {
    word: "eggs",
    meaning: "अण्डे"
  },
  {
    word: "Egypt",
    meaning: "मिस्र देश"
  },
  {
    word: "elated",
    meaning: "उत्साहित"
  },
  {
    word: "elder",
    meaning: "बड़ा"
  },
  {
    word: "elect",
    meaning: "चुनना"
  },
  {
    word: "electric",
    meaning: "बिजली का"
  },
  {
    word: "electrified",
    meaning: "ख़लबली मचा दी, सनसनी फ़ैला दी"
  },
  {
    word: "electorate",
    meaning: "मतदाता"
  },
  {
    word: "elevate",
    meaning: "ऊँचा उठाना"
  },
  {
    word: "elite",
    meaning: "उच्च वर्ग"
  },
  {
    word: "else",
    meaning: "अन्य, अथवा"
  },
  {
    word: "elsewhere",
    meaning: "अन्य कहीं"
  },
  {
    word: "elusive",
    meaning: "छली"
  },
  {
    word: "embark",
    meaning: "जहाज़ पर चढ़ना, सम्मिलित होना"
  },
  {
    word: "embarrassment",
    meaning: "घबराहट, गड़बड़ी"
  },
  {
    word: "embrace",
    meaning: "गले लगाना"
  },
  {
    word: "emergence",
    meaning: "उभार"
  },
  {
    word: "empire",
    meaning: "साम्राज्य"
  },
  {
    word: "employment",
    meaning: "रोज़गार, काम-धन्धा"
  },
  {
    word: "enable",
    meaning: "योग्य करना"
  },
  {
    word: "encamp",
    meaning: "इकट्ठे होना"
  },
  {
    word: "encouragement",
    meaning: "साहस"
  },
  {
    word: "encumber",
    meaning: "भार ग्रस्त करना"
  },
  {
    word: "end up",
    meaning: "किसी स्थिति में पहुँचना"
  },
  {
    word: "endeavour",
    meaning: "प्रयास"
  },
  {
    word: "enemies",
    meaning: "शत्रु"
  },
  {
    word: "energetic",
    meaning: "ऊर्जावान"
  },
  {
    word: "engage",
    meaning: "वचनबद्ध होना"
  },
  {
    word: "engulf",
    meaning: "घेर लेना, निगल लेना"
  },
  {
    word: "enhance",
    meaning: "बढ़ाना, सुधारना"
  },
  {
    word: "enjoyable",
    meaning: "आनन्ददायक"
  },
  {
    word: "enormous",
    meaning: "बड़ा, सारा"
  },
  {
    word: "enough",
    meaning: "पर्याप्त"
  },
  {
    word: "enquire",
    meaning: "पूछताछ करना"
  },
  {
    word: "enter",
    meaning: "प्रवेश"
  },
  {
    word: "enterprising",
    meaning: "उद्यमी, साहसी"
  },
  {
    word: "entertain",
    meaning: "सत्कार करना, मनोरंजन करना"
  },
  {
    word: "enthusiasm",
    meaning: "उत्साह"
  },
  {
    word: "entirely",
    meaning: "पूर्णतया"
  },
  {
    word: "epidemic",
    meaning: "महामारी"
  },
  {
    word: "epoch",
    meaning: "काल"
  },
  {
    word: "equator",
    meaning: "भूमध्य रेखा"
  },
  {
    word: "escape",
    meaning: "छुटकारा मिलना, बचना"
  },
  {
    word: "eskimos",
    meaning: "उत्तरी ध्रुव प्रदेश के आस-पास रहने वाली जाति"
  },
  {
    word: "essential",
    meaning: "आवश्यक"
  },
  {
    word: "establish",
    meaning: "संगठित करना, नींव डालना"
  },
  {
    word: "etiquette",
    meaning: "शिष्टाचार"
  },
  {
    word: "Europeanization",
    meaning: "यूरोपीय निवासियों का अनुसरण"
  },
  {
    word: "evade",
    meaning: "कतराकर निकलना, दूर भागना"
  },
  {
    word: "eve",
    meaning: "अवसर"
  },
  {
    word: "even",
    meaning: "यहाँ तक कि"
  },
  {
    word: "everything",
    meaning: "प्रत्येक वस्तु"
  },
  {
    word: "evidence",
    meaning: "प्रमाण"
  },
  {
    word: "evidently",
    meaning: "स्पष्टतया, प्रमाणित रूप से"
  },
  {
    word: "evil eye",
    meaning: "बुरी नज़र"
  },
  {
    word: "evil men",
    meaning: "बुरे आदमी"
  },
  {
    word: "evil spirit",
    meaning: "दुष्ट आत्मा"
  },
  {
    word: "exactly",
    meaning: "बिल्कुल, सही रूप से"
  },
  {
    word: "examine",
    meaning: "जाँच करना"
  },
  {
    word: "excellent",
    meaning: "शानदार, श्रेष्ठ"
  },
  {
    word: "except",
    meaning: "सिवाय"
  },
  {
    word: "exceptionally",
    meaning: "असाधारण रूप से"
  },
  {
    word: "exchange",
    meaning: "विनिमय व आदान-प्रदान"
  },
  {
    word: "excitedly",
    meaning: "उत्तेजित होते हुए"
  },
  {
    word: "excitement",
    meaning: "उत्तेजना"
  },
  {
    word: "exciting",
    meaning: "मजेदार"
  },
  {
    word: "exclaimed",
    meaning: "आश्चर्य से"
  },
  {
    word: "ex-communication",
    meaning: "धर्म आदि से बहिष्कृत करना"
  },
  {
    word: "exhausted",
    meaning: "थका-माँदा"
  },
  {
    word: "exhibition",
    meaning: "प्रदर्शन"
  },
  {
    word: "exile",
    meaning: "वनवास"
  },
  {
    word: "exist",
    meaning: "अस्तित्व में होना या रहना"
  },
  {
    word: "existence",
    meaning: "अस्तित्व"
  },
  {
    word: "expect",
    meaning: "आशा करना"
  },
  {
    word: "expel",
    meaning: "निकालकर करना"
  },
  {
    word: "expenditure",
    meaning: "ख़र्ची"
  },
  {
    word: "expenses",
    meaning: "ख़र्चे"
  },
  {
    word: "expensive",
    meaning: "ख़र्चीला"
  },
  {
    word: "experienced",
    meaning: "अनुभवी"
  },
  {
    word: "explain",
    meaning: "व्याख्या करना"
  },
  {
    word: "exploitation",
    meaning: "शोषण"
  },
  {
    word: "exploration",
    meaning: "अनुसंधान, खोज यात्रा"
  },
  {
    word: "export",
    meaning: "निर्यात करना"
  },
  {
    word: "expose",
    meaning: "उघाड़ना, अनावृत करना"
  },
  {
    word: "express",
    meaning: "व्यक्त करना"
  },
  {
    word: "expression",
    meaning: "भाव"
  },
  {
    word: "extended",
    meaning: "बढ़ाया गया"
  },
  {
    word: "extremely",
    meaning: "सर्वथा, अत्याधिक रूप से"
  },
  {
    word: "extrovert",
    meaning: "बहिर्मुखी"
  },
  {
    word: "eyebrows",
    meaning: "भौं"
  },
  {
    word: "eyewitness",
    meaning: "चश्मदीद गवाह"
  },
  {
    word: "fabricate",
    meaning: "झूठी कहानी बनाना"
  },
  {
    word: "face",
    meaning: "मुखाबिंद होना"
  },
  {
    word: "facility",
    meaning: "सुविधा, साधन"
  },
  {
    word: "fact",
    meaning: "तथ्य"
  },
  {
    word: "faint",
    meaning: "कमज़ोर"
  },
  {
    word: "fair play",
    meaning: "न्याय व्यवहार, ईमानदारी"
  },
  {
    word: "fair",
    meaning: "साफ, सुन्दर"
  },
  {
    word: "faith",
    meaning: "विश्वास"
  },
  {
    word: "fall",
    meaning: "पतझड़"
  },
  {
    word: "fame",
    meaning: "यश, प्रसिद्ध"
  },
  {
    word: "familiar",
    meaning: "परिचित"
  },
  {
    word: "famous",
    meaning: "प्रसिद्ध"
  },
  {
    word: "fancy",
    meaning: "कल्पना"
  },
  {
    word: "far away",
    meaning: "बहुत दूर"
  },
  {
    word: "far off",
    meaning: "दूर के"
  },
  {
    word: "far",
    meaning: "दूर"
  },
  {
    word: "fare",
    meaning: "किराया"
  },
  {
    word: "farthing",
    meaning: "बहुत छोटा सिक्का"
  },
  {
    word: "fascinate",
    meaning: "मोह लेना"
  },
  {
    word: "fashionable",
    meaning: "रीति, लोकाचार के अनुरूप"
  },
  {
    word: "faster",
    meaning: "ज़्यादा तेज"
  },
  {
    word: "fatal",
    meaning: "प्राणनाशक"
  },
  {
    word: "fault",
    meaning: "दोष, दुर्गुण"
  },
  {
    word: "favourable",
    meaning: "पक्ष में"
  },
  {
    word: "favour",
    meaning: "पसन्द करना"
  },
  {
    word: "fear",
    meaning: "भय"
  },
  {
    word: "fearless",
    meaning: "निडर"
  },
  {
    word: "feast",
    meaning: "भोज, उत्सव"
  },
  {
    word: "feathers",
    meaning: "पंख"
  },
  {
    word: "feebly",
    meaning: "धीमी आवाज़ में"
  },
  {
    word: "feeling",
    meaning: "भावना"
  },
  {
    word: "felicitation",
    meaning: "आनन्द"
  },
  {
    word: "fellow",
    meaning: "व्यक्ति, साथी"
  },
  {
    word: "female",
    meaning: "मादा"
  },
  {
    word: "fence",
    meaning: "दीवार"
  },
  {
    word: "ferocious",
    meaning: "ख़ूंख़ार"
  },
  {
    word: "fertile",
    meaning: "उपजाऊ"
  },
  {
    word: "fervour",
    meaning: "तीव्रता"
  },
  {
    word: "festival",
    meaning: "पर्व, उत्सव, त्यौहार"
  },
  {
    word: "fetch",
    meaning: "लाना"
  },
  {
    word: "fevered",
    meaning: "ज्वर से ग्रसित"
  },
  {
    word: "few yards",
    meaning: "कुछ गज़"
  },
  {
    word: "fields",
    meaning: "खेत"
  },
  {
    word: "fiercely",
    meaning: "जोर से"
  },
  {
    word: "fig tree",
    meaning: "अंजीर का पेड़"
  },
  {
    word: "fight",
    meaning: "लड़ना"
  },
  {
    word: "finally",
    meaning: "अनन्ततः"
  },
  {
    word: "find",
    meaning: "पाना"
  },
  {
    word: "fine",
    meaning: "महीन, पतली"
  },
  {
    word: "finishing touch",
    meaning: "अंतिम चरण"
  },
  {
    word: "finishing",
    meaning: "समाप्त करते हुए"
  },
  {
    word: "firewood",
    meaning: "जलाने की लकड़ियाँ"
  },
  {
    word: "firmly",
    meaning: "मज़बूती से"
  },
  {
    word: "fitting",
    meaning: "लायक"
  },
  {
    word: "fixed",
    meaning: "नियत"
  },
  {
    word: "flag",
    meaning: "झण्डा"
  },
  {
    word: "flamboyant",
    meaning: "उज्जवल, भड़कीला"
  },
  {
    word: "flee",
    meaning: "भाग जाना"
  },
  {
    word: "fleeter",
    meaning: "तेज"
  },
  {
    word: "flesh",
    meaning: "माँस"
  },
  {
    word: "fly",
    meaning: "उड़ना"
  },
  {
    word: "flock",
    meaning: "झुण्ड"
  },
  {
    word: "flood",
    meaning: "बाढ़"
  },
  {
    word: "floor",
    meaning: "फ़र्श"
  },
  {
    word: "flour",
    meaning: "आटा"
  }

];

// Function to shuffle array
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}


// Get all vocab
app.get("/vocab/all", (req, res) => {
  res.json(vocabulary);
});

// API endpoint: Get random vocabularies
app.get("/vocab/random", (req, res) => {
  let count = parseInt(req.query.count) || vocabulary.length; // default all words
  const shuffled = shuffleArray([...vocabulary]);

  // Limit by count
  const result = shuffled.slice(0, count);
  res.json(result);
});

// Add new vocabulary (in-memory)
app.post("/vocab/add", (req, res) => {
  const { word, meaning } = req.body;

  if (!word || !meaning) {
    return res.status(400).json({ error: "word and meaning are required" });
  }

  // Check duplicate
  const exists = vocabulary.find(v => v.word.toLowerCase() === word.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: "word already exists" });
  }

  // Add new word
  vocabulary.push({ word, meaning });
  res.json({ message: "Word added successfully",  word, meaning });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
