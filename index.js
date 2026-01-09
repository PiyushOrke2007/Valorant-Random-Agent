import express from "express";
import axios from "axios";
const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", async (req, res) => {
  const response = await axios.get("https://valorant-api.com/v1/agents");
  const data = response.data.data;
  const selectedAgent = data[Math.floor(Math.random() * data.length)];
  //console.log(selectedAgent);
  res.render("index.ejs", {
    content: selectedAgent,
  });
});

app.listen(port, () => {
  console.log(`Server Running on port ${port}`);
});
