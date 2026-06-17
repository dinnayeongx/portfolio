export type Project = {
    title: string;
    year: string;
    description: string;

    stack: string[];

    heroImage: string;

    contributions: {
        title: string;
        description: string;
    }[];

    gallery: string[];

    links: {
        live?: string;
        github?: string;
        figma?: string;
    };
};