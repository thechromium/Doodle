const topPages = [
    // 1 - 50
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

    // 51 - 100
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
    { name: "USA.gov", url: "https://usa.gov", cat: "Reference" },

    // 101 - 150
    { name: "DuckDuckGo", url: "https://duckduckgo.com", cat: "Utilities" },
    { name: "Brave Search", url: "https://brave.com", cat: "Utilities" },
    { name: "Ecosia", url: "https://ecosia.org", cat: "Utilities" },
    { name: "Startpage", url: "https://startpage.com", cat: "Utilities" },
    { name: "Proton", url: "https://proton.me", cat: "Tech" },
    { name: "Mozilla", url: "https://mozilla.org", cat: "Tech" },
    { name: "Electronic Frontier Foundation", url: "https://eff.org", cat: "Tech" },
    { name: "Free Software Foundation", url: "https://fsf.org", cat: "Tech" },
    { name: "GNU.org", url: "https://gnu.org", cat: "Development" },
    { name: "Debian", url: "https://debian.org", cat: "Tech" },
    { name: "Arch Linux", url: "https://archlinux.org", cat: "Tech" },
    { name: "Fedora Project", url: "https://fedoraproject.org", cat: "Tech" },
    { name: "Linux Mint", url: "https://linuxmint.com", cat: "Tech" },
    { name: "DistroWatch", url: "https://distrowatch.com", cat: "Tech" },
    { name: "Slashdot", url: "https://slashdot.org", cat: "Tech" },
    { name: "Engadget", url: "https://engadget.com", cat: "Tech" },
    { name: "Gizmodo", url: "https://gizmodo.com", cat: "Tech" },
    { name: "Lifehacker", url: "https://lifehacker.com", cat: "DIY" },
    { name: "MakeUseOf", url: "https://makeuseof.com", cat: "Tech" },
    { name: "How-To Geek", url: "https://howtogeek.com", cat: "Tech" },
    { name: "BleepingComputer", url: "https://bleepingcomputer.com", cat: "Tech" },
    { name: "Krebs on Security", url: "https://krebsonsecurity.com", cat: "Tech" },
    { name: "Have I Been Pwned", url: "https://haveibeenpwned.com", cat: "Utilities" },
    { name: "VirusTotal", url: "https://virustotal.com", cat: "Utilities" },
    { name: "Cloudflare", url: "https://cloudflare.com", cat: "Development" },
    { name: "Vercel", url: "https://vercel.com", cat: "Development" },
    { name: "Netlify", url: "https://netlify.com", cat: "Development" },
    { name: "Glitch", url: "https://glitch.com", cat: "Development" },
    { name: "Scratch", url: "https://mit.edu", cat: "Programming" },
    { name: "Codecademy", url: "https://codecademy.com", cat: "Programming" },
    { name: "freeCodeCamp", url: "https://freecodecamp.org", cat: "Programming" },
    { name: "The Odin Project", url: "https://theodinproject.com", cat: "Programming" },
    { name: "LeetCode", url: "https://leetcode.com", cat: "Programming" },
    { name: "HackerRank", url: "https://hackerrank.com", cat: "Programming" },
    { name: "Exercism", url: "https://exercism.org", cat: "Programming" },
    { name: "Rust-lang.org", url: "https://rust-lang.org", cat: "Programming" },
    { name: "Go.dev", url: "https://go.dev", cat: "Programming" },
{ name: "PHP.net", url: "https://php.net", cat: "Programming" },
{ name: "Ruby-lang.org", url: "https://ruby-lang.org", cat: "Programming" },
{ name: "Lua.org", url: "https://lua.org", cat: "Programming" },
{ name: "Godot Engine", url: "https://godotengine.org", cat: "Gaming" },
{ name: "Unity", url: "https://unity.com", cat: "Gaming" },
{ name: "Unreal Engine", url: "https://unrealengine.com", cat: "Gaming" },
{ name: "GOG.com", url: "https://gog.com", cat: "Gaming" },
{ name: "Epic Games", url: "https://epicgames.com", cat: "Gaming" },
{ name: "Nexus Mods", url: "https://nexusmods.com", cat: "Gaming" },
{ name: "Modrinth", url: "https://modrinth.com", cat: "Gaming" },
{ name: "CurseForge", url: "https://curseforge.com", cat: "Gaming" },
{ name: "Minecraft.net", url: "https://minecraft.net", cat: "Gaming" },
{ name: "Terraria.org", url: "https://terraria.org", cat: "Gaming" },
// 151 - 200
{ name: "Polygon", url: "https://polygon.com", cat: "Gaming" },
{ name: "Kotaku", url: "https://kotaku.com", cat: "Gaming" },
{ name: "Eurogamer", url: "https://eurogamer.net", cat: "Gaming" },
{ name: "Rock Paper Shotgun", url: "https://rockpapershotgun.com", cat: "Gaming" },
{ name: "Giant Bomb", url: "https://giantbomb.com", cat: "Gaming" },
{ name: "MobyGames", url: "https://mobygames.com", cat: "Gaming" },
{ name: "HowLongToBeat", url: "https://howlongtobeat.com", cat: "Gaming" },
{ name: "RetroAchievements", url: "https://retroachievements.org", cat: "Gaming" },
{ name: "The Cutting Room Floor", url: "https://tcrf.net", cat: "Gaming" },
{ name: "Vimm's Lair", url: "https://vimm.net", cat: "Archive" },
{ name: "Myrient", url: "erista.me", cat: "Archive" },
{ name: "WinWorld", url: "https://winworldpc.com", cat: "Archive" },
{ name: "OldVersion.com", url: "https://oldversion.com", cat: "Archive" },
{ name: "Wiby", url: "https://wiby.me", cat: "Indie Web" },
{ name: "Marginalia Search", url: "marginalia.nu", cat: "Indie Web" },
{ name: "Nekoweb", url: "https://nekoweb.org", cat: "Indie Web" },
{ name: "Sadgrl.online", url: "https://sadgrl.online", cat: "Indie Web" },
{ name: "GifCities", url: "https://gifcities.org", cat: "Archive" },
{ name: "SpaceHey", url: "https://spacehey.com", cat: "Community" },
{ name: "Mastodon", url: "https://joinmastodon.org", cat: "Community" },
{ name: "Bluesky", url: "https://bsky.app", cat: "Community" },
{ name: "Tumblr", url: "https://tumblr.com", cat: "Community" },
{ name: "Pinterest", url: "https://pinterest.com", cat: "Art & Design" },
{ name: "Behance", url: "https://behance.net", cat: "Art & Design" },
{ name: "Dribbble", url: "https://dribbble.com", cat: "Art & Design" },
{ name: "Canva", url: "https://canva.com", cat: "Art & Design" },
{ name: "GIMP", url: "https://gimp.org", cat: "Art & Design" },
{ name: "Inkscape", url: "https://inkscape.org", cat: "Art & Design" },
{ name: "Krita", url: "https://krita.org", cat: "Art & Design" },
{ name: "Audacity", url: "https://audacityteam.org", cat: "Music" },
{ name: "MuseScore", url: "https://musescore.org", cat: "Music" },
{ name: "Ultimate Guitar", url: "https://ultimate-guitar.com", cat: "Music" },
{ name: "Genius", url: "https://genius.com", cat: "Music" },
{ name: "AllMusic", url: "https://allmusic.com", cat: "Music" },
{ name: "Rate Your Music", url: "https://rateyourmusic.com", cat: "Music" },
{ name: "MusicBrainz", url: "https://musicbrainz.org", cat: "Music" },
{ name: "Freesound", url: "https://freesound.org", cat: "Music" },
{ name: "TV Tropes", url: "https://tvtropes.org", cat: "Entertainment" },
{ name: "Metacritic", url: "https://metacritic.com", cat: "Entertainment" },
{ name: "The Movie Database", url: "https://themoviedb.org", cat: "Entertainment" },
{ name: "MyAnimeList", url: "https://myanimelist.net", cat: "Entertainment" },
{ name: "AniList", url: "https://anilist.co", cat: "Entertainment" },
{ name: "Crunchyroll", url: "https://crunchyroll.com", cat: "Video" },
{ name: "TED", url: "https://ted.com", cat: "Education" },
{ name: "Duolingo", url: "https://duolingo.com", cat: "Education" },
{ name: "Quizlet", url: "https://quizlet.com", cat: "Education" },
{ name: "edX", url: "https://edx.org", cat: "Education" },
{ name: "Scientific American", url: "https://scientificamerican.com", cat: "Science" },
{ name: "Nature", url: "https://nature.com", cat: "Science" },
{ name: "arXiv", url: "https://arxiv.org", cat: "Science" }
];
const grid = document.getElementById("indexGrid");
const countBadge = document.getElementById("resultCount");
const filterInput = document.getElementById("indexFilterInput");
const categoryBar = document.getElementById("categoryBar");
const paginationBar = document.getElementById("paginationBar");
const isFullIndexPage = Boolean(paginationBar);
const ITEMS_PER_PAGE = 100;
let currentPage = 1;
let activeCategory = "All";
let currentFilteredList = [...topPages];
function renderPages() {
if (!grid) return;
grid.innerHTML = "";
// Homepage shows only Top 100; webindex.html shows paginated results
const listToDisplay = isFullIndexPage
? currentFilteredList.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
: topPages.slice(0, 100);
if (listToDisplay.length === 0) {
grid.innerHTML = <div class="no-results">No matching pages found in the Doodle index.</div>;
if (countBadge) countBadge.textContent = "0 sites";
if (paginationBar) paginationBar.innerHTML = "";
return;
}
listToDisplay.forEach((site) => {
const rank = topPages.indexOf(site) + 1;
const link = document.createElement("a");
link.href = site.url;
link.target = "_blank";
link.className = "index-item";
link.innerHTML = <span class="rank">#${rank}</span> <div class="site-info"> <span class="site-title">${site.name}</span> <span class="site-category">${site.cat}</span> </div>;
grid.appendChild(link);
});
if (countBadge) {
countBadge.textContent = Showing ${listToDisplay.length} of ${currentFilteredList.length} sites;
}
if (isFullIndexPage) {
renderPagination();
}
}
function renderPagination() {
paginationBar.innerHTML = "";
const totalPages = Math.ceil(currentFilteredList.length / ITEMS_PER_PAGE);
if (totalPages <= 1) return;
const prevBtn = document.createElement("button");
prevBtn.className = "page-btn";
prevBtn.textContent = "« Prev";
prevBtn.disabled = currentPage === 1;
prevBtn.onclick = () => {
if (currentPage > 1) {
currentPage--;
renderPages();
window.scrollTo({ top: 0, behavior: "smooth" });
}
};
paginationBar.appendChild(prevBtn);
for (let i = 1; i <= totalPages; i++) {
const pageBtn = document.createElement("button");
pageBtn.className = "page-btn" + (i === currentPage ? " active" : "");
pageBtn.textContent = i;
pageBtn.onclick = () => {
currentPage = i;
renderPages();
window.scrollTo({ top: 0, behavior: "smooth" });
};
paginationBar.appendChild(pageBtn);
}
const nextBtn = document.createElement("button");
nextBtn.className = "page-btn";
nextBtn.textContent = "Next »";
nextBtn.disabled = currentPage === totalPages;
nextBtn.onclick = () => {
if (currentPage < totalPages) {
currentPage++;
renderPages();
window.scrollTo({ top: 0, behavior: "smooth" });
}
};
paginationBar.appendChild(nextBtn);
}
function filterIndex() {
const query = filterInput ? filterInput.value.toLowerCase().trim() : "";
currentPage = 1;
currentFilteredList = topPages.filter(site => {
const matchesCat = activeCategory === "All" || site.cat === activeCategory;
const matchesQuery =
site.name.toLowerCase().includes(query) ||
site.cat.toLowerCase().includes(query) ||
site.url.toLowerCase().includes(query);
return matchesCat && matchesQuery;
});
renderPages();
}
// Build category filter buttons on webindex.html
if (categoryBar) {
const categories = ["All", ...new Set(topPages.map(site => site.cat))];
categories.forEach(cat => {
const btn = document.createElement("button");
btn.className = "cat-pill" + (cat === "All" ? " active" : "");
btn.textContent = cat;
btn.onclick = () => {
document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
btn.classList.add("active");
activeCategory = cat;
filterIndex();
};
categoryBar.appendChild(btn);
});
}
renderPages();
