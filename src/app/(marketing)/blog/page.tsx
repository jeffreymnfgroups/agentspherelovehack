import { readFile } from "fs/promises";
import path from "path";
import Link from "next/link";

function isLikelyHeading(line: string): boolean {
  const t = line.trim();
  return t.length > 0 && t.length < 120 && !t.startsWith("By ") && !t.includes("📧") && !t.includes("💼");
}

const BLOG_CANDIDATES = [
  path.join(process.cwd(), "blog.md"),
  path.join(process.cwd(), "agentsphere", "blog.md"),
];

export default async function BlogPage() {
  let content = "Blog post unavailable.";
  try {
    for (const filePath of BLOG_CANDIDATES) {
      try {
        content = await readFile(filePath, "utf-8");
        break;
      } catch {
        // try next candidate
      }
    }
  } catch {
    content = "Blog post unavailable.";
  }

  const blocks = content.split(/\n\n+/).filter((b) => b.trim());
  const firstBlock = blocks[0] ?? "";
  const firstLines = firstBlock.split("\n").map((l) => l.trim()).filter(Boolean);
  const title = firstLines[0] ?? "Blog";
  const subtitle = firstLines[1];
  const bylineBlock = blocks.find((b) => b.trim().startsWith("By "));
  const byline = bylineBlock?.split("\n").map((l) => l.trim()).find((l) => l.startsWith("By "));
  const restBlocks = blocks.slice(1).filter((b) => b !== bylineBlock);

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="text-blue hover:underline">← Back to home</Link>
      </p>
      <article className="space-y-8">
        <header>
          <h1 className="font-heading text-3xl font-bold leading-tight text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
          )}
          {byline && (
            <p className="mt-3 text-sm text-muted-foreground">{byline}</p>
          )}
        </header>
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          {restBlocks.map((block, i) => {
            const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
            if (lines.length === 0) return null;
            if (lines.length === 1 && isLikelyHeading(lines[0]!)) {
              return (
                <h2 key={i} className="font-heading text-xl font-semibold text-foreground pt-4">
                  {lines[0]}
                </h2>
              );
            }
            return (
              <div key={i} className="space-y-3">
                {lines.map((line, j) => (
                  <p key={j} className="leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
