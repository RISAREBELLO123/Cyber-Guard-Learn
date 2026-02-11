## Packages
react-markdown | For rendering AI responses with formatting
remark-gfm | GitHub Flavored Markdown support for react-markdown
date-fns | Formatting timestamps

## Notes
The chat endpoint /api/conversations/:id/messages uses POST with SSE-style streaming response.
Frontend must use fetch() + getReader() to consume the stream, as standard EventSource doesn't support POST.
