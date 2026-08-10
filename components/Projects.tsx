"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";

type Project = {
  title: string;
  /** Folder name under public/projects — drop a cover.png there to show a photo. */
  slug: string;
  description: string;
  role?: string;
  tags: string[];
  category: "AI/ML" | "Fullstack" | "DevOps" | "Game" | "Mobile" | "Competition";
  github?: string;
  demo?: string;
  /** Link text for `demo`. Defaults to "View Notebook". */
  demoLabel?: string;
  highlight?: boolean;
  /** Override the default /projects/<slug>/cover.png path. */
  image?: string;
};

const projects: Project[] = [
  // AI/ML
  {
    title: "Multi-Object Player Tracking — SoccerNet",
    slug: "multi-object-player-tracking",
    description:
      "Final thesis. Deep learning tracking pipeline for football players combining a fine-tuned YOLOX-M detector (mAP@50 94.6%) with Deep OC-SORT. Evaluated on 49 SoccerNet test sequences (78,750 frames, 1.28M boxes), reaching HOTA 63.60%, MOTA 87.33% and IDF1 73.35% — roughly 38% fewer ID switches than the OC-SORT baseline, and ahead of ByteTrack, DeepSORT, StrongSORT and FairMOT.",
    role: "Final Thesis — ICAICTA Paper Conference 2026",
    tags: ["Python", "PyTorch", "YOLOX", "Deep OC-SORT", "OSNet ReID", "TrackEval"],
    category: "AI/ML",
    highlight: true,
  },
  {
    title: "Speech Emotion Recognition",
    slug: "speech-emotion-recognition",
    description:
      "Reproduction and ablation study of CNN-LSTM and Attention-Enhanced CNN-BiLSTM architectures on the RAVDESS dataset (1,440 clips, 24 actors, 8 emotions). Ablation showed the self-attention block contributes ~10% accuracy, while AWGN augmentation cut the overfitting gap from 2.366 to 1.185. The reproduction gap against the published numbers pointed to probable data leakage in the original paper.",
    role: "Notebook & model implementation",
    tags: ["Python", "TensorFlow", "CNN-BiLSTM", "Attention", "Librosa", "Mel-Spectrogram"],
    category: "AI/ML",
    demo: "https://colab.research.google.com/drive/1GpS37ZYSFmpNS2-6x_2mLpyf-yM8c8vp?usp=drive_link",
  },
  {
    title: "Face Recognition — CASIA Dataset",
    slug: "face-recognition-casia",
    description:
      "Comparison of three approaches for large-scale face classification: a CNN trained from scratch (200 classes, 50.85% acc), ResNet-50 transfer learning (100 classes, 82.08% acc, F1 0.8229), and ArcFace with a ResNet-50 backbone producing 512-d embeddings (Top-1 50.08%, Top-5 72.22%, macro AUC 0.9557) visualised with t-SNE.",
    tags: ["Python", "TensorFlow", "PyTorch", "ResNet-50", "ArcFace", "t-SNE"],
    category: "AI/ML",
    demo: "https://colab.research.google.com/drive/1i43Y6UtLGd5-0OaFCEXczgpo6XTuolJc?usp=sharing",
  },
  {
    title: "Human Action Recognition — UCF-101",
    slug: "human-action-recognition",
    description:
      "Video action classifier over four exercise classes from UCF-101, fine-tuning a 3D-ResNet-18 (r3d_18) pretrained on Kinetics-400 on 16-frame clips. Ran a controlled comparison between a plain baseline and an optimised variant (deeper dropout head, AdamW with cosine annealing, aggressive spatial augmentation). Both reached 100% test accuracy — the finding was that Kinetics-400 features already saturate a task this small, so the extra regularisation bought no headroom and slightly raised test loss.",
    role: "Deep Learning coursework — model & evaluation",
    tags: ["Python", "PyTorch", "3D-ResNet-18", "UCF-101", "Transfer Learning", "Video Classification"],
    category: "AI/ML",
    demo: "https://colab.research.google.com/drive/1GpS37ZYSFmpNS2-6x_2mLpyf-yM8c8vp?usp=sharing",
  },
  {
    title: "Fraud Detection with Explainable AI",
    slug: "fraud-detection-xai",
    description:
      "Interactive Streamlit dashboard that flags fraudulent financial transactions with an XGBoost classifier trained on the PaySim synthetic transaction dataset. Every prediction ships with a SHAP force plot, so the decision is auditable — you can see exactly which features pushed a transaction toward \"fraud\" instead of trusting a black box.",
    role: "Dicoding Capstone Project — Team DB8-PG019",
    tags: ["Python", "XGBoost", "SHAP", "Streamlit", "scikit-learn", "Explainable AI"],
    category: "AI/ML",
    github: "https://github.com/stevanza/Dicoding_Capstone",
  },
  {
    title: "UBS Image Retrieval",
    slug: "ubs-image-retrieval",
    description:
      "Content-Based Image Retrieval (CBIR) system for luxury jewelry catalogs using the CLIP model (OpenAI). Dual-mode search engine that won Best Project Award at UBS internship.",
    role: "AI Engineer — Best Project Award, UBS Internship Batch 2025",
    tags: ["Python", "CLIP (OpenAI)", "CBIR", "Deep Learning", "Computer Vision"],
    category: "AI/ML",
    github: "https://github.com/stevanza/UBS_Image_Retrieval",
    demo: "https://www.canva.com/design/DAHAI--Q8lg/e9WGcMtFHe1-QDkCOuTSbA/edit",
    demoLabel: "View Demo",
    highlight: true,
  },
  {
    title: "Sentiment Analysis — Bank Indonesia",
    slug: "sentiment-analysis-bank-indonesia",
    description:
      "Sentiment analysis on the credibility of Bank Indonesia using social media data with a BERT model. Processed 100,000+ data points, achieving 60% model accuracy.",
    role: "Internship project — Bank Indonesia",
    tags: ["Python", "BERT", "Hugging Face", "NLP", "Tableau"],
    category: "AI/ML",
    demo: "https://canva.link/dtb5pzadjxzk4t1",
    demoLabel: "Bank Indonesia Sentiment Analysis Report",
  },
  {
    title: "Sentiment Analysis — Amazon Reviews",
    slug: "sentiment-analysis-amazon",
    description:
      "Sentiment analysis on Amazon clothing product reviews using Naive Bayes. Covers data preprocessing, feature extraction, and model evaluation.",
    tags: ["Python", "Naive Bayes", "NLTK", "scikit-learn", "NLP"],
    category: "AI/ML",
    demo: "https://colab.research.google.com/drive/1l1KFAwDmLtpRlTtUX7o5Fs5rTyxjeb_Z?usp=sharing",
  },
  {
    title: "Binary Classification — CRISPR Off-Target",
    slug: "crispr-off-target",
    description:
      "Binary classification of off-target activities in CRISPR gene editing using BERT, helping researchers identify risks in the gene editing process.",
    tags: ["Python", "BERT", "Deep Learning", "Bioinformatics", "Hugging Face"],
    category: "AI/ML",
    demo: "https://colab.research.google.com/drive/1JFl5UGMlS8674CNjm-NO2O4XS5oRE3MF?usp=sharing",
  },
  // DevOps
  {
    title: "DevSecOps CI/CD Pipeline — IDX",
    slug: "idx-cicd-pipeline",
    description:
      "End-to-end delivery pipeline for a containerised Express blog backend, built inside the Indonesia Stock Exchange corporate network. Push to Bitbucket triggers Jenkins to run tests, gate the build on SonarQube, publish the image to Nexus, and roll it out to Kubernetes. The quality gate passed with 0 bugs, 0 vulnerabilities and A ratings for reliability, security and maintainability, at ~1m44s per full run. Documented as the technical onboarding reference for the next intern cohort at the Application Development unit (PAPL).",
    role: "Application Development Intern — Indonesia Stock Exchange (IDX)",
    tags: ["Docker", "Kubernetes", "Jenkins", "SonarQube", "Nexus", "Bitbucket", "Express.js"],
    category: "DevOps",
    demo: "https://canva.link/u76g761d2gxu6uf",
    demoLabel: "IDX DevSecOps Documentation", 
    highlight: true,
  },
  // Fullstack
  {
    title: "My Outfit",
    slug: "my-outfit",
    description:
      "Interactive outfit-matching full-stack web app. Users can mix & match clothing items with smart recommendations. Built with Next.js frontend and Express.js backend.",
    tags: ["Next.js", "Express.js", "REST API", "UI/UX"],
    category: "Fullstack",
    github: "https://github.com/stevanza/MYOutfit-Frontend",
  },
  {
    title: "Goat News",
    slug: "goat-news",
    description:
      "Modern news publishing platform with authentication, article management, and responsive design. Built with Next.js, Tailwind CSS, and Clerk authentication.",
    tags: ["Next.js", "Tailwind CSS", "Clerk", "TypeScript"],
    category: "Fullstack",
    github: "https://github.com/stevanza/Goat-News",
  },
  {
    title: "Chatarsis Empire",
    slug: "chatarsis-empire",
    description:
      "Online clothing shop with complete product browsing and checkout features. Vue.js frontend with an Express.js backend and REST API.",
    tags: ["Vue.js", "Express.js", "Node.js", "REST API"],
    category: "Fullstack",
    github: "https://github.com/gayubrw/catharsis_empire",
  },
  {
    title: "Gian Motor's",
    slug: "gian-motors",
    description:
      "Complete web system for managing a motorcycle repair shop — service records, parts inventory, and customer management. Built with Laravel.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    category: "Fullstack",
    github: "https://github.com/stevanza/tugas-individu-stevanza",
  },
  // Competition
  {
    title: "Karma Quest",
    slug: "karma-quest",
    description:
      "Gamification platform that redirects online-gambling addiction in teenagers into productive habits. Features a 3D Guardian avatar built with React Three Fiber, a Karma Points economy with an Armory inventory, and Social Consensus Verification — peer-to-peer validation of before/after proof photos. Submitted as a functional prototype to Bank Indonesia Digdaya Hackathon 2026.",
    role: "Team Leader — Bank Indonesia Digdaya Hackathon 2026",
    tags: ["Next.js", "React Three Fiber", "Node.js", "Express", "MongoDB", "Gamification"],
    category: "Competition",
    github: "https://github.com/stevanza/karma_quest",
    highlight: true,
  },
  {
    title: "COPPA Violation Prediction",
    slug: "coppa-violation-prediction",
    description:
      "Predicting apps at risk of violating COPPA regulations using binary classification with Random Forest, with feature engineering from app metadata. Reached 83% accuracy and placed 130th on the competition leaderboard.",
    role: "Team Leader - Findit Hackathon 2025",
    tags: ["Python", "Random Forest", "scikit-learn", "Feature Engineering"],
    category: "Competition",
    demo: "https://colab.research.google.com/drive/1FGpIR3XZlQoj0zxS_1s-w0jP8TX_-F3w?usp=sharing",
  },
  {
    title: "NodeWatch",
    slug: "nodewatch",
    description:
      "AI-based security intelligence platform designed to combat digital financial crime. Features real-time monitoring, anomaly detection, and blockchain transaction auditing.",
    role: "Product Developer — Bank Indonesia Digdaya Hackathon 2025",
    tags: ["AI", "Fintech", "Backend", "Security", "Node.js"],
    category: "Competition",
    github: "https://github.com/stevanza/nodewatch",
    demo: "https://www.canva.com/design/DAGuDA-mUh4/03pZxAWeE1HIBPf0uh8vRQ/edit?ui=eyJEIjp7IlAiOnsiQiI6ZmFsc2V9fX0",
    demoLabel: "View Pitch Deck",
    highlight: true,
  },
  // Game
  {
    title: "FPS Unity",
    slug: "fps-game",
    description:
      "3D First-Person Shooter game with complete environments and interactive gameplay. Game logic programmer and environment designer on this group project.",
    role: "Game logic programmer & environment designer",
    tags: ["Unity", "C#", "3D", "Game Design"],
    category: "Game",
    github: "https://github.com/stevanza/FPS-Unity",
  },
  {
    title: "Run Fikar",
    slug: "run-fikar",
    description:
      "Temple Run–inspired 3D endless runner game built entirely in the browser using Three.js. Features procedurally generated track segments and obstacle spawning.",
    tags: ["Three.js", "JavaScript", "3D", "WebGL"],
    category: "Game",
    github: "https://github.com/stevanza/three.js",
  },
  // Mobile
  {
    title: "SmartWaste (Cohia Detection)",
    slug: "smartwaste",
    description:
      "Android app that sorts waste in real time from the camera. Built a custom object-detection model on Roboflow across 3 classes (Organik, Anorganik, B3) from a 625-image dataset refined over 9 versions, reaching mAP@50 95.1% with 99.3% precision and 90.5% recall, then integrated it into the native Android interface.",
    role: "Full-stack developer & model integrator",
    tags: ["Android Studio", "Kotlin", "Roboflow", "Object Detection", "Computer Vision"],
    category: "Mobile",
    github: "https://github.com/stevanza/SmartWaste",
    demo: "https://universe.roboflow.com/cohia/cohia",
    demoLabel: "Roboflow Model",
  },
];

