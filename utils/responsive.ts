import { Platform, useWindowDimensions } from "react-native";
import { breakpoints } from "../lib/theme";

export enum DeviceType {
	MOBILE = "mobile",
	MOBILE_LARGE = "mobileLarge",
	TABLET = "tablet",
	DESKTOP = "desktop",
}

export interface ResponsiveSize {
	width: number;
	height: number;
	deviceType: DeviceType;
	isLandscape: boolean;
	isPortrait: boolean;
	isMobile: boolean;
	isTablet: boolean;
	isDesktop: boolean;
	isWeb: boolean;
	isNative: boolean;
}

export const getDeviceType = (width: number): DeviceType => {
	if (width < breakpoints.mobileLarge) return DeviceType.MOBILE;
	if (width < breakpoints.tablet) return DeviceType.MOBILE_LARGE;
	if (width < breakpoints.desktop) return DeviceType.TABLET;
	return DeviceType.DESKTOP;
};

export const useResponsive = (): ResponsiveSize => {
	const { width, height } = useWindowDimensions();
	const deviceType = getDeviceType(width);
	const isLandscape = width > height;
	const isPortrait = width <= height;
	const isMobile = deviceType === DeviceType.MOBILE;
	const isTablet =
		deviceType === DeviceType.TABLET ||
		deviceType === DeviceType.MOBILE_LARGE;
	const isDesktop = deviceType === DeviceType.DESKTOP;
	const isWeb = Platform.OS === "web";
	const isNative = !isWeb;

	return {
		width,
		height,
		deviceType,
		isLandscape,
		isPortrait,
		isMobile,
		isTablet,
		isDesktop,
		isWeb,
		isNative,
	};
};

// Responsive grid column calculator
export const getGridColumns = (width: number): number => {
	if (width < breakpoints.mobileLarge) return 1; // Mobile: 1 column
	if (width < breakpoints.tablet) return 1; // Large mobile: 1 column
	if (width < breakpoints.desktop) return 2; // Tablet: 2 columns
	return width < 1280 ? 3 : 4; // Desktop: 3-4 columns
};

// Responsive padding calculator
export const getResponsivePadding = (width: number): number => {
	if (width < breakpoints.mobileLarge) return 12; // Mobile: 12px
	if (width < breakpoints.tablet) return 16; // Large mobile: 16px
	if (width < breakpoints.desktop) return 20; // Tablet: 20px
	return 24; // Desktop: 24px
};

// Responsive font size calculator
export const getResponsiveFontSize = (
	mobileSize: number,
	tabletSize?: number,
	desktopSize?: number
): ((width: number) => number) => {
	return (width: number): number => {
		if (width < breakpoints.tablet) return mobileSize;
		if (width < breakpoints.desktop) return tabletSize || mobileSize + 2;
		return desktopSize || mobileSize + 4;
	};
};

// Responsive spacing multiplier
export const getResponsiveSpacing = (width: number): number => {
	if (width < breakpoints.mobileLarge) return 0.8;
	if (width < breakpoints.tablet) return 0.9;
	if (width < breakpoints.desktop) return 1;
	return 1.2;
};

// Max width for centered content on large screens
export const getMaxContentWidth = (width: number): number => {
	if (width < breakpoints.desktop) return width;
	return Math.min(width - 48, 1200); // Max 1200px with 24px padding on each side
};

export default {
	getDeviceType,
	useResponsive,
	getGridColumns,
	getResponsivePadding,
	getResponsiveFontSize,
	getResponsiveSpacing,
	getMaxContentWidth,
};
