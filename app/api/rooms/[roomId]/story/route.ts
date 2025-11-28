import { NextRequest, NextResponse } from 'next/server'
import { rooms } from '@/lib/store'

export async function POST(
  request: NextRequest,
  { params }: { params: { roomId: string } }
) {
  try {
    const { story } = await request.json()

    const room = rooms.get(params.roomId)

    if (!room) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    room.currentStory = story || ''
    rooms.set(params.roomId, room)

    return NextResponse.json({ success: true, room })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update story' },
      { status: 500 }
    )
  }
}

