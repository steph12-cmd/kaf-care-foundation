// Sends a form's details to our server, which then emails them.
// Returns true if the email was sent, false if anything went wrong.
export async function sendForm(
  type: "contact" | "volunteer",
  data: Record<string, string>
): Promise<boolean> {
  try {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...data }),
    });
    return response.ok;
  } catch {
    return false; // no internet, or the server could not be reached
  }
}