import React from "react";
import "./App.css";

const App = () => {
  const skills = [
    { icon: "🌐", name: "HTML5", description: "Web Structure" },
    { icon: "🎨", name: "CSS3", description: "Web Styling" },
    { icon: "⚛️", name: "React", description: "Frontend Development" },
    { icon: "💻", name: "JSX", description: "React Development" },
    {
      icon: "📱",
      name: "Responsive Design",
      description: "Mobile Friendly Websites",
    },
    { icon: "🛠️", name: "Acode / VS Code", description: "Development Tools" },
  ];

  const projects = [
    {
      number: "01",
      title: "Smartphone Store",
      category: "E-commerce Website",
      description:
        "A modern smartphone shopping website displaying different smartphone brands, product information and attractive shopping layouts.",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://smartphone-shopping-murex.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/smartphone-shopping",
    },
    {
      number: "02",
      title: "Luxury Real Estate",
      category: "Real Estate Website",
      description:
        "A premium property website showcasing luxury homes, modern apartments and beautiful real estate photography.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://luxury-real.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/luxury-real",
    },
    {
      number: "03",
      title: "Modern Restaurant",
      category: "Restaurant Website",
      description:
        "A professional restaurant website showcasing delicious meals, food categories, chef specials and restaurant information.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://modern-restaurant-iota.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/modern-restaurant",
    },
    {
      number: "04",
      title: "Luxury Cars",
      category: "Automotive Website",
      description:
        "A luxury automotive showcase featuring premium vehicles, sports cars and modern automotive website design.",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://luxury-cars-rho.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/luxury-cars",
    },
    {
      number: "05",
      title: "Football Players",
      category: "Sports Website",
      description:
        "A football players showcase presenting famous football stars, player profiles, clubs and football photography.",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://football-players-ashy.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/football-players",
    },
    {
      number: "06",
      title: "Football News Website",
      category: "Sports & News Platform",
      description:
        "A modern football news platform featuring football updates, match information, players and an engaging sports experience.",
      image:
        "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900",
      technologies: ["React", "JavaScript", "HTML5", "CSS3"],
      liveUrl: "https://football-news-two-ecru.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/football-news",
    },
    {
      number: "07",
      title: "Restaurant Website",
      category: "Restaurant & Food",
      description:
        "A beautiful and responsive restaurant website showcasing delicious meals, food categories, special dishes and a professional dining experience.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
      technologies: ["React", "JavaScript", "HTML5", "CSS3"],
      liveUrl: "https://restaurant-website-seven-sooty.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/restaurant-website",
    },
    {
      number: "08",
      title: "Online Shopping Website",
      category: "E-commerce Platform",
      description:
        "A responsive online shopping website designed to provide customers with a smooth shopping experience, product browsing and an attractive online store interface.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
      technologies: ["React", "JavaScript", "HTML5", "CSS3"],
      liveUrl: "https://online-shopping-nine-pi.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/online-shopping",
    },
    {
      number: "09",
      title: "Soko Connect",
      category: "Online Marketplace",
      description:
      "A modern online marketplace platform designed to connect buyers and sellers, making it easier to discover products and explore online shopping.",
      image:
      "https://static.vecteezy.com/system/resources/thumbnails/087/833/046/small/woman-shopping-for-product-in-supermarket-aisle-photo.jpg",
      technologies: ["React", "JavaScript", "HTML", "CSS"],
      liveUrl: "https://soko-connect-27ad.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/soko-connect"
    },
    {
      number: "10",
      title: "TECHSKILLS ACADEMY",
      category: "Technology Training School",
      description:
     "A professional technology training school website designed to showcase technology courses, programming skills, IT training programs and learning opportunities. The platform helps students explore courses and discover opportunities to develop their technology skills.",
      image:
     "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      technologies: ["React", "JavaScript", "HTML", "CSS"],
      liveUrl: "https://techskills-academy.vercel.app/",
      githubUrl: "https://github.com/fasweldeveloper/techskills-academy"
    },

    {
      number: "11",
      title: "LAPTOPS SHOP",
      category: "E-Commerce Website",
      description:
     "A modern and responsive laptop shopping website designed to showcase different laptop brands, specifications and prices. The platform provides customers with an easy way to explore laptops, compare available options and discover products for their computing needs.",
     image:
     "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
     technologies: ["React", "JavaScript", "HTML", "CSS"],
     liveUrl: "https://laptops-shop-flax.vercel.app/",
     githubUrl: "https://github.com/fasweldeveloper/laptops-shop"
  },

  {
    number: "12",
    title: "AUTOMART KENYA",
    category: "Automotive E-Commerce Website",
    description:
    "A modern and professional car dealership website designed to showcase vehicles available for sale in Kenya. The platform allows customers to explore different car models, view vehicle images, specifications and prices, learn about the dealership and discover their ideal vehicle through an easy-to-use browsing experience.",
    image:
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    technologies: ["React", "React Router", "JavaScript", "HTML", "CSS"],
    liveUrl: "https://automart-kenya-tau.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/automart-kenya"
  },

  {
    number: "13",
    title: "E-COMMERCE WEBSITE",
    category: "Online Shopping Platform",
    description:
    "A modern and responsive e-commerce website designed to provide customers with a convenient online shopping experience. The platform allows users to explore different product categories, browse products, view product details and discover items through a user-friendly shopping interface.",
    image:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    technologies: ["React", "React Router", "JavaScript", "HTML", "CSS"],
    liveUrl: "https://e-commerce-alpha-seven-70.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/e-commerce"
  },

  {
    number: "14",
    title: "PESA TRACKER",
    category: "Personal Finance Management System",
    description:
    "A modern and responsive personal finance management platform designed to help users manage their money effectively. The system allows users to track income and expenses, monitor financial transactions, manage monthly budgets, track savings and view financial summaries through an intuitive dashboard.",
    image:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    technologies: [
    "React",
    "React Router",
    "JavaScript",
    "HTML",
    "CSS",
    "Lucide React"
  ],
    liveUrl: "https://pesa-tracker-six.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/pesa-tracker"
  },

  {
    number: "15",
    title: "NOTEFLOW",
    category: "Notes Management System",
    description:
    "A modern and responsive notes management application designed to help users organize and manage their personal notes efficiently. The platform allows users to create accounts, log in securely, create, edit, delete and manage notes. It uses Supabase for authentication and PostgreSQL database storage, ensuring that each user can securely access their own notes.",
    image:
    "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Supabase",
    "PostgreSQL"
    ],
    liveUrl: "https://notes-flow-iota.vercel.app/login",
    githubUrl: "https://github.com/fasweldeveloper/notes-app"
 },

 {
    number: "16",
    title: "SMARTPHONE INVENTORY DASHBOARD",
    category: "Inventory Management System",
    description:
    "A modern and professional smartphone inventory management dashboard designed to help businesses manage their smartphone products efficiently. The system allows administrators to add, view, update and delete smartphone records, manage product images, monitor stock levels, track product prices and organize inventory through an intuitive dashboard.",
    image:
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Supabase",
    "PostgreSQL",
    "React Icons"
    ],
    liveUrl: "https://smartphone-inventory-dashboard.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/product-dashbord"
  },

  {
    number: "17",
    title: "ADMINISTRATOR WEBSITE",
    category: "Administration Management System",
    description:
    "A modern and professional administrator management platform designed to simplify administrative operations and business management. The system provides a secure login interface and an organized dashboard for managing information, monitoring activities and handling administrative tasks through a user-friendly interface.",
    image:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Supabase",
    "PostgreSQL",
    "React Icons"
    ],
    liveUrl: "https://administrator-website.vercel.app/login",
    githubUrl: "https://github.com/fasweldeveloper/administrator-website"
  },

  {
    number: "18",
    title: "LIVE COMMUNITY REPORTER",
    category: "Community Reporting System",
    description:
    "A modern community reporting platform designed to help residents report local problems and monitor community issues. The system provides an intuitive dashboard for submitting reports, tracking reported issues, viewing community updates and helping administrators manage and respond to reported problems efficiently.",
    image:
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Supabase",
    "PostgreSQL",
    "React Icons"
    ],
    liveUrl: "https://live-community-reporter.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/live-community-reporter"
  },
  {
    number: "19",
    title: "GOALZONE FOOTBALL LIVE",
    category: "Football News & Live Scores Platform",
    description:
    "A modern football platform designed for football fans to stay updated with the latest football news, live scores, match fixtures, league standings and team information. The platform provides an engaging football experience with real-time match updates and an easy-to-use interface.",
    image:
    "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "React Router",
    "API Integration"
    ],
    liveUrl: "https://goalzone-football-live-ochre.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/goalzone-football-live"
  },

  {
    number: "20",
    title: "PITCHSIDE FOOTBALL HUB",
    category: "Football Information Platform",
    description:
    "A professional football information platform built for football enthusiasts to explore football news, match updates, fixtures, results, team information and other football-related content. The platform features a modern responsive design that makes following football easier and more enjoyable.",
    image:
    "https://upload.wikimedia.org/wikipedia/commons/2/24/Football_pitch_small.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "React Router",
    "API Integration"
    ],
    liveUrl: "https://pitchside-football-hub.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/pitchside-football-hub"
  },

  {
    number: "21",
    title: "GLOBETREK",
    category: "Travel & Tourism Platform",
    description:
    "A modern travel discovery and planning platform designed to help users explore destinations around the world. The application provides destination discovery, travel information, weather updates, currency conversion and useful travel planning tools through a beautiful and responsive interface.",
    image:
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "React Router",
    "API Integration",
    "PWA"
    ],
    liveUrl: "https://globetrek-lyart.vercel.app/",
     githubUrl: "https://github.com/fasweldeveloper/globetrek"
  },

  {
    title: "JOBLINK KENYA",
    category: "Job Search & Recruitment Platform",
    description:
    "A modern job search and recruitment platform designed to connect job seekers with employers across Kenya. The platform provides an easy way to explore job opportunities, discover career openings, and connect with potential employers. It aims to simplify the recruitment process through a user-friendly and responsive interface.",
    image:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800",
    technologies: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "React Router",
    "Supabase",
    "PostgreSQL"
    ],
    liveUrl: "https://joblink-kenya-nu.vercel.app/",
    githubUrl: "https://github.com/fasweldeveloper/joblink-kenya"
  },
  ];

  const services = [
    {
      icon: "🖥️",
      title: "Frontend Development",
      description:
        "Building attractive, responsive and user-friendly website interfaces using HTML, CSS and React.",
    },
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "Creating modern React-based web interfaces and reusable user interface components.",
    },
    {
      icon: "📱",
      title: "Responsive Web Design",
      description:
        "Designing websites that look professional on smartphones, tablets and desktop computers.",
    },
    {
      icon: "🎨",
      title: "UI Implementation",
      description:
        "Turning website design ideas into beautiful and well-structured frontend experiences.",
    },
  ];

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          {" "}
          <span>F</span>C.
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Hire Me ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="green-dot"></span>
            SOFTWARE DEVELOPER
          </div>

          <p className="hero-small">HELLO, I'M</p>

          <h1>
            Fasuel Tsuma
            <span> Chilumo.</span>
          </h1>

          <h2>
            I Build Modern
            <span> Tech Solutions.</span>
          </h2>

          <p className="hero-description">
            I'm a passionate software developer focused on building modern,
            attractive and responsive websites using HTML, CSS, JSX and React. I
            enjoy turning creative ideas into meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects ↗
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/fasweldeveloper"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:cfaswel@gmail.com">Email ↗</a>
          </div>
        </div>

        {/* DEVELOPER PROFILE - NO PHOTOGRAPH */}
        <div className="hero-image-area">
          <div className="image-glow"></div>

          <div className="developer-card">
            <div className="developer-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="developer-avatar">FC</div>

            <h3>Fasuel Tsuma Chilumo</h3>
            <p>Software Developer</p>

            <div className="code-preview">
              <p>
                <span>const</span> developer = {"{"}
              </p>
              <p>
                {" "}
                name: <b>"Fasuel"</b>,
              </p>
              <p> skills: [</p>
              <p className="code-indent">"HTML", "CSS",</p>
              <p className="code-indent">"JSX", "React"</p>
              <p> ],</p>
              <p>
                {" "}
                passion: <b>"Building the Web"</b>
              </p>
              <p>{"}"}</p>
            </div>

            <div className="developer-status">
              <span className="green-dot"></span>
              Always Learning & Creating
            </div>
          </div>

          <div className="floating-card">
            <span>⚛️</span>
            <div>
              <strong>React Developer</strong>
              <small>Frontend Development</small>
            </div>
          </div>

          <div className="experience-card">
            <strong>FC.</strong>
            <span>Creative Developer</span>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="stats">
        <div>
          <h2>06+</h2>
          <p>Portfolio Projects</p>
        </div>
        <div>
          <h2>04+</h2>
          <p>Core Technologies</p>
        </div>
        <div>
          <h2>100%</h2>
          <p>Passion for Learning</p>
        </div>
        <div>
          <h2>∞</h2>
          <p>Creative Ideas</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>
            About <span>Me</span>
          </h2>
          <p>A little introduction about who I am and what I do.</p>
        </div>

        <div className="about-content">
          <div className="about-image">
            <div className="about-profile-card">
              <div className="about-initials">FC.</div>
              <h3>Fasuel Tsuma Chilumo</h3>
              <p>Software Developer</p>
              <div className="about-divider"></div>
              <span>DESIGNING • DEVELOPING • CREATING</span>
            </div>
          </div>

          <div className="about-text">
            <h3>
              Passionate About Building
              <span> Digital Solutions.</span>
            </h3>

            <p>
              My name is Fasuel Tsuma Chilumo, and I am an aspiring software
              developer from Kenya with a passion for technology, creativity and
              problem-solving.
            </p>

            <p>
              I have been developing my skills in HTML, CSS, JSX and React
              through practical website development projects. I enjoy designing
              modern interfaces and transforming ideas into responsive websites.
            </p>

            <p>
              My goal is to continue growing as a software developer, gain
              professional experience, work with innovative people and create
              digital solutions that make a difference.
            </p>

            <div className="about-details">
              <div>
                <span>Full Name:</span>
                <strong>Fasuel Tsuma Chilumo</strong>
              </div>
              <div>
                <span>Profession:</span>
                <strong>Software Developer</strong>
              </div>
              <div>
                <span>Location:</span>
                <strong>Kenya</strong>
              </div>
              <div>
                <span>Email:</span>
                <strong>cfaswel@gmail.com</strong>
              </div>
            </div>

            <a href="#contact" className="primary-btn">
              Let's Talk ↗
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <span>MY EXPERTISE</span>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p>Technologies and tools I use in my development journey.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
              <div className="skill-line">
                <span></span>
              </div>
            </div>
          ))}
        </div>

        <div className="skills-note">
          💡 Always learning, improving and exploring new technologies.
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <span>MY RECENT WORK</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            A collection of website concepts and practical projects developed
            during my learning journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((technology, index) => (
                    <span key={index}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Preview ↗
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span>WHAT I CAN OFFER</span>
          <h2>
            My <span>Services</span>
          </h2>
          <p>Digital services I am developing skills to provide.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">Discuss a Project ↗</a>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION AND EXPERIENCE */}
      <section className="section education-section" id="education">
        <div className="section-heading">
          <span>MY DEVELOPMENT JOURNEY</span>
          <h2>
            Education & <span>Experience</span>
          </h2>
          <p>My journey towards becoming a professional developer.</p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span>SOFTWARE DEVELOPMENT</span>
              <h3>System Software Development Studies</h3>
              <p>
                Developing technical knowledge and practical skills in software
                development, web technologies and computer systems.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span>PRACTICAL LEARNING</span>
              <h3>Frontend Web Development</h3>
              <p>
                Learning and practising HTML, CSS, JSX and React by creating
                responsive websites and real-world inspired projects.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span>PERSONAL DEVELOPMENT</span>
              <h3>Building My Developer Portfolio</h3>
              <p>
                Creating personal projects, improving design abilities and
                continuously expanding my software development knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <div>
          <span>HAVE A PROJECT IN MIND?</span>
          <h2>
            Let's Build Something <span>Amazing Together.</span>
          </h2>
          <p>
            Have an idea, a business or an opportunity? I would love to hear
            from you.
          </p>
        </div>

        <a href="#contact" className="cta-btn">
          Let's Work Together ↗
        </a>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <span>GET IN TOUCH</span>
          <h2>
            Contact <span>Me</span>
          </h2>
          <p>Let's connect and discuss your next project or opportunity.</p>
        </div>

        <div className="contact-content">
          <div className="contact-information">
            <h3>Let's Talk About Your Project</h3>
            <p>
              I am open to discussing website development, collaborations,
              learning opportunities and professional connections.
            </p>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <span>Phone Number</span>
                <a href="tel:0741887110">0741887110</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <span>Email Address</span>
                <a href="mailto:cfaswel@gmail.com">cfaswel@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <span>Location</span>
                <strong>Kenya</strong>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send Me a Message</h3>

            <form>
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" />

              <label>Your Email</label>
              <input type="email" placeholder="Enter your email" />

              <label>Subject</label>
              <input type="text" placeholder="What is this about?" />

              <label>Your Message</label>
              <textarea rows="5" placeholder="Write your message..."></textarea>

              <button type="button">Send Message ↗</button>
              <small>Contact form design demonstration only.</small>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="logo">
              F<span>C</span>.
            </a>
            <p>
              Fasuel Tsuma Chilumo — Software developer passionate about
              creating modern digital experiences.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h3>Connect With Me</h3>
            <a href="mailto:cfaswel@gmail.com">Email</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="tel:0741887110">Call Me</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Fasuel Tsuma Chilumo. All Rights Reserved.</p>
          <p>Designed & Built with Passion ❤️</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
