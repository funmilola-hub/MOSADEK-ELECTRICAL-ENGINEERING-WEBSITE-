# MOSADEK ELECTRICAL ENGINEERING website

This is a small website made with plain HTML, CSS, and JavaScript. It uses no framework, database, or paid service for its current features.

## Editing the website

- **Text and sections:** edit `index.html`. The page contains Home, About Us, Services, Why Mosadek, and Contact Us sections. The current contact details are in the Contact Us section.
- **Colors and layout:** edit the color variables at the top of `styles.css`. `--ink` and `--paper` control the main text and page background; `--accent` and `--accent-strong` control the red accents. The `:root[data-theme="dark"]` block defines dark mode colors.
- **Theme toggle:** the header button is in `index.html`. Its behavior is in `script.js`; the visitor’s choice is saved in browser local storage. On a first visit, the site follows the device’s light/dark preference.
- **Contact value styles:** the rules beside `.contact-detail p` in `styles.css` set phone, WhatsApp, address, and email size and weight.
- **Logo and electrical icons:** edit `logo.svg` for the logo mark. The service icons and hero circuit illustration are inline SVG in `index.html`.
- **Contact form:** `script.js` validates the fields and opens a prefilled email draft addressed to `mosesadekoje4@gmail.com`. The visitor must review and send it in their email app; the website does not send or store the message.
- **Page title and description:** edit the `<title>` and description metadata in the `<head>` of `index.html`.

The project uses no external image or font service. The font stack falls back to fonts already available on a visitor’s device.
