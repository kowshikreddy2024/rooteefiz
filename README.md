## Run Locally

<<<<<<< HEAD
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
2. Enter the custom domain you purchased from GoDaddy (`rooteefiz.com`) and click **Add**.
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
=======
**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`

2. Run the app:
   `npm run dev`

---

## 🚀 Deployment (Netlify + GoDaddy)

This project is configured for seamless deployment to Netlify.

---

### Step 1: Deploy to Netlify

1. Create a free account on Netlify and link your GitHub account.

2. In the Netlify Dashboard, click **"Add new site" → "Import an existing project"**.

3. Select your `rooteefiz` repository.

4. Configure build settings:

   * **Build Command:**

     ```
     npm run build
     ```
   * **Publish Directory:**

     ```
     dist
     ```

5. Click **Deploy site**.
   Netlify will build and deploy your app, giving you a temporary `.netlify.app` domain.

---

### ⚠️ Important: Fix Routing (for SPA)

If your app uses client-side routing (React Router or similar), create a file:

```
public/_redirects
```

Add:

```
/*    /index.html   200
```

---

### Step 2: Map GoDaddy Custom Domain

Once deployed:

1. In Netlify dashboard → **Site settings → Domain management**
2. Click **Add custom domain**
3. Enter your domain (`rooteefiz.com`)
4. Netlify will provide DNS configuration details

---

### Step 3: Configure DNS in GoDaddy

1. Log in to your GoDaddy account
2. Go to **My Products → Domain Portfolio**
3. Select your domain → **DNS Management**

---

#### Option A (Recommended): Use Netlify Nameservers

1. In Netlify → Domain settings → choose **Use Netlify DNS**
2. You’ll get nameservers like:

   ```
   dns1.pxx.nsone.net
   dns2.pxx.nsone.net
   ```
3. In GoDaddy:

   * Go to **Nameservers**
   * Replace with Netlify nameservers
   * Save changes

---

#### Option B: Manual DNS Setup

If you prefer staying on GoDaddy DNS:

* Add A Record:

  * Type: `A`
  * Name: `@`
  * Value: `75.2.60.5`

* Add CNAME:

  * Type: `CNAME`
  * Name: `www`
  * Value: `your-site-name.netlify.app`

---

### ⏳ DNS Propagation

* Can take **a few minutes to 24–48 hours**
* Netlify will automatically provision **free HTTPS (SSL)** once verified

---

## 🧠 Notes

* Ensure your Vite config includes:

  ```
  base: '/'
  ```
* Publish folder must always be `dist`
* Case-sensitive file imports matter (Netlify runs on Linux)

---

## ✅ Done!

Once DNS is configured:

* Your site will be live at your custom domain
* HTTPS will be automatically enabled
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
