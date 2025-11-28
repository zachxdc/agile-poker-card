import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { rooms } from '@/lib/store'

export async function POST(
  request: NextRequest,
  { params }: { params: { roomId: string } }
) {
  try {
    const { userName } = await request.json()

    if (!userName || !userName.trim()) {
      return NextResponse.json(
        { error: 'User name is required' },
        { status: 400 }
      )
    }

    const room = rooms.get(params.roomId)

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    if (room.users.length >= 50) {
      return NextResponse.json(
        { error: 'Room is full (max 50 users)' },
        { status: 400 }
      )
    }

    const userId = uuidv4()
    const newUser = {
      id: userId,
      name: userName.trim(),
      vote: null,
      hasVoted: false,
    }

    room.users.push(newUser)
    rooms.set(params.roomId, room)

    return NextResponse.json({ userId, room })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to join room' },
      { status: 500 }
    )
  }
}

