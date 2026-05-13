import { MessageCircle, ShieldCheck } from "lucide-react";
import { company } from "@/data/site";

export function QuickContact() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      <a href={company.telegram} target="_blank" rel="noreferrer" className="fab-button">
        <MessageCircle size={16} />
        Telegram
      </a>
      <a href={company.maxChat} target="_blank" rel="noreferrer" className="fab-button">
        <ShieldCheck size={16} />
        МАКС
      </a>
    </div>
  );
}
