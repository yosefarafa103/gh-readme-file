import z from "zod";

export const formSchema = z.object({
    project_description: z.string({ error: "Please Specify Project Description" }),
    project_name: z.string({ error: "Please Specify Project Name" })
});

