export const LIGHT_COLORS = {
  primary: "#6C63FF",
  primaryDark: "#5A52D5",
  primaryLight: "#E8E6FF",
  secondary: "#FF6584",
  background: "#F8F9FA",
  surface: "#FFFFFF",
  text: "#1A1A2E",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  cash: "#10B981",
  online: "#3B82F6",
  upi: "#8B5CF6",
};

export const DARK_COLORS = {
  primary: "#8B83FF",
  primaryDark: "#6C63FF",
  primaryLight: "#2A2640",
  secondary: "#FF6584",
  background: "#0F0F1A",
  surface: "#1A1A2E",
  text: "#F0F0F5",
  textSecondary: "#9CA3AF",
  border: "#2D2D44",
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  cash: "#10B981",
  online: "#3B82F6",
  upi: "#8B5CF6",
};

export type ThemeColors = typeof LIGHT_COLORS;

// Default export for backward compat
export const COLORS = LIGHT_COLORS;

export const FONTS = {
  regular: "System",
  medium: "System",
  bold: "System",
};

export const SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 32,
  padding: 16,
  radius: 12,
};
