# Updating TFRA

Run the preview from apps/web in PowerShell with the installed dependencies.

    $env:HOST="127.0.0.1"
    $env:NODE_ENV="development"
    node --conditions=development --env-file-if-exists=.env server.ts

The public pages read apps/web/src/data/club.json and contacts.json. PocketBase still handles inquiries through the hosted endpoint. Its old public records no longer drive the pages. Rebuild after editing for production.

- Assign one current season. Use the same season ID on members, rockets and posts. Use a title such as 2026–27 with an en dash. Keep the newest rocket first and set its status to In development. Put flown rockets in descending order with status beginning with Flown.
- Set application_url to a confirmed public application URL to open recruitment. Leave it empty for email registration. Set package_url only for an approved public copy.
- Members without a group appear as leaders. Set group to executive for department listings or competition for the expandable directory. Include only approved public names and images. Do not put private data or Drive links in either file.
- Add confirmed partners to sponsors with id, name, url, logo and tier. Move former partners to pastSponsors in contacts.json. The PocketBase recipient is configured separately in apps/pocketbase/pb_hooks/tfra-inquiry-email.pb.js.
- Add approved image paths to each rocket gallery. Use files under apps/web/public with paths starting with /. Keep originals outside the web root.
- From the project root run python import-flight.py goldeneye FILE with an approved CSV or JSON array. Columns are time (elapsed seconds), altitude (metres above launch), optional event and source. Use increasing elapsed times. The command replaces only that rocket’s sample array. Leave telemetry null until measured data is available. Review labels for private information.
