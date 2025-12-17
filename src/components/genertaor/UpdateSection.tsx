import { Edit, Plus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { SelectField } from "../SelectField";
import { Input } from "../ui/input";
import { useItemsStore, useSectionStore } from "@/stores";
import { Section } from "@/types";
import { useCallback, useMemo, useRef, useState } from "react";
import { Label } from "../ui/label";
export type LabelType =  "ordered_list" | "unordered_list" | "code";

interface Props extends Section {
  type: LabelType;
  setType: React.Dispatch<React.SetStateAction<string>>;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  value: string;
}
const UpdateSection = ({
  type,
  setType,
  setValue,
  title,
  value,
  id,
  content: oldContent,
}: Props) => {
  const [content, setContent] = useState<string>("");
  const options = useMemo(
    () => [
      { value: "code", label: "code" },
      { value: "ordered_list", label: "ordered_list" },
      { value: "unordered_list", label: "unordered_list" },
    ],
    []
  );
  const { updateSection, sections } = useSectionStore();
  const closeDialog = useRef<HTMLButtonElement | null>(null);
  const handelUpdate = useCallback(() => {
    updateSection(id, { title: value, content });
    closeDialog.current.click();
  }, [value, sections, content]);
  const { addItem, items } = useItemsStore();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="green">
          <Edit className="cursor-pointer" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit Section</DialogTitle>
        <Input
          onChange={(e) => setValue(e.target.value)}
          placeholder="Write Section Breif"
          defaultValue={`Edit ${title} Section`}
        />
        <SelectField
          onChange={(val) => {
            setType(val);
            // @ts-ignore
          }}
          options={options}
          placeholder="type"
        />
        {type === "code" ? (
          <Textarea
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write Your Code"
          />
        ) : type === "ordered_list" || type === "unordered_list" ? (
          <>
            <Input placeholder="Write Section Breif" />
            {items.map((el) => (
              <section className="flex items-center gap-1">
                <Plus onClick={() => addItem("aaa", "input")} />
                <Input
                  name={el.id.toString()}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Write Content"
                />
              </section>
            ))}
          </>
        ) : type === "code" ? (
          <>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              className="purple-border"
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write Your Code"
              defaultValue={oldContent}
            />
          </>
        ) : null}

        <DialogClose ref={closeDialog} />
        <Button onClick={handelUpdate}>Save Changes</Button>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateSection;
