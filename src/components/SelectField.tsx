import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Option = {
  label: string;
  value: string;
};

type SelectFieldProps = {
  placeholder: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function SelectField<T>({
  placeholder,
  options,
  value,
  onChange,
  className,
}: SelectFieldProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn("purple-border cursor-pointer", className ?? "w-[180px]")}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="purple-border bg-[#f9f3ff] ">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
