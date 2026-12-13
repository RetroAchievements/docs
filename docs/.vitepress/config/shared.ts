import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { type HeadConfig, type SiteConfig, defineConfig } from "vitepress";

export const shared = defineConfig({
  // Metadata
  title: "RetroAchievements",
  titleTemplate: ":title | RetroAchievements Docs",
  cleanUrls: true,
  buildEnd: failOnHtmlLinks,

  // SEO
  head: getHeadTags(),

  // Sitemap
  lastUpdated: true,
  sitemap: {
    hostname: "https://docs.retroachievements.org",
  },
  metaChunk: true,

  // Theme and Navigation
  appearance: "dark",
  themeConfig: {
    logo: "/logo.webp",

    outline: {
      level: [2, 4],
    },

    // It's okay for these keys to be publicly exposed.
    // As reference, see the official VitePress docs config: https://github.com/vuejs/vitepress/blob/main/docs/.vitepress/config/shared.ts#L57
    search: {
      provider: "algolia",
      options: {
        appId: "ZZXWI82V1J",
        apiKey: "2b510f2ef4d79811fe1f6dd437c595e1",
        indexName: "retroachievements",
      },
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/RetroAchievements/docs",
      },
      {
        icon: "discord",
        link: "https://discord.gg/dq2E4hE",
      },
    ],
  },

  transformHead: (context) => {
    const tags: HeadConfig[] = [
      ["meta", { name: "twitter:title", content: context.title }],
      ["meta", { name: "twitter:description", content: context.description }],
    ];

    return tags;
  }
});

function getHeadTags(): HeadConfig[] {
  const tags: HeadConfig[] = [
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:site", content: "@RetroCheevos" }],
  ];

  tags.push(["script", { src: "https://plausible.retroachievements.org/psa3.js", defer: "", "data-domain": "docs.retroachievements.org" }]);

  return tags;
}

const htmlPageLink = /href="((?:https:\/\/docs\.retroachievements\.org)?\/(?!\/)[^"#?]*\.html)/g;

async function failOnHtmlLinks(siteConfig: SiteConfig) {
  const problems: string[] = [];

  for (const file of await readdir(siteConfig.outDir, { recursive: true })) {
    if (!file.endsWith(".html")) continue;

    const html = await readFile(join(siteConfig.outDir, file), "utf8");
    for (const [, href] of html.matchAll(htmlPageLink)) {
      problems.push(`  docs/${file.replace(/\.html$/, ".md")}: ${href}`);
    }
  }

  if (problems.length > 0) {
    throw new Error(
      [
        "Links to docs pages must not end in .html. Write /developer-docs/tips-and-tricks, not /developer-docs/tips-and-tricks.html.",
        "See https://docs.retroachievements.org/general/contributing-to-the-docs#links",
        ...problems,
      ].join("\n"),
    );
  }
}
