'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { Room, User, FIBONACCI_SEQUENCE, SPECIAL_CARDS } from '@/types'
import styles from './page.module.css'

export default function RoomPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const roomId = params.roomId as string
  const userName = searchParams.get('userName') || ''

  const [room, setRoom] = useState<Room | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [selectedVote, setSelectedVote] = useState<string | null>(null)
  const [story, setStory] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const fetchRoom = useCallback(async () => {
    try {
      const response = await fetch(`/api/rooms/${roomId}`)
      if (!response.ok) {
        if (response.status === 404) {
          setError('Room not found')
          return
        }
        throw new Error('Failed to fetch room')
      }
      const data = await response.json()
      setRoom(data)
      setStory(data.currentStory || '')
    } catch (err) {
      setError('Failed to load room')
    } finally {
      setIsLoading(false)
    }
  }, [roomId])

  useEffect(() => {
    if (!roomId || !userName) {
      router.push('/')
      return
    }

    const joinRoom = async () => {
      try {
        const response = await fetch(`/api/rooms/${roomId}/join`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userName }),
        })

        if (!response.ok) {
          if (response.status === 404) {
            setError('Room not found')
            setIsLoading(false)
            return
          }
          throw new Error('Failed to join room')
        }

        const { userId: newUserId, room: roomData } = await response.json()
        setUserId(newUserId)
        setRoom(roomData)
        setStory(roomData.currentStory || '')
        setIsLoading(false)
      } catch (err) {
        setError('Failed to join room')
        setIsLoading(false)
      }
    }

    joinRoom()
  }, [roomId, userName, router])

  useEffect(() => {
    if (!userId) return

    fetchRoom()
    const interval = setInterval(fetchRoom, 2000)

    return () => clearInterval(interval)
  }, [userId, fetchRoom])

  const handleVote = async (vote: string) => {
    if (!userId) return

    try {
      const response = await fetch(`/api/rooms/${roomId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, vote }),
      })

      if (!response.ok) throw new Error('Failed to submit vote')

      const { room: updatedRoom } = await response.json()
      setRoom(updatedRoom)
      setSelectedVote(vote)
    } catch (err) {
      alert('Failed to submit vote. Please try again.')
    }
  }

  const handleReveal = async () => {
    try {
      const response = await fetch(`/api/rooms/${roomId}/reveal`, {
        method: 'POST',
      })

      if (!response.ok) throw new Error('Failed to toggle reveal')

      const { room: updatedRoom } = await response.json()
      setRoom(updatedRoom)
      setSelectedVote(null)
    } catch (err) {
      alert('Failed to toggle reveal. Please try again.')
    }
  }

  const handleStoryUpdate = async (newStory: string) => {
    setStory(newStory)
    try {
      await fetch(`/api/rooms/${roomId}/story`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story: newStory }),
      })
    } catch (err) {
      console.error('Failed to update story')
    }
  }

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    )
  }

  if (error || !room) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>{error || 'Room not found'}</p>
          <button onClick={() => router.push('/')} className={styles.button}>
            Go Home
          </button>
        </div>
      </div>
    )
  }

  const currentUser = room.users.find((u) => u.id === userId)
  const allVoted = room.users.length > 0 && room.users.every((u) => u.hasVoted)
  const votedCount = room.users.filter((u) => u.hasVoted).length

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <div className={styles.roomIdSection}>
            <h1 className={styles.roomTitle}>Room: {roomId}</h1>
            <button onClick={copyRoomId} className={styles.copyButton}>
              {copied ? '✓ Copied!' : '📋 Copy Room ID'}
            </button>
          </div>
          <p className={styles.userCount}>
            {room.users.length} {room.users.length === 1 ? 'user' : 'users'}
            {!room.isRevealed && ` • ${votedCount}/${room.users.length} voted`}
          </p>
          <p className={styles.shareHint}>
            Share this Room ID with others to join: <strong>{roomId}</strong>
          </p>
        </div>
        <button onClick={() => router.push('/')} className={styles.homeButton}>
          Home
        </button>
      </div>

      <div className={styles.storySection}>
        <textarea
          value={story}
          onChange={(e) => handleStoryUpdate(e.target.value)}
          placeholder="Enter story description..."
          className={styles.storyInput}
          rows={3}
        />
      </div>

      <div className={styles.votingSection}>
        <h2 className={styles.sectionTitle}>Select Your Vote</h2>
        <div className={styles.cards}>
          {FIBONACCI_SEQUENCE.map((value) => (
            <button
              key={value}
              onClick={() => handleVote(value)}
              className={`${styles.card} ${
                selectedVote === value ? styles.cardSelected : ''
              } ${room.isRevealed ? styles.cardRevealed : ''}`}
              disabled={room.isRevealed}
            >
              {value}
            </button>
          ))}
          {SPECIAL_CARDS.map((card) => (
            <button
              key={card}
              onClick={() => handleVote(card)}
              className={`${styles.card} ${styles.specialCard} ${
                selectedVote === card ? styles.cardSelected : ''
              } ${room.isRevealed ? styles.cardRevealed : ''}`}
              disabled={room.isRevealed}
            >
              {card}
            </button>
          ))}
        </div>
      </div>

      {currentUser?.hasVoted && !room.isRevealed && (
        <div className={styles.votedIndicator}>
          ✓ You have voted. Waiting for others...
        </div>
      )}

      <div className={styles.actions}>
        <button
          onClick={handleReveal}
          className={`${styles.revealButton} ${
            allVoted && !room.isRevealed ? styles.revealButtonReady : ''
          }`}
        >
          {room.isRevealed ? 'Start New Round' : 'Reveal Votes'}
        </button>
      </div>

      <div className={styles.resultsSection}>
        <h2 className={styles.sectionTitle}>Participants</h2>
        <div className={styles.participants}>
          {room.users.map((user) => (
            <div key={user.id} className={styles.participant}>
              <span className={styles.participantName}>
                {user.name}
                {user.id === userId && ' (You)'}
              </span>
              <span className={styles.participantVote}>
                {room.isRevealed
                  ? user.vote || '—'
                  : user.hasVoted
                  ? '✓'
                  : '—'}
              </span>
            </div>
          ))}
        </div>

        {room.isRevealed && (
          <div className={styles.voteStats}>
            <h3>Vote Statistics</h3>
            <div className={styles.stats}>
              {(() => {
                const voteCounts: Record<string, number> = {}
                room.users.forEach((user) => {
                  if (user.vote) {
                    voteCounts[user.vote] = (voteCounts[user.vote] || 0) + 1
                  }
                })
                return Object.entries(voteCounts)
                  .sort((a, b) => {
                    const aNum = parseInt(a[0]) || 0
                    const bNum = parseInt(b[0]) || 0
                    if (aNum === 0 && bNum === 0) return 0
                    if (aNum === 0) return 1
                    if (bNum === 0) return -1
                    return aNum - bNum
                  })
                  .map(([vote, count]) => (
                    <div key={vote} className={styles.statItem}>
                      <span className={styles.statVote}>{vote}</span>
                      <span className={styles.statCount}>{count}</span>
                    </div>
                  ))
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

