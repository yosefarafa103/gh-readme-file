export type Section = {
    title: string;
    id?: number
    content: string | string[];
    type?:
    "ordered_list" | "unordered_list" | "code"
};
