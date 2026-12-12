
const projects = {

    booknook: {
        title: "BookNook",
        category: "Full-Stack Web App",
        image: "booknook-preview.png",

        description: `An online library management system where users can explore books, add their own listings, and borrow books from others. Built as a full-stack application with a Next.js client and an Express server.`,

        overview: `BookNook makes book discovery and borrowing easier through an interactive web interface. Users can browse available books, manage their own listings, track their borrows, and switch between dark and light themes.`,

        highlights: [
            "User authentication with email/password and Google",
            "Browse, add, edit and delete book listings",
            "Borrow books and manage borrowing records",
            "Protected routes and JWT-secured APIs",
            "Dark/light theme with responsive design"
        ],

        live: "https://booknook-client-raz1.onrender.com",
        github: "https://github.com/itzsumu/BookNook-Client"
    },


    bazardor: {
        title: "BazarDor (বাজার দর)",
        category: "Full-Stack Web App",
        image: "bazardor-preview.png",

        description: `A responsive Bengali market-price dashboard for checking the latest prices of everyday essentials, presenting price movements, product categories, and market-wise price information in one clean interface.`,

        overview: `BazarDor fetches live product and category data from a REST API and presents it with rising/falling price sections, an infinite price ticker, category browsing with sorting, and product detail pages with minimum, maximum and average prices.`,

        highlights: [
            "Live product catalogue from a REST API",
            "Rising and falling price sections with a price ticker",
            "Category browsing and price sorting",
            "Authentication with protected pages",
            "Responsive UI with skeletons and toast messages"
        ],

        live: "https://bazardor-wsi5.onrender.com",
        github: "https://github.com/itzsumu/bazardor"
    },


    fitlog: {
        title: "FitLog",
        category: "Web App",
        image: "fitlog-preview.png",

        description: `A modern workout library app. Pick a lift, add it to today's plan, save others for later, and track total exercises, minutes, and calories.`,

        overview: `FitLog is a dark, no-nonsense gym companion with a workout library covering major muscle groups. Today's Plan and Saved tabs show live metrics, and the plan is saved in the browser so it is still there when the user comes back.`,

        highlights: [
            "Workout library with search and sorting",
            "Today's Plan and Saved tabs with live metrics",
            "Plan saved in the browser with local storage",
            "Custom 404 page and live navbar badges",
            "Fully responsive layout"
        ],

        live: "https://fit-log-dusky-kappa.vercel.app/",
        github: "https://github.com/itzsumu/Fit-log"
    },


    devstack: {
        title: "Dev Stack",
        category: "Web App",
        image: "devstack-preview.png",

        description: `An app that displays technology cards with name, category, description, difficulty level, rating, and badge, so users can explore options and build their ideal development stack.`,

        overview: `Dev Stack lets users explore frontend, backend, database, and tooling technologies side by side. Users can add technologies to their personal stack, remove individual ones, or clear the whole stack.`,

        highlights: [
            "Technology cards with category, difficulty and rating",
            "Add technologies to a personal stack",
            "Remove individual technologies or clear the stack",
            "Clean, responsive interface"
        ],

        live: "https://dev-stack-livid-six.vercel.app/",
        github: "https://github.com/itzsumu/Dev-Stack"
    },


    unix: {
        title: "UNIX Learning Platform",
        category: "Web Development",
        image: "unix-preview.png",

        description: `An interactive beginner-friendly learning platform designed to make learning UNIX commands easier and more accessible. It provides structured lessons and practical examples to help users understand essential UNIX commands.`,

        overview: `The UNIX Learning Platform focuses on simplifying the learning experience for beginners. The platform organizes learning content into a clear structure so users can explore UNIX commands and understand how they work.`,

        highlights: [
            "Beginner-friendly learning experience",
            "Structured UNIX command lessons",
            "Practical command examples",
            "Interactive learning platform"
        ],

        live: "https://unix-learning-platform.vercel.app/",
        github: "https://github.com/itzsumu/Unix-Learning-Platform"
    },


    mediworld: {
        title: "Mediworld Pvt Ltd",
        category: "Business Website",
        image: "mediworld-preview.png",

        description: `A responsive business website developed for a medical equipment import and export company. It presents company information, products and inquiry options through a clean and professional interface.`,

        overview: `The website is designed to provide visitors with information about the business and its medical equipment offerings. It focuses on presenting company details and making product and inquiry information easy to explore.`,

        highlights: [
            "Responsive business website",
            "Company information section",
            "Medical equipment product presentation",
            "Inquiry section",
            "Animated website elements"
        ],

        live: "https://mediworld-pvt-ltd.vercel.app/",
        github: "https://github.com/itzsumu/Mediworld-Pvt-Ltd"
    },


    treetalk: {
        title: "Tree Talk",
        category: "Community Platform",
        image: "treetalk-preview.png",

        description: `A frontend community platform focused on trees and nature. It brings together community-related features such as posts, events, a marketplace and user profiles.`,

        overview: `Tree Talk explores the idea of a digital community where people interested in trees and nature can connect, share content and discover community activities.`,

        highlights: [
            "Nature-focused community platform",
            "Community posts",
            "Events section",
            "Marketplace",
            "User profiles"
        ],

        live: "https://treetalk-seven.vercel.app/",
        github: "https://github.com/itzsumu/Tree_Talk"
    },


    tictactoe: {
        title: "Tic-Tac-Toe",
        category: "JavaScript Game",
        image: "tictactoe-preview.png",

        description: `An interactive Tic-Tac-Toe game featuring Human vs Human and Human vs AI gameplay modes. The AI opponent uses the Minimax algorithm to make its moves.`,

        overview: `This project combines a familiar classic game with an AI-based opponent. Players can enjoy a two-player experience or challenge the computer in Human vs AI mode.`,

        highlights: [
            "Human vs Human mode",
            "Human vs AI mode",
            "AI powered by the Minimax algorithm",
            "Interactive gameplay"
        ],

        live: "https://tic-tac-toe-sigma-one-45.vercel.app/",
        github: "https://github.com/itzsumu/Tic-Tac-Toe"
    },


    memory: {
        title: "Memory Card Game",
        category: "JavaScript Game",
        image: "memorygame-preview.png",

        description: `An interactive memory card game featuring 50 levels across 4×4 and 6×6 grids, different visual and sound themes, and progress saved in the browser.`,

        overview: `The Memory Card Game is designed to make memory-based gameplay enjoyable through different difficulty options and visual themes. Players can explore the game with its available settings and sound controls.`,

        highlights: [
            "50 levels with 4×4 and 6×6 grids",
            "Multiple difficulty levels",
            "Different visual themes",
            "Sound toggle",
            "Interactive memory gameplay"
        ],

        live: "https://memory-card-game-amber-eight.vercel.app/",
        github: "https://github.com/itzsumu/Memory-Card-Game"
    }

};


