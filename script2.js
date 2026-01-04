// ---------- Default Movies with 'video' sample URL for demo ----------
const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi",
    img: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF894,1000_QL80_.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    img: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_UF894,1000_QL80_.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    img: "https://originalvintagemovieposters.com/wp-content/uploads/2020/03/Dark-Knight-70822-scaled-1383x2048.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Avengers: Endgame",
    genre: "Action",
    img: "https://m.media-amazon.com/images/I/81ai6zx6eXL._AC_UF894,1000_QL80_.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Titanic",
    genre: "Romance",
    img: "https://c8.alamy.com/comp/PXNB80/titanic-original-movie-poster-PXNB80.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Joker",
    genre: "Drama",
    img: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2019/11/IMG_2167-2.jpeg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "The Batman",
    genre: "Action",
    img: "https://brian.carnell.com/wp-content/uploads/2022/01/the-batman-poster-01-1200x1778.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Avatar: The Way of Water",
    genre: "Sci-Fi",
    img: "https://pbs.twimg.com/media/FVESicTWUAA57gu.jpg:large",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Black Panther",
    genre: "Action",
    img: "https://i.redd.it/f9wb3meilaj21.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Dune",
    genre: "Sci-Fi",
    img: "http://www.beautifulballad.org/wp-content/uploads/2024/01/dune-part-two-DUNE2_VERT_MAIN_2764x4096_DOM_REV_rgb.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Forrest Gump",
    genre: "Drama",
    img: "https://shatpod.com/movies/wp-content/uploads/yE5d3BUhE8hCnkMUJOo1QDoOGNz-scaled.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    title: "Oppenheimer",
    genre: "Drama",
    img: "https://m.media-amazon.com/images/S/pv-target-images/38357a3f1a8638010d49d72613cc0f6f16cce21d5f8067172619c090540c90b4.jpg",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

// GENRE BUTTONS
const genres = ["All", ...new Set(movies.map((m) => m.genre))];
const genreButtonsDiv = document.getElementById("genreButtons");

genres.forEach((g) => {
  const btn = document.createElement("button");
  btn.className = "btn btn-danger";
  btn.innerText = g;
  btn.onclick = () => filterByGenre(g, btn);
  genreButtonsDiv.appendChild(btn);
});

// MOVIE GRID
const movieGrid = document.getElementById("movieGrid");

function displayMovies(list) {
  movieGrid.innerHTML = "";

  list.forEach((movie) => {
    const col = document.createElement("div");
    col.className = "col-md-3";

    col.innerHTML = `
  <div class="card fixed-card text-white movie-card"
       data-title="${escapeHtml(movie.title)}"
       data-video="${movie.video}">

    <!-- IMAGE + PREVIEW VIDEO -->
    <div class="image-box">
      <img src="${movie.img}" alt="${escapeHtml(movie.title)}" />

      <video class="preview-video" muted loop preload="metadata">
        <source src="${movie.video}" type="video/mp4">
      </video>

      <!-- OVERLAY -->
      <div class="movie-overlay">
        <div class="play-icon">▶</div>

        <div class="movie-controls">
          <button class="mini-btn btn-rew">⟲</button>
          <button class="mini-btn btn-play">Play</button>
          <button class="mini-btn btn-fwd">⟳</button>
        </div>
      </div>
    </div>

    <!-- TITLE -->
    <div class="card-body p-1 text-center">
      <h5 class="card-title m-0 small">${escapeHtml(movie.title)}</h5>
    </div>

  </div>
`;


    movieGrid.appendChild(col);

    // attach behavior
    const card = col.querySelector(".fixed-card");
    const preview = card.querySelector(".preview-video");
    const playBtn = card.querySelector(".btn-play");
    const rewBtn = card.querySelector(".btn-rew");
    const fwdBtn = card.querySelector(".btn-fwd");

    // hover to preview
    let previewTimer = null;
    card.addEventListener("mouseenter", () => {
      preview.style.display = "block";
      // try start playing preview (some browsers require interaction — muted helps)
      preview.currentTime = 0;
      const p = preview.play();
      if (p && p.then) p.catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      preview.pause();
      preview.style.display = "none";
    });

    // play opens fullscreen player
    playBtn.addEventListener("click", () => openPlayer(movie));
    // small skip adjustments — these adjust stored resume position when used in card
    rewBtn.addEventListener("click", () => {
      adjustResumePosition(movie.title, -10);
      flashButton(rewBtn);
    });
    fwdBtn.addEventListener("click", () => {
      adjustResumePosition(movie.title, 10);
      flashButton(fwdBtn);
    });
  });
}

