import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description) return;

    onAddProject(title, description);

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Add Project</h2>

      <label>Title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Project title"
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Project description"
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default ProjectForm;
