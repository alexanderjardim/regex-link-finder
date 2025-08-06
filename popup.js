document.addEventListener('DOMContentLoaded', function() {
    const regexInput = document.getElementById('regexInput');
    const findLinksBtn = document.getElementById('findLinks');
    const listAllLinksBtn = document.getElementById('listAllLinks');
    const statusDiv = document.getElementById('status');
    const resultsDiv = document.getElementById('results');
    const exportSection = document.getElementById('export-section');
    const exportBtn = document.getElementById('exportBtn');
    const exportFormat = document.getElementById('exportFormat');
    
    let currentLinks = [];
    let currentSortBy = 'url';
    let lastSearchType = '';
    let lastPattern = '';

    // Load saved regex pattern with error handling
    try {
        chrome.storage.local.get(['savedRegex'], function(result) {
            if (chrome.runtime.lastError) {
                console.log('Storage get error:', chrome.runtime.lastError);
                return;
            }
            if (result && result.savedRegex) {
                regexInput.value = result.savedRegex;
            }
        });
    } catch (error) {
        console.log('Storage not available:', error);
    }

    // Save regex pattern when input changes
    regexInput.addEventListener('input', function() {
        try {
            chrome.storage.local.set({savedRegex: regexInput.value}, function() {
                if (chrome.runtime.lastError) {
                    console.log('Storage set error:', chrome.runtime.lastError);
                }
            });
        } catch (error) {
            console.log('Storage not available:', error);
        }
    });

    findLinksBtn.addEventListener('click', function() {
        console.log('Find Links button clicked');
        const regexPattern = regexInput.value.trim();
        
        if (!regexPattern) {
            showError('Please enter a regex pattern');
            return;
        }

        // Test if regex is valid
        try {
            new RegExp(regexPattern, 'i');
        } catch (e) {
            showError('Invalid regex pattern: ' + e.message);
            return;
        }

        findLinks(regexPattern, false);
    });

    listAllLinksBtn.addEventListener('click', function() {
        console.log('List All Links button clicked');
        findLinks('', true);
    });

    exportBtn.addEventListener('click', function() {
        exportLinks();
    });

    function findLinks(regexPattern, getAllLinks) {
        console.log('findLinks called with:', { regexPattern, getAllLinks });
        
        lastSearchType = getAllLinks ? 'all' : 'regex';
        lastPattern = regexPattern;
        
        statusDiv.textContent = getAllLinks ? 'Loading all links...' : 'Searching for links...';
        resultsDiv.innerHTML = '';
        exportSection.style.display = 'none';
        
        // Disable buttons during search
        findLinksBtn.disabled = true;
        listAllLinksBtn.disabled = true;

        // Get current active tab
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            console.log('Current tab:', tabs[0]);
            
            if (!tabs[0]) {
                showError('No active tab found');
                findLinksBtn.disabled = false;
                listAllLinksBtn.disabled = false;
                return;
            }

            // First, try to inject the content script
            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                files: ['content.js']
            }).then(() => {
                console.log('Content script injected successfully');
                
                // Wait a bit for the script to load
                setTimeout(() => {
                    // Now send the message
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: getAllLinks ? 'getAllLinks' : 'findLinks',
                        regex: regexPattern
                    }, function(response) {
                        console.log('Response received:', response);
                        
                        // Re-enable buttons
                        findLinksBtn.disabled = false;
                        listAllLinksBtn.disabled = false;

                        if (chrome.runtime.lastError) {
                            console.error('Runtime error:', chrome.runtime.lastError);
                            showError('Error: ' + chrome.runtime.lastError.message);
                            return;
                        }

                        if (response && response.links) {
                            currentLinks = response.links;
                            displayResults(currentLinks, regexPattern, getAllLinks);
                        } else {
                            console.error('Invalid response:', response);
                            showError('No response from content script');
                        }
                    });
                }, 100);
            }).catch(error => {
                console.error('Failed to inject content script:', error);
                
                // Fallback: try sending message anyway (in case script is already injected)
                chrome.tabs.sendMessage(tabs[0].id, {
                    action: getAllLinks ? 'getAllLinks' : 'findLinks',
                    regex: regexPattern
                }, function(response) {
                    console.log('Fallback response:', response);
                    
                    // Re-enable buttons
                    findLinksBtn.disabled = false;
                    listAllLinksBtn.disabled = false;

                    if (chrome.runtime.lastError) {
                        showError('Error: Content script not loaded. Please refresh the page and try again.');
                        return;
                    }

                    if (response && response.links) {
                        currentLinks = response.links;
                        displayResults(currentLinks, regexPattern, getAllLinks);
                    } else {
                        showError('No valid response received');
                    }
                });
            });
        });
    }

    function showError(message) {
        statusDiv.innerHTML = `<div class="error">${message}</div>`;
        resultsDiv.innerHTML = '';
        exportSection.style.display = 'none';
        currentLinks = [];
        console.error('Error shown:', message);
    }

    function getDomain(url) {
        try {
            return new URL(url).hostname;
        } catch (e) {
            return 'unknown';
        }
    }

    function sortLinks(links, sortBy) {
        return [...links].sort((a, b) => {
            switch (sortBy) {
                case 'domain':
                    const domainA = getDomain(a.url);
                    const domainB = getDomain(b.url);
                    return domainA.localeCompare(domainB);
                case 'text':
                    return a.text.localeCompare(b.text);
                case 'url':
                default:
                    return a.url.localeCompare(b.url);
            }
        });
    }

    function displayResults(links, pattern, isAllLinks) {
        console.log('Displaying results:', { linksCount: links.length, pattern, isAllLinks });
        
        if (links.length === 0) {
            statusDiv.textContent = '';
            resultsDiv.innerHTML = '<div class="no-results">No links found on this page</div>';
            exportSection.style.display = 'none';
            return;
        }

        // Show export section
        exportSection.style.display = 'block';

        const sortedLinks = sortLinks(links, currentSortBy);
        const linkType = isAllLinks ? 'link(s)' : 'matching link(s)';
        
        statusDiv.innerHTML = `
            <div class="results-header">
                <span>Found ${links.length} ${linkType}:</span>
                <div class="sort-options">
                    Sort by: 
                    <button class="sort-button ${currentSortBy === 'url' ? 'active' : ''}" data-sort="url">URL</button>
                    <button class="sort-button ${currentSortBy === 'domain' ? 'active' : ''}" data-sort="domain">Domain</button>
                    <button class="sort-button ${currentSortBy === 'text' ? 'active' : ''}" data-sort="text">Text</button>
                </div>
            </div>
        `;
        
        const linksHtml = sortedLinks.map(link => `
            <div class="link-item ${isAllLinks ? 'all-links' : ''}">
                <a href="${escapeHtml(link.url)}" class="link-url" target="_blank" title="${escapeHtml(link.url)}">
                    ${escapeHtml(link.url)}
                </a>
                <div class="link-text">Text: "${escapeHtml(link.text)}"</div>
                <div class="link-domain">Domain: ${escapeHtml(getDomain(link.url))}</div>
            </div>
        `).join('');

        resultsDiv.innerHTML = linksHtml;

        // Add event listeners for sort buttons
        document.querySelectorAll('.sort-button').forEach(button => {
            button.addEventListener('click', function() {
                currentSortBy = this.dataset.sort;
                displayResults(currentLinks, pattern, isAllLinks);
            });
        });
    }

    function exportLinks() {
        if (currentLinks.length === 0) {
            showExportMessage('No links to export', 'error');
            return;
        }

        exportBtn.disabled = true;
        
        // Get current tab info for filename
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            const currentTab = tabs[0];
            const domain = getDomain(currentTab.url);
            const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
            
            let filename;
            if (lastSearchType === 'all') {
                filename = `all-links_${domain}_${timestamp}.txt`;
            } else {
                const patternSafe = lastPattern.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
                filename = `regex-links_${patternSafe}_${domain}_${timestamp}.txt`;
            }

            const content = generateExportContent();
            
            // Create blob and download
            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            
            chrome.downloads.download({
                url: url,
                filename: filename,
                saveAs: false
            }, function(downloadId) {
                exportBtn.disabled = false;
                
                if (chrome.runtime.lastError) {
                    showExportMessage('Export failed: ' + chrome.runtime.lastError.message, 'error');
                    console.error('Download error:', chrome.runtime.lastError);
                } else {
                    showExportMessage(`Exported ${currentLinks.length} links to ${filename}`, 'success');
                    console.log('Download started with ID:', downloadId);
                }
                
                // Clean up the URL object
                setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
            });
        });
    }

    function generateExportContent() {
        const format = exportFormat.value;
        const timestamp = new Date().toISOString();
        const sortedLinks = sortLinks(currentLinks, currentSortBy);
        
        let content = `# Link Export Report\n`;
        content += `# Generated: ${timestamp}\n`;
        content += `# Search Type: ${lastSearchType === 'all' ? 'All Links' : 'Regex Search'}\n`;
        if (lastSearchType === 'regex') {
            content += `# Regex Pattern: ${lastPattern}\n`;
        }
        
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            content += `# Source URL: ${tabs[0].url}\n`;
        });
        
        content += `# Total Links Found: ${currentLinks.length}\n`;
        content += `# Export Format: ${format}\n`;
        content += `# Sorted By: ${currentSortBy}\n`;
        content += `\n${'='.repeat(80)}\n\n`;

        sortedLinks.forEach((link, index) => {
            const linkNumber = (index + 1).toString().padStart(3, '0');
            
            switch (format) {
                case 'urls-only':
                    content += `${link.url}\n`;
                    break;
                    
                case 'urls-and-text':
                    content += `${linkNumber}. ${link.url}\n`;
                    if (link.text && link.text !== '(no text)') {
                        content += `     Text: ${link.text}\n`;
                    }
                    content += `\n`;
                    break;
                    
                case 'detailed':
                default:
                    content += `${linkNumber}. URL: ${link.url}\n`;
                    content += `     Text: ${link.text}\n`;
                    content += `     Domain: ${getDomain(link.url)}\n`;
                    content += `\n`;
                    break;
            }
        });

        content += `\n${'='.repeat(80)}\n`;
        content += `End of report - ${currentLinks.length} total links\n`;

        return content;
    }

    function showExportMessage(message, type) {
        const existingMessage = exportSection.querySelector('.export-success, .export-error');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `export-${type}`;
        messageDiv.textContent = message;
        exportSection.appendChild(messageDiv);

        // Remove message after 3 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 3000);
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Allow Enter key to trigger search
    regexInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            findLinksBtn.click();
        }
    });
});