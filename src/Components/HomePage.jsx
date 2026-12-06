
import React, { useState } from "react";
import "../Components/HomePage.css";

import profile from "../assets/profile.png";
import cancer from "../assets/cancer.png";
import helmet from "../assets/helmet.jpg";
import hospital from "../assets/hospital.png";

import {
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaJs,
    FaReact,
    FaJava,
    FaPython,
    FaCode,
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

    const [flipped, setFlipped] = useState([false, false, false]);

    // Contact form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [submitting, setSubmitting] = useState(false);

    const scriptURL = "https://script.google.com/macros/s/AKfycbxru0L8F3CEUP3OegLtDyvmaqKbC0bs1U8fHj7sBdGVAPchI5cz7JiMGNu8trW6bLU_/exec";

    function flipCard(index) {
        const updated = [...flipped];
        updated[index] = !updated[index];
        setFlipped(updated);
    }

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    // Submit contact form to Google Sheets
    async function handleSubmit(e) {
        e.preventDefault();

        setSubmitting(true);

        try {
            await fetch(scriptURL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(formData)
            });

            alert("Thank you! Your message has been submitted.");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            console.error("Submission error:", error);
            alert("Unable to submit your message. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <>
            {/* HOME SECTION */}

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
                </header>

                <section className="home">

                    <h1>
                        Hi, I'm <span>Ramya Sri</span>
                    </h1>

                    <h2>
                        Front-End <span>Developer</span>
                    </h2>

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

                        <a
                            href="./Ramya_Resume.pdf"
                            download="Ramya_Sri_Resume.pdf"
                            className="download"
                        >
                            Download Resume
                        </a>
                    </div>

                </section>
            </div>


            {/* ABOUT SECTION */}

            <section className="about" id="about">

                <div className="about-image">
                    <img src={profile} alt="Ramya Sri" />
                </div>

                <div className="about-content">

                    <h2>About Me</h2>

                    <p>
                        Hi, I'm Ramya Sri. I recently completed my B.Tech in
                        Artificial Intelligence and Machine Learning from
                        Shri Vishnu Engineering College for Women.
                        I am a passionate Front-End Developer who enjoys
                        creating modern, responsive, and user-friendly
                        websites. I have good knowledge of HTML, CSS,
                        Bootstrap, JavaScript, and React. I am also
                        proficient in Java and Python, with a good
                        understanding of programming concepts and
                        problem-solving. I am always interested in learning
                        new technologies and improving my development skills.
                    </p>

                </div>
            </section>


            {/* SKILLS SECTION */}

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


            {/* PROJECTS SECTION */}

            <section className="projects" id="projects">

                <div className="projects-heading">

                    <h2>My Projects</h2>

                    <p>
                        Turning ideas into practical solutions through technology
                    </p>

                </div>

                <div className="projects-container">

                    {/* CANCER DETECTION PROJECT */}

                    <div className={`project-card ${flipped[0] ? "flipped" : ""}`}>

                        <div className="project-card-inner">

                            <div className="project-front">

                                <img
                                    src={cancer}
                                    alt="Cancer Detection"
                                    className="project-image"
                                />

                                <div className="project-content">

                                    <h3>Cancer Detection Website</h3>

                                    <p>
                                        An intelligent system that predicts cancer
                                        risk using patient health details and
                                        machine learning.
                                    </p>

                                    <div className="project-divider"></div>

                                    <button
                                        className="explore-btn"
                                        onClick={() => flipCard(0)}
                                    >
                                        Explore <span>↗</span>
                                    </button>

                                </div>
                            </div>


                            <div className="project-back">

                                <h3>Cancer Detection Website</h3>

                                <p>
                                    This application helps users understand
                                    their cancer risk by analyzing the
                                    health details they provide.
                                </p>

                                <p>
                                    It uses Machine Learning algorithms such as Logistic Regression,
                                    Random Forest Classifier, and SVM to analyze patient health
                                    details and predict cancer risk. The React frontend allows
                                    patients to enter their details and view prediction results.
                                    Node.js and Express.js handle backend operations, while
                                    MongoDB stores patient information and medical reports.
                                </p>

                                <strong>Technologies</strong>

                                <span>
                                    MERN |
                                    Python | Machine Learning
                                </span>

                                <button
                                    className="explore-btn"
                                    onClick={() => flipCard(0)}
                                >
                                    Back
                                </button>

                            </div>
                        </div>
                    </div>


                    {/* HELMET DETECTION PROJECT */}

                    <div className={`project-card ${flipped[1] ? "flipped" : ""}`}>

                        <div className="project-card-inner">

                            <div className="project-front">

                                <img
                                    src={helmet}
                                    alt="Helmet Detection"
                                    className="project-image"
                                />

                                <div className="project-content">

                                    <h3>
                                        Helmet &amp; Triple Riding Detection
                                    </h3>

                                    <p>
                                        A real-time detection system for identifying
                                        helmet violations and triple riding.
                                    </p>

                                    <div className="project-divider"></div>

                                    <button
                                        className="explore-btn"
                                        onClick={() => flipCard(1)}
                                    >
                                        Explore <span>↗</span>
                                    </button>

                                </div>
                            </div>


                            <div className="project-back">

                                <h3>
                                    Helmet &amp; Triple Riding Detection
                                </h3>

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
                                    Python | Deep Learning | YOLOv8
                                </span>

                                <button
                                    className="explore-btn"
                                    onClick={() => flipCard(1)}
                                >
                                    Back
                                </button>

                            </div>
                        </div>
                    </div>


                    {/* HOSPITAL MANAGEMENT PROJECT */}

                    <div className={`project-card ${flipped[2] ? "flipped" : ""}`}>

                        <div className="project-card-inner">

                            <div className="project-front">

                                <img
                                    src={hospital}
                                    alt="Hospital Management"
                                    className="project-image"
                                />

                                <div className="project-content">

                                    <h3>Hospital Management System</h3>

                                    <p>
                                        A user-friendly platform for doctor discovery
                                        and convenient appointment booking.
                                    </p>

                                    <div className="project-divider"></div>

                                    <button
                                        className="explore-btn"
                                        onClick={() => flipCard(2)}
                                    >
                                        Explore <span>↗</span>
                                    </button>

                                </div>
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

                                <button
                                    className="explore-btn"
                                    onClick={() => flipCard(2)}
                                >
                                    Back
                                </button>

                            </div>
                        </div>
                    </div>

                </div>
            </section>


            {/* CONTACT SECTION */}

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
                            <span>+91 1234567890</span>
                        </div>

                        <div className="contact-item">
                            <FaMapMarkerAlt />
                            <span>Hyderabad, India</span>
                        </div>

                    </div>


                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <h3>Send Me a Message</h3>

                        <div className="form-group">

                            <label htmlFor="name">Your Name</label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="email">Your Email</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />

                        </div>


                      

                        <div className="form-group">

                            <label htmlFor="message">Message</label>

                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                placeholder="Write your message here..."
                                required
                            ></textarea>

                        </div>


                        <button
                            type="submit"
                            className="send-btn"
                            disabled={submitting}
                        >
                            {submitting ? "Sending..." : "Send Message"}
                            <FaPaperPlane />
                        </button>

                    </form>
                </div>
            </section>


            {/* FOOTER SECTION */}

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


            {/* BACK TO TOP BUTTON */}

            <a
                href="#home"
                className="back-to-top"
                aria-label="Back to Top"
            >
                <FaArrowUp />
            </a>

        </>
    );
}

export default HomePage;
