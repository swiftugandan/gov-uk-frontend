---
name: govuk-prototype
description: Create GOV.UK Design System prototypes using HTML/CSS/JS with the GOV.UK Frontend CDN. Use when building UK government service prototypes, creating GOV.UK journeys, forms, or pages, or when the user mentions GOV.UK, GDS, or government digital services.
---

# GOV.UK Prototype Builder

Build GOV.UK Design System prototypes as single HTML files using the hosted CDN.

## CDN Base URL

```
https://gov-uk-frontend-two.vercel.app
```

Update this URL if using a different deployment.

## Available Assets

The CDN provides these static assets:

| Asset               | Path                                         |
| ------------------- | -------------------------------------------- |
| CSS                 | `/stylesheets/govuk-frontend-5.14.0.min.css` |
| JavaScript          | `/javascripts/govuk-frontend-5.14.0.min.js`  |
| Favicon (ICO)       | `/assets/images/favicon.ico`                 |
| Favicon (SVG)       | `/assets/images/favicon.svg`                 |
| GOV.UK logo (white) | `/assets/images/govuk-logo-white.svg`        |
| Crown (white)       | `/assets/images/govuk-crown-white.svg`       |
| Crown (footer)      | `/assets/images/govuk-crown-footer.svg`      |
| Crown (inherit)     | `/assets/images/govuk-crown.svg`             |
| OGL logo (grey)     | `/assets/images/govuk-ogl-logo-grey.svg`     |
| OGL logo (inherit)  | `/assets/images/govuk-ogl-logo.svg`          |
| Full crest          | `/assets/images/govuk-crest.svg`             |
| Fonts               | `/assets/fonts/`                             |

Use the coloured versions (`-white`, `-grey`) with `<img>` tags for simplicity. The `currentColor` versions are for inline SVG if you need dynamic colour inheritance.

## Security: Subresource Integrity (SRI)

Always include SRI hashes when loading assets from the CDN to protect against tampering:

| Asset      | SRI Hash (SHA-384)                                                        |
| ---------- | ------------------------------------------------------------------------- |
| CSS        | `sha384-z4I1LOAm2FXR2Tnq4+/zI5YX7S5hXIx41IF/aE9ZsyqgDhujVnObtxwA2YK9s+JP` |
| JavaScript | `sha384-/dKQjg4lP+OqjwQnmatYeY4u4J4YRDZNOXUA2PgXjjUl3V7//dtE9p3zWmHDgA86` |

**Important**: When loading assets cross-origin, include both `integrity` and `crossorigin="anonymous"` attributes.

## Quick Start

Create a new prototype file with this template:

