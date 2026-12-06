import { BiLogoGithub, BiLogoLinkedin } from "react-icons/bi";
import image from "../assets/images/image.jpeg";
import { SiLeetcode } from "react-icons/si";

const Home = () => {
  return (
    <div
      id="home"
      className="flex min-h-screen w-full items-center justify-center "
    >
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        <img src={image} alt="image" className="w-62.5 sm:w-75 rounded-full " />

        <div className="space-y-1 sm:space-y-3">
          <h1 className="bg-linear-to-r from-teal-400 to-teal-600 bg-clip-text text-4xl font-semibold text-transparent md:text-5xl lg:text-6xl ">
            Abrar Arsheed Joo
          </h1>

          <h3 className="bg-linear-to-r from-teal-400 to-teal-600 bg-clip-text text-xl font-semibold text-transparent md:text-2xl lg:text-3xl ">
            Software Developer
          </h3>

          <p className="max-w-125 text-sm text-gray-500">
            I’m Abrar Arsheed, a BSc Computer Science student at IUST Kashmir,
            based in Srinagar, Kashmir, India.
          </p>

          <div className="flex gap-3 items-center justify-center">
            <BiLogoGithub className="h-10 w-10 cursor-pointer rounded-full border-transparent border-2 bg-teal-600 p-2 text-white transition-all duration-200 hover:scale-110 hover:border-teal-600 hover:bg-white hover:text-teal-600 md:h-12 md:w-12" />

            <BiLogoLinkedin className="h-10 w-10 cursor-pointer rounded-full border-transparent border-2 bg-teal-600 p-2 text-white transition-all duration-200 hover:scale-110 hover:border-teal-600 hover:bg-white hover:text-teal-600 md:h-12 md:w-12" />

            <SiLeetcode className="h-10 w-10 cursor-pointer rounded-full border-transparent border-2 bg-teal-600 p-2 text-white transition-all duration-200 hover:scale-110 hover:border-teal-600 hover:bg-white hover:text-teal-600 md:h-12 md:w-12" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
