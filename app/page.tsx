import NavBar from "@/components/ui/NavBar";
import { CalendarOffIcon, FileText, Zap } from "lucide-react";


export default function Home() {
  return (
    <div className="min-h-screen  bg-brand-dark">
     <NavBar/>

      <section className="pt-24 pb-20 px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 rounded-full bg-brand-orange/10">
          <Zap size={14} /> NEW: V2.0 Marp Engine Integration
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
          Markdown to{" "}
          <span className="text-brand-orange italic">Masterpiece.</span>
        </h1>
        <p className="px-4 text-slate-400 text-md md:text-xl max-w-2xl mx-auto leading-relaxed">
          The only workspace that turns plain text into professionally branded
          proposals and slide decks in one click.
        </p>
      </section>

      <section className="md:place-items-center w-4/5 md:w-full lg:w-3/4 mx-auto px-4 grid md:grid-cols-2 gap-4 mb-24">
        <div className=" md:size-72 bg-brand-gray border border-white/5 p-10 rounded-4xl overflow-hidden relative group ">
          <div className="relative z-10 group-hover:cursor-pointer">
            <CalendarOffIcon
              size={40}
              className="bg-brand-orange p-2 rounded-full mb-5"
            />
            <h3 className="text-3xl font-bold mb-2">
              Proposals That Close Deals
            </h3>
            <p className="text-slate-400">
              Automatic branding with your custom CSS and logos.
            </p>
          </div>
        </div>

        <div className="md:size-72 bg-brand-gray border border-white/5 p-10 rounded-4xl overflow-hidden relative group ">
          <div className="relative z-10 group-hover:cursor-pointer">
            <FileText
              size={40}
              className="bg-brand-orange p-2 rounded-full mb-5"
            />
            <h3 className="text-3xl font-bold mb-2 text-white">Slide Mode</h3>
            <p className="text-gray-400 font-medium">
              Turn headers into slides instantly using the Marp engine.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
