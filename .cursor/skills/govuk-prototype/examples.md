# GOV.UK Prototype Examples

## Complete Journey Structure

A full journey file follows this structure:

```html
<!DOCTYPE html>
<html lang="en" class="govuk-template">
  <head>
    <!-- Meta and CDN stylesheet -->
  </head>
  <body class="govuk-template__body">
    <!-- Header -->
    <header class="govuk-header">...</header>

    <!-- Page container -->
    <div class="govuk-width-container">
      <div id="back-link-container"></div>
      <main class="govuk-main-wrapper" id="main-content">
        <div id="page-content"></div>
      </main>
    </div>

    <!-- Footer -->
    <footer class="govuk-footer">...</footer>

    <!-- CDN JavaScript with SRI -->
    <script
      src="https://gov-uk-frontend-two.vercel.app/javascripts/govuk-frontend-5.14.0.min.js"
      integrity="sha384-/dKQjg4lP+OqjwQnmatYeY4u4J4YRDZNOXUA2PgXjjUl3V7//dtE9p3zWmHDgA86"
      crossorigin="anonymous"
    ></script>

    <script>
      // ============== STATE ==============
      const State = {
        currentPage: "start",
        formData: {},
        errors: [],
      };

      // ============== PAGES ==============
      const Pages = {
        start() {
          /* return HTML */
        },
        form() {
          /* return HTML */
        },
        confirm() {
          /* return HTML */
        },
      };

      // ============== NAVIGATION ==============
      const PageFlow = {
        start: { back: null, next: "form" },
        form: { back: "start", next: "confirm" },
        confirm: { back: null, next: null },
      };

      function navigateTo(page) {
        State.currentPage = page;
        State.errors = [];
        render();
        history.pushState({ page }, "", `#${page}`);
        window.scrollTo(0, 0);
      }

      // ============== RENDER ==============
      function render() {
        const flow = PageFlow[State.currentPage];
        document.getElementById("back-link-container").innerHTML = flow?.back
          ? `<a href="#" class="govuk-back-link" onclick="navigateTo('${flow.back}'); return false;">Back</a>`
          : "";
        document.getElementById("page-content").innerHTML =
          Pages[State.currentPage]();
        window.GOVUKFrontend.initAll();
      }

      // ============== INIT ==============
      window.addEventListener("popstate", (e) => {
        if (e.state?.page) {
          State.currentPage = e.state.page;
          render();
        }
      });
      document.addEventListener("DOMContentLoaded", () => {
        const hash = location.hash.slice(1);
        if (hash && Pages[hash]) State.currentPage = hash;
        render();
      });
    </script>
  </body>
