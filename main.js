const APP_ID = '3912a3e934814826864ca012eb8661cb'
const TOKEN = null
const CHANNEL = getChannelName()

let UID = String(Math.floor(Math.random() * 10000))

let localStream
let remoteStream
let peerConnection
let client
let channel

const servers = {
    iceServers: [
        {
            urls: ['stun:stun1.l.google.com:19302', 'stun:stun2.l.google.com:19302']
        }
    ]
}

let constraints = {
    video: {
        width: {min: 640, ideal: 1920, max: 1920},
        height: {min: 480, ideal: 1080, max: 1080},
    },
    audio: true
}

// Get channel name from URL
function getChannelName() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('room') || 'main';
}

// Initialize application
let init = async () => {
    try {
        // Get user media
        localStream = await navigator.mediaDevices.getUserMedia({video: true, audio: true})
        document.getElementById('user-1').srcObject = localStream

        // Initialize Agora RTM
        client = AgoraRTM.createInstance(APP_ID)
        await client.login({uid: UID, token: TOKEN})

        channel = client.createChannel(CHANNEL)
        await channel.join()

        // Set up event listeners
        channel.on('MemberJoined', handleUserJoined)
        channel.on('MemberLeft', handleUserLeft)
        client.on('MessageFromPeer', handleMessageFromPeer)

        console.log('Joined room:', CHANNEL)
        console.log('User ID:', UID)

    } catch (error) {
        console.error('Error initializing:', error)
        alert('Error starting video call. Please check your camera and microphone permissions.')
    }
}

// Handle when another user joins
let handleUserJoined = async (MemberId) => {
    console.log('A new user joined the channel:', MemberId)
    createOffer(MemberId)
}

// Handle when user leaves
let handleUserLeft = (MemberId) => {
    console.log('User left:', MemberId)
    document.getElementById('user-2').srcObject = null
    if (peerConnection) {
        peerConnection.close()
        peerConnection = null
    }
}

// Handle messages from peer
let handleMessageFromPeer = async (message, MemberId) => {
    try {
        message = JSON.parse(message.text)
        console.log('Message received:', message.type)

        if (message.type === 'offer') {
            createAnswer(MemberId, message.offer)
        }

        if (message.type === 'answer') {
            addAnswer(message.answer)
        }

        if (message.type === 'candidate') {
            if (peerConnection) {
                await peerConnection.addIceCandidate(message.candidate)
            }
        }
    } catch (error) {
        console.error('Error handling message:', error)
    }
}

// Create peer connection
let createPeerConnection = async (MemberId) => {
    peerConnection = new RTCPeerConnection(servers)

    // Set up remote stream
    remoteStream = new MediaStream()
    document.getElementById('user-2').srcObject = remoteStream

    // Ensure local stream is available
    if (!localStream) {
        localStream = await navigator.mediaDevices.getUserMedia({video: true, audio: true})
        document.getElementById('user-1').srcObject = localStream
    }

    // Add local tracks to peer connection
    localStream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, localStream)
    })

    // Handle remote tracks
    peerConnection.ontrack = (event) => {
        event.streams[0].getTracks().forEach((track) => {
            remoteStream.addTrack(track)
        })
    }

    // Handle ICE candidates
    peerConnection.onicecandidate = async (event) => {
        if (event.candidate) {
            console.log('New ICE candidate:', event.candidate)
            try {
                await client.sendMessageToPeer({
                    text: JSON.stringify({
                        'type': 'candidate', 
                        'candidate': event.candidate
                    })
                }, MemberId)
            } catch (error) {
                console.error('Error sending ICE candidate:', error)
            }
        }
    }
}

// Create offer
let createOffer = async (MemberId) => {
    try {
        await createPeerConnection(MemberId)

        let offer = await peerConnection.createOffer()
        await peerConnection.setLocalDescription(offer)

        console.log('Offer created:', offer)
        await client.sendMessageToPeer({
            text: JSON.stringify({
                'type': 'offer', 
                'offer': offer
            })
        }, MemberId)
    } catch (error) {
        console.error('Error creating offer:', error)
    }
}

// Create answer
let createAnswer = async (MemberId, offer) => {
    try {
        await createPeerConnection(MemberId)

        await peerConnection.setRemoteDescription(offer)

        let answer = await peerConnection.createAnswer()
        await peerConnection.setLocalDescription(answer)

        console.log('Answer created:', answer)
        await client.sendMessageToPeer({
            text: JSON.stringify({
                'type': 'answer', 
                'answer': answer
            })
        }, MemberId)
    } catch (error) {
        console.error('Error creating answer:', error)
    }
}

// Add answer
let addAnswer = async (answer) => {
    try {
        if (!peerConnection.currentRemoteDescription) {
            await peerConnection.setRemoteDescription(answer)
        }
    } catch (error) {
        console.error('Error adding answer:', error)
    }
}

// Leave channel
let leaveChannel = async () => {
    try {
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop())
        }
        if (channel) {
            await channel.leave()
        }
        if (client) {
            await client.logout()
        }
        if (peerConnection) {
            peerConnection.close()
        }
    } catch (error) {
        console.error('Error leaving channel:', error)
    }
}

// Toggle camera
let toggleCamera = async () => {
    let videoTrack = localStream.getTracks().find(track => track.kind === 'video')
    let cameraBtn = document.getElementById('camera-btn')

    if (videoTrack.enabled) {
        videoTrack.enabled = false
        cameraBtn.classList.add('muted')
        cameraBtn.classList.remove('active')
    } else {
        videoTrack.enabled = true
        cameraBtn.classList.add('active')
        cameraBtn.classList.remove('muted')
    }
}

// Toggle microphone
let toggleMic = async () => {
    let audioTrack = localStream.getTracks().find(track => track.kind === 'audio')
    let micBtn = document.getElementById('mic-btn')

    if (audioTrack.enabled) {
        audioTrack.enabled = false
        micBtn.classList.add('muted')
        micBtn.classList.remove('active')
    } else {
        audioTrack.enabled = true
        micBtn.classList.add('active')
        micBtn.classList.remove('muted')
    }
}

// Event listeners
window.addEventListener('beforeunload', leaveChannel)

document.getElementById('camera-btn').addEventListener('click', toggleCamera)
document.getElementById('mic-btn').addEventListener('click', toggleMic)

// Check if room name is provided
if (!getChannelName() || getChannelName() === 'main') {
    alert('Please provide a room name in the URL like: index.html?room=yourroom')
    window.location.href = 'lobby.html'
} else {
    // Initialize the application
    init()
}

console.log('🚀 Zoom Clone initialized!')
console.log('📹 Room:', CHANNEL)
console.log('👤 Your ID:', UID)