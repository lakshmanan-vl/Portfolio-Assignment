export default function Projects() {
  const projects = [
    "E-commerce Website",
    "Weather App",
    "Personal Portfolio",
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      {projects.map((project) => (
        <div className="card" key={project}>
          {project}
        </div>
      ))}
    </section>
  );
}
