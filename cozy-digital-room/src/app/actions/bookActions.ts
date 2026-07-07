'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// Mock User ID for demonstration until authentication is implemented
const MOCK_USER_ID = 'mock-user-123'

// Helper to ensure the mock user exists in the DB to avoid foreign key constraints
async function ensureMockUser() {
  const user = await prisma.user.findUnique({ where: { id: MOCK_USER_ID } })
  if (!user) {
    await prisma.user.create({
      data: {
        id: MOCK_USER_ID,
        email: 'mock@example.com',
        name: 'Mock User',
        passwordHash: 'hashed_password', // Mock hash
      }
    })
  }
}

export async function createBook(formData: FormData) {
  try {
    const title = formData.get('title') as string
    const author = formData.get('author') as string
    // @ts-ignore
    const status = formData.get('status') as any || 'PLAN_TO_READ'

    if (!title || !author) {
      return { success: false, error: 'Title and author are required' }
    }

    await ensureMockUser()

    const book = await prisma.book.create({
      data: {
        userId: MOCK_USER_ID,
        title,
        author,
        status,
      },
    })

    revalidatePath('/')
    return { success: true, data: book }
  } catch (error: any) {
    console.error('Error creating book:', error)
    return { success: false, error: error.message || 'Failed to create book' }
  }
}

export async function deleteBook(bookId: string) {
  try {
    await prisma.book.delete({
      where: { id: bookId },
    })

    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error('Error deleting book:', error)
    return { success: false, error: error.message || 'Failed to delete book' }
  }
}

export async function createBookNote(bookId: string, pageNumber: number | null, noteContent: string) {
  try {
    if (!bookId || !noteContent) {
      return { success: false, error: 'Book ID and note content are required' }
    }

    const note = await prisma.bookNote.create({
      data: {
        bookId,
        pageNumber,
        noteContent,
      },
    })

    revalidatePath('/')
    return { success: true, data: note }
  } catch (error: any) {
    console.error('Error creating book note:', error)
    return { success: false, error: error.message || 'Failed to create book note' }
  }
}

export async function getBooks() {
  try {
    const books = await prisma.book.findMany({
      where: { userId: MOCK_USER_ID },
      include: { notes: { orderBy: { pageNumber: 'asc' } } },
      orderBy: { createdAt: 'desc' }
    })
    return { success: true, data: books }
  } catch (error: any) {
    console.error('Error fetching books:', error)
    return { success: false, error: error.message || 'Failed to fetch books' }
  }
}
