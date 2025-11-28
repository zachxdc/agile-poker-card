'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function TestPage() {
  const [roomId, setRoomId] = useState('')
  const [userCount, setUserCount] = useState(5)
  const [baseName, setBaseName] = useState('User')

  const openMultipleUsers = () => {
    if (!roomId.trim()) {
      alert('Please enter a room ID')
      return
    }

    for (let i = 1; i <= userCount; i++) {
      const userName = `${baseName} ${i}`
      const url = `/room/${roomId}?userName=${encodeURIComponent(userName)}`
      
      setTimeout(() => {
        window.open(url, `user-${i}`, 'width=1200,height=800')
      }, i * 200)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Multi-User Test Tool</h1>
        <p className={styles.subtitle}>
          Open multiple windows to simulate multiple users
        </p>

        <div className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Room ID</label>
            <input
              type="text"
              placeholder="Enter room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value.toUpperCase())}
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Number of Users</label>
            <input
              type="number"
              min="1"
              max="30"
              value={userCount}
              onChange={(e) => setUserCount(parseInt(e.target.value) || 1)}
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>User Name Prefix</label>
            <input
              type="text"
              placeholder="User"
              value={baseName}
              onChange={(e) => setBaseName(e.target.value)}
              className={styles.input}
            />
            <small>Users will be named: {baseName} 1, {baseName} 2, ...</small>
          </div>

          <button onClick={openMultipleUsers} className={styles.button}>
            Open {userCount} User Windows
          </button>

          <div className={styles.tips}>
            <h3>Testing Tips:</h3>
            <ul>
              <li>First, create a room on the home page to get a Room ID</li>
              <li>Enter that Room ID above and click the button</li>
              <li>Multiple browser windows will open automatically</li>
              <li>Each window represents a different user</li>
              <li>You can also manually open multiple tabs/windows and join the same room</li>
            </ul>
          </div>

          <a href="/" className={styles.link}>
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}

