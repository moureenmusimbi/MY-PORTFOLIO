import React from 'react';
import './App.css';

function App() {
    return ( <
        div >
        <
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
        li > < a href = "#projects" > Projects < /a></li >
        <
        li > < a href = "#skills" > Skills < /a></li >
        <
        li > < a href = "#contact" > Contact < /a></li >
        <
        /ul> <
        /nav> <
        /header>

        <
        section id = "home" >
        <
        h1 > Hi, I’ m Moureen— Full Stack Developer < /h1> <
        p > Building responsive, modern websites & web apps with React, JavaScript, HTML & CSS < /p> <
        a href = "#projects" > View My Work < /a> <
        /section>

        <
        section id = "about" >
        <
        h2 > About Me < /h2> <
        p > I’ m a Full Stack Developer based in Kenya.I build responsive, scalable, and user - focused websites.My expertise includes React, JavaScript, HTML, CSS, Firebase, and graphic design. < /p> <
        /section>

        <
        section id = "projects" >
        <
        h2 > Projects < /h2> <
        div className = "project-card" >
        <
        h3 > Wig E - commerce Website < /h3> <
        p > Responsive e - commerce site
        for wig sales < /p> <
        p > < strong > Tech: < /strong> React, CSS, Firebase</p >
        <
        a href = "https://my-portfolio-sigma-ochre-17.vercel.app/" > Live Site < /a> <
        a href = "https://github.com/moureenmusimbi/wig-website" > GitHub < /a> <
        /div> <
        /section>

        <
        section id = "skills" >
        <
        h2 > Skills < /h2> <
        ul >
        <
        li > JavaScript < /li> <
        li > React.js < /li> <
        li > HTML & CSS < /li> <
        li > Firebase < /li> <
        li > Graphic Design(Photoshop & Illustrator) < /li> <
        /ul> <
        /section>

        <
        section id = "contact" >
        <
        h2 > Contact Me < /h2> <
        p > Email: < a href = "mailto:youremail@example.com" > youremail @example.com < /a></p >
        <
        p > LinkedIn: < a href = "https://linkedin.com/in/yourprofile" > linkedin.com / in /yourprofile</a > < /p> <
        p > GitHub: < a href = "https://github.com/moureenmusimbi" > github.com / moureenmusimbi < /a></p >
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
        button type = "submit" > Send < /button> <
        /form> <
        /section>

        <
        footer >
        <
        p > ©2026 Moureen Musimbi | Designed by Me < /p> <
        /footer> <
        /div>
    );
}

export default App;