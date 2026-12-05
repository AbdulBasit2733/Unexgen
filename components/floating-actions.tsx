import { ScrollToTop } from "./scroll-to-top";
import { WhatsappFloat } from "./whatsapp-float";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex flex-col items-end gap-3 xl:right-6 xl:bottom-6">
      <ScrollToTop />
      <WhatsappFloat />
    </div>
  );
}
