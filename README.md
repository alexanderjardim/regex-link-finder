# Regex Link Finder Chrome Extension

A powerful Chrome extension that helps you find and export links on web pages using regex patterns or view all links at once.

## Features

- 🔍 **Regex Search**: Find links matching custom regex patterns
- 📋 **List All Links**: View all links on the current page
- 🎯 **Smart Filtering**: Search both URLs and link text content
- 📊 **Multiple Sorting**: Sort results by URL, domain, or text
- 💾 **Export to TXT**: Save results in multiple formats
- 🎨 **Clean UI**: Intuitive popup interface with visual feedback
- 💭 **Remember Settings**: Saves your last regex pattern

## Installation

### From Source (Developer Mode)

1. **Download or Clone** this repository:
   ```bash
   git clone https://github.com/yourusername/regex-link-finder.git
   cd regex-link-finder

2. **Open Chrome Extensions**:

Navigate to chrome://extensions/
Enable "Developer mode" (toggle in top right)

3. **Load the Extension**:

Click "Load unpacked"
Select the project folder


4. **Pin the Extension (optional)**:

Click the extensions icon in the toolbar
Pin "Regex Link Finder" for easy access



## Usage

### Finding Links with Regex

Click the extension icon in your toolbar
Enter a regex pattern in the input field
Click "Find Links" to search
View results with clickable links

### Listing All Links

Click the extension icon
Click "List All Links" (no regex needed)
Browse all links found on the page

### Exporting Results

After finding links, choose an export format:

URLs only: Just the URLs, one per line
URLs with text: URLs with their link text
Detailed: Full information (URL, text, domain)

### Click "Export to TXT"

File downloads automatically to your Downloads folder


## Technical Details

### Permissions Used

activeTab: Access current tab content
scripting: Inject content scripts
storage: Save user preferences
downloads: Export files to local system

### Browser Support

Chrome 88+ (Manifest V3)
Chromium-based browsers (Edge, Brave, Opera, etc.)

## Architecture

The extension uses a popup-based architecture:

popup.js: Handles UI interactions and coordinates between components
content.js: Injected into web pages to analyze DOM and find links
Chrome APIs: Used for tab management, storage, and file downloads

## Export File Format

Exported files include metadata headers and are named descriptively:
Copy
```
# Link Export Report
# Generated: 2024-01-15T10:30:45.123Z
# Search Type: Regex Search
# Regex Pattern: github\.com
# Source URL: https://example.com
# Total Links Found: 15
# Export Format: detailed
# Sorted By: domain

================================================================================

001. URL: https://github.com/user/repo
     Text: View on GitHub
     Domain: github.com

002. URL: https://github.com/another/project
     Text: Source Code
     Domain: github.com
Development
Setup Development Environment

Clone the repository
Make changes to the source files
Reload extension in chrome://extensions/
Test changes on various websites
```

## Adding Features

### Key files to modify:

popup.html: Add new UI elements
popup.css: Style new components
popup.js: Add functionality and event handlers
content.js: Modify link detection logic
manifest.json: Add new permissions if needed

Debugging

Extension Errors: Check chrome://extensions/ for error messages
Popup Console: Right-click extension icon → "Inspect popup"
Content Script: Use browser DevTools on the target page
Background Issues: Check extension service worker in DevTools

Common Issues & Solutions
"No response from content script"

Cause: Content script failed to load
Solution: Refresh the target page and try again

"Extension context invalidated"

Cause: Extension was reloaded while popup was open
Solution: Close popup and click extension icon again

Export button not working

Cause: Downloads permission issue
Solution: Check that downloads permission is enabled

Regex not working

Cause: Invalid regex syntax
Solution: Test your regex pattern in a regex tester first

Contributing

Fork the repository
Create a feature branch: git checkout -b feature-name
Make changes and test thoroughly
Commit with clear messages: git commit -m "Add new feature"
Push and create a Pull Request

Privacy
This extension:

✅ Only accesses the currently active tab when you click the buttons
✅ Does not collect or transmit any personal data
✅ Stores only your last regex pattern locally
✅ Works entirely offline after installation
✅ Does not make any network requests

Changelog
v1.0.0

Initial release
Regex pattern matching
List all links functionality
Multiple export formats
Sort by URL, domain, or text
Local storage for regex patterns

Support
If you encounter issues:

Check the Common Issues section
Enable Developer Tools and check for console errors
Create an issue with:

Chrome version
Extension version
Steps to reproduce
Console error messages (if any)

Made for developers and researchers who work with web links