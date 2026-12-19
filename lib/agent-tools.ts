import { z } from "zod";
import { companyProfile, siteUrl } from "./contact";
import { serviceName } from "./services";
import { assumptions, estimate, solutionPath, solutions } from "./solar";

export const catalogue = solutions.map((s) => ({
  name: serviceName(s.type),
  description: s.description,
  url: siteUrl + solutionPath(s),
}));

const inputs = z.strictObject({
  bill: z
    .number()
    .min(0.01)
    .max(1e9)
    .describe("Monthly electricity bill in INR"),
  tariff: z
    .number()
    .min(0.01)
    .max(1000)
    .describe("Electricity tariff in INR per kWh"),
  area: z
    .number()
    .min(0.01)
    .max(1e6)
    .describe("Usable roof area in square metres"),
  offset: z
    .number()
    .min(1)
    .max(100)
    .describe("Target percentage of consumption to offset"),
});

function tool<T extends z.ZodObject>(
  name: string,
  description: string,
  schema: T,
  run: (args: z.output<T>) => unknown,
) {
  return {
    name,
    description,
    inputSchema: z.toJSONSchema(schema),
    async execute(args: unknown) {
      const parsed = schema.safeParse(args ?? {});
      if (!parsed.success)
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "Invalid inputs. Check the required fields and ranges in inputSchema.",
            },
          ],
        };
      return {
        content: [{ type: "text", text: JSON.stringify(run(parsed.data)) }],
      };
    },
  };
}

export const tools = [
  tool(
    "list_solutions",
    "List Unexgen solar and sustainability services with links and contact details.",
    z.strictObject({}),
    () => ({
      solutions: catalogue,
      contact: {
        url: siteUrl + "/contact",
        email: companyProfile.email,
        phone: companyProfile.phoneDisplay,
      },
    }),
  ),
  tool(
    "estimate_solar",
    "Estimate rooftop solar capacity, monthly generation and savings in India. Illustrative only. Does not request a quote.",
    inputs,
    ({ bill, tariff, area, offset }) => {
      const r = estimate(bill, tariff, area, offset);
      const round = (n: number) => Number(n.toFixed(2));
      return {
        capacityKWp: round(r.capacity),
        monthlyKWh: round(r.generation),
        monthlySavingsINR: round(r.savings),
        roofRequiredM2: round(r.required),
        dailyKWhPerKWp: assumptions.yieldPerDay,
        m2PerKWp: assumptions.areaPerKW,
        quoteUrl: siteUrl + "/contact",
      };
    },
  ),
];
