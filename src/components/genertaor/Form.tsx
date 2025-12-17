import { useSectionStore } from "@/stores";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Section from "./Section";
import { memo, useCallback, useMemo, useState } from "react";
import { isValidFormInputs as _isValidFormInputs } from "@/helpers/isValidFormFields";
import { useMarkdownStore } from "@/stores/MarkdownStore";
const Form = ({
  setIsShowMarkDown,
}: {
  setIsShowMarkDown: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const markdownStore = useMarkdownStore();
  const sectionsStore = useSectionStore();
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const initalSection =
    sectionsStore.sections[sectionsStore.sections.length - 1];
  const isValidFormInputs = useMemo(
    () => _isValidFormInputs(projectName),
    [projectName]
  );
  const handelPreview = useCallback(() => {
    markdownStore.setDetails({ projectName, projectDescription });
    setIsShowMarkDown(true);
  }, [projectDescription, projectName]);
  return (
    <form className="space-y-3">
      <section className="px-4">
        <Label
          htmlFor="project_name"
          className="flex flex-col gap-3 items-start"
        >
          <div className="flex gap-1">
            Project Name
            <span className="italic opacity-80 text-destructive">
              (required*)
            </span>
          </div>
          <Input
            onChange={(e) => setProjectName(e.target.value)}
            id="project_name"
            placeholder="describe your project name"
          />
        </Label>
        <Label
          htmlFor="project_description"
          className="flex flex-col gap-3 items-start mt-5"
        >
          <div className="flex gap-1">
            Project Description
            <span className="italic opacity-50">(optional)</span>
          </div>
          <Input
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="describe your project description shortly"
          />
        </Label>
      </section>
      <section className="border border-t-[#e0c3fc] px-4">
        <div className="mt-2">
          <Section.AddSection {...initalSection} />
        </div>
      </section>
      <Button
        className="mt-auto"
        disabled={isValidFormInputs}
        type="button"
        variant="purple"
        onClick={handelPreview}
      >
        Preview Markdown
      </Button>
    </form>
  );
};

export default memo(Form);
