// import express from "express";
// import cors from "cors";
// import { instagramGetUrl } from "instagram-url-direct";

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// app.get("/instagram", async (req, res) => {
//   try {
//     const url = req.query.url;
//     if (!url) return res.status(400).json({ error: "URL required" });

//     if (!url.includes("instagram.com")) {
//       return res.status(400).json({ error: "Invalid Instagram URL" });
//     }

//     const result = await instagramGetUrl(url);
  
//     if (!result.url_list || result.url_list.length === 0) {
//       return res.status(404).json({
//         error: "No media found. This might be private or the URL is incorrect.",
//       });
//     }

//     const mediaUrl = result.url_list[0];

//     // type detect  (photo or video)
//     let type = "unknown";
//     if (mediaUrl.includes(".mp4")) type = "video";
//     else if (mediaUrl.includes(".jpg") || mediaUrl.includes(".png"))
//       type = "image";

//     res.json({
//       success: true,
//       mediaUrl,
//       type,
//     });
//   } catch (err) {
//     console.error("Instagram Error:", err);
//     res
//       .status(500)
//       .json({ error: "Failed to fetch media. Please try again later." });
//   }
// });

// app.get("/instagram/download", async (req, res) => {
//   try {
//     const url = req.query.url;
//     if (!url) return res.status(400).json({ error: "URL required" });

//     const result = await instagramGetUrl(url);

//     if (!result.url_list || result.url_list.length === 0) {
//       return res.status(404).json({ error: "No media found" });
//     }

//     const mediaUrl = result.url_list[0];

//     // Direct redirect (browser photo/video handle )
//     res.redirect(mediaUrl);
//   } catch (err) {
//     console.error("Instagram Download Error:", err);
//     res.status(500).json({ error: "Failed to download media" });
//   }
// });

// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );

import express from "express";
import cors from "cors";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function cleanInstagramUrl(inputUrl) {
  try {
    const url = new URL(inputUrl);
    url.search = "";
    url.hash = "";

    if (!url.pathname.endsWith("/")) {
      url.pathname += "/";
    }

    return url.toString();
  } catch {
    return inputUrl.trim();
  }
}

function extractShortcode(inputUrl) {
  try {
    const url = new URL(inputUrl);
    const parts = url.pathname.split("/").filter(Boolean);

    if (parts[0] === "p" || parts[0] === "reel" || parts[0] === "tv") {
      return parts[1] || null;
    }

    if (parts[0] === "stories" && parts[2]) {
      return parts[2];
    }
  } catch {
    // ignore
  }

  return null;
}

function decodeInstagramMediaUrl(value) {
  return String(value || "")
    .replace(/\\u0026/g, "&")
    .replace(/\\u003d/g, "=")
    .replace(/\\u002F/g, "/")
    .replace(/\\/g, "/");
}

function extractMediaUrlFromHtml(html) {
  const patterns = [
    /"video_url":"([^"]+)"/i,
    /"display_url":"([^"]+)"/i,
    /"videoUrl":"([^"]+)"/i,
    /"contentUrl":"([^"]+)"/i,
    /https:\/\/[^"']+\.mp4[^"']*/i,
    /https:\/\/[^"']+\.(?:jpg|jpeg|png|webp)[^"']*/i,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match && match[1]) {
      return decodeInstagramMediaUrl(match[1]);
    }
    if (match && match[0]) {
      return decodeInstagramMediaUrl(match[0]);
    }
  }

  return null;
}

async function fetchFallbackMedia(inputUrl) {
  const shortcode = extractShortcode(inputUrl);
  if (!shortcode) return null;

  const candidateUrls = [
    `https://www.instagram.com/p/${shortcode}/embed/captioned/`,
    `https://www.instagram.com/reel/${shortcode}/embed/captioned/`,
    `https://www.instagram.com/tv/${shortcode}/embed/captioned/`,
    `https://www.instagram.com/p/${shortcode}/`,
  ];

  for (const pageUrl of candidateUrls) {
    try {
      const response = await fetch(pageUrl, {
        headers: {
          "user-agent": "Mozilla/5.0",
          accept: "text/html,application/xhtml+xml",
        },
      });

      if (!response.ok) continue;

      const html = await response.text();
      const mediaUrl = extractMediaUrlFromHtml(html);

      if (mediaUrl) {
        return {
          url: mediaUrl,
          type: mediaUrl.includes(".mp4") ? "video" : "image",
        };
      }
    } catch (error) {
      console.warn("Fallback fetch failed for", pageUrl, error.message);
    }
  }

  return null;
}

async function resolveInstagramMedia(inputUrl) {
  const cleanUrl = cleanInstagramUrl(inputUrl);

  const pythonScript = path.join(__dirname, "instagram_downloader.py");
  const pythonExecutable = "C:/Users/Rakesh/AppData/Local/Programs/Python/Python311/python.exe";

  try {
    const { stdout } = await execFileAsync(pythonExecutable, [pythonScript, cleanUrl], {
      timeout: 60000,
      windowsHide: true,
    });

    if (stdout) {
      const parsed = JSON.parse(stdout.trim());
      if (parsed && parsed.url) {
        return {
          url: parsed.url,
          type: parsed.type || "video",
          title: parsed.title || "Instagram media",
        };
      }
    }
  } catch (error) {
    console.warn("Python resolver failed", error.message);
  }

  try {
    const result = await fetchFallbackMedia(cleanUrl);
    if (result && result.url) {
      return result;
    }
  } catch (error) {
    console.warn("Fallback scraper failed", error.message);
  }

  return null;
}

// Test API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Instagram Downloader API running 🚀",
  });
});

app.get("/health", (req, res) => {
  res.json({ success: true, status: "ok" });
});

// Get Instagram Media
app.get("/instagram", async (req, res) => {
  try {
    const inputUrl = String(req.query.url || "").trim();

    if (!inputUrl) {
      return res.status(400).json({
        success: false,
        error: "Instagram URL required",
      });
    }

    const media = await resolveInstagramMedia(inputUrl);

    if (!media || !media.url) {
      return res.status(200).json({
        success: false,
        error: "No media found. The post may be private, unsupported, or temporarily unavailable.",
      });
    }

    res.json({
      success: true,
      mediaUrl: media.url,
      type: media.type || "unknown",
      allMedia: [media],
    });
  } catch (err) {
    console.error("Instagram Error:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// Direct Download
app.get("/instagram/download", async (req, res) => {
  try {
    const inputUrl = String(req.query.url || "").trim();

    if (!inputUrl) {
      return res.status(400).json({
        error: "Instagram URL required",
      });
    }

    const media = await resolveInstagramMedia(inputUrl);

    if (!media || !media.url) {
      return res.status(200).json({
        success: false,
        error: "No media found. The post may be private, unsupported, or temporarily unavailable.",
      });
    }

    res.redirect(media.url);
  } catch (err) {
    console.error("Download Error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});