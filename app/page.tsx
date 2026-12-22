import AnimatedBackground from "@/components/animated-background";
import NewsletterForm from "@/components/newsletter-form";
import { GitBranch, BookOpen, Zap, ExternalLink, Code2, Newspaper } from "lucide-react";

const action = "action h-11 px-8 w-full sm:w-auto";
const secondaryAction = `${action} bg-slate-800 border border-demark-cyan text-demark-cyan hover:bg-slate-700`;

export default function DemarkLandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col text-demark-light-blue overflow-x-hidden">
      <AnimatedBackground />

      <main className="grow container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10">
        <header
          className="text-center mb-16 sm:mb-24 motion-safe:animate-fadeIn"
          style={{ animationDelay: "0.2s" }}
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight">
            <span className="text-demark-cyan">DEMARK</span>
          </h1>
          <p className="mt-4 text-xl sm:text-2xl md:text-3xl text-demark-light-blue flex items-center justify-center space-x-2">
            <span>HTML in</span>
            <ExternalLink className="h-6 w-6 sm:h-7 sm:w-7 text-demark-cyan inline-block" />
            <span>Markdown out</span>
            <Zap className="h-6 w-6 sm:h-7 sm:w-7 text-yellow-400 inline-block" />
          </p>
          <div className="mt-10 flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4">
            <a
              href="https://github.com/steipete/Demark"
              target="_blank"
              rel="noopener noreferrer"
              className={`${action} bg-demark-cyan text-demark-bg`}
            >
              <GitBranch className="mr-2" /> View on GitHub
            </a>
            <a
              href="https://swiftpackageindex.com/steipete/Demark"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryAction}
            >
              <BookOpen className="mr-2" /> Swift Package Index
            </a>
            <a
              href="https://steipete.me/posts/2025/introducing-demark-html-to-markdown-in-swift"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryAction}
            >
              <Newspaper className="mr-2" /> Read Announcement
            </a>
          </div>
        </header>

        <section
          id="about"
          className="mb-16 sm:mb-24 motion-safe:animate-fadeIn"
          style={{ animationDelay: "0.4s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-demark-cyan">
            What is Demark?
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-lg leading-relaxed text-center">
            <p>
              Demark converts HTML strings and rendered web pages to Markdown in Swift. Choose an
              engine based on whether the page needs a browser to render its content.
            </p>
            <p>
              By default, Demark runs{" "}
              <a
                href="https://github.com/mixmark-io/turndown"
                target="_blank"
                rel="noopener noreferrer"
                className="text-demark-cyan hover:underline"
              >
                Turndown.js
              </a>{" "}
              in a WKWebView so it can read the rendered DOM. For simpler HTML,{" "}
              <a
                href="https://github.com/stonehank/html-to-md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-demark-cyan hover:underline"
              >
                html-to-md
              </a>{" "}
              runs in JavaScriptCore without a web view.
            </p>
          </div>
        </section>

        <section
          id="features"
          className="mb-16 sm:mb-24 motion-safe:animate-fadeIn"
          style={{ animationDelay: "0.6s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-demark-cyan">
            Choosing an Engine
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <article className="rounded-lg border shadow-xs bg-slate-800 border-slate-700 text-demark-light-blue">
              <h3 className="p-6 text-2xl font-semibold leading-none tracking-tight text-demark-cyan">
                Turndown.js (Default)
              </h3>
              <div className="p-6 pt-0 space-y-2">
                <p>
                  <strong>For rendered pages</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Reads the page DOM in WebKit.</li>
                  <li>Handles complex or malformed HTML.</li>
                  <li>Supports custom heading and code styles.</li>
                  <li>Can convert a selected part of a page.</li>
                </ul>
              </div>
            </article>
            <article className="rounded-lg border shadow-xs bg-slate-800 border-slate-700 text-demark-light-blue">
              <h3 className="p-6 text-2xl font-semibold leading-none tracking-tight text-demark-cyan">
                html-to-md
              </h3>
              <div className="p-6 pt-0 space-y-2">
                <p>
                  <strong>For simple HTML</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Runs in JavaScriptCore.</li>
                  <li>Converts HTML strings without loading a web view.</li>
                  <li>Works best with well-formed input.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section
          id="usage"
          className="mb-16 sm:mb-24 motion-safe:animate-fadeIn"
          style={{ animationDelay: "0.8s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-demark-cyan">
            Simple to Use
          </h2>
          <div className="max-w-2xl mx-auto bg-slate-800 border border-slate-700 rounded-lg p-6 shadow-lg">
            <div className="flex items-center text-sm text-slate-400 mb-2">
              <Code2 className="h-4 w-4 mr-2 text-demark-cyan" />
              <span>Swift Example</span>
            </div>
            <pre className="overflow-x-auto text-sm">
              <code className="language-swift text-demark-light-blue">
                {`import Demark

@MainActor
func convertHTML() async throws {
    let demark = Demark()
    let html = "<h1>Hello World</h1><p>This is <strong>bold</strong> text.</p>"
    let markdown = try await demark.convertToMarkdown(html)
    print(markdown)
    // Output:
    // # Hello World
    //
    // This is **bold** text.
}`}
              </code>
            </pre>
            <p className="mt-4 text-sm text-slate-400">
              Both engines run on iOS, macOS, and visionOS. On watchOS and tvOS, an unavailable
              engine throws{" "}
              <code className="wrap-anywhere">
                DemarkError.
                <wbr />
                runtimeUnavailable
              </code>
              .
            </p>
          </div>
        </section>

        <section
          id="newsletter"
          className="mb-16 sm:mb-24 motion-safe:animate-fadeIn"
          style={{ animationDelay: "1s" }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-demark-cyan">
            Stay Updated
          </h2>
          <NewsletterForm />
        </section>
      </main>

      <footer
        className="text-center py-8 border-t border-slate-700 bg-demark-bg z-10 motion-safe:animate-fadeIn"
        style={{ animationDelay: "1.2s" }}
      >
        <p className="text-demark-symbol-blue text-sm">
          Demark by{" "}
          <a
            href="https://steipete.me"
            target="_blank"
            rel="noopener noreferrer"
            className="text-demark-cyan hover:underline"
          >
            Peter Steinberger
          </a>
          .
        </p>
        <p className="text-demark-symbol-blue text-sm">
          Released under the{" "}
          <a
            href="https://github.com/steipete/Demark/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="text-demark-cyan hover:underline"
          >
            MIT License
          </a>
          .
        </p>
        <div className="mt-4 flex justify-center space-x-4">
          <a
            href="https://github.com/steipete/Demark"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Demark on GitHub"
          >
            <GitBranch className="h-6 w-6 text-demark-symbol-blue hover:text-demark-cyan transition-colors" />
          </a>
          <a
            href="https://steipete.me/posts/2025/introducing-demark-html-to-markdown-in-swift/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Demark Blog Post"
          >
            <ExternalLink className="h-6 w-6 text-demark-symbol-blue hover:text-demark-cyan transition-colors" />
          </a>
        </div>
      </footer>
    </div>
  );
}
