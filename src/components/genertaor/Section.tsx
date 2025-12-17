import { Section as SectionType } from "@/types";
import { AddSection as AddNewSection } from "./AddSection";
import { Plus, X } from "lucide-react";
import UpdateSection from "./UpdateSection";
import { Button } from "../ui/button";
import { useSectionStore } from "@/stores";

const Section = () => {
  return <div></div>;
};

export default Section;

Section.AddSection = AddNewSection;
Section.Preview = (section: SectionType) => {
  return (
    <section className="flex flex-col gap-2 px-4">
      <h3 className="bg-[#757bc8] text-white p-2 rounded-lg">
        {section.title}
      </h3>
      {Array.isArray(section.content) ? (
        section.content.map((el, idx) => (
          <div className="flex items-center gap-2">
            <span className="bg-[#757bc8] text-white rounded-lg p-2 pl-4">
              {++idx}
            </span>
            <div className="purple-border p-2 w-full pl-4"> {el} </div>
          </div>
        ))
      ) : (
        <div className="pl-4">{section.content}</div>
      )}
    </section>
  );
};

Section.Actions = ({ type, content, id, title }: Partial<SectionType>) => {
  const sectionsStore = useSectionStore();
  return (
    <section className="flex items-center gap-2">
      <Button size="icon" type="button" variant="purple" className="mx-0">
        <Plus onClick={() => sectionsStore.addSection({ title, content })} />
      </Button>
      <Button
        onClick={() => sectionsStore.removeSection(id)}
        variant="destructive"
        size="icon"
        type="button"
      >
        <X />
      </Button>
    </section>
  );
};
