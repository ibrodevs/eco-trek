import Script from "next/script";

export default function Home() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            html, body {
              margin: 0;
              padding: 0;
              min-height: 100%;
              background: #080c0f;
            }
            body {
              overflow-x: hidden;
              color: #ffffff;
              font-family: "Inter Tight", system-ui, sans-serif;
            }
            * {
              box-sizing: border-box;
            }
            a {
              color: inherit;
              text-decoration: none;
            }
            .clone-shell {
              min-height: 100vh;
              background: #080c0f;
            }
            .clone-root {
              min-height: 100vh;
            }
            .clone-loader {
              min-height: 100vh;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 1rem;
              background:
                radial-gradient(circle at center, rgba(230, 126, 34, 0.1), transparent 40%),
                #080c0f;
            }
            .clone-loader__spinner {
              width: 2.75rem;
              height: 2.75rem;
              border-radius: 9999px;
              border: 3px solid rgba(255, 255, 255, 0.16);
              border-top-color: #e67e22;
              animation: clone-spin 0.8s linear infinite;
            }
            .clone-loader__text {
              margin: 0;
              color: rgba(255, 255, 255, 0.72);
              font-size: 0.95rem;
              letter-spacing: 0.08em;
              text-transform: uppercase;
            }
            @keyframes clone-spin {
              to {
                transform: rotate(360deg);
              }
            }
          `,
        }}
      />
      <main className="clone-shell" aria-label="Ecotrek clone">
        <div id="root" className="clone-root">
          <div className="clone-loader" aria-hidden="true">
            <div className="clone-loader__spinner" />
            <p className="clone-loader__text">Loading Ecotrek Karakol...</p>
          </div>
        </div>
      </main>
      <Script
        id="ecotrek-clone-script"
        src="/cloned-assets/index-BU1WqHKx.js"
        strategy="afterInteractive"
        type="module"
      />
    </>
  );
}
