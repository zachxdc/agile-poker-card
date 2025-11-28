'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function Home() {
  const [roomName, setRoomName] = useState('')
  const [userName, setUserName] = useState('')
  const [isJoining, setIsJoining] = useState(false)
  const router = useRouter()

  const handleCreateRoom = async () => {
    if (!userName.trim()) {
      alert('Please enter your name')
      return
    }

    setIsJoining(true)
    try {
      const response = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName }),
      })

      if (!response.ok) throw new Error('Failed to create room')

      const { roomId } = await response.json()
      router.push(`/room/${roomId}?userName=${encodeURIComponent(userName)}`)
    } catch (error) {
      alert('Failed to create room. Please try again.')
      setIsJoining(false)
    }
  }

  const handleJoinRoom = async () => {
    if (!roomName.trim() || !userName.trim()) {
      alert('Please enter both room name and your name')
      return
    }

    setIsJoining(true)
    router.push(`/room/${roomName}?userName=${encodeURIComponent(userName)}`)
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Agile Poker Card</h1>
        <p className={styles.subtitle}>Planning poker for agile teams</p>

        <div className={styles.form}>
          <input
            type="text"
            placeholder="Your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className={styles.input}
            onKeyPress={(e) => e.key === 'Enter' && handleCreateRoom()}
          />

          <button
            onClick={handleCreateRoom}
            disabled={isJoining}
            className={styles.button}
          >
            {isJoining ? 'Creating...' : 'Create New Room'}
          </button>

          <div className={styles.divider}>
            <span>OR</span>
          </div>

          <input
            type="text"
            placeholder="Room ID"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            className={styles.input}
            onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
          />

          <button
            onClick={handleJoinRoom}
            disabled={isJoining}
            className={styles.button}
          >
            {isJoining ? 'Joining...' : 'Join Room'}
          </button>
        </div>

        <div className={styles.testLink}>
          <a href="/test">🧪 Test Multi-User (Open Multiple Windows)</a>
        </div>
      </div>
    </div>
  )
}

