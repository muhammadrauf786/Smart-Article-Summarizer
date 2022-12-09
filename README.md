# Smart Article Summarizer

A Research Utility Chrome Extension that instantly extracts the core text of any long-form article or blog post and generates a concise 3-bullet-point summary using AI.

## Features
- 1-Click summarization from the popup UI.
- Lightweight DOM extraction (ignores ads and navbars).
- Slices massive articles to the first 3000 words to prevent LLM token overflow.
- Connects securely to the OpenAI API using your own key.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Click the extension icon to set your OpenAI API key.

## Usage
- Navigate to any long article.
- Click the extension icon.
- Click "Summarize This Page".
- Enjoy your quick 3-bullet-point summary!

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS.