// GET PROJECT ID FROM URL
const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");

const project = projects[projectId];

const detailsContainer = document.getElementById("projectDetailsContent");


// SHOW PROJECT DETAILS
if (project && detailsContainer) {

    document.title = `${project.title} | Sumaiya Islam Rouja`;

    detailsContainer.innerHTML = `

        <div class="project-details-heading">
            <span class="section-subtitle">${project.category}</span>
            <h1>${project.title}</h1>
            <p>${project.description}</p>
        </div>


        <div class="project-details-image">
            <img src="${project.image}" alt="${project.title}">
        </div>


        <div class="project-details-info">

            <div class="project-overview">
                <h2>Project Overview</h2>
                <p>${project.overview}</p>
            </div>


            <div class="project-highlights">
                <h2>Key Features</h2>

                <ul>
                    ${project.highlights.map(item => `
                        <li>${item}</li>
                    `).join("")}
                </ul>
            </div>

        </div>


        <div class="project-details-actions">

            <a href="${project.live}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn">
                Live Demo ↗
            </a>

            <a href="${project.github}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn secondary-project-btn">
                GitHub ↗
            </a>

        </div>


        <div class="details-bottom-link">
            <a href="projects.html">← Explore More Projects</a>
        </div>

    `;

}


// INVALID PROJECT ID
else if (detailsContainer) {

    document.title = "Project Not Found | Sumaiya Islam Rouja";

    detailsContainer.innerHTML = `

        <div class="project-not-found">

            <h1>Project Not Found!</h1>

            <p>
                Sorry, the project you are looking for does not exist.
                Please explore all available projects.
            </p>

            <a href="projects.html" class="btn">
                View All Projects →
            </a>

        </div>

    `;
}
