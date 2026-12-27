# Smart Article Summarizer: Three Bullet Article Summary Sketch, Honest Limits

A Manifest V3 Chrome extension sketch: click the popup button, extract page text, slice it to three thousand words, and ask a language model for a three bullet summary. Narrow permissions. A trustworthy research utility is not yet built.

Write-up with honest limits: https://muhammadrauf.com/smart-article-summarizer-chrome-extension-three-bullets/

## Honest scope first

This is an educational sketch. Read this before trusting the bullets.

- Extraction takes the first article element, else every paragraph on the page. Related cards, comments, captions, cookie text, and footer copy can enter, while the main story in a second element is missed. Headings, lists, tables, and quotes lose structure. Title, author, date, and source address are never captured.
- Text is sliced to the first 3000 words with no truncation notice. Conclusions and caveats at the end of long articles vanish, and the summary still presents as the whole article. No chunking, section sampling, or merge pass. No minimum length check for paywall or consent pages.
- Model reply and error messages are inserted into the popup as raw HTML. Article text is untrusted and can steer markup into a privileged extension context. Render as text instead.
- The popup stores nothing. Close it and the summary is gone. No copy button, save, history, or source link. The optional notes export in the plan was never built.
- Extraction script is reinjected on every click, adding another listener. Injection and messaging errors are not checked, so restricted pages fail with one vague message. No cancel or timeout.
- Manifest declares storage, activeTab, and scripting, but no host permission for the model endpoint, so the central request may fail on a clean install.
- API key stored plain in extension local storage and shown back in the popup. Empty save does nothing silently. No validation, clear control, or test request. Popup never discloses that article text leaves the browser for a model provider.
- Older hardcoded model, no output cap, timeout, or retry. Response handling reaches for the first choice unchecked. Prompt does not preserve numbers, names, uncertainty, or article language, and page instructions can steer it.
- Icon file is eleven bytes of dummy text with a png name. No tests.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Article-Summarizer.git
cd Smart-Article-Summarizer
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, and select this folder.
```

## Usage

Save a valid key in the popup, open a clean long article, and click Summarize This Page. Treat the result as a trailer for the opening of the article, not the whole argument, and copy it before closing the popup because nothing is stored.

## Testing

No tests exist in this repository. Syntax checks were run on the JavaScript files on 27 December 2026: background, popup, and extraction scripts all pass, and the manifest validated as JSON. No browser, extension, web page, or model was run. This README is based on a static trace of the committed source.

## Build order

1. Choose the main content node by scoring, not first tag.
2. Capture title, author, date, and source address.
3. Say when text was truncated and what fraction was read.
4. Chunk long articles and merge section summaries.
5. Render model output as text, never raw HTML.
6. Keep the summary with copy, save, and history.
7. Declare host permission and check messaging errors.
8. Disclose that article text goes to the provider.
9. Validate the key, add clear control and real icon.
10. Tests for related cards, paywalls, long pages, bad replies.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every extraction claim needs a page fixture.

## License

MIT, see [LICENSE](LICENSE).
