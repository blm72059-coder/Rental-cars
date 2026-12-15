// English text for the landing pages: /agadir-airport, /taghazout, /no-deposit, /automatic.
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

const landing: Record<"airport" | "taghazout" | "noDeposit" | "automatic", LandingText> = {
  airport: {
    metaTitle: "Car hire at Agadir Airport (AGA), we meet you at arrivals | {name}",
    metaDescription:
      "Rent a car at Agadir Al Massira airport. We wait for you in the arrivals hall, hand over the keys and you drive away. Final price shown before you book.",
    eyebrow: "Agadir Al Massira Airport · AGA",
    h1: "Car hire at Agadir Airport. We meet you at arrivals.",
    lead: "No desk, no queue. Walk out of customs, find us with your name on a sign, and drive away.",
    heroPhoto: "White Dacia Logan with HAYFA CARS signs, parked in front of Agadir Al Massira airport",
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
          "If your car has a deposit, it is released after the check.",
        ],
      },
    ],
    carsTitle: "Cars for airport pick-up",
    carsLead: "All our cars can be collected at Agadir airport. Delivery to the airport is free.",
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
        a: "No. Delivery and return at Agadir airport are free.",
      },
      {
        q: "Can I return the car at the airport?",
        a: "Yes. Choose Agadir Airport as your return place and tell us your flight time.",
      },
      {
        q: "Can you fit a child seat before we arrive?",
        a: "Yes. Choose the child seat extra (50 MAD per day) and tell us the age of each child. We fit the seats before you land.",
      },
    ],
    ctaTitle: "Landing soon in Agadir?",
    ctaText: "Send your flight dates now. We reply on WhatsApp to confirm your car.",
    waText: "Hello, I need a car at Agadir airport.",
  },

  taghazout: {
    metaTitle: "Rent a car in Taghazout and Tamraght, delivered free to your door | {name}",
    metaDescription:
      "Car rental delivered free to your surf camp, hostel or apartment in Taghazout and Tamraght. Surf pack with the Dacia Sandero Stepway. Clear price, reply on WhatsApp.",
    eyebrow: "Taghazout · Tamraght",
    h1: "Rent a car in Taghazout, delivered to your door.",
    lead: "We bring the car to your surf camp, hostel or apartment, free of charge. Then follow the waves along the coast.",
    heroPhoto: "Grey car on the coast road above the ocean, with a village on the hill behind",
    highlights: [
      { title: "Free delivery", text: "To your surf camp, hostel, villa or apartment in Taghazout or Tamraght." },
      { title: "Surf pack", text: "The Dacia Sandero Stepway, delivered where you stay." },
      { title: "Return where you stay", text: "Choose Taghazout or Tamraght as the return place, also free." },
    ],
    sections: [
      {
        title: "The surf pack",
        paragraphs: [
          "Most surf spots are spread along the coast. With a car, you can check the waves and move when the wind changes.",
          "The surf pack is the Dacia Sandero Stepway: diesel, manual gearbox, 5 seats. We deliver it free to your door in Taghazout or Tamraght.",
          "Travelling with boards? Tell us how many on WhatsApp before you book, and we tell you what is possible.",
        ],
        list: ["Dacia Sandero Stepway, diesel, manual", "Free delivery in Taghazout or Tamraght", "Free return at your door"],
        photo: "Blue Dacia Sandero Stepway with a HAYFA CARS plate, parked above a beach",
      },
      {
        title: "Tamraght and the coast road",
        paragraphs: [
          "We deliver in Tamraght too, the quieter village between Agadir and Taghazout. Tell us the name of your camp or send a map pin on WhatsApp.",
          "The coast road runs north from Agadir through Aourir and Tamraght to Taghazout, then on towards Imsouane.",
        ],
        photo: "Coast road along the ocean, with hills and mountains behind",
      },
      {
        title: "Good to know before you drive",
        paragraphs: [
          "Parking in the centre of Taghazout is tight. Many camps have parking: ask yours before you arrive.",
          "Shake the sand off before you get in. Your next surf session will thank you.",
        ],
      },
    ],
    carsTitle: "Cars for surf trips",
    carsLead: "Delivery to Taghazout and Tamraght is free. Every car shows its gearbox and fuel.",
    faq: [
      {
        q: "Can you deliver to my surf camp?",
        a: "Yes, free of charge. Choose Taghazout or Tamraght as the pick-up place and write the name of your camp in the request. You can also send a map pin on WhatsApp.",
      },
      {
        q: "Which car is in the surf pack?",
        a: "The Dacia Sandero Stepway, diesel with a manual gearbox and 5 seats. If you prefer an automatic, ask for the Dacia Logan automatic.",
      },
      {
        q: "Can I bring my surfboards?",
        a: "Tell us how many boards you have and their size on WhatsApp before you book. We tell you what is possible.",
      },
      {
        q: "Can I pick up in Taghazout and return at the airport?",
        a: "Yes. Choose Taghazout for pick-up and Agadir Airport for return. Both are free.",
      },
      {
        q: "Do you deliver to Imsouane?",
        a: "Ask us on WhatsApp. We will tell you if it is possible and the price before you book.",
      },
    ],
    ctaTitle: "Waves are waiting.",
    ctaText: "Tell us where you stay and your dates. We reply on WhatsApp.",
    waText: "Hello, I need a car delivered in Taghazout.",
  },

  noDeposit: {
    metaTitle: "Car rental in Agadir with no deposit | {name}",
    metaDescription:
      "Rent a car in Agadir with no deposit: the Dacia Logan diesel, the Dacia Logan automatic and the Dacia Sandero Stepway. Nothing blocked on your card. Reply on WhatsApp.",
    eyebrow: "No deposit",
    h1: "Rent a car in Agadir with no deposit.",
    lead: "Keep your card free for your holiday. Several of our cars come with no deposit at all.",
    heroPhoto: "A car key handed from one person to another, a white car in the background",
    highlights: [
      { title: "No deposit", text: "On the Dacia Logan diesel, the Dacia Logan automatic and the Dacia Sandero Stepway." },
      { title: "Nothing blocked", text: "No money is held on your card for these cars." },
      { title: "Clear before you book", text: "Every car card shows its deposit, so you know before you send the request." },
    ],
    sections: [
      {
        title: "What is a deposit?",
        paragraphs: [
          "A deposit is money a rental company holds during the rental, in case of damage or a traffic fine. It is not a payment.",
          "With the cars on this page, we hold no deposit. Your money stays free for your holiday.",
        ],
      },
      {
        title: "Which cars have no deposit",
        paragraphs: ["These cars have no deposit:"],
        list: ["Dacia Logan, diesel, manual", "Dacia Logan, petrol, automatic", "Dacia Sandero Stepway, diesel, manual"],
      },
      {
        title: "Peugeot 208 and Renault Clio 5",
        paragraphs: [
          "For the Peugeot 208 Style and the Renault Clio 5, ask us on WhatsApp about the deposit before you book.",
        ],
      },
    ],
    carsTitle: "Cars with no deposit",
    carsLead: "Price per day for each car. The price per day goes down for 7 days or more.",
    faq: [
      {
        q: "Is no deposit the same as full insurance?",
        a: "No. It only means we hold no deposit. The insurance included is third-party liability (RC). Ask us on WhatsApp about other cover.",
      },
      {
        q: "Which cars have no deposit?",
        a: "The Dacia Logan diesel, the Dacia Logan automatic and the Dacia Sandero Stepway.",
      },
      {
        q: "What do I need to bring?",
        a: "Your passport and your driving licence.",
      },
      {
        q: "Is the price higher without a deposit?",
        a: "No. The price shown on each car is the same, and the deposit for these cars is zero.",
      },
    ],
    ctaTitle: "Keep your card free.",
    ctaText: "Choose a car with no deposit and see the total straight away.",
    waText: "Hello, I would like a car with no deposit.",
  },

  automatic: {
    metaTitle: "Automatic car hire in Agadir: Dacia Logan automatic | {name}",
    metaDescription:
      "Rent an automatic car in Agadir: the Dacia Logan automatic, petrol, 5 seats, no deposit. Free delivery to Agadir airport, Taghazout and Tamraght. Clear price.",
    eyebrow: "Automatic gearbox",
    h1: "Automatic car hire in Agadir.",
    lead: "Used to an automatic? Our Dacia Logan automatic is easy to drive in town traffic and on the coast road.",
    heroPhoto: "Silver Dacia Logan with a HAYFA CARS plate on the seafront in Agadir, palm trees and the Kasbah hill behind",
    highlights: [
      { title: "Automatic gearbox", text: "Dacia Logan, petrol, automatic, 5 seats." },
      { title: "No deposit", text: "Nothing is blocked on your card for this car." },
      { title: "Free delivery", text: "To Agadir airport, Agadir city, Taghazout and Tamraght." },
    ],
    sections: [
      {
        title: "Our automatic car",
        paragraphs: [
          "Our automatic car is the Dacia Logan petrol automatic. It has 5 seats.",
          "Be careful: we also rent a Dacia Logan with a diesel engine and a manual gearbox. In the booking form, choose the one with the \"Automatic\" label.",
        ],
        photo: "Dacia Logan automatic, front three-quarter view",
      },
      {
        title: "Why choose an automatic",
        paragraphs: [
          "If you drive an automatic at home, you can focus on the road, the roundabouts and the traffic, not on the gears.",
          "Driving in Agadir means busy roundabouts in town. An automatic makes stop-and-go traffic easier.",
        ],
      },
    ],
    carsTitle: "Automatic cars",
    carsLead: "Price per day and deposit. The price per day goes down for 7 days or more.",
    faq: [
      {
        q: "How do I know I get the automatic?",
        a: "Choose the Dacia Logan with the \"Automatic\" label. Your booking is confirmed only when we reply, and we confirm the exact car in our message.",
      },
      {
        q: "Is the automatic Logan petrol or diesel?",
        a: "Petrol. Our other Logan is diesel with a manual gearbox.",
      },
      {
        q: "Can I collect the automatic at the airport?",
        a: "Yes. Choose Agadir Airport as the pick-up place. Delivery to the airport is free.",
      },
      {
        q: "Is there a deposit?",
        a: "No. The Dacia Logan automatic has no deposit.",
      },
    ],
    ctaTitle: "Prefer an automatic?",
    ctaText: "Send your dates early. We reply on WhatsApp and confirm the car.",
    waText: "Hello, I would like the Dacia Logan automatic.",
  },
};

export default landing;
