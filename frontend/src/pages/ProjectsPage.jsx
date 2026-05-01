import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProjects, createProject } from "../services/projectsApi";
import { toastError, toastSuccess } from "../utils/toast";
import { getErrorMessage } from "../utils/httpError";
import ProjectCard from "../components/ProjectCard";
import CreateProjectModal from "../components/CreateProjectModal";
import Loader from "../components/ui/Loader";
import { Button } from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import RequireRole from "../components/auth/RequireRole";
import PageHeader from "../components/layout/PageHeader";
import "../styles/project.css";

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getProjects();
      setProjects(data.projects || []);
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    setCreating(true);
    try {
      await createProject(payload);
      toastSuccess("Project created successfully!");
      setIsModalOpen(false);
      load();
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setCreating(false);
    }
  };

  const filteredAndSortedProjects = useMemo(() => {
    let result = projects.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "date") {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [projects, search, sortBy]);

  return (
    <div className="stack projects-page">
      <PageHeader
        title="Projects"
        subtitle="Manage and collaborate on your team projects"
        actions={
          <RequireRole role="admin">
            <Button onClick={() => setIsModalOpen(true)}>+ Create New Project</Button>
          </RequireRole>
        }
      />

      <div className="page-tools">
        <div className="page-tools__grow">
          <label htmlFor="project-search" className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Search projects</label>
          <Input
            id="project-search"
            name="search"
            placeholder="Search projects by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ minWidth: 180 }}>
          <label htmlFor="project-sort" className="visually-hidden" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }}>Sort by</label>
          <Select 
            id="project-sort"
            name="sortBy"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)} 
            aria-label="Sort projects"
          >
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
          </Select>
        </div>
      </div>

      {loading ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: "200px" }}>
          <Loader />
        </div>
      ) : (
        <div className="projects-grid">
          {filteredAndSortedProjects.length > 0 ? (
            filteredAndSortedProjects.map((p) => (
              <ProjectCard
                key={p._id}
                project={p}
                onViewDetails={(id) => navigate(`/projects/${id}`)}
              />
            ))
          ) : (
            <div className="empty-state">
              <strong>No projects found.</strong>
              <div style={{ marginTop: 6 }}>Try adjusting your search, or create a new project.</div>
            </div>
          )}
        </div>
      )}

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreate}
        loading={creating}
      />
    </div>
  );
}
