import { create } from "zustand";
type ProjectDetails = { projectName: string, projectDescription: string }
interface Context {
  value: string;
  details: ProjectDetails,
  setValue?: (str: string) => void;
  setDetails: (details: ProjectDetails) => void;
}

export const useMarkdownStore = create<Context>((set, get) => ({
  setValue(str) {
    set({ value: str });
  },
  value: "",
  details: { projectDescription: "", projectName: "" },
  setDetails(details) {
    set({ details });
  },
}));
