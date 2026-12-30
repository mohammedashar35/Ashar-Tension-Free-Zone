export const person = {
  name: 'Ashar',
  handle: 'MD Ashar',
  email: 'mohammedasharan35@gmail.com',
};

export const nav = [
  { label: 'Work', href: 'https://mohammed-ashar.netlify.app/#work' },
  { label: 'Resume', href: 'https://mohammed-ashar.netlify.app/assets/docs/Mohammed_Ashar_Resume.pdf' },
];

export const bio = [
  'Software Developer based in India.',
  'Building 15+ production WordPress websites at Innoblitz Technologies, enterprise ERPNext & Frappe systems, and responsive HTML, CSS & JavaScript interfaces.',
  'BCA graduate exploring Python, YOLOv8 computer vision, ML, and Raspberry Pi IoT prototypes — turning ideas into real-world solutions.',
];

/** Selected live projects & platforms from Mohammed Ashar's portfolio. */
export const press = [
  { name: 'Innopix Studio', href: 'https://innopixstudio.com/', font: 'font-serif italic' },
  { name: 'BELLFABS', href: 'https://bellfabsindia.com/', font: 'font-wide tracking-[0.08em]' },
  { name: 'vineinfotech', href: 'https://vineinfotech.com/', font: 'font-display font-black lowercase tracking-[-0.04em]' },
  { name: 'Ashwini Digital', href: 'https://ashwinidigitalsolution.com/', font: 'font-serif' },
  { name: 'BOSS/ERP', href: 'https://mohammedashar35.github.io/Boss-Dashboard-UI/', font: 'font-mono tracking-[0.04em]' },
  { name: 'Kids Nation', href: 'https://kidsnationpreschool.com/', font: 'font-display font-medium italic' },
];

/**
 * Every expression is registered to the same 2:3 bust framing, padded to a
 * square, so they swap in place. A file that fails to load falls back to the base face
 * (a missing grab face falls back to g_grimace).
 */
export const faces = {
  base: { src: '/faces/base.webp', mood: 'chill' },
  l_left: { src: '/faces/l_left.webp', mood: 'watching you' },
  l_right: { src: '/faces/l_right.webp', mood: 'watching you' },
  x_cross: { src: '/faces/x_cross.webp', mood: 'suspicious' },
  x_tongue: { src: '/faces/x_tongue.webp', mood: 'goofy' },
  x_shock: { src: '/faces/x_shock.webp', mood: 'startled' },
  x_laugh: { src: '/faces/x_laugh.webp', mood: 'cackling' },
  x_skeptic: { src: '/faces/x_skeptic.webp', mood: 'unconvinced' },
  x_whistle: { src: '/faces/x_whistle.webp', mood: 'innocent' },
  x_smug: { src: '/faces/x_smug.webp', mood: 'smug' },
  x_dizzy: { src: '/faces/x_dizzy.webp', mood: 'seeing stars' },
  g_grimace: { src: '/faces/g_grimace.webp', mood: 'being squeezed' },
  g_ouch: { src: '/faces/g_ouch.webp', mood: 'OW' },
  g_squish: { src: '/faces/g_squish.webp', mood: 'pinched' },
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross'];

/**
 * Landmarks in image UV (0–1, v from the top) measured on the prepared faces
 * (2:3 busts padded to square, so the sweater spans u 0.167–0.833 and meets
 * the frame edge from v 0.845 down). The disc is drawn in the same space and
 * sized so its arc clips the shoulders before they reach those edges.
 */
export const rig = {
  disc: { x: 0.5, y: 0.58, r: 0.41 },
  nose: { x: 0.505, y: 0.505, r: 0.04 },
  cheeks: [
    { x: 0.385, y: 0.53 },
    { x: 0.625, y: 0.53 },
  ],
  face: { x: 0.5, y: 0.51, rx: 0.175, ry: 0.23 },
  hairLine: 0.26,
  /** |u − 0.5| beyond which a grab above the jaw is the ears / side hair. */
  sides: 0.19,
};
