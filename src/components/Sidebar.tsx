import React from 'react';
import { PortfolioData } from '../types';
import { Terminal, X, FileText } from 'lucide-react';

interface SidebarProps {
    data: PortfolioData;
    isOpen: boolean;
    onClose: () => void;
    onResumeClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ data, isOpen, onClose, onResumeClick }) => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            onClose(); // Close sidebar on mobile on selection
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={onClose}
                />
            )}

            <div className={`
                fixed md:relative top-0 left-0 h-screen md:h-full bg-slate-950 border-r border-slate-800 z-50 transition-transform duration-300 w-72 overflow-y-auto flex-shrink-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
            `}>
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-emerald-400">
                        <Terminal size={20} />
                        <span className="font-bold tracking-wider">API DOCS</span>
                    </div>
                    <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="px-6 pb-2">
                    <div className="flex items-center gap-4 mt-4">
                        <img
                            src={data.profile.avatarUrl}
                            alt={data.profile.name}
                            className="w-12 h-12 rounded-full border border-slate-700 shadow-sm"
                        />
                        <div>
                            <h1 className="text-slate-100 font-bold text-sm leading-tight">{data.profile.name}</h1>
                            <p className="text-slate-500 text-[10px] font-mono mt-0.5">v1.0.0</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-6">
                    <div>
                        <h2 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 px-2">
                            General
                        </h2>
                        <ul className="space-y-1">
                            <li>
                                <button
                                    onClick={() => {
                                        onResumeClick();
                                        onClose();
                                    }}
                                    className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                                >
                                    <FileText size={16} className="text-purple-400 scale-75" />
                                    <span className="font-mono text-xs">resume.pdf</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('profile')}
                                    className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                                >
                                    <span className="text-emerald-500 font-mono font-bold">{`>`}</span>
                                    <span className="font-mono text-xs">profile</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('skills')}
                                    className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                                >
                                    <span className="text-emerald-500 font-mono font-bold">{`>`}</span>
                                    <span className="font-mono text-xs">skills</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('experience')}
                                    className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                                >
                                    <span className="text-emerald-500 font-mono font-bold">{`>`}</span>
                                    <span className="font-mono text-xs">experience</span>
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('education')}
                                    className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                                >
                                    <span className="text-purple-400 font-mono font-bold">{`>`}</span>
                                    <span className="font-mono text-xs">education</span>
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 px-2">
                            Projects
                        </h2>
                        <ul className="space-y-1">
                            {data.projects.map((project) => (
                                <li key={project.id}>
                                    <button
                                        onClick={() => scrollToSection(`project-${project.id}`)}
                                        className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2 group"
                                    >
                                        <div className="flex-shrink-0">
                                            <span className="text-blue-400 font-mono font-bold">{`>`}</span>
                                        </div>
                                        <span className="font-mono text-xs truncate group-hover:text-emerald-300">
                                            {project.name.toLowerCase().replace(/\s+/g, '-')}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-800">
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="w-full text-left px-2 py-1.5 text-sm text-slate-400 hover:text-emerald-400 hover:bg-slate-900 rounded transition-colors flex items-center gap-2"
                        >
                            <span className="text-emerald-500 font-mono font-bold">{`>`}</span>
                            <span className="font-mono text-xs">contact</span>
                        </button>
                    </div>
                </nav>
            </div>
        </>
    );
};
