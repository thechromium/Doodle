const topPages = [
    { name: "Wikipedia", url: "https://wikipedia.org", cat: "Reference" },
    { name: "YouTube", url: "https://youtube.com", cat: "Video" },
    { name: "GitHub", url: "https://github.com", cat: "Development" },
    { name: "Internet Archive", url: "https://archive.org", cat: "Archive" },
    { name: "Reddit", url: "https://reddit.com", cat: "Community" },
    { name: "Stack Overflow", url: "https://stackoverflow.com", cat: "Programming" },
    { name: "MDN Web Docs", url: "https://mozilla.org", cat: "Development" },
    { name: "W3Schools", url: "https://w3schools.com", cat: "Programming" },
    { name: "Neocities", url: "https://neocities.org", cat: "Indie Web" },
    { name: "itch.io", url: "https://itch.io", cat: "Gaming" },
    { name: "BBC News", url: "https://bbc.com", cat: "News" },
    { name: "Reuters", url: "https://reuters.com", cat: "News" },
    { name: "Associated Press", url: "https://apnews.com", cat: "News" },
    { name: "NPR", url: "https://npr.org", cat: "News" },
    { name: "The Verge", url: "https://theverge.com", cat: "Tech" },
    { name: "Ars Technica", url: "https://arstechnica.com", cat: "Tech" },
    { name: "Hacker News", url: "https://ycombinator.com", cat: "Tech" },
    { name: "Wired", url: "https://wired.com", cat: "Tech" },
    { name: "NASA", url: "https://nasa.gov", cat: "Science" },
    { name: "National Geographic", url: "https://nationalgeographic.com", cat: "Science" },
    { name: "IMDb", url: "https://imdb.com", cat: "Entertainment" },
    { name: "Rotten Tomatoes", url: "https://rottentomatoes.com", cat: "Entertainment" },
    { name: "Letterboxd", url: "https://letterboxd.com", cat: "Entertainment" },
    { name: "Spotify", url: "https://spotify.com", cat: "Music" },
    { name: "SoundCloud", url: "https://soundcloud.com", cat: "Music" },
    { name: "Bandcamp", url: "https://bandcamp.com", cat: "Music" },
    { name: "Discogs", url: "https://discogs.com", cat: "Music" },
    { name: "Last.fm", url: "https://last.fm", cat: "Music" },
    { name: "Steam", url: "https://steampowered.com", cat: "Gaming" },
    { name: "Roblox", url: "https://roblox.com", cat: "Gaming" },
    { name: "IGN", url: "https://ign.com", cat: "Gaming" },
    { name: "PC Gamer", url: "https://pcgamer.com", cat: "Gaming" },
    { name: "GameSpot", url: "https://gamespot.com", cat: "Gaming" },
    { name: "Speedrun.com", url: "https://speedrun.com", cat: "Gaming" },
    { name: "DeviantArt", url: "https://deviantart.com", cat: "Art & Design" },
    { name: "ArtStation", url: "https://artstation.com", cat: "Art & Design" },
    { name: "Pixlr", url: "https://pixlr.com", cat: "Art & Design" },
    { name: "Photopea", url: "https://photopea.com", cat: "Art & Design" },
    { name: "Blender", url: "https://blender.org", cat: "Art & Design" },
    { name: "Figma", url: "https://figma.com", cat: "Art & Design" },
    { name: "CodePen", url: "https://codepen.io", cat: "Development" },
    { name: "JSFiddle", url: "https://jsfiddle.net", cat: "Development" },
    { name: "Replit", url: "https://replit.com", cat: "Programming" },
    { name: "GitLab", url: "https://gitlab.com", cat: "Development" },
    { name: "SourceForge", url: "https://sourceforge.net", cat: "Development" },
    { name: "Linux.org", url: "https://linux.org", cat: "Tech" },
    { name: "Ubuntu", url: "https://ubuntu.com", cat: "Tech" },
    { name: "ReactOS", url: "https://reactos.org", cat: "Tech" },
    { name: "Python.org", url: "https://python.org", cat: "Programming" },
    { name: "Node.js", url: "https://nodejs.org", cat: "Programming" },
    { name: "WolframAlpha", url: "https://wolframalpha.com", cat: "Science" },
    { name: "Desmos", url: "https://desmos.com", cat: "Education" },
    { name: "Khan Academy", url: "https://khanacademy.org", cat: "Education" },
    { name: "Coursera", url: "https://coursera.org", cat: "Education" },
    { name: "MIT OpenCourseWare", url: "https://mit.edu", cat: "Education" },
    { name: "Project Gutenberg", url: "https://gutenberg.org", cat: "Reference" },
    { name: "Goodreads", url: "https://goodreads.com", cat: "Reference" },
    { name: "Open Library", url: "https://openlibrary.org", cat: "Reference" },
    { name: "Dictionary.com", url: "https://dictionary.com", cat: "Reference" },
    { name: "Merriam-Webster", url: "https://merriam-webster.com", cat: "Reference" },
    { name: "Weather.gov", url: "https://weather.gov", cat: "Utilities" },
    { name: "AccuWeather", url: "https://accuweather.com", cat: "Utilities" },
    { name: "OpenStreetMap", url: "https://openstreetmap.org", cat: "Utilities" },
    { name: "Flightradar24", url: "https://flightradar24.com", cat: "Utilities" },
    { name: "Time.is", url: "https://time.is", cat: "Utilities" },
    { name: "Speedtest", url: "https://speedtest.net", cat: "Utilities" },
    { name: "DownDetector", url: "https://downdetector.com", cat: "Utilities" },
    { name: "Wayback Machine", url: "https://archive.org", cat: "Archive" },
    { name: "WikiHow", url: "https://wikihow.com", cat: "Reference" },
    { name: "Instructables", url: "https://instructables.com", cat: "DIY" },
    { name: "iFixit", url: "https://ifixit.com", cat: "DIY" },
    { name: "PCMag", url: "https://pcmag.com", cat: "Tech" },
    { name: "Tom's Hardware", url: "https://tomshardware.com", cat: "Tech" },
    { name: "GSMArena", url: "https://gsmarena.com", cat: "Tech" },
    { name: "AnandTech", url: "https://anandtech.com", cat: "Tech" },
    { name: "Flickr", url: "https://flickr.com", cat: "Art & Design" },
    { name: "Unsplash", url: "https://unsplash.com", cat: "Art & Design" },
    { name: "Pexels", url: "https://pexels.com", cat: "Art & Design" },
    { name: "Giphy", url: "https://giphy.com", cat: "Entertainment" },
    { name: "Know Your Meme", url: "https://knowyourmeme.com", cat: "Community" },
    { name: "Twitch", url: "https://twitch.tv", cat: "Video" },
    { name: "Vimeo", url: "https://vimeo.com", cat: "Video" },
    { name: "Dailymotion", url: "https://dailymotion.com", cat: "Video" },
    { name: "Newgrounds", url: "https://newgrounds.com", cat: "Indie Web" },
    { name: "Kongregate", url: "https://kongregate.com", cat: "Gaming" },
    { name: "Coolmath Games", url: "https://coolmathgames.com", cat: "Gaming" },
    { name: "Chess.com", url: "https://chess.com", cat: "Gaming" },
    { name: "Lichess", url: "https://lichess.org", cat: "Gaming" },
    { name: "ESPN", url: "https://espn.com", cat: "News" },
    { name: "Yahoo Sports", url: "https://yahoo.com", cat: "News" },
    { name: "CNN", url: "https://cnn.com", cat: "News" },
    { name: "The Guardian", url: "https://theguardian.com", cat: "News" },
    { name: "Forbes", url: "https://forbes.com", cat: "Finance" },
    { name: "Bloomberg", url: "https://bloomberg.com", cat: "Finance" },
    { name: "Investopedia", url: "https://investopedia.com", cat: "Finance" },
    { name: "Allrecipes", url: "https://allrecipes.com", cat: "DIY" },
    { name: "Serious Eats", url: "https://seriouseats.com", cat: "DIY" },
    { name: "Mayo Clinic", url: "https://mayoclinic.org", cat: "Science" },
    { name: "WebMD", url: "https://webmd.com", cat: "Science" },
    { name: "USA.gov", url: "https://usa.gov", cat: "Reference" }
];

