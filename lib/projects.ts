export type Project = {
  id: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  images: { src: string; alt: string; caption: string }[];
};
export const projects: Project[] = [
  {
    id: "20-mt-green-cold-storage",
    title: "20 MT Green Cold Storage",
    summary:
      "An integrated cold storage solution combining refrigeration, insulated storage infrastructure and energy-focused engineering.",
    facts: [
      { label: "Storage capacity", value: "20 Metric Tonnes (MT)" },
      {
        label: "Engineering solution",
        value: "PUF insulated cold rooms and industrial refrigeration",
      },
    ],
    images: [2, 1, 3].map((n) => ({
      src: `/images/greencoldstorage${n}.png`,
      alt: `Illustrative engineering view ${n} of the 20 MT Green Cold Storage application`,
      caption: "Illustrative 3D engineering model",
    })),
  },
];
