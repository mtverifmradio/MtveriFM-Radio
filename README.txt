MTVERIFM RADIO — CMS-READY SITE

This version keeps the existing MtveriFM design and public laut.fm listener stream.
It adds content files and a Pages CMS configuration.

IMPORTANT:
- Do not upload passwords or private broadcast credentials.
- The public stream URL remains in config.js.
- The CMS edits website content through GitHub. It does not provide a visual design editor.
- The Netlify project must be connected to this GitHub repository and deploy from the main branch.

CONTENT MANAGEMENT:
1. Sign in to https://app.pagescms.org with GitHub.
2. Install/authorize the Pages CMS GitHub App for the account that owns MtveriFM-Radio.
3. Open the MtveriFM-Radio repository and select the main branch.
4. Pages CMS reads .pages.yml automatically.
5. Edit Site Settings, Shows & Sessions, Radio Schedule, or Guest Mixes.
6. Save changes. Each save commits to GitHub. Netlify publishes when its Git integration is connected.

MEDIA:
Uploaded guest cover images are stored in /uploads and referenced by the website.

DEPLOY:
The repository root should contain index.html, styles.css, config.js, script.js, .pages.yml, content/, and uploads/.
