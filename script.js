let currentAudio = null;
let currentIcon = null;
let currentContainer = null;

const mainVideo = document.getElementById("main-video");

// Handle icon clicks
document.querySelectorAll(".icon").forEach(icon => {
  const soundName = icon.getAttribute("data-sound");
  const container = icon.closest(".icon-container");

  icon.addEventListener("click", () => {
    const isPlaying = icon.classList.contains("playing");

    if (isPlaying) {
      stopMedia(icon, container);
    } else {
      if (currentIcon && currentIcon !== icon) {
        stopMedia(currentIcon, currentContainer);
      }
      playMedia(icon, soundName, container);
    }
  });

  // Hover tilt effect
  icon.addEventListener("mousemove", (e) => {
    const rect = icon.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / 20).toFixed(2);
    const rotateY = (x / 20).toFixed(2);
    icon.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

// ▶️ Play audio + video
function playMedia(icon, soundName, container) {
  stopMedia(currentIcon, currentContainer); // ensure no overlap

  const audio = new Audio(`sounds/${soundName}.mp3`);
  currentAudio = audio;
  currentIcon = icon;
  currentContainer = container;

  audio.play().catch(() => console.warn('Audio failed to play'));

  // Load and play video
  if (mainVideo) {
    mainVideo.src = `videos/${soundName}.mp4`;
    mainVideo.currentTime = 0;
    mainVideo.muted = true;
    mainVideo.style.opacity = 0; // fade-in
    mainVideo.play().then(() => {
      mainVideo.style.transition = 'opacity 1s ease';
      mainVideo.style.opacity = 1;
    });
  }

  icon.classList.add("playing", "rippling");
  container?.classList.add("playing");

  setTimeout(() => icon.classList.remove("rippling"), 500);
  createFloatingNotes(icon);

  // Stop everything on audio end
  audio.onended = () => stopMedia(icon, container);
}

// ⏹️ Stop media playback
function stopMedia(icon, container) {
  if (!icon) return;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  if (mainVideo) {
    mainVideo.pause();
    mainVideo.removeAttribute("src");
    mainVideo.load();
    mainVideo.style.opacity = 0.5;
  }

  icon.classList.remove("playing");
  container?.classList.remove("playing");

  currentIcon = null;
  currentContainer = null;
}

// 🎶 Floating musical note animation
function createFloatingNotes(icon) {
  const notes = ['🎵', '🎶', '♩', '♪'];
  const note = document.createElement('div');
  note.className = 'note';
  note.textContent = notes[Math.floor(Math.random() * notes.length)];

  const iconRect = icon.getBoundingClientRect();
  note.style.left = `${iconRect.left + iconRect.width / 2}px`;
  note.style.top = `${iconRect.top}px`;

  document.getElementById('floating-notes').appendChild(note);
  setTimeout(() => note.remove(), 3000);
}

// ✨ Sparkle trail on cursor
document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.style.left = `${e.clientX}px`;
  sparkle.style.top = `${e.clientY}px`;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 600);
});
