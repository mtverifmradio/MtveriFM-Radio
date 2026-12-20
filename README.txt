MTVERIFM RADIO — NEW TEST WEBSITE

This is a separate static website project. It does not modify your existing live website.

DEPLOY
1. Extract this ZIP on your computer.
2. In Netlify, open the NEW test project (not the old live project).
3. Use Deploy manually / drag-and-drop.
4. Upload the extracted folder containing index.html, styles.css, config.js and script.js.

LIVE RADIO
The public listener stream is configured in config.js:
https://stream.laut.fm/mtverifmradio

The player starts only after a visitor presses Play. Browsers generally block autoplay with sound.

IMPORTANT SECURITY
Never put your laut.fm broadcast password, BUTT password, Icecast source password, or admin credentials in this website. The site only needs the public listener stream URL.

SOCIAL LINKS
Update the public links in config.js when you are ready. The SoundCloud and social URLs are placeholders until confirmed.

This project is static HTML/CSS/JavaScript. No server, database, or audio-file hosting is required.