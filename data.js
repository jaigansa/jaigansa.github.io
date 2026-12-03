/**
 * PORTFOLIO CONFIGURATION
 *
 * Update this file to customize your profile details, links, skills, and widgets.
 */

const portfolioConfig = {

    // Contact form delivery: paste your Formspree form ID here (e.g. "abcdwxyz")
    // to send messages to your inbox. Leave empty to fall back to a mailto: link.
    contact: {
        formspreeId: ""
    },

    // Top Profile Header configuration
    profile: {
        name: "Jai Ganesh",
        role: "Designer & Fabricator",
        bio: "Independent mechanical designer and metal fabricator — building precision 3D CAD models, custom truck bodies, and practical AI-assisted web tools.",
        image: "./assets/images/profile.jpg",
        email: "mailto:jaigansa+talk@gmail.com",
        socials: [
            { icon: "code-2", label: "GitHub", url: "https://github.com/jaigansa" },
            { icon: "at-sign", label: "X (Twitter)", url: "https://x.com/jaigansa" },
            { icon: "message-circle", label: "Signal", url: "https://signal.me/#u/jaiganesh.94" }
        ]
    },

    // Vertical Stack components & links
    links: [
        {
            type: "project",
            tag: "3D CAD",
            title: "Design",
            description: "Mechanical design with FreeCAD — from concept to detailed 3D models.",
            image: "./assets/images/projects/design.webp",
            images: [
                "./assets/images/projects/design.webp"
            ]
        },
        {
            type: "project",
            tag: "Fabrication",
            title: "Metal Fabrication",
            description: "Custom metal fabrication and truck body work, built to last.",
            image: "./assets/images/projects/fabrication.webp",
            images: [
                "./assets/images/projects/fabrication.webp"
            ]
        },
        {
            type: "project",
            tag: "Web Apps",
            title: "Applications",
            description: "Practical web tools and utilities built with AI-assisted workflows.",
            image: "./assets/images/projects/apps.webp",
            url: "https://jaigansa.github.io/apps",
            images: [
                "./assets/images/projects/apps.webp"
            ]
        },
        {
            type: "project",
            tag: "Games",
            title: "Games",
            description: "Playable browser games built for fun and experimentation.",
            image: "./assets/images/projects/games.webp",
            url: "https://jaigansa.github.io/games",
            images: [
                "./assets/images/projects/games.webp"
            ]
        },
        {
            type: "project",
            tag: "Print",
            title: "3D Prints",
            description: "Functional 3D printed parts, jigs and prototypes for workshop and home use.",
            image: "./assets/images/projects/prints.webp",
            images: [
                "./assets/images/projects/prints.webp"
            ]
        },
        {
            type: "project",
            tag: "CNC",
            title: "CNC Machining",
            description: "Precision CNC cut parts and custom fixtures for mechanical assemblies.",
            image: "./assets/images/projects/cnc.webp",
            images: [
                "./assets/images/projects/cnc.webp"
            ]
        },
        {
            type: "skills",
            title: "Expertise",
            skills: [
                { icon: "box", name: "3D CAD & Mechanical Design", detail: "Parametric modeling & assemblies with FreeCAD" },
                { icon: "hammer", name: "Metal Fabrication", detail: "Structural welding, sheet metal & truck body work" },
                { icon: "layers", name: "3D Modeling & Visualization", detail: "Product renders & visualization with Blender" },
                { icon: "pen-tool", name: "Vector & Technical Graphics", detail: "Cut paths, decals & diagrams with Inkscape" },
                { icon: "palette", name: "Digital Illustration & Imaging", detail: "Concept sketching & photo editing with Krita & GIMP" },
                { icon: "terminal", name: "Linux & AI-Assisted Tooling", detail: "Shell automation, workflows & web utilities" }
            ]
        },
        {
            type: "email",
            title: "Contact",
            description: "Reach me via email.",
            url: "mailto:jaigansa+talk@gmail.com"
        }
    ]
};
