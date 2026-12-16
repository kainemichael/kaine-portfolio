/**
 * Content types. Every page reads from data shaped like this, so copy can
 * change without touching layout code.
 */

/** Path under public/images without size or extension, e.g. "rivo/01-hero". */
export type ImageRef = {
  src: string;
  /** Describe what the image shows. Required: every image needs alt text. */
  alt: string;
};

export type ListItem = {
  title: string;
  body: string;
};

/** A case study page is a list of these, rendered in order. */
export type Block =
  | {
      type: 'text';
      /** Small orange label, e.g. "Overview". */
      label: string;
      heading: string;
      /** One string per paragraph. */
      body?: string[];
      /** Numbered list under the body (numbers are added automatically). */
      items?: ListItem[];
    }
  | {
      type: 'visual';
      image: ImageRef;
      /** Shown instead of `image` when the site is in dark mode. */
      dark?: ImageRef;
      caption?: string;
    };

export type MetaEntry = {
  key: string;
  value: string;
};

export type CaseStudy = {
  /** URL segment: /work/<slug>/ */
  slug: string;
  title: string;
  /** Shown everywhere a project appears: Industry meta item, first tag, card kind. */
  industry: string;
  /** Sentence under the title on the project page and Work row. */
  tagline: string;
  /** Shorter tagline for the Work row, when the full one is too long. Defaults to `tagline`. */
  rowTagline?: string;
  /** Paragraph under the tagline on the project page. */
  summary: string;
  /** Short line on the Work row (desktop). */
  rowDescription: string;
  /** Line shown in the "Next project" block that links to this project. */
  teaser: string;
  role: string;
  year: string;
  /** Tags after the industry on the Work row, e.g. platform and status. */
  tags: string[];
  /** Meta items after Role and Industry, e.g. Type, Platform, Year. */
  meta: MetaEntry[];
  cover: ImageRef;
  /** Featured case studies appear on the landing page. */
  featured?: boolean;
  /**
   * Reachable only by its link: left out of Work, the landing page, the sitemap and
   * search engines. For work shared privately, such as a concept made for one application.
   */
  unlisted?: boolean;
  blocks: Block[];
};

/** One shot in the Explorations gallery. */
export type Shot = {
  /** Exploration name, e.g. "Crate". */
  project: string;
  industry: string;
  /** Shot name shown in the caption, e.g. "Shop dashboard". The project name isn't shown there. */
  title: string;
  /** Landscape 4:3 or portrait 4:5, as exported from Figma. */
  shape: 'landscape' | 'portrait';
  /** The light version, or the only version. */
  image: ImageRef;
  /** Dark version, when the design has both. Adds the light/dark chip to the shot. */
  dark?: ImageRef;
};

export type SideProject = {
  title: string;
  /** Mono label above the title, e.g. "Tool · Figma plugin". */
  kind: string;
  description: string;
  status?: string;
  collaborator: string;
  href?: string;
  image?: ImageRef;
  /** Vector artwork served as-is from public/images (e.g. "side-projects/cove-ui.svg"). Used when there is no raster `image`. */
  art?: ImageRef;
  /** A built-in visual drawn in code instead of an image. It follows the light or dark theme. */
  visual?: 'cove' | 'cabinet';
};

/** Kinds of graphic design work, used as the filters on the graphics page. */
export type GraphicCategory = 'Brand' | 'Campaigns' | 'Packaging' | 'Social' | 'Motion';

/** One image (or looping video) in a graphic design case study. */
export type GraphicPiece = {
  image: ImageRef;
  /** A looping, muted video (path under /public), shown in place of the still. */
  video?: string;
};

/** A group of pieces on a case study page, e.g. "Packaging" or "2025 Wrapped". */
export type GraphicSection = {
  title: string;
  /** One or two sentences on what it is and what it was for. */
  note?: string;
  /** How many across on desktop. Square-ish boards suit 2, carousel slides 3 or 4. */
  columns: 2 | 3 | 4;
  pieces: GraphicPiece[];
};

/** A graphic design project with its own page, e.g. graphics.kainee.pro/gamestate. */
export type GraphicCaseStudy = {
  slug: string;
  project: string;
  /** One line under the title. */
  tagline: string;
  summary: string;
  /** e.g. "Fictional brief, 2026" or "BuyFlowers Nigeria, 2025". */
  context: string;
  categories: GraphicCategory[];
  /** The 6:5 card on the grid. */
  cover: ImageRef;
  /** Optional link out, e.g. a fuller case study on the main site. */
  link?: { label: string; href: string };
  sections: GraphicSection[];
};

/** A single piece on the graphics grid (graphics.kainee.pro), with no page of its own. */
export type GraphicItem = {
  /** Project or client, e.g. "Emmanuel Baptist Chapel". */
  project: string;
  /** What the piece is, e.g. "Dominion poster". */
  title: string;
  category: GraphicCategory;
  /** Any shape: it sits whole on a 6:5 tile, unless `fill` crops it to fill the tile. */
  image: ImageRef;
  fill?: boolean;
};
