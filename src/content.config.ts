import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const projects = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            url: z.url().optional(),
            icon: image().optional(),
            // Ascending; lower shows first.
            order: z.number(),
        }),
});

const jobs = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/jobs" }),
    schema: z.object({
        company: z.string(),
        years: z.string(),
        // Current position first; earlier ones are shown struck through.
        positions: z.array(z.string()).min(1),
        tags: z.array(z.string()).default([]),
        order: z.number(),
    }),
});

// Pinned GitHub repos, fetched at build time. Needs GITHUB_TOKEN; without it the section is skipped.
const repos = defineCollection({
    loader: async () => {
        const token = process.env.GITHUB_TOKEN;
        if (!token) {
            console.warn("GITHUB_TOKEN not set; skipping pinned repos");
            return [];
        }
        const res = await fetch("https://api.github.com/graphql", {
            method: "POST",
            headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({ query: pinnedReposQuery, variables: { login: githubUser } }),
        });
        if (!res.ok) {
            throw new Error(`GitHub API responded ${res.status}`);
        }
        const json = await res.json();
        const nodes: PinnedRepo[] = json.data.user.pinnedItems.nodes;
        return nodes.map((repo, order) => ({
            id: repo.nameWithOwner,
            name: repo.name,
            description: repo.description ?? undefined,
            url: repo.url,
            stars: repo.stargazerCount,
            order,
        }));
    },
    schema: z.object({
        name: z.string(),
        description: z.string().optional(),
        url: z.url(),
        stars: z.number(),
        order: z.number(),
    }),
});

const githubUser = "treetrum";

const pinnedReposQuery = `
    query ($login: String!) {
        user(login: $login) {
            pinnedItems(first: 6, types: REPOSITORY) {
                nodes {
                    ... on Repository {
                        nameWithOwner
                        name
                        description
                        url
                        stargazerCount
                    }
                }
            }
        }
    }
`;

interface PinnedRepo {
    nameWithOwner: string;
    name: string;
    description: string | null;
    url: string;
    stargazerCount: number;
}

export const collections = { projects, jobs, repos };
