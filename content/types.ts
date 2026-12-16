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

/** One piece on the graphics page (graphics.kainee.pro). */
export type GraphicItem = {
  /** Project name, e.g. "daves". */
  project: string;
  /** What the piece is, e.g. "Billboard". */
  title: string;
  category: GraphicCategory;
  /** A 6:5 still. For a video it is also the poster shown before it plays. */
  image: ImageRef;
  /** A looping, muted video (path under /public), played in place of the still. */
  video?: string;
  /**
   * The full set behind the cover: carousel slides, campaign sizes or template pages.
   * The card opens into a viewer showing them at their own size and shape. A single image
   * opens full size, for pieces shown on a board in the grid.
   */
  slides?: { noun: 'slides' | 'pages' | 'designs' | 'banners' | 'posters'; images: ImageRef[] };
};