const grid = document.getElementById("indexGrid");
const countBadge = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const categoryBar = document.getElementById("categoryBar");

function renderPages(list) {
    grid.innerHTML = "";
    if (list.length === 0) {
        grid.innerHTML = `<div class="no-results">No matching pages found in the Doodle index.</div>`;
        countBadge.textContent = "0 sites";
        return;
    }

    list.forEach((site) => {
        const rank = topPages.indexOf(site) + 1;
        const link = document.createElement("a");
        link.href = site.url;
        link.target = "_blank";
        link.className = "index-item";
        link.innerHTML = `
            <span class="rank">#${rank}</span>
            <div class="site-info">
                <span class="site-title">${site.name}</span>
                <span class="site-category">${site.cat}</span>
            </div>
        `;
        grid.appendChild(link);
    });

    countBadge.textContent = `Showing ${list.length} site${list.length === 1 ? '' : 's'}`;
}

function filterIndex() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = topPages.filter(site =>
        site.name.toLowerCase().includes(query) ||
        site.cat.toLowerCase().includes(query) ||
        site.url.toLowerCase().includes(query)
    );
    renderPages(filtered);
}

function performSearch() {
    filterIndex();
}

// Build category filter buttons if on webindex.html
if (categoryBar) {
    const categories = ["All", ...new Set(topPages.map(site => site.cat))];
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "cat-pill" + (cat === "All" ? " active" : "");
        btn.textContent = cat;
        btn.onclick = () => {
            document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
            btn.classList.add("active");
            searchInput.value = "";
            if (cat === "All") {
                renderPages(topPages);
            } else {
                renderPages(topPages.filter(s => s.cat === cat));
            }
        };
        categoryBar.appendChild(btn);
    });
}

if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") performSearch();
    });
}

renderPages(topPages);
