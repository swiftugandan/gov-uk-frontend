export default function Home() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://gov-uk-frontend-two.vercel.app";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0b0c0c 0%, #1d70b8 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "1rem 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <svg
            width="36"
            height="32"
            viewBox="0 0 36 32"
            fill="none"
            style={{ flexShrink: 0 }}
          >
            <path d="M18 0L0 32h36L18 0z" fill="#fff" fillOpacity="0.9" />
          </svg>
          <span
            style={{
              color: "#fff",
              fontSize: "1.25rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            GOV.UK Frontend CDN
          </span>
          <span
            style={{
              background: "#00703c",
              color: "#fff",
              fontSize: "0.75rem",
              fontWeight: 600,
              padding: "0.25rem 0.5rem",
              borderRadius: "4px",
              marginLeft: "0.5rem",
            }}
          >
            v5.14.0
          </span>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <a
              href="#skill"
              style={{
                color: "rgba(255, 255, 255, 0.8)",
                fontSize: "0.9rem",
                textDecoration: "none",
              }}
            >
              Cursor Skill
            </a>
            <a
              href="https://github.com/swiftugandan/gov-uk-frontend"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "#fff",
                fontSize: "0.9rem",
                textDecoration: "none",
                background: "rgba(255, 255, 255, 0.1)",
                padding: "0.5rem 0.75rem",
                borderRadius: "6px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 1.5rem",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            margin: "0 0 1rem",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          Build GOV.UK prototypes
          <br />
          <span style={{ opacity: 0.7 }}>without the setup</span>
        </h1>
        <p
          style={{
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: "1.25rem",
            maxWidth: "600px",
            margin: "0 auto 2rem",
            lineHeight: 1.6,
          }}
        >
          A hosted CDN serving GOV.UK Frontend assets. Just add two lines to any
          HTML file and start prototyping.
        </p>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="/examples/journey.html"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "#fff",
              color: "#0b0c0c",
              padding: "0.875rem 1.5rem",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.25)",
            }}
          >
            View live example
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.5 1.5L15 8l-6.5 6.5L7 13l4.5-4.5H1v-2h10.5L7 2l1.5-1.5z" />
            </svg>
          </a>
          <a
            href="#usage"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(255, 255, 255, 0.1)",
              color: "#fff",
              padding: "0.875rem 1.5rem",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            Get started
          </a>
        </div>
      </section>

      {/* Main content */}
      <main
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem 4rem",
        }}
      >
        {/* Assets grid */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          {[
            {
              label: "CSS",
              path: "/stylesheets/govuk-frontend-5.14.0.min.css",
              icon: "palette",
            },
            {
              label: "JavaScript",
              path: "/javascripts/govuk-frontend-5.14.0.min.js",
              icon: "code",
            },
            { label: "Fonts", path: "/assets/fonts/*", icon: "text" },
            { label: "Images", path: "/assets/images/*", icon: "image" },
          ].map((asset) => (
            <div
              key={asset.label}
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                borderRadius: "12px",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#505a5f",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {asset.label}
              </div>
              <code
                style={{
                  display: "block",
                  fontSize: "0.8rem",
                  color: "#0b0c0c",
                  wordBreak: "break-all",
                  fontFamily: "monospace",
                }}
              >
                {asset.path}
              </code>
            </div>
          ))}
        </section>

        {/* Usage section */}
        <section
          id="usage"
          style={{
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "16px",
            padding: "2rem",
            marginBottom: "3rem",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#0b0c0c",
              margin: "0 0 0.5rem",
            }}
          >
            Quick Start
          </h2>
          <p
            style={{
              color: "#505a5f",
              margin: "0 0 1.5rem",
              lineHeight: 1.6,
            }}
          >
            Copy this template into any HTML file to get started with GOV.UK
            Frontend. Includes SRI hashes for security.
          </p>
          <pre
            style={{
              background: "#0b0c0c",
              color: "#f3f2f1",
              padding: "1.5rem",
              borderRadius: "8px",
              overflow: "auto",
              fontSize: "0.85rem",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {`<!DOCTYPE html>
<html lang="en" class="govuk-template govuk-template--rebranded">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1d70b8">
  <title>My Prototype</title>
  <link rel="icon" sizes="48x48" href="${baseUrl}/assets/rebrand/images/favicon.ico">
  <link rel="icon" sizes="any" href="${baseUrl}/assets/rebrand/images/favicon.svg" type="image/svg+xml">
  <link rel="mask-icon" href="${baseUrl}/assets/rebrand/images/govuk-icon-mask.svg" color="#1d70b8">
  <link rel="apple-touch-icon" href="${baseUrl}/assets/rebrand/images/govuk-icon-180.png">
  <link rel="manifest" href="${baseUrl}/assets/rebrand/manifest.json">
  <link
    rel="stylesheet"
    href="${baseUrl}/stylesheets/govuk-frontend-5.14.0.min.css"
    integrity="sha384-z4I1LOAm2FXR2Tnq4+/zI5YX7S5hXIx41IF/aE9ZsyqgDhujVnObtxwA2YK9s+JP"
    crossorigin="anonymous"
  >
</head>
<body class="govuk-template__body">
  <script>document.body.className += " js-enabled";</script>
  
  <!-- Your content here -->
  
  <script
    src="${baseUrl}/javascripts/govuk-frontend-5.14.0.min.js"
    integrity="sha384-/dKQjg4lP+OqjwQnmatYeY4u4J4YRDZNOXUA2PgXjjUl3V7//dtE9p3zWmHDgA86"
    crossorigin="anonymous"
  ></script>
  <script>window.GOVUKFrontend.initAll()</script>
</body>
</html>`}
          </pre>
        </section>

        {/* Examples section */}
        <section
          style={{
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "16px",
            padding: "2rem",
            marginBottom: "3rem",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#0b0c0c",
              margin: "0 0 1.5rem",
            }}
          >
            Example Prototypes
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1rem",
            }}
          >
            {[
              {
                title: "Complete Journey",
                desc: "Multi-step service with validation, state management, and mock API",
                href: "/examples/journey.html",
                featured: true,
              },
              {
                title: "Basic Page",
                desc: "Simple page template with header and footer",
                href: "/examples/basic.html",
              },
              {
                title: "Form Example",
                desc: "Form inputs, validation, and error handling",
                href: "/examples/form.html",
              },
              {
                title: "Component Showcase",
                desc: "Accordion, tabs, notification banners, and more",
                href: "/examples/components.html",
              },
            ].map((example) => (
              <a
                key={example.title}
                href={example.href}
                style={{
                  display: "block",
                  padding: "1.25rem",
                  borderRadius: "8px",
                  background: example.featured ? "#1d70b8" : "#f3f2f1",
                  color: example.featured ? "#fff" : "#0b0c0c",
                  textDecoration: "none",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  border: example.featured ? "none" : "1px solid #e5e5e5",
                }}
              >
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "1.1rem",
                    marginBottom: "0.25rem",
                  }}
                >
                  {example.title}
                  {example.featured && (
                    <span
                      style={{
                        marginLeft: "0.5rem",
                        fontSize: "0.7rem",
                        background: "rgba(255,255,255,0.2)",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "4px",
                        verticalAlign: "middle",
                      }}
                    >
                      Recommended
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    opacity: example.featured ? 0.9 : 0.7,
                  }}
                >
                  {example.desc}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Info cards */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "12px",
              padding: "1.5rem",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "#0b0c0c",
                margin: "0 0 0.5rem",
              }}
            >
              CORS Enabled
            </h3>
            <p
              style={{
                color: "#505a5f",
                margin: 0,
                fontSize: "0.9rem",
                lineHeight: 1.5,
              }}
            >
              All assets include{" "}
              <code
                style={{
                  background: "#f3f2f1",
                  padding: "0.1rem 0.3rem",
                  borderRadius: "3px",
                  fontSize: "0.8rem",
                }}
              >
                Access-Control-Allow-Origin: *
              </code>{" "}
              headers for cross-origin access.
            </p>
          </div>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "12px",
              padding: "1.5rem",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "#0b0c0c",
                margin: "0 0 0.5rem",
              }}
            >
              SRI Protected
            </h3>
            <p
              style={{
                color: "#505a5f",
                margin: 0,
                fontSize: "0.9rem",
                lineHeight: 1.5,
              }}
            >
              Subresource Integrity hashes ensure assets haven&apos;t been
              tampered with, protecting against supply chain attacks.
            </p>
          </div>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              borderRadius: "12px",
              padding: "1.5rem",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 600,
                color: "#0b0c0c",
                margin: "0 0 0.5rem",
              }}
            >
              Production Ready
            </h3>
            <p
              style={{
                color: "#505a5f",
                margin: 0,
                fontSize: "0.9rem",
                lineHeight: 1.5,
              }}
            >
              Hosted on Vercel&apos;s global edge network with aggressive
              caching for fast load times worldwide.
            </p>
          </div>
        </section>

        {/* Cursor Skill section */}
        <section
          id="skill"
          style={{
            background: "linear-gradient(135deg, #1d70b8 0%, #003078 100%)",
            borderRadius: "16px",
            padding: "2.5rem",
            marginBottom: "3rem",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
            color: "#fff",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 400px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(255, 255, 255, 0.15)",
                  padding: "0.4rem 0.75rem",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  marginBottom: "1rem",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M13 3L4 14h7l-2 7 9-11h-7l2-7z" />
                </svg>
                Cursor AI Skill
              </div>
              <h2
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  margin: "0 0 0.75rem",
                  lineHeight: 1.2,
                }}
              >
                Build prototypes with AI assistance
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  opacity: 0.9,
                  lineHeight: 1.6,
                  margin: "0 0 1.5rem",
                }}
              >
                Install the GOV.UK Prototype skill in Cursor to get AI-powered
                help building GOV.UK Design System prototypes. The skill teaches
                the AI about components, patterns, and best practices.
              </p>
              <div
                style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
              >
                <a
                  href="https://github.com/swiftugandan/gov-uk-frontend/tree/main/.cursor/skills/govuk-prototype"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background: "#fff",
                    color: "#0b0c0c",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                  }}
                >
                  View Skill on GitHub
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M8.5 1.5L15 8l-6.5 6.5L7 13l4.5-4.5H1v-2h10.5L7 2l1.5-1.5z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/swiftugandan/gov-uk-frontend"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background: "rgba(255, 255, 255, 0.15)",
                    color: "#fff",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "6px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  Full Repository
                </a>
              </div>
            </div>
            <div
              style={{
                flex: "0 0 auto",
                background: "rgba(0, 0, 0, 0.3)",
                borderRadius: "8px",
                padding: "1rem",
                fontFamily: "monospace",
                fontSize: "0.8rem",
                lineHeight: 1.6,
                maxWidth: "100%",
                overflow: "auto",
              }}
            >
              <div style={{ opacity: 0.6, marginBottom: "0.5rem" }}>
                # Install the skill
              </div>
              <div style={{ color: "#fff" }}>
                cp -r .cursor/skills/govuk-prototype \
              </div>
              <div style={{ color: "#fff", paddingLeft: "1rem" }}>
                ~/.cursor/skills/
              </div>
              <div
                style={{
                  opacity: 0.6,
                  marginTop: "1rem",
                  marginBottom: "0.5rem",
                }}
              >
                # Or clone the repo
              </div>
              <div style={{ color: "#fff" }}>git clone https://github.com/</div>
              <div style={{ color: "#fff", paddingLeft: "1rem" }}>
                swiftugandan/gov-uk-frontend
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "2rem 1.5rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            color: "rgba(255, 255, 255, 0.6)",
            margin: 0,
            fontSize: "0.875rem",
          }}
        >
          GOV.UK Frontend is maintained by the{" "}
          <a
            href="https://design-system.service.gov.uk/"
            style={{ color: "rgba(255, 255, 255, 0.8)" }}
          >
            Government Digital Service
          </a>
          . This CDN is an unofficial hosting service.
        </p>
      </footer>
    </div>
  );
}
