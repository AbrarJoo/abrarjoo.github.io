import {
  BiBookOpen,
  BiCode,
  BiHome,
  BiMailSend,
  BiRightArrowAlt,
} from "react-icons/bi";

const links = [
  { label: "Home", id: "home", Icon: BiHome },
  { label: "About", id: "About", Icon: BiBookOpen },
  { label: "Projects", id: "Projects", Icon: BiCode },
  { label: "Contact", id: "Contact", Icon: BiMailSend },
];

const HeaderLeft = () => {
  return (
    <div className="md:flex-1">
      {/* Desktop sidebar */}
      <nav className="top-0 hidden min-h-screen items-center bg-teal-600 text-white md:sticky md:flex">
        <ul className="flex flex-col gap-10">
          {links.map(({ label, id }) => (
            <li key={id} className="group font-medium sm:text-lg md:text-xl xl:text-3xl">
              <a
                href={`#${id}`}
                className="flex items-center justify-start transition-all duration-200"
              >
                <BiRightArrowAlt className="-translate-x-5 text-4xl opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                <span className="transition-all duration-200 group-hover:translate-x-3">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile top bar */}
      <nav className="fixed left-0 right-0 top-0 z-10 flex justify-evenly bg-teal-600 p-5 text-white md:hidden">
        {links.map(({ label, id, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex flex-col items-center justify-center"
          >
            <Icon className="text-2xl" />
            <span className="text-xs">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default HeaderLeft;
