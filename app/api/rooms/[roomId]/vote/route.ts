import { NextRequest, NextResponse } from 'next/server'
import { rooms } from '@/lib/store'

export async function POST(
  request: NextRequest,
  { params }: { params: { roomId: string } }
) {
  try {
    const { userId, vote } = await request.json()

    if (!userId || vote === undefined) {
      return NextResponse.json(
        { error: 'User ID and vote are required' },
        { status: 400 }
      )
    }

    const room = rooms.get(params.roomId)

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    const user = room.users.find((u) => u.id === userId)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    user.vote = vote
    user.hasVoted = true

    rooms.set(params.roomId, room)

    return NextResponse.json({ success: true, room })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to submit vote' },
      { status: 500 }
    )
  }
}

