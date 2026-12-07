# QR Ph Team

The team build retains the payment card, QR display, and PNG export from QR Ph Offline. Admins approve or disable recipients. Staff can generate QRs for approved recipients, and team members can see the last 100 generations.

## Run the demo

```sh
npm ci
npm test
npm run build:team
npm run start:team
```

Open [localhost:8081](http://127.0.0.1:8081). Use the **Enter as admin** and **Enter as staff** buttons to try both roles. The demo uses sample recipients and stores its history in the current browser. Demo QRs encode a reserved example URL.

For Vercel Hobby, deploy the project with the included `vercel.json` and leave `QR_TEAM_MODE` unset. Hobby is for personal or noncommercial use. [Vercel terms](https://vercel.com/legal/terms#hobby-plan)

## Configure a signed-in workspace

1. Create a Supabase project and run [team.sql](../supabase/team.sql) in the SQL Editor.
2. Disable public signups and create team accounts under **Authentication → Users**. Create an authenticated user with an email and password, then insert that user's UUID into `public.team_members` with the role `admin` or `staff`. Removing a membership revokes access to the team API.
3. Set `QR_TEAM_MODE=live`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY` in the host's deployment settings and rebuild. The secret key belongs in server environment variables. Use Supabase's current publishable and secret API keys.
4. Sign in as an admin. Under **Manage recipients**, upload or paste a receiving QR issued by your bank or wallet. Confirm the recipient and amount with the intended payment apps before using any generated QRs.

History records QR generation. Confirm payments in the receiving bank or wallet. Disabling a recipient prevents future generation through the panel. QRs already issued can still be scanned.

The existing `npm run build` command still produces the standalone offline HTML file.
