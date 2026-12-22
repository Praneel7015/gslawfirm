import type { Metadata } from "next";

import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { founder } from "@/content/founder";
import { firm } from "@/content/firm";
import type { PracticeSlug } from "@/content/practice-areas";

type MetadataCopy = {
  title: string;
  description: string;
};

type MetadataEntry = {
  path: string;
  copy: Record<Locale, MetadataCopy>;
};

const localizedMetadata = {
  home: {
    path: "/",
    copy: {
      en: {
        title: "GS Law Firm | Adv. Aitha Sunitha, Kondapur, Hyderabad",
        description:
          "GS Law Firm is Adv. Aitha Sunitha’s practice in Kondapur, Hyderabad. She handles criminal cases, bail applications, family matters and property disputes.",
      },
      hi: {
        title: "GS Law Firm | एडवोकेट ऐथा सुनीता, कोंडापुर, हैदराबाद",
        description:
          "कोंडापुर, हैदराबाद में GS Law Firm की संस्थापक एडवोकेट ऐथा सुनीता आपराधिक मुकदमे, ज़मानत आवेदन, पारिवारिक मामले और संपत्ति विवाद देखती हैं।",
      },
      te: {
        title: "GS Law Firm | అడ్వకేట్ ఐతా సునీత, కొండాపూర్, హైదరాబాద్",
        description:
          "హైదరాబాద్‌లోని కొండాపూర్‌లో GS Law Firm వ్యవస్థాపకురాలు అడ్వకేట్ ఐతా సునీత క్రిమినల్ కేసులు, బెయిల్ దరఖాస్తులు, కుటుంబ, ఆస్తి వివాదాలు చూస్తారు.",
      },
    },
  },
  practice: {
    path: "/practice",
    copy: {
      en: {
        title: `Legal Practice Areas in Hyderabad | ${firm.name}`,
        description:
          "Criminal, civil, property, commercial, succession and High Court practice areas at GS Law Firm in Kondapur, Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में कानूनी प्रैक्टिस क्षेत्र | ${firm.name}`,
        description:
          "GS Law Firm, कोंडापुर हैदराबाद में आपराधिक, दीवानी, संपत्ति, वाणिज्यिक, उत्तराधिकार और हाई कोर्ट मामलों की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో న్యాయ ప్రాక్టీస్ రంగాలు | ${firm.name}`,
        description:
          "GS Law Firm, కొండాపూర్ హైదరాబాద్‌లో క్రిమినల్, సివిల్, ఆస్తి, వాణిజ్య, వారసత్వ మరియు హైకోర్టు విషయాల సమాచారం.",
      },
    },
  },
  practiceCriminal: {
    path: "/practice/criminal",
    copy: {
      en: {
        title: `Criminal Litigation in Hyderabad | ${firm.name}`,
        description:
          "Criminal-litigation information for bail, anticipatory bail, FIRs, trials, appeals and criminal-court stages in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में आपराधिक मुकदमे | ${firm.name}`,
        description:
          "ज़मानत, अग्रिम ज़मानत, FIR, ट्रायल, अपील और आपराधिक अदालत के चरणों पर GS Law Firm, कोंडापुर हैदराबाद की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో క్రిమినల్ లిటిగేషన్ | ${firm.name}`,
        description:
          "బెయిల్, ముందస్తు బెయిల్, FIR, ట్రయల్, అప్పీలు మరియు క్రిమినల్ కోర్టు దశలపై GS Law Firm, కొండాపూర్ హైదరాబాద్ సమాచారం.",
      },
    },
  },
  practiceCivil: {
    path: "/practice/civil",
    copy: {
      en: {
        title: `Civil and Property Disputes in Hyderabad | ${firm.name}`,
        description:
          "Civil and property-dispute information for title, tenancy, contract, consumer, injunction and court-stage questions in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में दीवानी और संपत्ति विवाद | ${firm.name}`,
        description:
          "टाइटल, किरायेदारी, contract, consumer, injunction और दीवानी अदालत के चरणों पर GS Law Firm, कोंडापुर हैदराबाद की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో సివిల్ మరియు ఆస్తి వివాదాలు | ${firm.name}`,
        description:
          "టైటిల్, అద్దె, contract, consumer, injunction మరియు సివిల్ కోర్టు దశలపై GS Law Firm, కొండాపూర్ హైదరాబాద్ సమాచారం.",
      },
    },
  },
  practiceCorporate: {
    path: "/practice/corporate",
    copy: {
      en: {
        title: `Corporate and Commercial Matters in Hyderabad | ${firm.name}`,
        description:
          "Corporate and commercial information for contracts, compliance, shareholder matters, vendor documents and small-business disputes in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में कॉर्पोरेट और वाणिज्यिक मामले | ${firm.name}`,
        description:
          "contracts, compliance, shareholder matters, vendor documents और छोटे व्यवसाय विवादों पर GS Law Firm, कोंडापुर हैदराबाद की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో కార్పొరేట్ మరియు వాణిజ్య విషయాలు | ${firm.name}`,
        description:
          "contracts, compliance, shareholder matters, vendor documents మరియు చిన్న వ్యాపార వివాదాలపై GS Law Firm, కొండాపూర్ హైదరాబాద్ సమాచారం.",
      },
    },
  },
  practiceWillSuccession: {
    path: "/practice/will-succession",
    copy: {
      en: {
        title: `Wills, Trusts and Succession in Hyderabad | ${firm.name}`,
        description:
          "Will, probate, letters of administration, succession-certificate, inheritance-dispute and family-settlement information in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में वसीयत, ट्रस्ट और उत्तराधिकार | ${firm.name}`,
        description:
          "वसीयत, probate, letters of administration, succession certificate, विरासत विवाद और family settlement पर हैदराबाद की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో విల్లు, ట్రస్టులు మరియు వారసత్వం | ${firm.name}`,
        description:
          "విల్లు, probate, letters of administration, succession certificate, వారసత్వ వివాదం మరియు family settlementపై హైదరాబాద్ సమాచారం.",
      },
    },
  },
  practiceHighCourt: {
    path: "/practice/high-court",
    copy: {
      en: {
        title: `Telangana High Court Practice | ${firm.name} Hyderabad`,
        description:
          "Telangana High Court information for writ petitions, criminal and civil revisions, quashing petitions, appeals and High Court bail.",
      },
      hi: {
        title: `तेलंगाना हाई कोर्ट प्रैक्टिस | ${firm.name} हैदराबाद`,
        description:
          "writ petitions, criminal और civil revisions, quashing petitions, appeals और High Court bail पर तेलंगाना हाई कोर्ट जानकारी.",
      },
      te: {
        title: `తెలంగాణ హైకోర్టు ప్రాక్టీస్ | ${firm.name} హైదరాబాద్`,
        description:
          "writ petitions, criminal మరియు civil revisions, quashing petitions, appeals మరియు High Court bailపై తెలంగాణ హైకోర్టు సమాచారం.",
      },
    },
  },
  about: {
    path: "/about",
    copy: {
      en: {
        title: `About Adv. Aitha Sunitha | ${firm.name} Hyderabad`,
        description:
          `Adv. Aitha Sunitha (Sunitha Sindhole) has practised law since ${founder.practiceSince}. She founded GS Law Firm in Kondapur, Hyderabad, in ${firm.established}.`,
      },
      hi: {
        title: `अधिवक्ता ऐथा सुनीता के बारे में | ${firm.name} हैदराबाद`,
        description:
          `एडवोकेट ऐथा सुनीता ${founder.practiceSince} से वकालत कर रही हैं। उन्होंने ${firm.established} में कोंडापुर, हैदराबाद में GS Law Firm की स्थापना की।`,
      },
      te: {
        title: `అడ్వ. ఐతా సునీత గురించి | ${firm.name} హైదరాబాద్`,
        description:
          `అడ్వకేట్ ఐతా సునీత ${founder.practiceSince} నుంచి న్యాయవాదిగా పనిచేస్తున్నారు. ఆమె ${firm.established}లో హైదరాబాద్‌లోని కొండాపూర్‌లో GS Law Firm స్థాపించారు.`,
      },
    },
  },
  contact: {
    path: "/contact",
    copy: {
      en: {
        title: `Contact ${firm.name} | Kondapur Hyderabad`,
        description:
          "Contact GS Law Firm by phone, email or confidential enquiry form from Kondapur, Hyderabad, serving Gachibowli, Miyapur, Nallagandla and nearby areas.",
      },
      hi: {
        title: `${firm.name} से संपर्क करें | कोंडापुर हैदराबाद`,
        description:
          "कोंडापुर, हैदराबाद से GS Law Firm को फोन, ईमेल या गोपनीय पूछताछ फॉर्म के जरिए संपर्क करने की जानकारी.",
      },
      te: {
        title: `${firm.name}ను సంప్రదించండి | కొండాపూర్ హైదరాబాద్`,
        description:
          "కొండాపూర్, హైదరాబాద్ నుండి GS Law Firmను ఫోన్, ఇమెయిల్ లేదా గోప్య విచారణ ఫారమ్ ద్వారా సంప్రదించే సమాచారం.",
      },
    },
  },
  kondapurLegalServices: {
    path: "/kondapur-legal-services",
    copy: {
      en: {
        title: `Kondapur Legal Services | ${firm.name} Hyderabad`,
        description:
          "Find GS Law Firm in Sri Ramnagar Block C, Kondapur, Hyderabad. Check office hours, directions and how to arrange a meeting with Adv. Aitha Sunitha.",
      },
      hi: {
        title: `कोंडापुर कानूनी सेवाएं | ${firm.name} हैदराबाद`,
        description:
          "GS Law Firm के कोंडापुर कार्यालय, नजदीकी हैदराबाद क्षेत्रों, प्रैक्टिस क्षेत्रों और गोपनीय पूछताछ के रास्ते की जानकारी.",
      },
      te: {
        title: `కొండాపూర్ న్యాయ సేవలు | ${firm.name} హైదరాబాద్`,
        description:
          "GS Law Firm కొండాపూర్ కార్యాలయం, సమీప హైదరాబాద్ ప్రాంతాలు, ప్రాక్టీస్ రంగాలు మరియు గోప్య విచారణ మార్గం గురించి సమాచారం.",
      },
    },
  },
  legalStatisticsHyderabad: {
    path: "/legal-statistics-hyderabad",
    copy: {
      en: {
        title: `Legal Statistics for Hyderabad and Telangana | ${firm.name}`,
        description:
          "Court statistics, case-pendency data and legal-process context for Hyderabad and Telangana: cyber crime, property, consumer, cheque-bounce and criminal figures.",
      },
      hi: {
        title: `हैदराबाद और तेलंगाना के लिए कानूनी आँकड़े | ${firm.name}`,
        description:
          "हैदराबाद और तेलंगाना के लिए न्यायालय आँकड़े, मामला-लंबितता और कानूनी प्रक्रिया संदर्भ: साइबर क्राइम, संपत्ति, उपभोक्ता, चेक बाउंस और आपराधिक मामले।",
      },
      te: {
        title: `హైదరాబాద్ మరియు తెలంగాణ న్యాయ గణాంకాలు | ${firm.name}`,
        description:
          "హైదరాబాద్, తెలంగాణ కోర్టు గణాంకాలు, కేసు పెండింగ్ సమాచారం, న్యాయ ప్రక్రియ సందర్భం: సైబర్ క్రైమ్, ఆస్తి, వినియోగదారు, చెక్ బౌన్స్, క్రిమినల్ వివరాలు.",
      },
    },
  },
  resourcesIndex: {
    path: "/resources",
    copy: {
      en: {
        title: `Legal Resources and Guides for Hyderabad | ${firm.name}`,
        description:
          "Plain-language legal guides and resources for people dealing with court matters, notices, property, contracts and criminal questions in Hyderabad, Telangana.",
      },
      hi: {
        title: `हैदराबाद के लिए कानूनी संसाधन और गाइड | ${firm.name}`,
        description:
          "हैदराबाद, तेलंगाना में अदालत मामलों, नोटिस, संपत्ति, अनुबंध और आपराधिक प्रश्नों से जूझने वाले लोगों के लिए सरल-भाषा कानूनी गाइड और संसाधन.",
      },
      te: {
        title: `హైదరాబాద్ కోసం న్యాయ వనరులు మరియు గైడ్‌లు | ${firm.name}`,
        description:
          "హైదరాబాద్, తెలంగాణలో కోర్టు విషయాలు, నోటీసులు, ఆస్తి, ఒప్పందాలు మరియు క్రిమినల్ ప్రశ్నలతో వ్యవహరించే వారికి సాదా-భాషా న్యాయ గైడ్‌లు మరియు వనరులు.",
      },
    },
  },
  resourceLegalNotice: {
    path: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
    copy: {
      en: {
        title: `Legal Notice Response Guide in Hyderabad | ${firm.name}`,
        description:
          "A checklist for responding to a legal notice in Hyderabad: verify the sender, review deadlines, gather documents and prepare a reply with an advocate.",
      },
      hi: {
        title: `हैदराबाद में कानूनी नोटिस का जवाब | ${firm.name}`,
        description:
          "हैदराबाद में कानूनी नोटिस मिलने पर भेजने वाले की पहचान, समय सीमा और दस्तावेज जांचने तथा अधिवक्ता के साथ जवाब तैयार करने की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో లీగల్ నోటీసుకు జవాబు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో లీగల్ నోటీసు అందినప్పుడు పంపినవారి వివరాలు, గడువు, పత్రాలు పరిశీలించడం మరియు న్యాయవాదితో జవాబు సిద్ధం చేయడంపై సమాచారం.",
      },
    },
  },
  resourceBail: {
    path: "/resources/understanding-bail-in-hyderabad-courts",
    copy: {
      en: {
        title: `Bail Types and Court Guide in Hyderabad | ${firm.name}`,
        description:
          "Understand regular, anticipatory and interim bail in Hyderabad courts, including the application stages, documents, court jurisdiction and hearing process.",
      },
      hi: {
        title: `हैदराबाद अदालतों में ज़मानत के प्रकार | ${firm.name}`,
        description:
          "हैदराबाद की अदालतों में नियमित, अग्रिम और अंतरिम ज़मानत के प्रकार, आवेदन के चरण, जरूरी दस्तावेज, अदालत के अधिकार क्षेत्र और सुनवाई की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్ కోర్టుల్లో బెయిల్ రకాలు | ${firm.name}`,
        description:
          "హైదరాబాద్ కోర్టుల్లో రెగ్యులర్, ముందస్తు మరియు మధ్యంతర బెయిల్ రకాలు, దరఖాస్తు దశలు, అవసరమైన పత్రాలు, కోర్టు పరిధి మరియు విచారణపై సమాచారం.",
      },
    },
  },
  resourcePropertyTitle: {
    path: "/resources/property-title-verification-hyderabad",
    copy: {
      en: {
        title: `Property Title Verification in Hyderabad | ${firm.name}`,
        description:
          "A guide to property title verification in Hyderabad: sale deeds, encumbrance certificates, revenue records, approvals and ownership issues before purchase.",
      },
      hi: {
        title: `हैदराबाद में संपत्ति टाइटल की जांच | ${firm.name}`,
        description:
          "हैदराबाद में संपत्ति खरीदने से पहले बिक्री विलेख, भार प्रमाणपत्र, राजस्व रिकॉर्ड, मंजूरी और स्वामित्व संबंधी समस्याओं की जांच की जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో ఆస్తి టైటిల్ పరిశీలన | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో ఆస్తి కొనుగోలుకు ముందు అమ్మకపు పత్రాలు, ఎన్‌కంబరెన్స్ సర్టిఫికెట్, రెవెన్యూ రికార్డులు, అనుమతులు మరియు యాజమాన్య సమస్యల పరిశీలనపై సమాచారం.",
      },
    },
  },
  continuityOfCounsel: {
    path: "/continuity-of-counsel",
    copy: {
      en: {
        title: `Continuity of Counsel | ${firm.name} Hyderabad`,
        description:
          "Continuity-of-counsel explainer for GS Law Firm in Hyderabad: paper reading, hearing preparation, client communication and court-stage memory.",
      },
      hi: {
        title: `काउंसल की निरंतरता | ${firm.name} हैदराबाद`,
        description:
          "हैदराबाद के GS Law Firm में कागज पढ़ने, सुनवाई की तैयारी, क्लाइंट संवाद और कोर्ट-स्टेज स्मृति पर काउंसल-निरंतरता की जानकारी.",
      },
      te: {
        title: `కౌన్సెల్ నిరంతరత | ${firm.name} హైదరాబాద్`,
        description:
          "హైదరాబాద్‌లోని GS Law Firmలో పత్రాల చదువు, విచారణ సిద్ధత, క్లయింట్ సంభాషణ మరియు కోర్ట్-దశ జ్ఞాపకంపై కౌన్సెల్ నిరంతరత సమాచారం.",
      },
    },
  },
  bail: {
    path: "/bail",
    copy: {
      en: {
        title: `Bail Applications in Hyderabad | ${firm.name}`,
        description:
          "Information on regular bail, anticipatory bail, remand, surety paperwork and criminal-court appearances in Hyderabad, from GS Law Firm in Kondapur.",
      },
      hi: {
        title: `हैदराबाद में ज़मानत आवेदन | ${firm.name}`,
        description:
          "हैदराबाद में नियमित ज़मानत, अग्रिम ज़मानत, रिमांड, जमानती कागज और आपराधिक अदालत उपस्थिति पर सामान्य जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో బెయిల్ దరఖాస్తులు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో రెగ్యులర్ బెయిల్, ముందస్తు బెయిల్, రిమాండ్, ష్యూరిటీ పత్రాలు మరియు క్రిమినల్ కోర్టు హాజరుపై సమాచారం.",
      },
    },
  },
  criminalDefense: {
    path: "/criminal-defense",
    copy: {
      en: {
        title: `Criminal Defense in Hyderabad | ${firm.name}`,
        description:
          "Criminal-defense information for FIRs, complaints, bail stages, remand, trial dates and High Court steps in Hyderabad, from GS Law Firm in Kondapur.",
      },
      hi: {
        title: `हैदराबाद में आपराधिक बचाव | ${firm.name}`,
        description:
          "हैदराबाद में FIR, शिकायत, ज़मानत चरण, रिमांड, ट्रायल तारीखों और हाई कोर्ट कदमों पर आपराधिक-बचाव जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో క్రిమినల్ డిఫెన్స్ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో FIRలు, ఫిర్యాదులు, బెయిల్ దశలు, రిమాండ్, ట్రయల్ తేదీలు మరియు హైకోర్టు చర్యలపై క్రిమినల్ డిఫెన్స్ సమాచారం.",
      },
    },
  },
  propertyDisputes: {
    path: "/property-disputes",
    copy: {
      en: {
        title: `Property Disputes in Hyderabad | ${firm.name}`,
        description:
          "Property-dispute information for title, partition, tenancy, injunction and civil-court steps in Hyderabad, from GS Law Firm in Kondapur.",
      },
      hi: {
        title: `हैदराबाद में संपत्ति विवाद | ${firm.name}`,
        description:
          "हैदराबाद में टाइटल, बंटवारा, किरायेदारी, injunction और दीवानी अदालत के चरणों पर संपत्ति-विवाद जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో ఆస్తి వివాదాలు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో టైటిల్, పంచాయితీ, అద్దె, ఇంజంక్షన్ మరియు సివిల్ కోర్టు దశలపై ఆస్తి వివాద సమాచారం.",
      },
    },
  },
  commercialContracts: {
    path: "/commercial-contracts",
    copy: {
      en: {
        title: `Commercial Contracts in Hyderabad | ${firm.name}`,
        description:
          "Commercial-contract information for vendor, service, employment, contractor, founder, shareholder, NDA and dispute steps in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में वाणिज्यिक अनुबंध | ${firm.name}`,
        description:
          "हैदराबाद में विक्रेता, सेवा, रोजगार, ठेकेदार, NDA, IP असाइनमेंट, नोटिस और व्यापार-विवाद दस्तावेजों पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో వాణిజ్య ఒప్పందాలు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో విక్రేత, సేవ, ఉద్యోగ, కాంట్రాక్టర్, NDA, IP అసైన్‌మెంట్, నోటీసులు మరియు వ్యాపార వివాద పత్రాలపై సమాచారం.",
      },
    },
  },
  successionProbate: {
    path: "/succession-probate",
    copy: {
      en: {
        title: `Succession and Probate in Hyderabad | ${firm.name}`,
        description:
          "Succession and probate information for wills, letters of administration, succession papers, family settlements and inheritance disputes in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में उत्तराधिकार और प्रोबेट | ${firm.name}`,
        description:
          "हैदराबाद में वसीयत, probate, letters of administration, उत्तराधिकार कागज, विरासत विवाद और पारिवारिक समझौता संदर्भ पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో వారసత్వం మరియు ప్రొబేట్ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో విల్లు, ప్రొబేట్, letters of administration, వారసత్వ పత్రాలు, వారసత్వ వివాదాలు మరియు కుటుంబ ఒప్పంద సందర్భంపై సమాచారం.",
      },
    },
  },
  highCourtMatters: {
    path: "/high-court-matters",
    copy: {
      en: {
        title: `Telangana High Court Matters | ${firm.name} Hyderabad`,
        description:
          "High Court matter information for writ petitions, revisions, quashing petitions, second appeals and bail applications in Telangana.",
      },
      hi: {
        title: `तेलंगाना हाई कोर्ट मामले | ${firm.name} हैदराबाद`,
        description:
          "तेलंगाना हाई कोर्ट में writ petition, revision, quashing, second appeal, bail और order review संदर्भ पर हैदराबाद की जानकारी.",
      },
      te: {
        title: `తెలంగాణ హైకోర్టు విషయాలు | ${firm.name} హైదరాబాద్`,
        description:
          "తెలంగాణ హైకోర్టులో writ petition, revision, quashing, second appeal, bail మరియు order review సందర్భంపై హైదరాబాద్ సమాచారం.",
      },
    },
  },
  familyMatrimonial: {
    path: "/family-matrimonial-law",
    copy: {
      en: {
        title: `Family & Matrimonial Law in Hyderabad | ${firm.name}`,
        description: "Divorce, maintenance, child custody and domestic violence in Hyderabad. How marriage records, family court orders and financial papers shape the issues.",
      },
      hi: {
        title: `हैदराबाद में पारिवारिक और वैवाहिक कानून | ${firm.name}`,
        description: "हैदराबाद में तलाक, भरण-पोषण, बच्चों की देखभाल और घरेलू हिंसा के मामलों में लागू कानून, परिवार न्यायालय और ज़रूरी कागज़ात की जानकारी।",
      },
      te: {
        title: `హైదరాబాద్‌లో కుటుంబ, వివాహ చట్టాలు | ${firm.name}`,
        description: "హైదరాబాద్‌లో విడాకులు, భరణం, పిల్లల సంరక్షణ, గృహహింస కేసులకు వర్తించే చట్టాలు, కుటుంబ న్యాయస్థానం, అవసరమైన పత్రాల వివరాలు.",
      },
    },
  },
  bankingFinancial: {
    path: "/banking-financial-matters",
    copy: {
      en: {
        title: `Banking & Financial Matters in Hyderabad | ${firm.name}`,
        description: "Hyderabad banking disputes involving loan recovery, guarantors, SARFAESI notices, cheque bounce, unauthorised payments and RBI complaints.",
      },
      hi: {
        title: `हैदराबाद में बैंकिंग और वित्तीय विवाद | ${firm.name}`,
        description: "हैदराबाद में ऋण वसूली, गारंटी, SARFAESI नोटिस, चेक बाउंस, अनधिकृत भुगतान और आरबीआई लोकपाल की शिकायत प्रक्रिया की जानकारी।",
      },
      te: {
        title: `హైదరాబాద్‌లో బ్యాంకింగ్, ఆర్థిక వివాదాలు | ${firm.name}`,
        description: "హైదరాబాద్‌లో రుణ వసూలు, హామీదారుల సమస్యలు, SARFAESI నోటీసులు, చెక్ బౌన్స్, అనధికార చెల్లింపులు, ఆర్‌బీఐకి ఫిర్యాదు చేసే విధానం.",
      },
    },
  },
  firRegistration: {
    path: "/fir-registration-quashing",
    copy: {
      en: {
        title: `FIR Registration & Quashing in Hyderabad | ${firm.name}`,
        description: "How to report a cognizable offence in Hyderabad, record a Zero FIR, document police refusal and distinguish High Court quashing from bail.",
      },
      hi: {
        title: `हैदराबाद में एफआईआर दर्ज कराना और रद्द कराना | ${firm.name}`,
        description: "हैदराबाद में संज्ञेय अपराध की सूचना, ज़ीरो एफआईआर, पुलिस के इनकार पर आवेदन और हाई कोर्ट में एफआईआर रद्द कराने की प्रक्रिया।",
      },
      te: {
        title: `హైదరాబాద్‌లో ఎఫ్‌ఐఆర్ నమోదు, రద్దు | ${firm.name}`,
        description: "హైదరాబాద్‌లో నేర సమాచారం ఇవ్వడం, జీరో ఎఫ్‌ఐఆర్ నమోదు, పోలీసులు నిరాకరిస్తే తీసుకునే చర్యలు, హైకోర్టులో రద్దు పిటిషన్ వివరాలు.",
      },
    },
  },
  draftingFiling: {
    path: "/drafting-court-filing",
    copy: {
      en: {
        title: `Legal Drafting & Court Filing in Hyderabad | ${firm.name}`,
        description: "Hyderabad legal drafting for plaints, written statements, petitions, affidavits, notices and agreements, with court filing and e-filing support.",
      },
      hi: {
        title: `हैदराबाद में कानूनी मसौदे और कोर्ट फाइलिंग | ${firm.name}`,
        description: "हैदराबाद में वादपत्र, लिखित बयान, याचिका, शपथपत्र, नोटिस और अनुबंध तैयार करने, अदालत में दाखिले और ई-फाइलिंग की जानकारी।",
      },
      te: {
        title: `హైదరాబాద్‌లో పత్రాల తయారీ, కోర్టు ఫైలింగ్ | ${firm.name}`,
        description: "హైదరాబాద్‌లో దావా పత్రాలు, రాతపూర్వక సమాధానాలు, పిటిషన్లు, అఫిడవిట్లు, నోటీసులు, ఒప్పందాల తయారీ, కోర్టు దాఖలు, ఈ-ఫైలింగ్ వివరాలు.",
      },
    },
  },
  chequeDishonour: {
    path: "/cheque-dishonour",
    copy: {
      en: {
        title: `Cheque Dishonour in Hyderabad | ${firm.name}`,
        description:
          "Cheque-dishonour information for N.I. Act Section 138 notices, complaints, summons, evidence, settlement and appeal context in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में चेक अनादर | ${firm.name}`,
        description:
          "N.I. Act Section 138 नोटिस, शिकायत, समन, साक्ष्य, समझौते और अपील संदर्भ पर हैदराबाद की चेक-अनादर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో చెక్ డిసానర్ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో N.I. Act Section 138 నోటీసులు, ఫిర్యాదులు, సమన్లు, సాక్ష్యం, రాజీ మరియు అప్పీల్ సందర్భంపై చెక్ డిసానర్ సమాచారం.",
      },
    },
  },
  tenancyEviction: {
    path: "/tenancy-eviction",
    copy: {
      en: {
        title: `Tenancy and Eviction in Hyderabad | ${firm.name}`,
        description:
          "Tenancy and eviction information for lease papers, notices, rent or possession disputes, interim relief, evidence and appeal context in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में किरायेदारी और बेदखली | ${firm.name}`,
        description:
          "हैदराबाद में lease papers, नोटिस, किराया या कब्जा विवाद, injunction, evidence, execution, revision और appeal संदर्भ पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో అద్దె మరియు ఎవిక్షన్ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో lease papers, నోటీసులు, అద్దె లేదా స్వాధీనం వివాదాలు, ఇంజంక్షన్, సాక్ష్యం, execution, revision మరియు appeal సందర్భంపై సమాచారం.",
      },
    },
  },
  specificPerformance: {
    path: "/specific-performance",
    copy: {
      en: {
        title: `Specific Performance in Hyderabad | ${firm.name}`,
        description:
          "Specific-performance information for sale agreements, business-contract obligations, notices, pleadings, interim relief and execution in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में समझौते का विशिष्ट पालन | ${firm.name}`,
        description:
          "हैदराबाद में sale agreement, संपत्ति या व्यापार contract, नोटिस, interim relief, evidence, execution और appeal संदर्भ पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో ఒప్పంద నిర్దిష్ట అమలు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో sale agreement, ఆస్తి లేదా business contract, నోటీసులు, interim relief, evidence, execution మరియు appeal సందర్భంపై సమాచారం.",
      },
    },
  },
  injunctionInterimRelief: {
    path: "/injunction-interim-relief",
    copy: {
      en: {
        title: `Injunction and Interim Relief in Hyderabad | ${firm.name}`,
        description:
          "Injunction and interim-relief information for possession, title, tenancy, contract restraint, notices, pleadings and urgency in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में निषेधाज्ञा और अंतरिम राहत | ${firm.name}`,
        description:
          "हैदराबाद में कब्जा, title, tenancy, contract restraint, documents, urgency और civil-court interim relief पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో ఇంజంక్షన్, మధ్యంతర రక్షణ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో స్వాధీనం, title, tenancy, contract restraint, పత్రాలు, urgency మరియు civil-court interim relief పై సమాచారం.",
      },
    },
  },
  consumerForumComplaints: {
    path: "/consumer-forum-complaints",
    copy: {
      en: {
        title: `Consumer Forum Complaints in Hyderabad | ${firm.name}`,
        description:
          "Consumer-forum complaint information for defective goods, service deficiency, refund issues, builder records, notices, evidence and orders in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में उपभोक्ता शिकायतें | ${firm.name}`,
        description:
          "हैदराबाद में खराब goods, service deficiency, refund, builder records, notices, evidence और orders पर consumer-forum complaint जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో వినియోగదారుల ఫిర్యాదులు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో defective goods, service deficiency, refund, builder records, notices, evidence మరియు ordersపై consumer-forum complaint సమాచారం.",
      },
    },
  },
  cyberCrimeComplaints: {
    path: "/cyber-crime-complaints",
    copy: {
      en: {
        title: `Cyber Crime Complaints in Hyderabad | ${firm.name}`,
        description:
          "Cyber-crime complaint information for online fraud, account misuse, harassment messages, transaction records, FIR and notice context in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में साइबर अपराध की शिकायतें | ${firm.name}`,
        description:
          "हैदराबाद में online fraud, account misuse, harassment messages, complaint or FIR steps और digital evidence records पर cyber-crime जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో సైబర్ నేర ఫిర్యాదులు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో online fraud, account misuse, harassment messages, complaint or FIR steps మరియు digital evidence records పై cyber-crime సమాచారం.",
      },
    },
  },
  cyberCrimeComplaintFormat: {
    path: "/cyber-crime-complaint-format",
    copy: {
      en: {
        title: `Cyber Crime Complaint Format Guide | ${firm.name} Hyderabad`,
        description:
          "Cyber crime complaint format for Hyderabad: chronology, identifiers, transaction details, evidence checklist and official reporting routes in India.",
      },
      hi: {
        title: `साइबर क्राइम शिकायत का प्रारूप | ${firm.name} हैदराबाद`,
        description:
          "हैदराबाद के लिए साइबर क्राइम शिकायत प्रारूप: समयक्रम, identifiers, transaction details, evidence checklist और भारत के official reporting routes.",
      },
      te: {
        title: `సైబర్ క్రైమ్ ఫిర్యాదు ఫార్మాట్ | ${firm.name} హైదరాబాద్`,
        description:
          "హైదరాబాద్ కోసం సైబర్ క్రైమ్ ఫిర్యాదు ఫార్మాట్: కాలక్రమం, identifiers, transaction details, evidence checklist మరియు official reporting routes.",
      },
    },
  },
  legalNotices: {
    path: "/legal-notices",
    copy: {
      en: {
        title: `Legal Notices and Replies in Hyderabad | ${firm.name}`,
        description:
          "Legal-notice and reply information for property, contract, tenancy, injunction, specific-performance and civil-suit context in Hyderabad.",
      },
      hi: {
        title: `हैदराबाद में कानूनी नोटिस और जवाब | ${firm.name}`,
        description:
          "हैदराबाद में legal notices, replies, deadlines, documents, civil suit context और property, contract, tenancy overlap पर जानकारी.",
      },
      te: {
        title: `హైదరాబాద్‌లో న్యాయ నోటీసులు, సమాధానాలు | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో legal notices, replies, deadlines, documents, civil suit context మరియు property, contract, tenancy overlap పై సమాచారం.",
      },
    },
  },
  legalNoticeReplyFormat: {
    path: "/legal-notice-reply-format",
    copy: {
      en: {
        title: `Legal Notice Reply Format Guide | ${firm.name} Hyderabad`,
        description:
          "Legal notice reply format guide for Hyderabad: structure, documents, chronology, deadlines and why a generic Word template may be risky.",
      },
      hi: {
        title: `कानूनी नोटिस जवाब का प्रारूप | ${firm.name} हैदराबाद`,
        description:
          "हैदराबाद के लिए कानूनी नोटिस जवाब प्रारूप: संरचना, दस्तावेज, समयक्रम, समय-सीमा और सामान्य Word template की सीमाएं.",
      },
      te: {
        title: `లీగల్ నోటీసు జవాబు ఫార్మాట్ | ${firm.name} హైదరాబాద్`,
        description:
          "హైదరాబాద్ కోసం లీగల్ నోటీసు జవాబు ఫార్మాట్: నిర్మాణం, పత్రాలు, కాలక్రమం, గడువులు మరియు సాధారణ Word template పరిమితులు.",
      },
    },
  },
  bailHearingProcedure: {
    path: "/bail-hearing-procedure-hyderabad",
    copy: {
      en: {
        title: `Bail Hearing Procedure in Hyderabad | ${firm.name}`,
        description:
          "General information on bail hearing procedure in Hyderabad: FIR or complaint papers, remand stage, surety context, court dates and order conditions.",
      },
      hi: {
        title: `हैदराबाद में ज़मानत सुनवाई प्रक्रिया | ${firm.name}`,
        description:
          "हैदराबाद में ज़मानत सुनवाई प्रक्रिया पर सामान्य जानकारी: FIR या शिकायत कागज, रिमांड चरण, जमानती संदर्भ, कोर्ट तारीखें और शर्तें.",
      },
      te: {
        title: `హైదరాబాద్‌లో బెయిల్ విచారణ ప్రక్రియ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో బెయిల్ విచారణ ప్రక్రియపై సాధారణ సమాచారం: FIR లేదా ఫిర్యాదు పత్రాలు, రిమాండ్ దశ, ష్యూరిటీ, కోర్టు తేదీలు మరియు ఆర్డర్ షరతులు.",
      },
    },
  },
  propertyDisputeCourts: {
    path: "/property-dispute-courts-telangana",
    copy: {
      en: {
        title: `Property Dispute Courts in Telangana | ${firm.name}`,
        description:
          "Property-dispute court information for Hyderabad and Telangana: documents, possession, injunctions, tenancy, specific performance and later steps.",
      },
      hi: {
        title: `तेलंगाना में संपत्ति विवाद अदालतें | ${firm.name}`,
        description:
          "हैदराबाद और तेलंगाना में संपत्ति-विवाद अदालत जानकारी: दस्तावेज, कब्जा, injunction, किरायेदारी, समझौते का विशिष्ट पालन और आगे के चरण.",
      },
      te: {
        title: `తెలంగాణలో ఆస్తి వివాద కోర్టులు | ${firm.name}`,
        description:
          "హైదరాబాద్ మరియు తెలంగాణలో ఆస్తి వివాద కోర్టు సమాచారం: పత్రాలు, స్వాధీనం, ఇంజంక్షన్, అద్దె, స్పెసిఫిక్ పర్ఫార్మెన్స్ మరియు తదుపరి దశలు.",
      },
    },
  },
  chequeBounceProcedure: {
    path: "/cheque-bounce-case-procedure-hyderabad",
    copy: {
      en: {
        title: `Cheque Bounce Case Procedure in Hyderabad | ${firm.name}`,
        description:
          "Cheque bounce case procedure information for Hyderabad: legal notice, payment-window context, complaint filing, summons, evidence and hearings.",
      },
      hi: {
        title: `हैदराबाद में चेक बाउंस केस प्रक्रिया | ${firm.name}`,
        description:
          "हैदराबाद में चेक बाउंस केस प्रक्रिया: लीगल नोटिस, भुगतान-खिड़की, शिकायत दाखिल, समन, साक्ष्य और सुनवाई.",
      },
      te: {
        title: `హైదరాబాద్‌లో చెక్ బౌన్స్ కేసు ప్రక్రియ | ${firm.name}`,
        description:
          "హైదరాబాద్‌లో చెక్ బౌన్స్ కేసు ప్రక్రియ: లీగల్ నోటీసు, చెల్లింపు గడువు, ఫిర్యాదు దాఖలు, సమన్లు, సాక్ష్యం మరియు విచారణలు.",
      },
    },
  },
  privacy: {
    path: "/privacy",
    copy: {
      en: {
        title: `Privacy Notice | ${firm.name} Hyderabad`,
        description:
          "Privacy notice for the GS Law Firm website in Hyderabad: enquiry data collected, why it is used, how long it is kept and how to request access.",
      },
      hi: {
        title: `गोपनीयता सूचना | ${firm.name} हैदराबाद`,
        description:
          "हैदराबाद में GS Law Firm की वेबसाइट के लिए गोपनीयता सूचना: पूछताछ का कौन-सा डेटा लिया जाता है, उसका उपयोग, रखने की अवधि और उस तक पहुंच.",
      },
      te: {
        title: `గోప్యతా నోటీసు | ${firm.name} హైదరాబాద్`,
        description:
          "హైదరాబాద్‌లో GS Law Firm వెబ్‌సైట్ గోప్యతా సమాచారం: విచారణలో సేకరించే డేటా, దాని వినియోగం, నిల్వ కాలం మరియు దాన్ని చూడమని కోరే విధానం.",
      },
    },
  },
  disclaimer: {
    path: "/disclaimer",
    copy: {
      en: {
        title: `BCI Disclaimer Explained | ${firm.name} Hyderabad`,
        description:
          "Bar Council of India disclaimer explained for GS Law Firm in Hyderabad: what the website can explain, its limits and the confidential enquiry boundary.",
      },
      hi: {
        title: `BCI अस्वीकरण की जानकारी | ${firm.name} हैदराबाद`,
        description:
          "हैदराबाद में GS Law Firm के लिए Bar Council of India अस्वीकरण की जानकारी: वेबसाइट क्या समझा सकती है, उसकी सीमाएं और गोपनीय पूछताछ की सीमा.",
      },
      te: {
        title: `BCI నిరాకరణ వివరణ | ${firm.name} హైదరాబాద్`,
        description:
          "హైదరాబాద్‌లో GS Law Firm కోసం Bar Council of India నిరాకరణ వివరణ: వెబ్‌సైట్ వివరించగల సమాచారం, దాని పరిమితులు మరియు గోప్య విచారణ హద్దు.",
      },
    },
  },
  // Round-2 resource articles (titles/descriptions drafted with the article content).
  resourceAnticipatoryBailBnss482: {
    path: "/resources/anticipatory-bail-bnss-482-hyderabad",
    copy: {
      en: {
        title: "Anticipatory Bail Under BNSS 482 in Hyderabad | GS Law Firm",
        description:
          "Anticipatory bail under BNSS Section 482 in Hyderabad: eligibility, Sessions Court and Telangana High Court filing, documents, conditions and interim relief.",
      },
      hi: {
        title: "हैदराबाद में BNSS 482 अग्रिम ज़मानत | GS Law Firm",
        description:
          "हैदराबाद में BNSS धारा 482 के तहत अग्रिम ज़मानत: पात्रता, सत्र न्यायालय व तेलंगाना उच्च न्यायालय में आवेदन, आवश्यक दस्तावेज़, शर्तें और अंतरिम राहत.",
      },
      te: {
        title: "హైదరాబాద్‌లో BNSS 482 ముందస్తు బెయిల్ | GS Law Firm",
        description:
          "హైదరాబాద్‌లో BNSS సెక్షన్ 482 ముందస్తు బెయిల్: అర్హత, సెషన్స్ కోర్టు, తెలంగాణ హైకోర్టు దాఖలు, అవసరమైన పత్రాలు, షరతులు మరియు మధ్యంతర రక్షణ సమాచారం.",
      },
    },
  },
  resourceChequeBounceSection138Timeline: {
    path: "/resources/cheque-bounce-section-138-timeline-hyderabad",
    copy: {
      en: {
        title: "Cheque Bounce Timeline (s.138) in Hyderabad | GS Law Firm",
        description:
          "Day-by-day cheque bounce timeline under NI Act Section 138 in Hyderabad: 30-day demand notice, 15-day payment window, Section 142 filing, 143A and 147.",
      },
      hi: {
        title: "हैदराबाद में चेक बाउंस समय-सीमा (धारा 138) | GS Law Firm",
        description:
          "हैदराबाद में NI Act धारा 138 के तहत चेक बाउंस समय-सीमा: 30 दिन का माँग नोटिस, 15 दिन भुगतान अवधि, धारा 142 शिकायत, 143A मुआवज़ा और 147 समझौता.",
      },
      te: {
        title: "హైదరాబాద్‌లో చెక్ బౌన్స్ గడువులు (s.138) | GS Law Firm",
        description:
          "హైదరాబాద్‌లో NI Act సెక్షన్ 138 చెక్ బౌన్స్ కాలక్రమం: 30 రోజుల డిమాండ్ నోటీసు, 15 రోజుల చెల్లింపు గడువు, సెక్షన్ 142 ఫిర్యాదు, 143A మరియు 147.",
      },
    },
  },
  resourceOnlineFinancialFraudWhatToDo: {
    path: "/resources/online-financial-fraud-what-to-do-hyderabad",
    copy: {
      en: {
        title: "Online Financial Fraud Steps in Hyderabad | GS Law Firm",
        description:
          "First-hour steps for online financial fraud in Hyderabad: call 1930, report on cybercrime.gov.in, alert your bank, preserve evidence and track frozen funds.",
      },
      hi: {
        title: "हैदराबाद में ऑनलाइन वित्तीय ठगी पर कदम | GS Law Firm",
        description:
          "हैदराबाद में ऑनलाइन वित्तीय धोखाधड़ी के शुरुआती घंटों के कदम: 1930 पर कॉल, cybercrime.gov.in रिपोर्ट, बैंक विवाद, डिजिटल साक्ष्य और खाता फ्रीज़ प्रक्रिया.",
      },
      te: {
        title: "హైదరాబాద్‌లో ఆన్‌లైన్ మోసం తొలి చర్యలు | GS Law Firm",
        description:
          "హైదరాబాద్‌లో ఆన్‌లైన్ ఆర్థిక మోసం జరిగితే తొలి గంటల్లో చేయాల్సినవి: 1930 కాల్, cybercrime.gov.in ఫిర్యాదు, బ్యాంకు సమాచారం, ఆధారాలు మరియు ఖాతా ఫ్రీజ్.",
      },
    },
  },
  resourceMutualConsentDivorceHyderabadFamilyCourt: {
    path: "/resources/mutual-consent-divorce-hyderabad-family-court",
    copy: {
      en: {
        title: "Mutual Consent Divorce in Hyderabad | GS Law Firm",
        description:
          "Mutual consent divorce under Hindu Marriage Act Section 13B in Hyderabad Family Court: separation period, cooling-off waiver criteria and required documents.",
      },
      hi: {
        title: "हैदराबाद में आपसी सहमति से तलाक | GS Law Firm",
        description:
          "हैदराबाद पारिवारिक न्यायालय में हिंदू विवाह अधिनियम धारा 13B आपसी सहमति तलाक: अलगाव अवधि, कूलिंग-ऑफ माफ़ी के मानदंड और आवश्यक दस्तावेज़ों की जानकारी.",
      },
      te: {
        title: "హైదరాబాద్‌లో పరస్పర అంగీకార విడాకులు | GS Law Firm",
        description:
          "హైదరాబాద్ ఫ్యామిలీ కోర్టులో హిందూ వివాహ చట్టం సెక్షన్ 13B పరస్పర అంగీకార విడాకులు: వేర్పాటు కాలం, కూలింగ్-ఆఫ్ మినహాయింపు మరియు అవసరమైన పత్రాలు.",
      },
    },
  },
  resourcePoliceRefuseFirHyderabad: {
    path: "/resources/police-refuse-fir-what-to-do-hyderabad",
    copy: {
      en: {
        title: "Police Refuse FIR in Hyderabad: Steps | GS Law Firm",
        description:
          "Police refusing an FIR in Hyderabad? Learn BNSS s.173 rules, Zero FIR, e-FIR, SP complaint under s.173(4), Magistrate filing under s.175(3) and NCR steps.",
      },
      hi: {
        title: "हैदराबाद में FIR से इनकार: कानूनी कदम | GS Law Firm",
        description:
          "हैदराबाद में पुलिस FIR दर्ज न करे तो क्या करें? BNSS धारा 173, जीरो FIR, e-FIR, SP को धारा 173(4) आवेदन, मजिस्ट्रेट के पास 175(3) और NCR प्रक्रिया जानें।",
      },
      te: {
        title: "హైదరాబాద్‌లో FIR తిరస్కరిస్తే ఏమి చేయాలి | GS Law Firm",
        description:
          "హైదరాబాద్‌లో పోలీసులు FIR నమోదు చేయకపోతే ఏమి చేయాలి? BNSS సెక్షన్ 173, జీరో FIR, e-FIR, SPకి 173(4) ఫిర్యాదు, మేజిస్ట్రేట్ 175(3) మరియు NCR నియమాలు తెలుసుకోండి.",
      },
    },
  },
  resourceMaintenanceBnss144Hyderabad: {
    path: "/resources/maintenance-wife-children-bnss-144-hyderabad",
    copy: {
      en: {
        title: "Maintenance Under BNSS 144 in Hyderabad | GS Law Firm",
        description:
          "Maintenance under BNSS s.144 in Hyderabad for wife, children and parents: Family Court filing, interim orders, Rajnesh v. Neha affidavits and recovery.",
      },
      hi: {
        title: "हैदराबाद में BNSS 144 भरण-पोषण प्रक्रिया | GS Law Firm",
        description:
          "हैदराबाद में पत्नी, बच्चों और माता-पिता के लिए BNSS धारा 144 भरण-पोषण: पारिवारिक न्यायालय, अंतरिम आदेश, रजनेश बनाम नेहा शपथ-पत्र और वसूली प्रक्रिया जानें।",
      },
      te: {
        title: "హైదరాబాద్‌లో BNSS 144 భరణం నియమాలు | GS Law Firm",
        description:
          "హైదరాబాద్‌లో భార్య, పిల్లలు, తల్లిదండ్రులకు BNSS సెక్షన్ 144 భరణం: ఫ్యామిలీ కోర్టు, మధ్యంతర ఉత్తర్వులు, రజనీష్ వర్సెస్ నేహా అఫిడవిట్లు మరియు రికవరీ వివరాలు.",
      },
    },
  },
  resourceSarfaesiNotice132: {
    path: "/resources/sarfaesi-notice-13-2-what-to-do",
    copy: {
      en: {
        title: "SARFAESI 13(2) Notice Guide Hyderabad | GS Law Firm",
        description:
          "Received a bank SARFAESI Section 13(2) notice in Hyderabad? Learn the 60-day clock, s.13(3A) objections, s.13(4) measures, DRT s.17 filing and exclusions.",
      },
      hi: {
        title: "हैदराबाद में SARFAESI 13(2) नोटिस गाइड | GS Law Firm",
        description:
          "हैदराबाद में बैंक से SARFAESI धारा 13(2) नोटिस मिला है? 60 दिन की अवधि, धारा 13(3A) आपत्ति, 13(4) कार्रवाई, DRT धारा 17 और अपवादों की जानकारी यहाँ पढ़ें।",
      },
      te: {
        title: "హైదరాబాద్‌లో SARFAESI 13(2) నోటీసు గైడ్ | GS Law Firm",
        description:
          "హైదరాబాద్‌లో బ్యాంకు SARFAESI సెక్షన్ 13(2) నోటీసు వచ్చిందా? 60 రోజుల గడువు, 13(3A) అభ్యంతరాలు, 13(4) చర్యలు, DRT సెక్షన్ 17 మరియు మినహాయింపులు తెలుసుకోండి.",
      },
    },
  },
} satisfies Record<string, MetadataEntry>;

