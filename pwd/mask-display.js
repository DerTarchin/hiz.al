export const PASSWORD_MASK_CHAR = "✲";

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** On-screen preview: first two and last two characters, middle masked. */
export function maskPasswordForDisplay(password) {
  const length = password.length;
  if (length <= 4) return password;
  return (
    password.slice(0, 2)
    + PASSWORD_MASK_CHAR.repeat(length - 4)
    + password.slice(-2)
  );
}

/**
 * One column per character in both states, so the last two stay put when toggling.
 * Mask columns keep a full monospace cell; the glyph inside is scaled in CSS.
 */
export function passwordDisplayHtml(password, { revealed }) {
  const chars = Array.from(password);
  const hideMiddle = !revealed && chars.length > 4;
  const columns = chars.map((ch, index) => {
    const masked = hideMiddle && index >= 2 && index < chars.length - 2;
    const shown = masked ? PASSWORD_MASK_CHAR : ch;
    const cls = masked ? "password__char password__mask" : "password__char";
    const aria = masked ? ' aria-hidden="true"' : "";
    return `<span class="${cls}"${aria}><span class="password__glyph">${escapeHtml(shown)}</span></span>`;
  }).join("");
  return `<span class="password__value">${columns}</span>`;
}