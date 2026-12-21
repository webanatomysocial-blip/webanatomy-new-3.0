const EXPIRED_MESSAGE =
  "Your login session has expired. Open /admin in a new tab, log in again, then come back here and retry. Nothing on this page has been lost.";

// Fetch for admin API calls: turns the server's bare "Unauthorized" into a message that says what to do,
// without leaving the page (so unsaved editor content survives).
export async function adminFetch(url, options = {}) {
  const res = await fetch(url, { credentials: "include", ...options });
  if (res.status !== 401) return res;
  return new Response(JSON.stringify({ status: "error", message: EXPIRED_MESSAGE }), {
    status: 401,
    headers: { "Content-Type": "application/json" },
  });
}
