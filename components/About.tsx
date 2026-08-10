const stats = [
  { value: "3.31", label: "GPA — ITS Informatics" },
  { value: "15+", label: "Major Projects" },
  { value: "1+", label: "Years Work Experience" },
  { value: "10+", label: "Awards & Certifications" },
];

const education = [
  {
    school: "Institut Teknologi Sepuluh Nopember (ITS)",
    major: "Informatics Engineering Department",
    period: "2022 – 2026",
    gpa: "GPA: 3.31",
    location: "Surabaya, East Java",
  },
  {
    school: "University of Malaya",
    major: "Exchange Student",
    period: "2025 – 2025",
    gpa: "",
    location: "Kuala Lumpur, Malaysia",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-6 leading-tight">
              Building things that make a real impact
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
              <p>
                I am an Informatics Engineering graduate of{" "}
                <span className="text-[#0F172A]">Institut Teknologi Sepuluh Nopember (ITS)</span>{" "}
                specializing in Artificial Intelligence, Machine Learning, and scalable data engineering.
              </p>
              <p>
                I have internship experience at several prestigious institutions including{" "}
                <span className="text-[#0F172A]">UBS Gold</span> as an AI Engineer,{" "}
                <span className="text-[#0F172A]">Indonesia Stock Exchange (BEI)</span> in Application Development,
                and <span className="text-[#0F172A]">Bank Indonesia</span> in the Innovation and Data Digitization Division.
              </p>
              <p>
                I am skilled in building end-to-end machine learning pipelines — from data preprocessing and
                model training to production deployment. I also held leadership roles across several
                student organizations during my time at ITS.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Awards</p>
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 text-sm text-blue-600">
                  <span>★</span>
                  Best Project — UBS Internship Batch
                </span>
                <span className="inline-flex items-center gap-2 text-sm text-blue-600">
                  <span>★</span>
                  Qur'an Design Application 2024 Finalist
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-5"
                >
                  <span className="text-3xl font-bold text-[#0F172A] block">{stat.value}</span>
                  <span className="text-slate-500 text-xs mt-1 block">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-6">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Education</p>
              <div className="flex flex-col gap-5">
                {education.map((edu) => (
                  <div key={edu.school} className="flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[#0F172A] text-sm font-semibold leading-snug">{edu.school}</span>
                      <span className="text-slate-500 text-xs whitespace-nowrap">{edu.period}</span>
                    </div>
                    <span className="text-blue-600 text-xs">{edu.major}</span>
                    {edu.gpa && <span className="text-slate-500 text-xs">{edu.gpa}</span>}
                    {edu.location && <span className="text-slate-500 text-xs">{edu.location}</span>}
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
