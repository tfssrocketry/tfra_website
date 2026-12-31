# Hostinger deployment

The tracked index.html, public assets, route folders and .data files are generated for static hosting at https://tfssrocketry.com/. Deploy the main branch to the website document root. Keep .htaccess in place to restrict access to project sources. For a manual upload use only the contents of dist/hostinger/client, including .htaccess.

To refresh the static pages with Node 24 or later and npm, install the dependencies with bun install --frozen-lockfile, then run npm run build:hostinger from the project root. Copy the contents of dist/hostinger/client into the deployment root before committing. Remove obsolete generated routes when deleting pages. Never copy the server build, .env files or PocketBase database.

The static form opens a draft in the visitor’s email client. Visitors must send the draft themselves. The normal Node build still supports PocketBase.
