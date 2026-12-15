// English text for the landing pages: /agadir-airport, /taghazout, /no-deposit, /automatic-suv.
// Each page has its own words, photos and questions.

export type LandingText = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroPhoto: string;
  highlights: { title: string; text: string }[];
  sections: { title: string; paragraphs: string[]; list?: string[]; photo?: string }[];
  carsTitle: string;
  carsLead: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  waText: string;
};

const landing: Record<"airport" | "taghazout" | "noDeposit" | "automaticSuv", LandingText> = {
  airport: {
    metaTitle: "Car hire at Agadir Airport (AGA), we meet you at arrivals | {name}",
    metaDescription:
      "Rent a car at Agadir Al Massira airport. We wait for you in the arrivals hall, hand over the keys and you drive away. Final price shown before you book.",
    eyebrow: "Agadir Al Massira Airport · AGA",
    h1: "Car hire at Agadir Airport. We meet you at arrivals.",
    lead: "No desk, no queue. Walk out of customs, find us with your name on a sign, and drive away.",
    heroPhoto: "Our team member holding a name sign in the arrivals hall of Agadir airport",
    highlights: [
      { title: "Meet at arrivals", text: "We wait in the arrivals hall, just after customs." },
      { title: "Your flight number", text: "Add it to your request so we can follow your landing time." },
      { title: "Car seats ready", text: "Ask for child seats and we fit them before you land." },
    ],
    sections: [
      {
        title: "How the airport meeting works",
        paragraphs: [
          "Send your request with your flight number. We reply on WhatsApp to confirm the car and the meeting time.",
          "After customs, walk into the arrivals hall. A member of our team waits there with a sign showing your name.",
          "We walk with you to the car park. We check the car together, you sign the contract and you take the keys.",
        ],
        photo: "Car parked at the Agadir airport car park, ready for handover",
      },
      {
        title: "Where to drive from the airport",
        paragraphs: [
          "The airport is south-east of Agadir. Most visitors drive to the city, to Taghazout and Tamraght on the coast road, or inland to Taroudant.",
          "Ask us on WhatsApp for the easiest route to your hotel. We are happy to help.",
        ],
        list: ["Agadir city and the beach", "Taghazout and Tamraght, north on the coast", "Taroudant and the Souss valley, inland"],
      },
      {
        title: "Returning the car at the airport",
        paragraphs: [
          "Tell us your return flight time. We meet you at the departures car park, check the car and you go straight to check-in.",
          "The refundable deposit is released after the check.",
        ],
      },
    ],
    carsTitle: "Cars for airport pick-up",
    carsLead: "All our cars can be collected at Agadir airport. The airport delivery fee is shown in your total.",
    faq: [
      {
        q: "What if my flight is late?",
        a: "Add your flight number to your request so we can follow your landing time. If your plans change, message us on WhatsApp.",
      },
      {
        q: "Where exactly do we meet?",
        a: "In the arrivals hall, just after customs. A member of our team holds a sign with your name. We send you the details on WhatsApp before you fly.",
      },
      {
        q: "Is there an airport delivery fee?",
        a: "Delivery fees are listed on this page. The fee is added to your total before you send the request, so there is no surprise.",
      },
      {
        q: "Can I return the car at the airport?",
        a: "Yes. Choose Agadir Airport as your return place and tell us your flight time.",
      },
      {
        q: "Can you fit a child seat before we arrive?",
        a: "Yes. Choose the child seat extra and tell us the age of each child. We fit the seats before you land.",
      },
    ],
    ctaTitle: "Landing soon in Agadir?",
    ctaText: "Send your flight dates now. We reply on WhatsApp to confirm your car.",
    waText: "Hello, I need a car at Agadir airport.",
  },

  taghazout: {
    metaTitle: "Rent a car in Taghazout and Tamraght, delivered to your door | {name}",
    metaDescription:
      "Car rental delivered to your surf camp, hostel or apartment in Taghazout and Tamraght. Surf rack available. Clear price, low or no deposit, reply on WhatsApp.",
    eyebrow: "Taghazout · Tamraght · Aourir",
    h1: "Rent a car in Taghazout, delivered to your door.",
    lead: "We bring the car to your surf camp, hostel or apartment. Add a surf rack and chase the waves along the coast.",
    heroPhoto: "Car with surfboards on the roof, parked above the bay of Taghazout",
    highlights: [
      { title: "Delivered to your door", text: "Surf camp, hostel, villa or apartment in Taghazout or Tamraght." },
      { title: "Surf rack", text: "Roof bars and straps for your boards. Ask for it when you book." },
      { title: "Return where you stay", text: "We collect the car at your door at the end of your trip." },
    ],
    sections: [
      {
        title: "The surf pack",
        paragraphs: [
          "Most surf spots are spread along the coast. A car with a surf rack lets you check the waves and move when the wind changes.",
          "The surf pack is simply a car with a surf rack. You pay the normal price of the rack, nothing more.",
        ],
        list: ["Surf rack with straps", "Delivery to your door in Taghazout or Tamraght", "Collection at your door at the end"],
        photo: "Two boards strapped on a roof rack, early morning in Tamraght",
      },
      {
        title: "Tamraght and the coast road",
        paragraphs: [
          "We deliver in Tamraght too, the quieter village between Agadir and Taghazout. Tell us the name of your camp or send a map pin on WhatsApp.",
          "The coast road runs north from Agadir through Aourir and Tamraght to Taghazout, then on towards Imsouane.",
        ],
        photo: "View of the coast road between Tamraght and Taghazout",
      },
      {
        title: "Good to know before you drive",
        paragraphs: [
          "Parking in the centre of Taghazout is tight. Many camps have parking: ask yours before you arrive.",
          "Keep the boards strapped tight and shake the sand off before you get in.",
        ],
      },
    ],
    carsTitle: "Cars for surf trips",
    carsLead: "SUVs and compact cars take a surf rack. The delivery fee to Taghazout or Tamraght is shown in your total.",
    faq: [
      {
        q: "Can you deliver to my surf camp?",
        a: "Yes. Choose Taghazout or Tamraght as the pick-up place and write the name of your camp in the request. You can also send a map pin on WhatsApp.",
      },
      {
        q: "How many boards fit on the surf rack?",
        a: "It depends on the car and the board size. Tell us how many boards you have and we suggest the right car.",
      },
      {
        q: "Can I pick up in Taghazout and return at the airport?",
        a: "Yes. Choose Taghazout for pick-up and Agadir Airport for return. Both delivery fees are shown in your total.",
      },
      {
        q: "Do you deliver to Imsouane?",
        a: "Ask us on WhatsApp. We will tell you if it is possible and the price before you book.",
      },
      {
        q: "Is there a delivery fee for Taghazout or Tamraght?",
        a: "Delivery fees are listed on this page and added to your total before you send the request.",
      },
    ],
    ctaTitle: "Waves are waiting.",
    ctaText: "Tell us where you stay and your dates. We reply on WhatsApp.",
    waText: "Hello, I need a car delivered in Taghazout.",
  },

  noDeposit: {
    metaTitle: "Car rental in Agadir with no deposit: how it works | {name}",
    metaDescription:
      "Rent a car in Agadir without blocking a deposit on your card. See the price of the no-deposit option, the conditions, and how it compares with a normal deposit.",
    eyebrow: "Low deposit or no deposit",
    h1: "Rent a car in Agadir with no deposit.",
    lead: "Keep your card free for your holiday. Choose the no-deposit option and nothing is blocked on your card.",
    heroPhoto: "Hands receiving car keys, with a wallet and passport on the table",
    highlights: [
      { title: "Normal deposit", text: "Each car shows its refundable deposit. You get it back when you return the car." },
      { title: "No-deposit option", text: "A small price per day. No money is blocked on your card." },
      { title: "Your choice", text: "Choose the option in the booking form. The total updates straight away." },
    ],
    sections: [
      {
        title: "What is a deposit?",
        paragraphs: [
          "A deposit is money we hold during the rental, in case of damage or a traffic fine. It is not a payment.",
          "When you return the car and we check it together, the deposit is released.",
        ],
      },
      {
        title: "How the no-deposit option works",
        paragraphs: [
          "You add the no-deposit option when you book. Its price is added to your total for each rental day.",
          "In exchange, we do not block a deposit at pick-up. The conditions below still apply.",
        ],
        photo: "Customer smiling as they sign a short rental contract",
      },
    ],
    carsTitle: "Deposit for each car",
    carsLead: "This is the refundable deposit for each car. With the no-deposit option, it becomes zero.",
    faq: [
      {
        q: "Is the no-deposit option the same as full insurance?",
        a: "No. It only removes the deposit at pick-up. Insurance and excess rules are explained in the conditions and on our terms page.",
      },
      {
        q: "Can every driver choose the no-deposit option?",
        a: "Conditions apply. Read them on this page. If you are not sure, ask us on WhatsApp before you book.",
      },
      {
        q: "When do I get my normal deposit back?",
        a: "The deposit is released after we check the car together at the end of the rental.",
      },
      {
        q: "Can I add the option after booking?",
        a: "Ask us on WhatsApp before your pick-up date and we will update your booking.",
      },
    ],
    ctaTitle: "Keep your card free.",
    ctaText: "Choose the no-deposit option in the booking form and see the total straight away.",
    waText: "Hello, I am interested in the no-deposit option.",
  },

  automaticSuv: {
    metaTitle: "Automatic cars and SUVs for hire in Agadir | {name}",
    metaDescription:
      "Rent an automatic car or an SUV in Agadir. Easy to drive if you are used to an automatic, more space for families, boards and mountain roads. Clear price.",
    eyebrow: "Automatic · SUV",
    h1: "Automatic cars and SUVs in Agadir.",
    lead: "Used to an automatic at home? Travelling with family, boards or big bags? These cars make the trip easier.",
    heroPhoto: "SUV on a winding road through the hills near Paradise Valley",
    highlights: [
      { title: "Automatic gearbox", text: "No clutch. Easier in town traffic and on hills." },
      { title: "SUV space", text: "Room for the family, suitcases and surfboards." },
      { title: "Book early", text: "We have fewer automatics. Send your request as soon as you know your dates." },
    ],
    sections: [
      {
        title: "Why choose an automatic",
        paragraphs: [
          "In Morocco you drive on the right. If you come from the UK, that is already a lot to think about. An automatic removes the gear stick from the list.",
          "Agadir has busy roundabouts and the mountain roads have steep climbs. An automatic keeps both simple.",
        ],
        photo: "Automatic gear selector inside one of our cars",
      },
      {
        title: "Why choose an SUV",
        paragraphs: [
          "An SUV sits higher and has more space. It suits families, groups with boards, and trips inland.",
          "Popular day trips: Paradise Valley in the hills, the argan country towards Taroudant, and the coast north to Imsouane and Essaouira.",
        ],
        list: ["More boot space", "Higher seat for a better view of the road", "Comfortable on long drives"],
        photo: "SUV boot open with suitcases and a child seat",
      },
    ],
    carsTitle: "Automatic cars and SUVs",
    carsLead: "Prices per day and refundable deposit for each car.",
    faq: [
      {
        q: "Are automatics more expensive?",
        a: "Each car shows its own price per day. You see the full total before you send the request.",
      },
      {
        q: "Is an SUV needed for Paradise Valley?",
        a: "The road to Paradise Valley is paved. An SUV gives more comfort and space, but it is not required. Ask us on WhatsApp if you plan a special route.",
      },
      {
        q: "Can I be sure to get an automatic?",
        a: "Your booking is confirmed only when we reply. We confirm the exact car in our message.",
      },
    ],
    ctaTitle: "Prefer an automatic?",
    ctaText: "Send your dates early. We reply on WhatsApp and confirm the car.",
    waText: "Hello, I would like an automatic car or an SUV.",
  },
};

export default landing;
