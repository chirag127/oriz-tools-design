/** tools.ts: registry of the design tools, with page copy. Pure data. */

export const BASE = '/tools/design';
export const SITE = 'https://oriz.in';

export type ToolMeta = {
  id: string;
  name: string;
  tagline: string;
  title: string;
  description: string;
  steps: readonly { title: string; text: string }[];
  faqs: readonly { question: string; answer: string }[];
  related: readonly string[];
  privacyNote?: string;
};

export const TOOLS: readonly ToolMeta[] = [
  {
    id: 'color',
    name: 'Color picker and converter',
    tagline: 'Pick a color and convert it between hex, rgb, hsl and oklch.',
    title: 'Color picker and converter: hex, rgb, hsl, oklch',
    description:
      'Free online color picker. Type any CSS color or pick one, then copy it as hex, rgb, hsl or oklch. Runs in your browser with no upload.',
    steps: [
      {
        title: 'Pick or type',
        text: 'Click the swatch to pick a color, or type any CSS color such as #1a56ff or rebeccapurple.',
      },
      { title: 'Read the formats', text: 'The hex, rgb, hsl and oklch values update as you type.' },
      { title: 'Copy', text: 'Press copy next to the format you need.' },
    ],
    faqs: [
      {
        question: 'Which color formats can I type?',
        answer: 'Any CSS color: hex, rgb, hsl, oklch, oklab, lab, lch and named colors.',
      },
      {
        question: 'What is oklch?',
        answer:
          'Oklch is a modern CSS color model. Equal steps in lightness look equal to the eye, which makes palettes easier to build.',
      },
      { question: 'Is my color sent anywhere?', answer: 'No. The conversion runs in your browser.' },
      {
        question: 'Why does the readable text color change?',
        answer: 'The tool picks black or white, whichever has the higher contrast ratio on your color.',
      },
    ],
    related: ['palette', 'contrast', 'gradient', 'color-blind'],
  },
  {
    id: 'palette',
    name: 'Palette generator',
    tagline: 'Build harmony palettes and tint and shade ramps from one base color.',
    title: 'Palette generator: color harmony and tint ramps',
    description:
      'Generate complementary, analogous, triadic, tetradic and monochromatic palettes plus a tint and shade ramp. Free, in your browser.',
    steps: [
      { title: 'Choose a base', text: 'Pick a base color or type a CSS color.' },
      { title: 'Pick a harmony', text: 'Choose complementary, analogous, triadic and more.' },
      { title: 'Copy swatches', text: 'Click any swatch to copy its hex code.' },
    ],
    faqs: [
      {
        question: 'What is a color harmony?',
        answer:
          'A harmony is a set of colors with fixed distances on the color wheel, such as the opposite color in a complementary pair.',
      },
      {
        question: 'What is the tint and shade ramp?',
        answer:
          'The ramp mixes your base color toward white for tints and toward black for shades, in five steps each way.',
      },
      {
        question: 'Can I get a palette from a description?',
        answer: 'Yes. Use the Brand kit tool, which asks an AI model for a palette.',
      },
      { question: 'Does it work offline?', answer: 'Yes. After the first load the page works without a network.' },
    ],
    related: ['color', 'brand-kit', 'gradient', 'image-palette'],
  },
  {
    id: 'image-palette',
    name: 'Palette from image',
    tagline: 'Pull the main colors out of any picture. The image stays on your device.',
    title: 'Palette from image: extract dominant colors',
    description:
      'Drop an image and get its dominant colors as hex codes. Everything runs on a canvas in your browser, nothing is uploaded.',
    steps: [
      { title: 'Add an image', text: 'Drag a picture onto the drop zone or click to choose a file.' },
      { title: 'Set the count', text: 'Use the slider to ask for 3 to 12 colors.' },
      { title: 'Copy colors', text: 'Click a swatch to copy its hex code.' },
    ],
    faqs: [
      {
        question: 'Is my image uploaded?',
        answer: 'No. The picture is drawn to a canvas in your browser and never sent to a server.',
      },
      {
        question: 'How are the colors chosen?',
        answer: 'The tool groups similar pixels and returns the groups that hold the most pixels.',
      },
      {
        question: 'Which image types work?',
        answer: 'Any type your browser can show, such as JPG, PNG, WebP, GIF and AVIF.',
      },
      {
        question: 'Why is the result slightly different each size?',
        answer: 'Large images are scaled down first for speed, so tiny details do not count.',
      },
    ],
    related: ['palette', 'color', 'color-blind', 'brand-kit'],
    privacyNote: 'Your image stays on your device. Nothing is uploaded.',
  },
  {
    id: 'gradient',
    name: 'Gradient maker',
    tagline: 'Build multi-stop gradients with smooth oklch blending and copy the CSS.',
    title: 'Gradient maker: CSS linear gradient generator',
    description:
      'Make linear gradients with many stops, set the angle and the color space, then copy the CSS. Free and private.',
    steps: [
      { title: 'Set the stops', text: 'Choose colors and positions for each stop. Add or remove stops as needed.' },
      { title: 'Tune the blend', text: 'Set the angle and the interpolation space. Oklch gives smooth, even blends.' },
      { title: 'Copy the CSS', text: 'Copy the linear-gradient value or the sampled hex colors.' },
    ],
    faqs: [
      {
        question: 'Why use oklch for blending?',
        answer: 'Blending in oklch avoids the muddy gray middle that blending in plain sRGB can create.',
      },
      {
        question: 'Do all browsers support the "in oklch" syntax?',
        answer: 'Current evergreen browsers do. Pick sRGB if you need to support older ones.',
      },
      {
        question: 'Can I get plain color stops?',
        answer: 'Yes. The sampled colors list gives evenly spaced hex values from the gradient.',
      },
      { question: 'Is anything stored?', answer: 'No. Your colors stay in the page.' },
    ],
    related: ['palette', 'color', 'contrast', 'brand-kit'],
  },
  {
    id: 'contrast',
    name: 'Contrast checker',
    tagline: 'Check WCAG 2.1 contrast for text and interface colors, with a live sample.',
    title: 'Contrast checker: WCAG AA and AAA',
    description:
      'Check the contrast ratio of two colors against WCAG 2.1 AA and AAA for normal text, large text and interface parts.',
    steps: [
      { title: 'Enter two colors', text: 'Set the text color and the background color.' },
      { title: 'Read the ratio', text: 'The ratio and a pass or fail result show for AA and AAA.' },
      { title: 'Adjust', text: 'Change a color until the result you need turns to pass.' },
    ],
    faqs: [
      {
        question: 'What ratio do I need?',
        answer: 'WCAG AA needs 4.5 to 1 for normal text and 3 to 1 for large text. AAA needs 7 to 1 and 4.5 to 1.',
      },
      { question: 'What counts as large text?', answer: 'Text of 24 px or more, or 18.66 px or more in bold.' },
      {
        question: 'What about icons and borders?',
        answer: 'Interface parts and graphics need at least 3 to 1 under WCAG 2.1.',
      },
      {
        question: 'Does a pass guarantee good legibility?',
        answer: 'No. It is a minimum. Font weight, size and the viewing setting also matter.',
      },
    ],
    related: ['color', 'color-blind', 'palette', 'brand-kit'],
  },
  {
    id: 'color-blind',
    name: 'Color-blind preview',
    tagline: 'See how your colors and images look with protanopia, deuteranopia, tritanopia and achromatopsia.',
    title: 'Color-blind preview: simulate color vision deficiency',
    description:
      'Preview colors and images as people with color vision deficiency see them, and find color pairs that become hard to tell apart.',
    steps: [
      { title: 'Add colors', text: 'Type one color per line, or separate them with commas.' },
      { title: 'Compare views', text: 'Each row shows the same colors as seen with one type of color blindness.' },
      {
        title: 'Fix warnings',
        text: 'If two colors look alike in a view, change one of them or add a label or pattern.',
      },
    ],
    faqs: [
      {
        question: 'How accurate is the simulation?',
        answer:
          'It uses the Machado, Oliveira and Fernandes (2009) model at full severity. It is a good guide, not a medical test.',
      },
      {
        question: 'What are the four views?',
        answer:
          'Protanopia has no red cones, deuteranopia has no green cones, tritanopia has no blue cones and achromatopsia sees only shades of gray.',
      },
      { question: 'Is my image uploaded?', answer: 'No. The image is processed on a canvas in your browser.' },
      {
        question: 'What does a warning mean?',
        answer: 'Two colors that differ for normal vision are closer than a CIEDE2000 distance of 10 in that view.',
      },
    ],
    related: ['contrast', 'palette', 'color', 'image-palette'],
    privacyNote: 'Your colors and images stay on your device. Nothing is uploaded.',
  },
  {
    id: 'type-scale',
    name: 'Type scale',
    tagline: 'Build a modular type scale from a base size and a ratio, then copy CSS or Tailwind tokens.',
    title: 'Type scale calculator: modular scale for CSS and Tailwind',
    description:
      'Generate a modular type scale from a base size and ratio. See each step in px and rem and copy CSS variables or a Tailwind v4 theme block.',
    steps: [
      { title: 'Set the base', text: 'Enter your body text size in pixels, usually 16.' },
      { title: 'Choose a ratio', text: 'Pick a ratio such as major third (1.25) or perfect fourth (1.333).' },
      { title: 'Copy the tokens', text: 'Copy the CSS variables or the Tailwind v4 theme block.' },
    ],
    faqs: [
      {
        question: 'What is a modular scale?',
        answer: 'Each size is the previous size times a fixed ratio, so headings and text feel related.',
      },
      {
        question: 'Which ratio should I pick?',
        answer:
          'Small ratios such as 1.125 or 1.2 suit dense interfaces. Larger ratios such as 1.5 suit bold headlines.',
      },
      {
        question: 'Why rem?',
        answer: 'Rem units follow the visitor font size setting, which is better for accessibility.',
      },
      {
        question: 'Can I change the root size?',
        answer: 'The rem values assume a 16 px root, which is the browser default.',
      },
    ],
    related: ['font-pairs', 'brand-kit', 'contrast', 'palette'],
  },
  {
    id: 'font-pairs',
    name: 'Font pairs',
    tagline: 'Browse tested Google Fonts pairings by mood and copy the CSS.',
    title: 'Font pairs: Google Fonts combinations that work',
    description: 'Find a heading and body font pair by mood, preview it live and copy the Google Fonts import and CSS.',
    steps: [
      { title: 'Choose a mood', text: 'Pick a mood such as modern, elegant or playful, or describe your project.' },
      { title: 'Preview', text: 'Select a pair to see it on sample text.' },
      { title: 'Copy the CSS', text: 'Copy the import line and the font rules.' },
    ],
    faqs: [
      {
        question: 'Do the previews contact Google?',
        answer:
          'Yes. Selecting a pair loads those fonts from Google Fonts so you can see them. Nothing you type is sent.',
      },
      {
        question: 'Are the fonts free?',
        answer: 'All fonts are open source and free for personal and commercial use under their licenses.',
      },
      {
        question: 'How do I use the CSS?',
        answer: 'Paste the import line at the top of your stylesheet, then use the two CSS variables.',
      },
      {
        question: 'How is the project description used?',
        answer: 'The tool matches your words to the mood tags on each pair, in your browser.',
      },
    ],
    related: ['type-scale', 'brand-kit', 'palette', 'contrast'],
    privacyNote: 'Your text stays on your device. Previews load fonts from Google Fonts.',
  },
  {
    id: 'brand-kit',
    name: 'Brand kit (AI)',
    tagline: 'Describe a brand and get a five color palette with roles, CSS variables and a live preview.',
    title: 'AI brand kit: palette, roles and CSS variables',
    description:
      'Describe a brand or mood and an AI model suggests a five color palette. Get roles, a contrast check, CSS variables and a live preview.',
    steps: [
      { title: 'Describe the brand', text: 'Write a few words, such as calm coastal wellness studio.' },
      { title: 'Generate', text: 'The AI returns five colors. You can also paste your own hex codes.' },
      { title: 'Use the kit', text: 'Check the contrast, copy the CSS variables, or try the colors on this page.' },
    ],
    faqs: [
      {
        question: 'Who receives my description?',
        answer: 'Your text goes to a free third party AI provider to make the palette. Do not enter private data.',
      },
      {
        question: 'What if the AI is down?',
        answer: 'Paste hex codes into the box and use them. Roles, contrast and CSS still work without the AI.',
      },
      {
        question: 'How are roles assigned?',
        answer:
          'The lightest color becomes the surface, the darkest becomes the text, and the rest become primary, secondary and accent.',
      },
      {
        question: 'What does Try on this page do?',
        answer: 'It sets the page primary color to your primary color until you reset it or reload.',
      },
    ],
    related: ['palette', 'contrast', 'font-pairs', 'type-scale'],
    privacyNote:
      'The description you type is sent to a free third party AI provider. Colors you paste stay on your device.',
  },
  {
    id: 'color-scale',
    name: 'Color scale',
    tagline: 'Turn one color into an 11 step scale from 50 to 950, with contrast and tokens.',
    title: 'Color scale generator: 50 to 950 shades for Tailwind and CSS',
    description:
      'Make an 11 step color scale from one base color in oklch. Check contrast on white and black, then copy Tailwind v4, CSS or JSON tokens.',
    steps: [
      { title: 'Pick a base', text: 'Type or pick the brand color you want to build on.' },
      { title: 'Name the token', text: 'Give the scale a token name, such as brand or primary.' },
      { title: 'Copy tokens', text: 'Choose Tailwind v4, CSS or JSON and copy the result.' },
    ],
    faqs: [
      {
        question: 'How are the steps made?',
        answer: 'Each step keeps the hue of your color and uses a fixed oklch lightness. Chroma is reduced at the lightest and darkest steps.',
      },
      {
        question: 'Why 50 to 950?',
        answer: 'It matches the step names Tailwind CSS uses for its default colors.',
      },
      {
        question: 'What do AA and AAA mean in the table?',
        answer: 'The step reaches the WCAG 2.1 contrast of 4.5 to 1 (AA) or 7 to 1 (AAA) for normal text on that background.',
      },
      { question: 'Is my color sent anywhere?', answer: 'No. Everything runs in your browser.' },
    ],
    related: ['palette', 'contrast', 'color', 'brand-kit'],
  },
  {
    id: 'shadow',
    name: 'Box shadow generator',
    tagline: 'Build smooth layered box shadows and copy the CSS.',
    title: 'Box shadow generator: smooth layered CSS shadows',
    description:
      'Create soft, layered CSS box shadows. Start from a smooth preset, edit each layer, preview on light or dark, and copy the CSS.',
    steps: [
      { title: 'Set the preset', text: 'Choose the layer count, distance, strength and tint.' },
      { title: 'Fine tune', text: 'Edit any layer offset, blur, spread, opacity or inset.' },
      { title: 'Copy the CSS', text: 'Copy the box-shadow declaration.' },
    ],
    faqs: [
      {
        question: 'Why use many layers?',
        answer: 'Stacked layers with growing blur fade out gently, which looks more natural than one hard shadow.',
      },
      { question: 'What does inset do?', answer: 'An inset shadow is drawn inside the box instead of outside.' },
      {
        question: 'Which browsers support it?',
        answer: 'Multiple box-shadow layers and the space-separated rgb() syntax work in all current browsers.',
      },
      { question: 'Is anything stored?', answer: 'No. The settings stay in the page.' },
    ],
    related: ['radius', 'gradient', 'color', 'palette'],
  },
  {
    id: 'radius',
    name: 'Border radius generator',
    tagline: 'Shape corners or organic blobs and copy the shortest border-radius CSS.',
    title: 'Border radius generator: corners and blob shapes',
    description:
      'Set each corner radius in px, rem or percent, or make an organic blob with the 8 value syntax. Copy the shortest border-radius CSS.',
    steps: [
      { title: 'Choose a mode', text: 'Pick corners for normal rounding, or blob for organic shapes.' },
      { title: 'Adjust', text: 'Move the sliders. Link the corners to change all four at once.' },
      { title: 'Copy the CSS', text: 'Copy the border-radius declaration.' },
    ],
    faqs: [
      {
        question: 'What is the 8 value syntax?',
        answer: 'Values before the slash set horizontal radii and values after it set vertical radii, which makes elliptical corners.',
      },
      {
        question: 'Why is the output so short?',
        answer: 'The tool uses the shortest shorthand that gives the same result, such as one value when all corners match.',
      },
      { question: 'Which unit should I use?', answer: 'Px or rem for fixed corners. Percent scales with the box size.' },
      { question: 'Is anything stored?', answer: 'No. The settings stay in the page.' },
    ],
    related: ['shadow', 'gradient', 'favicon', 'color'],
  },
  {
    id: 'favicon',
    name: 'Favicon maker',
    tagline: 'Make a favicon from letters, emoji or an image, and download ICO, PNG and manifest files.',
    title: 'Favicon maker: ICO, PNG and web manifest',
    description:
      'Create a favicon from text or an image. Download favicon.ico, PNGs from 16 to 512 px, an Apple touch icon and a web manifest. Nothing is uploaded.',
    steps: [
      { title: 'Design the icon', text: 'Type letters or an emoji, set colors and shape, or pick an image.' },
      { title: 'Download', text: 'Download the ICO, PNG and manifest files.' },
      { title: 'Add the tags', text: 'Copy the head tags into your HTML and put the files in your site root.' },
    ],
    faqs: [
      {
        question: 'Which files do I get?',
        answer: 'favicon.ico with 16, 32 and 48 px images, PNGs at 16, 32, 48, 192 and 512 px, apple-touch-icon.png at 180 px and site.webmanifest.',
      },
      { question: 'Is my image uploaded?', answer: 'No. The icon is drawn on a canvas in your browser.' },
      {
        question: 'Why does the ICO contain PNG data?',
        answer: 'The ICO format allows PNG images inside, and current browsers and Windows read them.',
      },
      {
        question: 'Why several downloads?',
        answer: 'Each file downloads on its own. Your browser may ask once to allow multiple downloads.',
      },
    ],
    related: ['radius', 'color', 'palette', 'brand-kit'],
    privacyNote: 'Your image stays on your device. Nothing is uploaded.',
  },
];

export const hrefOf = (id: string): string => `${BASE}/${id}/`;

export function toolById(id: string): ToolMeta | undefined {
  return TOOLS.find(t => t.id === id);
}

export function relatedOf(tool: ToolMeta): { name: string; tagline: string; href: string }[] {
  return tool.related
    .map(id => toolById(id))
    .filter((t): t is ToolMeta => !!t)
    .map(t => ({ name: t.name, tagline: t.tagline, href: hrefOf(t.id) }));
}
