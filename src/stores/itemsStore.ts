import { create } from "zustand"

export type Item = {
    id: number
    title: string
    type: itemType
}
type itemType = "list" | "div" | "checkbox" | "input"
type ItemStore = {
    items: Item[]
    addItem: (title: string, type: itemType) => void
    removeItem: (id: number) => void
    clearItems: () => void
}

const useItemStore = create<ItemStore>((set) => ({
    items: [],
    addItem: (title, type) =>
        set((state) => ({
            items: [
                ...state.items,

                { id: Date.now(), title, type },
            ],
        })),
    removeItem: (id) =>
        set((state) => ({
            items: state.items.filter((item) => item.id !== id),
        })),
    clearItems: () => set({ items: [] }),
}))

export default useItemStore;