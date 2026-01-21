# GOV.UK Frontend CDN

A local CDN server for GOV.UK Frontend assets. Use this to serve GOV.UK Design System styles and scripts to standalone HTML/CSS/JS prototypes.

## Quick Start

```bash
# Install dependencies
pnpm install

# Start the CDN server
pnpm dev
```

The server runs at **http://localhost:3000**

## Usage in HTML Prototypes

Add these tags to any HTML file to use GOV.UK Frontend:

```html
<!DOCTYPE html>
<html lang="en" class="govuk-template">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My Prototype</title>

    <!-- GOV.UK Frontend CSS from CDN -->
    <link
      rel="stylesheet"
      href="http://localhost:3000/stylesheets/govuk-frontend-5.14.0.min.css"
    />
  </head>
  <body class="govuk-template__body">
    <script>
      document.body.className += " js-enabled";
    </script>

    <!-- Your content here -->

    <!-- GOV.UK Frontend JS from CDN -->
    <script src="http://localhost:3000/javascripts/govuk-frontend-5.14.0.min.js"></script>
    <script>
      window.GOVUKFrontend.initAll();
    </script>
  </body>
</html>
```

## Available Assets

| Path                                         | Description                       |
| -------------------------------------------- | --------------------------------- |
| `/stylesheets/govuk-frontend-5.14.0.min.css` | Main stylesheet                   |
| `/javascripts/govuk-frontend-5.14.0.min.js`  | JavaScript bundle                 |
| `/assets/fonts/*`                            | GDS Transport fonts               |
| `/assets/images/favicon.ico`                 | Favicon (ICO format)              |
| `/assets/images/favicon.svg`                 | Favicon (SVG format)              |
| `/assets/images/govuk-crown-white.svg`       | Header crown (white, for `<img>`) |
| `/assets/images/govuk-crown.svg`             | Header crown (currentColor)       |
| `/assets/images/govuk-ogl-logo-grey.svg`     | OGL logo (grey, for `<img>`)      |
| `/assets/images/govuk-ogl-logo.svg`          | OGL logo (currentColor)           |
| `/assets/images/govuk-crest.svg`             | Full royal crest                  |
| `/assets/images/govuk-icon-*.png`            | App icons (180, 192, 512px)       |
| `/assets/images/govuk-opengraph-image.png`   | Social sharing image              |

All assets include CORS headers (`Access-Control-Allow-Origin: *`) for cross-origin access.

**SVG variants:** Use `-white` and `-grey` versions with `<img>` tags. The base versions use `currentColor` for inline SVG with color inheritance.

## Example Prototypes

The server includes working examples at:

- **[/examples/journey.html](http://localhost:3000/examples/journey.html)** - Complete multi-step journey (recommended starting point)
- [/examples/basic.html](http://localhost:3000/examples/basic.html) - Basic page template
- [/examples/form.html](http://localhost:3000/examples/form.html) - Form with inputs
- [/examples/components.html](http://localhost:3000/examples/components.html) - Component showcase (accordion, tabs, etc.)

### Journey Example Features

The `journey.html` file demonstrates how to build a complete GOV.UK service in a single HTML file:

- **Single Page Architecture** - All pages rendered client-side with hash-based routing
- **State Management** - Centralised state object for form data and validation errors
- **Validation** - Field-level and form-level validation with GOV.UK error patterns
- **Mock API** - Simulated async API calls with loading states
- **Modular Code** - Organised into State, API, Validation, Pages, and UI modules
- **Full Journey Flow** - Start → Personal Details → Address → Licence Type → Check Answers → Confirmation

Copy `journey.html` as a starting point for prototyping complete services.

## Working with External HTML Files

If your HTML files are served from a different origin (e.g., opening files directly or another server), the CDN's CORS headers allow cross-origin requests.

Example with a file on your desktop:

```html
<link
  rel="stylesheet"
  href="http://localhost:3000/stylesheets/govuk-frontend-5.14.0.min.css"
/>
<script src="http://localhost:3000/javascripts/govuk-frontend-5.14.0.min.js"></script>
```

## Scripts

| Command      | Description              |
| ------------ | ------------------------ |
| `pnpm dev`   | Start development server |
| `pnpm build` | Build for production     |
| `pnpm start` | Start production server  |

## Updating GOV.UK Frontend

To update to a newer version:

1. Download the latest release from [GOV.UK Frontend releases](https://github.com/alphagov/govuk-frontend/releases)
2. Extract and replace:
   - `assets/*` → `public/assets/`
   - `*.css` files → `public/stylesheets/`
   - `*.js` files → `public/javascripts/`
3. Update version numbers in your HTML files

## Deploying to Vercel

This project is configured for Vercel deployment:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Once deployed, update the CDN URL in:

- The skill file at `~/.cursor/skills/govuk-prototype/SKILL.md`
- Any prototypes using the CDN

## License

MIT
