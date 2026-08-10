import { ArrowDown, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Avatar from "@/components/Avatar";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Soft blue wash behind the headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-sky-400/15 blur-[140px] pointer-events-none" />

      <div className="max-w-3xl w-full mx-auto relative z-10 text-center">
        <div className="flex flex-col items-center gap-7">

          {/* Profile photo */}
          <Avatar />

          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            Open to opportunities
          </span>

          {/* Headline */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.08]">
              <span className="text-[#0F172A]">Stevanza Gian</span>
              <br />
              <span className="text-slate-400">Maheswara</span>
            </h1>
            <p className="mt-5 text-lg md:text-xl text-blue-600 font-medium">
              AI/ML Engineer · Informatics Engineering Graduate from ITS
            </p>
          </div>

          {/* Description */}
          <p className="max-w-xl text-slate-600 text-base leading-relaxed">
            Informatics Engineering graduate specializing in Artificial Intelligence,
            Machine Learning, and scalable data engineering.
            Bridging advanced deep learning models with robust production environments.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors text-sm"
            >
              View Projects
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8F9FA] text-slate-700 hover:text-[#0F172A] px-6 py-2.5 rounded-lg font-medium transition-all text-sm"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/stevanza"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#0F172A] transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/stevanzagian"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#0F172A] transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href="mailto:stevanzagian24@gmail.com"
              className="text-slate-500 hover:text-[#0F172A] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+6281212827861"
              className="text-slate-500 hover:text-[#0F172A] transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
