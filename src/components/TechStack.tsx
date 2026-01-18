import { TechItem } from '../types';

interface TechStackProps {
    items: TechItem[];
}

export const TechStack = ({ items }: TechStackProps) => {
    return (
        <div className="w-full font-mono text-sm">
            {/* Header / JSON Key Metaphor */}
            <div className="flex items-center gap-2 mb-6 text-slate-500">
                <span className="text-purple-400">"dependencies"</span>: <span className="text-slate-400">[</span>
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pl-2 md:pl-8 pt-4">
                {items.map((tech) => (
                    <div
                        key={tech.name}
                        className="group relative flex items-center gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-md transition-all duration-300 hover:bg-slate-900 hover:border-opacity-50 cursor-default select-none outline-none"
                        style={{
                            // We use CSS variables for dynamic hover colors to keep Tailwind clean
                            // but actually, inline styles for dynamic hover colors is the most robust way 
                            // to handle arbitrary hex values without generating thousands of tw classes.
                            ['--hover-color' as any]: tech.color,
                        }}
                    >
                        {/* Icon: Monochrome by default, color on group-hover */}
                        <i
                            className={`${tech.iconClass} text-2xl text-slate-500 transition-colors duration-300 group-hover:text-[var(--hover-color)]`}
                        />

                        {/* Text: Scales slightly? Maybe just color shift. */}
                        <span className="min-w-0 flex-1 whitespace-normal break-words text-slate-400 transition-colors duration-300 group-hover:text-slate-200">
                            {tech.name}
                        </span>

                        {/* Glow Effect (Pseudo-element or shadow) */}
                        {/* We can use box-shadow via style for the specific color glow */}
                        <div
                            className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                boxShadow: `0 0 15px -5px ${tech.color}40`, // 40 is hex opacity ~25%
                                border: `1px solid ${tech.color}40`
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Closing Bracket */}
            <div className="mt-6 text-slate-400">
                ]
            </div>

            <style>{`
                /* Optional: Check if any specific overrides are needed */
            `}</style>
        </div>
    );
};
