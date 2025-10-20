import { supabase } from "./client";
import { PDFParse } from "pdf-parse";

export const getFileContent = async (
  storageFolder: string,
  storagePath: string
) => {
  const { data, error } = await supabase.storage
    .from("uploads")
    .download("1760851881795-Abhishek's Resume.pdf");
  console.log(data, error);
  if (error) {
    console.error("Error downloading file:", error.message);
    throw error;
  }
  if (!data) {
    throw new Error("No data found");
  }
  const buffer = Buffer.from(await data.arrayBuffer());
  const parsed = new PDFParse({
    data: buffer,
  });
  console.log(parsed);
  const text = await parsed.getText();
  console.log("this is text", text.text);
  return text.text;
};
