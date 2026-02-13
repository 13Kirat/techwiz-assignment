export const responsiveConfig = {
	breakpoints: {
		mobile: 0,
		mobileLarge: 480,
		tablet: 768,
		desktop: 1024,
		desktopLarge: 1280,
		desktopXL: 1440,
	},
	grid: {
		columns: {
			mobile: 1,
			mobileLarge: 1,
			tablet: 2,
			desktop: 3,
			desktopLarge: 4,
		},
		gap: {
			mobile: 8,
			mobileLarge: 8,
			tablet: 12,
			desktop: 16,
		},
	},
	spacing: {
		padding: {
			mobile: 12,
			mobileLarge: 16,
			tablet: 20,
			desktop: 24,
		},
		margin: {
			mobile: 8,
			mobileLarge: 12,
			tablet: 16,
			desktop: 20,
		},
	},
	typography: {
		title: {
			mobile: 24,
			tablet: 28,
			desktop: 32,
		},
		heading: {
			mobile: 18,
			tablet: 20,
			desktop: 24,
		},
		body: {
			mobile: 14,
			tablet: 15,
			desktop: 16,
		},
		small: {
			mobile: 12,
			tablet: 13,
			desktop: 14,
		},
	},
	cards: {
		imageHeight: {
			mobile: 120,
			mobileLarge: 150,
			tablet: 150,
			desktop: 180,
		},
		cardHeight: {
			mobile: 240,
			mobileLarge: 280,
			tablet: 300,
			desktop: 320,
		},
		detailImageHeight: {
			mobile: 240,
			mobileLarge: 300,
			tablet: 350,
			desktop: 400,
		},
	},
	content: {
		maxWidth: 1200,
		sideMargin: 24,
	},
	controls: {
		buttonHeight: {
			mobile: 40,
			tablet: 44,
			desktop: 48,
		},
		searchHeight: {
			mobile: 40,
			tablet: 44,
			desktop: 48,
		},
		minTouchTarget: 44,
	},
	icons: {
		small: {
			mobile: 16,
			tablet: 18,
			desktop: 20,
		},
		medium: {
			mobile: 20,
			tablet: 24,
			desktop: 28,
		},
		large: {
			mobile: 24,
			tablet: 28,
			desktop: 32,
		},
	},
	borderRadius: {
		mobile: 8,
		tablet: 10,
		desktop: 12,
	},
};

export const getResponsiveValue = <T>(
	width: number,
	config: {
		mobile: T;
		mobileLarge?: T;
		tablet: T;
		desktop?: T;
		desktopLarge?: T;
	}
): T => {
	const { breakpoints } = responsiveConfig;
	if (width < breakpoints.mobileLarge) return config.mobile;
	if (width < breakpoints.tablet) return config.mobileLarge || config.mobile;
	if (width < breakpoints.desktop) return config.tablet;
	if (width < breakpoints.desktopLarge)
		return config.desktop || config.tablet;
	return config.desktopLarge || config.desktop || config.tablet;
};

export default responsiveConfig;
