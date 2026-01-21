---
name: govuk-prototype
description: Create GOV.UK Design System prototypes using HTML/CSS/JS with the GOV.UK Frontend CDN. Use when building UK government service prototypes, creating GOV.UK journeys, forms, or pages, or when the user mentions GOV.UK, GDS, or government digital services.
---

# GOV.UK Prototype Builder

Build GOV.UK Design System prototypes as single HTML files using the hosted CDN.

## CDN Base URL

```
https://gov-uk-frontend.vercel.app
```

Update this URL if using a different deployment.

## Quick Start

Create a new prototype file with this template:

```html
<!DOCTYPE html>
<html lang="en" class="govuk-template">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>[Service Name] - GOV.UK</title>
  <link rel="stylesheet" href="https://gov-uk-frontend.vercel.app/stylesheets/govuk-frontend-5.9.0.min.css">
  <link rel="icon" href="https://gov-uk-frontend.vercel.app/assets/images/favicon.ico">
</head>
<body class="govuk-template__body">
  <script>document.body.className += ' js-enabled';</script>
  
  <!-- Skip link -->
  <a href="#main-content" class="govuk-skip-link">Skip to main content</a>
  
  <!-- Header -->
  <header class="govuk-header" data-module="govuk-header">
    <div class="govuk-header__container govuk-width-container">
      <div class="govuk-header__logo">
        <a href="#" class="govuk-header__link govuk-header__link--homepage">
          <span class="govuk-header__logotype">
            <svg aria-hidden="true" focusable="false" class="govuk-header__logotype-crown" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 30" height="30" width="32">
              <path fill="currentColor" fill-rule="evenodd" d="M22.6 10.4c-1 .4-2-.1-2.4-1-.4-.9.1-2 1-2.4.9-.4 2 .1 2.4 1s-.1 2-1 2.4m-5.9 6.7c-.9.4-2-.1-2.4-1-.4-.9.1-2 1-2.4.9-.4 2 .1 2.4 1s-.1 2-1 2.4m10.8-3.7c-1 .4-2-.1-2.4-1-.4-.9.1-2 1-2.4.9-.4 2 .1 2.4 1s0 2-1 2.4m3.3 4.8c-1 .4-2-.1-2.4-1-.4-.9.1-2 1-2.4.9-.4 2 .1 2.4 1s-.1 2-1 2.4M17 4.7l2.3 1.2V2.5l-2.3.7-.2-.2.9-3h-3.4l.9 3-.2.2c-.1.1-2.3-.7-2.3-.7v3.4L15 4.7c.1.1.1.2.2.2l-1.3 4c-.1.2-.1.4-.1.6 0 1.1.8 2 1.9 2.2h.7c1-.2 1.9-1.1 1.9-2.1 0-.2 0-.4-.1-.6l-1.3-4c-.1-.2 0-.2.1-.3m-7.6 5.7c.9.4 2-.1 2.4-1 .4-.9-.1-2-1-2.4-.9-.4-2 .1-2.4 1s0 2 1 2.4m-5 3c.9.4 2-.1 2.4-1 .4-.9-.1-2-1-2.4-.9-.4-2 .1-2.4 1s.1 2 1 2.4m-3.2 4.8c.9.4 2-.1 2.4-1 .4-.9-.1-2-1-2.4-.9-.4-2 .1-2.4 1s0 2 1 2.4m14.8 11c4.4 0 8.6.3 12.3.8 1.1-4.5 2.4-7 3.7-8.8l-2.5-.9c.2 1.3.3 1.9 0 2.7-.4-.4-.8-1.1-1.1-2.3l-1.2 4c.7-.5 1.3-.8 2-.9-1.1 2.5-2.6 3.1-3.5 3-1.1-.2-1.7-1.2-1.5-2.1.3-1.2 1.5-1.5 2.1-.1 1.1-2.3-.8-3-2-2.3 1.9-1.9 2.1-3.5.6-5.6-2.1 1.6-2.1 3.2-1.2 5.5-1.2-1.4-3.2-.6-2.5 1.6.9-1.4 2.1-.5 1.9.8-.2 1.1-1.7 2.1-3.5 1.9-2.7-.2-2.9-2.1-2.9-3.6.7-.1 1.9.5 2.9 1.9l.4-4.3c-1.1 1.1-2.1 1.4-3.2 1.4.4-1.2 2.1-3 2.1-3h-5.4s1.7 1.9 2.1 3c-1.1 0-2.1-.2-3.2-1.4l.4 4.3c1-1.4 2.2-2 2.9-1.9-.1 1.5-.2 3.4-2.9 3.6-1.9.2-3.4-.8-3.5-1.9-.2-1.3 1-2.2 1.9-.8.7-2.3-1.2-3-2.5-1.6.9-2.2.9-3.9-1.2-5.5-1.5 2-1.3 3.7.6 5.6-1.2-.7-3.1 0-2 2.3.6-1.4 1.8-1.1 2.1.1.2.9-.3 1.9-1.5 2.1-.9.2-2.4-.5-3.5-3 .6.1 1.3.4 2 .9l-1.2-4c-.3 1.1-.7 1.9-1.1 2.3-.3-.8-.2-1.4 0-2.7l-2.5.9c1.3 1.8 2.6 4.3 3.7 8.8 3.7-.5 7.9-.8 12.3-.8"></path>
            </svg>
            <span class="govuk-header__logotype-text"> GOV.UK</span>
          </span>
        </a>
      </div>
      <div class="govuk-header__content">
        <a href="#" class="govuk-header__link govuk-header__service-name">[Service Name]</a>
      </div>
    </div>
  </header>

  <!-- Main content -->
  <div class="govuk-width-container">
    <main class="govuk-main-wrapper" id="main-content">
      <!-- Page content here -->
    </main>
  </div>

  <!-- Footer -->
  <footer class="govuk-footer">
    <div class="govuk-width-container">
      <div class="govuk-footer__meta">
        <div class="govuk-footer__meta-item govuk-footer__meta-item--grow">
          <svg aria-hidden="true" focusable="false" class="govuk-footer__licence-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 483.2 195.7" height="17" width="41">
            <path fill="currentColor" d="M421.5 142.8V.1l-50.7 32.3v161.1h112.4v-50.7zm-122.3-9.6A47.12 47.12 0 0 1 221 97.8c0-26 21.1-47.1 47.1-47.1 16.7 0 31.4 8.7 39.7 21.8l42.7-27.2A97.63 97.63 0 0 0 268.1 0c-36.5 0-68.3 20.1-85.1 49.7A98 98 0 0 0 97.8 0C43.9 0 0 43.9 0 97.8s43.9 97.8 97.8 97.8c36.5 0 68.3-20.1 85.1-49.7a97.76 97.76 0 0 0 149.6 25.4l19.4 22.2h3v-87.8h-80l24.3 27.5zM97.8 145c-26 0-47.1-21.1-47.1-47.1s21.1-47.1 47.1-47.1 47.2 21 47.2 47S123.8 145 97.8 145"/>
          </svg>
          <span class="govuk-footer__licence-description">
            All content is available under the
            <a class="govuk-footer__link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" rel="license">Open Government Licence v3.0</a>, except where otherwise stated
          </span>
        </div>
        <div class="govuk-footer__meta-item">
          <a class="govuk-footer__link govuk-footer__copyright-logo" href="https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/">© Crown copyright</a>
        </div>
      </div>
    </div>
  </footer>

  <script src="https://gov-uk-frontend.vercel.app/javascripts/govuk-frontend-5.9.0.min.js"></script>
  <script>window.GOVUKFrontend.initAll()</script>
</body>
</html>
```

