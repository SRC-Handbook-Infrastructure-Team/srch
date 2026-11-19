import "../styles/CaseStudies.css";

import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Collapsible, Icon } from "@chakra-ui/react";
import { LuChevronRight } from "react-icons/lu";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import GridBackground from "../components/GridBackground";
import MarkdownRenderer from "../util/MarkdownRenderer";
import { parseCaseStudy } from "../util/caseStudyContent";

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

function renumberCaseStudyLocally(content = "", definitions = {}) {
  const order = [];
  const seen = new Set();
  for (const match of String(content).matchAll(/\[\^([^\]]+)\]/g)) {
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
  const sources = [];
  for (const key of order) {
    const nextKey = remap[key];
    const definition = String(definitions[key] || "").trim();
    nextDefinitions[nextKey] = definition;
    sources.push({ key: nextKey, content: definition });
  }

  return {
    content: rewrite(content),
    definitions: nextDefinitions,
    sources,
  };
}

function CaseStudyPage() {
  const { sectionId, subsectionId, slug } = useParams();
  const [study, setStudy] = useState(null);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("light");
  const [showSources, setShowSources] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root) return;

    const getCurrentTheme = () => root.getAttribute("data-theme") || "light";
    setTheme(getCurrentTheme());

    const observer = new MutationObserver(() => {
      setTheme(getCurrentTheme());
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const loader = findCaseStudyLoader(sectionId, subsectionId, slug);
        if (!loader) {
          throw new Error("Case study not found");
        }
        const raw = await loader();
        const id = `${sectionId}/${subsectionId}/${slug}`;
        const parsed = parseCaseStudy(raw, id);
        if (!cancelled) {
          setStudy(parsed);
          setError("");
          document.title = `${parsed.title} | SRCH`;
        }
      } catch (err) {
        if (!cancelled) {
          setStudy(null);
          setError(err?.message || "Unable to load case study");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [sectionId, subsectionId, slug]);

  const moduleLabel = MODULE_LABELS[sectionId] || prettify(sectionId || "");

  const primerHref = `/${sectionId}/${subsectionId}/${slug}`;

  const localized = useMemo(() => {
    if (!study) {
      return { content: "", definitions: {}, sources: [] };
    }
    return renumberCaseStudyLocally(study.content, study.definitions);
  }, [study]);

  const sources = localized.sources;

  const markdownContent = useMemo(() => {
    if (!localized.content) return "";
    const defs = Object.entries(localized.definitions)
      .map(([key, content]) => `[^${key}]: ${content}`)
      .join("\n\n");
    return defs ? `${localized.content}\n\n${defs}` : localized.content;
  }, [localized]);

  if (error) {
    return (
      <main className="case-study-detail-page">
        <section className="case-study-detail-content">
          <p>{error}</p>
          <Link to="/case-studies" className="case-study-primer-link">
            Back to case study library
          </Link>
        </section>
      </main>
    );
  }

  if (!study) {
    return (
      <main className="case-study-detail-page case-study-detail-page--loading">
        <section className="case-study-detail-content">
          <p>Loading case study…</p>
        </section>
      </main>
    );
  }

  return (
    <>
      <div className="shared-grid case-study-detail-grid">
        <GridBackground
          height="600px"
          theme={theme}
          title={study.title}
        />
      </div>

      <main className="case-study-detail-page">
        <section className="case-study-detail-content">
          <header className="case-study-detail-header">
            {moduleLabel ? (
              <span className="case-study-module-tag">{moduleLabel}</span>
            ) : (
              <span />
            )}
            <div className="case-study-detail-links">
              <Link to={primerHref} className="case-study-primer-link">
                View in primer context
              </Link>
              <Link to="/case-studies" className="case-study-primer-link">
                Back to case study library
              </Link>
            </div>
          </header>

          {sources.length > 0 ? (
            <section
              className="footnotes case-study-sources-section"
              aria-label="Sources"
            >
              <button
                type="button"
                className="footnotes-toggle"
                onClick={() => setShowSources((prev) => !prev)}
                aria-expanded={showSources}
                aria-controls="case-study-sources-list"
              >
                <span
                  className={`footnotes-caret${showSources ? " open" : ""}`}
                >
                  <Icon as={LuChevronRight} boxSize="0.9em" />
                </span>
                Sources
              </button>
              <Collapsible.Root open={showSources}>
                <Collapsible.Content>
                  <ol
                    id="case-study-sources-list"
                    className="case-study-sources-list"
                  >
                    {sources.map((source) => (
                      <li key={source.key}>
                        <span className="case-study-source-num">
                          {source.key}
                        </span>
                        <span className="case-study-source-body">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {source.content}
                          </ReactMarkdown>
                        </span>
                      </li>
                    ))}
                  </ol>
                </Collapsible.Content>
              </Collapsible.Root>
            </section>
          ) : null}

          <section className="case-study-detail-section" aria-label="Case study">
            <MarkdownRenderer
              content={markdownContent}
              sidebar={{}}
              sectionId={sectionId}
              subsectionId={subsectionId}
              onDrawerOpen={() => {}}
              onNavigation={() => {}}
              includeReferences={false}
            />
          </section>
        </section>
      </main>
    </>
  );
}

export default CaseStudyPage;
