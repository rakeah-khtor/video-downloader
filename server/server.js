import express from "express";
import cors from "cors";
import { instagramGetUrl } from "instagram-url-direct";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/instagram", async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).json({ error: "URL required" });

    if (!url.includes("instagram.com")) {
      return res.status(400).json({ error: "Invalid Instagram URL" });
    }

    const result = await instagramGetUrl(url);
  
    if (!result.url_list || result.url_list.length === 0) {
      return res.status(404).json({
        error: "No media found. This might be private or the URL is incorrect.",
      });
    }

    const mediaUrl = result.url_list[0];

    // type detect  (photo or video)
    let type = "unknown";
    if (mediaUrl.includes(".mp4")) type = "video";
    else if (mediaUrl.includes(".jpg") || mediaUrl.includes(".png"))
      type = "image";

    res.json({
      success: true,
      mediaUrl,
      type,
    });
  } catch (err) {
    console.error("Instagram Error:", err);
    res
      .status(500)
      .json({ error: "Failed to fetch media. Please try again later." });
  }
});

app.get("/instagram/download", async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).json({ error: "URL required" });

    const result = await instagramGetUrl(url);

    if (!result.url_list || result.url_list.length === 0) {
      return res.status(404).json({ error: "No media found" });
    }

    const mediaUrl = result.url_list[0];

    // Direct redirect (browser photo/video handle )
    res.redirect(mediaUrl);
  } catch (err) {
    console.error("Instagram Download Error:", err);
    res.status(500).json({ error: "Failed to download media" });
  }
});

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
