import "../styles/CaseStudies.css";

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import CaseStudyCard from "../components/CaseStudyCard";
import { useCaseStudies } from "../util/useCaseStudies";
import MarkdownRenderer, { getContent } from "../util/MarkdownRenderer";
import { drawerAliases } from "../util/drawerAliases";
import { parseCaseStudy } from "../util/caseStudyContent";
import { SectionIcon } from "../util/sectionIcons";

const caseStudyFiles = import.meta.glob("../case-studies/**/*.md", {
  query: "?raw",
  import: "default",
});

const MODULE_LABELS = {
  privacy: "Privacy",
  accessibility: "Accessibility",
  automatedDecisionMaking: "Automated Decision Making",
};

function prettify(value = "") {
  return String(value)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

function findCaseStudyLoader(sectionId, subsectionId, slug) {
  const suffix = `/case-studies/${sectionId}/${subsectionId}/${slug}.md`;
  const entry = Object.entries(caseStudyFiles).find(([path]) =>
    path.replace(/\\/g, "/").endsWith(suffix),
  );
  return entry?.[1] || null;
}

function renumberCaseStudyLocally(title, content, definitions) {
  const order = [];
  const seen = new Set();
  for (const match of `${title}\n${content}`.matchAll(/\[\^([^\]]+)\]/g)) {
    const key = match[1];
    if (seen.has(key)) continue;
    seen.add(key);
    order.push(key);
  }

  for (const key of Object.keys(definitions)) {
    if (seen.has(key)) continue;
    seen.add(key);
    order.push(key);
  }

  const remap = Object.fromEntries(
    order.map((key, index) => [key, String(index + 1)]),
  );

  const rewrite = (text) =>
    String(text).replace(
      /\[\^([^\]]+)\]/g,
      (full, key) => (remap[key] !== undefined ? `[^${remap[key]}]` : full),
    );

  const nextDefinitions = {};
  for (const key of order) {
    const nextKey = remap[key];
    const definition = String(definitions[key] || "").trim();
    nextDefinitions[nextKey] = definition;
  }

  return {
    title: rewrite(title),
    content: rewrite(content),
    definitions: nextDefinitions,
  };
}

function RelatedCaseStudies({ sectionId, subsectionId, slug }) {
  const caseStudies = useCaseStudies();
  const related = caseStudies
    .filter((candidate) => candidate.href !== `/case-studies/${sectionId}/${subsectionId}/${slug}`)
    .map((candidate) => ({
      candidate,
      samePrimer: candidate.sectionId === sectionId && candidate.subsectionId === subsectionId,
      sameModule: candidate.sectionId === sectionId,
    }))
    .sort((a, b) =>
      Number(b.samePrimer) - Number(a.samePrimer) ||
      Number(b.sameModule) - Number(a.sameModule),
    )
    .slice(0, 4);

  if (!related.length) return null;

  return (
    <section className="related-case-studies" aria-labelledby="related-case-studies-heading">
      <h2 id="related-case-studies-heading">Related Case Studies</h2>
      <div className="related-case-studies-grid">
        {related.map(({ candidate }) => (
          <CaseStudyCard key={candidate.id} study={candidate} heading="h3" />
        ))}
      </div>
    </section>
  );
}

function CaseStudyPage() {
  const { sectionId, subsectionId, slug } = useParams();
  const id = `${sectionId}/${subsectionId}/${slug}`;
  return <CaseStudyDetail key={id} {...{ sectionId, subsectionId, slug, id }} />;
}

