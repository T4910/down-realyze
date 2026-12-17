import { Button } from "@/components/ui/button"
import { CurrentYear } from "@/components/current-year"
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
          Experimental release
        </p>

        <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-white">The experimental Realyze is live</h1>

        <p className="mt-5 text-lg leading-relaxed">
          Realyze started as a hackathon project. It searched live property listings with OpenAI and Bright Data.
          The original version is offline because its credits ran out.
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
          <h2 className="text-white font-medium">Try the experimental website</h2>
          <p className="mt-3 leading-relaxed">
            Try the experimental release at realyze.codej.studio.
          </p>
          <a
            href="https://realyze.codej.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 rounded-md bg-purple-700 px-5 py-2 text-sm font-medium text-white hover:bg-purple-600"
          >
            Try Realyze
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <div className="mt-8">
            <h3 className="text-sm font-medium text-white">Source code on GitHub</h3>
            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <a
                href="https://github.com/t4910/realyze"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-purple-300 hover:text-purple-200"
              >
                Original Realyze repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/T4910/new-realyze-prototype"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-purple-300 hover:text-purple-200"
              >
                Experimental Realyze repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/T4910/down-realyze"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-purple-300 hover:text-purple-200"
              >
                This website's repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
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

      <footer className="px-6 py-10 text-center text-sm text-zinc-600">
        &copy; <CurrentYear initialYear={new Date().getFullYear()} /> Realyze, by the Floo team
      </footer>
    </div>
  )
}
