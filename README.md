# Fogo Lento - Brazilian Grill

A one-page website for a (fictional) Brazilian steakhouse in Austin, Texas.
Built as a portfolio project to show what a small restaurant site can look like.

**Live demo:** https://natansouza-dev.github.io/fogo-lento/

## Features

- Responsive, mobile-first layout
- Animated hero with floating embers (respects `prefers-reduced-motion`)
- Accessible menu tabs with keyboard support (arrow keys)
- Reservation form with client-side validation and friendly error messages
- Opening hours, address and an embedded map
- Semantic HTML, skip link, visible focus states and SEO meta tags

## Tech

Plain HTML, CSS and JavaScript. No framework and no build step, so it loads fast and can be hosted anywhere.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Notes

Fogo Lento is not a real restaurant. The address and phone number are placeholders.
The reservation form only validates on the client; a real project would send it to a backend or a service like Formspree.

---

Designed and built by [Natan Souza](https://github.com/natansouza-dev).
