//case study javascript file
import "../styles/CaseStudies.css";
import "../styles/SearchBar.css";

import { useMemo, useRef, useState } from "react";
import { Box, IconButton, Input } from "@chakra-ui/react";
import { LuSearch, LuX } from "react-icons/lu";

import CaseStudyCard from "../components/CaseStudyCard";
import { useCaseStudies } from "../util/useCaseStudies";

function CaseStudies() {
  const caseStudies = useCaseStudies();
  const [selectedModule, setSelectedModule] =
    useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  const filters = [
    {
      id: "all",
      label: "All",
    },
    {
      id: "privacy",
      label: "Privacy",
    },
    {
      id: "accessibility",
      label: "Accessibility",
    },
    {
      id: "automatedDecisionMaking",
      label: "Automated Decision Making",
    },
  ];

  const moduleStudies = useMemo(() => {
    if (selectedModule === "all") {
      return caseStudies;
    }

    return caseStudies.filter(
      (study) =>
        study.sectionId === selectedModule,
    );
  }, [caseStudies, selectedModule]);

  const filteredStudies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return moduleStudies;

    return moduleStudies.filter((study) => {
      const haystack = [
        study.title,
        study.description,
        study.sectionId,
        study.subsectionId,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [moduleStudies, searchQuery]);

  return (
    <main className="case-study-library-page">
      <section className="case-study-library-content">
        <Box
          className="case-study-library-search searchbar-container"
          onClick={() => searchInputRef.current?.focus()}
        >
          <IconButton
            aria-label="Search case studies"
            className="searchbar-toggle-button toggle-button"
            onClick={() => searchInputRef.current?.focus()}
          >
            <LuSearch size="1em" />
          </IconButton>
          <Box className="searchbar-input-container">
            <Input
              ref={searchInputRef}
              className="searchbar-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic..."
              aria-label="Search case studies by topic"
            />
            {searchQuery ? (
              <IconButton
                aria-label="Clear search"
                className="searchbar-toggle-button toggle-button case-study-library-search-clear"
                onClick={() => setSearchQuery("")}
              >
                <LuX size="0.8em" />
              </IconButton>
            ) : null}
          </Box>
        </Box>

        <div className="case-study-filters">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={
                selectedModule === filter.id
                  ? "generic-button active"
                  : "generic-button"
              }
              onClick={() =>
                setSelectedModule(filter.id)
              }
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p className="case-study-library-count">
          showing {filteredStudies.length} of{" "}
          {caseStudies.length} available case studies
        </p>

        <div className="case-study-grid">
          {filteredStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default CaseStudies;
