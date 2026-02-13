import {
  POPUP_CHANNEL,
  type PopupMessage,
  type PopupMessageEnvelope,
} from "./popup-messages";

export function sendToParent(message: PopupMessage): boolean {
  if (!window.opener) return false;

  const envelope: PopupMessageEnvelope = {
    channel: POPUP_CHANNEL,
    payload: message,
  };

  window.opener.postMessage(envelope, window.location.origin);
  return true;
}
