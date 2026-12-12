import type { Combo, Package, SafariContent } from "@/types";

export const safaris: SafariContent[] = [
  {
    parkId: "minneriya",
    metaTitle: "Minneriya Safari | Elephant Jeep Tour",
    metaDescription:
      "Book a Minneriya safari from Dambulla or Sigiriya. Private and shared jeep tours to see wild elephants by the lake. Enquire on WhatsApp.",
    h1: "Minneriya Safari: elephants on the lakeshore",
    intro:
      "Minneriya is the best known elephant park in this part of Sri Lanka. Our jeeps take you from your Sigiriya or Dambulla stay to the grasslands around the ancient Minneriya reservoir.",
    sections: [
      {
        heading: "What a Minneriya safari is like",
        body: "You ride in an open-sided jeep on dirt tracks through forest and out onto open ground beside the water. Your driver looks for herds, stops at a respectful distance and gives you time to watch and photograph.",
      },
      {
        heading: "The Gathering",
        body: "In the dry season, the shrinking reservoir leaves fresh grass behind, and large numbers of wild Asian elephants can collect here. It is a natural event, so timing and numbers differ every year. Ask us what is being seen before you choose a date.",
      },
      {
        heading: "Morning or afternoon?",
        body: "Mornings tend to be cooler and quieter. Afternoons often suit elephant viewing and give photographers warm, low light towards the end of the drive.",
      },
    ],
    highlights: [
      "Open grassland with long sight lines",
      "Reservoir backdrop for photographs",
      "Elephants, water birds and other wildlife",
    ],
    goodFor: ["Photographers", "First-time safari travellers", "Couples"],
    faqs: [
      {
        question: "When is the best time for a Minneriya safari?",
        answer:
          "The dry season is generally considered the best time, but herds move with water and grass. Message us your travel date and we will tell you honestly which park looks most promising.",
      },
      {
        question: "Will I definitely see elephants at Minneriya?",
        answer:
          "No one can promise a wild animal sighting. We check recent conditions and suggest the park that currently gives you the best chance.",
      },
    ],
  },
  {
    parkId: "kaudulla",
    metaTitle: "Kaudulla Safari | Jeep Tour from Dambulla",
    metaDescription:
      "A Kaudulla safari with private or shared jeep from Dambulla and Sigiriya. Wild elephants, lake views and birdlife. Ask us on WhatsApp.",
    h1: "Kaudulla safari: lake, scrub and elephant herds",
    intro:
      "Kaudulla National Park surrounds another old irrigation reservoir north of Minneriya. It links the elephant ranges of the region and can be the better choice at certain times of year.",
    sections: [
      {
        heading: "What a Kaudulla safari is like",
        body: "The drive moves between scrub forest and the open banks of the reservoir. Expect dust or mud depending on the season, and bring a light layer for the wind on the return.",
      },
      {
        heading: "Why choose Kaudulla",
        body: "Elephants travel between the parks and forests of this area. When water levels or grazing favour Kaudulla, you may find the herds here rather than at Minneriya.",
      },
      {
        heading: "Birds and smaller sightings",
        body: "The wetland edge attracts water birds, so keep binoculars handy between elephant stops.",
      },
    ],
    highlights: [
      "Reservoir shoreline drives",
      "A strong alternative when herds leave Minneriya",
      "Water birds around the wetland edge",
    ],
    goodFor: ["Families", "Bird lovers", "Return visitors"],
    faqs: [
      {
        question: "Kaudulla or Minneriya: which should I pick?",
        answer:
          "It depends on where the elephants are that week. Send us your date and we will recommend one based on current conditions.",
      },
      {
        question: "Can children join a Kaudulla safari?",
        answer:
          "Yes, families are welcome. Tell us your children's ages so we can advise on comfort, timing and safety in the jeep.",
      },
    ],
  },
  {
    parkId: "hurulu",
    metaTitle: "Hurulu Eco Park Safari | Near Dambulla",
    metaDescription:
      "Hurulu Eco Park safari by jeep from Dambulla or Sigiriya. A short transfer, dry-zone forest and wild elephants. Enquire on WhatsApp.",
    h1: "Hurulu Eco Park safari: forest trails near Dambulla",
    intro:
      "Hurulu Eco Park is a section of the Hurulu forest reserve within easy reach of Dambulla and Sigiriya. It suits travellers who want elephants and quiet scrubland without a long transfer.",
    sections: [
      {
        heading: "What a Hurulu safari is like",
        body: "Tracks wind through dry-zone forest, tall grass and small clearings. Elephants can appear close to the vegetation, so your driver moves slowly and listens as much as looks.",
      },
      {
        heading: "When Hurulu makes sense",
        body: "It is often suggested when the lake parks are less productive, or when you want to fit a safari around a Sigiriya climb or a visit to the Dambulla cave temple.",
      },
      {
        heading: "For photographers",
        body: "Forest edges give layered, natural backgrounds. A zoom lens and a fast shutter speed help, because the light under the trees changes quickly.",
      },
    ],
    highlights: [
      "Short transfer from Dambulla and Sigiriya",
      "Forest and grassland habitat",
      "Easy to combine with sightseeing",
    ],
    goodFor: ["Short stays", "Families", "Sigiriya day plans"],
    faqs: [
      {
        question: "Is Hurulu Eco Park worth it?",
        answer:
          "It can be an excellent choice, especially in months when the lake parks are quieter. We will tell you what looks best for your date.",
      },
      {
        question: "Can I combine Hurulu with Sigiriya?",
        answer:
          "Yes. A common plan is to climb Sigiriya in the cool of the morning and go on safari in the afternoon.",
      },
    ],
  },
];

export const getSafari = (parkId: string) => safaris.find((s) => s.parkId === parkId);

/** PLACEHOLDER: replace every [bracketed] value with your real offer before launch. */
export const packages: Package[] = [
  {
    name: "Shared Jeep Safari",
    summary: "Share the jeep and the excitement with other travellers.",
    price: "[Price per person]",
    duration: "[Duration]",
    inclusions: ["Jeep and driver", "[Hotel pickup area]", "[Park tickets: included or extra]"],
  },
  {
    name: "Private Jeep Safari",
    summary: "The whole jeep for your couple, family or camera gear.",
    price: "[Price per jeep]",
    duration: "[Duration]",
    inclusions: [
      "Private jeep and driver",
      "[Hotel pickup area]",
      "[Park tickets: included or extra]",
      "[Water or refreshments]",
    ],
    featured: true,
  },
  {
    name: "Photographer's Safari",
    summary: "More room and a pace that suits waiting for the shot.",
    price: "[Price per jeep]",
    duration: "[Duration]",
    inclusions: ["Private jeep and driver", "[Extra time or options]", "[Park tickets]"],
  },
];

/** PLACEHOLDER: confirm which combos you really run, and their prices. */
export const combos: Combo[] = [
  {
    name: "Sigiriya + Safari",
    summary: "Climb the rock fortress early, then head out to the elephants in the afternoon.",
    stops: ["Sigiriya Rock", "Lunch break", "Jeep safari"],
    price: "[Price]",
  },
  {
    name: "Dambulla Cave Temple + Safari",
    summary: "Painted caves and Buddha statues first, open grassland afterwards.",
    stops: ["Dambulla Cave Temple", "Lunch break", "Jeep safari"],
    price: "[Price]",
  },
];
