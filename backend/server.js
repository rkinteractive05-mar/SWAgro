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