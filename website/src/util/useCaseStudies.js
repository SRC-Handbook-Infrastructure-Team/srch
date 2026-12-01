import { useEffect, useState } from "react";
import { parseFrontmatter } from "./MarkdownData";
import { drawerAliases } from "./drawerAliases";

/*
 * Load the canonical case study markdown files directly.
 *
 * Example path:
 * ../case-studies/accessibility/biasesInDesign/draw-toast.md
 */
const caseStudyFiles = import.meta.glob("../case-studies/**/*.md", {
  query: "?raw",
  import: "default",
});

export function caseStudyHrefForDrawer(sectionId, subsectionId, drawerKey) {
  const prefix = `${sectionId}/${subsectionId}/`;
  const caseStudyId = Object.entries(drawerAliases).find(
    ([id, target]) =>
      id.startsWith(prefix) &&
      target === drawerKey &&
      Object.hasOwn(caseStudyFiles, `../case-studies/${id}.md`),
  )?.[0] ?? `${prefix}${drawerKey}`;

  return Object.hasOwn(caseStudyFiles, `../case-studies/${caseStudyId}.md`)
    ? `/case-studies/${caseStudyId}`
    : null;
}

function stripMarkdown(text = "") {
  return String(text)
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\[\^[^\]]+\]/g, "")
    .replace(/^#+\s+/gm, "")
    .replace(/[*_`~>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function prettify(value = "") {
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

function previewText(content) {
  const summary = /^ {0,3}#{1,6}[ \t]+Summary:?[ \t]*$/im.exec(content);
  const preview = summary
    ? content.slice(summary.index + summary[0].length).split(/^ {0,3}#{1,6}[ \t]+/m, 1)[0]
    : content;

  return stripMarkdown(
    preview
      .replace(/^ {0,3}#{1,6}[ \t]+.*$/gm, "")
      .replace(/^[ \t]*(?:\*{2}|_{2})?(?:summary|domain|study|significance|sources?|trade-off illustrated|why separation was chosen)(?:\*{2}|_{2})?:(?:\*{2}|_{2})?[ \t]*/gim, ""),
  );
}

function parseCaseStudyPath(filePath) {
  const normalized = filePath.replace(/\\/g, "/");

  const marker = "/case-studies/";
  const markerIndex = normalized.indexOf(marker);

  if (markerIndex === -1) return null;

  const relative = normalized.slice(
    markerIndex + marker.length,
  );

  const parts = relative.split("/").filter(Boolean);

  /*
   * Expected:
   *
   * accessibility/
   *   biasesInDesign/
   *     draw-toast.md
   */
  if (parts.length < 3) return null;

  const sectionId = parts[0];
  const subsectionId = parts[1];
  const fileName = parts[parts.length - 1];

  if (!fileName.endsWith(".md")) return null;

  return {
    sectionId,
    subsectionId,
    slug: fileName.replace(/\.md$/i, ""),
  };
}

export function useCaseStudies() {
  const [caseStudies, setCaseStudies] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadCaseStudies() {
      try {
        const entries =
          Object.entries(caseStudyFiles);

        const loaded = await Promise.all(
          entries.map(async ([path, loader]) => {
            try {
              const routeData =
                parseCaseStudyPath(path);

              if (!routeData) {
                return null;
              }

              const rawMarkdown =
                await loader();

              const {
                content,
                frontmatter,
              } = parseFrontmatter(rawMarkdown);

              if (frontmatter.type && frontmatter.type !== "case study") return null;

              const cleanContent =
                previewText(content);

              return {
                id: `${routeData.sectionId}-${routeData.subsectionId}-${routeData.slug}`,

                title:
                  stripMarkdown(
                    frontmatter.libraryTitle ||
                      frontmatter.title ||
                      prettify(routeData.slug),
                  ),

                description:
                  cleanContent.length > 120
                    ? `${cleanContent.slice(0, 120)}…`
                    : cleanContent,

                sectionId:
                  routeData.sectionId,

                subsectionId:
                  routeData.subsectionId,

                slug:
                  routeData.slug,

                href: `/case-studies/${routeData.sectionId}/${routeData.subsectionId}/${routeData.slug}`,
              };
            } catch (error) {
              console.warn(
                `Unable to load case study: ${path}`,
                error,
              );

              return null;
            }
          }),
        );

        if (cancelled) return;

        const validStudies = loaded
          .filter(Boolean)
          .sort((a, b) =>
            a.title.localeCompare(b.title),
          );

        setCaseStudies(validStudies);
      } catch (error) {
        console.error(
          "Failed to load case studies:",
          error,
        );
      }
    }

    loadCaseStudies();

    return () => {
      cancelled = true;
    };
  }, []);

  return caseStudies;
}
