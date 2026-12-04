export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  icon: string;
  shortDescription: string;
  description: string;
  specs: string[];
  inStock: boolean;
  badge?: string;
}

export interface ProductComment {
  id: string;
  productId: number;
  author: string;
  text: string;
  rating: number;
  createdAt: string;
  scoreTotal: number;
  scoreCount: number;
  userGivenScore?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "MacBook Pro 14\"",
    price: 1999,
    category: "Laptop",
    icon: "💻",
    badge: "Bestseller",
    shortDescription: "M4 Pro chip, 14.2-inch Liquid Retina XDR display, 18-hour battery.",
    description:
      "Engineered for developers, creators, and power users. The MacBook Pro 14\" delivers workstation-class performance in a silent, portable aluminum unibody with studio-quality speakers and an ultra-bright XDR display.",
    specs: [
      "Apple M4 Pro 12-core CPU & 16-core GPU",
      "24GB Unified Memory & 512GB NVMe SSD",
      "14.2\" Liquid Retina XDR (120Hz ProMotion)",
      "Up to 18 hours battery life, MagSafe 3 & Thunderbolt 5",
    ],
    inStock: true,
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    price: 999,
    category: "Smartphone",
    icon: "📱",
    badge: "New",
    shortDescription: "Grade 5 titanium design, A18 Pro chip, 48MP Fusion camera system.",
    description:
      "Built for speed and mobile photography. Featuring a lightweight titanium frame, dedicated Camera Control button, and 4K 120fps Dolby Vision video recording.",
    specs: [
      "6.3\" Super Retina XDR OLED (120Hz Always-On)",
      "A18 Pro chip with 6-core GPU",
      "48MP Fusion + 48MP Ultra Wide + 5x Telephoto",
      "USB-C (USB 3), MagSafe 25W wireless charging",
    ],
    inStock: true,
  },
  {
    id: 3,
    name: "AirPods Pro 2",
    price: 249,
    category: "Audio",
    icon: "🎧",
    shortDescription: "2x Active Noise Cancellation, Adaptive Audio, USB-C MagSafe case.",
    description:
      "Immersive spatial sound meets intelligent noise control. Automatically adapts to your environment with Conversation Awareness and crisp studio-grade call clarity.",
    specs: [
      "Apple H2 headphone chip",
      "Up to 2x Active Noise Cancellation & Transparency",
      "6 hours listening (30 hours with MagSafe USB-C case)",
      "IP54 dust, sweat, and water resistance",
    ],
    inStock: true,
  },
  {
    id: 4,
    name: "Smart Watch Ultra",
    price: 399,
    category: "Accessories",
    icon: "⌚",
    badge: "Popular",
    shortDescription: "Rugged sapphire display, dual-frequency GPS, advanced health sensors.",
    description:
      "Designed for athletes and everyday explorers. Tracks heart rate zones, sleep stages, blood oxygen, and multi-day outdoor workouts with precision GPS.",
    specs: [
      "49mm Titanium case with sapphire crystal",
      "Always-On Retina LTPO OLED (3000 nits)",
      "Up to 72 hours battery in Low Power Mode",
      "100m water resistance & EN13319 dive rated",
    ],
    inStock: true,
  },
  {
    id: 5,
    name: "iPad Pro M4",
    price: 1099,
    category: "Tablet",
    icon: "📲",
    shortDescription: "Ultra-thin Tandem OLED display, M4 performance, Apple Pencil Pro ready.",
    description:
      "Our thinnest, most capable tablet ever. Ideal for digital illustration, 4K video timelines, and portable multitasking with Magic Keyboard support.",
    specs: [
      "11\" Ultra Retina XDR Tandem OLED",
      "Apple M4 chip with hardware ray tracing",
      "256GB storage, Wi-Fi 6E & Thunderbolt / USB 4",
      "12MP Landscape Ultra Wide front camera",
    ],
    inStock: true,
  },
  {
    id: 6,
    name: "Sony WH-1000XM5",
    price: 349,
    category: "Audio",
    icon: "🎵",
    shortDescription: "Industry-leading over-ear ANC headphones with 30-hour battery life.",
    description:
      "Distraction-free listening with eight microphones and dual noise-canceling processors. Featherlight synthetic leather earpads ensure all-day comfort.",
    specs: [
      "Dual processor + 8-microphone ANC system",
      "30 hours battery life (3 min charge = 3 hours)",
      "Multipoint Bluetooth 5.2 & LDAC Hi-Res Audio",
      "4-mic beamforming for crystal-clear voice calls",
    ],
    inStock: true,
  },
  {
    id: 7,
    name: "Keychron Q1 Pro",
    price: 199,
    category: "Accessories",
    icon: "⌨️",
    shortDescription: "Full CNC aluminum wireless mechanical keyboard with QMK/VIA support.",
    description:
      "A custom-grade 75% mechanical keyboard out of the box. Double-gasket mount design and hot-swappable tactile switches deliver effortless typing feel.",
    specs: [
      "CNC-machined 6063 aluminum chassis",
      "Bluetooth 5.1 (3 devices) + USB-C wired mode",
      "Hot-swappable PCB with K Pro Banana switches",
      "4000mAh battery & south-facing RGB backlight",
    ],
    inStock: true,
  },
  {
    id: 8,
    name: "ProDisplay 4K Monitor",
    price: 799,
    category: "Monitors",
    icon: "🖥️",
    badge: "Editor's Pick",
    shortDescription: "27-inch 4K IPS Black panel, 98% DCI-P3, 90W USB-C single-cable hub.",
    description:
      "Sharp typography and factory-calibrated colors for coding, photo editing, and multi-window productivity. Connect and charge your laptop with a single USB-C cable.",
    specs: [
      "27\" 3840x2160 IPS Black (2000:1 contrast)",
      "98% DCI-P3 & 100% sRGB (Delta E < 2)",
      "90W USB-C Power Delivery + built-in KVM switch",
      "Height, tilt, swivel, and pivot ergonomic stand",
    ],
    inStock: false,
  },
];

