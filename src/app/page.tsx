import Header from "@/components/Header";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="relative min-h-[90vh] bg-white flex items-center justify-center px-4 text-center pb-24 md:pb-0">
          <div className="-translate-y-10 sm:-translate-y-12">
            <h1 className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[13rem] font-bold text-black leading-none">AHMED</h1>
            <p className="mt-6 text-xs sm:text-base md:text-xl font-light tracking-[0.2em] sm:tracking-[0.28em] text-gray-500">
              I design and build products that
            </p>
            <p className="mt-4 text-xl sm:text-3xl md:text-4xl font-medium italic text-black">
              deliver real impact.
            </p>
          </div>

          <div className="absolute bottom-8 left-0 right-0 px-6 sm:px-10 md:px-16">
            <div className="flex flex-row items-end justify-between gap-4 md:gap-0">
              <div className="flex flex-col items-center text-center">
                <svg className="h-4 w-4 text-black mb-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 22C16 17.8 19 14.3 19 10.5C19 6.36 15.64 3 11.5 3C7.36 3 4 6.36 4 10.5C4 14.3 7 17.8 11 22H12Z" stroke="currentColor" strokeWidth="1.8"/>
                  <circle cx="11.5" cy="10.5" r="2.3" stroke="currentColor" strokeWidth="1.8"/>
                </svg>
                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-gray-500 leading-relaxed">
                  BASED IN
                  <br />
                  CAIRO, EGYPT
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <svg className="h-4 w-4 text-black mb-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M8 8L4 12L8 16M16 8L20 12L16 16M13.5 6L10.5 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-gray-500 leading-relaxed">
                  FULL-STACK WEB DEVELOPER
                  <br />
                  &amp; UI/UX DESIGNER
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="min-h-[85vh] bg-white flex items-center px-6 sm:px-10 md:px-16 py-20">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-12 md:grid-cols-2">
            <div className="fade-in-up">
              <h2 className="text-4xl sm:text-5xl font-bold text-black">About Me</h2>

              <div className="soft-glow mt-6 w-fit overflow-hidden rounded-3xl border border-gray-200 bg-white p-2 md:hidden">
                <Image
                  src="/ana.jpg"
                  alt="Ahmed Abdelaziz"
                  width={520}
                  height={620}
                  className="h-auto w-full max-w-[420px] rounded-2xl object-cover"
                  priority
                />
              </div>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-700">
                I am Ahmed Abdelaziz, a full-stack web developer and UI/UX designer focused on building products that feel clean,
                intuitive, and meaningful. I enjoy turning ideas into real digital experiences that are easy to use and visually clear.
              </p>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
                My workflow starts with understanding the real problem, then moving through structured design decisions and practical
                implementation. I care about performance, scalability, and creating interfaces that users can trust from the first interaction.
              </p>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700">
                I keep improving by learning modern tools and experimenting with better frontend and backend patterns. My goal is always
                to deliver products that are simple, polished, and built to create real impact.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#portfolio"
                  className="soft-glow rounded-full border border-black bg-white px-6 py-2.5 text-sm font-medium text-black"
                >
                  Portfolio
                </a>
                <a
                  href="#"
                  className="soft-glow rounded-full border border-black bg-white px-6 py-2.5 text-sm font-medium text-black"
                >
                  CV
                </a>
              </div>
            </div>

            <div className="fade-in-up hidden md:flex justify-end">
              <div className="soft-glow mt-2 w-fit overflow-hidden rounded-3xl border border-gray-200 bg-white p-2">
                <Image
                  src="/ana.jpg"
                  alt="Ahmed Abdelaziz"
                  width={520}
                  height={620}
                  className="h-auto w-full max-w-[420px] rounded-2xl object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
        <section id="portfolio" className="min-h-[100vh] bg-white px-6 sm:px-10 md:px-16 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-black uppercase">Portfolio</h2>
            <p className="mt-4 text-sm sm:text-base italic text-gray-500">
              A curated selection of projects that reflects how I blend design thinking with practical execution to create meaningful digital products.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.slug} className="soft-glow overflow-hidden rounded-2xl border border-gray-200 bg-white">
                  <div className="h-48 w-full overflow-hidden border-b border-gray-200 bg-white p-3">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={500}
                        height={320}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    ) : (
                      <div className="h-full w-full rounded-xl bg-white" />
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-black">{project.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{project.shortDescription}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.12em] text-gray-500">{project.category}</p>

                    {project.projectUrl !== "#" ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex rounded-full border border-black px-4 py-2 text-sm font-medium text-black"
                      >
                        View Project
                      </a>
                    ) : (
                      <span className="mt-5 inline-flex rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-400">
                        View Project
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="min-h-[90vh] bg-white px-6 sm:px-10 md:px-16 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-black uppercase">Contact</h2>
            <p className="mt-4 text-sm sm:text-base italic text-gray-500">
              Let’s discuss your next project, collaboration, or idea. I’m always open to meaningful work.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <form className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-black">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-black">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block text-sm font-medium text-black">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Project inquiry"
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-black">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Tell me about your project..."
                      className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex rounded-full border border-black bg-white px-6 py-2.5 text-sm font-medium text-black hover:bg-gray-50"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              <aside className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-base font-semibold text-black">Socials</h3>
                <p className="mt-2 text-sm text-gray-500">Find me on social platforms.</p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a href="https://www.facebook.com/ahmed.abdelaziz.460427/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 text-black hover:bg-gray-50">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13.5 21v-8.1h2.7l.4-3.1h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.1H8v3.1h2.2V21h3.3z" />
                    </svg>
                  </a>

                  <a href="https://www.instagram.com/vhmed.vbdelvziz/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 text-black hover:bg-gray-50">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
                    </svg>
                  </a>

                  <a href="https://www.linkedin.com/in/vhmedvbdelvzizz" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 text-black hover:bg-gray-50">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.9 8.7a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 9.9h3.1V19H5.3V9.9Zm5 0h3v1.2h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7V19h-3.1v-4.2c0-1 0-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.2V19h-3.1V9.9Z" />
                    </svg>
                  </a>

                  <a href="https://www.youtube.com/@vhmedvbdelvziz" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex h-11 items-center justify-center rounded-xl border border-gray-200 text-black hover:bg-gray-50">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="2.5" y="6.2" width="19" height="11.6" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M10 9.6L15.2 12L10 14.4V9.6Z" fill="currentColor" />
                    </svg>
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <footer className="border-t border-gray-200 py-6 text-center">
          <p className="text-sm text-gray-500">
            Copyright © 2026 Ahmed Abdelaziz. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  );
}

