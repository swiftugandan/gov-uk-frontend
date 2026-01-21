export default function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  return (
    <main>
      <h1>GOV.UK Frontend CDN</h1>
      <p>
        This server provides GOV.UK Frontend v5.14.0 assets for use in
        HTML/CSS/JS prototypes.
      </p>

      <h2>Available Assets</h2>
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          maxWidth: "800px",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "2px solid #000" }}>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>Asset</th>
            <th style={{ textAlign: "left", padding: "0.5rem" }}>URL</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ borderBottom: "1px solid #ccc" }}>
            <td style={{ padding: "0.5rem" }}>Stylesheet</td>
            <td style={{ padding: "0.5rem" }}>
              <code>/stylesheets/govuk-frontend-5.14.0.min.css</code>
            </td>
          </tr>
          <tr style={{ borderBottom: "1px solid #ccc" }}>
            <td style={{ padding: "0.5rem" }}>JavaScript</td>
            <td style={{ padding: "0.5rem" }}>
              <code>/javascripts/govuk-frontend-5.14.0.min.js</code>
            </td>
          </tr>
          <tr style={{ borderBottom: "1px solid #ccc" }}>
            <td style={{ padding: "0.5rem" }}>Fonts</td>
            <td style={{ padding: "0.5rem" }}>
              <code>/assets/fonts/*</code>
            </td>
          </tr>
          <tr style={{ borderBottom: "1px solid #ccc" }}>
            <td style={{ padding: "0.5rem" }}>Images</td>
            <td style={{ padding: "0.5rem" }}>
              <code>/assets/images/*</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Usage in HTML Prototypes</h2>
      <p>Add these tags to your HTML file:</p>
      <pre
        style={{
          backgroundColor: "#f3f2f1",
          padding: "1rem",
          overflow: "auto",
          maxWidth: "800px",
        }}
      >
        {`<!DOCTYPE html>
<html lang="en" class="govuk-template">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Prototype</title>
  <link
    rel="stylesheet"
    href="${baseUrl}/stylesheets/govuk-frontend-5.14.0.min.css"
    integrity="sha384-z4I1LOAm2FXR2Tnq4+/zI5YX7S5hXIx41IF/aE9ZsyqgDhujVnObtxwA2YK9s+JP"
    crossorigin="anonymous"
  >
</head>
<body class="govuk-template__body">
  <script
    src="${baseUrl}/javascripts/govuk-frontend-5.14.0.min.js"
    integrity="sha384-/dKQjg4lP+OqjwQnmatYeY4u4J4YRDZNOXUA2PgXjjUl3V7//dtE9p3zWmHDgA86"
    crossorigin="anonymous"
  ></script>
  <script>window.GOVUKFrontend.initAll()</script>
  
  <!-- Your content here -->
  
</body>
</html>`}
      </pre>

      <h2>Example Prototypes</h2>
      <ul>
        <li>
          <a href="/examples/journey.html">
            <strong>Complete journey example</strong>
          </a>{" "}
          - Full multi-step service with validation, state management, and mock
          API
        </li>
        <li>
          <a href="/examples/basic.html">Basic page template</a>
        </li>
        <li>
          <a href="/examples/form.html">Form with validation</a>
        </li>
        <li>
          <a href="/examples/components.html">Component showcase</a>
        </li>
      </ul>

      <h2>CORS</h2>
      <p>
        All assets are served with <code>Access-Control-Allow-Origin: *</code>{" "}
        headers, allowing them to be loaded from any origin.
      </p>
    </main>
  );
}