// UTIL: escape for attribute safety
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function flashButton(el) {
  el.style.transform = "scale(1.06)";
  setTimeout(() => (el.style.transform = ""), 150);
}

// FILTER BY GENRE
function filterByGenre(genre, btn) {
  document
    .querySelectorAll(".genre-buttons .btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const filtered =
    genre === "All" ? movies : movies.filter((m) => m.genre === genre);
  displayMovies(filtered);
}

// SEARCH MOVIES (Backend) — kept mostly the same; if backend returns movies with poster & title & video, they'll be shown
async function searchMovie() {
  const query = document.getElementById("searchBox").value.trim();
  if (!query) return alert("Please enter a movie name!");

  movieGrid.innerHTML = "<p class='text-center'>Loading...</p>";

  try {
    const response = await fetch("http://127.0.0.1:5000/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movie: query }),
    });

    const data = await response.json();
    // assume backend returns objects with title & poster & video (optional)
    const mapped = data.map((d) => ({
      title: d.title || d.name,
      img: d.poster || "https://via.placeholder.com/200x300",
      video: d.video || movies[0].video,
      genre: d.genre || "Unknown",
    }));
    displayMovies(mapped);
  } catch (e) {
    movieGrid.innerHTML = "<p class='text-danger'>Server error.</p>";
  }
}

document.getElementById("searchBox").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchMovie();
});

// ---------- PLAYER LOGIC (full-screen custom player) ----------
const playerModal = document.getElementById("playerModal");
const mainVideo = document.getElementById("mainVideo");
const btnPlayPause = document.getElementById("btnPlayPause");
const btnRew = document.getElementById("btnRew");
const btnFwd = document.getElementById("btnFwd");
const btnClose = document.getElementById("btnClose");
const progress = document.getElementById("progress");
const timeDisplay = document.getElementById("timeDisplay");
const volume = document.getElementById("volume");
const speed = document.getElementById("speed");

let currentMovie = null; // object
let saveInterval = null;

function openPlayer(movie) {
  currentMovie = movie;
  playerModal.classList.add("show");
  mainVideo.src = movie.video;
  mainVideo.load();

  // restore last position from localStorage
  const key = storageKey(movie.title);
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      const pos = parseFloat(stored);
      if (!Number.isNaN(pos) && pos > 0)
        mainVideo.currentTime = Math.min(pos, 0.99 * mainVideo.duration || pos);
    } catch (e) {}
  }

  // autoplay
  const p = mainVideo.play();
  if (p && p.then) p.catch(() => {});

  btnPlayPause.innerText = "Pause";

  // start save interval every 5s
  if (saveInterval) clearInterval(saveInterval);
  saveInterval = setInterval(() => {
    if (!mainVideo.paused) savePlaybackPosition();
  }, 5000);

  // focus to handle keyboard
  playerModal.focus();
}

function closePlayer() {
  playerModal.classList.remove("show");
  // save position
  savePlaybackPosition(true);
  mainVideo.pause();
  mainVideo.src = "";
  currentMovie = null;
  if (saveInterval) {
    clearInterval(saveInterval);
    saveInterval = null;
  }
}

btnClose.addEventListener("click", closePlayer);
playerModal.addEventListener("click", (e) => {
  if (e.target === playerModal) closePlayer();
});

