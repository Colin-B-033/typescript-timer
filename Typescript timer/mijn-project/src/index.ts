import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/api/groet", (req, res) => {
  res.json({ bericht: "ff een korte test ding" });
});

app.listen(port, () => {
  console.log(`Website draait op http://localhost:${port}`);
});
