# 🎄 Madaniyu (Ayu) – A Magical Christmas Surprise Website ❤️

A personal, interactive Christmas surprise website dedicated to **Madaniyu (Ayu)** celebrating three years of friendship, memories, laughter, and long-distance care.

## ✨ Tech Stack

- **React + Vite**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- **HTML5 Canvas** (multi-layer snowfall + interactive Snow World cloud)
- **Web Audio API** (optional gentle Christmas music box & chime sound effects)
- **EmailJS (`@emailjs/browser`)** (for sending Ayu's Christmas wishes straight to your Gmail)

---

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure EmailJS in `src/config/email.js` (see step-by-step instructions below).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---

## 📧 EmailJS Setup Instructions (Required for "Make a Wish")

This project uses **only EmailJS** (`@emailjs/browser`) to send Ayu's Christmas wish directly to your email inbox.

### STEP 1 – Create an EmailJS Account
1. Visit [https://dashboard.emailjs.com/](https://dashboard.emailjs.com/)
2. Create a free account and sign in.

### STEP 2 – Connect Gmail
1. Open **Email Services** in the EmailJS dashboard.
2. Click **Add New Service**.
3. Select **Gmail** and connect your personal Gmail account.
4. Save the **Service ID** (e.g., `service_xxxxxxx`).

### STEP 3 – Create Email Template
1. Open **Email Templates** and click **Create New Template**.
2. Set the recipient email (**To Email**) to your personal Gmail address.
3. Use this exact template:

**Subject:**
```text
🎄 A New Christmas Wish Has Arrived from Ayu!
```

**Email Body:**
```text
Hello!

Someone special has just made a Christmas wish.

Name: Madaniyu (Ayu)

Her Christmas Wish:

{{wish_message}}

Submission Date & Time:

{{submission_time}}

A little Christmas surprise is waiting!
```

4. Save the template and copy the **Template ID** (e.g., `template_xxxxxxx`).

### STEP 4 – Get Public Key
1. Open **Account → General** in the EmailJS dashboard.
2. Copy your **Public Key**.

### STEP 5 – Configure `src/config/email.js`
Open `src/config/email.js` and replace the placeholder constants with your real credentials:

```js
export const EMAILJS_SERVICE_ID = 'your_service_id';
export const EMAILJS_TEMPLATE_ID = 'your_template_id';
export const EMAILJS_PUBLIC_KEY = 'your_public_key';
```

> ⚠️ **Security Note:** EmailJS Public Key is designed for browser-side integration (such as GitHub Pages). In the EmailJS dashboard, configure allowed domains and abuse protection before deploying.

### STEP 6 – Email Testing Checklist
- Submit a sample Christmas wish and confirm it arrives in your Gmail inbox (check Spam if needed).
- Test empty input validation (clicking **Make a Wish ✨** with an empty box shows a friendly prompt).
- Test duplicate submission prevention (button disables while sending).
- Test on both mobile and desktop viewports.
