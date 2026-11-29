import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";

const root = process.cwd();
const appDir = path.join(root, "src", "app");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

// Every folder in src/app that holds a page.tsx is a route. Folders like (group) add nothing to the url.
const pageRoutes = new Set(
  walk(appDir)
    .filter((file) => path.basename(file) === "page.tsx")
    .map((file) => {
      const folder = path.relative(appDir, path.dirname(file)).split(path.sep);
      const segments = folder.filter((part) => part && !/^\(.*\)$/.test(part));
      return "/" + segments.join("/");
    }),
);

// Files the framework serves without a page.tsx.
const metadataRoutes = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
  "/opengraph-image",
  "/icon.svg",
]);

const dynamicSlugs: Record<string, Set<string>> = {
  doctors: new Set(doctors.map((doctor) => doctor.slug)),
  services: new Set(services.map((service) => service.slug)),
};

function routeExists(href: string): boolean {
  const pathname = href.split("#")[0]!.split("?")[0]! || "/";
  if (pageRoutes.has(pathname) || metadataRoutes.has(pathname)) return true;
  if (existsSync(path.join(root, "public", pathname))) return true;
  const [section, slug, ...rest] = pathname.split("/").filter(Boolean);
  return rest.length === 0 && !!section && !!slug && !!dynamicSlugs[section]?.has(slug);
}

/** Finds links written as plain strings, such as href="/about" or redirect("/login"). */
function internalLinks(): { file: string; href: string }[] {
  const pattern =
    /(?:href[:=]\s*\{?\s*|redirect\(\s*|push\(\s*)["'`](\/[^"'`$\s]*)["'`]/g;
  const found: { file: string; href: string }[] = [];
  for (const file of walk(path.join(root, "src"))) {
    if (!/\.tsx?$/.test(file) || /\.test\.tsx?$/.test(file)) continue;
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(pattern)) {
      const href = match[1]!;
      if (href.startsWith("/api/") || href.startsWith("//")) continue;
      found.push({ file: path.relative(root, file), href });
    }
  }
  return found;
}

describe("internal links", () => {
  it("finds the pages that exist", () => {
    expect(routeExists("/")).toBe(true);
    expect(routeExists("/about")).toBe(true);
    expect(routeExists("/doctors/" + doctors[0]!.slug)).toBe(true);
    expect(routeExists("/services/" + services[0]!.slug + "?x=1")).toBe(true);
  });

  it("notices a page that does not exist", () => {
    expect(routeExists("/no-such-page")).toBe(false);
    expect(routeExists("/doctors/nobody")).toBe(false);
    expect(routeExists("/blog")).toBe(false);
  });

  it("only links to pages that exist", () => {
    const broken = internalLinks().filter(({ href }) => !routeExists(href));
    expect(broken).toEqual([]);
  });

  it("checks a meaningful number of links", () => {
    expect(internalLinks().length).toBeGreaterThan(40);
  });
});
