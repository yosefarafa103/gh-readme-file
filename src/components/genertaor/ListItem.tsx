import { Plus } from "lucide-react";
import { useCallback, useState } from "react";
import { Input } from "../ui/input";
import { Item } from "@/stores/itemsStore";
import { useItemsStore } from "@/stores";
import { cn } from "@/lib/utils";
interface Props {
  item: Item;
  setListItems: React.Dispatch<React.SetStateAction<string[]>>;
  itemsList: string[];
}
const ListItem = ({ item, setListItems, itemsList }: Props) => {
  const [value, setValue] = useState<string>("");

  const { addItem } = useItemsStore();
  const handelAddNewItem = useCallback(() => {
    addItem("", "input");
  }, [value]);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
        <ul className="flex flex-wrap gap-1">
          {itemsList.map((e) => (
            <li className="purple-border m-0.5 p-2 py-1">{e}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-3">
        <Plus
          className={`${cn(!value ? "pointer-events-none" : "")}`}
          onClick={handelAddNewItem}
        />
        <Input
          name={item.id.toString()}
          onChange={(e) => setValue(e.target.value)}
          onBlur={(e) =>
            !!e.target.value ? setListItems((prev) => [...prev, value]) : null
          }
          placeholder="Write Content"
        />
      </div>
    </div>
  );
};

export default ListItem;
