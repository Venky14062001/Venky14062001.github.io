// ─────────────────────────────────────────────────────────────
//  Site settings. Edit this file for your name, bio links and
//  the little things that appear on every page.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Venkataraman Natarajan Iyer',
  shortName: 'Venkat',
  role: 'Research Scientist, Localization & Mapping',
  org: 'Venti Technologies',
  location: 'Singapore',
  description:
    'Venkataraman Natarajan Iyer works on localization, mapping and spatial intelligence for autonomous vehicles.',

  // Put a square photo in /public (e.g. /public/me.jpg) and set it here.
  // Leave empty to show a placeholder.
  photo: '',

  // Links in the header of the home page. Leave url empty ('') and the
  // link is shown as a placeholder while `showPlaceholders` is true,
  // and hidden once you turn placeholders off.
  links: [
    { label: 'Email', url: '' }, // e.g. 'mailto:you@domain.com'
    { label: 'CV', url: '' }, // e.g. '/cv.pdf' after you drop cv.pdf into /public
    { label: 'Google Scholar', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'LinkedIn', url: '' },
    { label: 'arXiv', url: '' }, // your arXiv author page, if you want it
  ],

  // While true, anything marked `placeholder: true` gets a dashed outline
  // and a small "Placeholder" tag so you can see what still needs real
  // content. Set to false before you share the site.
  showPlaceholders: false,

  // How many news items to show on the home page.
  newsOnHome: 6,
};
