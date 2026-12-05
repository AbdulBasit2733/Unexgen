export const services = [
  {
    slug: "green-cold-storage",
    name: "Green Cold Storage",
    image: "greencoldstorage1.png",
    description:
      "Keep produce at its target temperature with insulated cold rooms, solar power and thermal storage.",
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
