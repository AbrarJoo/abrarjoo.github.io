
import {
  BiBook,
  BiCodeAlt,
  BiLaptop,
  BiTerminal,
  BiLogoCss3,
} from "react-icons/bi";

import { FaGraduationCap } from "react-icons/fa";

import {
  SiJavascript,
  SiPython,
  SiC,
  // SiCplusplus,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiGit,
  SiGithub,
  SiLinux,
} from "react-icons/si";

const Skills = () => {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <BiCodeAlt />,
      skills: [
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "Python", icon: <SiPython /> },
        { name: "C", icon: <SiC /> },
        // { name: "C++", icon: <SiCplusplus /> },
      ],
    },
    {
      title: "Frontend Development",
      icon: <BiLaptop />,
      skills: [
        { name: "HTML5", icon: <SiHtml5 /> },
        { name: "CSS3", icon: <BiLogoCss3 /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        { name: "React", icon: <SiReact /> },
      ],
    },
    {
      title: "Tools & Systems",
      icon: <BiTerminal />,
      skills: [
        { name: "Git", icon: <SiGit /> },
        { name: "GitHub", icon: <SiGithub /> },
        { name: "VS Code", icon: <BiCodeAlt /> },
        { name: "Linux", icon: <SiLinux /> },
      ],
    },
  ];

  const certifications = [
    {
      name: "Python",
      url: "https://www.freecodecamp.org/certification/abrar-arsheed/python-v9",
    },
    {
      name: "Responsive Web Design",
      url: "https://www.freecodecamp.org/certification/abrar-arsheed/responsive-web-design-v9",
    },
    {
      name: "JavaScript",
      url: "https://www.freecodecamp.org/certification/abrar-arsheed/javascript-v9",
    },
  ];

  return (
    <div
      id="About"
      className="flex min-h-screen w-full scroll-mt-20 flex-col items-center justify-center gap-12 px-5 py-20 md:scroll-mt-0"
    >
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-4xl font-semibold md:text-5xl ">
          Education <span className="text-teal-500">& Skills</span>
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          My academic background and technical skill set.
        </p>
      </div>

      <div className="grid w-full max-w-5xl gap-8 md:grid-cols-2">
        {/* Education Card */}
        <div className="rounded-2xl border border-gray-700 bg-gray-900 p-6 transition-all duration-300 hover:border-teal-500">
          <div className="mb-6 flex items-center gap-3">
            <FaGraduationCap className="text-3xl text-teal-500" />
            <h3 className="text-white text-2xl font-semibold">Education</h3>
          </div>

          <div className="space-y-4 border-l-2 border-teal-500 pl-5">
            <div>
              <h4 className="text-lg font-semibold text-white">
                BSc Computer Science
              </h4>

              <p className="mt-1 text-teal-400">
                Islamic University of Science and Technology
              </p>

              <p className="mt-2 text-sm text-gray-400">
                IUST Kashmir
              </p>

              <p className="mt-3 text-sm text-gray-500">
                2025 – Expected 2028
              </p>

              <span className="mt-3 inline-block rounded-full bg-teal-500/10 px-3 py-1 text-xs text-teal-400">
                Currently Pursuing
              </span>
            </div>
          </div>
        </div>

        {/* Skills Card */}
        <div className="rounded-2xl border border-gray-700 bg-gray-900 p-6 transition-all duration-300 hover:border-teal-500">
          <div className="mb-6 flex items-center gap-3">
            <BiBook className="text-3xl text-teal-500" />
            <h3 className="text-2xl font-semibold text-white">Technical Skills</h3>
          </div>

          <div className="space-y-6">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 flex items-center gap-2 font-medium text-teal-400">
                  <span className="text-xl">{group.icon}</span>
                  {group.title}
                </h4>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-300 transition-all duration-200 hover:scale-105 hover:border-teal-500 hover:text-teal-400"
                    >
                      <span className="text-lg">{skill.icon}</span>
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="w-full max-w-5xl">
        <h3 className="mb-6 text-center text-2xl font-semibold">
          Certifications <span className="text-teal-500">& Achievements</span>
        </h3>

        <div className="grid gap-4 sm:grid-cols-3">
          {certifications.map((cert) => (
            <a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-gray-700 bg-gray-900 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-teal-500"
            >
              <h4 className="font-semibold text-white">{cert.name}</h4>

              <p className="mt-2 text-sm text-teal-400">
                View Certificate →
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
