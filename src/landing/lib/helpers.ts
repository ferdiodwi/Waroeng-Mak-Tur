import { tr, type Locale } from "./i18n";

export type { Locale };

export type LandingItem = {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
  image_url?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
};

export type LandingBlock = {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  icon?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type?: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  meta_title?: string;
  meta_description?: string;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

function normalizeAssetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^\/https?:\/\//i.test(trimmed)) return trimmed.slice(1);
  if (/^(https?:\/\/|data:|blob:|\/)/i.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\.\//, "")}`;
}

/** Normalize relative public asset paths while preserving remote HTTPS and rooted URLs. */
export function cleanAsset(url?: unknown, fallback = ""): string {
  if (typeof url === "string" && url.trim().length > 0) {
    return normalizeAssetUrl(url);
  }
  return fallback.trim().length > 0 ? normalizeAssetUrl(fallback) : "";
}

export function sortedItems(items: LandingItem[] = []): LandingItem[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedBlocks(blocks: LandingBlock[] = []): LandingBlock[] {
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function isMainBlock(block: LandingBlock | undefined): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section: LandingSection | undefined): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b.order ?? 0) > 0);
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function sanitizePhone(phone: string): string {
  return phone.replace(/[^0-9]/g, "");
}

export function readBlockCopy(block: LandingBlock | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    headA: tr(typeof block?.title === "string" ? block.title : "", locale),
    headB: tr(typeof block?.subtitle === "string" ? block.subtitle : "", locale),
    bodyCopy: tr(typeof block?.description === "string" ? block.description : "", locale),
    badgeIcon: tr(typeof block?.icon === "string" ? block.icon : "", locale),
  };
}

export function readItemCopy(item: LandingItem | undefined, locale: Locale = "id") {
  return {
    isEn: locale === "en",
    labelText: tr(typeof item?.title === "string" ? item.title : "", locale),
    bodyCopy: tr(typeof item?.description === "string" ? item.description : "", locale),
    metaTag: tr(typeof item?.icon === "string" ? item.icon : "", locale),
  };
}

export function buildTextWhatsAppUrl(phone: string, text: string): string {
  return `https://wa.me/${sanitizePhone(phone)}?text=${encodeURIComponent(text)}`;
}

export function twoDigitStep(order: number | undefined, index: number): string {
  const num = (typeof order === "number" ? order : index) + 1;
  return String(num).padStart(2, "0");
}

export function rotateStyle(deg: number): { transform: string } {
  return { transform: `rotate(${deg}deg)` };
}

export function revealUp(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "up" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}

export function revealLeft(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "left" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}

export function revealRight(delay = 0): Record<string, string> {
  const out: Record<string, string> = { "data-reveal": "right" };
  if (delay > 0) out["data-reveal-delay"] = String(delay);
  return out;
}

export function heroEnterAttr(): Record<string, string> {
  return { "data-hero-enter": "true" };
}

export function imgPerfProps(): Record<string, unknown> {
  return { loading: "eager", decoding: "async", draggable: false };
}

export function ariaLabelAttr(text: string): Record<string, string> {
  return text ? { "aria-label": text } : {};
}

export function ariaModalAttrs(id: string): Record<string, unknown> {
  return { "aria-modal": true, "aria-labelledby": id };
}

export function labelledByAttr(id: string): Record<string, string> {
  return { "aria-labelledby": id };
}

export function tablistAttrs(label: string): Record<string, string> {
  return { role: "tablist", "aria-label": label };
}

export function tabItemA11y(selected: boolean): Record<string, unknown> {
  return { role: "tab", "aria-selected": selected };
}

export function pressedAttr(pressed: boolean): Record<string, boolean> {
  return { "aria-pressed": pressed };
}

export function livePoliteAttrs(): Record<string, string> {
  return { "aria-live": "polite" };
}

export function linkTargetProps(external: boolean): Record<string, string> {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function isArrowNextKey(key: string): boolean {
  return key === "ArrowRight";
}

export function isArrowPrevKey(key: string): boolean {
  return key === "ArrowLeft";
}

export function isEscapeKey(key: string): boolean {
  return key === "Escape";
}

export function lockDocumentScroll(active: boolean): () => void {
  if (typeof document === "undefined" || !active) return () => {};
  const previous = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = previous;
  };
}

export function attachKeydown(handler: (key: string) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (event: KeyboardEvent) => handler(event.key);
  window.addEventListener("keydown", listener);
  return () => window.removeEventListener("keydown", listener);
}

export function blockRenderKey(pageIdx: number, sectionIdx: number, blockIdx: number): string {
  return `${pageIdx}-${sectionIdx}-${blockIdx}`;
}

export function attachWindowScroll(
  threshold: number,
  onChange: (scrolled: boolean) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const update = () => onChange(window.scrollY > threshold);
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export function focusElement(el: { focus?: () => void } | null | undefined): void {
  el?.focus?.();
}

export function activeElementRef(): HTMLElement | null {
  return typeof document !== "undefined"
    ? (document.activeElement as HTMLElement | null)
    : null;
}

export function openExternalUrl(url: string): void {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
