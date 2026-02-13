import { Platform } from "react-native";
import { breakpoints } from "../lib/theme";

export const getResponsiveContainerStyle = (width: number) => {
	const maxWidth = getMaxContentWidth(width);
	return {
		width: "100%",
		maxWidth,
		alignSelf: "center",
	};
};

export const getMaxContentWidth = (width: number): number => {
	if (width < breakpoints.desktop) return width;
	return Math.min(width - 48, 1200);
};

export const getFlexibleSpacing = (
	width: number,
	mobileSpacing: number,
	tabletSpacing?: number,
	desktopSpacing?: number
): number => {
	if (width < breakpoints.tablet) {
		return mobileSpacing;
	}
	if (width < breakpoints.desktop) {
		return tabletSpacing || mobileSpacing + 2;
	}
	return desktopSpacing || mobileSpacing + 4;
};

export const getResponsiveTextSize = (
	width: number,
	baseSize: number
): { fontSize: number; lineHeight: number } => {
	let fontSize = baseSize;
	let lineHeight = baseSize * 1.5;

	if (width >= breakpoints.tablet) {
		fontSize = baseSize + 1;
		lineHeight = baseSize * 1.6;
	}

	if (width >= breakpoints.desktop) {
		fontSize = baseSize + 2;
		lineHeight = baseSize * 1.7;
	}

	return { fontSize, lineHeight };
};

export const getResponsiveGap = (width: number): number => {
	if (width < breakpoints.mobileLarge) return 4;
	if (width < breakpoints.tablet) return 8;
	if (width < breakpoints.desktop) return 12;
	return 16;
};

export const getResponsiveBorderRadius = (width: number): number => {
	if (width < breakpoints.mobileLarge) return 8;
	if (width < breakpoints.tablet) return 10;
	return 12;
};

export const getPlatformSafeArea = () => {
	return {
		isWeb: Platform.OS === "web",
		isIOS: Platform.OS === "ios",
		isAndroid: Platform.OS === "android",
	};
};

export default {
	getResponsiveContainerStyle,
	getMaxContentWidth,
	getFlexibleSpacing,
	getResponsiveTextSize,
	getResponsiveGap,
	getResponsiveBorderRadius,
	getPlatformSafeArea,
};
