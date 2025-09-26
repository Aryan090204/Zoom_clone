// Lobby room joining functionality

document.getElementById('join-btn').addEventListener('click', () => {
    let roomName = document.getElementById('room-name').value.trim()

    if(roomName) {
        // Redirect to video call page with room parameter
        window.location.href = `index.html?room=${encodeURIComponent(roomName)}`
    } else {
        alert('Please enter a room name!')
        document.getElementById('room-name').focus()
    }
})

// Allow Enter key to join room
document.getElementById('room-name').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('join-btn').click()
    }
})

// Focus on input field when page loads
window.addEventListener('load', () => {
    document.getElementById('room-name').focus()
})

console.log('🏠 Lobby loaded - Enter room name to start video call!')