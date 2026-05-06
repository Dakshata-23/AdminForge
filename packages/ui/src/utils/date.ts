export const formatDateTime = (
  value: string | Date,
  locale = "en-US",
  options: Intl.DateTimeFormatOptions = {
    dateStyle: "medium",
    timeStyle: "short"
  }
) => new Intl.DateTimeFormat(locale, options).format(new Date(value));
