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
        bio: "I turn ideas into 3D models, real fabricated products, and AI-assisted apps.",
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
            type: "skills",
            title: "Expertise",
            skills: [
                { name: "3D CAD & Mechanical Design", detail: "Parametric modeling & assemblies with FreeCAD" },
                { name: "Metal Fabrication", detail: "Structural welding, sheet metal & truck body work" },
                { name: "3D Modeling & Visualization", detail: "Product renders & visualization with Blender" },
                { name: "Vector & Technical Graphics", detail: "Cut paths, decals & diagrams with Inkscape" },
                { name: "Digital Illustration & Imaging", detail: "Concept sketching & photo editing with Krita & GIMP" },
                { name: "Linux & AI-Assisted Tooling", detail: "Shell automation, workflows & web utilities" }
            ]
        },
        {
            type: "email",
            title: "Contact",
            description: "Reach me via email.",
            url: "mailto:jaigansa+talk@gmail.com"
        },
        {
            type: "quote",
            title: "Thirukkural",
            text: "அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.",
            explanation: "As all letters begin with 'A', so the world begins with the Primal One. (எழுத்துக்கள் அனைத்தும் 'அ' என்ற எழுத்தை அடிப்படையாகக் கொண்டு தொடங்குகின்றன. அதுபோல இந்த உலகம் கடவுளை அடிப்படையாகக் கொண்டு இயங்குகின்றது.)"
        }
    ]
};