function CaseStudyDetail({ sectionId, subsectionId, slug, id }) {
  const navigate = useNavigate();
  const [study, setStudy] = useState(null);
  const [error, setError] = useState("");
  const [primer, setPrimer] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const loader = findCaseStudyLoader(sectionId, subsectionId, slug);
        if (!loader) {
          throw new Error("Case study not found");
        }
        const raw = await loader();
        const parsed = parseCaseStudy(raw, id);
        if (!cancelled) {
          setStudy(parsed);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setStudy(null);
          setError(err?.message || "Unable to load case study");
        }
      }
    }

    window.scrollTo(0, 0);
    load();
    getContent(sectionId, subsectionId)
      .then((primer) => {
        if (!cancelled) setPrimer(primer);
      })
      .catch((error) => console.error("Unable to load primer links:", error));
    return () => {
      cancelled = true;
    };
  }, [sectionId, subsectionId, slug, id]);

  useEffect(() => {
    if (!study && !error) return;
    const previousTitle = document.title;
    document.title = `${study ? (study.libraryTitle || study.title).replace(/\[\^[^\]]+\]/g, "") : "Case study unavailable"} | SRCH`;
    return () => {
      document.title = previousTitle;
    };
  }, [study, error]);

  const moduleLabel = MODULE_LABELS[sectionId] || prettify(sectionId || "");

  const primerPath = `/${sectionId}/${subsectionId}`;
  const primerMetadata = primer?.frontmatter;
  const primerTitle = primerMetadata?.title || prettify(subsectionId);
  const primerLabel = [primerMetadata?.identifier, primerTitle].filter(Boolean).join(" – ");
  const drawerKey = drawerAliases[id] || slug;
  const primerHref = primer?.sidebar?.[drawerKey] ? `${primerPath}/${drawerKey}` : null;

  const localized = useMemo(() => {
    if (!study) {
      return { title: "", content: "", definitions: {} };
    }
    return renumberCaseStudyLocally(study.libraryTitle || study.title, study.content, study.definitions);
  }, [study]);

  const markdownContent = useMemo(() => {
    if (!localized.content) return "";
    const defs = Object.entries(localized.definitions)
      .map(([key, content]) => `[^${key}]: ${content}`)
      .join("\n\n");
    return defs ? `${localized.content}\n\n${defs}` : localized.content;
  }, [localized]);

  const titleParts = localized.title.split(/\[\^(\d+)\]/g);

  return (
    <main className="case-study-detail-page">
      <Link to="/case-studies" className="case-study-library-link">
        <LuChevronLeft aria-hidden="true" />
        Case Study Library
      </Link>
      <article className="case-study-detail-content" aria-busy={!study && !error}>
        {study ? (
          <>
            <header className="case-study-detail-header">
              <h1>
                {titleParts.map((part, index) => {
                  if (index % 2 === 0) return part;
                  const firstTitleReference = titleParts.findIndex((value, position) => position % 2 === 1 && value === part) === index;
                  const hasBodyReference = localized.content.includes(`[^${part}]`);
                  return (
                    <sup key={index}>
                      <a
                        id={firstTitleReference && !hasBodyReference ? `user-content-fnref-${part}` : undefined}
                        href={`#user-content-fn-${part}`}
                        aria-label={`Source ${part}`}
                      >
                        {part}
                      </a>
                    </sup>
                  );
                })}
              </h1>
              <div className="case-study-detail-links">
                <span className="case-study-module-tag">
                  <SectionIcon sectionId={sectionId} size="1em" />
                  {moduleLabel}
                </span>
                {primerHref && (
                  <Link to={primerHref} className="case-study-primer-link">
                    <span>Module: {primerLabel}</span>
                    <LuChevronRight aria-hidden="true" />
                  </Link>
                )}
              </div>
            </header>

            <section className="case-study-detail-section" aria-label="Case study">
              <MarkdownRenderer
                content={markdownContent}
                sidebar={primer?.sidebar}
                sectionId={sectionId}
                subsectionId={subsectionId}
                onDrawerOpen={(term, hash = "") => navigate(`${primerPath}/${term}${hash}`)}
                onNavigation={(target) => navigate(`/${target.replace(/^\//, "")}`)}
                inlineSources
              />
            </section>
            <RelatedCaseStudies sectionId={sectionId} subsectionId={subsectionId} slug={slug} />
          </>
        ) : (
          <p role="status">{error || "Loading case study…"}</p>
        )}
      </article>
    </main>
  );
}

export default CaseStudyPage;
