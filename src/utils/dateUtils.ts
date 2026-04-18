export function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

export function getCurrentTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
