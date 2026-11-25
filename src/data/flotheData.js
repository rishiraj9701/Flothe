export const flotheData = {
  brand: {
    name: 'Flothe',
    tagline: 'Crafted Espresso. Warm Bakes.',
    shortBio: 'Small-batch specialty coffee brewed to order with Indian shade-grown beans, paired with flaky sea-salt cookies and dark fudge brownies baked fresh every morning in Civil Lines.',
    ratingBadge: '4.9 ★ · 340+ local reviews',
    socialHandle: '@flothe.coffee',
    socialUrl: 'https://instagram.com/flothe.coffee',
  },

  storyCards: [
    {
      id: 1,
      image: '/assets/story-01-espresso-pour.jpg',
      title: 'Precision Extraction',
      description: 'Slow-pulled double shots dialing in Chikmagalur single-origin nuances, toasted hazelnut, and golden crema.',
    },
    {
      id: 2,
      image: '/assets/menu-coffee-latte.jpg',
      title: 'Silky Microfoam',
      description: 'Velvety farm-fresh dairy and oat milk steamed to silky sweetness with clean pour symmetry.',
    },
    {
      id: 3,
      image: '/assets/story-03-bakery-rack.jpg',
      title: 'Morning Batch',
      description: 'Brown butter dough chilled 24 hours, baked warm with pools of molten 70% dark chocolate.',
    },
    {
      id: 4,
      image: '/assets/story-04-table-spread.jpg',
      title: 'Unrushed Catch-Ups',
      description: 'An unhurried counter ritual designed for warm ceramic cups, evening cravings, and lingering conversation.',
    },
  ],

  storyNarrative: {
    eyebrow: 'OUR STORY',
    heading: 'A daily ritual, reimagined',
    paragraphs: [
      'At Flothe, we believe everyday rituals deserve mindfulness. We source shade-grown Arabica directly from trusted heritage estates in Chikmagalur and Coorg, roasting each micro-lot lightly to celebrate delicate floral and caramelized stone-fruit notes rather than bitter char.',
      'Our bakery operates on a rhythm of patience. Doughs made with browned butter rest overnight before meeting bubbling ovens at sunrise. Whether it is a morning catch-up over a slow-pulled espresso or an evening craving for warm fudge brownies, each cup and bake balances warm comfort with modern craft.',
    ],
  },

  menuCategories: [
    {
      id: '01',
      code: '01',
      title: 'Coffee & Beverages',
      count: '04',
      filterType: 'coffee',
      items: [
        {
          id: 'latte',
          name: 'Signature Latte',
          image: '/assets/menu-coffee-latte.jpg',
          isBestSeller: true,
          description: 'Double ristretto pulled over velvety steamed milk or oat milk with delicate latte art.',
          price: '₹240',
        },
        {
          id: 'espresso',
          name: 'Double Espresso',
          image: '/assets/story-01-espresso-pour.jpg',
          isBestSeller: false,
          description: 'Syrupy, aromatic double shot with notes of roasted almond, cocoa nibs, and dark caramel.',
          price: '₹180',
        },
        {
          id: 'coldbrew',
          name: 'Cold Brew',
          image: '/assets/menu-coffee-coldbrew.jpg',
          isBestSeller: true,
          description: '18-hour slow-steeped single-estate cold brew finished with a ribbon of sweet vanilla sweet cream.',
          price: '₹260',
        },
        {
          id: 'matcha',
          name: 'Iced Matcha',
          image: '/assets/menu-coffee-iced-matcha.jpg',
          isBestSeller: true,
          description: 'First-harvest Uji matcha whisked to order and layered over chilled milk and ice.',
          price: '₹320',
        },
      ],
    },
    {
      id: '02',
      code: '02',
      title: 'Cookies & Brownies',
      count: '02',
      filterType: 'bakery',
      items: [
        {
          id: 'choc-chip',
          name: 'Sea-Salt Chocolate Chip Cookie',
          image: '/assets/menu-cookie-choc-chip.jpg',
          isBestSeller: true,
          description: 'Crisp golden edges, molten dark chocolate puddles, and Maldon sea salt flakes.',
          price: '₹180',
        },
        {
          id: 'fudge-brownie',
          name: 'Dark Fudge Brownie',
          image: '/assets/menu-brownie-fudge.jpg',
          isBestSeller: true,
          description: 'Glossy crackled top over a dense, bittersweet melted-chocolate center.',
          price: '₹220',
        },
      ],
    },
  ],

  catering: {
    eyebrow: 'CATERING & CELEBRATIONS',
    headline: 'BIG DAYS, FLOTHY SWEETER.',
    copy: 'House parties, birthdays, intimate wedding functions, festive gifting hampers, and office team catch-ups—complete with specialty brew carafes and warm cookie & brownie platters tailored to your gathering.',
    image: '/assets/story-04-table-spread.jpg',
    packages: [
      {
        id: 'morning-catchup',
        title: 'The Morning Catch-Up & Cold Brews',
        guests: '15–30 guests',
        description: 'Two 3-litre batch brew & cold brew carafes (Chikmagalur Roast), fresh dairy & oat milk carafes, and 2 dozen sea-salt chocolate chip cookies.',
        price: 'From ₹3,800',
      },
      {
        id: 'bakery-spread',
        title: 'The Celebration Cookie & Brownie Platter',
        guests: '20–50 guests',
        description: 'Towering wooden platter with 36 assorted fresh bakes: flaky sea-salt cookies, brown butter pecan, and crinkle-top dark fudge brownies.',
        price: 'From ₹4,500',
      },
      {
        id: 'gifting-hampers',
        title: 'Festive & Wedding Gifting Hampers',
        guests: '20+ hampers',
        description: 'Bespoke pastel gift boxes sealed with burgundy wax stamps, holding 6 artisanal bakes with customized message cards for Diwali, Eid, and family weddings.',
        price: 'From ₹850 / box',
      },
      {
        id: 'full-barista',
        title: 'Full Barista Pop-Up Espresso Bar',
        guests: '50+ guests',
        description: 'Complete live mobile espresso counter with dedicated Flothe baristas, manual pour-overs, iced latte bar, and warm bakery pairings.',
        price: 'From ₹18,000',
      },
    ],
  },

  location: {
    eyebrow: 'VISIT US',
    heading: 'Come On Over',
    subheading: 'Flothe Flagship Café & Bakehouse',
    street: '14, Lane 3, Civil Lines',
    cityStateZip: 'Kanpur, Uttar Pradesh 208001',
    transitNote: 'Near Green Park Stadium & Mall Road',
    mapQueryUrl: 'https://maps.google.com/?q=14+Lane+3+Civil+Lines+Kanpur+Uttar+Pradesh',
  },

  hours: [
    { days: 'Monday – Thursday', times: '11:00 AM – 10:30 PM' },
    { days: 'Friday – Saturday', times: '11:00 AM – 11:30 PM' },
    { days: 'Sunday', times: '10:00 AM – 10:30 PM' },
  ],

  contact: {
    generalEmail: 'hello@flothe.in',
    cateringEmail: 'catering@flothe.in',
    phone: '+91 98390 12450',
    whatsappUrl: 'https://wa.me/919839012450?text=Hello%20Flothe',
  },
}
