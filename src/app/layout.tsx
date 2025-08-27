import "@mantine/core/styles.css";
import {
	MantineProvider,
	ColorSchemeScript,
	mantineHtmlProps,
	createTheme,
} from "@mantine/core";
import "./globals.css";
export const metadata = {
	title: "UniDrills",
	description: "Student Review Form",
};
const theme = createTheme({
	fontFamily: "UniDrillsSans, system-ui, sans-serif",
	headings: {
		fontFamily: "UniDrillsSans, system-ui, sans-serif",
	},
	colors: {
		brand: [
			"#e6f0ff",
			"#b3d1ff",
			"#80b3ff",
			"#4d94ff",
			"#1a75ff",
			"#0066ff",
			"#00349B",
			"#002d7a",
			"#002659",
			"#001f38",
		],
	},
	primaryColor: "brand",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" {...mantineHtmlProps}>
			<head>
				<ColorSchemeScript />
			</head>
			<body>
				<MantineProvider theme={theme}>{children}</MantineProvider>
			</body>
		</html>
	);
}
