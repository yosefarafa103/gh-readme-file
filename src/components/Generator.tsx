import { AnimatePresence, motion } from "framer-motion";
import { PreviewReadMe } from "./genertaor";
import { Button } from "./ui/button";
import { Clipboard } from "lucide-react";
import { Suspense, useCallback, useState } from "react";
import { useMarkdownStore } from "@/stores/MarkdownStore";
import { cn } from "@/lib/utils";
import Form from "./genertaor/Form";

import { handelListsMarkDown } from "@/helpers/handelMarkdownSections";
import { useSectionStore } from "@/stores";
const Generator = () => {
  const [isShowMarkdown, setIsShowMarkDown] = useState(false);
  const markdownStore = useMarkdownStore();
  const sections = useSectionStore();
  const handelCopy = useCallback(() => {
    navigator.clipboard.writeText(
      `# ${markdownStore.details.projectName}\n ## ${
        markdownStore.details.projectDescription
      }\n ${handelListsMarkDown(sections.sections)}`
    );
    alert("copied to cliboard");
  }, [markdownStore.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex relative sm:w-[80%] mx-auto pt-5 gap-2 max-md:flex-col max-sm:px-2"
    >
      <section className="flex-1 bg-[#f7f7f7] overflow-hidden border-[3px] pb-2 purple-border rounded-tr-lg rounded-tl-lg h-fit max-h-[calc(100svh-70px)] w-full">
        <h3 className="border-b-solid px-2 border-[#e0c3fc] bg-[#e0c3fc] border-b-2 p-2">
          File Data
        </h3>
        <section className="mt-4">
          <Suspense fallback={<>Loading..</>}>
            <Form setIsShowMarkDown={setIsShowMarkDown} />
          </Suspense>
        </section>
      </section>
      <section
        className={cn(
          "flex-1 transition relative overflow-hidden border-[3px] pb-2 rounded-tr-lg rounded-tl-lg w-full h-[calc(100svh-70px)]",
          isShowMarkdown ? "purple-border" : "border-transparent"
        )}
      >
        <AnimatePresence>
          {isShowMarkdown && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 1 } }}
              exit={{ opacity: 0 }}
            >
              <h3 className="border-b-solid px-2 border-[#e0c3fc] bg-[#e0c3fc] border-b-2 p-2">
                Preview
              </h3>
              <section className="mt-4">
                <PreviewReadMe />
              </section>
              <Button
                onClick={handelCopy}
                variant="purple"
                className="absolute bottom-2 right-2"
              >
                Copy Content <Clipboard />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </motion.div>
  );
};

export default Generator;
