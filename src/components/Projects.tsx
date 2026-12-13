import ProjectComponent from "./Project";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="md:container md:mx-auto">
        <div className="px-4 py-6 md:py-10 md:px-0">
          <h2 className="text-center md:text-left mb-4">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectComponent project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
