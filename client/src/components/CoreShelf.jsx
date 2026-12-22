import React, { useRef, useState } from 'react';
import './CoreShelf.css';

// Edit freely. Each shelf is a layer; each book opens a detail card.
// book: n = label, d = description, topics = chips, star = most important on that layer,
//       project = (optional) project where this book is used.
const SHELVES = [
  {
    "id": "lang",
    "tag": "LAYER 01",
    "hand": "languages",
    "title": "Languages",
    "color": "#5271ff",
    "deco": "plant",
    "project": "YOLOv8 Edge Drone Detection System",
    "key": "Python",
    "books": [
      {
        "n": "C",
        "d": "Where it all started: memory, pointers and how programs really run.",
        "topics": [
          "Pointers & memory",
          "Structures",
          "Functions & recursion",
          "File handling"
        ]
      },
      {
        "n": "C++",
        "d": "Object-oriented problem solving with the STL and a performance mindset.",
        "topics": [
          "Classes & OOP",
          "STL",
          "Problem solving"
        ]
      },
      {
        "n": "Python",
        "star": true,
        "d": "My main language: machine learning, computer vision, automation and backend scripts.",
        "topics": [
          "OpenCV & vision",
          "Flask",
          "Automation",
          "NumPy & Pandas"
        ],
        "project": "YOLOv8 Edge Drone Detection System"
      },
      {
        "n": "JavaScript",
        "d": "The web end to end: interactive front ends and Node.js back ends.",
        "topics": [
          "React",
          "Node.js",
          "Express.js",
          "Socket.io"
        ],
        "project": "Real-Time Chat Application"
      }
    ]
  },
  {
    "id": "cs",
    "tag": "LAYER 02",
    "hand": "cs fundamentals",
    "title": "CS Fundamentals",
    "color": "#8b5cf6",
    "deco": null,
    "project": "Multi-Threaded Site Crawler (MeitY)",
    "key": "Linux",
    "books": [
      {
        "n": "DSA",
        "d": "From arrays to graphs: picking the right structure and reasoning about complexity.",
        "topics": [
          "Arrays & strings",
          "Linked lists",
          "Stacks & queues",
          "Trees & graphs",
          "Sorting & searching",
          "Complexity"
        ]
      },
      {
        "n": "OOPs",
        "d": "Modelling software as objects so big codebases stay modular and easy to extend.",
        "topics": [
          "Classes & objects",
          "Encapsulation",
          "Inheritance",
          "Polymorphism",
          "Abstraction"
        ]
      },
      {
        "n": "Computer Networks",
        "d": "How machines talk to each other: layers, protocols, IP addressing and troubleshooting.",
        "topics": [
          "OSI & TCP/IP",
          "HTTP",
          "IP & networking",
          "Sockets",
          "Troubleshooting"
        ],
        "project": "Real-Time Chat Application"
      },
      {
        "n": "Operating Systems",
        "d": "What runs under every program: processes, threads, scheduling and memory.",
        "topics": [
          "Processes & threads",
          "Scheduling",
          "Memory management",
          "Multithreading"
        ],
        "project": "Multi-Threaded Site Crawler (MeitY)"
      },
      {
        "n": "Linux",
        "star": true,
        "d": "My daily driver on edge devices: the command line, SSH and serial ports.",
        "topics": [
          "Linux CLI",
          "SSH",
          "Process management",
          "Serial communication",
          "Raspberry Pi"
        ],
        "project": "YOLOv8 Edge Drone Detection System"
      },
      {
        "n": "Windows",
        "d": "A comfortable development setup on Windows, with Git and desktop automation.",
        "topics": [
          "Dev environment",
          "Git & GitHub",
          "Task & process management",
          "Automation"
        ]
      }
    ]
  },
  {
    "id": "db",
    "tag": "LAYER 03",
    "hand": "databases",
    "title": "Databases",
    "color": "#0f9d8a",
    "deco": "ball",
    "project": "Real-Time Chat Application",
    "key": "MongoDB",
    "books": [
      {
        "n": "DBMS",
        "d": "Core knowledge: how data is modelled, stored and kept consistent.",
        "topics": [
          "ER modelling",
          "Keys & relations",
          "Normalization",
          "Transactions & ACID",
          "Indexing"
        ]
      },
      {
        "n": "SQL",
        "d": "Querying relational data with MySQL.",
        "topics": [
          "MySQL",
          "Joins",
          "Aggregations",
          "Schema design"
        ]
      },
      {
        "n": "MongoDB",
        "star": true,
        "d": "The document database behind my chat app, work manager and crawler.",
        "topics": [
          "Collections & documents",
          "CRUD",
          "Schema design",
          "Storing crawl metadata"
        ],
        "project": "Multi-Threaded Site Crawler (MeitY)"
      }
    ]
  },
  {
    "id": "lib",
    "tag": "LAYER 04",
    "hand": "python & ml libraries",
    "title": "Python & ML Libraries",
    "color": "#ff6b35",
    "deco": null,
    "project": "Eye Tracker Virtual Keyboard & Mouse",
    "key": "OpenCV",
    "books": [
      {
        "n": "OpenCV",
        "star": true,
        "d": "Image and video processing behind every one of my vision projects.",
        "topics": [
          "Video capture",
          "Image processing",
          "Detection pipelines"
        ],
        "project": "Proctoring system for Online Exams"
      },
      {
        "n": "MediaPipe",
        "d": "Face and landmark tracking, used to follow eye and face movement.",
        "topics": [
          "Face landmarks",
          "Eye tracking",
          "Real-time tracking"
        ],
        "project": "Eye Tracker Virtual Keyboard & Mouse"
      },
      {
        "n": "NumPy",
        "d": "Fast array maths underneath most of the Python data and vision stack.",
        "topics": [
          "Arrays",
          "Vector maths",
          "Broadcasting"
        ]
      },
      {
        "n": "Pandas",
        "d": "Cleaning and shaping tabular data for analysis.",
        "topics": [
          "DataFrames",
          "Cleaning",
          "Aggregation"
        ]
      },
      {
        "n": "YOLOv8",
        "d": "Real-time object detection, optimized for edge hardware.",
        "topics": [
          "Object detection",
          "Model quantization",
          "Edge inference"
        ],
        "project": "YOLOv8 Edge Drone Detection System"
      },
      {
        "n": "PyAutoGUI",
        "d": "Controls the mouse and keyboard from code, which turns eye movement into a virtual mouse and keyboard.",
        "topics": [
          "Mouse control",
          "Keyboard control",
          "Desktop automation"
        ],
        "project": "Eye Tracker Virtual Keyboard & Mouse"
      }
    ]
  },
  {
    "id": "host",
    "tag": "LAYER 05",
    "hand": "hosting & deployment",
    "title": "Hosting & Deployment",
    "color": "#f59e0b",
    "deco": "chai",
    "project": "IIT Guwahati CoRE Lab Website",
    "key": "Vercel",
    "books": [
      {
        "n": "Vercel",
        "star": true,
        "d": "Shipping front ends fast, with preview links and automatic deploys.",
        "topics": [
          "Front-end deploys",
          "Preview builds",
          "Custom domains"
        ],
        "project": "IIT Guwahati CoRE Lab Website"
      },
      {
        "n": "Render",
        "d": "Hosting back-end services and APIs.",
        "topics": [
          "Web services",
          "Environment variables",
          "Auto deploy"
        ]
      },
      {
        "n": "FTP",
        "d": "Classic manual deployment: uploading a build straight to a server.",
        "topics": [
          "File transfer",
          "Manual deploys",
          "Server uploads"
        ]
      }
    ]
  }
];

