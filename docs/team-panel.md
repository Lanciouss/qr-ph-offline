# QR Ph Team

The team build retains the payment card, QR display, and PNG export from QR Ph Offline. Admins approve or disable recipients, generate QRs, and see the last 100 generations.

## Configure the admin workspace

1. Create a Supabase project and run [team.sql](../supabase/team.sql) in the SQL Editor.
2. Disable public signups in Supabase Auth. Create a named account for each approved admin under **Authentication → Users**, then insert their UUID into `public.team_members` with the role `admin`. Removing the membership revokes access to the team API.
3. Connect the GitHub repository to the Vercel project and set **Production → Branch Tracking** to `team-admin-panel`. Vercel Hobby is for personal or noncommercial use. [Vercel terms](https://vercel.com/legal/terms#hobby-plan)
4. Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SECRET_KEY` in Vercel's Production environment and deploy the branch. Keep the secret key in server environment variables. The included `vercel.json` selects the admin build.
5. Sign in as an admin. Under **Manage recipients**, upload or paste a receiving QR issued by your bank or wallet. Confirm the recipient and amount with the intended payment apps before using any generated QRs.

To develop locally, run `npm ci` and `npm test`. Use `npx vercel dev` with Supabase configured to exercise the sign-in and API.

History records QR generation. Confirm payments in the receiving bank or wallet. Disabling a recipient prevents future generation through the panel. QRs already issued can still be scanned.

The existing `npm run build` command still produces the standalone offline HTML file.
