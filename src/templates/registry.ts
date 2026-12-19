import type { TemplateId, TemplateMetadata } from "@/types/invitation";

export const TEMPLATE_REGISTRY: TemplateMetadata[] = [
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
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-mandap3d-hero",
      },
      partnerOneImage: {
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
        publicId: "sample-mandap3d-groom",
      },
      partnerTwoImage: {
        url: "https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=700&q=80",
        publicId: "sample-mandap3d-bride",
      },
      galleryImages: [
        {
          url: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-m3d-1",
        },
        {
          url: "https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-m3d-2",
        },
        {
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-m3d-3",
        },
        {
          url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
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
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-royal-marigold-hero",
      },
      galleryImages: [
        {
          url: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-rm-1",
        },
        {
          url: "https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-rm-2",
        },
        {
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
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
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-modern-velvet-hero",
      },
      galleryImages: [
        {
          url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-mv-1",
        },
        {
          url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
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
        url: "https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1200&q=80",
        publicId: "sample-floral-pastel-hero",
      },
      galleryImages: [
        {
          url: "https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=900&q=80",
          publicId: "sample-fp-1",
        },
        {
          url: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=900&q=80",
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
