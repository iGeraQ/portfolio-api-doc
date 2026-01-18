import { Project } from '../types';

import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {


    return (
        <div id={`project-${project.id}`} className="mb-12 scroll-mt-24 group">


            <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden grid md:grid-cols-2">
                {/* Left Column: Context/Narrative */}
                <div className="p-8 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-800 relative">
                    <div className="absolute top-0 left-0 w-full md:w-1 h-1 md:h-full bg-gradient-to-r md:bg-gradient-to-b from-blue-500 to-emerald-500 opacity-50" />

                    <div className="mb-6">
                        <h3 className="text-2xl font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                            {project.name}
                        </h3>
                        <div className="text-sm font-mono text-slate-500 uppercase tracking-wider">
                            {project.type}
                        </div>
                    </div>

                    <p className="text-slate-400 leading-relaxed font-sans">
                        {project.description}
                    </p>
                </div>

                {/* Right Column: Code/Terminal */}
                <div className="bg-slate-950 p-6 flex flex-col font-mono text-sm relative">
                    {/* Simulated Browser/Terminal Header */}
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-800/50 pb-4">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                        </div>
                        <div className="ml-2 text-xs text-slate-600 truncate flex-1 text-center">
                            api/v1/{project.name.toLowerCase().replace(/\s+/g, '-')}
                        </div>
                    </div>

                    <div className="space-y-6 flex-1">
                        {/* Endpoint Simulation */}


                        {/* Tech Stack */}
                        <div>
                            <div className="text-xs text-slate-500 mb-2 uppercase tracking-wide">Stack</div>
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-2 py-1 rounded bg-slate-900 text-[10px] text-emerald-400 border border-slate-800"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 pt-4 border-t border-slate-800/50 flex justify-end">
                        <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 rounded text-emerald-400 hover:text-emerald-300 transition-all font-bold text-xs group/link"
                        >
                            <span>View Source</span>
                            <ExternalLink size={12} className="group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
