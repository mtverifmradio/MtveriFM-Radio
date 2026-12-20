(() => {
  const config = window.MTVERIFM_CONFIG || {};
  const audio = document.getElementById("radioAudio");
  const playButton = document.getElementById("playButton");
  const playIcon = document.getElementById("playIcon");
  const playerState = document.getElementById("playerState");
  const playerHint = document.getElementById("playerHint");
  const livePanel = document.querySelector(".live-panel");
  const streamUrl = config.streamUrl || "";

  audio.src = streamUrl;
  audio.addEventListener("playing", () => {
    playIcon.textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Pause radio");
    playerState.textContent = "NOW PLAYING";
    playerHint.textContent = "You are listening to MtveriFM Radio.";
    livePanel.classList.add("is-playing");
  });
  audio.addEventListener("pause", () => {
    playIcon.textContent = "▶";
    playButton.setAttribute("aria-label", "Play radio");
    playerState.textContent = "PAUSED";
    livePanel.classList.remove("is-playing");
  });
  audio.addEventListener("waiting", () => {
    playerState.textContent = "CONNECTING…";
    playerHint.textContent = "Connecting to the live stream. Please wait.";
  });
  audio.addEventListener("error", () => {
    playerState.textContent = "STREAM UNAVAILABLE";
    playerHint.textContent = "The stream could not be reached. Please try again in a moment.";
    playIcon.textContent = "▶";
    livePanel.classList.remove("is-playing");
  });

  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      playerState.textContent = "CONNECTING…";
      playerHint.textContent = "Connecting to MtveriFM…";
      try { await audio.play(); }
      catch (err) {
        playerState.textContent = "TAP TO RETRY";
        playerHint.textContent = "Playback was blocked or the connection failed. Press play to try again.";
      }
    } else {
      audio.pause();
    }
  });

  const setLink = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  setLink("soundcloudLink", config.soundcloudUrl);
  setLink("soundcloudContactLink", config.soundcloudUrl);
  setLink("mixcloudLink", config.mixcloudUrl);
  setLink("youtubeLink", config.youtubeUrl);
  setLink("instagramLink", config.instagramUrl);

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.innerHTML = open ? 'CLOSE <span>×</span>' : 'MENU <span>＋</span>';
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = 'MENU <span>＋</span>';
  }));
  document.getElementById("year").textContent = new Date().getFullYear();
})();