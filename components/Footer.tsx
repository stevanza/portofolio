export default function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Stevanza Gian Maheswara. All rights reserved.
        </p>
        <p className="text-slate-500 text-sm">
          Built with{" "}
          <span className="text-slate-600">Next.js</span> &{" "}
          <span className="text-slate-600">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