btnPlayPause.addEventListener("click", () => {
  if (mainVideo.paused) {
    mainVideo.play();
    btnPlayPause.innerText = "Pause";
  } else {
    mainVideo.pause();
    btnPlayPause.innerText = "Play";
  }
});
btnRew.addEventListener("click", () => {
  mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
  flashButton(btnRew);
});
btnFwd.addEventListener("click", () => {
  mainVideo.currentTime = Math.min(
    mainVideo.duration || 0,
    mainVideo.currentTime + 10
  );
  flashButton(btnFwd);
});

volume.addEventListener("input", (e) => {
  mainVideo.volume = parseFloat(e.target.value);
});
speed.addEventListener("change", (e) => {
  mainVideo.playbackRate = parseFloat(e.target.value);
});

// progress updates
mainVideo.addEventListener("timeupdate", () => {
  const pct = mainVideo.duration
    ? (mainVideo.currentTime / mainVideo.duration) * 100
    : 0;
  progress.value = pct;
  timeDisplay.innerText =
    formatTime(mainVideo.currentTime) +
    " / " +
    formatTime(mainVideo.duration || 0);
});

progress.addEventListener("input", (e) => {
  if (mainVideo.duration) {
    const pct = parseFloat(e.target.value) / 100;
    mainVideo.currentTime = pct * mainVideo.duration;
  }
});

mainVideo.addEventListener("play", () => (btnPlayPause.innerText = "Pause"));
mainVideo.addEventListener("pause", () => (btnPlayPause.innerText = "Play"));

// On end: clear saved pos (or keep, user may want restart) — we'll keep but set to 0
mainVideo.addEventListener("ended", () => {
  savePlaybackPosition(true); // save 0 so resume starts from beginning
});

// keyboard shortcuts for player
document.addEventListener("keydown", (e) => {
  if (!playerModal.classList.contains("show")) return;
  if (e.key === " " || e.code === "Space") {
    e.preventDefault();
    btnPlayPause.click();
  }
  if (e.key === "ArrowLeft") {
    mainVideo.currentTime = Math.max(0, mainVideo.currentTime - 10);
  }
  if (e.key === "ArrowRight") {
    mainVideo.currentTime = Math.min(
      mainVideo.duration || 0,
      mainVideo.currentTime + 10
    );
  }
  if (e.key === "Escape") closePlayer();
});

function formatTime(s) {
  if (!s || Number.isNaN(s)) return "0:00";
  const sec = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  const min = Math.floor(s / 60);
  return `${min}:${sec}`;
}

function storageKey(title) {
  return "movie-pos:" + title;
}
function savePlaybackPosition(reset = false) {
  if (!currentMovie) return;
  const key = storageKey(currentMovie.title);
  const val = reset ? 0 : mainVideo.currentTime || 0;
  try {
    localStorage.setItem(key, String(val));
  } catch (e) {}
}

// helper used by mini rew/fwd on cards: adjust stored resume position (not the playing video)
function adjustResumePosition(title, deltaSeconds) {
  const key = storageKey(title);
  let pos = parseFloat(localStorage.getItem(key) || "0");
  if (Number.isNaN(pos)) pos = 0;
  pos = Math.max(0, pos + deltaSeconds);
  localStorage.setItem(key, String(pos));
}

// initialize
displayMovies(movies);

// Save before unload
window.addEventListener("beforeunload", () => {
  if (currentMovie) savePlaybackPosition(true);
});

// small note: autoplay might be blocked in some browsers unless user interacted; previews are muted to increase success





document.addEventListener("mouseover", e => {
  const card = e.target.closest(".movie-card");
  if (!card) return;
  card.querySelector(".preview-video")?.play();
});

document.addEventListener("mouseout", e => {
  const card = e.target.closest(".movie-card");
  if (!card) return;
  const video = card.querySelector(".preview-video");
  if (video) {
    video.pause();
    video.currentTime = 0;
  }
});
