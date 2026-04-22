const reportForm = document.getElementById("reportForm");
const resultMessage = document.getElementById("resultMessage");
const submitBtn = document.getElementById("submitBtn");

// Replace with your actual Gemini API Key
const GEMINI_API_KEY = "AIzaSyCHLj9bYlVJ95hBJdJlFXbGhfhkBE96V6E";

// File upload feedback
const itemImageInput = document.getElementById("item_image");
const fileNameDisplay = document.getElementById("fileNameDisplay");
const uploadText = document.getElementById("uploadText");

if (itemImageInput) {
  itemImageInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
      const fileName = e.target.files[0].name;
      fileNameDisplay.textContent = `Selected: ${fileName}`;
      fileNameDisplay.classList.remove("hidden");
      uploadText.textContent = "Change file";
    } else {
      fileNameDisplay.classList.add("hidden");
      uploadText.textContent = "Upload a file";
    }
  });
}

reportForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // UI Loading state
  submitBtn.textContent = "Processing...";
  submitBtn.disabled = true;

  // Reset result message classes
  resultMessage.classList.add("hidden");
  resultMessage.className = "p-4 rounded-lg font-bold text-center mt-4 hidden";

  const formData = new FormData(reportForm);
  const description = formData.get("description");

  try {
    // Step 1: Call Gemini AI to analyze description
    if (description && GEMINI_API_KEY !== "YOUR_GEMINI_API_KEY_HERE") {
      console.log("Analyzing description with Gemini API...");
      await analyzeWithGemini(description);
    }

    // Step 2: Submit the form data to backend
    // Since app.js is in /frontend/ and backend is in /backend/ (relative to root)
    const response = await fetch("backend/submit_report.php", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.status === "success") {
      // Clear form
      reportForm.reset();

      // Show success message
      resultMessage.textContent = `Report submitted successfully! Ticket Number: ${data.ticket}`;
      resultMessage.classList.remove("hidden");
      resultMessage.classList.add("bg-green-100", "text-green-700");
    } else {
      // Show error message from backend
      resultMessage.textContent = `Error: ${data.message}`;
      resultMessage.classList.remove("hidden");
      resultMessage.classList.add("bg-red-100", "text-red-700");
    }
  } catch (error) {
    console.error("Fetch error:", error);
    resultMessage.textContent =
      "An error occurred while submitting the report.";
    resultMessage.classList.remove("hidden");
    resultMessage.classList.add("bg-red-100", "text-red-700");
  } finally {
    // Restore button state
    submitBtn.innerHTML = `Submit Report <span class="material-symbols-outlined text-sm" data-icon="send">send</span>`;
    submitBtn.disabled = false;
  }
});

/**
 * Function to call Google Gemini API (AI Studio)
 * Prompts the AI to extract keywords, colors, and value category.
 */
async function analyzeWithGemini(text) {
  const prompt = `Extract keywords, colors, and the estimated value category (cheap/expensive) from this item description. Return only a short JSON object. Description: "${text}"`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      },
    );

    const result = await response.json();

    if (result.candidates && result.candidates.length > 0) {
      const aiText = result.candidates[0].content.parts[0].text;
      console.log("--- AI Analysis Result ---");
      console.log(aiText);
      console.log("--------------------------");
    } else {
      console.warn(
        "Gemini API returned an unexpected response format.",
        result,
      );
    }
  } catch (error) {
    console.error("Failed to communicate with Gemini API:", error);
  }
}
