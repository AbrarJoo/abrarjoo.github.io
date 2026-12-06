import { BiLogoGithub, BiLogoLinkedin } from "react-icons/bi";
import { SiLeetcode } from "react-icons/si";
import image from "../assets/images/image.jpeg";

const socials = [
  { label: "GitHub", href: "https://github.com/AbrarJoo", Icon: BiLogoGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abrar-arsheed-joo-502849313",
    Icon: BiLogoLinkedin,
  },
  // TODO: replace YOUR_USERNAME with your real LeetCode username
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/YOUR_USERNAME/",
    Icon: SiLeetcode,
  },
];

const Home = () => {
  return (
    <div
      id="home"
      className="flex min-h-screen w-full scroll-mt-20 items-center justify-center md:scroll-mt-0"
    >
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        <img
          src={image}
          alt="Portrait of Abrar Arsheed Joo"
          className="w-62.5 rounded-full sm:w-75"
        />

        <div className="space-y-1 sm:space-y-3">
          <h1 className="bg-linear-to-r from-teal-400 to-teal-600 bg-clip-text text-4xl font-semibold text-transparent md:text-5xl lg:text-6xl">
            Abrar Arsheed Joo
          </h1>

          <h3 className="bg-linear-to-r from-teal-400 to-teal-600 bg-clip-text text-xl font-semibold text-transparent md:text-2xl lg:text-3xl">
            Software Developer
          </h3>

          <p className="max-w-125 text-sm text-gray-500">
            I’m Abrar Arsheed, a BSc Computer Science student at IUST Kashmir,
            based in Srinagar, Kashmir, India.
          </p>

          <div className="flex items-center justify-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon className="h-10 w-10 cursor-pointer rounded-full border-2 border-transparent bg-teal-600 p-2 text-white transition-all duration-200 hover:scale-110 hover:border-teal-600 hover:bg-white hover:text-teal-600 md:h-12 md:w-12" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
