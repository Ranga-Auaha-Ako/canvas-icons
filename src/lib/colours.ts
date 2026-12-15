import { env } from '$env/dynamic/public';

export interface ColourOption {
	code: string;
	name: string;
}

// Presets used when PUBLIC_ICON_COLOURS is not set
export const defaultColourOptions: ColourOption[] = [
	{ code: '#00467F', name: 'Dark blue' },
	{ code: '#000000', name: 'Black' },
	{ code: '#4A4A4C', name: 'Body Grey' },
	{ code: '#8D9091', name: 'Silver' },
	{ code: '#A71930', name: 'Arts' },
	{ code: '#7D0063', name: 'Business School' },
	{ code: '#D2492A', name: 'Creative Arts and Industries' },
	{ code: '#55A51C', name: 'Education and Social Work' },
	{ code: '#4F2D7F', name: 'Engineering' },
	{ code: '#005B82', name: 'Auckland Law School' },
	{ code: '#00877C', name: 'Medical Health Sciences' },
	{ code: '#0039A6', name: 'Science' },
	{ code: '#BA4482', name: 'Auckland Bioengineering Institute' },
	{ code: '#006990', name: 'Liggins Institute' }
];

const hexPattern = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

// Accepts `00467F`, `#00467F` or `#04F`, always returns a 6 digit `#00467F`
const normaliseHex = (hex: string): string | null => {
	const code = hex.startsWith('#') ? hex : `#${hex}`;
	if (!hexPattern.test(code)) return null;
	if (code.length === 7) return code;
	// Expand shorthand so the colour still works in asset urls
	return `#${code
		.slice(1)
		.split('')
		.map((c) => c + c)
		.join('')}`;
};

/**
 * Parses a comma separated list of hex values, eg `#00467F,#000000,#A71930`.
 * Each value may be followed by `:Name` to label the swatch, eg `#A71930:Arts`.
 * Invalid values are ignored; an empty or unusable list falls back to the defaults.
 */
export const parseColourOptions = (raw: string | undefined | null): ColourOption[] => {
	if (!raw) return defaultColourOptions;

	const options = raw
		.split(',')
		.map((entry) => {
			const [hex, ...name] = entry.split(':');
			return { code: normaliseHex(hex.trim()), name: name.join(':').trim() };
		})
		.filter((option): option is { code: string; name: string } => option.code !== null)
		.map(({ code, name }) => ({ code, name: name || code }));

	return options.length ? options : defaultColourOptions;
};

export const colourOptions = (): ColourOption[] => parseColourOptions(env.PUBLIC_ICON_COLOURS);
