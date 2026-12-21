import { Mail } from "lucide-react";

const subscribeUrl = "https://buttondown.email/api/emails/embed-subscribe/steipete";

export default function NewsletterForm() {
  return (
    <div className="w-full max-w-md mx-auto">
      <form action={subscribeUrl} method="post" className="space-y-4">
        <input type="hidden" name="tag" value="demark" />
        <input type="hidden" name="embed" value="1" />
        <div>
          <label htmlFor="bd-email" className="sr-only">
            Enter your email
          </label>
          <div className="flex space-x-2">
            <input
              type="email"
              name="email"
              id="bd-email"
              placeholder="your@email.com"
              required
              className="flex h-10 w-full rounded-md border px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm bg-slate-800 border-slate-700 text-demark-light-blue placeholder-slate-500 focus:ring-demark-cyan focus:border-demark-cyan"
            />
            <button type="submit" className="action h-10 px-4 py-2 bg-demark-cyan text-demark-bg">
              <Mail className="mr-2" /> Subscribe
            </button>
          </div>
        </div>
      </form>
      <p className="mt-3 text-xs text-center text-demark-symbol-blue">
        2× per month, pure signal, zero fluff.
      </p>
    </div>
  );
}
