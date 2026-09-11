(function () {
    "use strict";

    /* ---------- year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- mobile nav ---------- */
    var navToggle = document.getElementById("navToggle");
    var navLinks = document.getElementById("navLinks");
    if (navToggle && navLinks) {
        navToggle.addEventListener("click", function () {
            var open = navLinks.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(open));
        });
        navLinks.addEventListener("click", function (e) {
            if (e.target.tagName === "A") {
                navLinks.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* ---------- navbar scrolled state ---------- */
    var nav = document.querySelector(".nav");
    if (nav) {
        var onScroll = function () {
            nav.classList.toggle("is-scrolled", window.scrollY > 8);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* ---------- upload elements ---------- */
    var form = document.getElementById("uploadForm");
    var fileInput = document.getElementById("fileInput");
    var dropZone = document.getElementById("dropZone");
    var dzEmpty = document.getElementById("dzEmpty");
    var dzPreview = document.getElementById("dzPreview");
    var previewImg = document.getElementById("previewImg");
    var fileNameEl = document.getElementById("fileName");
    var removeBtn = document.getElementById("removeBtn");
    var detectBtn = document.getElementById("detectBtn");
    var fieldError = document.getElementById("fieldError");
    var resultPanel = document.getElementById("resultPanel");
    var resultContent = document.getElementById("resultContent");

    if (!form) return;

    var ALLOWED = ["image/jpeg", "image/png", "image/webp"];
    var MAX_BYTES = 10 * 1024 * 1024; // 10 MB
    var currentObjectURL = null;
    var previewSrc = "";

    /* ---------- helpers ---------- */
    function showError(msg) {
        fieldError.textContent = msg;
        fieldError.hidden = false;
    }
    function clearError() {
        fieldError.hidden = true;
        fieldError.textContent = "";
    }
    function escapeHtml(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function validate(file) {
        if (!file) return "Please select an image.";
        if (ALLOWED.indexOf(file.type) === -1) {
            return "Unsupported file type. Please upload a JPG, PNG, or WEBP image.";
        }
        if (file.size > MAX_BYTES) {
            return "Image is too large. Please keep it under 10 MB.";
        }
        return "";
    }

    function setPreview(file) {
        if (currentObjectURL) URL.revokeObjectURL(currentObjectURL);
        currentObjectURL = URL.createObjectURL(file);
        previewSrc = currentObjectURL;
        previewImg.src = currentObjectURL;
        previewImg.alt = "Preview of " + file.name;
        fileNameEl.textContent = file.name;
        dzEmpty.hidden = true;
        dzPreview.hidden = false;
        detectBtn.disabled = false;
    }

    function resetPreview() {
        if (currentObjectURL) {
            URL.revokeObjectURL(currentObjectURL);
            currentObjectURL = null;
        }
        previewImg.removeAttribute("src");
        fileNameEl.textContent = "";
        dzEmpty.hidden = false;
        dzPreview.hidden = true;
        detectBtn.disabled = true;
        fileInput.value = "";
    }

    function handleFile(file) {
        clearError();
        var err = validate(file);
        if (err) {
            showError(err);
            resetPreview();
            return;
        }
        setPreview(file);
    }

    /* ---------- file input ---------- */
    fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files.length) {
            handleFile(fileInput.files[0]);
        }
    });

    /* keyboard: Enter/Space on the dropzone triggers browse */
    dropZone.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInput.click();
        }
    });

    /* ---------- drag & drop ---------- */
    ["dragenter", "dragover"].forEach(function (evt) {
        dropZone.addEventListener(evt, function (e) {
            e.preventDefault();
            dropZone.classList.add("is-drag");
        });
    });
    ["dragleave", "dragend", "drop"].forEach(function (evt) {
        dropZone.addEventListener(evt, function (e) {
            e.preventDefault();
            if (evt !== "drop") dropZone.classList.remove("is-drag");
        });
    });
    dropZone.addEventListener("drop", function (e) {
        dropZone.classList.remove("is-drag");
        var dt = e.dataTransfer;
        if (dt && dt.files && dt.files.length) {
            // reflect the dropped file into the input so the form submits it
            try { fileInput.files = dt.files; } catch (err) { /* older browsers */ }
            handleFile(dt.files[0]);
        }
    });

    /* ---------- remove ---------- */
    removeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        resetPreview();
        clearError();
    });

    /* ---------- render result ---------- */
    function renderResult(data) {
        var confidenceRaw = parseFloat(data.confidence);
        var confidence = isNaN(confidenceRaw) ? 0 : Math.max(0, Math.min(100, confidenceRaw));
        var diseaseName = data.disease != null ? String(data.disease) : "Unknown";

        var healthy = /healthy|no disease|normal/i.test(diseaseName);
        var statusClass = healthy ? "rc-status--ok" : "rc-status--warn";
        var statusText = healthy ? "Healthy" : "Disease Detected";

        resultContent.innerHTML =
            '<div class="rc-in">' +
                '<div class="rc-header">' +
                    (previewSrc ? '<img class="rc-thumb" src="' + previewSrc + '" alt="Analyzed leaf">' : '') +
                    '<div>' +
                        '<span class="rc-status ' + statusClass + '">' +
                            '<span class="rc-status__dot"></span>' + statusText +
                        '</span>' +
                        '<div class="rc-disease">' + escapeHtml(diseaseName) + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="rc-conf">' +
                    '<div class="ring" id="confRing"><div class="ring__inner">' +
                        Math.round(confidence) + '%' +
                    '</div></div>' +
                    '<div class="rc-conf__meta">' +
                        '<strong>Model confidence</strong>' +
                        '<span>How certain the model is about this prediction.</span>' +
                    '</div>' +
                '</div>' +
                '<div class="rc-recs">' +
                    recBlock("&#128137;", "Treatment", data.treatment) +
                    recBlock("&#128737;", "Prevention", data.prevention) +
                    recBlock("&#127793;", "Fertilizer", data.fertilizer) +
                '</div>' +
            '</div>';

        resultPanel.classList.add("is-active");

        // animate the confidence ring after paint
        var ring = document.getElementById("confRing");
        if (ring) {
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    ring.style.setProperty("--val", confidence);
                });
            });
        }

        resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function recBlock(icon, label, value) {
        if (value == null || String(value).trim() === "") return "";
        return '<div class="rc-rec">' +
            '<span class="rc-rec__ico" aria-hidden="true">' + icon + '</span>' +
            '<div><h4>' + label + '</h4><p>' + escapeHtml(value) + '</p></div>' +
        '</div>';
    }

    function renderMessage(msg, isError) {
        resultContent.innerHTML =
            '<div class="rc-in rc-rec" style="border-color:' +
            (isError ? "#f0c2bc" : "var(--line)") + ';">' +
                '<span class="rc-rec__ico" aria-hidden="true">' + (isError ? "&#10060;" : "&#8505;") + '</span>' +
                '<div><p>' + escapeHtml(msg) + '</p></div>' +
            '</div>';
        resultPanel.classList.add("is-active");
    }

    /* ---------- submit -> existing Flask /predict route ---------- */
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearError();

        var file = fileInput.files && fileInput.files[0];
        var err = validate(file);
        if (err) {
            showError(err);
            return;
        }

        var formData = new FormData();
        formData.append("file", file);

        detectBtn.classList.add("is-loading");
        detectBtn.disabled = true;
        resultPanel.classList.add("is-active");
        resultContent.innerHTML =
            '<div class="result__placeholder" style="display:flex;">' +
                '<span class="spinner" style="display:inline-block;border-color:rgba(46,125,70,.25);border-top-color:var(--green-600);width:34px;height:34px;margin-bottom:16px;"></span>' +
                '<p>Analyzing your image&hellip;</p>' +
            '</div>';

        fetch("/predict", { method: "POST", body: formData })
            .then(function (response) {
                return response.json().catch(function () {
                    throw new Error("The server returned an unexpected response.");
                });
            })
            .then(function (data) {
                if (data && data.error) {
                    renderMessage(data.error, true);
                    return;
                }
                renderResult(data || {});
            })
            .catch(function () {
                renderMessage("Something went wrong while analyzing the image. Please try again.", true);
            })
            .finally(function () {
                detectBtn.classList.remove("is-loading");
                detectBtn.disabled = false;
            });
    });
})();
