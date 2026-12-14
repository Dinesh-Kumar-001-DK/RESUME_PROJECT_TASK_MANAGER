// Picks the readable message from an API error, or uses a fallback.
export function getErrorMessage(error, fallbackMessage) {
  if (
    error &&
    error.response &&
    error.response.data &&
    error.response.data.message
  ) {
    return error.response.data.message;
  }
  return fallbackMessage;
}

// Shows a due date as "14 Dec 2026", or a fallback when it is empty.
export function formatDueDate(value) {
  if (!value) {
    return "No due date";
  }
  const date = new Date(value + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
