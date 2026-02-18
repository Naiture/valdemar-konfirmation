---
description: "Take screenshots of the site at different viewport sizes"
---

# Screenshot Site

1. Ensure a local server is running at http://localhost:8080
   If not, start one: `python3 -m http.server 8080 &`

2. Use the Chrome MCP tools (if available) to take screenshots:
   - Navigate to http://localhost:8080
   - Resize to 375x812 (mobile) -> take screenshot
   - Resize to 768x1024 (tablet) -> take screenshot
   - Resize to 1440x900 (desktop) -> take screenshot

3. If Chrome MCP is not available, tell the user:
   "Chrome MCP is not connected. Please open http://localhost:8080 in your browser to preview the site manually."

4. Analyze the screenshots for visual issues:
   - Layout breaks
   - Text overflow
   - Image sizing
   - Spacing inconsistencies
   - Navigation usability

5. Report findings and suggest fixes
