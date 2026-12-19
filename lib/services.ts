export const serviceNames = [
  "Green Cold Storage",
  "CBG Consulting",
  "Carbon Accounting",
] as const;

export function serviceName(type: string) {
  return serviceNames.some((name) => name === type) ? type : type + " solar";
}

export const services = [
  {
    type: serviceNames[0],
    slug: "green-cold-storage",
    image: "green-cold-storage",
    lines: ["Green Cold", "Storage"],
    title: ["Keep harvests", "fresh"],
    intro: "Plan solar-powered cold rooms around your crops.",
    summary: "Plan cold rooms around your harvest and power supply.",
    description:
      "Keep produce cool from arrival to dispatch. Plan refrigeration, insulation and solar power around your busiest harvest days.",
    heading: "What happens on your busiest day?",
    prompt:
      "Tell us what you store, how much arrives each day and where your site is.",
    steps: [
      [
        "Map the harvest",
        "List the crops, peak daily arrivals and typical storage time. These determine how much space each batch needs.",
      ],
      [
        "Plan the rooms",
        "Group produce by temperature and humidity needs. Map the route from receiving and pre-cooling to dispatch.",
      ],
      [
        "Compare power options",
        "Match refrigeration demand with daylight hours and check how the site will cover overnight cooling and outages.",
      ],
      [
        "Review operating costs",
        "Compare insulation, equipment and power options against the cost of running the facility through a full season.",
      ],
    ],
    faq: [
      [
        "Can you review an existing cold room?",
        "Yes. Share your room dimensions, equipment list and recent electricity bills. Temperature logs help identify when cooling demand peaks.",
      ],
      [
        "Can solar cover night-time cooling?",
        "Solar panels generate during daylight. We assess grid supply, stored energy and backup options against your overnight load.",
      ],
    ],
  },
  {
    type: serviceNames[1],
    slug: "cbg-consulting",
    image: "cbg-consulting",
    lines: ["CBG", "Consulting"],
    title: ["Turn waste", "into fuel"],
    intro: "Assess your site’s potential for compressed biogas.",
    summary: "Assess local feedstock, project costs and gas buyers.",
    description:
      "Explore a compressed biogas (CBG) project using local organic waste. Start with a dependable supply and a route to market.",
    heading: "How much feedstock can you count on?",
    prompt:
      "Share your site location, available organic material and estimated daily quantity.",
    steps: [
      [
        "Check supply",
        "Map the sources of organic material, delivery distances and seasonal gaps. Separate confirmed volumes from early estimates.",
      ],
      [
        "Review the site",
        "Consider vehicle access, available land, utilities and nearby customers for the gas.",
      ],
      [
        "Compare project scenarios",
        "See how feedstock prices, transport costs and sales assumptions affect the project budget.",
      ],
      [
        "Prepare a feasibility brief",
        "Bring together the preferred scenario, unresolved questions and the information needed from potential partners.",
      ],
    ],
    faq: [
      [
        "Do I need to own land before speaking to a consultant?",
        "No. A general location and a list of nearby suppliers are enough for an initial discussion.",
      ],
      [
        "What if my supply varies by season?",
        "Share a month-by-month estimate. We can compare lower supply periods with peak availability before discussing project size.",
      ],
    ],
  },
  {
    type: serviceNames[2],
    slug: "carbon-accounting",
    image: "carbon-accounting",
    lines: ["Carbon", "Accounting"],
    title: ["Track your", "emissions"],
    intro: "Build a carbon inventory from your business records.",
    summary:
      "Turn utility bills and business records into an emissions inventory.",
    description:
      "Trace emissions across your operations and supply chain. See where the largest sources are and what to measure next.",
    heading: "Where do your emissions come from?",
    prompt:
      "Tell us about your sites, reporting period and any customer reporting requirements.",
    steps: [
      [
        "Define the boundary",
        "Choose the reporting period and identify the sites, business units and activities to include.",
      ],
      [
        "Collect the records",
        "Bring together fuel purchases, electricity bills and relevant supplier or freight records. Flag missing months and estimates.",
      ],
      [
        "Build the inventory",
        "Group direct emissions, purchased energy and relevant value chain activities into Scopes 1, 2 and 3. Document the factors and assumptions used.",
      ],
      [
        "Prioritise action",
        "Compare sources by site and activity. Choose areas to investigate and assign responsibility for the next reporting cycle.",
      ],
    ],
    faq: [
      [
        "Can we start with electricity bills?",
        "Yes. They provide a starting point for purchased electricity. A wider inventory also needs records for fuels and other relevant activities.",
      ],
      [
        "What if suppliers have incomplete data?",
        "We identify the gaps, document any estimates separately and list the records to request for the next reporting period.",
      ],
    ],
  },
] as const;
