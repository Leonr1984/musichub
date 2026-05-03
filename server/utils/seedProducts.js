const mockProducts = [
  {
    name: "Fender Stratocaster American Professional II",
    category: "Electric Guitars",
    brand: "Fender",
    price: 1799.99,
    description:
      "The American Professional II Stratocaster draws from more than sixty years of innovation, inspiration and evolution to meet the demands of today's working player.",
    image:
      "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Gibson Les Paul Standard '50s",
    category: "Electric Guitars",
    brand: "Gibson",
    price: 2499.99,
    description:
      "The Les Paul Standard '50s has a solid mahogany body with a maple top, and a slim taper '50s-style mahogany neck with a rosewood fingerboard and trapezoid inlays.",
    image:
      "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "PRS SE Custom 24",
    category: "Electric Guitars",
    brand: "PRS",
    price: 899.99,
    description:
      "The PRS SE Custom 24 offers PRS's signature design and tone at an accessible price point with 85/15 'S' pickups and a wide thin maple neck.",
    image:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Taylor 214ce Deluxe",
    category: "Acoustic Guitars",
    brand: "Taylor",
    price: 1199.99,
    description:
      "Grand Auditorium body style with solid Sitka spruce top and layered rosewood back and sides. Features ES2 electronics for plugged-in performance.",
    image:
      "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Martin D-28 Modern Deluxe",
    category: "Acoustic Guitars",
    brand: "Martin",
    price: 3899.99,
    description:
      "The legendary D-28 with modern appointments including vintage-style Liquidmetal bridge pins and Vintage Tone System for enhanced sound.",
    image:
      "https://images.unsplash.com/photo-1556449895-a33c9dba33dd?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Yamaha FG800 Solid Top",
    category: "Acoustic Guitars",
    brand: "Yamaha",
    price: 249.99,
    description:
      "Budget-friendly acoustic guitar with solid spruce top and nato/okume back and sides. Perfect for beginners and intermediate players.",
    image:
      "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Fender Player Precision Bass",
    category: "Bass Guitars",
    brand: "Fender",
    price: 799.99,
    description:
      "Classic P-Bass tone with split single-coil pickup and comfortable modern 'C'-shaped neck profile.",
    image:
      "https://images.unsplash.com/photo-1556449895-a33c9dba33dd?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Ibanez SR500E",
    category: "Bass Guitars",
    brand: "Ibanez",
    price: 699.99,
    description:
      "5-string bass with active electronics, jatoba fretboard, and comfortable SR body shape for extended playing sessions.",
    image:
      "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Yamaha P-125 Digital Piano",
    category: "Digital Pianos",
    brand: "Yamaha",
    price: 649.99,
    description:
      "88-key weighted digital piano with Pure CF Sound Engine and Graded Hammer Standard keyboard action.",
    image:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Roland FP-30X Digital Piano",
    category: "Digital Pianos",
    brand: "Roland",
    price: 749.99,
    description:
      "Portable digital piano with SuperNATURAL Piano sound engine and PHA-4 Standard keyboard with escapement and ivory feel.",
    image:
      "https://images.unsplash.com/photo-1552422535-c45813c61732?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Casio Privia PX-S1100",
    category: "Digital Pianos",
    brand: "Casio",
    price: 849.99,
    description:
      "Ultra-slim digital piano with Smart Scaled Hammer Action Keyboard and powerful onboard speaker system.",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Pearl Export EXX 5-Piece Drum Kit",
    category: "Drums & Percussion",
    brand: "Pearl",
    price: 899.99,
    description:
      "Complete 5-piece drum kit with hardware. Features poplar/Asian mahogany shells for warm, focused tone.",
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Tama Imperialstar Complete Kit",
    category: "Drums & Percussion",
    brand: "Tama",
    price: 799.99,
    description:
      "6-piece drum kit with all hardware included. Perfect starter kit with professional sound quality.",
    image:
      "https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Roland TD-17KVX V-Drums",
    category: "Electronic Drums",
    brand: "Roland",
    price: 1699.99,
    description:
      "Professional electronic drum kit with mesh heads, TD-17 sound module, and natural playing feel.",
    image:
      "https://images.unsplash.com/photo-1629799956464-e0c8c7ac0ac0?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Alesis Surge Mesh Kit",
    category: "Electronic Drums",
    brand: "Alesis",
    price: 599.99,
    description:
      "8-piece electronic drum kit with mesh heads for quiet practice and realistic response.",
    image:
      "https://images.unsplash.com/photo-1614963366795-999f0958a040?w=500&h=500&fit=crop",
    inStock: false,
  },

  {
    name: "Korg Minilogue XD",
    category: "Synthesizers",
    brand: "Korg",
    price: 649.99,
    description:
      "Polyphonic analog synthesizer with digital multi-engine. Four-voice polyphonic with extensive modulation capabilities.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Moog Subsequent 25",
    category: "Synthesizers",
    brand: "Moog",
    price: 899.99,
    description:
      "25-key analog synthesizer with Moog's legendary sound. Features 2 VCOs, classic Moog ladder filter.",
    image:
      "https://images.unsplash.com/photo-1563330232-57114bb0823c?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Shure SM58-LC Vocal Microphone",
    category: "Microphones",
    brand: "Shure",
    price: 99.99,
    description:
      "Industry-standard dynamic vocal microphone with cardioid polar pattern. Built to withstand rigorous use.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&h=500&fit=crop",
    inStock: true,
  },
  {
    name: "Audio-Technica AT2020 Condenser",
    category: "Microphones",
    brand: "Audio-Technica",
    price: 149.99,
    description:
      "Side-address cardioid condenser microphone ideal for home studio recording and live sound applications.",
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500&h=500&fit=crop",
    inStock: true,
  },

  {
    name: "Boss Katana-50 MkII Guitar Amp",
    category: "Accessories",
    brand: "Boss",
    price: 259.99,
    description:
      "50-watt combo amplifier with five amp characters and over 60 Boss effects built-in.",
    image:
      "https://images.unsplash.com/photo-1614963366795-999f0958a040?w=500&h=500&fit=crop",
    inStock: true,
  },
];

module.exports = mockProducts;
