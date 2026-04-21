# 🎓 Career Guide System

A modern, fully-featured career guidance website built with HTML5, CSS3, and JavaScript.

---

## 📁 Folder Structure

```
career-guide/
├── index.html              ← Main HTML (all sections)
├── css/
│   └── style.css           ← Complete stylesheet (variables, animations, responsive)
├── js/
│   ├── ajax.js             ← Data store + simulated AJAX functions
│   └── script.js           ← All JS modules (DOM, events, animations)
├── assets/
│   └── images/             ← (Add your own images here)
└── README.md
```

---

## 🚀 How to Run Locally

### Option 1: Direct Browser Open (Simplest)
1. Download / extract the project folder
2. Double-click `index.html` — opens in your default browser
3. Everything works — no server needed for this project!

### Option 2: VS Code Live Server (Recommended)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension (Ritwick Dey)
3. Open the `career-guide/` folder in VS Code
4. Right-click `index.html` → **"Open with Live Server"**
5. Website opens at `http://127.0.0.1:5500`

### Option 3: Python Simple Server
```bash
# Navigate to project folder
cd career-guide

# Python 3
python -m http.server 8000

# Open browser at http://localhost:8000
```

### Option 4: Node.js http-server
```bash
npm install -g http-server
cd career-guide
http-server -p 8080
# Open http://localhost:8080
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Hero Section** | Animated gradient background, floating icons, orb effects, counter animation |
| **Courses** | 10 courses across 5 categories, AJAX-simulated loading, category filter tabs |
| **Course Modal** | Full detail popup with AJAX fetch, eligibility, careers, fees, institutes |
| **Career Guidance** | Stage-based roadmaps (10th/12th/Grad), tips grid, accordion FAQ |
| **Pricing Table** | Sortable + filterable pricing table with color-coded categories |
| **Contact Form** | Real-time JS validation + AJAX submit simulation, success/error feedback |
| **Search** | Live course search with dropdown results |
| **Dark Mode** | Full dark/light theme toggle, persisted in localStorage |
| **Animations** | Scroll reveal, counter, hover effects, ripple buttons, floating elements |
| **Responsive** | Mobile, tablet, desktop — fully adaptive layout |
| **Preloader** | Animated loading screen |
| **Sticky Navbar** | With active link highlighting on scroll |
| **Back to Top** | Smooth scroll button appears on scroll |

---

## 🎨 Design System

- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Primary**: Deep Indigo `#4338ca` / Violet `#7c3aed`
- **Accent**: Amber Gold `#f59e0b`
- **Grid**: CSS Grid + Flexbox throughout
- **Animations**: CSS keyframes + IntersectionObserver + requestAnimationFrame

---

## 🔧 Customisation

### Change Course Data
Edit the `courses` array in `js/ajax.js` — add or modify course objects:
```js
{
  id: 'unique-id',
  category: 'engineering',     // engineering | medical | it | government | business
  name: 'Course Name',
  shortDesc: 'Short description',
  icon: 'fa-icon-name',        // Font Awesome icon
  duration: '4 Years',
  feesMin: 80000,              // In INR
  feesMax: 200000,
  fullDesc: 'Full description…',
  eligibility: ['Criteria 1', 'Criteria 2'],
  careers: ['Career 1', 'Career 2'],
  institutes: ['Institute 1'],
  feeStructure: 'Details about fee…'
}
```

### Change Colours
Edit CSS variables in `css/style.css` `:root { }`:
```css
--clr-indigo:   #1e1b4b;   /* dark navy */
--clr-indigo-3: #4338ca;   /* primary accent */
--clr-gold:     #f59e0b;   /* gold accent */
```

### Connect a Real Backend
Replace the AJAX functions in `js/ajax.js` with real `fetch()` calls:
```js
async function ajaxGetCourses(category) {
  const res = await fetch(`/api/courses?category=${category}`);
  return res.json();
}
```

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📞 Contact

Built for educational purposes. Designed with ❤️ in India.