## Multi-Page Journey Architecture

For complete service journeys, use this single-file SPA pattern:

```javascript
// State management
const State = {
  currentPage: 'start',
  formData: {},
  errors: [],
  reset() { this.formData = {}; this.errors = []; }
};

// Page templates (return HTML strings)
const Pages = {
  start() { return `<h1>...</h1>`; },
  // Add more pages...
};

// Navigation
function navigateTo(page) {
  State.currentPage = page;
  State.errors = [];
  render();
  history.pushState({ page }, '', `#${page}`);
}

// Render current page
function render() {
  document.getElementById('page-content').innerHTML = Pages[State.currentPage]();
  window.GOVUKFrontend.initAll();
}

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
  if (e.state?.page) { State.currentPage = e.state.page; render(); }
});

// Initial render
document.addEventListener('DOMContentLoaded', render);
```

## Common Components

### Back Link
```html
<a href="#" class="govuk-back-link" onclick="navigateTo('previous-page'); return false;">Back</a>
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
  <input class="govuk-input" id="input-id" name="inputName" type="text">
</div>
```

### Date Input
```html
<fieldset class="govuk-fieldset" role="group">
  <legend class="govuk-fieldset__legend">Date of birth</legend>
  <div class="govuk-hint">For example, 31 3 1980</div>
  <div class="govuk-date-input">
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-day">Day</label>
      <input class="govuk-input govuk-date-input__input govuk-input--width-2" id="dob-day" type="text" inputmode="numeric">
    </div>
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-month">Month</label>
      <input class="govuk-input govuk-date-input__input govuk-input--width-2" id="dob-month" type="text" inputmode="numeric">
    </div>
    <div class="govuk-date-input__item">
      <label class="govuk-label govuk-date-input__label" for="dob-year">Year</label>
      <input class="govuk-input govuk-date-input__input govuk-input--width-4" id="dob-year" type="text" inputmode="numeric">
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
        <input class="govuk-radios__input" id="option-1" name="option" type="radio" value="1">
        <label class="govuk-label govuk-radios__label" for="option-1">Option 1</label>
      </div>
      <div class="govuk-radios__item">
        <input class="govuk-radios__input" id="option-2" name="option" type="radio" value="2">
        <label class="govuk-label govuk-radios__label" for="option-2">Option 2</label>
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
        <input class="govuk-checkboxes__input" id="check-1" name="checks" type="checkbox" value="1">
        <label class="govuk-label govuk-checkboxes__label" for="check-1">Option 1</label>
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
      <a class="govuk-link" href="#">Change<span class="govuk-visually-hidden"> name</span></a>
    </dd>
  </div>
