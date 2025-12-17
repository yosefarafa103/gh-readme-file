import { useItemsStore, useSectionStore } from "@/stores";
import { Button } from "../ui/button";
import { SelectField } from "../SelectField";
import { memo, useCallback, useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";
import { LabelType } from "./UpdateSection";
import ListItem from "./ListItem";
import type { Section as SectionType } from "@/types";
import Section from "./Section";
import { Input } from "../ui/input";
type Label = {
  label: string;
  value: string;
}[];
export const AddSection = memo(({ id }: SectionType) => {
  const options: Label = [
    { value: "code", label: "code" },
    { value: "ordered_list", label: "ordered_list" },
    { value: "unordered_list", label: "unordered_list" },
  ];
  const [type, setType] = useState<LabelType>("code");
  const [value, setValue] = useState<string>("");
  const [sectionTitle, setSectionTitle] = useState<string>("");
  const [itemsList, setItemsList] = useState<string[]>([]);
  const sectionsStore = useSectionStore();
  const itemsStore = useItemsStore();
  useEffect(() => {
    if (type === "ordered_list" || type === "unordered_list") {
      itemsStore.addItem("", "input");
    }
    setValue("");
    return () => itemsStore.clearItems();
  }, [type]);
  const handelAddSection = useCallback(() => {
    let obj = {
      title: sectionTitle,
      content:
        type === "ordered_list" || type === "unordered_list"
          ? itemsList
          : value,
      type,
    };
    sectionsStore.addSection(obj);
    resetAllStates();
  }, [type, itemsList, sectionTitle, value]);
  const resetAllStates = useCallback(() => {
    setSectionTitle("");
    setItemsList([]);
    setValue("");
  }, [itemsList, value, sectionTitle]);

  return (
    <>
      <section className="flex items-center justify-between">
        <h3>Add Section</h3>
        <section className="flex items-center gap-2">
          <Section.Actions />
        </section>
      </section>
      <div className="space-y-2 p-2 border-[#e0c3fc] border-2 rounded-sm mt-3">
        <div className="flex gap-1 items-center">
          <Input
            value={sectionTitle}
            onChange={(e) => setSectionTitle(e.target.value)}
            placeholder="add section title"
          />
          <SelectField
            onChange={(val: LabelType) => setType(val)}
            options={options}
            placeholder="type"
          />
        </div>
        {type === "code" ? (
          <Textarea
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write Your Code"
          />
        ) : type === "ordered_list" || type === "unordered_list" ? (
          <>
            {itemsStore.items.map((el) => (
              <section
                key={el.title + el.id}
                className="flex items-center gap-1"
              >
                <ListItem
                  itemsList={itemsList}
                  setListItems={setItemsList}
                  key={el.id + Math.random()}
                  item={el}
                />
              </section>
            ))}
          </>
        ) : null}
        {id === sectionsStore.sections[sectionsStore.sections.length - 1].id ? (
          <Button
            variant="green"
            disabled={[
              sectionTitle,
              type !== "code" ? itemsList.length : value.length,
            ].some((el) => Boolean(el) === false)}
            onClick={handelAddSection}
          >
            Save
          </Button>
        ) : null}
      </div>
    </>
  );
});
