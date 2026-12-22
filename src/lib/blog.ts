import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type Post = {
    slug: string;
    titulo: string;
    resumen: string;
    fecha: string;
    contenido: string;
};

const dir = path.join(process.cwd(), "content", "blog");

function parseFrontmatter(raw: string) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!match) return { data: {} as Record<string, string>, body: raw };

    const lines = match[1].split(/\r?\n/);
    const data: Record<string, string> = {};

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const idx = line.indexOf(":");
        if (idx === -1) continue;

        const key = line.slice(0, idx).trim();
        const value = line.slice(idx + 1).trim();

        // TinaCMS guarda textos largos así: contenido: |-
        if (value === "|-" || value === "|" || value === ">-" || value === ">") {
            const bloque: string[] = [];
            i++;

            while (
                i < lines.length &&
                (lines[i].startsWith("  ") || lines[i].trim() === "")
            ) {
                bloque.push(lines[i].replace(/^ {2}/, ""));
                i++;
            }

            i--; // el for ya incrementa
            data[key] = bloque.join("\n").trim();
            continue;
        }

        let v = value;
        if (
            v.length >= 2 &&
            ((v[0] === '"' && v[v.length - 1] === '"') ||
                (v[0] === "'" && v[v.length - 1] === "'"))
        ) {
            v = v.slice(1, -1);
        }

        data[key] = v;
    }

    return { data, body: (match[2] ?? "").trim() };
}

function toPost(slug: string, raw: string): Post {
    const { data, body } = parseFrontmatter(raw);

    return {
        slug,
        titulo: data.titulo ?? slug,
        resumen: data.resumen ?? "",
        fecha: (data.fecha ?? "").slice(0, 10),
        contenido: data.contenido ?? body,
    };
}

export async function getAllPosts(): Promise<Post[]> {
    const files = await readdir(dir).catch(() => [] as string[]);

    const posts = await Promise.all(
        files
            .filter((file) => file.endsWith(".md"))
            .map(async (file) => {
                const slug = file.replace(/\.md$/, "");
                const raw = await readFile(path.join(dir, file), "utf8");
                return toPost(slug, raw);
            })
    );

    return posts.sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
}

export async function getPost(slug: string): Promise<Post | null> {
    if (slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
        return null;
    }

    try {
        const raw = await readFile(path.join(dir, `${slug}.md`), "utf8");
        return toPost(slug, raw);
    } catch {
        return null;
    }
}