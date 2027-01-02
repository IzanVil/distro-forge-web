const STEP_FOOTER = /(<footer class="step-footer">.*?<\/footer>)/s;

const turnOffButtons = (html: string): string => html.replace(/<button\b(?![^>]*\sdisabled(?=[\s=>]))/g, '<button disabled');

const keepStepLinks = (html: string): string => html.replace(/(<a\b[^>]*?)\shref="(?!#\/step\/)[^"]*"/g, '$1');

const focusFileList = (html: string): string => html.replace(/(<ul\b[^>]*\sclass="preview-files")/g, '$1 tabindex="0"');

const withoutMainLandmark = (html: string): string => html.replace(/<main\b/g, '<div').replace(/<\/main>/g, '</div>');

export function lookOnly(html: string): string {
  const parts = html.split(STEP_FOOTER).map((part) => (STEP_FOOTER.test(part) ? part : turnOffButtons(part)));
  return withoutMainLandmark(focusFileList(keepStepLinks(parts.join(''))));
}