export const initialComments: Record<number, ProductComment[]> = {
  1: [
    {
      id: "seed-1-1",
      productId: 1,
      author: "Murad Aliyev",
      text: "Compiles large Next.js and Rust projects effortlessly without spinning up the fans. The XDR screen is unbeatable.",
      rating: 5,
      createdAt: "2026-11-18T10:30:00.000Z",
      scoreTotal: 24,
      scoreCount: 5,
    },
    {
      id: "seed-1-2",
      productId: 1,
      author: "Aysel Mammadova",
      text: "Battery genuinely lasts through a full workday away from the charger. Pricey, but worth every dollar for reliability.",
      rating: 5,
      createdAt: "2026-11-24T14:15:00.000Z",
      scoreTotal: 14,
      scoreCount: 3,
    },
  ],
  2: [
    {
      id: "seed-2-1",
      productId: 2,
      author: "Kamran Hasanov",
      text: "Titanium frame feels noticeably lighter than older Pro models, and the 5x telephoto shots in daylight are super sharp.",
      rating: 5,
      createdAt: "2026-11-20T09:10:00.000Z",
      scoreTotal: 19,
      scoreCount: 4,
    },
    {
      id: "seed-2-2",
      productId: 2,
      author: "Nigar Rustamova",
      text: "Great battery and smooth 120Hz display. Takes a couple of days to get used to the Camera Control placement.",
      rating: 4,
      createdAt: "2026-11-28T17:45:00.000Z",
      scoreTotal: 8,
      scoreCount: 2,
    },
  ],
  3: [
    {
      id: "seed-3-1",
      productId: 3,
      author: "Rashad Karimov",
      text: "Active Noise Cancellation blocks out metro and office chatter impressively well. USB-C case makes traveling simpler.",
      rating: 5,
      createdAt: "2026-11-15T12:00:00.000Z",
      scoreTotal: 15,
      scoreCount: 3,
    },
    {
      id: "seed-3-2",
      productId: 3,
      author: "Laman Quliyeva",
      text: "Adaptive Transparency is super natural for quick conversations without taking them out.",
      rating: 4,
      createdAt: "2026-11-26T16:20:00.000Z",
      scoreTotal: 9,
      scoreCount: 2,
    },
  ],
  4: [
    {
      id: "seed-4-1",
      productId: 4,
      author: "Tural Ismayilov",
      text: "GPS accuracy on trail runs is spot on and the 3-day battery means I never worry on weekend hikes.",
      rating: 5,
      createdAt: "2026-11-19T08:40:00.000Z",
      scoreTotal: 13,
      scoreCount: 3,
    },
    {
      id: "seed-4-2",
      productId: 4,
      author: "Sabina Huseynova",
      text: "Brightest watch screen I have ever owned, completely readable in direct sun.",
      rating: 4,
      createdAt: "2026-11-29T11:05:00.000Z",
      scoreTotal: 7,
      scoreCount: 2,
    },
  ],
  5: [
    {
      id: "seed-5-1",
      productId: 5,
      author: "Orkhan Valiyev",
      text: "The Tandem OLED contrast makes reading schematics and sketching in Procreate feel like paper.",
      rating: 5,
      createdAt: "2026-11-21T15:30:00.000Z",
      scoreTotal: 14,
      scoreCount: 3,
    },
  ],
  6: [
    {
      id: "seed-6-1",
      productId: 6,
      author: "Farid Jafarov",
      text: "Best over-ear comfort for long flights. Multipoint switching between laptop and phone works seamlessly.",
      rating: 5,
      createdAt: "2026-11-22T18:50:00.000Z",
      scoreTotal: 18,
      scoreCount: 4,
    },
  ],
  7: [
    {
      id: "seed-7-1",
      productId: 7,
      author: "Elchin Nadirli",
      text: "Heavy aluminum build stays planted on the desk, and QMK/VIA remapping took five minutes.",
      rating: 5,
      createdAt: "2026-11-25T13:15:00.000Z",
      scoreTotal: 10,
      scoreCount: 2,
    },
  ],
  8: [
    {
      id: "seed-8-1",
      productId: 8,
      author: "Gunay Safarova",
      text: "Crisp 4K text scaling and single-cable 90W charging cleaned up my entire desk setup.",
      rating: 5,
      createdAt: "2026-11-27T10:00:00.000Z",
      scoreTotal: 12,
      scoreCount: 3,
    },
  ],
};

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getCategories(): string[] {
  return Array.from(new Set(products.map((product) => product.category)));
}

export const COMMENTS_STORAGE_KEY = "techstore_comments_v1";

/**
 * Parse stored product comments JSON and fall back to seeded comments per product.
 */
export function parseCommentsStore(
  raw: string | null,
  defaults: Record<number, ProductComment[]> = initialComments
): Record<number, ProductComment[]> {
  if (!raw) {
    return defaults;
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return defaults;
    }

    const merged: Record<number, ProductComment[]> = { ...defaults };
    for (const [key, list] of Object.entries(parsed)) {
      const numericId = Number(key);
      if (!Number.isNaN(numericId) && Array.isArray(list)) {
        merged[numericId] = list as ProductComment[];
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}
