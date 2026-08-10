import { ArrowRight, Download } from "lucide-react";
import { LinkedinIcon } from "@/components/icons";

const internships = [
  { company: "UBS Gold", role: "AI Engineer Internship", period: "Jul 2025 – Jan 2026" },
  { company: "Indonesia Stock Exchange (BEI)", role: "Application Development Internship", period: "Jul 2025 – Sep 2026" },
  { company: "Bank Indonesia", role: "Innovation & Data Digitization Division", period: "Jan – Feb 2025" },
  { company: "Metallearn.id", role: "Organization Development Internship", period: "Mar – Jun 2024" },
];

const organizations = [
  { company: "ITS Golf Student Activity Center", role: "Head of Public Relations", period: "Jan – Dec 2024" },
  { company: "ITS Golf Student Activity Center", role: "Head of Human Resource", period: "Aug – Dec 2023" },
  { company: "ITS Informatics Students Association", role: "Expert Staff of Internal Affairs", period: "Jan – Nov 2024" },
  { company: "Schematics 2024", role: "Vice of Competition", period: "Feb – Nov 2024" },
];

const stats = [
  { value: "4", label: "Internships" },
  { value: "7+", label: "Campus Activities" },
  { value: "3+", label: "Years at ITS" },
  { value: "500+", label: "Event Attendees Led" },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
            Work & organizational experience
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left — summary + CTAs */}
          <div className="flex flex-col gap-6">
            <p className="text-slate-600 leading-relaxed">
              I have 4 internship experiences at leading institutions and have held
              leadership positions in several campus organizations at ITS. For the
              full details of my roles, accomplishments, and responsibilities, feel
              free to visit my LinkedIn profile or download my CV.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-4">
                  <span className="text-2xl font-bold text-[#0F172A] block">{s.value}</span>
                  <span className="text-slate-500 text-xs mt-0.5 block">{s.label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://www.linkedin.com/in/stevanzagian"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 border border-[#E2E8F0] hover:border-[#CBD5E1] bg-[#F8F9FA] hover:bg-[#F1F5F9] text-slate-700 hover:text-[#0F172A] px-5 py-3 rounded-xl transition-all text-sm font-medium"
              >
                <LinkedinIcon className="w-4 h-4 text-sky-400" />
                View LinkedIn Profile
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>
              <a
                href="/cv-stevanza-gian.pdf"
                download
                className="group flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>

          {/* Right — quick list */}
          <div className="flex flex-col gap-5">
            {/* Internship list */}
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Internship</p>
              <div className="flex flex-col gap-2">
                {internships.map((item) => (
                  <div
                    key={`${item.company}-${item.role}`}
                    className="flex items-start justify-between gap-3 py-2.5 border-b border-[#E2E8F0] last:border-0"
                  >
                    <div>
                      <p className="text-[#0F172A] text-sm font-medium leading-snug">{item.company}</p>
                      <p className="text-blue-600 text-xs">{item.role}</p>
                    </div>
                    <span className="text-slate-500 text-xs whitespace-nowrap pt-0.5">{item.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Org list */}
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Organizations & Events</p>
              <div className="flex flex-col gap-2">
                {organizations.map((item) => (
                  <div
                    key={`${item.company}-${item.role}`}
                    className="flex items-start justify-between gap-3 py-2.5 border-b border-[#E2E8F0] last:border-0"
                  >
                    <div>
                      <p className="text-[#0F172A] text-sm font-medium leading-snug">{item.company}</p>
                      <p className="text-blue-600 text-xs">{item.role}</p>
                    </div>
                    <span className="text-slate-500 text-xs whitespace-nowrap pt-0.5">{item.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
