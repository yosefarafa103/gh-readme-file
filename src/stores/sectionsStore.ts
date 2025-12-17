import { Section } from "@/types";
import { create } from "zustand";


type SectionStore = {
    sections: Section[];
    addSection: ({ title, content, type }: Section) => void;
    removeSection: (id: number) => void;
    clearSections: () => void;
    updateSection: (id: number, updated: Partial<Section>) => void
    setSections: (sections: Section[]) => void
};
const useSectionStore = create<SectionStore>((set) => ({
    sections: [{ id: Date.now(), title: "Add Sections", content: "abcd" }],
    addSection: ({ title, content, type }: Section) =>
        set((state) => ({
            sections: [...state.sections, { title, content, id: Date.now(), type }],
        })),
    removeSection: (id: number) =>
        set((state) => ({
            sections: state.sections.filter((item) => item.id !== id),
        })),
    clearSections: () => set({ sections: [] }),
    updateSection: (id, updated) =>
        set((state) => ({
            sections: state.sections.map((s) => {
                return s.id === id ? { ...s, ...updated } : s
            }
            ),
        })),
    setSections: (sections) => set({ sections })
}));

export default useSectionStore