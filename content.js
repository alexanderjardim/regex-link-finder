console.log('Content script loaded');

// Listen for messages from popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    console.log('Message received in content script:', request);
    
    try {
        if (request.action === 'findLinks') {
            const links = findMatchingLinks(request.regex);
            console.log('Found matching links:', links.length);
            sendResponse({links: links});
        } else if (request.action === 'getAllLinks') {
            const links = getAllLinks();
            console.log('Found all links:', links.length);
            sendResponse({links: links});
        } else {
            console.log('Unknown action:', request.action);
            sendResponse({links: []});
        }
    } catch (error) {
        console.error('Error in content script:', error);
        sendResponse({links: [], error: error.message});
    }
    
    return true; // Keep the message channel open for async response
});

function findMatchingLinks(regexPattern) {
    console.log('Finding matching links for pattern:', regexPattern);
    const matchingLinks = [];
    
    try {
        const regex = new RegExp(regexPattern, 'i');
        
        // Find all anchor tags
        const allLinks = document.querySelectorAll('a[href]');
        console.log('Total anchor tags found:', allLinks.length);
        
        allLinks.forEach((link, index) => {
            const href = link.href;
            const text = link.textContent.trim();
            
            // Test both href and text content against the regex
            if (regex.test(href) || regex.test(text)) {
                matchingLinks.push({
                    url: href,
                    text: text || '(no text)'
                });
            }
        });
        
        console.log('Links before deduplication:', matchingLinks.length);
        
        // Remove duplicates based on URL
        const uniqueLinks = matchingLinks.filter((link, index, self) => 
            index === self.findIndex(l => l.url === link.url)
        );
        
        console.log('Links after deduplication:', uniqueLinks.length);
        return uniqueLinks;
        
    } catch (error) {
        console.error('Error in findMatchingLinks:', error);
        return [];
    }
}

function getAllLinks() {
    console.log('Getting all links');
    const allLinks = [];
    
    try {
        // Find all anchor tags with href attributes
        const linkElements = document.querySelectorAll('a[href]');
        console.log('Total anchor elements found:', linkElements.length);
        
        linkElements.forEach((link, index) => {
            const href = link.href;
            const text = link.textContent.trim();
            
            console.log(`Link ${index + 1}:`, { href, text: text.substring(0, 50) });
            
            // Skip empty hrefs, javascript:, and hash-only links
            if (href && 
                !href.startsWith('javascript:') && 
                href !== window.location.href + '#' && 
                href !== '#') {
                
                allLinks.push({
                    url: href,
                    text: text || '(no text)'
                });
            }
        });
        
        console.log('Links before deduplication:', allLinks.length);
        
        // Remove duplicates based on URL
        const uniqueLinks = allLinks.filter((link, index, self) => 
            index === self.findIndex(l => l.url === link.url)
        );
        
        console.log('Links after deduplication:', uniqueLinks.length);
        return uniqueLinks;
        
    } catch (error) {
        console.error('Error in getAllLinks:', error);
        return [];
    }
}