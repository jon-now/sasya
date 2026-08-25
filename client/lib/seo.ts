export function setPageMeta(title: string, description: string) {
  document.title = title;
  const descriptionTag = document.querySelector('meta[name="description"]');
  descriptionTag?.setAttribute("content", description);
}
