(() => {
  const config = window.MTVERIFM_CONFIG || {};
  const audio = document.getElementById("radioAudio");
  const playButton = document.getElementById("playButton");
  const playIcon = document.getElementById("playIcon");
  const playerState = document.getElementById("playerState");
  const playerHint = document.getElementById("playerHint");
  const livePanel = document.querySelector(".live-panel");
  audio.src = config.streamUrl || "";
  audio.addEventListener("playing", () => {
    playIcon.textContent = "Ⅱ"; playButton.setAttribute("aria-label", "Pause radio");
    playerState.textContent = "NOW PLAYING"; playerHint.textContent = "You are listening to MtveriFM Radio.";
    livePanel.classList.add("is-playing");
  });
  audio.addEventListener("pause", () => {
    playIcon.textContent = "▶"; playButton.setAttribute("aria-label", "Play radio");
    playerState.textContent = "PAUSED"; livePanel.classList.remove("is-playing");
  });
  audio.addEventListener("waiting", () => {
    playerState.textContent = "CONNECTING…"; playerHint.textContent = "Connecting to the live stream. Please wait.";
  });
  audio.addEventListener("error", () => {
    playerState.textContent = "STREAM UNAVAILABLE"; playerHint.textContent = "The stream could not be reached. Please try again in a moment.";
    playIcon.textContent = "▶"; livePanel.classList.remove("is-playing");
  });
  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      playerState.textContent = "CONNECTING…"; playerHint.textContent = "Connecting to MtveriFM…";
      try { await audio.play(); } catch (err) {
        playerState.textContent = "TAP TO RETRY"; playerHint.textContent = "Playback was blocked or the connection failed. Press play to try again.";
      }
    } else audio.pause();
  });

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safeUrl = value => {
    try { const u = new URL(value, location.href); return ["http:","https:"].includes(u.protocol) ? u.href : "#"; }
    catch { return "#"; }
  };
  async function loadContent() {
    try {
      const [settings, shows, schedule, guests] = await Promise.all([
        fetch("content/settings.json").then(r=>r.ok?r.json():{}),
        fetch("content/shows.json").then(r=>r.ok?r.json():[]),
        fetch("content/schedule.json").then(r=>r.ok?r.json():[]),
        fetch("content/guest-mixes.json").then(r=>r.ok?r.json():[])
      ]);
      const setText = (id, value) => { const el=document.getElementById(id); if(el && value) el.textContent=value; };
      setText("aboutLead", settings.aboutLead);
      setText("aboutParagraph1", settings.aboutParagraph1);
      setText("aboutParagraph2", settings.aboutParagraph2);
      const links = {
        soundcloudLink:settings.soundcloudUrl, soundcloudContactLink:settings.soundcloudUrl,
        mixcloudLink:settings.mixcloudUrl, youtubeLink:settings.youtubeUrl, instagramLink:settings.instagramUrl
      };
      Object.entries(links).forEach(([id,url])=>{const el=document.getElementById(id);if(el&&url)el.href=safeUrl(url);});
      const showGrid=document.getElementById("showGrid");
      if(showGrid && Array.isArray(shows) && shows.length) {
        showGrid.innerHTML=shows.map((s,i)=>`<article class="show-card ${i===0?"show-featured":""}">
          <div class="show-image image-${esc(s.artworkStyle||"groove")}"><span class="image-index">${String(i+1).padStart(2,"0")}</span><span class="image-word">${esc(s.artworkLabel||s.title||"MTVERIFM")}</span></div>
          <div class="show-info"><div><span class="eyebrow">${esc(s.category||"SHOW")}</span><h3>${esc(s.title||"Untitled show")}</h3></div><span class="arrow">↗</span><p>${esc(s.description||"")}</p></div></article>`).join("");
      }
      const scheduleList=document.getElementById("scheduleList");
      if(scheduleList && Array.isArray(schedule) && schedule.length) {
        scheduleList.innerHTML=schedule.map(s=>`<div class="schedule-row"><span class="schedule-day">${esc(s.day||"")}</span><span class="schedule-time">${esc(s.time||"")}</span><div class="schedule-show-wrap"><div class="schedule-show">${esc(s.showName||"")}</div><div class="schedule-note">${esc(s.note||"")}</div></div></div>`).join("");
      }
      const guestGrid=document.getElementById("guestGrid");
      if(guestGrid && Array.isArray(guests) && guests.length) {
        guestGrid.innerHTML=guests.map(g=>`<article class="guest-card">${g.cover?`<img class="guest-cover" src="${safeUrl(g.cover)}" alt="">`:""}
          <h3>${esc(g.mixTitle||"Guest Mix")}</h3><p>${esc(g.artist||"Guest DJ")}${g.date?" · "+esc(g.date):""}</p>
          ${g.soundcloudUrl?`<a class="text-link" href="${safeUrl(g.soundcloudUrl)}" target="_blank" rel="noopener">SOUNDCLOUD ↗</a>`:""}
          ${g.mixcloudUrl?`<a class="text-link" href="${safeUrl(g.mixcloudUrl)}" target="_blank" rel="noopener">MIXCLOUD ↗</a>`:""}</article>`).join("");
      }
    } catch (e) { console.warn("MtveriFM content could not be loaded; using page defaults.", e); }
  }
  loadContent();
  const toggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.innerHTML=open?'CLOSE <span>×</span>':'MENU <span>＋</span>';});
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.innerHTML='MENU <span>＋</span>';}));
  document.getElementById("year").textContent=new Date().getFullYear();
})();
