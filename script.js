
const searchForm = document.getElementById("searchForm");
const usernameInput = document.getElementById("username");
const message = document.getElementById("message");
const profileSection = document.getElementById("profileSection");
const repoContainer = document.getElementById("repoContainer");

searchForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = usernameInput.value.trim();

    if (!username) return;

    message.textContent = "🔍 Searching GitHub...";
    profileSection.classList.add("hidden");

    try {
        // Fetch GitHub user profile
        const userResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!userResponse.ok) {
            if (userResponse.status === 404) {
                throw new Error("GitHub user not found!");
            }
            if (userResponse.status === 403) {
                throw new Error("GitHub API rate limit reached. Try again later.");
            }
            throw new Error("Something went wrong!");
        }

        const user = await userResponse.json();

        // Display profile information
        document.getElementById("avatar").src = user.avatar_url;
        document.getElementById("name").textContent =
            user.name || user.login;

        document.getElementById("login").textContent =
            "@" + user.login;

        document.getElementById("bio").textContent =
            user.bio || "No bio available.";

        document.getElementById("repos").textContent =
            user.public_repos;

        document.getElementById("followers").textContent =
            user.followers;

        document.getElementById("following").textContent =
            user.following;

        document.getElementById("profileLink").href = user.html_url;

        // Fetch latest repositories
        const repoResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`
        );

        if (!repoResponse.ok) {
            throw new Error("Unable to load repositories.");
        }

        const repositories = await repoResponse.json();

        repoContainer.innerHTML = "";

        if (repositories.length === 0) {
            repoContainer.textContent = "No public repositories found.";
        }

        repositories.forEach(repo => {
            const card = document.createElement("div");
            card.className = "repo-card";

            const title = document.createElement("h3");
            const link = document.createElement("a");
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = repo.name;

            title.appendChild(link);

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available.";

            const meta = document.createElement("div");
            meta.className = "repo-meta";
            meta.textContent =
                `⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count} | ${repo.language || "No language"}`;

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(meta);

            repoContainer.appendChild(card);
        });

        profileSection.classList.remove("hidden");
        message.textContent = "✅ Profile loaded successfully!";

    } catch (error) {
        message.textContent = "❌ " + error.message;
    }
});

// Dark and light theme toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
});
