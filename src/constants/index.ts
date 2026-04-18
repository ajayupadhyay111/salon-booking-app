export { COLORS, LIGHT_COLORS, DARK_COLORS, FONTS, SIZES } from "./theme";
export type { ThemeColors } from "./theme";

import { LIGHT_COLORS } from "./theme";

export const PAYMENT_MODES = [
  { key: "cash" as const, label: "Cash", color: LIGHT_COLORS.cash },
  { key: "online" as const, label: "Online", color: LIGHT_COLORS.online },
  { key: "upi" as const, label: "UPI", color: LIGHT_COLORS.upi },
];
