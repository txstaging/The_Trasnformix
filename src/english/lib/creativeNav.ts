/* الإبداع والتسويق الرقمي — the hub and the service pages under it, in the
   order the local nav lists them (Figma V2/Local Nav 4923:9136, the artboard
   4923:9269). The hub is the first tab; every other tab is one service.

   Two of the nine tabs have no page of their own yet (the marketing
   automation and content/PR artboards are not drawn).
   Until they are, their tab and every call that points at them lead to the
   hub's request form; give the entry a `slug` and it becomes a link to its
   page, here and everywhere the entry is used. */

export const CREATIVE_LABEL = "Creative & Digital Marketing";

export const CREATIVE_HREF = "/en/services/creative";

/** The hub's request form, where a service without a page sends its calls. */
export const CREATIVE_REQUEST_HREF = `${CREATIVE_HREF}#request`;

export type CreativeKey =
  | "overview"
  | "brand"
  | "marketing"
  | "social"
  | "seo"
  | "automation"
  | "uiux"
  | "creative"
  | "content";

export type CreativeEntry = {
  key: CreativeKey;
  /** The tab, as the local nav draws it. */
  label: string;
  /** The page's own title where the tab shortens it; read out for the tab. */
  title?: string;
  /** The route under /services/creative, once the page exists. */
  slug?: string;
};

/** Reading order: the first sits beside the edge, on the right. */
export const CREATIVE_NAV: readonly CreativeEntry[] = [
  { key: "overview", label: "Overview" },
  {
    key: "brand",
    label: "Brand & Identity",
    title: "Brand strategy and identity",
    slug: "brand",
  },
  {
    key: "marketing",
    label: "Marketing",
    title: "Advertising campaigns and performance marketing",
    slug: "media-buying",
  },
  {
    key: "social",
    label: "Social platform management",
    title: "Social media platform management",
    slug: "social-media",
  },
  {
    key: "seo",
    label: "Search visibility",
    title: "Visibility in search, AI and app stores",
    slug: "seo",
  },
  { key: "automation", label: "Marketing automation" },
  {
    key: "uiux",
    label: "User experience and interface design",
    title: "Digital user experience and interface design",
    slug: "ux-ui",
  },
  {
    key: "creative",
    label: "Creative design and media production",
    slug: "creative-production",
  },
  { key: "content", label: "Content marketing and digital PR" },
];

/** Where a tab, or a call that points at that service, leads. */
export const creativeHref = (key: CreativeKey) => {
  if (key === "overview") return CREATIVE_HREF;
  const entry = CREATIVE_NAV.find((item) => item.key === key);
  return entry?.slug ? `${CREATIVE_HREF}/${entry.slug}` : CREATIVE_REQUEST_HREF;
};
