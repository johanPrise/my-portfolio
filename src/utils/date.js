export const formatDate = (date, language, options) => new Intl.DateTimeFormat(language, options).format(date)
