import { ExternalLink } from "lucide-react";

type Cert = {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
};

const certifications: Cert[] = [
  {
    title: "Deep Learning Fundamentals",
    issuer: "Dicoding Indonesia",
    issued: "Oct 2025",
    expires: "Oct 2028",
    credentialId: "JLX1596WNZ72",
    credentialUrl: "https://www.dicoding.com/certificates/JLX1596WNZ72",
  },
  {
    title: "Machine Learning for Beginners",
    issuer: "Dicoding Indonesia",
    issued: "Oct 2025",
    expires: "Oct 2028",
    credentialId: "KEXL276LWZG2",
    credentialUrl: "https://www.dicoding.com/certificates/KEXL276LWZG2",
  },
  {
    title: "Getting Started with Python Programming",
    issuer: "Dicoding Indonesia",
    issued: "Aug 2025",
    expires: "Aug 2028",
    credentialId: "6RPNGR249Z2M",
    credentialUrl: "https://www.dicoding.com/certificates/6RPNGR249Z2M",
  },
  {
    title: "AI Fundamentals",
    issuer: "Dicoding Indonesia",
    issued: "Jul 2025",
    expires: "Jul 2028",
    credentialId: "L4PQ2EV82ZO1",
    credentialUrl: "https://www.dicoding.com/certificates/L4PQ2EV82ZO1",
  },
  {
    title: "Git and GitHub Fundamentals",
    issuer: "Dicoding Indonesia",
    issued: "Jul 2025",
    expires: "Jul 2028",
    credentialId: "JMZVVE713ZN9",
    credentialUrl: "https://www.dicoding.com/certificates/JMZVVE713ZN9",
  },
  {
    title: "Introduction to Programming for Aspiring Software Developers",
    issuer: "Dicoding Indonesia",
    issued: "Jul 2025",
    expires: "Jul 2028",
    credentialId: "KEXL2760WZG2",
    credentialUrl: "https://www.dicoding.com/certificates/KEXL2760WZG2",
  },
  {
    title: "Introduction to Programming Logic (Programming Logic 101)",
    issuer: "Dicoding Indonesia",
    issued: "Jul 2025",
    expires: "Jul 2028",
    credentialId: "MRZM6N1LKPYQ",
    credentialUrl: "https://www.dicoding.com/certificates/MRZM6N1LKPYQ",
  },
  {
    title: "Machine Learning for Beginners",
    issuer: "Realtech Academy",
    issued: "Jan 2025",
    credentialId: "RA-CERT2025/I-TRN12-005",
  },
  {
    title: "The Complete Python Bootcamp From Zero to Hero in Python",
    issuer: "Udemy",
    issued: "",
  },
  {
    title: "LKMM PRA TD",
    issuer: "Institut Teknologi Sepuluh Nopember (ITS)",
    issued: "",
  },
];

const issuerColors: Record<string, string> = {
  "Dicoding Indonesia": "text-sky-700 bg-sky-50 border-sky-200",
  "Realtech Academy": "text-emerald-700 bg-emerald-50 border-emerald-200",
  "Udemy": "text-purple-700 bg-purple-50 border-purple-200",
  "Institut Teknologi Sepuluh Nopember (ITS)": "text-blue-700 bg-blue-50 border-blue-200",
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
            Certifications
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
            Licenses & certifications
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => {
            const badgeClass =
              issuerColors[cert.issuer] ??
              "text-slate-700 bg-slate-100 border-slate-200";

            return (
              <div
                key={cert.credentialId ?? cert.title}
                className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-5 flex flex-col gap-3 hover:border-[#CBD5E1] transition-colors"
              >
                {/* Issuer badge */}
                <span
                  className={`self-start text-xs px-2.5 py-1 rounded-full border font-medium ${badgeClass}`}
                >
                  {cert.issuer}
                </span>

                {/* Title */}
                <p className="text-[#0F172A] text-sm font-semibold leading-snug flex-1">
                  {cert.title}
                </p>

                {/* Meta */}
                <div className="flex flex-col gap-1">
                  {cert.issued && (
                    <p className="text-slate-500 text-xs">
                      Issued {cert.issued}
                      {cert.expires && (
                        <span className="text-slate-400"> · Expires {cert.expires}</span>
                      )}
                    </p>
                  )}
                  {cert.credentialId && (
                    <p className="text-slate-500 text-xs font-mono truncate">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {/* Link */}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#0F172A] transition-colors w-fit"
                  >
                    <ExternalLink className="w-3 h-3" />
                    See credential
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
