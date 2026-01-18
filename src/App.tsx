import { useState } from 'react';
import portfolioDataRaw from './data/data_en.json';
import { Sidebar } from './components/Sidebar';
import { TechStack } from './components/TechStack';
import { ProjectCard } from './components/ProjectCard';
import { MethodBadge } from './components/MethodBadge';
import { CommandPalette } from './components/CommandPalette';
import { ResumeViewer } from './components/ResumeViewer';
import { PortfolioData } from './types';
import { MapPin, Github, Linkedin, FileText, Globe, Menu, Copy, Check } from 'lucide-react';

const portfolioData = portfolioDataRaw as PortfolioData;

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [view, setView] = useState<'home' | 'resume'>('home');
    const [contactMessage, setContactMessage] = useState("Let's build something amazing together!");
    const [emailCopied, setEmailCopied] = useState(false);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(portfolioData.profile.socials.email);
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
    };

    if (view === 'resume') {
        return <ResumeViewer data={portfolioData} onClose={() => setView('home')} />;
    }

    return (
        // 1. Outer Wrapper: Full screen desktop background
        <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center font-sans p-4 md:p-8">

            {/* 2. App Container (The Window): Constrained size, rounded, shadowed */}
            <div className="w-full max-w-7xl h-[90vh] md:h-[85vh] bg-slate-950 border border-slate-800 md:rounded-2xl shadow-2xl overflow-hidden flex relative selection:bg-emerald-500/30 selection:text-emerald-200">

                <Sidebar
                    data={portfolioData}
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    onResumeClick={() => setView('resume')}
                />

                {/* Mobile Menu Button - Absolute to the window container */}
                <div className="absolute top-4 right-4 z-40 md:hidden">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 bg-slate-900 border border-slate-700 rounded-md text-emerald-400 shadow-lg hover:bg-slate-800 transition-colors"
                        aria-label="Toggle Menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>

                {/* 3. Main Content: Internal scroll */}
                <main className="flex-1 h-full overflow-y-auto relative scroll-smooth [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-slate-950 [&::-webkit-scrollbar-thumb]:bg-slate-800 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-700">
                    <div className="max-w-4xl mx-auto p-8 md:p-12 lg:p-16">

                        {/* Command Palette */}
                        <section id="command-palette" className="mb-8">
                            <CommandPalette onNavigate={(id) => {
                                if (id === 'resume') {
                                    setView('resume');
                                } else {
                                    const element = document.getElementById(id);
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }} />
                        </section>

                        {/* Header / Introduction */}
                        <header className="mb-20 pt-2 border-b border-slate-800 pb-10" id="profile">
                            <div className="flex items-center gap-4 mb-6">
                                <MethodBadge method="GET" />
                                <span className="font-mono text-slate-500">/profile</span>
                            </div>

                            <div className="flex flex-col md:flex-row md:items-start gap-8">
                                <div className="hidden md:block shrink-0">
                                    <div className="relative group">
                                        <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-full blur-sm opacity-50"></div>
                                        <img
                                            src={portfolioData.profile.avatarUrl}
                                            alt={portfolioData.profile.name}
                                            className="relative w-40 h-40 lg:w-48 lg:h-48 rounded-full border-2 border-slate-800/50 shadow-2xl object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <div className="flex md:hidden items-center justify-center mb-6">
                                        <div className="relative">
                                            <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-full blur-sm opacity-50"></div>
                                            <img
                                                src={portfolioData.profile.avatarUrl}
                                                alt={portfolioData.profile.name}
                                                className="relative w-32 h-32 rounded-full border-2 border-slate-800/50 shadow-2xl object-cover"
                                            />
                                        </div>
                                    </div>

                                    <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight text-center md:text-left">
                                        {portfolioData.profile.name}
                                    </h1>

                                    <h2 className="text-xl md:text-2xl text-emerald-400 font-mono mb-6 text-center md:text-left">
                                        {portfolioData.profile.label}
                                    </h2>

                                    <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mb-8">
                                        {portfolioData.profile.bio}
                                    </p>

                                    <div className="flex flex-wrap gap-4 font-mono text-sm">
                                        <a href={portfolioData.profile.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                                            <Github size={16} />
                                            <span>GitHub</span>
                                        </a>
                                        <a href={portfolioData.profile.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                                            <Linkedin size={16} />
                                            <span>LinkedIn</span>
                                        </a>
                                    </div>

                                    <div className="mt-6">
                                        <button
                                            onClick={() => setView('resume')}
                                            className="group flex items-center gap-3 px-6 py-3 bg-emerald-500 text-slate-950 rounded-md font-bold font-mono text-sm hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300"
                                        >
                                            <FileText size={18} className="stroke-[2.5]" />
                                            <span>Access Resume.pdf</span>
                                            <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                                        </button>
                                    </div>

                                    <div className="mt-8 flex items-center gap-2 text-slate-500 text-sm font-mono">
                                        <MapPin size={14} />
                                        {portfolioData.profile.location}
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Skills Section */}
                        <section id="skills" className="mb-24 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-2">
                                <MethodBadge method="GET" />
                                <h2 className="text-2xl font-bold text-slate-100">/skills</h2>
                            </div>

                            <TechStack items={portfolioData.tech_stack} />
                        </section>

                        {/* Experience Section */}
                        <section id="experience" className="mb-24 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <MethodBadge method="GET" />
                                <h2 className="text-2xl font-bold text-slate-100">/experience</h2>
                            </div>

                            <div className="space-y-8">
                                {portfolioData.work_experience.map((job, idx) => (
                                    <div key={idx} className="relative pl-8 border-l border-slate-800">
                                        <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-700 ring-4 ring-slate-950"></div>
                                        <h3 className="text-xl text-slate-200 font-bold">{job.role}</h3>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-mono text-slate-500 mt-1 mb-3">
                                            <span className="text-emerald-400">@{job.company}</span>
                                            <span>•</span>
                                            <span>{job.date_range}</span>
                                        </div>
                                        <p className="text-slate-400 leading-relaxed max-w-2xl">
                                            {job.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education Section */}
                        <section id="education" className="mb-24 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <MethodBadge method="GET" className="text-purple-400 border-purple-400 bg-purple-900/20" />
                                <h2 className="text-2xl font-bold text-slate-100">/education</h2>
                            </div>

                            <div className="space-y-6">
                                {portfolioData.education.map((edu, idx) => (
                                    <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 hover:border-purple-500/30 transition-colors group">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg text-slate-200 font-bold group-hover:text-purple-400 transition-colors">
                                                    {edu.degree}
                                                </h3>
                                                <div className="text-slate-500 font-mono text-sm mt-1">
                                                    {edu.institution}
                                                </div>
                                            </div>
                                            <span className="text-xs font-mono text-slate-500 border border-slate-800 px-2 py-1 rounded bg-slate-950">
                                                {edu.date}
                                            </span>
                                        </div>

                                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                            {edu.description}
                                        </p>

                                        {edu.images && edu.images.length > 0 && (
                                            <div className="mb-4">
                                                <div className="text-xs font-mono text-purple-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                                                    <span>Attachments</span>
                                                    <span className="text-slate-600">({edu.images.length})</span>
                                                </div>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                    {edu.images.map((img, imgIdx) => (
                                                        <a
                                                            key={imgIdx}
                                                            href={img}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="block relative aspect-video rounded border border-slate-700 overflow-hidden group/image"
                                                        >
                                                            <img
                                                                src={img}
                                                                alt={`${edu.degree} attachment ${imgIdx + 1}`}
                                                                className="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-110"
                                                            />
                                                            <div className="absolute inset-0 bg-purple-500/0 group-hover/image:bg-purple-500/10 transition-colors" />
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {edu.certificate_link && (
                                            <a
                                                href={edu.certificate_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors"
                                            >
                                                <FileText size={14} />
                                                <span>View Certificate</span>
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Projects Section */}
                        <section id="projects" className="mb-24">
                            <div className="flex items-center gap-4 mb-12">
                                <MethodBadge method="GET" />
                                <h2 className="text-2xl font-bold text-slate-100">/projects</h2>
                            </div>

                            <div className="space-y-16">
                                {portfolioData.projects.map(project => (
                                    <ProjectCard key={project.id} project={project} />
                                ))}
                            </div>
                        </section>

                        {/* Contact Section */}
                        <section id="contact" className="mb-32 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <MethodBadge method="POST" />
                                <h2 className="text-2xl font-bold text-slate-100">/contact</h2>
                            </div>

                            <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 w-full">
                                <p className="text-slate-400 mb-6">
                                    Ready to collaborate or have a question? Send a POST request (or just an email).
                                </p>

                                <div className="font-mono text-sm space-y-6">
                                    {/* Message Input */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-emerald-400 text-xs uppercase tracking-wider font-bold">BODY / Message</label>
                                        <textarea
                                            value={contactMessage}
                                            onChange={(e) => setContactMessage(e.target.value)}
                                            className="bg-slate-950 p-4 rounded border border-slate-800 text-slate-300 w-full h-32 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all resize-none font-mono leading-relaxed"
                                        />
                                    </div>

                                    {/* Email Action */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-emerald-400 text-xs uppercase tracking-wider font-bold">Parameters / Contact</label>
                                        <div className="flex items-center gap-2">
                                            <div className="bg-slate-950 px-4 py-3 rounded border border-slate-800 text-slate-400 flex-1 truncate">
                                                {portfolioData.profile.socials.email}
                                            </div>
                                            <button
                                                onClick={handleCopyEmail}
                                                className="p-3 bg-slate-900 border border-slate-800 rounded text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                                                title="Copy Email"
                                            >
                                                {emailCopied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    <a
                                        href={`mailto:${portfolioData.profile.socials.email}?body=${encodeURIComponent(contactMessage)}`}
                                        className="inline-flex w-full items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded transition-colors mt-2"
                                    >
                                        <span>Send Request</span>
                                        <span className="text-emerald-200 text-xs bg-emerald-700/50 px-1.5 py-0.5 rounded">POST</span>
                                    </a>
                                </div>
                            </div>
                        </section>

                        <footer className="text-center text-slate-600 text-sm py-12 border-t border-slate-900">
                            <p className="flex items-center justify-center gap-2">
                                <Globe size={14} />
                                <span>Status: 200 OK</span>
                                <span>•</span>
                                <span>Latency: 24ms</span>
                            </p>
                            <p className="mt-2 text-xs">Built with React + Tailwind + Love</p>
                        </footer>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
