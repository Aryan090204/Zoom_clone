# 🚀 Zoom Clone - WebRTC Video Calling App

A complete peer-to-peer video calling application using WebRTC and Agora RTM for signaling. Works between different devices and networks!

## ✨ Features

- 👥 **Peer-to-Peer Video Calling** - Direct connection between two users
- 🎥 **Camera Control** - Toggle camera on/off
- 🎤 **Microphone Control** - Mute/unmute audio
- 📱 **Cross-Device Support** - Works on different laptops/phones
- 🌐 **Room-based** - Join specific rooms with names
- 💨 **Real-time** - Minimal latency using WebRTC
- 🎨 **Beautiful UI** - Modern glassmorphic design

## 🛠️ Setup Instructions

### Step 1: Get Agora App ID

1. Go to [agora.io](https://agora.io) and create a free account
2. In Agora Console, create a new project
3. Select "Testing Mode: APP ID" (no token needed)
4. Copy your App ID

### Step 2: Configure the App

1. Open `main.js` file
2. Replace `YOUR_AGORA_APP_ID_HERE` with your actual App ID:
```javascript
const APP_ID = 'your-copied-app-id-here'
```

### Step 3: Add Icon Files

Add these 24x24px white PNG files to the `icons/` folder:
- `camera.png` - Camera icon
- `mic.png` - Microphone icon  
- `phone.png` - Phone/leave call icon

**Quick icons**: Download from [Heroicons](https://heroicons.com) or [Feather Icons](https://feathericons.com)

### Step 4: Run the App

**Option A: VS Code Live Server**
1. Install "Live Server" extension in VS Code
2. Right-click on `lobby.html` → "Open with Live Server"

**Option B: Python Server**
```bash
# In project folder, run:
python -m http.server 8000
# Then open: http://localhost:8000/lobby.html
```

**Option C: Node.js Server**
```bash
npx serve .
# Follow the URL shown
```

## 🎯 How to Use

### Starting a Meeting
1. Open `lobby.html` in your browser
2. Enter a room name (e.g., "test", "meeting123")
3. Click "Join Room"
4. Allow camera and microphone permissions

### Joining from Another Device
1. Share the room URL: `index.html?room=ROOMNAME`
2. Or share lobby link and tell them the room name
3. They open the same room name
4. Video call starts automatically!

### Example URLs
- Lobby: `http://localhost:8000/lobby.html`
- Room: `http://localhost:8000/index.html?room=test`

## 🌐 Deploy Online (For Remote Access)

### Deploy on Render/Vercel/Netlify
1. Push code to GitHub
2. Connect to Render/Vercel/Netlify
3. Deploy as static site
4. Share public URL with anyone!

### Deploy on GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Deploy from main branch
4. Use the provided URL

## 🔧 Technical Details

- **WebRTC**: Peer-to-peer connection
- **Agora RTM**: Signaling server
- **STUN Servers**: Google's public STUN servers
- **Protocols**: ICE, SDP for connection establishment

## 🐛 Troubleshooting

### Camera/Mic Not Working
- Allow permissions when browser asks
- Check if other apps are using camera
- Try different browser (Chrome recommended)

### Can't Connect to Another User
- Both users must be in same room name
- Check Agora App ID is correct
- Ensure both browsers support WebRTC

### Not Working on Different Networks
- Make sure app is deployed online (not localhost)
- Check firewall settings
- Try different network/mobile data

## 📱 Browser Support

- ✅ **Chrome** (Recommended)
- ✅ **Firefox** 
- ✅ **Safari**
- ✅ **Edge**
- ❌ **Internet Explorer**

## 🚀 Next Steps

Want to add more features?

- **Group Calling**: Use Agora RTC SDK for 3+ users
- **Screen Sharing**: Add `getDisplayMedia()` API
- **Chat**: Add real-time messaging
- **Recording**: Add MediaRecorder API
- **Mobile App**: Convert to React Native/Flutter

## 📝 File Structure

```
zoom-clone-webrtc/
├── lobby.html          # Landing page to join rooms
├── index.html          # Video call interface  
├── main.css           # Video call styling
├── lobby.css          # Lobby styling
├── main.js            # WebRTC logic
├── room.js            # Lobby functionality
├── icons/             # Icon files (you need to add)
│   ├── camera.png
│   ├── mic.png
│   └── phone.png
└── README.md          # This file
```

## 🆘 Need Help?

1. **Agora Documentation**: [docs.agora.io](https://docs.agora.io)
2. **WebRTC Guide**: [webrtc.org](https://webrtc.org)
3. **Check Browser Console**: F12 → Console for errors

---

Made with ❤️ using WebRTC & Agora RTM

**Happy Video Calling! 🎥✨**
