# Product Requirements Document (PRD)

**Project Title:** Smart Article Summarizer
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Students, Researchers, Casual Readers.

## 1. Executive Summary & Objective
A 1-click extension for reading long-form content. When a user is on a lengthy blog post or news article, clicking the extension icon instantly scrapes the main article text (ignoring nav bars and footers) and displays a 3-bullet-point summary in the popup window.

## 2. Core Features & Capabilities
- **Readability Extraction:** Uses a lightweight script (similar to Mozilla's Readability.js) in the content script to strip away ads, sidebars, and menus, capturing only the core `<article>` or `<p>` tags.
- **Popup UI:** A clean, minimalist `popup.html` that shows a loading spinner while the LLM generates the summary.
- **Save to Notion (Optional):** A button to export the generated summary via webhooks.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Smart_Article_Summarizer/
├── Smart_Article_Summarizer_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Research Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Start Smart Article Summarizer`.
  - **Commit 2:** Message: `Add DOM extraction logic to content script`.
  - **Commit 3:** Message: `Build popup UI and connect to background LLM worker`.

## 5. Security & Edge Cases
- **Token Limits:** Some articles (like Wikipedia pages) are massively long. The content script MUST slice the extracted text to the first ~3,000 words before sending it to the background script to prevent OpenAI `token_limit_exceeded` errors.
