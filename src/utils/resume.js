// src/utils/resume.js
/**
 * Attempt to download/open /resume.pdf only when a real PDF is hosted at public/resume.pdf.
 * Prevents Vite SPA fallback from downloading index.html as a broken PDF.
 */
export async function handleResumeDownload(event, onMissing) {
  event.preventDefault();
  try {
    const response = await fetch("/resume.pdf", { method: "HEAD" });
    const contentType = response.headers.get("content-type") || "";
    if (response.ok && contentType.toLowerCase().includes("pdf")) {
      const link = document.createElement("a");
      link.href = "/resume.pdf";
      link.download = "Akash_Mandave_Resume.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
      return true;
    }
  } catch {
    // Fall through to missing notice
  }

  if (typeof onMissing === "function") {
    onMissing(
      "Resume PDF not found yet. Add your actual resume at public/resume.pdf to enable download."
    );
  }
  return false;
}