</dl>
```

### Confirmation Panel
```html
<div class="govuk-panel govuk-panel--confirmation">
  <h1 class="govuk-panel__title">Application complete</h1>
  <div class="govuk-panel__body">Your reference<br><strong>HDJ2123F</strong></div>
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
      errors.push({ field: 'name', message: 'Enter your name' });
    }
    return errors;
  }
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
  navigateTo('next-page');
}
```

## Error State Classes

Add to form groups with errors:
- `govuk-form-group--error` on the form group div
- `govuk-input--error` on the input element

## Typography Classes

| Class | Usage |
|-------|-------|
| `govuk-heading-xl` | Page title |
| `govuk-heading-l` | Section heading |
| `govuk-heading-m` | Subsection |
| `govuk-body` | Body text |
| `govuk-body-l` | Lead paragraph |
| `govuk-list govuk-list--bullet` | Bullet list |
| `govuk-list govuk-list--number` | Numbered list |
| `govuk-inset-text` | Inset/callout |
| `govuk-warning-text` | Warning message |

## Width Classes

| Class | Width |
|-------|-------|
| `govuk-input--width-2` | 2 characters |
| `govuk-input--width-4` | 4 characters |
| `govuk-input--width-10` | 10 characters |
| `govuk-!-width-two-thirds` | Two thirds |
| `govuk-!-width-one-half` | Half |

## Grid System

```html
<div class="govuk-grid-row">
  <div class="govuk-grid-column-two-thirds">Main content</div>
  <div class="govuk-grid-column-one-third">Sidebar</div>
</div>
```

## Reference

- Full journey example: https://gov-uk-frontend.vercel.app/examples/journey.html
- GOV.UK Design System: https://design-system.service.gov.uk/
- Components reference: https://design-system.service.gov.uk/components/
