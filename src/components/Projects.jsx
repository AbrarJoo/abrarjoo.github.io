import photoEditor from "../assets/images/Phtoto.png";
import snakeGame from "../assets/images/Snake.png";
import kanbanBoard from "../assets/images/KanBan.png";
import notesApp from "../assets/images/notesAPP.png";
import linuxToolkit from "../assets/images/linux.jpg";
import { BiLogoGithub, BiLinkExternal } from "react-icons/bi";

const Projects = () => {
  const projects = [
    {
      image: photoEditor,
      title: "Photo Editor",
      description:
        "A browser-based photo editor with adjustable filters, image effects, and download functionality.",
      tech: "HTML • CSS • JavaScript",
      github: "https://github.com/AbrarJoo/photo-editor",
      demo: "https://AbrarJoo.github.io/photo-editor/",
    },
    {
      image: snakeGame,
      title: "Snake Game",
      description:
        "A classic Snake game featuring score tracking and a high score saved using localStorage.",
      tech: "HTML • CSS • JavaScript",
      github: "https://github.com/AbrarJoo/Snake-Game",
      demo: "https://AbrarJoo.github.io/Snake-Game/",
    },
    {
      image: kanbanBoard,
      title: "Kanban Board",
      description:
        "A task management application to organize tasks into To Do, In Progress, and Done columns.",
      tech: "HTML • CSS • JavaScript",
      github: "https://github.com/AbrarJoo/Kanban-Board",
      demo: "https://AbrarJoo.github.io/Kanban-Board/",
    },
    {
      image: notesApp,
      title: "React Notes App",
      description:
        "A simple notes application built with React to create and manage notes.",
      tech: "React • Tailwind CSS",
      github: "https://github.com/AbrarJoo/NotesAPP",
      demo: "https://AbrarJoo.github.io/NotesAPP/",
    },
    {
      image: linuxToolkit,
      title: "Linux Toolkit",
      description:
        "A collection of Linux learning notes, commands, and Bash scripting practice.",
      tech: "Linux • Bash",
      github: "https://github.com/AbrarJoo/linux-journey",
      demo: null,
    },
  ];

  return (
    <div
      id="Projects"
      className="flex min-h-screen w-full scroll-mt-20 flex-col items-center justify-center gap-20 p-10 md:scroll-mt-0 md:p-16 xl:px-32"
    >
      <h1 className="text-center text-5xl font-light">
        My <span className="text-teal-500">Projects</span>
      </h1>

      <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className="space-y-4 rounded-lg border-2 border-teal-500 px-8 py-10 text-left transition-all duration-200 hover:scale-105 hover:bg-teal-50/5"
          >
            {/* Screenshot placeholder */}
            <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg bg-gray-800 text-gray-400">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading="lazy"
                className="h-full w-full rounded-lg object-cover"
              />
            </div>

            <h2 className="text-2xl font-semibold">{project.title}</h2>

            <p className="text-sm leading-6 text-gray-400">
              {project.description}
            </p>

            <p className="text-sm font-medium text-teal-400">{project.tech}</p>

            <div className="flex gap-5 pt-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-teal-400"
              >
                <BiLogoGithub size={22} />
                GitHub
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-teal-400"
                >
                  <BiLinkExternal size={22} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
