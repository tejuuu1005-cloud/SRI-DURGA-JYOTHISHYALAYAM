import { Translations } from './types';

export const PHONE_PRIMARY = "7013285122";
export const PHONE_SECONDARY = "9848368993";
export const ADDRESS_EN = "D.No: 8-20, Post Office Street, Indrapalem";
export const ADDRESS_TE = "D.No: 8-20, పోస్ట్ ఆఫీస్ స్ట్రీట్, ఇంద్రపాలెం";

export const CONTENT: Translations = {
  EN: {
    hero: {
      title: "Sri Durga Jyothishyalayam",
      subtitle: "Astrology & Pilgrimage Services",
      priestName: "Kandharpa Surya Subrahmanyam (K. Suresh Sharma)",
      qualifications: "M.A. (Jyothishyam), M.A., Ph.D",
      cta: "Book Consultation",
    },
    services: {
      title: "Our Special Services",
      list: [
        {
          id: "1",
          title: "Horoscope & Muhurtham",
          description: "Detailed Horoscope analysis and fixing auspicious Muhurthams for all occasions.",
          icon: "Star",
        },
        {
          id: "2",
          title: "Vastu Shastra",
          description: "Expert Vastu consultation for homes and businesses to ensure prosperity.",
          icon: "Home",
        },
        {
          id: "3",
          title: "Yantras & Japams",
          description: "Powerful Yantras for success (Karyasiddhi) and specific Japams.",
          icon: "Scroll",
        },
        {
          id: "4",
          title: "Homams & Shantis",
          description: "Navagraha Shantis and various Homams performed traditionally.",
          icon: "Flame",
        },
      ],
    },
    tours: {
      title: "Sri Durga Yatra Specials",
      description: "We organize spiritual tours to North and South India.",
      places: [
        "Kashi, Gaya, Prayaga",
        "Rameswaram, Madurai",
        "Tirupati, Srisailam",
        "Shirdi, Nasik, Tryambakeshwar",
        "Arunachalam, Kanyakumari",
        "Char Dham Yatra",
      ],
    },
    booking: {
      title: "Book a Slot",
      form: {
        name: "Your Name",
        phone: "Phone Number",
        date: "Preferred Date",
        serviceType: "Select Service",
        submit: "Confirm Booking",
        success: "Booking Request Sent! We will contact you shortly.",
      },
      serviceOptions: ["Horoscope", "Muhurtham", "Vastu", "Homam/Pooja", "Pilgrimage Enquiry"],
    },
    payment: {
      title: "Payment Options",
      instruction: "Please use the number below for PhonePe payments.",
      method: "PhonePe",
    },
    contact: {
      title: "Contact Us",
      address: ADDRESS_EN,
      phone: "Phone Numbers",
    },
  },
  TE: {
    hero: {
      title: "శ్రీ దుర్గా జ్యోతిష్యాలయం",
      subtitle: "జ్యోతిష్యం మరియు యాత్రా సేవలు",
      priestName: "కందర్ప సూర్య సుబ్రహ్మణ్యం (K. సురేష్ శర్మ)",
      qualifications: "M.A (జ్యోతిష్యం), M.A, P.hD",
      cta: "సంప్రదించండి",
    },
    services: {
      title: "మా ప్రత్యేకతలు",
      list: [
        {
          id: "1",
          title: "జాతకము & ముహూర్తం",
          description: "జాతక పరిశీలన మరియు శుభ కార్యాలకు ముహూర్తాలు నిర్ణయించబడును.",
          icon: "Star",
        },
        {
          id: "2",
          title: "వాస్తు",
          description: "గృహ మరియు వ్యాపార వాస్తు దోష నివారణలు చూడబడును.",
          icon: "Home",
        },
        {
          id: "3",
          title: "యంత్రములు & జపములు",
          description: "కార్యసిద్దికొరకు యంత్రములు, జపములు చేయబడును.",
          icon: "Scroll",
        },
        {
          id: "4",
          title: "హోమములు & శాంతులు",
          description: "నవగ్రహ శాంతులు, హోమములు సాంప్రదాయబద్ధంగా చేయించబడును.",
          icon: "Flame",
        },
      ],
    },
    tours: {
      title: "శ్రీ దుర్గా యాత్రా స్పెషల్",
      description: "ఉత్తరాది, దక్షిణాది యాత్రలు చేయించబడును.",
      places: [
        "కాశీ, గయ, ప్రయాగ",
        "రామేశ్వరం, మధురై",
        "తిరుపతి, శ్రీశైలం",
        "షిరిడి, నాసిక్, త్రయంబకం",
        "అరుణాచలం, కన్యాకుమారి",
        "చార్ ధామ్ యాత్ర",
      ],
    },
    booking: {
      title: "స్లాట్ బుక్ చేసుకోండి",
      form: {
        name: "మీ పేరు",
        phone: "ఫోన్ నంబర్",
        date: "తేదీ",
        serviceType: "సేవను ఎంచుకోండి",
        submit: "బుకింగ్ నిర్ధారించండి",
        success: "బుకింగ్ అభ్యర్థన పంపబడింది! మేము మిమ్మల్ని త్వరలో సంప్రదిస్తాము.",
      },
      serviceOptions: ["జాతకం", "ముహూర్తం", "వాస్తు", "హోమం/పూజ", "యాత్ర వివరాలు"],
    },
    payment: {
      title: "చెల్లింపు వివరాలు",
      instruction: "దయచేసి PhonePe చెల్లింపుల కోసం క్రింది నంబర్‌ను ఉపయోగించండి.",
      method: "ఫోన్ పే (PhonePe)",
    },
    contact: {
      title: "సంప్రదించవలసిన చిరునామా",
      address: ADDRESS_TE,
      phone: "ఫోన్ నంబర్లు",
    },
  },
};