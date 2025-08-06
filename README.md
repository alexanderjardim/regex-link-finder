## README.md

```markdown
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
   ```

2. **Open Chrome Extensions**:
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)

3. **Load the Extension**:
   - Click "Load unpacked"
   - Select the project folder

4. **Pin the Extension** (optional):
   - Click the extensions icon in the toolbar
   - Pin "Regex Link Finder" for easy access

## Usage

### Finding Links with Regex

1. Click the extension icon in your toolbar
2. Enter a regex pattern in the input field
3. Click "Find Links" to search
4. View results with clickable links

### Listing All Links

1. Click the extension icon
2. Click "List All Links" (no regex needed)
3. Browse all links found on the page

### Exporting Results

1. After finding links, choose an export format:
   - **URLs only**: Just the URLs, one per line
   - **URLs with text**: URLs with their link text
   - **Detailed**: Full information (URL, text, domain)
2. Click "Export to TXT"
3. File downloads automatically to your Downloads folder

## Example Regex Patterns

| Pattern | Description | Example Matches |
|---------|-------------|-----------------|
| `github\.com` | GitHub links | https://github.com/user/repo |
| `\.pdf$` | PDF files | https://example.com/document.pdf |
| `mailto:` | Email links | mailto:contact@example.com |
| `https://.*\.jpg` | HTTPS image links | https://site.com/image.jpg |
| `twitter\.com\|facebook\.com` | Social media | Links to Twitter or Facebook |
| `\d{4}` | Links with 4 digits | Any URL containing 4 consecutive numbers |
| `download` | Download-related | Links containing "download" in URL or text |

## File Structure

```
regex-link-finder/
├── manifest.json          # Extension configuration
├── popup.html            # Main UI layout
├── popup.css            # Styling
├── popup.js             # Main logic and UI handling
├── content.js           # Page content analysis
├── README.md            # This file
└── .gitignore          # Git ignore rules
```

## Technical Details

### Permissions Used

- **activeTab**: Access current tab content
- **scripting**: Inject content scripts
- **storage**: Save user preferences
- **downloads**: Export files to local system

### Browser Support

- Chrome 88+ (Manifest V3)
- Chromium-based browsers (Edge, Brave, Opera, etc.)

### Architecture

The extension uses a popup-based architecture:

1. **popup.js**: Handles UI interactions and coordinates between components
2. **content.js**: Injected into web pages to analyze DOM and find links
3. **Chrome APIs**: Used for tab management, storage, and file downloads

## Export File Format

Exported files include metadata headers and are named descriptively:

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
```

## Development

### Setup Development Environment

1. Clone the repository
2. Make changes to the source files
3. Reload extension in `chrome://extensions/`
4. Test changes on various websites

### Adding Features

Key files to modify:
- **popup.html**: Add new UI elements
- **popup.css**: Style new components
- **popup.js**: Add functionality and event handlers
- **content.js**: Modify link detection logic
- **manifest.json**: Add new permissions if needed

### Debugging

1. **Extension Errors**: Check `chrome://extensions/` for error messages
2. **Popup Console**: Right-click extension icon → "Inspect popup"
3. **Content Script**: Use browser DevTools on the target page
4. **Background Issues**: Check extension service worker in DevTools

## Common Issues & Solutions

### "No response from content script"
- **Cause**: Content script failed to load
- **Solution**: Refresh the target page and try again

### "Extension context invalidated"  
- **Cause**: Extension was reloaded while popup was open
- **Solution**: Close popup and click extension icon again

### Export button not working
- **Cause**: Downloads permission issue
- **Solution**: Check that downloads permission is enabled

### Regex not working
- **Cause**: Invalid regex syntax
- **Solution**: Test your regex pattern in a regex tester first

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make changes and test thoroughly
4. Commit with clear messages: `git commit -m "Add new feature"`
5. Push and create a Pull Request

## Privacy

This extension:
- ✅ Only accesses the currently active tab when you click the buttons
- ✅ Does not collect or transmit any personal data
- ✅ Stores only your last regex pattern locally
- ✅ Works entirely offline after installation
- ✅ Does not make any network requests

## Changelog

### v1.0.0
- Initial release
- Regex pattern matching
- List all links functionality  
- Multiple export formats
- Sort by URL, domain, or text
- Local storage for regex patterns

## Support

If you encounter issues:

1. Check the [Common Issues](#common-issues--solutions) section
2. Enable Developer Tools and check for console errors
3. Create an issue with:
   - Chrome version
   - Extension version  
   - Steps to reproduce
   - Console error messages (if any)