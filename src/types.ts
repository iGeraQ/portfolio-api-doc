export interface Project {
    id: number;
    name: string;
    type: string;
    endpoint_simulation: string;
    description: string;
    tech_stack: string[];
    repo_url: string;
}

export interface Profile {
    name: string;
    label: string;
    bio: string;
    location: string;
    avatarUrl: string;
    socials: {
        github: string;
        linkedin: string;
        email: string;
        cv_link: string;
    };
}

export interface TechItem {
    name: string;
    iconClass: string;
    color: string;
}

export interface Job {
    company: string;
    role: string;
    date_range: string;
    description: string;
}

export interface Education {
    institution: string;
    degree: string;
    date: string;
    description: string;
    images: string[];
    certificate_link?: string;
}

export interface PortfolioData {
    profile: Profile;
    tech_stack: TechItem[];
    work_experience: Job[];
    education: Education[];
    projects: Project[];
}
