

interface MethodBadgeProps {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | string;
    className?: string;
}

export const MethodBadge: React.FC<MethodBadgeProps> = ({ method, className = '' }) => {
    const getColor = (m: string) => {
        if (className.includes('bg-purple')) return ''; // Allow override via className if needed, or just let className take precedence?
        // Better:
        switch (m.toUpperCase()) {
            case 'GET': return 'text-blue-400 border-blue-400 bg-blue-900/20';
            case 'POST': return 'text-emerald-400 border-emerald-400 bg-emerald-900/20';
            case 'PUT': return 'text-amber-400 border-amber-400 bg-amber-900/20';
            case 'DELETE': return 'text-red-400 border-red-400 bg-red-900/20';
            case 'PURPLE': return 'text-purple-400 border-purple-400 bg-purple-900/20'; // Added for specific usage
            default: return 'text-slate-400 border-slate-400 bg-slate-900/20';
        }
    };

    return (
        <span className={`font-mono text-xs font-bold px-2 py-0.5 border rounded ${getColor(method)} ${className}`}>
            {method.toUpperCase()}
        </span>
    );
};