```html
<!DOCTYPE html>
<html lang="en" class="govuk-template">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>[Service Name] - GOV.UK</title>
    <link
      rel="stylesheet"
      href="https://gov-uk-frontend-two.vercel.app/stylesheets/govuk-frontend-5.14.0.min.css"
      integrity="sha384-z4I1LOAm2FXR2Tnq4+/zI5YX7S5hXIx41IF/aE9ZsyqgDhujVnObtxwA2YK9s+JP"
      crossorigin="anonymous"
    />
    <link
      rel="icon"
      href="https://gov-uk-frontend-two.vercel.app/assets/images/favicon.ico"
    />
  </head>
  <body class="govuk-template__body">
    <script>
      document.body.className += " js-enabled";
    </script>

    <!-- Skip link -->
    <a href="#main-content" class="govuk-skip-link">Skip to main content</a>

    <!-- Header -->
    <header class="govuk-header" data-module="govuk-header">
      <div class="govuk-header__container govuk-width-container">
        <div class="govuk-header__logo">
          <a href="#" class="govuk-header__link govuk-header__link--homepage">
            <img
              src="https://gov-uk-frontend-two.vercel.app/assets/images/govuk-logo-white.svg"
              alt="GOV.UK"
              class="govuk-header__logotype"
              width="162"
              height="30"
            />
          </a>
        </div>
        <div class="govuk-header__content">
          <a href="#" class="govuk-header__link govuk-header__service-name"
            >[Service Name]</a
          >
        </div>
      </div>
    </header>

    <!-- Main content -->
    <div class="govuk-width-container">
      <!-- Phase banner -->
      <div class="govuk-phase-banner">
        <p class="govuk-phase-banner__content">
          <strong class="govuk-tag govuk-phase-banner__content__tag"
            >Prototype</strong
          >
          <span class="govuk-phase-banner__text">
            This is a new service – your
            <a class="govuk-link" href="#">feedback</a> will help us to improve
            it.
          </span>
        </p>
      </div>

      <main class="govuk-main-wrapper" id="main-content">
        <!-- Page content here -->
      </main>
    </div>

    <!-- Footer -->
    <footer class="govuk-footer">
      <div class="govuk-width-container">
        <img
          src="https://gov-uk-frontend-two.vercel.app/assets/images/govuk-crown-footer.svg"
          alt=""
          aria-hidden="true"
          class="govuk-footer__crown"
          width="32"
          height="30"
        />
        <div class="govuk-footer__navigation">
          <div class="govuk-footer__section govuk-grid-column-two-thirds">
            <h2 class="govuk-footer__heading govuk-heading-m">
              Services and information
            </h2>
            <ul class="govuk-footer__list govuk-footer__list--columns-2">
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">Benefits</a>
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Births, death, marriages and care</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Business and self-employed</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Childcare and parenting</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Citizenship and living in the UK</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Crime, justice and the law</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">Disabled people</a>
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">Driving and transport</a>
              </li>
            </ul>
          </div>
          <div class="govuk-footer__section govuk-grid-column-one-third">
            <h2 class="govuk-footer__heading govuk-heading-m">
              Government activity
            </h2>
            <ul class="govuk-footer__list">
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">Departments</a>
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">News</a>
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Guidance and regulation</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Research and statistics</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#"
                  >Policy papers and consultations</a
                >
              </li>
              <li class="govuk-footer__list-item">
                <a class="govuk-footer__link" href="#">Transparency</a>
              </li>
            </ul>
          </div>
        </div>
        <hr class="govuk-footer__section-break" />
        <div class="govuk-footer__meta">
          <div class="govuk-footer__meta-item govuk-footer__meta-item--grow">
            <h2 class="govuk-visually-hidden">Support links</h2>
            <ul class="govuk-footer__inline-list">
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#">Help</a>
              </li>
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#">Privacy</a>
              </li>
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#">Cookies</a>
              </li>
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#"
                  >Accessibility statement</a
                >
              </li>
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#">Contact</a>
              </li>
              <li class="govuk-footer__inline-list-item">
                <a class="govuk-footer__link" href="#">Terms and conditions</a>
              </li>
            </ul>
            <img
              class="govuk-footer__licence-logo"
              src="https://gov-uk-frontend-two.vercel.app/assets/images/govuk-ogl-logo-grey.svg"
              alt=""
              aria-hidden="true"
              width="41"
              height="17"
            />
            <span class="govuk-footer__licence-description">
              All content is available under the
              <a
                class="govuk-footer__link"
                href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
                rel="license"
                >Open Government Licence v3.0</a
              >, except where otherwise stated
            </span>
          </div>
          <div class="govuk-footer__meta-item">
            <a
              class="govuk-footer__link govuk-footer__copyright-logo"
              href="https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/"
              >© Crown copyright</a
            >
          </div>
        </div>
      </div>
    </footer>

    <script
      src="https://gov-uk-frontend-two.vercel.app/javascripts/govuk-frontend-5.14.0.min.js"
      integrity="sha384-/dKQjg4lP+OqjwQnmatYeY4u4J4YRDZNOXUA2PgXjjUl3V7//dtE9p3zWmHDgA86"
      crossorigin="anonymous"
    ></script>
    <script>
      window.GOVUKFrontend.initAll();
    </script>
  </body>
</html>
```

## Multi-Page Journey Architecture

For complete service journeys, use this single-file SPA pattern:

