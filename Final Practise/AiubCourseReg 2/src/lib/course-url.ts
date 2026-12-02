export function courseSlug(code: string) {
  return code.replace(" ", "-");
}

export function courseHref(code: string) {
  return `/registration/courses/${courseSlug(code)}`;
}
