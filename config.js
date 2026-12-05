const portfolioConfig = {

    profile: {
        name: "Jai Ganesh",
        role: "Designer & Fabricator",
        bio: "Mechanical designer & metal fabricator — FreeCAD, truck bodies, AI-assisted web tools.",
        image: "./assets/images/profile.webp",
        status: true
    },

    // Icons for the three main-hub satellites (Lucide names).
    orbit: {
        work:   { icon: "camera" },
        skills: { icon: "graduation-cap" },
        social: { icon: "external-link" }
    },

    projects: [
        {
            id: "design",
            title: "Design",
            description: "3D CAD models with FreeCAD.",
            image: "./assets/images/projects/design.webp"
        },
        {
            id: "metal-fabrication",
            title: "Metal Fabrication",
            description: "Custom metal fabrication & truck bodies.",
            image: "./assets/images/projects/fabrication.webp"
        },
        {
            id: "applications",
            title: "Applications",
            description: "AI-assisted web tools.",
            image: "./assets/images/projects/apps.webp"
        },
        {
            id: "games",
            title: "Games",
            description: "Browser games.",
            image: "./assets/images/projects/games.webp"
        },
        {
            id: "3d-prints",
            title: "3D Prints",
            description: "Functional 3D printed parts.",
            image: "./assets/images/projects/prints.webp"
        },
        {
            id: "cnc-machining",
            title: "CNC Machining",
            description: "Precision CNC cut parts.",
            image: "./assets/images/projects/cnc.webp"
        }
    ],

    skills: [
        { id: "cad", icon: "box", name: "3D CAD", detail: "FreeCAD modeling" },
        { id: "metal", icon: "hammer", name: "Metal Fabrication", detail: "Welding & sheet metal" },
        { id: "viz", icon: "layers", name: "3D Visualization", detail: "Blender renders" },
        { id: "vector", icon: "pen-tool", name: "Vector Graphics", detail: "Inkscape cut paths" },
        { id: "illustration", icon: "palette", name: "Digital Illustration", detail: "Krita & GIMP" },
        { id: "linux", icon: "terminal", name: "Linux & AI Tools", detail: "Shell & web utilities" }
    ],

    links: [
        { id: "github", icon: "code-2", label: "GitHub", url: "https://github.com/jaigansa" },
        { id: "signal", icon: "message-circle", label: "Signal", url: "https://signal.me/#u/jaiganesh.94" },
        { id: "email", icon: "mail", label: "Email", url: "mailto:jaigansa+talk@gmail.com" },
        { id: "youtube", icon: "play-square", label: "YouTube", url: "https://www.youtube.com/channel/UCrK_g_MiA5vL8rai-nBbsJA?sub_confirmation=1" },
        { id: "instagram", icon: "focus", label: "Instagram", url: "https://www.instagram.com/jaigansa" },
        { id: "blog", icon: "rss", label: "Blog", url: "https://jaigansa.github.io/blog" }
    ]
};
