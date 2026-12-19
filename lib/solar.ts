import { services } from "./services.ts";
export const solarSolutions = [
  {
    type: "Residential",
    slug: "residential",
    detailImage: "house",
    heading: "A terrace you can still use.",
    assessment:
      "Start with a typical day at home. Compare how much power you use while the sun is out with what you need after dark.",
    handover:
      "Before switch-on, walk through the monitoring app and check which circuits have backup, if included.",
    prompt: "Tell us about your terrace and your monthly electricity bill.",
    image: "villa",
    title: ["Your rooftop.", "Your power"],
    intro: "Generate electricity for your home with rooftop solar.",
    description:
      "Use daylight to run appliances and reduce the electricity you buy from the grid.",
    system:
      "Compare a grid connected system with a hybrid inverter and battery for essential circuits.",
    challenge:
      "Water tanks and parapets can shade panels. Map their shadows and leave access to the terrace.",
    faq: [
      [
        "Will solar work during a power cut?",
        "A standard grid connected inverter shuts down during an outage. Backup needs compatible storage and isolation equipment.",
      ],
      [
        "Can I use a small terrace?",
        "A roof survey checks the clear space around tanks, stairs and shadows. Enter only usable space in the calculator.",
      ],
    ],
  },
  {
    type: "Commercial",
    slug: "commercial",
    detailImage: "business",
    heading: "Designed around business hours.",
    assessment:
      "Compare weekday demand with weekends and holidays. A building with a busy showroom uses power differently from an office that closes at five.",
    handover:
      "Agree on installation hours with tenants, then review generation and consumption together during the first billing cycle.",
    prompt:
      "Share your building type, operating hours and typical electricity bill.",
    image: "office",
    title: ["Power your", "business"],
    intro: "Use daylight to run your office, shop or hotel.",
    description:
      "Match solar generation to daytime cooling, lighting and equipment demand.",
    system:
      "Compare a grid connected array with a hybrid system for selected critical loads.",
    challenge:
      "Rooftop equipment needs regular access. Split the array into zones with clear maintenance paths.",
    faq: [
      [
        "What records help size the system?",
        "Bring twelve months of bills and interval meter data if available. These show seasonal demand and weekend use.",
      ],
      [
        "Will my entire bill disappear?",
        "Fixed charges and demand charges may remain. Export credits depend on your electricity provider.",
      ],
    ],
  },
  {
    type: "Industrial",
    slug: "industrial",
    detailImage: "plant",
    heading: "A roof plan that fits your shifts.",
    assessment:
      "Review demand across production lines, shifts and planned shutdowns. Identify the daytime load that stays consistent through the year.",
    handover:
      "Schedule commissioning with the plant team and document inverter locations, isolation points and monitoring access for maintenance staff.",
    prompt:
      "Tell us about your roof, production shifts and daytime electricity use.",
    image: "factory",
    title: ["Power your", "production"],
    intro: "Match rooftop solar to your factory’s daytime demand.",
    description:
      "Supply part of your production load locally while keeping floor space available.",
    system:
      "Assess a grid connected system with multiple inverters and generation monitoring.",
    challenge:
      "Large roof spans need structural checks. Coordinate mounting, cable routes and electrical shutdowns with plant operations.",
    faq: [
      [
        "Can panels go on a metal roof?",
        "An engineer must check the roof condition, load capacity, wind exposure and fixing method first.",
      ],
      [
        "How is installation scheduled?",
        "Plan work zones and electrical isolation windows around shifts and access restrictions before installation.",
      ],
    ],
  },
] as const;
export const solutions = [...solarSolutions, ...services] as const;
export function solutionPath(solution: (typeof solutions)[number]) {
  return "/solutions/" + solution.slug;
}
export const metrics: { label: string; value: number | null; unit: string }[] =
  [
    { label: "Projects completed", value: null, unit: "" },
    { label: "Capacity installed", value: null, unit: " MW" },
    { label: "Cities served", value: null, unit: "" },
  ];
export const departments = [
  {
    name: "Design & engineering",
    role: "Solar Design Engineer",
    image: "team0",
    work: "Reviews electricity use, maps shade and plans where panels and inverters can fit on your roof.",
  },
  {
    name: "Project delivery",
    role: "Project Manager",
    image: "team1",
    work: "Coordinates equipment deliveries, site access and installation schedules with your home or facility team.",
  },
  {
    name: "Operations",
    role: "Operations Engineer",
    image: "team2",
    work: "Checks system performance at handover and shows you how to track generation and spot changes in output.",
  },
];
export const clients = [
  ["acg.png", "ACG"],
  ["iceem.png", "ICEEM"],
  ["nath-foils.jpg", "Nath Foils"],
  ["utkarsha.jpg", "Utkarsha Auto Parts"],
];
export const assumptions = { yieldPerDay: 4, areaPerKW: 10 };
export function estimate(
  bill: number,
  tariff: number,
  area: number,
  offset: number,
) {
  if (
    ![bill, tariff, area, offset].every((x) => Number.isFinite(x) && x > 0) ||
    offset > 100
  )
    throw new RangeError("Check your inputs");
  const consumption = bill / tariff,
    monthlyYield = (assumptions.yieldPerDay * 365) / 12;
  const capacity = Math.min(
    area / assumptions.areaPerKW,
    (consumption * offset) / 100 / monthlyYield,
  );
  const generation = capacity * monthlyYield,
    savings = Math.min(bill, generation * tariff);
  return {
    capacity,
    consumption,
    generation,
    savings,
    required: capacity * assumptions.areaPerKW,
  };
}
