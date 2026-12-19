
const sections = [
    {
        name: "Home",
        icon: "⌂",
        description: "Everything Japko. One place.",
        title: "WELCOME TO JAPKO NETWORK",
        cards: [
            ["🏆", "Demonlist", "Explore the Japko Demonlist."],
            ["👥", "Community", "Discover our community."],
            ["👤", "Players", "Explore player profiles."],
            ["🎮", "Levels", "Browse Geometry Dash levels."],
            ["🍏", "JapkoTeam Projects", "Discover our projects."],
            ["📢", "News", "Latest announcements."],
            ["🤖", "Assistant", "Your Geometry Dash assistant."]
        ]
    },
    {
        name: "Demonlist",
        icon: "🏆",
        description: "The official Japko Demonlist.",
        title: "JAPKO DEMONLIST",
        cards: [
            ["👹", "Main List", "The hardest ranked demons."],
            ["📋", "Extended List", "More ranked demons."],
            ["📝", "Records", "Player records and progress."]
        ]
    },
    {
        name: "Community",
        icon: "👥",
        description: "Meet the Japko community.",
        title: "COMMUNITY",
        cards: [
            ["💬", "Discord", "Join our Discord community."],
            ["🎉", "Events", "Community events and challenges."]
        ]
    },
    {
        name: "Players",
        icon: "👤",
        description: "Discover players and their achievements.",
        title: "PLAYERS",
        cards: [
            ["🏅", "Player Rankings", "Community player rankings."],
            ["📊", "Statistics", "Player achievements and records."]
        ]
    },
    {
        name: "Levels",
        icon: "🎮",
        description: "Explore Geometry Dash levels.",
        title: "LEVEL DATABASE",
        cards: [
            ["🔍", "Browse Levels", "Explore submitted levels."],
            ["⭐", "Featured", "Featured community levels."]
        ]
    },
    {
        name: "JapkoTeam Projects",
        icon: "🍏",
        description: "Projects created by JapkoTeam.",
        title: "JAPKOTEAM PROJECTS",
        cards: [
            ["🌐", "JapkoNetwork", "Our central platform."],
            ["🏆", "Demonlist", "Our ranking project."]
        ]
    },
    {
        name: "News",
        icon: "📢",
        description: "Latest news from JapkoNetwork.",
        title: "LATEST NEWS",
        cards: [
            ["📰", "Announcements", "Important platform updates."]
        ]
    },
    {
        name: "Assistant",
        icon: "🤖",
        description: "A Geometry Dash helper.",
        title: "JAPKO ASSISTANT",
        cards: [
            ["🛠️", "Creator Help", "Tips for Geometry Dash creators."],
            ["⚙️", "Trigger Guide", "Learn about editor triggers."]
        ]
    }
];

const app = document.getElementById("app");

function createSidebar() {
    const sidebar = document.createElement("aside");
    sidebar.className = "sidebar";

    sidebar.innerHTML = `
        <div class="logo">🍏 JAPKO<span>NETWORK</span></div>
        <nav id="navigation"></nav>
    `;

    app.appendChild(sidebar);

    const nav = sidebar.querySelector("#navigation");

    sections.forEach(section => {
        const link = document.createElement("a");
        link.href = "#";
        link.className = "nav-link";
        link.textContent = `${section.icon}  ${section.name}`;

        link.addEventListener("click", event => {
            event.preventDefault();
            showSection(section.name);
        });

        nav.appendChild(link);
    });
}

function createMain() {
    const main = document.createElement("main");
    main.id = "main-content";
    app.appendChild(main);
}

function showSection(name) {
    const section = sections.find(item => item.name === name);
    if (!section) return;

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.textContent.includes(section.name)
        );
    });

    const main = document.getElementById("main-content");

    main.innerHTML = "";

    const hero = document.createElement("section");
    hero.className = "hero";

    const label = document.createElement("p");
    label.textContent = "🍏 JAPKO NETWORK";

    const heading = document.createElement("h1");
    heading.textContent = section.title;

    const description = document.createElement("p");
    description.textContent = section.description;

    hero.append(label, heading, description);
    main.appendChild(hero);

    const title = document.createElement("h2");
    title.className = "section-title";
    title.textContent = name === "Home" ? "NETWORK HUB" : name.toUpperCase();

    main.appendChild(title);

    const cards = document.createElement("div");
    cards.className = "cards";

    section.cards.forEach(item => {
        const card = document.createElement("article");
        card.className = "card";

        const icon = document.createElement("div");
        icon.className = "card-icon";
        icon.textContent = item[0];

        const heading = document.createElement("h3");
        heading.textContent = item[1];

        const description = document.createElement("p");
        description.textContent = item[2];

        card.append(icon, heading, description);
        cards.appendChild(card);
    });

    main.appendChild(cards);
}

function startNetwork() {
    createSidebar();
    createMain();
    showSection("Home");
}

startNetwork();
