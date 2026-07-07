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

export async function createMovieDVD(title: string, tmdbMovieId: string, coverUrl: string, userRating?: number, userReview?: string) {
  try {
    if (!title || !tmdbMovieId || !coverUrl) {
      return { success: false, error: 'Title, TMDB ID, and Cover URL are required' }
    }

    await ensureMockUser()

    const movie = await prisma.movieDVD.create({
      data: {
        userId: MOCK_USER_ID,
        title,
        tmdbMovieId,
        coverUrl,
        userRating,
        userReview,
      },
    })

    revalidatePath('/')
    return { success: true, data: movie }
  } catch (error: any) {
    console.error('Error creating movie DVD:', error)
    return { success: false, error: error.message || 'Failed to create movie DVD' }
  }
}

export async function getMovieDVDs() {
  try {
    const movies = await prisma.movieDVD.findMany({
      where: { userId: MOCK_USER_ID },
      orderBy: { createdAt: 'desc' }
    })
    return { success: true, data: movies }
  } catch (error: any) {
    console.error('Error fetching movies:', error)
    return { success: false, error: error.message || 'Failed to fetch movies' }
  }
}
