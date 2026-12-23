const DEFAULT_START_ICON = "/vortex.png";
export const SETTINGS_DOCK_ICON = "/vortex-silver.png";

// Keep the existing keys so saved presets select the corresponding Vortex variant.
export const START_ICON_PRESETS = [
	{ key: "default", src: DEFAULT_START_ICON, labelKey: "settings.dock.iconBloom" },
	{ key: "vortex-silver", src: SETTINGS_DOCK_ICON, labelKey: "settings.dock.iconSilver" },
	{ key: "bloom-colorful", src: "/vortex-colorful.png", labelKey: "settings.dock.iconColorful" },
	{ key: "bloom-golden", src: "/vortex-golden.png", labelKey: "settings.dock.iconGolden" },
	{ key: "bloom-biscuit", src: "/vortex-orange.png", labelKey: "settings.dock.iconOrange" },
	{ key: "windows", src: "/windows-11.png", labelKey: "settings.dock.iconWindows" }
];

export function resolveStartIcon(key: string): string {
	if (key.startsWith("custom:")) return key.slice("custom:".length);
	return START_ICON_PRESETS.find((preset) => preset.key === key)?.src ?? DEFAULT_START_ICON;
}
