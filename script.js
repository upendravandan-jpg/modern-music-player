const songs = [
    { title: "Akhanda Thaandavam", artist: "Thaman S", src: "music/Akhanda-Thaandavam-Thaman-S-NaaSongs.mp3" },
    { title: "Feel My Love", artist: "KK", src: "music/Feel-My-Love-KK-NaaSongs.mp3" },
    { title: "Nuvvunte", artist: "Sagar", src: "music/Nuvvunte-Sagar-NaaSongs.mp3" },
    { title: "O My Brotheru", artist: "Ravi Varma", src: "music/O-My-Brotheru-Ravi-Varma-NaaSongs.mp3" },
    { title: "Rebel Maniac", artist: "Unknown", src: "music/Rebel Maniac.mp3" },
    { title: "Rebel Saab", artist: "Unknown", src: "music/Rebel Saab.mp3" },
    { title: "Shiva Shiva", artist: "Thaman S", src: "music/Shiva-Shiva-Thaman-S-NaaSongs.mp3" }
];

const images = [
    "images/krishna.jpg",
    "images/krishna1.jpg",
    "images/krishna2.jpg",
    "images/krishna3.jpg",
    "images/krishna4.jpg"
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const listBtn = document.getElementById("listBtn");
const playlistDiv = document.getElementById("playlist");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const visualizer = document.getElementById("visualizer");

let index = 0;
let shuffle = false;
let repeat = false;

/* Load Song */
function loadSong(i) {
    audio.src = songs[i].src;
    title.innerText = songs[i].title;
    artist.innerText = songs[i].artist;
    cover.src = images[i % images.length];
}

/* Playlist */
function createPlaylist() {
    playlistDiv.innerHTML = "";
    songs.forEach((song, i) => {
        const item = document.createElement("div");
        item.innerText = song.title;

        item.onclick = () => {
            index = i;
            loadSong(index);
            audio.play();
            playBtn.innerText = "⏸";
            visualizer.classList.add("play");
        };

        playlistDiv.appendChild(item);
    });
}

listBtn.onclick = () => {
    playlistDiv.classList.toggle("show");
};

/* Controls */
playBtn.onclick = () => {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
        visualizer.classList.add("play");
    } else {
        audio.pause();
        playBtn.innerText = "▶";
        visualizer.classList.remove("play");
    }
};

nextBtn.onclick = () => {
    index = shuffle ? Math.floor(Math.random() * songs.length) : (index + 1) % songs.length;
    loadSong(index);
    audio.play();
};

prevBtn.onclick = () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
};

shuffleBtn.onclick = () => {
    shuffle = !shuffle;
    shuffleBtn.classList.toggle("active");
};

repeatBtn.onclick = () => {
    repeat = !repeat;
    repeatBtn.classList.toggle("active");
};

/* Time + Progress */
audio.ontimeupdate = () => {
    progress.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    currentTimeEl.innerText = formatTime(audio.currentTime);
    durationEl.innerText = formatTime(audio.duration);
};

audio.onended = () => repeat ? audio.play() : nextBtn.onclick();

progressContainer.onclick = e => {
    audio.currentTime = (e.offsetX / progressContainer.offsetWidth) * audio.duration;
};

volume.oninput = () => audio.volume = volume.value;

function formatTime(t) {
    if (isNaN(t)) return "0:00";
    return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}

/* Init */
loadSong(index);
createPlaylist();
