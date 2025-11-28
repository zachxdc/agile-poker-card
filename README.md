# Agile Poker Card

A real-time planning poker tool for agile teams, deployable on Vercel. Supports up to 50 users per room with Fibonacci sequence voting, coffee break, and question mark options.

## Features

- 🎯 **Planning Poker**: Vote using Fibonacci sequence (1, 2, 3, 5, 8, 13, 21, 34, 55, 89)
- ☕ **Special Cards**: Coffee break and question mark options
- 👥 **Multi-user Support**: Up to 50 users per room
- 🔄 **Real-time Updates**: Automatic synchronization every 2 seconds
- 📊 **Vote Statistics**: See vote distribution after reveal
- 📝 **Story Management**: Add story descriptions for each voting round

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## How to Use

1. **Create or Join a Room**: Enter your name and create a new room or join an existing one using the room ID
2. **Add Story Description**: Optionally add a story description for the current voting round
3. **Vote**: Select a card from the Fibonacci sequence, coffee, or question mark
4. **Reveal**: Once all participants have voted, click "Reveal Votes" to see everyone's votes
5. **New Round**: Click "Start New Round" to reset votes and begin a new voting session

## Testing Multiple Users on Localhost

To test with multiple users on `localhost:3000`, you have several options:

### Option 1: Use the Test Tool (Recommended)
1. Start the dev server: `npm run dev`
2. Go to the home page and click "🧪 Test Multi-User"
3. Create a room first to get a Room ID
4. Enter the Room ID in the test tool
5. Set the number of users and click "Open X User Windows"
6. Multiple browser windows will open automatically, each representing a different user

### Option 2: Manual Testing
1. Create a room and note the Room ID
2. Open multiple browser tabs/windows (or use incognito mode)
3. In each tab, go to the home page and join the same Room ID with different user names
4. You can also copy the Room ID from the room page using the "📋 Copy Room ID" button

### Option 3: Different Browsers
- Use Chrome, Firefox, Safari, or Edge simultaneously
- Each browser can join the same room as a different user

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **CSS Modules**: Scoped styling
- **In-memory Storage**: Room data stored in memory (rooms expire after 24 hours)

## Notes

- Rooms are stored in memory and will be cleared after 24 hours of inactivity
- For production use with persistent storage, consider integrating a database (e.g., Vercel KV, PostgreSQL, or MongoDB)
- Real-time updates use polling (2-second intervals) for Vercel compatibility

