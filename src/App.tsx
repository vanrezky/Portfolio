import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Download,
  Menu,
  X,
  Plus,
  Globe2,
  HeartPulse,
} from "lucide-react";
import career from "./career.json";
import { gallery, projects } from "./projects";

const email = "mailto:vanrezkysadewa88@gmail.com";
const linkedin = "https://www.linkedin.com/in/vanrezky/";

const cv = (
  <a className="pill" download href="/Van-Rezky-Nababan.pdf">
    Download CV <Download size={17} />
  </a>
);

export default function App() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[selected];
  const [photo, setPhoto] = useState(gallery[0]);
  const viewer = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <main id="top">
      <header
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <a className="brand" href="#top">
          VAN<span>.</span>
        </a>

        <a className="pill" href={email}>
          Let's talk <ArrowUpRight size={18} />
        </a>
        <button
          className="toggle"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          onClick={() => setOpen(false)}
        >
          {["Work", "About", "Experience", "Contact"].map((label) => (
            <a key={label} href={"#" + label.toLowerCase()}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <div className="hero">
        <svg
          className="portrait"
          viewBox="0 0 800 800"
          role="img"
          aria-label="Van Rezky Nababan"
        >
          <defs>
            <linearGradient id="glow" x2="55%" y2="90%">
              <stop stopColor="#ff7347" />
              <stop offset="1" stopColor="#202020" />
            </linearGradient>
            {/* Silhouette follows the original 800 × 800 portrait. */}
            <clipPath id="silhouette">
              <path d="M0 800V668 L176 595 Q219 562 246 522 L273 496 L272 460 Q252 425 247 393 Q220 400 222 368 Q210 328 218 298 Q221 278 236 284 L218 235 L202 212 Q217 96 321 51 Q389 22 416 63 Q449 17 521 65 Q559 88 585 145 Q628 204 581 264 L564 298 Q580 291 580 311 L576 358 L566 383 Q571 410 546 409 Q534 453 497 490 L491 530 Q507 553 508 570 L525 593 L561 614 Q690 666 747 685 Q783 698 795 800Z" />
            </clipPath>
          </defs>
          <circle cx="400" cy="339" r="338" fill="url(#glow)" />
          <image
            href="/portrait.png"
            width="800"
            height="800"
            clipPath="url(#silhouette)"
          />
        </svg>
        <div className="intro">
          <div className="label">
            <i /> Backend Engineer
          </div>
          <p>
            <strong>Building</strong> systems
            <br />
            that power
            <br />
            real products
          </p>
        </div>
        <h1>
          <svg
            viewBox="-4 0 1008 136"
            role="img"
            aria-label="Van Rezky Nababan"
          >
            <text
              x="0"
              y="128"
              fontSize="146"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="white"
            >
              VAN REZKY NABABAN
            </text>
          </svg>
        </h1>
        <a href="#work" className="seal">
          View work
        </a>
      </div>
      <section id="work">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="grid">
          {projects.map(
            (
              {
                name,
                category,
                title,
                image,
                alt,
                color,
                storefront,
                migration,
              },
              index,
            ) => {
              return (
                <button
                  key={name}
                  aria-label={`View case study: ${name}`}
                  onClick={() => {
                    setSelected(index);
                    dialog.current?.showModal();
                    if (dialog.current) dialog.current.scrollTop = 0;
                  }}
                >
                  {image ? (
                    <div
                      className={
                        storefront
                          ? "shot-frame storefront"
                          : migration
                            ? "shot-frame campus"
                            : "shot-frame"
                      }
                    >
                      <img
                        className="project-shot"
                        src={image}
                        alt={alt}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="cover" style={{ background: color }}>
                      <b>{category}</b>
                      <HeartPulse strokeWidth={1.2} />
                      {name}
                    </div>
                  )}
                  <h3>
                    {image ? name : title}
                    <ArrowUpRight />
                  </h3>
                  {image && <small>{title}</small>}
                  <small className="case-link">View case study</small>
                </button>
              );
            },
          )}
        </div>
        <h2 id="gallery">
          Project gallery<span>.</span>
        </h2>
        <div className="gallery">
          {gallery.map((item) => (
            <button
              key={item.image}
              onClick={() => {
                setPhoto(item);
                viewer.current?.showModal();
              }}
            >
              <img loading="lazy" src={item.image} alt={item.alt} />
              <h3>
                {item.name}
                <ArrowUpRight />
              </h3>
            </button>
          ))}
        </div>
        <dialog className="viewer" ref={viewer} aria-labelledby="photo-title">
          <button
            className="close"
            autoFocus
            aria-label="Close gallery"
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
          <h3 id="photo-title">{photo.name}</h3>
          <img src={photo.image} alt={photo.alt} />
          <p>{photo.alt}</p>
        </dialog>
      </section>
      <dialog ref={dialog} aria-labelledby="case">
        <button
          className="close"
          autoFocus
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h3 id="case">{project.name}</h3>
        {project.url && (
          <p>
            <a
              className="pill"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              tokobudimurni.com <ArrowUpRight size={16} />
            </a>
          </p>
        )}
        {project.image && !project.storefront && (
          <img className="project-shot" src={project.image} alt={project.alt} />
        )}
        {project.screens && (
          <div className="admin-shots">
            <b>Explore the admin panel</b>
            <div className="gallery">
              {project.screens.map((item) => (
                <button
                  key={item.image}
                  onClick={() => {
                    setPhoto(item);
                    viewer.current?.showModal();
                  }}
                >
                  <img src={item.image} alt={item.alt} />
                  <h3>
                    {item.name}
                    <ArrowUpRight />
                  </h3>
                </button>
              ))}
            </div>
          </div>
        )}
        {Object.entries(project.details).map(([title, body]) => (
          <div key={title}>
            <b>{title}</b>
            <p>{body}</p>
          </div>
        ))}
        {project.storefront && (
          <details>
            <summary>
              Storefront preview <Plus />
            </summary>
            <img
              className="store-scroll"
              src={project.image}
              alt={project.alt}
            />
          </details>
        )}
        {project.migration && (
          <>
            <b>Campus data migration</b>
            <p>
              Staff can follow the import from account setup through data
              transfer, with a progress log showing which records have been
              retrieved.
            </p>
            <img
              className="project-shot"
              src={project.migration}
              alt="Four stages of the academic data import with a progress log"
            />
          </>
        )}
      </dialog>
      <section id="about">
        <h2>
          Behind the code<span>.</span>
        </h2>
        <p>
          Since 2018, I’ve built web applications for city staff, universities,
          and businesses. Today I work at Teknologia Digital Kreasi, where I
          connect services, reduce waiting times, and keep transactions running
          smoothly.
        </p>
        <div className="stats">
          <div>
            60s+ → 1–3s<small>Critical load time at Teknologia</small>
          </div>
          <div>
            70%<small>Performance improvement at MiniPack</small>
          </div>
        </div>
      </section>
      <section id="experience">
        <h2>
          Career journey<span>.</span> <small>2018 — Present</small>
        </h2>
        {career.map(([dates, company, role, city, story], i) => (
          <details key={company} open={i === 0}>
            <summary>
              <small>{dates}</small>
              <div>
                {company}
                <small>
                  {role} · {city}
                </small>
              </div>
              <Plus />
            </summary>
            <p>{story}</p>
          </details>
        ))}
      </section>
      <section id="expertise">
        <h2>
          Expertise<span>.</span>
        </h2>
        <p>
          <strong>Booking and payments</strong> I help travelers book and pay in
          one place.
        </p>
        <p>
          <strong>Performance</strong> I find and fix delays in tasks people
          repeat every day.
        </p>
        <p>
          <strong>Reporting</strong> I automate routine submissions so staff
          spend less time entering the same records twice.
        </p>
      </section>
      <section id="contact">
        <h2>
          <a href={email}>
            Let’s talk <ArrowUpRight aria-hidden="true" />
          </a>
        </h2>
        <div className="actions">
          <a href={linkedin}>
            LinkedIn <ArrowUpRight size={18} />
          </a>
          {cv}
          <a href="#top">
            Back to top <ArrowUp size={18} />
          </a>
        </div>
      </section>
      <div className="meta label">
        <div>
          <Globe2 size={17} /> Pekanbaru, Indonesia
        </div>
        <a href={linkedin}>
          LinkedIn <ArrowUpRight size={16} />
        </a>
      </div>
    </main>
  );
}
