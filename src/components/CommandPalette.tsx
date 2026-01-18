import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ArrowRight, Command, AlertTriangle } from 'lucide-react';

interface CommandPaletteProps {
    onNavigate: (sectionId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = () => {
    const [placeholder, setPlaceholder] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

    // Typewriter effect state
    const textIndex = useRef(0);
    const charIndex = useRef(0);
    const isDeleting = useRef(false);
    const typeTimeout = useRef<number | null>(null);

    const prompts = [
        '> sudo run chaos_mode',
        '> npm run build --minimal',
        '> docker-compose up neon',
        '> git reset --hard'
    ];

    const commands = [
        { id: 'chaos', label: 'sudo run chaos_mode', desc: 'Trigger System Compromised State', icon: '💀' },
        { id: 'minimal', label: 'npm run build --minimal', desc: 'Trigger Brutalist Grayscale', icon: '📐' },
        { id: 'neon', label: 'docker-compose up neon', desc: 'Trigger Cyberpunk High-Contrast', icon: '🔋' },
        { id: 'reset', label: 'git reset --hard', desc: 'Revert to Default Theme', icon: '🔄' },
    ];

    // Toast Helper
    const showToast = (message: string) => {
        setToast({ message, visible: true });
        setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000);
    };

    // Theme Logic
    const executeCommand = (id: string) => {
        const body = document.body;
        // Reset all
        body.classList.remove('theme-chaos', 'theme-minimal', 'theme-neon');

        switch (id) {
            case 'chaos':
                body.classList.add('theme-chaos');
                showToast('⚠️ System Compromised: Chaos Mode Activated');
                break;
            case 'minimal':
                body.classList.add('theme-minimal');
                showToast('⬜ Minimalist Build Complete');
                break;
            case 'neon':
                body.classList.add('theme-neon');
                showToast('🔋 Cyberpunk Core Online');
                break;
            case 'reset':
                showToast('🔄 System Restored to Factory Settings');
                break;
        }

        setInputValue('');
        setIsFocused(false);
    };

    useEffect(() => {
        if (isFocused) {
            setPlaceholder('Execute system command...');
            if (typeTimeout.current) window.clearTimeout(typeTimeout.current);
            return;
        }

        const type = () => {
            const currentPrompt = prompts[textIndex.current];

            if (isDeleting.current) {
                setPlaceholder(currentPrompt.substring(0, charIndex.current - 1));
                charIndex.current--;
            } else {
                setPlaceholder(currentPrompt.substring(0, charIndex.current + 1));
                charIndex.current++;
            }

            let typeSpeed = 100;

            if (isDeleting.current) {
                typeSpeed /= 2;
            }

            if (!isDeleting.current && charIndex.current === currentPrompt.length) {
                isDeleting.current = true;
                typeSpeed = 2000;
            } else if (isDeleting.current && charIndex.current === 0) {
                isDeleting.current = false;
                textIndex.current = (textIndex.current + 1) % prompts.length;
                typeSpeed = 500;
            }

            typeTimeout.current = window.setTimeout(type, typeSpeed);
        };

        type();

        return () => {
            if (typeTimeout.current) window.clearTimeout(typeTimeout.current);
        };
    }, [isFocused]);

    const filteredCommands = commands.filter(c =>
        c.label.toLowerCase().includes(inputValue.toLowerCase())
    );

    return (
        <div className="relative w-full max-w-2xl mx-auto mb-12">
            <div className={`
                relative flex items-center gap-3 px-4 py-3 
                bg-slate-900/80 backdrop-blur-md 
                border border-slate-700/50 rounded-xl
                transition-all duration-300
                ${isFocused ? 'ring-2 ring-purple-500/50 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] scale-[1.02]' : 'hover:border-slate-600'}
            `}>
                <Terminal className={`w-5 h-5 ${isFocused ? 'text-purple-400' : 'text-slate-500'} transition-colors`} />

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                    placeholder={placeholder}
                    className="w-full bg-transparent border-none outline-none font-mono text-sm text-slate-200 placeholder-slate-500"
                />

                <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 font-mono border border-slate-800 rounded px-2 py-1 bg-slate-950">
                    <Command size={12} />
                    <span>K</span>
                </div>
            </div>

            {/* Dropdown Results */}
            {isFocused && (
                <div className="absolute top-full left-0 w-full mt-2 bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <ul className="py-2">
                        <li className="px-3 py-1 text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">
                            System Overrides
                        </li>
                        {filteredCommands.map((cmd) => (
                            <li key={cmd.id}>
                                <button
                                    onClick={() => executeCommand(cmd.id)}
                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-purple-500/10 group transition-colors text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-xl">{cmd.icon}</span>
                                        <div>
                                            <div className="text-slate-200 font-medium text-sm group-hover:text-purple-400 transition-colors font-mono">
                                                {cmd.label}
                                            </div>
                                            <div className="text-slate-500 text-xs">
                                                {cmd.desc}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowRight size={16} className="text-slate-600 group-hover:text-purple-400 -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Toast Notification */}
            {toast.visible && (
                <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-bottom-5 duration-300">
                    <div className="flex items-center gap-3 bg-slate-950 border border-slate-700 text-slate-200 px-4 py-3 rounded-lg shadow-2xl">
                        <AlertTriangle size={18} className="text-yellow-400" />
                        <span className="font-mono text-sm font-bold">{toast.message}</span>
                    </div>
                </div>
            )}
        </div>
    );
};
