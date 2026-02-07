export const POPUP_CHANNEL = "whereissue:popup" as const;

export type PopupMessage =
  | { type: "NAVIGATE"; path: string }
  | { type: "UPDATE_STATE"; key: string; value: unknown };

export interface PopupMessageEnvelope {
  channel: typeof POPUP_CHANNEL;
  payload: PopupMessage;
}

export function isPopupMessageEnvelope(
  data: unknown,
): data is PopupMessageEnvelope {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return (
    obj.channel === POPUP_CHANNEL &&
    typeof obj.payload === "object" &&
    obj.payload !== null &&
    typeof (obj.payload as Record<string, unknown>).type === "string"
  );
}
