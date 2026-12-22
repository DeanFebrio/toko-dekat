/** Only same-origin paths, so `?next=` cannot send the buyer to another site. */
export function safeNextPath(value: unknown) {
  return typeof value === "string" &&
    value.length <= 200 &&
    /^\/(?![/\\])[^\s\\]*$/.test(value)
    ? value
    : "/pesanan";
}
