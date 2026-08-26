document.getElementById("uploadForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const fileInput = document.getElementById("fileInput");

    if (!fileInput.files.length) {
        alert("Please select an image.");
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    document.getElementById("result").innerHTML = "🔍 Analyzing image...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.error) {
            document.getElementById("result").innerHTML = data.error;
            return;
        }

        document.getElementById("result").innerHTML = `
            <div class="result-card">
                <h3>🌿 Disease: ${data.disease}</h3>
                <p><strong>Confidence:</strong> ${data.confidence}%</p>
                <p><strong>Treatment:</strong> ${data.treatment}</p>
                <p><strong>Prevention:</strong> ${data.prevention}</p>
                <p><strong>Fertilizer:</strong> ${data.fertilizer}</p>
            </div>
        `;
    } catch (error) {
        document.getElementById("result").innerHTML = "❌ Error analyzing image.";
    }
});