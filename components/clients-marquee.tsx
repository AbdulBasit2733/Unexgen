const clients = [
  { name: "ACG", src: "/images/clients/acg.png", alt: "ACG logo" },
  { name: "ICEEM", src: "/images/clients/iceem.png", alt: "ICEEM logo" },
  {
    name: "Nath Foils Private Limited",
    src: "/images/clients/nath-foils.jpg",
    alt: "Nath Foils Private Limited logo",
  },
  {
    name: "Utkarsha Auto Parts Pvt. Ltd.",
    src: "/images/clients/utkarsha.jpg",
    alt: "Utkarsha Auto Parts Pvt. Ltd. logo",
  },
];

function ClientSet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="client-marquee-set"
      aria-hidden={duplicate || undefined}
      inert={duplicate || undefined}
    >
      {clients.map((client) => (
        <div key={client.name} className="client-marquee-item">
          <Image
            src={client.src}
            alt={duplicate ? "" : client.alt}
            width={120}
            height={56}
          />
          <span>{client.name}</span>
        </div>
      ))}
    </div>
  );
}

export function ClientsMarquee() {
  return (
    <div
      className="client-marquee focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      role="region"
      aria-label="Unexgen clients"
      tabIndex={0}
    >
      <div className="client-marquee-track">
        <ClientSet />
        <ClientSet duplicate />
      </div>
    </div>
  );
}
import Image from "next/image";
