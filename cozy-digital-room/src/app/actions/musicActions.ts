'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

const MOCK_USER_ID = 'mock-user-123'

async function ensureMockUser() {
  const user = await prisma.user.findUnique({ where: { id: MOCK_USER_ID } })
  if (!user) {
    await prisma.user.create({
      data: {
        id: MOCK_USER_ID,
        email: 'mock@example.com',
        name: 'Mock User',
        passwordHash: 'hashed_password',
      }
    })
  }
}

export async function createMusicPlate(trackName: string, artistName: string, spotifyTrackId: string, albumCoverUrl: string) {
  try {
    if (!trackName || !artistName || !spotifyTrackId || !albumCoverUrl) {
      return { success: false, error: 'Missing required music plate fields' }
    }

    await ensureMockUser()

    const plate = await prisma.musicPlate.create({
      data: {
        userId: MOCK_USER_ID,
        trackName,
        artistName,
        spotifyTrackId,
        albumCoverUrl,
      },
    })

    revalidatePath('/')
    return { success: true, data: plate }
  } catch (error: any) {
    console.error('Error creating music plate:', error)
    return { success: false, error: error.message || 'Failed to create music plate' }
  }
}

export async function deleteMusicPlate(plateId: string) {
  try {
    await prisma.musicPlate.delete({
      where: { id: plateId },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error('Error deleting music plate:', error)
    return { success: false, error: error.message || 'Failed to delete music plate' }
  }
}

export async function getMusicPlates() {
  try {
    const plates = await prisma.musicPlate.findMany({
      where: { userId: MOCK_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    return { success: true, data: plates }
  } catch (error: any) {
    console.error('Error fetching music plates:', error)
    return { success: false, error: error.message || 'Failed to fetch music plates' }
  }
}
