'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { enter, write } from '@/lib/db'
import { error, type Task } from '@/lib/change'
import type { Action } from '@/lib/model'

export async function start() {
  try {
    const message = await enter()
    if (message) return message
  } catch {
    return 'Terminal offline. Check the database connection and setup.'
  }
  redirect('/')
}

async function submit(task: Task, form: FormData) {
  const reply = await write(task, form).catch(() => error('Could not save. Try again.'))
  if (reply.ok) revalidatePath('/', 'layout')
  return reply
}

export const update: Action = async (_, form) => submit('stock', form)
export const saveResident: Action = async (_, form) => submit('person', form)
export const advance: Action = async (_, form) => submit('care', form)
export const reset: Action = async (_, form) => submit('reset', form)
