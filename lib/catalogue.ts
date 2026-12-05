export const services = [
  {
    slug: "green-cold-storage",
    name: "Green Cold Storage",
    image: "greencoldstorage1.png",
    description:
      "Keep produce at its target temperature with insulated cold rooms, solar power and thermal storage.",
    seoTitle:
      "Solar Cold Storage & Cold Room Engineering in Chhatrapati Sambhajinagar (Aurangabad)",
    seoDescription:
      "Design and installation of solar-integrated PUF cold rooms, ripening chambers, and 20 MT green cold storage in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
    keywords: [
      "Green cold storage Aurangabad",
      "Solar cold storage Chhatrapati Sambhajinagar",
      "PUF cold room Maharashtra",
    ],
    localHighlights: [
      "Solar-integrated refrigeration sizing for agricultural and food-processing facilities in Marathwada",
      "PUF insulated cold rooms, multi-commodity storage, and thermal backup planning",
      "Site feasibility, load estimation, and turnkey installation from Chikalthana MIDC",
    ],
    applications: [
      "Multi-commodity cold rooms",
      "Ripening chambers",
      "Blast freezers",
    ],
    calculator: "cold",
  },
  {
    slug: "hvac-solutions",
    name: "HVAC Solutions",
    image: "hvac1.jpg",
    description:
      "Control temperature and airflow across production floors, commercial buildings and institutions.",
    seoTitle:
      "Industrial HVAC & Cooling Engineering in Chhatrapati Sambhajinagar (Aurangabad)",
    seoDescription:
      "Industrial HVAC systems, VRF commissioning, water chillers, and custom ducting fabrication across Chikalthana MIDC, Waluj MIDC, and Chhatrapati Sambhajinagar, Maharashtra.",
    keywords: [
      "Industrial HVAC Aurangabad",
      "HVAC engineering Chhatrapati Sambhajinagar",
      "Industrial chiller installation MIDC Maharashtra",
    ],
    localHighlights: [
      "Heat-load calculations, VRF commissioning, and shop-fabricated GI ducting",
      "Process water chillers, oil chillers, and ventilation for MIDC manufacturing plants",
      "End-to-end mechanical execution across Chikalthana, Waluj, and Shendra MIDC",
    ],
    applications: [
      "Industrial cooling",
      "Commercial air conditioning",
      "Ventilation and ducting",
    ],
    calculator: "hvac",
  },
  {
    slug: "thermal-energy-storage",
    name: "Thermal Energy Storage",
    image: "hero-facility.png",
    description:
      "Store cooling during solar generation or off-peak hours and release it when demand rises.",
    seoTitle:
      "Thermal Energy Storage Systems in Chhatrapati Sambhajinagar (Aurangabad)",
    seoDescription:
      "Thermal energy storage and heat-exchange integration for industrial chillers and solar-cooled plants in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
    keywords: [
      "Thermal energy storage Maharashtra",
      "Industrial cooling storage Aurangabad",
      "Peak load shifting Chhatrapati Sambhajinagar",
    ],
    localHighlights: [
      "Peak electrical demand shifting paired with rooftop solar generation windows",
      "Chilled-water and phase-change thermal buffering for continuous plant cooling",
      "Engineering consultation and chiller integration across Maharashtra",
    ],
    applications: [
      "Thermal storage systems",
      "Industrial chillers",
      "Heat pump integration",
    ],
    calculator: null,
  },
  {
    slug: "solar-epc",
    name: "Solar EPC",
    image: "4.png",
    description:
      "Plan, build and commission solar generation around the available space and operating load.",
    seoTitle:
      "Solar Consultation & Solar Installation in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra",
    seoDescription:
      "End-to-end solar consultation, rooftop solar site survey, and commercial & industrial solar installation in Chhatrapati Sambhajinagar (Aurangabad), Chikalthana, Waluj & Shendra MIDC.",
    keywords: [
      "Solar consultation in Aurangabad",
      "Solar installation in Aurangabad Maharashtra",
      "Solar consultation Chhatrapati Sambhajinagar",
      "Solar installation Chhatrapati Sambhajinagar",
      "Rooftop solar EPC Chikalthana MIDC",
      "Industrial solar company Waluj MIDC",
    ],
    localHighlights: [
      "On-site solar consultation, roof-fit layout modelling, and daytime load audit in Chhatrapati Sambhajinagar (Aurangabad)",
      "Turnkey rooftop and ground-mounted solar EPC installation for factories, warehouses, cold storages, and institutions",
      "Serving Chikalthana MIDC, Waluj MIDC, Shendra MIDC (AURIC), Jalna, and industrial corridors across Maharashtra",
    ],
    applications: [
      "Rooftop solar",
      "Ground-mounted arrays",
      "Hybrid systems and monitoring",
    ],
    calculator: "solar",
  },
] as const;

export type Service = (typeof services)[number];
export type Kind = NonNullable<Service["calculator"]>;
export type Photo = { file: string; alt: string };
export type Product = {
  title: string;
  description: string;
  service: Service["slug"];
  images: Photo[];
};
export function validateProduct(product: Product) {
  if (
    !product.title.trim() ||
    !product.description.trim() ||
    product.images.length < 1 ||
    product.images.length > 4 ||
    product.images.some((image) => !image.file || !image.alt.trim())
  ) {
    throw new Error(
      "Products require a title, description and one to four captioned images.",
    );
  }
  return product;
}
export const products = (
  [
    {
      title: "Solar-powered cold room",
      service: "green-cold-storage",
      description:
        "A modular refrigerated enclosure for handling and storing perishable produce.",
      images: [
        "greencoldstorage1.png",
        "greencoldstorage2.png",
        "greencoldstorage3.png",
      ].map((file, i) => ({
        file,
        alt: "Cold storage installation, view " + (i + 1),
      })),
    },
    {
      title: "Industrial HVAC system",
      service: "hvac-solutions",
      description:
        "Cooling and air distribution for industrial and commercial facilities.",
      images: [{ file: "hvac1.jpg", alt: "Industrial HVAC equipment" }],
    },
    {
      title: "Solar PV array",
      service: "solar-epc",
      description:
        "Photovoltaic modules configured for on-site electricity generation.",
      images: [
        {
          file: "4.png",
          alt: "Unexgen industrial facility with rooftop solar panels",
        },
        {
          file: "1.png",
          alt: "Unexgen industrial manufacturing facility",
        },
      ],
    },
  ] satisfies Product[]
).map(validateProduct);

export const teamMembers: { name: string; role: string; portrait: string }[] =
  [];
export const servicePath = (s: Service) => "/services/" + s.slug;
export const quotePath = (service: string, product = "") =>
  "/?" +
  new URLSearchParams({ service, ...(product ? { product } : {}) }) +
  "#contact";

export function resolvePrefill(search: string): {
  service: string;
  product: string;
} {
  const q = new URLSearchParams(search);
  const matchedService = services.find((s) => s.slug === q.get("service"));
  if (!matchedService) {
    return { service: "", product: "" };
  }
  const matchedProduct = products.find(
    (p) => p.title === q.get("product") && p.service === matchedService.slug,
  );
  return {
    service: matchedService.slug,
    product: matchedProduct?.title || "",
  };
}
