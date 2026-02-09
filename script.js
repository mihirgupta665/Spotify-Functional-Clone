
let songs = [];
let folder = "";
let currentIndex = -1;   
let currentsong = new Audio();


function convertToMinSec(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
}


function playMusicByIndex(index, pause = false) {
    if (!songs.length) return;

    // 🔁 wrap around (edge cases handled)
    if (index < 0) index = songs.length - 1;
    if (index >= songs.length) index = 0;

    currentIndex = index;

    const track = `songs/${folder}/${songs[currentIndex]}`;
    currentsong.src = track;

    if (!pause) {
        currentsong.play();
        play.src = "img/pause.svg";
    }

    const name = songs[currentIndex]
        .replace(".mp3", "")
        .replaceAll("%20", " ");

    document.querySelector(".songinfo").innerText = name;
    document.querySelector(".songtime").innerText = "00:00 / 00:00";
}


async function getsongs(tempfolder) {
    folder = tempfolder;
    currentIndex = -1;

    const res = await fetch("songs/albums.json");
    const albums = await res.json();

    const album = albums.find(a => a.folder === folder);
    songs = album.songs;

    const songUL = document.querySelector(".songlist ul");
    songUL.innerHTML = "";

    songs.forEach((song, index) => {
        const clean = song.replace(".mp3", "");
        const parts = clean.split("-");
        const title = parts[0];
        const artist = parts[1] || "";

        songUL.innerHTML += `
        <li>
            <img src="img/music.svg">
            <div class="info">
                <div>${title}</div>
                <div>- ${artist}</div>
            </div>
            <img class="listplay" width="40" src="img/musicplay.svg">
        </li>`;
    });

    Array.from(songUL.children).forEach((li, i) => {
        li.addEventListener("click", () => {
            playMusicByIndex(i);
        });
    });
}


async function displayAlbums() {
    const res = await fetch("songs/albums.json");
    const albums = await res.json();

    const cardContainer = document.querySelector(".cardContainer");
    cardContainer.innerHTML = "";

    for (const album of albums) {
        const infoRes = await fetch(`songs/${album.folder}/info.json`);
        const info = await infoRes.json();

        cardContainer.innerHTML += `
        <div class="card" data-folder="${album.folder}">
            <div class="play">
                <img src="img/musicplay.svg" width="45">
            </div>
            <img src="songs/${album.folder}/cover.jpg">
            <h2>${info.title}</h2>
            <p>${info.description}</p>
        </div>`;
    }

    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", async () => {
            await getsongs(card.dataset.folder);
            playMusicByIndex(0); // ▶️ always start from first song
        });
    });
}


async function main() {
    document.querySelector(".songinfo").innerText = "Please Select a Song to Play";
    document.querySelector(".songtime").innerText = "00:00 / 00:00";

    await displayAlbums();

    play.addEventListener("click", () => {
        if (!currentsong.src) return;

        if (currentsong.paused) {
            currentsong.play();
            play.src = "img/pause.svg";
        } else {
            currentsong.pause();
            play.src = "img/musicplay.svg";
        }
    });

    previous.addEventListener("click", () => {
        if (currentIndex === -1) return;
        playMusicByIndex(currentIndex - 1);
    });

    next.addEventListener("click", () => {
        if (currentIndex === -1) return;
        playMusicByIndex(currentIndex + 1);
    });

    currentsong.addEventListener("ended", () => {
        // ▶️ auto-play next song
        playMusicByIndex(currentIndex + 1);
    });

    currentsong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerText =
            `${convertToMinSec(currentsong.currentTime)} / ${convertToMinSec(currentsong.duration)}`;

        document.querySelector(".circle").style.left =
            (currentsong.currentTime / currentsong.duration) * 100 + "%";
    });

    document.querySelector(".seekbar").addEventListener("click", e => {
        const percent = e.offsetX / e.target.getBoundingClientRect().width;
        currentsong.currentTime = percent * currentsong.duration;
    });

    document.querySelector(".range input").addEventListener("input", e => {
        currentsong.volume = e.target.value / 100;
    });

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    });

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100%";
    });
}

main();
