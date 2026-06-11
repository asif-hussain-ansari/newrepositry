// Button aur Message elements ko select karein
const actionButton = document.getElementById('actionBtn');
const dynamicMessage = document.getElementById('message');

// Button par click event listener lagayein
actionButton.addEventListener('click', function() {
    // Hidden class ko remove/toggle karein message dikhane ke liye
    dynamicMessage.classList.toggle('hidden');
    
    // Button ka text change karein
    if (!dynamicMessage.classList.contains('hidden')) {
        actionButton.textContent = 'Close Message';
    } else {
        actionButton.textContent = 'Click Me!';
    }
});
