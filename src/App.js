import React from 'react';
import './App.css';

function App() {
    return ( <
        div >

        { /* Header / Navigation */ } <
        header >
        <
        nav >
        <
        ul >
        <
        li > < a href = "#home" > Home < /a></li >
        <
        li > < a href = "#about" > About < /a></li >
        <
        li > < a href = "#education" > Education < /a></li >
        <
        li > < a href = "#experience" > Experience < /a></li >
        <
        li > < a href = "#projects" > Projects < /a></li >
        <
        li > < a href = "#skills" > Skills < /a></li >
        <
        li > < a href = "#contact" > Contact < /a></li >
        <
        /ul> <
        /nav> <
        /header>

        { /* Home Section */ } <
        section id = "home" >
        <
        h1 > Moureen Musimbi < /h1> <
        h2 > Full Stack Developer | React | JavaScript | Python < /h2> <
        p >
        I design and develop responsive, scalable, and user - centered web applications that solve real - world problems.Passionate about technology, innovation, and leadership. <
        /p> <
        a href = "#projects" > View My Work < /a> <
        /section>

        { /* About Section */ } <
        section id = "about" >
        <
        h2 > About Me < /h2> <
        p >
        I am a dedicated and growth - driven Full Stack Developer based in Kenya,
        currently pursuing my studies at Zetech University.I specialize in building modern web applications using React, JavaScript, Python, and Firebase. <
        /p> <
        p >
        My journey in technology combines programming, cloud computing, machine learning fundamentals,
        and strong creative design skills.I am passionate about developing digital solutions that are both functional and visually engaging. <
        /p> <
        p >
        Beyond technical skills, I have developed leadership and teamwork abilities through structured leadership programs and collaborative projects. <
        /p> <
        /section>

        { /* Education Section */ } <
        section id = "education" >
        <
        h2 > Education & Certifications < /h2>

        <
        h3 > Zetech University < /h3> <
        p >
        Currently pursuing higher education focused on technology and digital innovation, developing strong foundations in programming, systems, and problem - solving. <
        /p>

        <
        h3 > Programming Certificate— LYF < /h3> <
        p >
        Completed professional programming certification covering HTML, CSS, JavaScript, web development fundamentals, and practical software development principles. <
        /p>

        <
        h3 > AWS & Cloud Computing Studies < /h3> <
        p >
        Gained foundational knowledge in cloud infrastructure, AWS services, storage systems, and scalable web deployment concepts. <
        /p>

        <
        h3 > Machine Learning Foundations < /h3> <
        p >
        Studied introductory machine learning concepts including data analysis, algorithms, and AI fundamentals. <
        /p>

        <
        h3 > Leadership Training— Taifa Teule < /h3> <
        p >
        Completed leadership development training focused on mentorship, discipline, teamwork, responsibility, and community impact. <
        /p>

        <
        h3 > Currently Learning < /h3> <
        p >
        Social Media Marketing, Digital Branding, and advanced cloud technologies to expand my skillset and build business - oriented digital solutions. <
        /p> <
        /section>

        { /* Experience Section */ } <
        section id = "experience" >
        <
        h2 > Experience < /h2>

        <
        h3 > Freelance Web Developer < /h3> <
        p >
        Designed and developed responsive websites and web applications
        for small businesses and personal projects. <
        /p> <
        ul >
        <
        li > Built user - friendly UI using React and CSS < /li> <
        li > Integrated Firebase
        for backend services < /li> <
        li > Managed version control using Git & GitHub < /li> <
        /ul>

        <
        h3 > Leadership— Taifa Teule < /h3> <
        p >
        Developed leadership, mentoring, and organizational skills through structured leadership programs and community initiatives. <
        /p> <
        /section>

        { /* Projects Section */ } <
        section id = "projects" >
        <
        h2 > Projects < /h2>

        <
        div className = "project-card" >
        <
        h3 > Wig E - commerce Website < /h3> <
        p >
        Developed a fully responsive e - commerce website
        for wig sales, implementing product display, clean UI, and Firebase backend integration. <
        /p> <
        p > < strong > Technologies: < /strong> React, CSS, Firebase</p >
        <
        a href = "https://my-portfolio-sigma-ochre-17.vercel.app/"
        target = "_blank"
        rel = "noreferrer" > Live Site < /a> <
        br / >
        <
        a href = "https://github.com/moureenmusimbi/wig-website"
        target = "_blank"
        rel = "noreferrer" > GitHub Repository < /a> <
        /div>

        <
        /section>

        { /* Skills Section */ } <
        section id = "skills" >
        <
        h2 > Technical Skills < /h2>

        <
        h3 > Frontend Development < /h3> <
        ul >
        <
        li > HTML5 < /li> <
        li > CSS3 < /li> <
        li > JavaScript(ES6 + ) < /li> <
        li > React.js < /li> <
        /ul>

        <
        h3 > Backend & Programming < /h3> <
        ul >
        <
        li > Python < /li> <
        li > Firebase < /li> <
        /ul>

        <
        h3 > Cloud & Tools < /h3> <
        ul >
        <
        li > AWS(Basics) < /li> <
        li > Git & GitHub < /li> <
        /ul>

        <
        h3 > Design & Creative Tools < /h3> <
        ul >
        <
        li > Adobe Illustrator < /li> <
        li > Adobe Photoshop < /li> <
        li > Adobe InDesign < /li> <
        li > Canva < /li> <
        li > Figma < /li> <
        /ul>

        <
        h3 > Other Competencies < /h3> <
        ul >
        <
        li > Machine Learning Fundamentals < /li> <
        li > Leadership & Team Collaboration < /li> <
        li > Problem Solving < /li> <
        li > Communication Skills < /li> <
        /ul> <
        /section>

        { /* Contact Section */ } <
        section id = "contact" >
        <
        h2 > Contact Me < /h2> <
        p > Email: < a href = "mailto:musimbimoureen4@gmail.com" > musimbimoureen4 @gmail.com < /a></p >
        <
        p > GitHub: < a href = "https://github.com/moureenmusimbi"
        target = "_blank"
        rel = "noreferrer" > github.com / moureenmusimbi < /a></p >

        <
        p >
        I am open to internships, junior developer roles, remote opportunities, and freelance projects.Let’ s build something impactful together. <
        /p>

        <
        form >
        <
        input type = "text"
        placeholder = "Name"
        required / >
        <
        input type = "email"
        placeholder = "Email"
        required / >
        <
        textarea placeholder = "Message"
        required > < /textarea> <
        button type = "submit" > Send Message < /button> <
        /form> <
        /section>

        { /* Footer */ } <
        footer >
        <
        p > ©2026 Moureen Musimbi | Full Stack Developer < /p> <
        /footer>

        <
        /div>
    );
}

export default App;