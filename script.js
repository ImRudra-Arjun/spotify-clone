// PLAYLIST DATA

const playlists = {
  dhurandhar: {
    title: "Dhurandhar",
    description: "Powerful tracks from Dhurandhar",
    cover: "covers/dsong3.png",
    songs: [
      { name: "Ishq Jalakar", artist: "Shahzad Ali", file: "songs/dsong1.mp3", cover: "covers/dsong1.png" },
      { name: "Gehra Hua", artist: "Arijit Singh", file: "songs/dsong2.mp3", cover: "covers/dsong2.png" },
      { name: "Lutt Leh Gaya", artist: "Simran Choudhary", file: "songs/dsong3.mp3", cover: "covers/dsong3.png" },
      { name: "Run Down The City", artist: "Reble", file: "songs/dsong4.mp3", cover: "covers/dsong4.png" },
      { name: "Shararat", artist: "Madhubanti Bagchi", file: "songs/dsong5.mp3", cover: "covers/dsong5.png" }
    ]
  },

  happyhits: {
    title: "Happy Hits!",
    description: "Hits to boost your mood",
    cover: "covers/song1.png",
    songs: [
      { name: "Shape of You", artist: "Ed Sheeran", file: "songs/song1.mp3", cover: "covers/song1.png" },
      { name: "Dhakkad", artist: "Raftaar", file: "songs/song2.mp3", cover: "covers/song2.png" },
      { name: "Unstoppable", artist: "Sia", file: "songs/song3.mp3", cover: "covers/song3.png" }
    ]
  }
};


  // DOM ELEMENTS
const songUL = document.getElementById("songUl");

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const coverImg = document.getElementById("cover");
const songName = document.querySelector(".songinfo .name");
const songArtist = document.querySelector(".songinfo .artist");

const seekbar = document.querySelector(".seekbar");
const circle = document.querySelector(".circle");
const songTime = document.querySelector(".songtime");


  // STATE
let currentPlaylist = null;
let currentSongIndex = 0;



  // PLAYLIST CARD SETUP

document.querySelectorAll(".card").forEach(card => {
  const key = card.dataset.playlist;
  const p = playlists[key];

  card.innerHTML = `
    <div class="play">
      <svg width="50" height="50" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="#00c853"/>
        <polygon points="10,8 17,12 10,16" fill="black"/>
      </svg>
    </div>
    <img src="${p.cover}">
    <h3>${p.title}</h3>
    <p>${p.description}</p>
  `;

  card.addEventListener("click", () => loadPlaylist(key));
});


  // LOAD PLAYLIST
function loadPlaylist(key) {
  currentPlaylist = key;
  songUL.innerHTML = "";

  playlists[key].songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="music.svg">
      <div class="info">
        <div>${song.name}</div>
        <div>${song.artist}</div>
      </div>
      <img class="song-play" data-index="${index}" src="play.svg">
    `;
    songUL.appendChild(li);
  });
}


  // SONG CLICK (EVENT DELEGATION)
songUL.addEventListener("click", e => {
  if (!e.target.classList.contains("song-play")) return;

  currentSongIndex = Number(e.target.dataset.index);
  playSong();
});



  // PLAY SONG
function playSong() {
  const song = playlists[currentPlaylist].songs[currentSongIndex];

  audio.src = song.file;
  audio.play();

  coverImg.src = song.cover;
  songName.innerText = song.name;
  songArtist.innerText = song.artist;

  playBtn.src = "pause.svg";
}


  // PLAY / PAUSE
playBtn.addEventListener("click", () => {
  if (!audio.src) return;

  if (audio.paused) {
    audio.play();
    playBtn.src = "pause.svg";
  } else {
    audio.pause();
    playBtn.src = "play.svg";
  }
});


  // PREV / NEXT
prevBtn.addEventListener("click", () => {
  if (!currentPlaylist) return;

  currentSongIndex =
    (currentSongIndex - 1 + playlists[currentPlaylist].songs.length) %
    playlists[currentPlaylist].songs.length;

  playSong();
});

nextBtn.addEventListener("click", () => {
  if (!currentPlaylist) return;

  currentSongIndex =
    (currentSongIndex + 1) %
    playlists[currentPlaylist].songs.length;

  playSong();
});


  // SEEK BAR
audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100 || 0;
  circle.style.left = `${percent}%`;

  songTime.innerText =
    formatTime(audio.currentTime) + " / " + formatTime(audio.duration);
});

seekbar.addEventListener("click", e => {
  const rect = seekbar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  audio.currentTime = percent * audio.duration;
});



  // TIME FORMAT
function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
