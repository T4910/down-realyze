import { Button } from "@/components/ui/button"
import { Home, ArrowUpRight } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-[#0d0816] bg-[radial-gradient(ellipse_70%_40%_at_50%_-5%,rgba(76,29,149,0.45),transparent)] text-zinc-400 flex flex-col">
      <header className="flex justify-center px-6 py-12">
        <div className="flex items-center gap-3">
          <Home className="h-9 w-9 text-purple-400" strokeWidth={2.5} />
          <span className="text-3xl font-bold tracking-tight text-white">Realyze</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pb-20 md:pb-28">
        <p className="flex items-center gap-2 text-sm text-purple-300">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
          Offline
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-white">Realyze is down for now</h1>

        <p className="mt-5 text-lg leading-relaxed">
          Realyze started as a hackathon project. It searched live property listings with OpenAI and Bright Data, and
          the credits for both have run out. You can still watch the demo.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="https://youtu.be/GgbcCl3ACGs" target="_blank" rel="noopener noreferrer">
            <Button className="w-full sm:w-auto bg-purple-700 hover:bg-purple-600 text-white px-5">Watch the demo</Button>
          </a>
          <a href="mailto:floounofficial@gmail.com">
            <Button
              variant="outline"
              className="w-full sm:w-auto border-white/15 bg-transparent text-zinc-200 hover:bg-white/5 hover:text-white px-5"
            >
              Email us
            </Button>
          </a>
        </div>

        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-white font-medium">What's next</h2>
          <p className="mt-3 leading-relaxed">
            We're rebuilding Realyze from scratch on a new architecture. You'll choose how searches get their AI and
            their listing data.
          </p>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm text-purple-300">AI</dt>
              <dd className="mt-1 leading-relaxed">
                Add your own AI provider API key, or sign in with your AI provider account. You can also pay to use AI
                through Realyze.
              </dd>
            </div>
            <div>
              <dt className="text-sm text-purple-300">Scraping</dt>
              <dd className="mt-1 leading-relaxed">
                Add your own key for Bright Data or another scraping provider, or pay to use our own scraper.
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-16 border-t border-white/10 pt-10">
          <h2 className="text-white font-medium">Are you a real estate agent?</h2>
          <p className="mt-3 leading-relaxed">
            Floo is our CRM for real estate agents. Agents use it to keep track of clients, listings and deals in one
            place.
          </p>
          <a
            href="https://floo.com.ng"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-purple-300 hover:text-purple-200"
          >
            Go to floo.com.ng
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>
      </main>

      <footer className="px-6 py-10 text-center text-sm text-zinc-600">&copy; 2025 Realyze, by the Floo team</footer>
    </div>
  )
}
