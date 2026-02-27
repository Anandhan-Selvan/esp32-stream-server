const express = require("express");
const app = express();
const bodyParser = require("body-parser");

let latestImage = null;

app.use(bodyParser.raw({ type: "image/jpeg", limit: "5mb" }));

app.post("/upload", (req, res) => {
  latestImage = req.body;
  res.send("Image received");
});

app.get("/", (req, res) => {
  res.send(`
    <html>
      <body>
        <h2>ESP32 Live Stream</h2>
        <img src="/image" width="400"/>
        <script>
          setInterval(() => {
            document.querySelector("img").src = "/image?" + new Date().getTime();
          }, 500);
        </script>
      </body>
    </html>
  `);
});

app.get("/image", (req, res) => {
  if (!latestImage) {
    return res.send("No image yet");
  }
  res.set("Content-Type", "image/jpeg");
  res.send(latestImage);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
