const userInput = document.querySelector(".input");
const button = document.querySelector(".btn");
const fullName = document.querySelector(".fullname");
const user = document.querySelector(".user");
const joinedDate = document.querySelector(".joined-date");
const bio = document.querySelector(".bio");
const image = document.querySelector(".img");
const country = document.querySelector(".country");
const twitter = document.querySelector(".twitter-link");
const repoCount = document.querySelector(".repo-count");
const webiste = document.querySelector(".website");
const company = document.querySelector(".company")
const followersCount = document.querySelector(".followers-count");
const followingCount = document.querySelector(".following-count");
const popularRepoDetails = document.querySelector(".popular-repo-details");
const recentRepoDetails = document.querySelector(".recent-repo-details");

async function getUserData() {
    const username = userInput.value.trim();

    // Clear previous data before fetching
    recentRepoDetails.innerHTML = "";
    popularRepoDetails.innerHTML = "";

    // Validation check
    if (!username) {
        alert("Please enter a GitHub username first!");
        return;
    }

    try {
        // URLs
        const api_url = `https://api.github.com/users/${username}`;
        const recent_repo_url = `https://api.github.com/users/${username}/repos?sort=created&per_page=4`;
        const popular_repo_url = `https://api.github.com/users/${username}/repos?sort=stars&per_page=6`;

        // Fetch main user data
        const response1 = await fetch(api_url);
        if (!response1.ok) throw new Error("User not found");
        const data1 = await response1.json();
        console.log(data1)

        // Extract user data
        const nameData = data1.name || "No name available";
        const fullBioData = data1.bio || "No bio available";
        const createdate = new Date(data1.created_at);
        const formattedDate = createdate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
        const followersData = data1.followers;
        const followingData = data1.following;
        const locationData = data1.location || "Location not provided";
        const avatarData = data1.avatar_url;
        const blogData = data1.blog;
        const twitterURL = data1.twitter_username;
        const repoData = data1.public_repos;
        const userNameValue = data1.login
        const companyValue = data1.company;

        // Update UI
        fullName.innerHTML = nameData;
        joinedDate.innerHTML = `Joined on ${formattedDate}`;
        image.src = avatarData;
        followersCount.innerHTML = followersData;
        followingCount.innerHTML = followingData;
        bio.innerHTML = fullBioData;
        country.innerHTML = locationData;
        user.innerHTML = userNameValue;
        company.innerHTML = companyValue || "null"
        twitter.innerHTML = twitterURL
            ? `<a href="https://twitter.com/${twitterURL}" target="_blank">@${twitterURL}</a>`
            : "No Twitter";
        const validBlog =
            blogData && !blogData.startsWith("http")
                ? `https://${blogData}`
                : blogData;
        webiste.innerHTML = validBlog
            ? `<a href="${validBlog}" target="_blank">${validBlog}</a>`
            : "No website";
        repoCount.innerHTML = repoData || "No repo";

        // Fetch recent repos
        const response2 = await fetch(recent_repo_url);
        if (!response2.ok) throw new Error("Failed to fetch recent repos");
        const data2 = await response2.json();
        data2.forEach((repo) => {
            const div = document.createElement("div");
            div.classList.add("recent-repo-card");
            div.innerHTML = `
        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
        <p>Language: ${repo.language || "N/A"}</p>
        <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
      `;
            recentRepoDetails.appendChild(div);
        });

        // Fetch popular repos
        const response3 = await fetch(popular_repo_url);
        if (!response3.ok) throw new Error("Failed to fetch popular repos");
        const data3 = await response3.json();
        data3.forEach((repo) => {
            const div = document.createElement("div");
            div.classList.add("popular-repo-card");
            div.innerHTML = `
        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
        <p>Language: ${repo.language || "N/A"}</p>
        <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
      `;
            popularRepoDetails.appendChild(div);
        });
    } catch (error) {
        console.error(error);
        alert(`⚠️ Error: ${error.message}`);
    }
}

button.addEventListener("click", getUserData);