export type LocalizedPageKey = keyof typeof localizedMetadata;

const practiceDetailMetadataKeys = {
  criminal: "practiceCriminal",
  civil: "practiceCivil",
  corporate: "practiceCorporate",
  "will-succession": "practiceWillSuccession",
  "high-court": "practiceHighCourt",
} satisfies Record<PracticeSlug, LocalizedPageKey>;

const resourceMetadataKeys: Record<string, LocalizedPageKey | undefined> = {
  "what-to-do-after-receiving-legal-notice-hyderabad": "resourceLegalNotice",
  "understanding-bail-in-hyderabad-courts": "resourceBail",
  "property-title-verification-hyderabad": "resourcePropertyTitle",
  "anticipatory-bail-bnss-482-hyderabad": "resourceAnticipatoryBailBnss482",
  "cheque-bounce-section-138-timeline-hyderabad": "resourceChequeBounceSection138Timeline",
  "online-financial-fraud-what-to-do-hyderabad": "resourceOnlineFinancialFraudWhatToDo",
  "mutual-consent-divorce-hyderabad-family-court": "resourceMutualConsentDivorceHyderabadFamilyCourt",
  "police-refuse-fir-what-to-do-hyderabad": "resourcePoliceRefuseFirHyderabad",
  "maintenance-wife-children-bnss-144-hyderabad": "resourceMaintenanceBnss144Hyderabad",
  "sarfaesi-notice-13-2-what-to-do": "resourceSarfaesiNotice132",
};

