import { Section } from "@/types";


export function handelListsMarkDown(sections: Section[]): string {
    return sections.slice(1).map((el) => `\n### ${el.type !== "code" ? el.title : ""} \n${Array.isArray(el.content) ? el.content.map(e => `${el.type !== "code" ? `- ${e}` : ""}`).join("\n") : el.type === "code" ? `## ${el.title}\n` + "```\n" + el.content + "\n" + "```\n" + ""
        : ""}`).join('')
}

