import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let command = "none";
const API_KEY = "123";

app.get("/command", (req, res) => {
  const key = req.query.key;
  if (key !== API_KEY) return res.sendStatus(403);
  res.send(command);
  command = "none"; // reset setelah dibaca
});

app.post("/discord", (req, res) => {
  const { content } = req.body;
  if (!content) return res.send("No content");
  if (content.includes("/restart")) command = "restart";
  if (content.includes("/shutdown")) command = "shutdown";
  console.log("Discord command:", command);
  res.send("OK");
});

app.listen(3000, () => console.log("Bridge running"));
