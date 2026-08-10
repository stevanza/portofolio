const skillGroups = [
  {
    category: "AI / Machine Learning",
    skills: [
      "Python", "Pandas", "NumPy", "scikit-learn",
      "BERT", "Hugging Face", "Deep Learning", "NLP",
      "Recommender Systems", "Random Forest", "CLIP (OpenAI)",
    ],
  },
  {
    category: "Data & Analytics",
    skills: [
      "Data Preprocessing", "Web Scraping", "Sentiment Analysis",
      "NLTK", "SpaCy", "Matplotlib", "Seaborn", "Tableau", "SQL",
    ],
  },
  {
    category: "Web & Mobile",
    skills: [
      "JavaScript", "HTML", "CSS",
      "Next.js", "React.js", "Vue.js", "Node.js", "Express",
      "Laravel", "Android (Kotlin/Java)",
    ],
  },
  {
    category: "Tools & Infrastructure",
    skills: [
      "Git", "GitHub", "Roboflow", "Android Studio",
      "Jupyter Notebook", "ML OPS (Research)", "OOP",
    ],
  },
];

const softSkills = [
  "Communication", "Collaboration", "Adaptability",
  "Problem-Solving", "Critical Thinking", "Willingness to Learn",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14">
          <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
            Technologies I work with
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-6"
            >
              <h3 className="text-slate-700 font-semibold mb-4 text-sm uppercase tracking-wide">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] text-slate-700 text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 border border-[#E2E8F0] bg-[#F8F9FA] rounded-xl p-6">
          <h3 className="text-slate-700 font-semibold mb-4 text-sm uppercase tracking-wide">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
