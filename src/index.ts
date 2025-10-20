import express from "express";
import helmet from "helmet";
import cors from "cors";
import { validateData } from "./utils/validateData";
import { personaDataSchema } from "./types/postPersonaData";
import { queue } from "./utils/queue";
import { port } from "./utils/env";
import morgan from "morgan";
import { supabase } from "./supabase/client";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(helmet());

app.use(cors({ origin: process.env.FRONTEND_URL }));

app.get("/health", async (req, res) => {
  res.status(200).json({
    message: "system is working",
  });
});

app.post("/health", async (req, res) => {
  res.status(200).json({
    message: "system is working",
  });
});
app.post("/", validateData(personaDataSchema), async (req, res) => {
  try {
    await queue.add({
      personaId: req.body.personaId,
      requestId: req.body.requestId,
      document: req.body.document,
    });
    res.status(200).json({ message: "Successfully posted the personaData" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

app.post("/test", async (req, res) => {
  const { data, error } = await supabase.storage
    .from("uploads")
    .download("1760851422863-Abhishek's Resume.pdf");
    console.log(await data?.text())
  res.status(200).json({
    data: data,
    error: error,
  });
});
app.post("/newurl", async (req, res) => {
  try {
    res.status(200).json({ message: "Successfully posted the personaData" });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

app.post("/api/autoform", async (req, res) => {
  res.status(200).json({
    message: "Successfully posted ",
  });
});
app.post("/autoform", async (req, res) => {
  await queue.add({
    personaId: req.body.personaId,
    requestId: req.body.requestId,
    document: req.body.document,
  });
  res.status(200).json({
    message: "Successfully posted ",
  });
});

app.listen(port, () => {
  console.log("server running on port ", port);
});
