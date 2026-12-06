import {
  BiEnvelope,
  BiPhone,
  BiLogoGithub,
  BiLogoLinkedin,
} from "react-icons/bi";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:log42241@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div
      id="Contact"
      className="flex min-h-screen w-full scroll-mt-20 flex-col items-center justify-center gap-12 p-8 md:scroll-mt-0 md:p-16"
    >
      <h1 className="text-center text-5xl font-light md:text-6xl">
        Get in <span className="text-teal-500">Touch</span>
      </h1>

      <p className="max-w-xl text-center text-gray-400">
        Have a question, an opportunity, or just want to connect? Feel free to
        reach out. I'd be happy to hear from you.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-6 rounded-lg border border-gray-700 bg-gray-900 p-6 md:max-w-lg"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm text-gray-300">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
            className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-teal-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm text-gray-300">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
            className="rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-teal-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm text-gray-300">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message..."
            required
            className="resize-none rounded-lg border border-gray-700 bg-gray-800 p-3 text-white outline-none transition focus:border-teal-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-teal-600 py-3 font-semibold text-white transition hover:bg-teal-500"
        >
          Send Message
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-6 text-gray-400">
        <a
          href="mailto:log42241@gmail.com"
          className="flex items-center gap-2 transition hover:text-teal-400"
        >
          <BiEnvelope size={22} />
          Email
        </a>

        <a
          href="https://wa.me/919149875123"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition hover:text-teal-400"
        >
          <BiPhone size={22} />
          WhatsApp
        </a>

        <a
          href="https://github.com/AbrarJoo"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition hover:text-teal-400"
        >
          <BiLogoGithub size={22} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/abrar-arsheed-joo-502849313"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition hover:text-teal-400"
        >
          <BiLogoLinkedin size={22} />
          LinkedIn
        </a>
      </div>
    </div>
  );
};

export default Contact;
