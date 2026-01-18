import { useState } from 'react';
import { Download, Copy, Send, FileText, Code, Check } from 'lucide-react';
import { PortfolioData } from '../types';

interface ResumeViewerProps {
    data: PortfolioData;
    onClose: () => void;
}

export const ResumeViewer = ({ data, onClose }: ResumeViewerProps) => {
    const [viewMode, setViewMode] = useState<'pdf' | 'json'>('pdf');
    const [copied, setCopied] = useState(false);

    // Dummy JSON subset for the "Raw" view
    const resumeJson = {
        name: data.profile.name,
        role: "Backend Developer",
        stack: data.tech_stack.map(t => t.name),
        experience: data.work_experience.map(w => ({
            role: w.role,
            company: w.company,
            years: w.date_range
        })),
        contact: {
            email: data.profile.socials.email,
            github: data.profile.socials.github
        },
        status: "Open to Work"
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(JSON.stringify(resumeJson, null, 2));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col font-mono text-sm">
            {/* 1. Header / Toolbar */}
            <div className="h-14 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-4 shrink-0">
                {/* Left: Breadcrumbs & Status */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                        <span className="text-lg">←</span>
                        <span className="font-bold">root</span>
                    </button>
                    <span className="text-slate-600">/</span>
                    <span className="text-slate-400">users</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-slate-400">admin</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-emerald-400 flex items-center gap-2">
                        <FileText size={14} />
                        resume.{viewMode === 'pdf' ? 'pdf' : 'json'}
                    </span>

                    <span className="hidden md:inline-block ml-4 text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
                        Read-Only
                    </span>
                </div>

                {/* Right: Actions & Toggle */}
                <div className="flex items-center gap-6">
                    {/* View Mode Toggle */}
                    <div className="flex bg-slate-950 rounded-lg p-1 border border-slate-800">
                        <button
                            onClick={() => setViewMode('pdf')}
                            className={`px-3 py-1 rounded-md flex items-center gap-2 transition-all ${viewMode === 'pdf'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            <FileText size={14} />
                            <span>PDF</span>
                        </button>
                        <button
                            onClick={() => setViewMode('json')}
                            className={`px-3 py-1 rounded-md flex items-center gap-2 transition-all ${viewMode === 'json'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'text-slate-500 hover:text-slate-300'
                                }`}
                        >
                            <Code size={14} />
                            <span>JSON</span>
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
                        <a
                            href={data.profile.socials.cv_link}
                            download
                            className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded transition-colors"
                            title="Download PDF"
                        >
                            <Download size={18} />
                        </a>
                        <button
                            onClick={handleCopy}
                            className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded transition-colors relative"
                            title="Copy JSON"
                        >
                            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                        </button>
                        <a
                            href={`mailto:${data.profile.socials.email}`}
                            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded text-xs font-bold transition-colors ml-2"
                        >
                            <Send size={14} />
                            <span>POST /hire</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* 2. Main Content Area */}
            <div className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col">
                {/* Tab Bar Metaphor */}
                <div className="flex bg-slate-900/50 border-b border-slate-800">
                    <div className={`px-4 py-2 border-r border-slate-800 text-xs flex items-center gap-2 border-t-2 ${viewMode === 'pdf' ? 'border-t-emerald-500 bg-slate-900 text-emerald-400' : 'border-t-transparent text-slate-500'}`}>
                        <FileText size={12} />
                        resume.pdf
                    </div>
                    <div className={`px-4 py-2 border-r border-slate-800 text-xs flex items-center gap-2 border-t-2 ${viewMode === 'json' ? 'border-t-emerald-500 bg-slate-900 text-emerald-400' : 'border-t-transparent text-slate-500'}`}>
                        <Code size={12} />
                        resume.json
                    </div>
                </div>

                <div className="flex-1 relative overflow-auto custom-scrollbar">
                    {viewMode === 'pdf' ? (
                        <div className="w-full h-full flex items-center justify-center bg-slate-900/30">
                            <iframe
                                src={data.profile.socials.cv_link}
                                style={{ width: '100%', height: 'calc(100vh - 100px)' }}
                                className="shadow-2xl border-x border-slate-700 bg-white"
                                title="Resume PDF"
                            >
                                <div className="text-slate-400 p-8 text-center">
                                    <p className="mb-4">Your browser cannot visualize the PDF.</p>
                                    <a
                                        href={data.profile.socials.cv_link}
                                        className="text-emerald-400 hover:text-emerald-300 underline"
                                        download
                                    >
                                        Download it here
                                    </a>
                                </div>
                            </iframe>
                        </div>
                    ) : (
                        <div className="p-8 max-w-4xl mx-auto w-full">
                            <pre className="text-sm leading-relaxed overflow-x-auto">
                                <code className="block text-slate-300 font-mono">
                                    <span className="text-purple-400">{`{`}</span>
                                    {`\n`}
                                    {Object.entries(resumeJson).map(([key, value], idx, arr) => (
                                        <div key={key} className="pl-4">
                                            <span className="text-blue-400">"{key}"</span>
                                            <span className="text-slate-400">: </span>
                                            {typeof value === 'string' ? (
                                                <span className="text-amber-200">"{value}"</span>
                                            ) : Array.isArray(value) ? (
                                                <span>
                                                    <span className="text-slate-400">[</span>
                                                    {typeof value[0] === 'string' ? (
                                                        // Simple string array
                                                        <span className="text-amber-200">
                                                            {value.map(v => `"${v}"`).join(', ')}
                                                        </span>
                                                    ) : (
                                                        // Object array (experience)
                                                        <span className="block pl-4">
                                                            {value.map((item: any, i: number) => (
                                                                <div key={i} className="my-1">
                                                                    <span className="text-purple-400">{`{`}</span>{" "}
                                                                    {Object.entries(item).map(([k, v], ki, karr) => (
                                                                        <span key={k}>
                                                                            <span className="text-blue-400">"{k}"</span>: <span className="text-amber-200">"{v as string}"</span>{ki < karr.length - 1 ? ', ' : ''}
                                                                        </span>
                                                                    ))}
                                                                    {" "}<span className="text-purple-400">{`}`}</span>{i < value.length - 1 ? ',' : ''}
                                                                </div>
                                                            ))}
                                                        </span>
                                                    )}
                                                    <span className="text-slate-400">]</span>
                                                </span>
                                            ) : (
                                                // Nested object (contact)
                                                <span>
                                                    <span className="text-purple-400">{`{`}</span>
                                                    <div className="pl-4">
                                                        {Object.entries(value).map(([k, v]: [string, any], ki, karr) => (
                                                            <div key={k}>
                                                                <span className="text-blue-400">"{k}"</span>: <span className="text-amber-200">"{v}"</span>{ki < karr.length - 1 ? ',' : ''}
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <span className="text-purple-400">{`}`}</span>
                                                </span>
                                            )}
                                            {idx < arr.length - 1 ? <span className="text-slate-400">,</span> : ''}
                                        </div>
                                    ))}
                                    <span className="text-purple-400">{`}`}</span>
                                </code>
                            </pre>
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Footer / Status Bar */}
            <div className="h-6 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-4 text-xs text-slate-500 shrink-0 select-none">
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 hover:text-slate-300 cursor-pointer">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        Ready
                    </span>
                    <span>main*</span>
                </div>
                <div className="flex items-center gap-4">
                    <span>Ln {viewMode === 'json' ? '125' : '1'}, Col 1</span>
                    <span>UTF-8</span>
                    <span>{viewMode === 'pdf' ? 'PDF' : 'JSON'}</span>
                    <span className="hover:text-slate-300 cursor-pointer">Prettier</span>
                </div>
            </div>
        </div>
    );
};
