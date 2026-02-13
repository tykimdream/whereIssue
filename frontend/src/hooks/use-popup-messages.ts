import { useEffect } from "react";
import {
  isPopupMessageEnvelope,
  type PopupMessage,
} from "@/lib/popup-messages";

export function usePopupMessages(onMessage: (msg: PopupMessage) => void) {
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (!isPopupMessageEnvelope(event.data)) return;
      onMessage(event.data.payload);
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [onMessage]);
}
