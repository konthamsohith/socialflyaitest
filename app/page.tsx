import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Welcome to <span className="text-primary">SocialFly AI</span>
          </h1>
          <p className="text-xl text-slate-600">
            Your intelligent social media management platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/dashboard"
            className="group p-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border-2 border-primary/20 hover:border-primary transition-all hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="material-icons text-primary text-3xl">dashboard</span>
              <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
            </div>
            <p className="text-slate-600">
              View your account health, trending topics, and AI-powered insights
            </p>
          </Link>

          <Link
            href="/dashboard?modal=create-post"
            className="group p-8 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="material-icons text-blue-600 text-3xl">+</span>
              <h2 className="text-2xl font-bold text-slate-900">Create Post</h2>
            </div>
            <p className="text-slate-600">
              Create and schedule posts across all your social media platforms
            </p>
          </Link>

          <Link
            href="/connections"
            className="group p-8 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl border-2 border-emerald-200 hover:border-emerald-400 transition-all hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="material-icons text-emerald-600 text-3xl">link</span>
              <h2 className="text-2xl font-bold text-slate-900">Manage Connections</h2>
            </div>
            <p className="text-slate-600">
              Connect and manage your social media accounts securely
            </p>
          </Link>

          <Link
            href="/suggestions"
            className="group p-8 bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-xl border-2 border-amber-200 hover:border-amber-400 transition-all hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="material-icons text-amber-600 text-3xl">lightbulb</span>
              <h2 className="text-2xl font-bold text-slate-900">View Suggestions</h2>
            </div>
            <p className="text-slate-600">
              Explore AI-generated content ideas and recommendations
            </p>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}
