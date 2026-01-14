DIDYTAX — Static website for Gcon&fun$ Tax Solutions

Structure
- `index.html` — main landing (hero, services, scheduling, gallery, videos, chatbot)
- `css/styles.css` — modern, responsive styles
- `js/main.js` — carousel, scheduling form (mailto), simple chatbot and helpers
- `assets/images/` — add gallery images (slide1.jpg, slide2.jpg, ...)
- `assets/videos/` — add videos or links for the Videos section

Quick local test
1. Open `index.html` in your browser (double-click) or serve with a static server.

Optional: serve with Python
```bash
python -m http.server 8000
# then open http://localhost:8000/DIDYTAX/
```

Implemented behavior
- WhatsApp buttons open a chat with +1 561-552-4936.
- Scheduling form opens the default mail client (`mailto:`) prefilled to didymarseilletax@gmail.com.
- Embedded simple chatbot provides automatic answers for registered services.
- Image carousel supports unlimited `.slide` items; add more `div.slide` with `img` inside `.carousel-track` or place images in `assets/images` and edit `index.html`.

Enhancements added in this update
- Elegant hero with high-quality background image and overlay for better visual hierarchy.
- Gallery replaced with curated Unsplash images as high-quality placeholders (replace with your photos in `assets/images`).
- Responsive video embeds for testimonials or explainers.
- Testimonials section to improve trust and conversions.

Recommended next steps
- Connect the scheduling form to Formspree, Google Forms, or your own endpoint to store appointments automatically.
- Integrate a professional chat widget (Tidio, Crisp, Intercom) or an AI-powered bot for advanced conversations.
- Replace Unsplash placeholders with real office and team photos in `assets/images`.
- Add schema.org markup for local business and SEO improvements.

Contact (already in the site)
- Phone / WhatsApp: (561) 552-4936
- Email: didymarseilletax@gmail.com
- Address: 2435 10TH AVE N. SUITE E. LAKE WORTH, FL 33461

What would you like me to do next?
- I can connect the form to Formspree and update `index.html`.
- I can integrate a professional chat widget (I will need the provider script or credentials).
- I can add example stock images and videos to replace placeholders.