export function localizedResourceMetadata(slug: string, locale: string): Metadata {
  const key = Object.hasOwn(resourceMetadataKeys, slug)
    ? resourceMetadataKeys[slug]
    : undefined;
  if (!key) throw new Error(`Missing localized metadata for resource: ${slug}`);
  return localizedPageMetadata(key, locale);
}

function safeLocale(locale: string): Locale {
  return (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

export function localizedPageMetadata(
  key: LocalizedPageKey,
  locale: string,
): Metadata {
  const entry = localizedMetadata[key];
  const resolvedLocale = safeLocale(locale);
  const copy = entry.copy[resolvedLocale];
  return pageMetadata({
    title: copy.title,
    description: copy.description,
    path: entry.path,
    locale: resolvedLocale,
  });
}

export function localizedPageHeading(
  key: LocalizedPageKey,
  locale: string,
): string {
  const resolvedLocale = safeLocale(locale);
  const title = localizedMetadata[key].copy[resolvedLocale].title;
  const heading = title.split("|")[0]?.trim() ?? title.trim();

  const hasLocalReference = {
    en: /Hyderabad|Kondapur|Telangana/i,
    hi: /हैदराबाद|कोंडापुर|तेलंगाना/i,
    te: /హైదరాబాద్|కొండాపూర్|తెలంగాణ/i,
  }[resolvedLocale].test(heading);

  if (hasLocalReference) return `${heading}.`;

  if (resolvedLocale === "hi") return `हैदराबाद में ${heading}।`;
  if (resolvedLocale === "te") return `హైదరాబాద్‌లో ${heading}.`;
  return `${heading} in Hyderabad.`;
}

export function localizedPracticeMetadata(
  slug: PracticeSlug,
  locale: string,
): Metadata {
  return localizedPageMetadata(practiceDetailMetadataKeys[slug], locale);
}

export function localizedPracticeHeading(
  slug: PracticeSlug,
  locale: string,
): string {
  return localizedPageHeading(practiceDetailMetadataKeys[slug], locale);
}

export function localizedMetadataAuditRows() {
  return Object.entries(localizedMetadata).flatMap(([key, entry]) =>
    routing.locales.map((locale) => ({
      key,
      locale,
      title: entry.copy[locale].title,
      titleLength: entry.copy[locale].title.length,
      description: entry.copy[locale].description,
      descriptionLength: entry.copy[locale].description.length,
      path: entry.path,
    })),
  );
}
