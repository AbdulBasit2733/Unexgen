import { ScrollToTop } from "./scroll-to-top";
import { WhatsappFloat } from "./whatsapp-float";

export function FloatingActions() {
  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <ScrollToTop />
      <WhatsappFloat />
    </div>
  );
}
