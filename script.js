let model, maxPredictions;

// Path to your Teachable Machine model folder
const modelURL = "model/";

async function init() {
  const modelJson = modelURL + "model.json";
  const metadataJson = modelURL + "metadata.json";

  const resultBox = document.getElementById("result");
  resultBox.textContent = "Loading model...";

  try {
    model = await tmImage.load(modelJson, metadataJson);
    maxPredictions = model.getTotalClasses();
    resultBox.textContent = "Model loaded ✅ Upload a fruit photo!";
    console.log("Model loaded successfully.");
  } catch (err) {
    console.error("Model failed to load:", err);
    resultBox.textContent =
      "❌ Failed to load model. Check your folder path or run on a local server.";
  }
}

// Handle image upload and prediction
document.getElementById("imageUpload").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const img = document.getElementById("preview");
  img.src = URL.createObjectURL(file);

  img.onload = async () => {
    const resultBox = document.getElementById("result");
    resultBox.textContent = "Identifying...";

    try {
      const prediction = await model.predict(img, false);
      prediction.sort((a, b) => b.probability - a.probability);

      const top = prediction[0];
      const fruitName = top.className;
      const confidence = (top.probability * 100).toFixed(2);

      resultBox.innerHTML = `
        <span>${fruitName} 🍎🍊🍌</span><br>
        Confidence: ${confidence}%
      `;
    } catch (err) {
      console.error("Prediction error:", err);
      resultBox.textContent = "⚠️ Error identifying image.";
    }
  };
});

// Initialize on page load
window.addEventListener("load", init);