```javascript
// State management
const State = {
  currentPage: "start",
  formData: {},
  errors: [],
  reset() {
    this.formData = {};
    this.errors = [];
  },
};

// Page templates (return HTML strings)
const Pages = {
  start() {
    return `<h1>...</h1>`;
  },
  // Add more pages...
};

// Navigation
function navigateTo(page) {
  State.currentPage = page;
  State.errors = [];
  render();
  history.pushState({ page }, "", `#${page}`);
}

// Render current page
function render() {
  document.getElementById("page-content").innerHTML =
    Pages[State.currentPage]();
  window.GOVUKFrontend.initAll();
}

// Handle browser back/forward
window.addEventListener("popstate", (e) => {
  if (e.state?.page) {
    State.currentPage = e.state.page;
    render();
  }
});

// Initial render
document.addEventListener("DOMContentLoaded", render);
```

## Common Components

### Back Link

```html
<a
  href="#"
  class="govuk-back-link"
  onclick="navigateTo('previous-page'); return false;"
  >Back</a
>
```

### Error Summary

```html
<div class="govuk-error-summary" data-module="govuk-error-summary">
  <div role="alert">
    <h2 class="govuk-error-summary__title">There is a problem</h2>
    <div class="govuk-error-summary__body">
      <ul class="govuk-list govuk-error-summary__list">
        <li><a href="#field-id">Error message</a></li>
      </ul>
    </div>
  </div>
</div>
```

### Text Input

```html
<div class="govuk-form-group">
  <label class="govuk-label" for="input-id">Label</label>
  <div class="govuk-hint">Hint text</div>
  <input class="govuk-input" id="input-id" name="inputName" type="text" />
</div>
```

### Date Input

```html
<fieldset class="govuk-fieldset" role="group">
  <legend class="govuk-fieldset__legend">Date of birth</legend>
  <div class="govuk-hint">For example, 31 3 1980</div>
  <div class="govuk-date-input">
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-day"
        >Day</label
      >
      <input
        class="govuk-input govuk-date-input__input govuk-input--width-2"
        id="dob-day"
        type="text"
        inputmode="numeric"
      />
    </div>
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-month"
        >Month</label
      >
      <input
        class="govuk-input govuk-date-input__input govuk-input--width-2"
        id="dob-month"
        type="text"
        inputmode="numeric"
      />
    </div>
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-year"
        >Year</label
      >
      <input
        class="govuk-input govuk-date-input__input govuk-input--width-4"
        id="dob-year"
        type="text"
        inputmode="numeric"
      />
    </div>
  </div>
</fieldset>
```

### Radios

```html
<div class="govuk-form-group">
  <fieldset class="govuk-fieldset">
    <legend class="govuk-fieldset__legend">Question?</legend>
    <div class="govuk-radios" data-module="govuk-radios">
      <div class="govuk-radios__item">
        <input
          class="govuk-radios__input"
          id="option-1"
          name="option"
          type="radio"
          value="1"
        />
        <label class="govuk-label govuk-radios__label" for="option-1"
          >Option 1</label
        >
      </div>
      <div class="govuk-radios__item">
        <input
          class="govuk-radios__input"
          id="option-2"
          name="option"
          type="radio"
          value="2"
        />
        <label class="govuk-label govuk-radios__label" for="option-2"
          >Option 2</label
        >
      </div>
    </div>
  </fieldset>
</div>
```

### Checkboxes

```html
<div class="govuk-form-group">
  <fieldset class="govuk-fieldset">
    <legend class="govuk-fieldset__legend">Select all that apply</legend>
    <div class="govuk-checkboxes" data-module="govuk-checkboxes">
      <div class="govuk-checkboxes__item">
        <input
          class="govuk-checkboxes__input"
          id="check-1"
          name="checks"
          type="checkbox"
          value="1"
        />
        <label class="govuk-label govuk-checkboxes__label" for="check-1"
          >Option 1</label
        >
      </div>
    </div>
  </fieldset>
