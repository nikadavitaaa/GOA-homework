const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const resultDiv = document.getElementById("result");

async function fetchInfo(searchText) {
    resultDiv.innerHTML = ""; // UI გასუფთავება
    try {
        const response = await fetch(`https://dummyjson.com/posts?q=${encodeURIComponent(searchText)}`);
        const data = await response.json();
        const posts = data.posts.filter(post => post.title.toLowerCase().includes(searchText.toLowerCase()));

        if (posts.length === 0) {
            resultDiv.textContent = "პოსტი ვერ მოიძებნა";
            return;
        }

        renderInfo(posts);
    } catch (error) {
        resultDiv.textContent = "შეცდომა მონაცემების წამოღებისას";
    }
}

function renderInfo(posts) {
    for (const post of posts) {
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <p>Views: ${post.reactions}</p>
            <p class="tags">Tags: ${post.tags.join(", ")}</p>
        `;
        resultDiv.appendChild(div);
    }
}

form.addEventListener("submit", e => {
    e.preventDefault();
    const searchText = input.value.trim();
    if (searchText) {
        fetchInfo(searchText);
        input.value = "";
    }
});