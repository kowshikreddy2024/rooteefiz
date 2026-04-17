# rooteefiz

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3a965c6a-00b0-4b17-94c0-beaa561246ad

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## 🚀 Deployment (Vercel + GoDaddy)

This project is configured for seamless deployment to Vercel.

### Step 1: Deploy to Vercel
1. Create a free account on [Vercel](https://vercel.com/) and link your GitHub account.
2. In the Vercel Dashboard, click **"Add New..."** > **"Project"**.
3. Import your `rooteefiz` GitHub repository.
4. Vercel will auto-detect **Vite** as the framework.
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Vercel will automatically build and deploy your site, providing you with a temporary `.vercel.app` domain.
*(Note: A `vercel.json` file is already included in this repository to handle proper routing for your application.)*

### Step 2: Map GoDaddy Custom Domain
Once your app is successfully deployed to Vercel:
1. In your Vercel project dashboard, go to **Settings** > **Domains**.
2. Enter the custom domain you purchased from GoDaddy (e.g., `yourdomain.com`) and click **Add**.
3. Vercel will generate the DNS records you need to add to GoDaddy. Typically, these are an A Record and a CNAME Record.

### Step 3: Configure DNS in GoDaddy
1. Log in to your [GoDaddy Account](https://sso.godaddy.com/).
2. Go to **My Products** > **Domain Portfolio**.
3. Click on your domain name to access the **Domain Settings**.
4. Select **DNS** to manage your DNS records.
5. **Delete any existing A records** for `@` (such as GoDaddy's default "Parked" IP).
6. **Add the Vercel A Record:**
   - Type: `A`
   - Name: `@`
   - Data: `76.76.21.21` (Verify this IP on your Vercel dashboard)
   - TTL: `600 seconds` (or lowest available)
7. **Add the Vercel CNAME Record:**
   - Type: `CNAME`
   - Name: `www`
   - Data: `cname.vercel-dns.com`
   - TTL: `1 Hour`
8. Save your changes. 

> **Note:** DNS propagation can take anywhere from a few minutes up to 48 hours. Vercel will automatically provision a free SSL certificate for your domain once the DNS changes are verified.