</div>
```

### Summary List (Check Answers)

```html
<dl class="govuk-summary-list">
  <div class="govuk-summary-list__row">
    <dt class="govuk-summary-list__key">Name</dt>
    <dd class="govuk-summary-list__value">John Smith</dd>
    <dd class="govuk-summary-list__actions">
      <a class="govuk-link" href="#"
        >Change<span class="govuk-visually-hidden"> name</span></a
      >
    </dd>
  </div>
</dl>
```

### Confirmation Panel

```html
<div class="govuk-panel govuk-panel--confirmation">
  <h1 class="govuk-panel__title">Application complete</h1>
  <div class="govuk-panel__body">
    Your reference<br /><strong>HDJ2123F</strong>
  </div>
</div>
```

### Button

```html
<button class="govuk-button" data-module="govuk-button">Continue</button>
<button class="govuk-button govuk-button--secondary">Secondary</button>
<button class="govuk-button govuk-button--warning">Delete</button>
<button class="govuk-button govuk-button--start">Start now</button>
```

## Validation Pattern

```javascript
const Validation = {
  validateForm() {
    const errors = [];
    if (!State.formData.name?.trim()) {
      errors.push({ field: "name", message: "Enter your name" });
    }
    return errors;
  },
};

function handleSubmit(event) {
  event.preventDefault();
  const errors = Validation.validateForm();
  if (errors.length) {
    State.errors = errors;
    render();
    window.scrollTo(0, 0);
    return;
  }
  navigateTo("next-page");
}
```

## Error State Classes

Add to form groups with errors:

- `govuk-form-group--error` on the form group div
- `govuk-input--error` on the input element

## Typography Classes

| Class                           | Usage           |
| ------------------------------- | --------------- |
| `govuk-heading-xl`              | Page title      |
| `govuk-heading-l`               | Section heading |
| `govuk-heading-m`               | Subsection      |
| `govuk-body`                    | Body text       |
| `govuk-body-l`                  | Lead paragraph  |
| `govuk-list govuk-list--bullet` | Bullet list     |
| `govuk-list govuk-list--number` | Numbered list   |
| `govuk-inset-text`              | Inset/callout   |
| `govuk-warning-text`            | Warning message |

## Width Classes

| Class                      | Width         |
| -------------------------- | ------------- |
| `govuk-input--width-2`     | 2 characters  |
| `govuk-input--width-4`     | 4 characters  |
| `govuk-input--width-10`    | 10 characters |
| `govuk-!-width-two-thirds` | Two thirds    |
| `govuk-!-width-one-half`   | Half          |

## Grid System

```html
<div class="govuk-grid-row">
  <div class="govuk-grid-column-two-thirds">Main content</div>
  <div class="govuk-grid-column-one-third">Sidebar</div>
</div>
```

## Prototype Banner (Required for User Testing)

When testing prototypes with real users, add a clear banner to indicate this is not a real government service:

```html
<!-- Add immediately after opening <body> tag -->
<div style="background-color: #f47738; padding: 10px; text-align: center;">
  <strong style="color: #fff; font-family: 'GDS Transport', arial, sans-serif;">
    This is a prototype – your information will not be saved
  </strong>
</div>
```

Or use the GOV.UK notification banner pattern:

```html
<div
  class="govuk-notification-banner"
  role="region"
  aria-labelledby="prototype-banner-title"
  style="background-color: #f47738; border-color: #f47738;"
>
  <div class="govuk-notification-banner__header" style="border-color: #f47738;">
    <h2
      class="govuk-notification-banner__title"
      id="prototype-banner-title"
      style="color: #fff;"
    >
      Prototype
    </h2>
  </div>
  <div class="govuk-notification-banner__content">
    <p class="govuk-notification-banner__heading" style="color: #fff;">
      This is not a real government service. Do not enter personal information.
    </p>
  </div>
</div>
```

## Reference

- Full journey example: https://gov-uk-frontend-two.vercel.app/examples/journey.html
- GOV.UK Design System: https://design-system.service.gov.uk/
- Components reference: https://design-system.service.gov.uk/components/
