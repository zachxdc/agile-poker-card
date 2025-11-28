import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { rooms } from '@/lib/store'

export async function POST(request: NextRequest) {
  try {
    const { userName } = await request.json()

    if (!userName || !userName.trim()) {
      return NextResponse.json(
        { error: 'User name is required' },
        { status: 400 }
      )
    }

    const roomId = uuidv4().substring(0, 8).toUpperCase()
    const userId = uuidv4()

    const room = {
      id: roomId,
      users: [
        {
          id: userId,
          name: userName.trim(),
          vote: null,
          hasVoted: false,
        },
      ],
      isRevealed: false,
      currentStory: '',
      createdAt: Date.now(),
    }

    rooms.set(roomId, room)

    return NextResponse.json({ roomId, userId })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create room' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const roomId = searchParams.get('roomId')

  if (!roomId) {
    return NextResponse.json({ error: 'Room ID is required' }, { status: 400 })
  }

  const room = rooms.get(roomId)

  if (!room) {
    return NextResponse.json({ error: 'Room not found' }, { status: 404 })
  }

  return NextResponse.json(room)
}

