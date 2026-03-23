function formatAlias(alias) {
    if (!alias) return '';
    return alias.replace(/_/g, ' ');
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof emojiList === 'undefined') {
        document.getElementById('emoji-container').innerHTML = 
            '<div class="no-results">Error: Emoji list not found</div>';
        return;
    }
    
    displayEmojis(emojiList);

    setupSearch();
});

function displayEmojis(emojis) {
    const container = document.getElementById('emoji-container');
    
    if (!emojis || emojis.length === 0) {
        container.innerHTML = '<div class="no-results">No emojis found 😕</div>';
        return;
    }
    
    container.innerHTML = '';
    
    emojis.forEach(emoji => {
        const emojiCard = document.createElement('div');
        emojiCard.className = 'emoji-card';
        
        const symbol = emoji.emoji || '❓';
        const description = emoji.description || 'No description';
        const category = emoji.category || 'Miscellaneous';
        
        
        let formattedAlias = '';
        if (emoji.aliases && emoji.aliases.length > 0) {
            formattedAlias = emoji.aliases.map(alias => formatAlias(alias)).join(', ');
        }
        
        emojiCard.innerHTML = `
            ${formattedAlias ? `<div class="emoji-aliases">${formattedAlias}</div>` : ''}
            <div class="emoji-symbol">${symbol}</div>
            <div class="emoji-description">${description}</div>
            <div class="emoji-category">${category}</div>
        `;

        emojiCard.addEventListener('click', () => {
            copyToClipboard(symbol);
            showTooltip(emojiCard, `Copied ${symbol}!`);
        });
        
        container.appendChild(emojiCard);
    });
}

function setupSearch() {
    const searchInput = document.getElementById('emojee-Search');
    const searchButton = document.querySelector('button');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            displayEmojis(emojiList);
            return;
        }
        
        const filtered = emojiList.filter(emoji => {
            const description = (emoji.description || '').toLowerCase();
            const category = (emoji.category || '').toLowerCase();
            
            let aliases = '';
            if (emoji.aliases) {
                aliases = emoji.aliases.map(alias => formatAlias(alias)).join(' ').toLowerCase();
            }
            
            const tags = emoji.tags ? emoji.tags.join(' ').toLowerCase() : '';
            
            return description.includes(searchTerm) || 
                category.includes(searchTerm) || 
                aliases.includes(searchTerm) ||
                tags.includes(searchTerm);
        });
        
        displayEmojis(filtered);
    }

    searchInput.addEventListener('input', performSearch);
    
    
    searchButton.addEventListener('click', performSearch);
    
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied:', text);
    }).catch(err => {
        console.error('Failed to copy:', err);
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
}

function showTooltip(element, message) {
    const tooltip = document.createElement('div');
    tooltip.className = 'copy-tooltip';
    tooltip.textContent = message;
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + rect.width / 2 - 40 + 'px';
    tooltip.style.top = rect.top - 30 + 'px';
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.remove();
    }, 1000);
}