import { serviceName } from "./services.ts";
import nodemailer from "nodemailer";
import type { Enquiry } from "./enquiry";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function enquiryMessage(data: Enquiry) {
  const phone = "+91" + data.phone.replace(/\D/g, "").slice(-10);
  const service = serviceName(data.property);
  const subject = `New website enquiry | ${service} | ${data.city}`;
  const rows = [
    ["Name", data.name],
    ["Phone", phone],
    ["Email", data.email],
    ["City", data.city],
    ["Solution", service],
    ["Monthly electricity bill", data.bill && "₹" + data.bill],
    ["Message", data.message],
  ].filter(([, value]) => value);

  return {
    subject,
    ...(data.email && { replyTo: data.email }),
    text: [
      "New enquiry from the Unexgen website",
      ...rows.map(([label, value]) => label + ": " + value),
    ].join("\n"),
    html: `<div style="font:16px/1.5 Arial,sans-serif;color:#17191c;background:#fff8f2;padding:24px;max-width:580px">
      <div style="background:#15191e;color:white;padding:18px;border-top:4px solid #ff7300"><strong>Unexgen</strong> &middot; Website enquiry</div>
      <h2>${service} enquiry</h2>
      <table style="width:100%;text-align:left;border-collapse:collapse">
        ${rows.map(([label, value]) => `<tr><th style="padding:8px;vertical-align:top">${label}</th><td style="padding:8px;overflow-wrap:anywhere">${escapeHtml(value).replace(/\r\n?|\n/g, "<br>")}</td></tr>`).join("")}
      </table>
      <p><a style="color:#17191c;background:#ff7300;padding:10px 16px;border-radius:24px;display:inline-block" href="tel:${phone}">Call customer</a>
      &nbsp; <a style="color:#17191c" href="https://wa.me/${phone.slice(1)}">WhatsApp customer</a></p>
    </div>`,
  };
}

export async function sendEnquiry(data: Enquiry, password: string) {
  const user = process.env.SMTP_USER || "website@unexgentechnology.in";
  const to = process.env.ENQUIRY_TO || "sales@unexgentechnology.in";
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user, pass: password },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const result = await transport.sendMail({
    from: { name: "Unexgen Website", address: user },
    to,
    cc: process.env.ENQUIRY_CC ?? "director@unexgentechnology.in",
    ...enquiryMessage(data),
  });
  // A rejected CC should not make the customer submit again.
  if (!result.accepted.includes(to))
    throw new Error("Sales recipient rejected");
  if (result.rejected.length) console.warn("Enquiry copy rejected by SMTP");
}
