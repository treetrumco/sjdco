export const siteUrl = "https://www.sjd.co";
export const siteTitle = "Sam Davis - Software Engineer";
export const siteDescription =
    "Software engineer in Sydney, Australia, building apps and open source tools";

export const profile = {
    name: "Sam Davis",
    subtitle: "Sydney based software engineer",
};

// Which home page sections are shown. Jobs and skills are for when job hunting; off otherwise.
export const features = {
    projects: true,
    repos: true,
    jobs: false,
    skills: false,
};

export const skills: { category: string; content: string }[] = [
    {
        category: "Languages",
        content: "HTML, CSS, JavaScript/TypeScript, Flow, Java, Kotlin, PHP, Swift",
    },
    {
        category: "Frameworks",
        content:
            "React, React Native, Webpack, Parcel, Node/NPM, NextJS, Jest, Enzyme, React Testing Library, Cypress, Graphql (Apollo & Relay), Styled Components, Tailwind, Spring, Gradle, WordPress, SwiftUI",
    },
    {
        category: "Development tooling",
        content:
            "Git (Github & BitBucket), unit and integration testing, visual regression testing, AWS, Docker, CI/CD (Bitbucket pipelines & Github actions)",
    },
    {
        category: "Design tooling",
        content: "Figma, Adobe Creative Suite, Sketch",
    },
];
