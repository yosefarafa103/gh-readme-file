type section = {
    title: string, content: string
}
function addSection(
    title: string,
    content: string,
    updateSections: React.Dispatch<React.SetStateAction<section[]>>
) {
    updateSections((prev) => [...prev, { title, content }]);
}