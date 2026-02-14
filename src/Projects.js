import React from "react";
import "./Projects.css";

const projects = [
    { title: "Wig Website", description: "A modern e-commerce site for wigs.", link: "#" },
    { title: "Sales Tracker App", description: "React app to track sales data.", link: "#" },
    { title: "Graphic Portfolio", description: "Adobe-based design projects.", link: "#" },
];

function Projects() {
    return ( <
        div className = "projects-container" > {
            projects.map((project, index) => ( <
                a key = { index }
                href = { project.link }
                className = "project-card" >
                <
                h3 > { project.title } < /h3> <
                p > { project.description } < /p> <
                /a>
            ))
        } <
        /div>
    );
}

export default Projects;