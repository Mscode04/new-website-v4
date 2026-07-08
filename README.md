# ZLAQA Landing Page Architecture & Configuration Guide

Welcome to the ZLAQA AI Labs landing page repository. This documentation provides a comprehensive guide to configuration, user flow customizations, branding assets, responsive layout features, and modular code architecture.

---

## 🚀 Centralized Configuration (`src/config/site.ts`)

To maximize maintainability and allow fast configuration shifts, all external URLs, WhatsApp parameters, and redirect behaviors are centralized inside:
👉 [src/config/site.ts](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/config/site.ts)

### 1. Waitlist Toggle vs. Live Redirection
By default, the platform is configured to intercept signup, signin, and testing actions to collect early access waitlist participants via the custom modal.
* **To activate the Waitlist Modal:** Set `useWaitlist: true`
* **To bypass the Waitlist and redirect directly to the live Railway App:** Set `useWaitlist: false`

```typescript
export const siteConfig = {
  // Toggle waitlist modal click interception
  useWaitlist: true, 

  authUrls: {
    login: "https://zlaqa-development-production.up.railway.app/accounts/login/",
    register: "https://zlaqa-development-production.up.railway.app/register/",
    base: "https://zlaqa-development-production.up.railway.app/",
  },
  
  whatsapp: {
    number: "918089124307",
    getLink: (name: string, phone: string, designation: string) => {
      const text = `Hello ZLAQA Team,\n\nI would like to join the ZLAQA waitlist.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Designation:* ${designation}`;
      return `https://wa.me/918089124307?text=${encodeURIComponent(text)}`;
    }
  }
};
```

---

## 📦 Waitlist System Flow & UI Components

### 1. The Waitlist Modal (`src/components/layout/WaitlistModal.tsx`)
A high-converting, premium-styled overlay featuring:
* **Clean Backdrop:** A dark backdrop blurred overlay (`backdrop-blur-md`) with smooth opacity transitions.
* **Visual Glows:** Absolute background gradients tailored to ZLAQA’s brand colors (light green glow `#9DDB2C`).
* **Close Action:** A simple, high-contrast close button (`✕`) at the top right of the modal card.
* **Form Inputs:** Collects Full Name, Phone Number, and Designation.

### 2. Phone Input Validation (Verified & Required)
To prevent incorrect entries and spam, the phone number field includes built-in verification rules:
* Strips all non-digit and non-plus characters (`+` is allowed).
* Validates that the total length of the phone number is between **10 and 15 digits**.
* If validation fails:
  * The input border turns red (`border-red-500`).
  * A clear error message appears (`Please enter a valid phone number (10-15 digits).`) below the field.
  * Submission is blocked until corrected.
* The error state is automatically reset when the user resumes typing or when the modal is closed and reopened.

### 3. Automated 1-Second Redirect
Once the user submits a valid form, the modal updates to the Success state:
* Displays a green checkmark badge.
* Shows copywriting confirmation: *"You're on the list! We will definitely keep you updated with the latest from ZLAQA AI Labs."*
* The manual WhatsApp transition button has been removed for a hands-free experience.
* A React `useEffect` triggers a **1-second delay timer** that automatically opens the custom pre-formatted WhatsApp link in a new window/tab, then closes and resets the modal.

---

## 📱 Responsive Floating "Q" Logo Button

The floating icon at the bottom-right has been redesigned to support ZLAQA branding and layout responsiveness:
* **New Asset:** Displays the premium ZLAQA "Q" logo image (`/logo-q.png.png`).
* **Interactive Trigger:** Clicking the button dispatches a custom event to open the Waitlist Modal.
* **Layout Responsiveness:**
  * **Desktop sizes:** Rendered at `w-14 h-14` with a centered `w-7 h-7` logo image.
  * **Mobile/Phone sizes:** Automatically scaled down to `w-11 h-11` with a `w-5 h-5` logo image to prevent occlusion of text and CTA buttons on narrow viewports.
  * Features a pulsing indicator dot (`#9DDB2C`) to guide user interaction.

---

## 🎨 Creative Enhancements & Optimization

### 1. Catchy Copywriting for Interactive Buttons
Standard CTAs have been professionalized to increase click-through rates:
* **Features Section:** `Experience ZLAQA in action` (previously *Explore all features*)
* **Founders Section:** `More about ZLAQA` (previously *Learn more about our story*)
* **Doctors Teaser Section:** `Empower your clinic` & `Partner with ZLAQA` (previously generic text)
* **Live Pulse Row Link:** `Inside the pulse` (previously *View more*)

### 2. Footer Brand Optimization
* The standard text-based heading `ZLAQA AI` in the dark footer has been replaced with the high-resolution white logo image `zlaqa-logo-white.png`. This maintains high contrast and visual alignment.

---

## 📈 Free-Tier Tools & Analytics Integration

All monitoring, SEO, tracking, and security systems integrated here are **100% free to use** with no paid subscriptions required.

### 1. Google Analytics 4 (Free)
* **Measurement ID:** `G-XK37D6DG23`
* **Implementation:** Integrated globally in [layout.tsx](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/app/layout.tsx) using the optimized Next.js `next/script` loader (`strategy="afterInteractive"`).

### 2. Microsoft Clarity (100% Free Heatmaps & Sessions)
* **Implementation:** Loaded conditionally in [layout.tsx](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/app/layout.tsx) if `siteConfig.clarity.projectId` is set.
* Microsoft Clarity records session replays and renders visual scroll/click heatmaps. It is free forever with no traffic limits or pricing paywalls.

### 3. SEO & Indexing (Native Metadata Route & Schema)
* **Robots.txt:** Generated dynamically via [robots.ts](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/app/robots.ts) using the Next.js Metadata Route API.
* **Sitemap.xml:** Automatically generated via [sitemap.ts](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/app/sitemap.ts) to index all landing page endpoints.
* **Structured JSON-LD Data:** Embedded as `MedicalOrganization` structured schema in [page.tsx](file:///c:/Users/HP/Desktop/Zlaqa-Landing/src/app/page.tsx) to feed Google Knowledge Graph and Entity SEO.

### 4. AI Search Engine Optimization (`llms.txt`)
* **Location:** [public/llms.txt](file:///c:/Users/HP/Desktop/Zlaqa-Landing/public/llms.txt)
* **Purpose:** Provides a structured, markdown-based summary of core AI capabilities and routes for search crawlers like Perplexity, ChatGPT Search, Gemini, and Claude.

### 5. Native HTTP Security Headers
* **Implementation:** Configured inside the root [next.config.js](file:///c:/Users/HP/Desktop/Zlaqa-Landing/next.config.js) file.
* **Enforced Headers:** Includes `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: origin-when-cross-origin`, and `Strict-Transport-Security` to enhance site security natively without third-party firewalls.

---

## 🛠️ Verification & Development Commands

### Running Locally
To launch the development server:
```bash
npm run dev
```

### Build Check
To compile the static production bundles and check for TypeScript or syntax compilation warnings:
```bash
npm run build
```
