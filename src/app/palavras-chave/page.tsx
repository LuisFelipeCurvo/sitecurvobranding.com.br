import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Palavras-chave de Branding em Cuiabá",
  description:
    "Termos de busca sobre agência de branding, criação de marca, identidade visual e design de marca em Cuiabá e Mato Grosso.",
  alternates: { canonical: "/palavras-chave" },
};

// Markdown simples: "## título" vira seção, "- item" vira item de lista.
function parseMarkdown(markdown: string) {
  const sections: { title: string; items: string[] }[] = [];
  let current: { title: string; items: string[] } | null = null;

  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) {
      current = { title: line.slice(3).trim(), items: [] };
      sections.push(current);
    } else if (line.startsWith("- ") && current) {
      current.items.push(line.slice(2).trim());
    }
  }

  return sections;
}

export default function PalavrasChavePage() {
  const markdown = fs.readFileSync(
    path.join(process.cwd(), "src/content/palavras-chave.md"),
    "utf-8",
  );
  const sections = parseMarkdown(markdown);

  return (
    <main className="relative z-[45] min-h-screen bg-obsidian px-6 pb-32 pt-24 sm:px-14 sm:pt-32">
      <div className="mx-auto max-w-[68ch]">
        <Link
          href="/"
          className="group mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ash transition-colors hover:text-ghost"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.25}
          />
          Voltar
        </Link>

        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-ash">
          &gt;&gt; Branding em Cuiabá
        </p>
        <h1 className="text-[clamp(28px,4.6vw,44px)] font-medium uppercase leading-[1.05] tracking-[-0.02em]">
          Palavras-chave de branding
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-ghost/80">
          Termos que a gente ouve de clientes em potencial procurando agência
          de branding, criação de marca e identidade visual em Cuiabá.
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-ghost">
                {section.title}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ash/30 px-3 py-1 text-[13px] text-ghost/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
