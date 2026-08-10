import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "stevanzagian24@gmail.com",
    href: "mailto:stevanzagian24@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+62 812 1282 7861",
    href: "tel:+6281212827861",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jakarta, DKI Jakarta, Indonesia",
    href: null,
  },
];

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    handle: "github.com/stevanza",
    href: "https://github.com/stevanza",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    handle: "linkedin.com/in/stevanzagian",
    href: "https://www.linkedin.com/in/stevanzagian",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left */}
            <div className="p-10 md:p-12 flex flex-col justify-between gap-10">
              <div>
                <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
                  Contact
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight mb-4">
                  Let's work together
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  I'm open to job opportunities, research collaborations, or simply
                  chatting about AI, ML, and technology. Feel free to reach out anytime.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm text-[#0F172A] hover:text-[#0F172A] transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-[#0F172A]">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] flex items-center justify-center text-slate-600 hover:text-[#0F172A] hover:border-[#CBD5E1] transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right */}
            <div className="border-t md:border-t-0 md:border-l border-[#E2E8F0] p-10 md:p-12 flex flex-col justify-center gap-6 bg-gradient-to-br from-blue-50 to-transparent">
              <div>
                <h3 className="text-[#0F172A] font-semibold text-lg mb-2">
                  Send a direct message
                </h3>
                <p className="text-slate-600 text-sm">
                  Email is the fastest way to reach me. I usually reply within 24 hours.
                </p>
              </div>

              <a
                href="mailto:stevanzagian24@gmail.com"
                className="group inline-flex items-center justify-between gap-4 w-full border border-blue-200 hover:border-blue-400 bg-blue-50 hover:bg-blue-100 text-[#0F172A] px-5 py-4 rounded-xl transition-all text-sm font-medium"
              >
                <span>stevanzagian24@gmail.com</span>
                <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="border-t border-[#E2E8F0] pt-6">
                <p className="text-xs text-slate-400 mb-4">Also available at</p>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between text-sm text-slate-600 hover:text-[#0F172A] transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          <span>{link.handle}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
