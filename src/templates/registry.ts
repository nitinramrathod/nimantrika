import type { TemplateId, TemplateMetadata } from "@/types/invitation";

export const TEMPLATE_REGISTRY: TemplateMetadata[] = [
  {
    id: "wedify-editorial",
    name: "Wedify Editorial",
    tagline: "Alabaster Ivory, Midnight Navy & Curved Editorial Magazine",
    description:
      "Luxury editorial wedding invitation with a curved-arch hero wordmark, layered photo collage, interactive 3-card showcase, rotating circular stamp, numbered 01/02/03 ceremony cards, scroll-drawn timeline, and couple spotlight slider.",
    categories: ["wedding", "reception", "engagement"],
    badge: "New Editorial",
    palette: {
      primary: "#141F46",
      secondary: "#6B7494",
      accent: "#E6DFD7",
      surfaceLight: "#F6F2EE",
      surfaceDark: "#1C1B1F",
    },
    sampleSlug: "nitin-weds-babita-editorial",
    defaultData: {
      templateId: "wedify-editorial",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Nitin",
      partnerTwoName: "Babita",
      hostNames: "Sharma & Verma Families",
      parentsInfo:
        "Dedicated to Celebrating Our Forever Together With Our Families.",
      welcomeMessage:
        "With the blessings of our parents and elders, we warmly invite you to join us in celebrating our wedding rituals, music, and joyous new beginning.",
      mainEventDate: "2027-02-18T19:00:00.000Z",
      events: [
        {
          title: "Haldi & Mehendi",
          date: "17 Feb 2027",
          time: "11:00 AM",
          venue: "Poolside Courtyard, Taj Palace",
          dressCode: "Yellow & Marigold",
        },
        {
          title: "Sangeet & Cocktail",
          date: "17 Feb 2027",
          time: "7:30 PM",
          venue: "Grand Crystal Ballroom",
          dressCode: "Evening Glam",
        },
        {
          title: "Wedding & Reception",
          date: "18 Feb 2027",
          time: "7:00 PM",
          venue: "Royal Durbar Lawn, Jaipur",
          dressCode: "Traditional Royal",
        },
      ],
      venue: {
        name: "Taj Rambagh Palace",
        address: "Bhawani Singh Road, Rambagh",
        city: "Jaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Taj+Rambagh+Palace+Jaipur",
      },
      contacts: [
        { name: "Rajesh Sharma", relation: "Groom's Father", phone: "+919811022334" },
        { name: "Sunita Verma", relation: "Bride's Mother", phone: "+919811055667" },
      ],
      heroImage: {
        url: "/images/wedding/couple-royal-1.jpg",
        publicId: "sample-we-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-we-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-we-bride",
      },
      galleryImages: [
        { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "sample-we-1" },
        { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "sample-we-2" },
        { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "sample-we-3" },
        { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "sample-we-4" },
        { url: "/images/wedding/couple-royal-1.jpg", publicId: "sample-we-5" },
        { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "sample-we-6" },
      ],
      themePreference: "light",
      hashtag: "#NitinWedsBabita",
      rsvpEnabled: true,
    },
  },
  {
    id: "sage-polaroid",
    name: "Sage Polaroid",
    tagline: "Botanical Sage Mist, Floating Polaroids & Filmstrip Gallery",
    description:
      "Modern romantic wedding invitation featuring floating tilted Polaroids, soft sage-mist hero fade, filmstrip gallery ribbon, scroll-drawn timeline, 4-corner Polaroid collage, and obsidian footer.",
    categories: ["wedding", "engagement", "reception"],
    badge: "New Polaroid",
    palette: {
      primary: "#1F1D1B",
      secondary: "#8E9887",
      accent: "#B6BDB1",
      surfaceLight: "#F7F6F3",
      surfaceDark: "#1B1917",
    },
    sampleSlug: "nitin-weds-babita-polaroid",
    defaultData: {
      templateId: "sage-polaroid",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Nitin",
      partnerTwoName: "Babita",
      hostNames: "Sharma & Verma Families",
      parentsInfo: "Crafting Unforgettable Celebrations Of Love And Unity.",
      welcomeMessage:
        "Together with our families, we joyfully invite you to preserve every moment of our special day filled with rituals, music, and blessings.",
      mainEventDate: "2027-02-18T19:00:00.000Z",
      events: [
        {
          title: "Haldi & Mehendi",
          date: "17 Feb 2027",
          time: "11:00 AM",
          venue: "Botanical Lawn, Udaipur",
          dressCode: "Sage & Ivory",
        },
        {
          title: "Sangeet Evening",
          date: "17 Feb 2027",
          time: "7:30 PM",
          venue: "Starlight Courtyard",
          dressCode: "Cocktail Glam",
        },
        {
          title: "Wedding & Reception",
          date: "18 Feb 2027",
          time: "7:00 PM",
          venue: "Heritage Palace Pavilion",
          dressCode: "Traditional Ethnic",
        },
      ],
      venue: {
        name: "Taj Lake Palace",
        address: "Pichola Lakefront",
        city: "Udaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      },
      contacts: [
        { name: "Rajesh Sharma", relation: "Groom's Father", phone: "+919811022334" },
        { name: "Sunita Verma", relation: "Bride's Mother", phone: "+919811055667" },
      ],
      heroImage: {
        url: "/images/wedding/couple-royal-1.jpg",
        publicId: "sample-sp-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-sp-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-sp-bride",
      },
      galleryImages: [
        { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "sample-sp-1" },
        { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "sample-sp-2" },
        { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "sample-sp-3" },
        { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "sample-sp-4" },
        { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "sample-sp-5" },
        { url: "/images/wedding/couple-royal-1.jpg", publicId: "sample-sp-6" },
      ],
      themePreference: "light",
      hashtag: "#NitinWedsBabita",
      rsvpEnabled: true,
    },
  },
  {
    id: "core-memories",
    name: "Core Memories",
    tagline: "Torn-Paper Botanical Olive, Stacked Polaroids & Coastal Dusk",
    description:
      "Scrapbook-inspired wedding invitation with a coastal twilight hero, interactive stacked Polaroid deck, torn-paper olive bands, spotlight carousel, clothesline Polaroids, and scroll-drawn timeline.",
    categories: ["wedding", "engagement", "reception"],
    badge: "New Scrapbook",
    palette: {
      primary: "#2E3929",
      secondary: "#0E3B56",
      accent: "#CEC6BC",
      surfaceLight: "#F3EFE9",
      surfaceDark: "#282B24",
    },
    sampleSlug: "nitin-weds-babita-memories",
    defaultData: {
      templateId: "core-memories",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Nitin",
      partnerTwoName: "Babita",
      hostNames: "Sharma & Verma Families",
      parentsInfo: "The best celebrations begin long before the big day.",
      welcomeMessage:
        "With the blessings of our families, we joyfully invite you to celebrate every ritual, song, and timeless memory of our wedding.",
      mainEventDate: "2027-02-18T19:00:00.000Z",
      events: [
        {
          title: "Haldi & Mehendi",
          date: "17 Feb 2027",
          time: "11:00 AM",
          venue: "Olive Courtyard, Udaipur",
          dressCode: "Olive & Ivory",
        },
        {
          title: "Sangeet Night",
          date: "17 Feb 2027",
          time: "7:30 PM",
          venue: "Terrace Pavilion",
          dressCode: "Festive Glam",
        },
        {
          title: "Wedding & Reception",
          date: "18 Feb 2027",
          time: "7:00 PM",
          venue: "Grand Heritage Lawn",
          dressCode: "Traditional Royal",
        },
      ],
      venue: {
        name: "Raffles Udaipur",
        address: "Udai Sagar Lake",
        city: "Udaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Raffles+Udaipur",
      },
      contacts: [
        { name: "Rajesh Sharma", relation: "Groom's Father", phone: "+919811022334" },
        { name: "Sunita Verma", relation: "Bride's Mother", phone: "+919811055667" },
      ],
      heroImage: {
        url: "/images/wedding/couple-royal-1.jpg",
        publicId: "sample-cm-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-cm-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-cm-bride",
      },
      galleryImages: [
        { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "sample-cm-1" },
        { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "sample-cm-2" },
        { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "sample-cm-3" },
        { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "sample-cm-4" },
        { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "sample-cm-5" },
      ],
      themePreference: "light",
      hashtag: "#NitinWedsBabita",
      dressCode: "Olive, Cream & Royal Gold",
      rsvpEnabled: true,
    },
  },
  {
    id: "royal-heritage",
    name: "Royal Heritage",
    tagline: "Deep Maroon, Royal Gold & Ivory Heritage Wedding",
    description:
      "Traditional Indian marriage invitation featuring ornate gold borders, parallax heritage motifs, arched portrait frame, expandable family blessings, and A4 print-ready layout.",
    categories: ["wedding", "reception"],
    badge: "Heritage",
    palette: {
      primary: "#641E32",
      secondary: "#C9A45C",
      accent: "#EADCC5",
      surfaceLight: "#FFF9EF",
      surfaceDark: "#3B2924",
    },
    sampleSlug: "rohan-weds-meera-heritage",
    defaultData: {
      templateId: "royal-heritage",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Rohan",
      partnerTwoName: "Meera",
      hostNames: "Deshmukh & Kulkarni Families",
      parentsInfo:
        "Smt. Vandana & Shri Arvind Deshmukh cordially invite you to bless the marriage of Rohan and Meera.",
      welcomeMessage:
        "With the blessings of our elders, join us for a joyous celebration of love and tradition.",
      mainEventDate: "2027-02-22T19:00:00.000Z",
      events: [
        { title: "Mehendi & Haldi", date: "21 Feb 2027", time: "11:00 AM", venue: "Lotus Lawn, Pune" },
        { title: "Shubh Muhurat", date: "22 Feb 2027", time: "7:00 PM", venue: "The Corinthians Resort, Pune" },
      ],
      venue: {
        name: "The Corinthians Resort & Club",
        address: "Undri, Nyati County",
        city: "Pune, Maharashtra",
        mapUrl: "https://maps.google.com/?q=The+Corinthians+Resort+Pune",
      },
      contacts: [
        { name: "Arvind Deshmukh", relation: "Groom's Father", phone: "+919822011223" },
      ],
      heroImage: {
        url: "/images/wedding/couple-royal-1.jpg",
        publicId: "sample-rh-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-rh-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-rh-bride",
      },
      galleryImages: [
        { url: "/images/wedding/royal-heritage-bg.jpg", publicId: "sample-rh-1" },
        { url: "/images/wedding/couple-royal-1.jpg", publicId: "sample-rh-2" },
      ],
      themePreference: "light",
      hashtag: "#RohanKiMeera",
      rsvpEnabled: true,
    },
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    tagline: "Swiss Editorial Grid, Pure White & Electric Blue",
    description:
      "Clean, high-contrast Swiss editorial wedding invitation with asymmetric typography, live countdown, Electric Blue timeline, and crisp venue & contact grid.",
    categories: ["wedding", "engagement", "reception"],
    badge: "Swiss Editorial",
    palette: {
      primary: "#222222",
      secondary: "#315EFB",
      accent: "#EAF0FF",
      surfaceLight: "#FFFFFF",
      surfaceDark: "#F3F3F3",
    },
    sampleSlug: "arjun-weds-riya-minimal",
    defaultData: {
      templateId: "modern-minimal",
      category: "wedding",
      title: "Wedding Invitation",
      partnerOneName: "Arjun",
      partnerTwoName: "Riya",
      hostNames: "Mehta & Shah Families",
      parentsInfo:
        "Together with their families, Arjun and Riya invite you to celebrate their wedding day.",
      welcomeMessage: "An intimate, contemporary celebration of love, laughter, and new beginnings.",
      mainEventDate: "2027-03-08T18:30:00.000Z",
      events: [
        { title: "Welcome Cocktails", date: "07 Mar 2027", time: "7:30 PM", venue: "Four Seasons Terrace, Mumbai" },
        { title: "Wedding Ceremony", date: "08 Mar 2027", time: "6:30 PM", venue: "Grand Ballroom, Mumbai" },
      ],
      venue: {
        name: "Four Seasons Hotel",
        address: "Worli Sea Face",
        city: "Mumbai, Maharashtra",
        mapUrl: "https://maps.google.com/?q=Four+Seasons+Hotel+Mumbai",
      },
      contacts: [
        { name: "Karan Mehta", relation: "Host", phone: "+919820112233" },
      ],
      heroImage: {
        url: "/images/wedding/udaipur-palace-bg.jpg",
        publicId: "sample-mm-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-mm-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-mm-bride",
      },
      galleryImages: [
        { url: "/images/wedding/sangeet-nights-bg.jpg", publicId: "sample-mm-1" },
        { url: "/images/wedding/modern-glass-bg.jpg", publicId: "sample-mm-2" },
      ],
      themePreference: "light",
      hashtag: "#ArjunAndRiya",
      rsvpEnabled: true,
    },
  },
  {
    id: "modern-glass",
    name: "Modern Glass",
    tagline: "Midnight Navy, Neon Violet & Cyan Glassmorphism",
    description:
      "Futuristic dark-gradient glassmorphism wedding invitation with 3D-entering cards, glowing circular portrait halo, live countdown, and neon contact pills.",
    categories: ["wedding", "engagement", "reception"],
    badge: "Glass Luxe",
    palette: {
      primary: "#10172A",
      secondary: "#9B7BFF",
      accent: "#50D9E8",
      surfaceLight: "#34245B",
      surfaceDark: "#10172A",
    },
    sampleSlug: "kabir-weds-tara-glass",
    defaultData: {
      templateId: "modern-glass",
      category: "wedding",
      title: "Starlit Wedding",
      partnerOneName: "Kabir",
      partnerTwoName: "Tara",
      hostNames: "Khanna & Kapoor Families",
      parentsInfo:
        "Join Kabir and Tara for an unforgettable evening under the stars.",
      welcomeMessage: "Music, champagne, and forever memories await.",
      mainEventDate: "2027-03-28T20:00:00.000Z",
      events: [
        { title: "Sangeet Night", date: "27 Mar 2027", time: "8:00 PM", venue: "ITC Maurya, New Delhi" },
        { title: "Wedding & Reception", date: "28 Mar 2027", time: "7:30 PM", venue: "Kamal Mahal, New Delhi" },
      ],
      venue: {
        name: "ITC Maurya",
        address: "Diplomatic Enclave, Chanakyapuri",
        city: "New Delhi",
        mapUrl: "https://maps.google.com/?q=ITC+Maurya+New+Delhi",
      },
      contacts: [
        { name: "Vikram Khanna", relation: "Host", phone: "+919811199887" },
      ],
      heroImage: {
        url: "/images/wedding/modern-glass-bg.jpg",
        publicId: "sample-mg-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-mg-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-mg-bride",
      },
      galleryImages: [
        { url: "/images/wedding/udaipur-palace-bg.jpg", publicId: "sample-mg-1" },
        { url: "/images/wedding/royal-mandap-bg.jpg", publicId: "sample-mg-2" },
      ],
      themePreference: "dark",
      hashtag: "#KabirKiTara",
      rsvpEnabled: true,
    },
  },
  {
    id: "botanical-elegance",
    name: "Botanical Elegance",
    tagline: "Sage Green, Dusty Rose & Cream Organic Luxury",
    description:
      "Nature-inspired romantic marriage invitation with swaying floral SVG motifs, rounded cream cards, botanical ceremony timeline, and polaroid gallery.",
    categories: ["wedding", "haldi", "engagement"],
    badge: "Botanical",
    palette: {
      primary: "#304B3A",
      secondary: "#87977B",
      accent: "#D8A9A5",
      surfaceLight: "#FFF9F0",
      surfaceDark: "#304B3A",
    },
    sampleSlug: "ishan-weds-naina-botanical",
    defaultData: {
      templateId: "botanical-elegance",
      category: "wedding",
      title: "Garden Wedding",
      partnerOneName: "Ishan",
      partnerTwoName: "Naina",
      hostNames: "Rao & Iyer Families",
      parentsInfo:
        "Surrounded by blooming gardens, Ishan and Naina invite you to share their wedding vows.",
      welcomeMessage: "Come celebrate love in bloom with warm wishes and joyful music.",
      mainEventDate: "2027-04-18T17:30:00.000Z",
      events: [
        { title: "Floral Haldi", date: "17 Apr 2027", time: "10:30 AM", venue: "Rose Courtyard, Bengaluru" },
        { title: "Garden Pheras", date: "18 Apr 2027", time: "5:30 PM", venue: "Taj West End Lawn, Bengaluru" },
      ],
      venue: {
        name: "Taj West End",
        address: "Race Course Road",
        city: "Bengaluru, Karnataka",
        mapUrl: "https://maps.google.com/?q=Taj+West+End+Bengaluru",
      },
      contacts: [
        { name: "Suresh Rao", relation: "Groom's Father", phone: "+919900223344" },
      ],
      heroImage: {
        url: "/images/wedding/botanical-floral-bg.jpg",
        publicId: "sample-be-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-be-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-be-bride",
      },
      galleryImages: [
        { url: "/images/wedding/haldi-marigold-bg.jpg", publicId: "sample-be-1" },
        { url: "/images/wedding/botanical-floral-bg.jpg", publicId: "sample-be-2" },
      ],
      themePreference: "light",
      hashtag: "#IshanKiNaina",
      rsvpEnabled: true,
    },
  },
  {
    id: "bold-contemporary",
    name: "Bold Contemporary",
    tagline: "Editorial Magazine, Burnt Orange & Mustard Yellow",
    description:
      "High-impact creative magazine wedding invitation with oversized display typography, colour-blocked sections, brutalist shadows, and bold countdown.",
    categories: ["wedding", "reception", "other"],
    badge: "Magazine",
    palette: {
      primary: "#171717",
      secondary: "#E66A3B",
      accent: "#E8B84A",
      surfaceLight: "#F7F5F0",
      surfaceDark: "#171717",
    },
    sampleSlug: "veer-weds-zara-magazine",
    defaultData: {
      templateId: "bold-contemporary",
      category: "wedding",
      title: "The Wedding Issue",
      partnerOneName: "Veer",
      partnerTwoName: "Zara",
      hostNames: "Malhotra & Khan Families",
      parentsInfo:
        "Veer and Zara are tying the knot — join us for a bold weekend of celebration.",
      welcomeMessage: "Good music, vibrant colours, and unforgettable memories.",
      mainEventDate: "2027-05-02T19:00:00.000Z",
      events: [
        { title: "Sunset Sangeet", date: "01 May 2027", time: "6:00 PM", venue: "W Goa, Vagator" },
        { title: "Beachfront Wedding", date: "02 May 2027", time: "5:30 PM", venue: "Rock Pool, W Goa" },
      ],
      venue: {
        name: "W Goa",
        address: "Vagator Beach",
        city: "Goa",
        mapUrl: "https://maps.google.com/?q=W+Goa+Vagator",
      },
      contacts: [
        { name: "Kabir Malhotra", relation: "Host", phone: "+919823011223" },
      ],
      heroImage: {
        url: "/images/wedding/couple-royal-1.jpg",
        publicId: "sample-bco-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-bco-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-bco-bride",
      },
      galleryImages: [
        { url: "/images/wedding/couple-royal-1.jpg", publicId: "sample-bco-1" },
        { url: "/images/wedding/royal-heritage-bg.jpg", publicId: "sample-bco-2" },
      ],
      themePreference: "light",
      hashtag: "#VeerWedsZara",
      rsvpEnabled: true,
    },
  },
  {
    id: "royal-mandap-3d",
    name: "Royal Mandap 3D",
    tagline: "Three.js Drone-Shot Mandap Walkthrough & GLSL Shaders",
    description:
      "A real-time 3D WebGL Indian wedding world: fly like a drone over glowing courtyard diyas, glide through the flower-draped Toran gate, orbit the sacred Havan Kund, and arrive at the illuminated couple stage.",
    categories: ["wedding", "engagement", "reception"],
    badge: "3D Flagship",
    palette: {
      primary: "#6E131B",
      secondary: "#E5C178",
      accent: "#D96B18",
      surfaceLight: "#FAF2E4",
      surfaceDark: "#0B0714",
    },
    sampleSlug: "royal-mandap-aarav-ananya",
    defaultData: {
      templateId: "royal-mandap-3d",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Aarav",
      partnerTwoName: "Ananya",
      hostNames: "Sharma & Kapoor Families",
      parentsInfo:
        "Smt. Sunita & Shri Rajesh Sharma cordially invite you to bless the union of their son Aarav with Ananya, daughter of Smt. Meera & Shri Vikram Kapoor.",
      welcomeMessage:
        "Step into our sacred 3D wedding courtyard as two hearts and two families unite under the royal mandap.",
      mainEventDate: "2027-02-18T19:00:00.000Z",
      events: [
        {
          title: "Haldi & Phoolon Ki Holi",
          date: "17 Feb 2027",
          time: "11:00 AM",
          venue: "Lotus Courtyard, Udaipur",
          dressCode: "Sunshine Yellow",
        },
        {
          title: "Sangeet & Gala Night",
          date: "17 Feb 2027",
          time: "7:30 PM",
          venue: "Chandra Mahal Lawn",
          dressCode: "Royal Indo-Western",
        },
        {
          title: "Baraat & Shubh Muhurat",
          date: "18 Feb 2027",
          time: "7:00 PM",
          venue: "The Grand Mandap Pavilion",
          dressCode: "Traditional Indian",
        },
        {
          title: "Grand Reception",
          date: "19 Feb 2027",
          time: "8:00 PM",
          venue: "Royal Durbar Hall",
          dressCode: "Evening Couture",
        },
      ],
      venue: {
        name: "The Royal Mandap Pavilion, City Palace",
        address: "Old City, Pichola Lakefront",
        city: "Udaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=City+Palace+Udaipur",
      },
      contacts: [
        { name: "Rajesh Sharma", relation: "Father of Groom", phone: "+919829011223" },
        { name: "Rohan Sharma", relation: "Groom's Brother", phone: "+919829044556" },
      ],
      heroImage: {
        url: "/images/wedding/royal-mandap-bg.jpg",
        publicId: "sample-mandap3d-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-mandap3d-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-mandap3d-bride",
      },
      galleryImages: [
        {
          url: "/images/wedding/royal-heritage-bg.jpg",
          publicId: "sample-m3d-1",
        },
        {
          url: "/images/wedding/bride-royal.jpg",
          publicId: "sample-m3d-2",
        },
        {
          url: "/images/wedding/couple-royal-1.jpg",
          publicId: "sample-m3d-3",
        },
        {
          url: "/images/wedding/udaipur-palace-bg.jpg",
          publicId: "sample-m3d-4",
        },
      ],
      themePreference: "dark",
      hashtag: "#AaravKiAnanya",
      dressCode: "Royal Indian / Pastel & Gold",
      specialNote: "Your blessings and presence are the only gifts we seek.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "celestial-noor",
    name: "Celestial Noor",
    tagline: "Peacock Teal, Rose-Gold & 3D Jali Palace Doors",
    description:
      "An editorial Indian marriage suite with 3D swinging jali palace doors, octagonal mirror-frame iris reveal, 3D-tilting Groom & Bride spotlight cards, and alternating ceremony ribbons.",
    categories: ["wedding", "engagement", "reception"],
    badge: "New Heritage",
    palette: {
      primary: "#0A4F5C",
      secondary: "#B76E79",
      accent: "#C59B43",
      surfaceLight: "#FBF9F6",
      surfaceDark: "#051217",
    },
    sampleSlug: "vihaan-weds-noor",
    defaultData: {
      templateId: "celestial-noor",
      category: "wedding",
      title: "Royal Nikah & Vivah",
      partnerOneName: "Vihaan",
      partnerTwoName: "Noor",
      hostNames: "Rathore & Mirza Families",
      parentsInfo:
        "With heartfelt joy, our families invite you to witness Vihaan and Noor begin their forever together.",
      welcomeMessage:
        "An unforgettable celebration of love, music, and timeless heritage under the starlit palace courtyard.",
      mainEventDate: "2027-03-21T19:30:00.000Z",
      events: [
        {
          title: "Mehendi & Dholki",
          date: "20 Mar 2027",
          time: "4:00 PM",
          venue: "Rose Pavilion, Jodhpur",
          dressCode: "Peacock & Rose-Gold",
        },
        {
          title: "Sangeet Gala",
          date: "20 Mar 2027",
          time: "8:00 PM",
          venue: "Umaid Bagh Courtyard",
          dressCode: "Indo-Western Glam",
        },
        {
          title: "Wedding Ceremony",
          date: "21 Mar 2027",
          time: "7:30 PM",
          venue: "Sheesh Mahal Terrace, Jodhpur",
          dressCode: "Royal Heritage",
        },
        {
          title: "Walima & Reception",
          date: "22 Mar 2027",
          time: "8:00 PM",
          venue: "Grand Durbar Lawn",
          dressCode: "Evening Couture",
        },
      ],
      venue: {
        name: "Sheesh Mahal Terrace, Umaid Bhawan",
        address: "Circuit House Road, Cantt Area",
        city: "Jodhpur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Umaid+Bhawan+Palace+Jodhpur",
      },
      contacts: [
        { name: "Vikram Rathore", relation: "Groom's Father", phone: "+919829077889" },
        { name: "Zoya Mirza", relation: "Bride's Sister", phone: "+919829033445" },
      ],
      heroImage: {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-noor-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-noor-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-noor-bride",
      },
      galleryImages: [
        {
          url: "/images/wedding/royal-mandap-bg.jpg",
          publicId: "sample-cn-1",
        },
        {
          url: "/images/wedding/royal-heritage-bg.jpg",
          publicId: "sample-cn-2",
        },
        {
          url: "/images/wedding/udaipur-palace-bg.jpg",
          publicId: "sample-cn-3",
        },
      ],
      themePreference: "auto",
      hashtag: "#VihaanKiNoor",
      dressCode: "Peacock Teal & Rose-Gold",
      specialNote: "Your warm blessings mean the world to us.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "banarasi-crimson",
    name: "Banarasi Crimson",
    tagline: "Woven Zari Silk, Vermilion & Temple Sandstone",
    description:
      "Features a vertical silk-zari curtain unveil, vertical Sanskrit side rail, circular temple-halo portrait, zari tapestry couple medallions, and stepped temple-pillar schedule cards.",
    categories: ["wedding", "reception"],
    badge: "Banarasi Silk",
    palette: {
      primary: "#7A1219",
      secondary: "#E0A938",
      accent: "#B87D14",
      surfaceLight: "#FDF5E6",
      surfaceDark: "#140708",
    },
    sampleSlug: "dev-weds-kavya",
    defaultData: {
      templateId: "banarasi-crimson",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Dev",
      partnerTwoName: "Kavya",
      hostNames: "Tiwari & Joshi Families",
      parentsInfo:
        "Smt. Asha & Shri Mahesh Tiwari warmly invite you to bless the sacred wedding of Dev and Kavya.",
      welcomeMessage:
        "Wrapped in woven Banarasi silk and timeless Vedic chants, join us by the holy ghats for an evening of devotion and joy.",
      mainEventDate: "2027-04-12T19:00:00.000Z",
      events: [
        {
          title: "Tilak & Sangeet",
          date: "11 Apr 2027",
          time: "6:30 PM",
          venue: "Brijrama Palace Courtyard, Varanasi",
        },
        {
          title: "Baraat & Pheras",
          date: "12 Apr 2027",
          time: "7:00 PM",
          venue: "Darbhanga Ghat Pavilion, Varanasi",
        },
      ],
      venue: {
        name: "Brijrama Palace Heritage Ghat",
        address: "Darbhanga Ghat, Dashashwamedh",
        city: "Varanasi, Uttar Pradesh",
        mapUrl: "https://maps.google.com/?q=Brijrama+Palace+Varanasi",
      },
      contacts: [
        { name: "Mahesh Tiwari", relation: "Groom's Father", phone: "+919839011223" },
      ],
      heroImage: {
        url: "/images/wedding/royal-mandap-bg.jpg",
        publicId: "sample-bc-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-bc-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-bc-bride",
      },
      galleryImages: [
        {
          url: "/images/wedding/royal-heritage-bg.jpg",
          publicId: "sample-bc-1",
        },
        {
          url: "/images/wedding/couple-royal-1.jpg",
          publicId: "sample-bc-2",
        },
      ],
      themePreference: "auto",
      hashtag: "#DevKiKavya",
      dressCode: "Banarasi Silk & Gold",
      specialNote: "Blessings are our greatest gift.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "udaipur-palace",
    name: "Udaipur Palace",
    tagline: "Royal Sapphire, Silver Mewar Mirrors & Lake Pichola",
    description:
      "A regal sapphire-and-silver wedding suite featuring radial iris reveals, double-arch Jharokha portrait framing, a split couple dossier, and connected ceremony nodes.",
    categories: ["wedding", "engagement", "reception"],
    badge: "Royal Mewar",
    palette: {
      primary: "#142850",
      secondary: "#27496D",
      accent: "#A8C6DF",
      surfaceLight: "#F4F6FA",
      surfaceDark: "#081021",
    },
    sampleSlug: "aditya-weds-ishita",
    defaultData: {
      templateId: "udaipur-palace",
      category: "wedding",
      title: "Royal Mewar Wedding",
      partnerOneName: "Aditya",
      partnerTwoName: "Ishita",
      hostNames: "Sisodia & Chauhan Families",
      parentsInfo:
        "Together with their families, Aditya and Ishita invite you to celebrate their royal union beside Lake Pichola.",
      welcomeMessage:
        "An enchanting weekend of lakeside melodies, silver-lit palaces, and cherished traditions.",
      mainEventDate: "2027-05-14T18:30:00.000Z",
      events: [
        {
          title: "Welcome High Tea",
          date: "13 May 2027",
          time: "4:30 PM",
          venue: "Zenana Mahal",
        },
        {
          title: "Lakefront Sangeet",
          date: "13 May 2027",
          time: "8:00 PM",
          venue: "Jagmandir Island",
        },
        {
          title: "Royal Wedding",
          date: "14 May 2027",
          time: "6:30 PM",
          venue: "Oberoi Udaivilas Courtyard",
        },
        {
          title: "Grand Reception",
          date: "15 May 2027",
          time: "8:00 PM",
          venue: "Mor Chowk Hall",
        },
      ],
      venue: {
        name: "The Oberoi Udaivilas",
        address: "Haridasji Ki Magri, Mulla Talai",
        city: "Udaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Oberoi+Udaivilas+Udaipur",
      },
      contacts: [
        { name: "Raghav Sisodia", relation: "Host", phone: "+919829055667" },
      ],
      heroImage: {
        url: "/images/wedding/udaipur-palace-bg.jpg",
        publicId: "sample-up-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-up-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-up-bride",
      },
      galleryImages: [
        {
          url: "/images/wedding/sangeet-nights-bg.jpg",
          publicId: "sample-up-1",
        },
        {
          url: "/images/wedding/modern-glass-bg.jpg",
          publicId: "sample-up-2",
        },
      ],
      themePreference: "auto",
      hashtag: "#AdityaWedsIshita",
      dressCode: "Sapphire & Silver",
      specialNote: "Boat transfers depart from Badi Pal Jetty at 5:30 PM.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "forest-sangeet",
    name: "Forest Sangeet",
    tagline: "Botanical Emerald, Terracotta Clay & Sunlit Linen",
    description:
      "An organic garden wedding suite with swaying foliage, capsule portrait hero, asymmetric rounded couple cards, a botanical spine timeline, and terracotta venue accents.",
    categories: ["wedding", "haldi", "other"],
    badge: "Garden Luxe",
    palette: {
      primary: "#133C2D",
      secondary: "#C45C3E",
      accent: "#5A7D6C",
      surfaceLight: "#F7F3EB",
      surfaceDark: "#081A13",
    },
    sampleSlug: "siddharth-weds-tara",
    defaultData: {
      templateId: "forest-sangeet",
      category: "wedding",
      title: "Garden Vows & Sangeet",
      partnerOneName: "Siddharth",
      partnerTwoName: "Tara",
      hostNames: "Nair & Menon Families",
      parentsInfo:
        "Surrounded by lush emerald canopies, Siddharth & Tara invite you to celebrate their wedding.",
      welcomeMessage:
        "An intimate, nature-kissed celebration filled with acoustic melodies, warm hospitality, and heartfelt vows.",
      mainEventDate: "2027-06-06T17:30:00.000Z",
      events: [
        {
          title: "Botanical Haldi",
          date: "05 Jun 2027",
          time: "11:00 AM",
          venue: "Fern Lawn, Coorg",
        },
        {
          title: "Forest Sangeet",
          date: "05 Jun 2027",
          time: "7:00 PM",
          venue: "Canopy Deck, Coorg",
        },
        {
          title: "Sacred Vows",
          date: "06 Jun 2027",
          time: "5:30 PM",
          venue: "Evolve Back Pavilion",
        },
      ],
      venue: {
        name: "Evolve Back Coffee Estate",
        address: "Karadigodu Post, Siddapur",
        city: "Coorg, Karnataka",
        mapUrl: "https://maps.google.com/?q=Evolve+Back+Coorg",
      },
      contacts: [
        { name: "Arvind Nair", relation: "Groom's Brother", phone: "+919845011223" },
      ],
      heroImage: {
        url: "/images/wedding/sangeet-nights-bg.jpg",
        publicId: "sample-fs-hero",
      },
      partnerOneImage: {
        url: "/images/wedding/groom-royal.jpg",
        publicId: "sample-fs-groom",
      },
      partnerTwoImage: {
        url: "/images/wedding/bride-royal.jpg",
        publicId: "sample-fs-bride",
      },
      galleryImages: [
        {
          url: "/images/wedding/haldi-marigold-bg.jpg",
          publicId: "sample-fs-1",
        },
        {
          url: "/images/wedding/botanical-floral-bg.jpg",
          publicId: "sample-fs-2",
        },
      ],
      themePreference: "auto",
      hashtag: "#SidFoundHisTara",
      dressCode: "Earthy Emerald & Linen",
      specialNote: "Comfortable block heels or flats recommended for the lawn.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "royal-marigold",
    name: "Royal Marigold",
    tagline: "Sacred Gold, Maroon & Rotating Mandalas",
    description:
      "A timeless traditional Indian wedding suite featuring falling marigold petals, ornate jharokha arch frames, rotating mandala watermarks, and a royal curtain reveal.",
    categories: ["wedding", "anniversary"],
    badge: "Most Popular",
    palette: {
      primary: "#8B1E24",
      secondary: "#D4AF37",
      accent: "#E67E22",
      surfaceLight: "#FFFBF2",
      surfaceDark: "#140B0C",
    },
    sampleSlug: "aarav-weds-ananya",
    defaultData: {
      templateId: "royal-marigold",
      category: "wedding",
      title: "Shubh Vivah",
      partnerOneName: "Aarav",
      partnerTwoName: "Ananya",
      hostNames: "Sharma & Kapoor Families",
      parentsInfo:
        "Smt. Sunita & Shri Rajesh Sharma cordially invite you to bless the union of their beloved son with Ananya, daughter of Smt. Meera & Shri Vikram Kapoor.",
      welcomeMessage:
        "With the blessings of Lord Ganesha and our elders, we joyfully invite you to join us as two hearts and two families unite in a celebration of love, tradition, and togetherness.",
      mainEventDate: "2027-02-18T19:00:00.000Z",
      events: [
        {
          title: "Mehendi & Sangeet",
          date: "17 Feb 2027",
          time: "5:00 PM Onwards",
          venue: "Chandra Bagh Lawn, Rambagh Palace",
          dressCode: "Festive Emerald & Gold",
        },
        {
          title: "Baraat & Shubh Muhurat",
          date: "18 Feb 2027",
          time: "7:00 PM Onwards",
          venue: "Surya Mahal Courtyard, Jaipur",
          dressCode: "Traditional Indian Attire",
        },
        {
          title: "Grand Reception Dinner",
          date: "19 Feb 2027",
          time: "8:00 PM Onwards",
          venue: "Royal Durbar Hall, Jaipur",
          dressCode: "Royal Ethnic / Black Tie",
        },
      ],
      venue: {
        name: "Surya Mahal & Rambagh Courtyard",
        address: "Bhawani Singh Road, Rambagh Circle",
        city: "Jaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Rambagh+Palace+Jaipur",
      },
      contacts: [
        { name: "Rajesh Sharma", relation: "Father of Groom", phone: "+919829011223" },
        { name: "Rohan Sharma", relation: "Groom's Brother", phone: "+919829044556" },
      ],
      heroImage: {
        url: "/images/wedding/royal-mandap-bg.jpg",
        publicId: "sample-royal-marigold-hero",
      },
      galleryImages: [
        {
          url: "/images/wedding/royal-heritage-bg.jpg",
          publicId: "sample-rm-1",
        },
        {
          url: "/images/wedding/bride-royal.jpg",
          publicId: "sample-rm-2",
        },
        {
          url: "/images/wedding/couple-royal-1.jpg",
          publicId: "sample-rm-3",
        },
      ],
      themePreference: "auto",
      hashtag: "#AaravKiAnanya",
      dressCode: "Traditional Indian / Royal Pastel & Gold",
      specialNote: "Your blessings and presence are the only gifts we seek.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "modern-velvet",
    name: "Modern Velvet",
    tagline: "Obsidian Burgundy, Emerald & Champagne Gold",
    description:
      "Designed for luxury engagements, cocktail nights, and grand receptions. Features glassmorphism cards, dramatic split typography, and sleek parallax storytelling.",
    categories: ["engagement", "reception", "anniversary"],
    badge: "Luxury Choice",
    palette: {
      primary: "#4A0E23",
      secondary: "#E5C178",
      accent: "#114B3B",
      surfaceLight: "#FAF6F0",
      surfaceDark: "#0E090C",
    },
    sampleSlug: "kabir-and-meera-engagement",
    defaultData: {
      templateId: "modern-velvet",
      category: "engagement",
      title: "Ring Ceremony & Cocktail Soirée",
      partnerOneName: "Kabir",
      partnerTwoName: "Meera",
      hostNames: "Malhotra & Singhania Families",
      parentsInfo:
        "Together with their families, Kabir Malhotra & Meera Singhania invite you to raise a toast to forever.",
      welcomeMessage:
        "An evening of champagne, starlit melodies, and unforgettable moments as we celebrate our engagement.",
      mainEventDate: "2027-03-14T20:00:00.000Z",
      events: [
        {
          title: "Welcome Cocktails & Canapés",
          date: "14 Mar 2027",
          time: "7:30 PM",
          venue: "The Emerald Terrace, Taj Lands End",
          dressCode: "Cocktail Glam",
        },
        {
          title: "Ring Exchange & Toast",
          date: "14 Mar 2027",
          time: "8:45 PM",
          venue: "Grand Ballroom, Taj Lands End",
          dressCode: "Evening Couture",
        },
      ],
      venue: {
        name: "Taj Lands End — Grand Ballroom",
        address: "Bandstand, Bandra West",
        city: "Mumbai, Maharashtra",
        mapUrl: "https://maps.google.com/?q=Taj+Lands+End+Mumbai",
      },
      contacts: [
        { name: "Siddharth Malhotra", relation: "Host", phone: "+919820199887" },
      ],
      heroImage: {
        url: "/images/wedding/udaipur-palace-bg.jpg",
        publicId: "sample-modern-velvet-hero",
      },
      galleryImages: [
        {
          url: "/images/wedding/sangeet-nights-bg.jpg",
          publicId: "sample-mv-1",
        },
        {
          url: "/images/wedding/modern-glass-bg.jpg",
          publicId: "sample-mv-2",
        },
      ],
      themePreference: "dark",
      hashtag: "#KabirMeeraForever",
      dressCode: "Indo-Western / Champagne & Emerald",
      specialNote: "Valet parking available at the main porch.",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "floral-pastel",
    name: "Floral Pastel",
    tagline: "Blush Petals, Sage Leaves & Sunlit Polaroids",
    description:
      "Breezy, joyful, and sunlit for Haldi, Mehendi, and intimate daytime celebrations. Features botanical sway animations and tilted polaroid gallery cards.",
    categories: ["haldi", "wedding", "other"],
    badge: "Haldi & Mehendi",
    palette: {
      primary: "#C26D5B",
      secondary: "#6C8B74",
      accent: "#F4B942",
      surfaceLight: "#FFF9F5",
      surfaceDark: "#141A16",
    },
    sampleSlug: "diya-haldi-mehendi",
    defaultData: {
      templateId: "floral-pastel",
      category: "haldi",
      title: "Haldi & Mehendi Carnival",
      partnerOneName: "Diya",
      partnerTwoName: "Rishabh",
      hostNames: "The Verma Family",
      parentsInfo:
        "Join us under the morning sun for turmeric, henna, dhol beats, and floral showers.",
      welcomeMessage:
        "Dress in shades of sunshine yellow, blush, or sage green and get ready to dance the afternoon away!",
      mainEventDate: "2027-04-05T11:00:00.000Z",
      events: [
        {
          title: "Phoolon Ki Haldi",
          date: "05 Apr 2027",
          time: "10:30 AM",
          venue: "Poolside Courtyard, Udaipur",
          dressCode: "Sunshine Yellow",
        },
        {
          title: "Mehendi & Folk Fusion",
          date: "05 Apr 2027",
          time: "3:30 PM",
          venue: "The Banyan Garden, Udaipur",
          dressCode: "Pastel Florals",
        },
      ],
      venue: {
        name: "The Banyan Courtyard",
        address: "Fateh Sagar Road",
        city: "Udaipur, Rajasthan",
        mapUrl: "https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur",
      },
      contacts: [
        { name: "Kavita Verma", relation: "Bride's Sister", phone: "+919811122334" },
      ],
      heroImage: {
        url: "/images/wedding/sangeet-nights-bg.jpg",
        publicId: "sample-floral-pastel-hero",
      },
      galleryImages: [
        {
          url: "/images/wedding/haldi-marigold-bg.jpg",
          publicId: "sample-fp-1",
        },
        {
          url: "/images/wedding/botanical-floral-bg.jpg",
          publicId: "sample-fp-2",
        },
      ],
      themePreference: "light",
      hashtag: "#DiyaGetsRishabhed",
      dressCode: "Yellow & Mint Pastel",
      specialNote: "Organic floral petals and comfortable footwear recommended!",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
  {
    id: "festive-minimal",
    name: "Festive Minimal",
    tagline: "Crisp Geometry, Saffron Borders & Bold Numerals",
    description:
      "Clean, contemporary Indian minimalism crafted for Griha Pravesh (Housewarming), Milestone Birthdays, and Family Gatherings.",
    categories: ["housewarming", "birthday", "other"],
    badge: "Modern Classic",
    palette: {
      primary: "#D95D1E",
      secondary: "#1E3A5F",
      accent: "#D4AF37",
      surfaceLight: "#FAF8F5",
      surfaceDark: "#10141B",
    },
    sampleSlug: "sharma-griha-pravesh",
    defaultData: {
      templateId: "festive-minimal",
      category: "housewarming",
      title: "Griha Pravesh & Satyanarayan Puja",
      hostNames: "Neha & Arjun Deshmukh",
      partnerOneName: "",
      partnerTwoName: "",
      parentsInfo:
        "With gratitude and joy, we welcome you to our new home for auspicious prayers and festive lunch.",
      welcomeMessage:
        "New walls, warm hearts, and cherished company. Your presence will fill our new abode with positivity and blessings.",
      mainEventDate: "2027-05-09T09:30:00.000Z",
      events: [
        {
          title: "Griha Pravesh & Vastu Puja",
          date: "09 May 2027",
          time: "9:30 AM",
          venue: "Villa 14, Palm Meadows",
          dressCode: "Traditional / Festive",
        },
        {
          title: "Festive Lunch & Chai",
          date: "09 May 2027",
          time: "12:30 PM Onwards",
          venue: "Villa 14, Palm Meadows",
          dressCode: "Smart Casual",
        },
      ],
      venue: {
        name: "Villa 14, Palm Meadows",
        address: "Whitefield Main Road",
        city: "Bengaluru, Karnataka",
        mapUrl: "https://maps.google.com/?q=Whitefield+Bengaluru",
      },
      contacts: [
        { name: "Arjun Deshmukh", relation: "Host", phone: "+919900112233" },
      ],
      heroImage: {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-festive-minimal-hero",
      },
      galleryImages: [],
      themePreference: "auto",
      hashtag: "#DeshmukhAbode",
      dressCode: "Traditional / Smart Festive",
      specialNote: "No boxed gifts please — only your warm wishes!",
      audioEnabled: false,
      rsvpEnabled: true,
    },
  },
];

export function getTemplateById(id: TemplateId): TemplateMetadata {
  return (
    TEMPLATE_REGISTRY.find((t) => t.id === id) ?? TEMPLATE_REGISTRY[0]
  );
}

export const CATEGORY_LABELS: Record<string, string> = {
  all: "All Templates",
  wedding: "Wedding",
  engagement: "Engagement",
  reception: "Reception",
  haldi: "Haldi & Mehendi",
  housewarming: "Housewarming",
  birthday: "Birthday",
  anniversary: "Anniversary",
  other: "Other",
};
