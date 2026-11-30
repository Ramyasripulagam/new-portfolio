
import "../Components/HomePage.css";
import profile from "../assets/profile.png";

import {
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaJs,
    FaReact,
    FaJava,
    FaPython,
    FaBrain,
    FaCode,
    FaMotorcycle,
    FaHospital,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaGithub,
    FaLinkedin,
    FaArrowUp
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function HomePage() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for contacting me!");
        e.target.reset();
    };

    return (
        <>
            {/* Home Section */}
            <div className="bg" id="home">
                <header>
                    <h1 id="logo">Portfolio</h1>

                    <nav>
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </nav>

                    <button>
                        <a href="#contact">Let's talk</a>
                    </button>
                </header>

                <section className="home">
                    <h1>Hi, I'm <span>Ramya Sri</span></h1>
                    <h2>Front-End <span>Developer</span></h2>

                    <p>
                        I create modern, responsive, and interactive websites
                        that blend <br />
                        creative design, seamless functionality, and
                        user-friendly experiences.
                    </p>

                    <div className="hero-buttons">
                        <button className="project">
                            <a href="#projects">
                                <i className="fa-solid fa-rocket"></i>
                                View My Projects
                                <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        </button>

                        <button className="download">
                            Download Resume
                            <i className="fa-solid fa-download"></i>
                        </button>
                    </div>
                </section>
            </div>

            {/* About Section */}
            <section className="about" id="about">
                <div className="about-image">
                    <img src={profile} alt="Ramya Sri" />
                </div>

                <div className="about-content">
                    <h2>About Me</h2>

                    <p>
                        Hi, I'm Ramya Sri. I recently completed my
                        B.Tech in Artificial Intelligence and Machine
                        Learning from Shri Vishnu Engineering College
                        for Women.

                        I am a passionate Front-End Developer who
                        enjoys creating modern, responsive, and
                        user-friendly websites. I have good knowledge
                        of HTML, CSS, Bootstrap, JavaScript, and React.
                        I also have basic knowledge of Java and Python.
                        I am always interested in learning new
                        technologies and improving my development skills.
                    </p>
                </div>
            </section>

            {/* Skills Section */}
            <section className="skills" id="skills">
                <h2>My Skills</h2>

                <p className="skills-subtitle">
                    Skills &amp; Expertise
                </p>

                <div className="skills-container">
                    <div className="skill-card">
                        <FaHtml5 className="html-icon" />
                        <h3>HTML</h3>
                    </div>

                    <div className="skill-card">
                        <FaCss3Alt className="css-icon" />
                        <h3>CSS</h3>
                    </div>

                    <div className="skill-card">
                        <FaBootstrap className="bootstrap-icon" />
                        <h3>Bootstrap</h3>
                    </div>

                    <div className="skill-card">
                        <FaJs className="js-icon" />
                        <h3>JavaScript</h3>
                    </div>

                    <div className="skill-card">
                        <FaReact className="react-icon" />
                        <h3>ReactJS</h3>
                    </div>

                    <div className="skill-card">
                        <FaJava className="java-icon" />
                        <h3>Java</h3>
                    </div>

                    <div className="skill-card">
                        <FaPython className="python-icon" />
                        <h3>Python</h3>
                    </div>

                    <div className="skill-card">
                        <FaCode className="dsa-icon" />
                        <h3>DSA</h3>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section className="projects" id="projects">
                <div className="projects-heading">
                    <h2>My Projects</h2>
                    <p>
                        Turning ideas into practical solutions through technology
                    </p>
                </div>

                <div className="projects-container">

                    {/* Cancer Detection */}
                    <div className="project-card">
                        <div className="project-card-inner">

                            <div className="project-front">
                               

                                <FaBrain className="project-icon cancer-icon" />

                                <h3>Cancer Detection Website</h3>

                                <p>
                                    An intelligent system that predicts cancer
                                    risk using patient health details and
                                    machine learning.
                                </p>

                                <div className="project-divider"></div>

                                <button className="explore-btn">
                                    Explore <span>↗</span>
                                </button>
                            </div>

                            <div className="project-back">
                                <h3>Cancer Detection Website</h3>

                                <p>
                                    This application helps users understand
                                    their cancer risk by analyzing the
                                    health details they provide.
                                </p>

                                <p>
                                    It uses Machine Learning algorithms such
                                    as Logistic Regression, Random Forest,
                                    and SVM to predict the likelihood of
                                    cancer. The React frontend connects
                                    with a Node.js and Express backend,
                                    while MongoDB stores patient information
                                    and reports.
                                </p>

                                <strong>Technologies</strong>
                                <span>
                                    React | Node.js | Express | MongoDB |
                                    Python | Machine Learning
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Helmet Detection */}
                    <div className="project-card">
                        <div className="project-card-inner">

                            <div className="project-front">
                                

                                <FaMotorcycle className="project-icon helmet-icon" />

                                <h3>
                                    Helmet &amp; Triple Riding Detection
                                </h3>

                                <p>
                                    A real-time detection system for identifying
                                    helmet violations and triple riding.
                                </p>

                                <div className="project-divider"></div>

                                <button className="explore-btn">
                                    Explore <span>↗</span>
                                </button>
                            </div>

                            <div className="project-back">
                                <h3>Helmet &amp; Triple Riding Detection</h3>

                                <p>
                                    This system detects whether motorcycle
                                    riders are wearing helmets and
                                    identifies triple-riding violations
                                    from images and video footage.
                                </p>

                                <p>
                                    It uses the YOLOv8 object detection
                                    model to identify motorcycles and
                                    related violations. I worked on
                                    system integration and testing,
                                    checking detection results under
                                    different traffic and lighting
                                    conditions and analyzing false
                                    positives and false negatives.
                                </p>

                                <strong>Technologies</strong>
                                <span>
                                    Python | Deep Learning | YOLOv8 | React
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Hospital Management */}
                    <div className="project-card">
                        <div className="project-card-inner">

                            <div className="project-front">
                                

                                <FaHospital className="project-icon hospital-icon" />

                                <h3>Hospital Management System</h3>

                                <p>
                                    A user-friendly platform for doctor discovery
                                    and convenient appointment booking.
                                </p>

                                <div className="project-divider"></div>

                                <button className="explore-btn">
                                    Explore <span>↗</span>
                                </button>
                            </div>

                            <div className="project-back">
                                <h3>Hospital Management System</h3>

                                <p>
                                    This website provides separate
                                    dashboards for patients and hospital
                                    administrators to make appointment
                                    management easier.
                                </p>

                                <p>
                                    Patients can explore doctors and
                                    hospital services and book appointments
                                    by selecting their preferred date and
                                    time. Hospital administrators can
                                    view, manage, and monitor appointment
                                    details through their dashboard.
                                </p>

                                <strong>Technologies</strong>
                                <span>
                                    HTML | CSS | Bootstrap | JavaScript
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact" id="contact">
                <div className="contact-heading">
                    <h2>Contact Us</h2>
                    <p>
                        Have a question or an opportunity?
                        Feel free to reach out. I'd love to hear from you!
                    </p>
                </div>

                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Let's Connect</h3>

                        <p>
                            I'm always open to discussing new projects,
                            creative ideas, and opportunities to be part
                            of your vision.
                        </p>

                        <div className="contact-item">
                            <FaEnvelope />
                            <span>ramyasripulagam5@gmail.com</span>
                        </div>

                        <div className="contact-item">
                            <FaPhone />
                            <span>+91 9123456780</span>
                        </div>

                        <div className="contact-item">
                            <FaMapMarkerAlt />
                            <span>Hyderabad, India</span>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h3>Send Me a Message</h3>

                        <div className="form-group">
                            <label htmlFor="name">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Your Email</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        {/* <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                placeholder="Enter subject"
                                required
                            />
                        </div> */}

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                rows="5"
                                placeholder="Write your message here..."
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="send-btn">
                            Send Message
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="footer">
                <div className="footer-bottom">
                    <p>© 2026 Ramya Sri. All Rights Reserved.</p>
                </div>
                <div className="footer-socials">
                    <a
                        href="https://github.com/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="https://leetcode.com/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LeetCode"
                    >
                        <SiLeetcode />
                    </a>
                </div>

                
            </footer>

            {/* Always Visible Back To Top */}
            <a href="#home" className="back-to-top" aria-label="Back to Top">
                <FaArrowUp />
            </a>
        </>
    );
}

export default HomePage;
