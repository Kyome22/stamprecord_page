import queryString from "query-string";

type Language = "ja" | "en";

const toSupportedLanguage = (languageTag: unknown): Language | undefined => {
  if (typeof languageTag !== "string") {
    return undefined;
  }
  const primaryLanguage = languageTag.toLowerCase().split("-")[0];
  return primaryLanguage === "ja" || primaryLanguage === "en" ? primaryLanguage : undefined;
};

export const resolveLanguage = (): Language => {
  const requestedLanguage = toSupportedLanguage(queryString.parse(window.location.search).lang);
  const browserLanguage = navigator.languages.map(toSupportedLanguage).find((language) => language !== undefined);
  return requestedLanguage ?? browserLanguage ?? "en";
};
