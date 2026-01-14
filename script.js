const data = {
    avatar: "img/avatar.png",
    name: "makinta",
    bio: "Everyhere",
    links: [
        { name: "Telegram", url: "https://t.me/itsillia" },
        { name: "Discord", url: "https://discord.com/ilyatetsiv" },
        { name: "Steam", url: "https://steamcommunity.com/id/whyillia/" }
    ]
};

document.getElementById("avatar").src = data.avatar;
document.getElementById("name").textContent = data.name;
document.getElementById("bio").textContent = data.bio;

const linksContainer = document.getElementById("links");
linksContainer.innerHTML = "";

data.links.forEach((link, i) => {
    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.name;
    a.className = "btn";
    a.style.animation = `btnFadeIn 0.5s forwards`;
    a.style.animationDelay = `${0.5 + i * 0.5}s`;
    linksContainer.appendChild(a);
});
