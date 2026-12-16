# New Age Machinery — Official Business Website (`www.newagemachinery.in`)

A modern, responsive static B2B industrial machinery catalogue and lead-generation website built with HTML5, CSS3, Tailwind CSS (CDN), and Vanilla JavaScript.

---

## 1. Project Structure

```text
/
├── index.html                  # Homepage (Hero Carousel, Trust, Categories, Featured Machines, Why Us, Industries, CTA)
├── about.html                  # About Us (Company Story, 3-Step Approach, Core Values, Machinery Expertise)
├── products.html               # Product Catalogue (Instant Search, 23 Categories Filter, Group Tabs, Sorting)
├── product-details.html        # Dynamic Product Details (?id=product-slug, Specs Table, Features, Applications)
├── contact.html                # Contact & Enquiry Form (Pre-fills ?product=..., Client Validation, WhatsApp/Email)
├── privacy.html                # Privacy Policy
├── terms.html                  # Terms & Conditions
├── css/
│   └── style.css               # Brand variables (#555655, #0C8CE3, #FFFFFF), table styles, image fallbacks
├── js/
│   ├── config.js               # Central COMPANY configuration (Phone, WhatsApp, Email, Address, LinkedIn, Form Endpoint)
│   ├── main.js                 # Shared header, mobile nav, hero carousel, homepage catalogue, contact form validation
│   ├── products.js             # Instant search, category/group filtering, URL parameter sync, and sorting
│   └── product-details.js      # Dynamic product rendering, non-empty spec table, SEO & JSON-LD Product schema
├── data/
│   └── products.json           # Centralized JSON product catalogue across all 23 machinery categories
└── assets/
    ├── logo/
    │   └── logo.jpeg           # Official New Age Machinery brand logo
    ├── banners/                # Hero carousel industrial photography
    ├── about/                  # Engineering capability graphic
    └── products/               # Organized machinery imagery by category
        ├── lathe/
        ├── cnc-lathe/
        ├── milling/
        ├── bandsaw/
        ├── drilling/
        ├── grinding/
        ├── press/
        ├── sheet-metal/
        ├── laser/
        └── specialized/
```

---

## 2. Central Configuration (`js/config.js`)

All company contact information and social links are centralized in **`js/config.js`**. To configure your phone number, WhatsApp number, email, LinkedIn, Instagram, and Facebook URLs, open `js/config.js` and update the `COMPANY` object:

```javascript
const COMPANY = {
  name: "New Age Machinery",
  domain: "https://www.newagemachinery.in",
  tagline: "Your Partner in Production",
  shortDescription: "Supplier of precision industrial machinery...",
  phone: "9322231417",
  whatsapp: "9322231417",
  email: "newagemachinery@gmail.com",
  address: "Shop No.2, Patel heritage, Near Platinum Hospital, Range Office, Vasai East, Palghar - 401208. Maharashtra, India.",
  mapUrl: "https://maps.app.goo.gl/UD8madzcpfNTN19G8",
  linkedin: "https://www.linkedin.com/in/jignesh-sanghavi",
  instagram: "https://www.instagram.com/newagemachinery?stkn=bXNlcXQzaGRxa3y3",
  facebook: "https://www.facebook.com/share/1DiNsrmSy/",
  formEndpoint: "" // Optional Formspree or Web3Forms URL
};
```

### Configuring the Contact Form Endpoint
1. **Option A (Formspree / Web3Forms):** Create a free form endpoint at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and paste the endpoint URL into `COMPANY.formEndpoint` in `js/config.js`.
2. **Option B (Default Static Fallback):** Leave `formEndpoint: ""` empty. When a visitor submits the validated form, it prepares a formatted enquiry summary with one-click dispatch via their Email Client (`mailto:`) or WhatsApp (`https://wa.me/`).

---

## 3. Managing Products & Images (`data/products.json`)

- **Add or Edit a Machine:** Open `data/products.json` (and mirror any offline `file://` changes in `PRODUCTS_FALLBACK` inside `js/config.js` if desired).
- **Custom Specifications per Machine:** Each product has a `"specifications"` object. You can add any key-value pairs specific to that machine—`js/product-details.js` automatically renders only the fields present for that machine and never displays blank rows.
- **Replacing Product Images:**
  1. Upload your `.webp`, `.jpg`, or `.png` machine photo into the corresponding folder inside `assets/products/<category>/` (for example, `assets/products/bandsaw/bdh-280p-bandsaw.webp`).
  2. Update the `"image"` path for that product in `data/products.json`.
  3. If an image file is missing or fails to load, the website automatically renders a clean **"Machine Image Coming Soon"** fallback card without breaking the layout.

---

## 4. GoDaddy Shared Hosting Deployment

This website requires **no Node.js backend, database, or build step** to run on GoDaddy hosting.

### Step-by-Step Deployment via GoDaddy File Manager (cPanel / Plesk)
1. **Purchase / Confirm Hosting:** Log in to your GoDaddy account and open your Web Hosting control panel.
2. **Connect Domain:** Ensure your domain **`www.newagemachinery.in`** is pointed to your hosting account.
3. **Open File Manager:** Launch the GoDaddy Hosting **File Manager**.
4. **Navigate to `public_html`:** Open the `public_html` directory (or your domain's root web directory).
5. **Upload Website Files:** Upload the static files and folders (`index.html`, `about.html`, `products.html`, `product-details.html`, `contact.html`, `privacy.html`, `terms.html`, `css/`, `js/`, `data/`, and `assets/`).
   - *Tip:* You can zip these files locally, upload the `.zip` archive into `public_html`, and click **Extract** inside GoDaddy File Manager.
6. **Verify Root Placement:** Ensure `index.html` is located directly inside `public_html/index.html` (not nested inside an extra subfolder).
7. **Enable SSL:** Enable SSL/HTTPS in your GoDaddy dashboard so the site loads securely.
8. **Verify Live Website:** Open **`https://www.newagemachinery.in`** in your browser and test navigation, search, category filters, product details, and enquiry buttons.

*(Note: If you use FTP such as FileZilla or another static hosting provider, upload the exact same root files and folders to the server's public web root.)*
