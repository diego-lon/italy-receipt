import { fileURLToPath } from "node:url";
import { compile } from "@mdx-js/mdx";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    {
      name: "mdx-vitest",
      enforce: "pre",
      async transform(code, id) {
        if (!id.endsWith(".mdx")) return null;
        const compiled = await compile(code, { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] });
        return { code: String(compiled), map: null };
      },
    },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["src/**/*.test.{ts,tsx}"] },
});
