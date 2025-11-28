import { Room } from '@/types'

export const rooms = new Map<string, Room>()

setInterval(() => {
  const now = Date.now()
  const maxAge = 24 * 60 * 60 * 1000

  for (const [roomId, room] of rooms.entries()) {
    if (now - room.createdAt > maxAge) {
      rooms.delete(roomId)
    }
  }
}, 60 * 60 * 1000)

