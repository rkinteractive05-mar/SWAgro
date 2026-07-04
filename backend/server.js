<<<<<<< HEAD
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
=======
import express from "express";
import cors from "cors";
import multer from "multer";
import sharp from "sharp";
import ort from "onnxruntime-node";
import path from "path";

const app = express ();
app.use (cors ());

const upload = multer ({ storage : multer.memoryStorage() });

// Load ONNX model once.
const session = await ort.InferenceSession.create (
  path.resolve ("model/plant_model.onnx")
);

// Labels.
const labels = [
  "healthy",
  "leaf_blight",
  "rust",
  "mildew"
];

app.post ("/detect", upload.single("image"), async (req, res) => {
  try {
    const imageBuffer = req.file.buffer;

    // Resize image to model input size.
    const img = await sharp (imageBuffer)
      .resize (224, 224)
      .removeAlpha ()
      .raw ()
      .toBuffer ();

    const floatData = Float32Array.from (img, v => v / 255.0);

    const tensor = new ort.Tensor ("float32", floatData, [1, 224, 224, 3]);

    const results = await session.run ({
      input : tensor
    });

    const output = results [Object.keys (results)[0]];
    const scores = Array.from (output.data);

    let max = 0;
    for (let i = 1; i < scores.length; i++) {
      if (scores [i] > scores [max]) max = i;
    }

    res.json ([
      {
        label: labels [max],
        score: scores [max]
      }
    ]);

  } catch (err) {
    console.error (err);
    res.status (500).json ({ error : "Prediction failed" });
  }
});

app.listen (5000, () => {
  console.log ("Server running on port 5000");
});
>>>>>>> 878ff4a025f5e1ef9c5626697d6eedf9f4ff92df