</html>
```

## Start Page Example

```javascript
start() {
  return `
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-xl">Register for a service</h1>
        <p class="govuk-body-l">Use this service to register.</p>

        <p class="govuk-body">You'll need:</p>
        <ul class="govuk-list govuk-list--bullet">
          <li>your National Insurance number</li>
          <li>proof of identity</li>
        </ul>

        <button class="govuk-button govuk-button--start" onclick="navigateTo('name')">
          Start now
          <svg class="govuk-button__start-icon" xmlns="http://www.w3.org/2000/svg" width="17.5" height="19" viewBox="0 0 33 40" aria-hidden="true">
            <path fill="currentColor" d="M0 0h13l20 20-20 20H0l20-20z"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}
```

## Form Page with Validation

```javascript
name() {
  const { firstName, lastName } = State.formData;
  const errors = State.errors;
  const hasError = (f) => errors.some(e => e.field === f);

  return `
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        ${errors.length ? `
          <div class="govuk-error-summary" data-module="govuk-error-summary">
            <div role="alert">
              <h2 class="govuk-error-summary__title">There is a problem</h2>
              <div class="govuk-error-summary__body">
                <ul class="govuk-list govuk-error-summary__list">
                  ${errors.map(e => `<li><a href="#${e.field}">${e.message}</a></li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        ` : ''}

        <h1 class="govuk-heading-l">What is your name?</h1>

        <form onsubmit="handleNameSubmit(event)">
          <div class="govuk-form-group ${hasError('first-name') ? 'govuk-form-group--error' : ''}">
            <label class="govuk-label" for="first-name">First name</label>
            ${hasError('first-name') ? '<p class="govuk-error-message"><span class="govuk-visually-hidden">Error:</span> Enter your first name</p>' : ''}
            <input class="govuk-input govuk-!-width-two-thirds ${hasError('first-name') ? 'govuk-input--error' : ''}"
                   id="first-name" type="text" value="${firstName || ''}">
          </div>

          <div class="govuk-form-group ${hasError('last-name') ? 'govuk-form-group--error' : ''}">
            <label class="govuk-label" for="last-name">Last name</label>
            ${hasError('last-name') ? '<p class="govuk-error-message"><span class="govuk-visually-hidden">Error:</span> Enter your last name</p>' : ''}
            <input class="govuk-input govuk-!-width-two-thirds ${hasError('last-name') ? 'govuk-input--error' : ''}"
                   id="last-name" type="text" value="${lastName || ''}">
          </div>

          <button type="submit" class="govuk-button">Continue</button>
        </form>
      </div>
    </div>
  `;
}

function handleNameSubmit(e) {
  e.preventDefault();
  State.formData.firstName = document.getElementById('first-name').value;
  State.formData.lastName = document.getElementById('last-name').value;

  const errors = [];
  if (!State.formData.firstName.trim()) errors.push({ field: 'first-name', message: 'Enter your first name' });
  if (!State.formData.lastName.trim()) errors.push({ field: 'last-name', message: 'Enter your last name' });

  if (errors.length) {
    State.errors = errors;
    render();
    window.scrollTo(0, 0);
    return;
  }
  navigateTo('check-answers');
}
```

## Check Answers Page

```javascript
checkAnswers() {
  const { firstName, lastName, email } = State.formData;

  return `
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <h1 class="govuk-heading-l">Check your answers</h1>

        <h2 class="govuk-heading-m">Personal details</h2>
        <dl class="govuk-summary-list">
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">Name</dt>
            <dd class="govuk-summary-list__value">${escape(firstName)} ${escape(lastName)}</dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#" onclick="navigateTo('name'); return false;">
                Change<span class="govuk-visually-hidden"> name</span>
              </a>
            </dd>
          </div>
          <div class="govuk-summary-list__row">
            <dt class="govuk-summary-list__key">Email</dt>
            <dd class="govuk-summary-list__value">${escape(email)}</dd>
            <dd class="govuk-summary-list__actions">
              <a class="govuk-link" href="#" onclick="navigateTo('email'); return false;">
                Change<span class="govuk-visually-hidden"> email</span>
              </a>
            </dd>
          </div>
        </dl>

        <h2 class="govuk-heading-m">Submit</h2>
        <p class="govuk-body">By submitting, you confirm this information is correct.</p>

        <button class="govuk-button" onclick="handleSubmit()">Accept and submit</button>
      </div>
    </div>
  `;
}

// HTML escape helper
function escape(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
```

## Confirmation Page

```javascript
confirmation() {
  return `
    <div class="govuk-grid-row">
      <div class="govuk-grid-column-two-thirds">
        <div class="govuk-panel govuk-panel--confirmation">
          <h1 class="govuk-panel__title">Application complete</h1>
          <div class="govuk-panel__body">
            Your reference number<br><strong>${State.formData.referenceNumber}</strong>
          </div>
        </div>

        <p class="govuk-body">We have sent a confirmation email.</p>

        <h2 class="govuk-heading-m">What happens next</h2>
        <p class="govuk-body">We'll process your application within 5 working days.</p>

        <p class="govuk-body">
          <a href="#" class="govuk-link" onclick="State.formData={}; navigateTo('start'); return false;">
            Start a new application
          </a>
        </p>
      </div>
    </div>
  `;
}
```

## Mock API Pattern

```javascript
const API = {
  async submit(data) {
    await this.delay(800); // Simulate network
    return {
      success: true,
      referenceNumber:
        "REF" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    };
  },
  delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  },
};

async function handleSubmit() {
  const btn = event.target;
  btn.disabled = true;
  btn.textContent = "Submitting...";

  try {
    const result = await API.submit(State.formData);
    State.formData.referenceNumber = result.referenceNumber;
    navigateTo("confirmation");
  } catch (err) {
    alert("Error submitting. Please try again.");
    btn.disabled = false;
    btn.textContent = "Accept and submit";
  }
}
```

## Conditional Radio Reveal

```javascript
return `
  <div class="govuk-radios" data-module="govuk-radios">
    <div class="govuk-radios__item">
      <input class="govuk-radios__input" id="contact-email" name="contact" type="radio" value="email" data-aria-controls="email-input">
      <label class="govuk-label govuk-radios__label" for="contact-email">Email</label>
    </div>
    <div class="govuk-radios__conditional govuk-radios__conditional--hidden" id="email-input">
      <div class="govuk-form-group">
        <label class="govuk-label" for="email">Email address</label>
        <input class="govuk-input" id="email" type="email">
      </div>
    </div>
    <div class="govuk-radios__item">
      <input class="govuk-radios__input" id="contact-phone" name="contact" type="radio" value="phone" data-aria-controls="phone-input">
      <label class="govuk-label govuk-radios__label" for="contact-phone">Phone</label>
    </div>
    <div class="govuk-radios__conditional govuk-radios__conditional--hidden" id="phone-input">
      <div class="govuk-form-group">
        <label class="govuk-label" for="phone">Phone number</label>
        <input class="govuk-input" id="phone" type="tel">
      </div>
    </div>
  </div>
`;
```

## Interactive Components

These require `data-module` and `GOVUKFrontend.initAll()`:

### Accordion

```html
<div class="govuk-accordion" data-module="govuk-accordion" id="accordion">
  <div class="govuk-accordion__section">
    <div class="govuk-accordion__section-header">
      <h2 class="govuk-accordion__section-heading">
        <span class="govuk-accordion__section-button" id="accordion-heading-1"
          >Section 1</span
        >
      </h2>
    </div>
    <div id="accordion-content-1" class="govuk-accordion__section-content">
      <p class="govuk-body">Content for section 1.</p>
    </div>
  </div>
</div>
```

### Tabs

```html
<div class="govuk-tabs" data-module="govuk-tabs">
  <h2 class="govuk-tabs__title">Contents</h2>
  <ul class="govuk-tabs__list">
    <li class="govuk-tabs__list-item govuk-tabs__list-item--selected">
      <a class="govuk-tabs__tab" href="#tab1">Tab 1</a>
    </li>
    <li class="govuk-tabs__list-item">
      <a class="govuk-tabs__tab" href="#tab2">Tab 2</a>
    </li>
  </ul>
  <div class="govuk-tabs__panel" id="tab1">
    <p class="govuk-body">Tab 1 content</p>
  </div>
  <div class="govuk-tabs__panel govuk-tabs__panel--hidden" id="tab2">
    <p class="govuk-body">Tab 2 content</p>
  </div>
</div>
```

### Details (expandable)

```html
<details class="govuk-details">
  <summary class="govuk-details__summary">
    <span class="govuk-details__summary-text">Help with this question</span>
  </summary>
  <div class="govuk-details__text">Detailed help content here.</div>
</details>
```
