export const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
};

export const repoName = (repoUrl = "") => {
  const clean = repoUrl.replace(/\.git$/, "");
  return clean.split("/").filter(Boolean).at(-1) || repoUrl;
};

export const asArray = (value) => {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};
