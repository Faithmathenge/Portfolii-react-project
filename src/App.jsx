import { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project 1",
      description: "Description of the project",
    },
    {
      id: 2,
      title: "Project 2",
      description: "Description of the project",
    },
    {
      id: 3,
      title: "Project 3",
      description: "Description of the project",
    },
  ]);

  const [search, setSearch] = useState("");

  const addProject = (title, description) => {
    const newProject = {
      id: Date.now(),
      title,
      description,
    };

    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app">
      <h1>Personal Project Showcase App</h1>

      <ProjectForm onAddProject={addProject} />

      <SearchBar search={search} setSearch={setSearch} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;