const ALL = SHELVES.flatMap((sh, si) => sh.books.map((b, bi) => ({ ...b, si, bi })));
const DEFAULT = ALL.findIndex((b) => b.n === 'Python');
const WIDTHS = [48, 56, 52, 60, 50, 58];
const NUDGE = [0, 12, -8, 6, -4, 10];

function Deco({ kind }) {
  const p = { fill: 'none', stroke: '#1a1a1a', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (kind === 'plant') return (
    <svg className="deco" viewBox="0 0 60 90" aria-hidden="true"><path {...p} d="M30 52 C14 46 12 22 20 10 C32 18 34 38 30 52Z M30 52 C46 44 50 24 44 12 C32 20 28 38 30 52Z" /><path {...p} d="M14 56 H46 L42 84 H18Z" fill="#fff" /></svg>
  );
  if (kind === 'ball') return (
    <svg className="deco" viewBox="0 0 70 70" aria-hidden="true"><circle {...p} cx="35" cy="35" r="28" fill="#fff" /><path {...p} fill="#1a1a1a" d="M35 25 L44 31 L41 42 L29 42 L26 31Z" /><path {...p} d="M35 25 V8 M44 31 L60 26 M41 42 L50 56 M29 42 L20 56 M26 31 L10 26" /></svg>
  );
  if (kind === 'chai') return (
    <svg className="deco" viewBox="0 0 80 70" aria-hidden="true"><path {...p} d="M14 28 H52 L48 58 H18Z" fill="#fff" /><path {...p} d="M52 34 C66 34 66 50 50 50" /><path {...p} stroke="#ff6b35" d="M17 38 H50" /><path className="steam" {...p} d="M26 20 q-5 -6 0 -11 M38 20 q-5 -6 0 -11" /></svg>
  );
  return null;
}

export default function CoreShelf() {
  const [sel, setSel] = useState(DEFAULT);
  const panel = useRef(null);
  const cur = ALL[sel];
  const shelf = SHELVES[cur.si];

  const pick = (i) => {
    setSel(i);
    if (window.matchMedia('(max-width: 900px)').matches && panel.current) {
      panel.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };
  const step = (d) => setSel((i) => (i + d + ALL.length) % ALL.length);

  return (
    <section id="coreshelf">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 34px auto' }}>
          <span className="category-badge">CORE KNOWLEDGE</span>
          <h2 className="section-title">
            My Knowledge <span style={{ color: 'var(--primary)' }}>Shelf</span>
          </h2>
          <p className="section-subtitle">
            Five layers, from languages up to deployment. Each shelf is a layer and each book is a subject. Click a book to open it.
          </p>
        </div>

        <div className="cs-grid">
          <div className="cs-shelves">
            <p className="cs-hand">on the shelf: my core knowledge <span>(click a book):</span></p>

            {SHELVES.map((sh, si) => (
              <div className="cs-shelf" key={sh.id} style={{ '--c': sh.color }}>
                <div className="cs-label">
                  <span className="cs-tag">{sh.tag}</span>
                  <span className="cs-title">{sh.hand}</span>
                </div>
                <div className="cs-row">
                  {sh.books.map((b, bi) => {
                    const idx = ALL.findIndex((x) => x.si === si && x.bi === bi);
                    const on = idx === sel;
                    const h = Math.min(222, Math.max(150, 110 + b.n.length * 7)) + NUDGE[bi % 6];
                    const lean = bi === sh.books.length - 1 && !sh.deco && sh.books.length > 3;
                    return (
                      <button
                        key={b.n}
                        className={`cs-book v${bi % 4}${on ? ' on' : ''}${b.star ? ' star' : ''}${lean ? ' lean' : ''}`}
                        style={{ '--w': `${WIDTHS[bi % 6]}px`, '--h': `${h}px` }}
                        onClick={() => pick(idx)}
                        aria-pressed={on}
                        aria-label={`${b.n}, ${sh.title}`}
                      >
                        <span>{b.n}</span>
                      </button>
                    );
                  })}
                  {sh.deco && <Deco kind={sh.deco} />}
                </div>
              </div>
            ))}
          </div>

          <aside className="cs-panel" ref={panel} style={{ '--c': shelf.color }}>
            <div className="cs-tape" aria-hidden="true" />
            <div className="cs-panel-top">
              <span className="cs-kicker">{shelf.tag} · {shelf.title}</span>
              <span className="cs-nav">
                <span className="cs-count">{String(sel + 1).padStart(2, '0')} / {ALL.length}</span>
                <button onClick={() => step(-1)} aria-label="Previous subject">‹</button>
                <button onClick={() => step(1)} aria-label="Next subject">›</button>
              </span>
            </div>

            <div className="cs-body" key={sel}>
              <h3>{cur.n}{cur.star && <em title="Most important on this layer"> ★</em>}</h3>
              <p className="cs-desc">{cur.d}</p>
              <div className="cs-topics">
                {cur.topics.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>

            <dl className="cs-facts">
              {cur.project && cur.project !== shelf.project && (
                <div><dt>USED IN</dt><dd>{cur.project}</dd></div>
              )}
              <div><dt>LAYER'S MAJOR PROJECT</dt><dd>{shelf.project}</dd></div>
              <div><dt>MOST IMPORTANT HERE</dt><dd><strong>{shelf.key}</strong> <span className="cs-star">★</span></dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
