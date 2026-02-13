import { Platform } from "react-native";

const colors = {
	primary: "#006d77",
	secondary: "#83c5be",
	accent: "#e29578",
	highlight: "#ffddd2",
	background: "#edf6f9",
	white: "#FFFFFF",
	text: {
		primary: "#006d77",
		secondary: "#558b8f",
		light: "#83c5be",
	},
	border: "#83c5be",
	success: "#10B981",
	error: "#EF4444",
	warning: "#e29578",
};

const spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
	xxl: 48,
};

const typography = {
	h1: {
		fontSize: 40,
		fontWeight: "bold" as const,
		lineHeight: 48,
	},
	h2: {
		fontSize: 32,
		fontWeight: "bold" as const,
		lineHeight: 40,
	},
	h3: {
		fontSize: 24,
		fontWeight: "bold" as const,
		lineHeight: 32,
	},
	body: {
		fontSize: 16,
		lineHeight: 24,
	},
	bodyLarge: {
		fontSize: 18,
		lineHeight: 28,
	},
	bodySmall: {
		fontSize: 14,
		lineHeight: 20,
	},
	caption: {
		fontSize: 12,
		lineHeight: 16,
	},
};

const radius = {
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
};

const shadow = {
	sm: {
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.1,
		shadowRadius: 2,
		elevation: 1,
	},
	md: {
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
		elevation: 3,
	},
	lg: {
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 8,
		elevation: 5,
	},
};

export const theme = {
	colors,
	spacing,
	typography,
	radius,
	shadow,
	isWeb: Platform.OS === "web",
};

export const breakpoints = {
	mobile: 0,
	mobileLarge: 480,
	tablet: 768,
	desktop: 1024,
};

export type Theme = typeof theme;
