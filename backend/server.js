const express = require ("express");
const multer = require ("multer");
const sharp = require ("sharp");

const app = express ();
const upload = multer ({ storage: multer.memoryStorage() });

app.post ("/detect", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status (400).json ({ error: "No image uploaded" });
    }

    const image = sharp (req.file.buffer);

    // Resize for consistent processing.
    const { data, info } = await image
      .resize (224, 224)
      .raw ()
      .toBuffer ({ resolveWithObject : true });

    let green = 0;
    let total = info.width * info.height;

    let dark = 0;

    // Simple pixel analysis.
    for (let i = 0; i < data.length; i += 3) {
      const r = data [i];
      const g = data [i + 1];
      const b = data [i + 2];

      // Green dominance check.
      if (g > r && g > b) green++;

      // Dark spot detection.
      if (r < 60 && g < 60 && b < 60) dark++;
    }

    const greenRatio = green / total;
    const darkRatio = dark / total;

    // Rule Engine (core AI logic).
    let result = "healthy";
    let confidence = 0.7;
    let reason = "Normal leaf color detected.";

    if (darkRatio > 0.12) {
      result = "fungal_infection";
      confidence = 0.85;
      reason = "High dark spot density detected.";
    } 
    
    else if (greenRatio < 0.35) {
      result = "nutrient_deficiency";
      confidence = 0.8;
      reason = "Low green pigment level (yellowing detected).";
    }

    return res.json ({
      class: result,
      confidence,
      greenRatio,
      darkRatio,
      reason
    });

  } catch (err) {
    console.error (err);
    res.status (500).json ({ error: "Processing failed." });
  }
});

module.exports = app;