const categories = ["All", "AI/ML", "Fullstack", "DevOps", "Competition", "Game", "Mobile"] as const;
type FilterCategory = (typeof categories)[number];

const categoryColors: Record<string, string> = {
  "AI/ML":       "bg-sky-50 border-sky-200 text-sky-700",
  "Fullstack":   "bg-emerald-50 border-emerald-200 text-emerald-700",
  "DevOps":      "bg-teal-50 border-teal-200 text-teal-700",
  "Competition": "bg-blue-50 border-blue-200 text-blue-700",
  "Game":        "bg-purple-50 border-purple-200 text-purple-700",
  "Mobile":      "bg-rose-50 border-rose-200 text-rose-700",
};

/**
 * Cover image for a card. Drop a cover.png into public/projects/<slug>/ and it
 * shows up here — until then the card renders without an image instead of a
 * broken one.
 */
function ProjectCover({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  const src = project.image ?? `/projects/${project.slug}/cover.png`;

  if (failed) return null;

  return (
    <div className="-mx-6 -mt-6 mb-1 aspect-video overflow-hidden rounded-t-xl border-b border-[#E2E8F0] bg-[#F1F5F9]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={project.title}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<FilterCategory>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-blue-600 text-sm font-medium uppercase tracking-widest mb-4">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
            Things I've built
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                active === cat
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-[#E2E8F0] text-slate-600 hover:text-[#0F172A] hover:border-[#CBD5E1]"
              }`}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-60">
                {cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <div
              key={project.title}
              className={`group border rounded-xl p-6 flex flex-col gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10 hover:border-[#CBD5E1] ${
                project.highlight
                  ? "border-blue-300 bg-blue-50/60 hover:bg-blue-50"
                  : "border-[#E2E8F0] bg-[#F8F9FA] hover:bg-white"
              }`}
            >
              <ProjectCover project={project} />

              {/* Category + highlight badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${
                    categoryColors[project.category]
                  }`}
                >
                  {project.category}
                </span>
                {project.highlight && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full border bg-blue-600 border-blue-600 text-white font-medium">
                    ★ Featured
                  </span>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-[#0F172A] group-hover:text-blue-700 transition-colors mb-1.5 font-semibold text-base leading-snug">
                  {project.title}
                </h3>
                {project.role && (
                  <p className="text-blue-600 text-xs mb-2">{project.role}</p>
                )}
                <p className="text-slate-600 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs bg-[#F1F5F9] border border-[#E2E8F0] text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(project.github || project.demo) && (
                <div className="flex items-center gap-3 pt-1 border-t border-[#E2E8F0]">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-slate-500 hover:text-[#0F172A] text-xs transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-slate-500 hover:text-[#0F172A] text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {project.demoLabel ?? "View Notebook"}
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
