import { Document, Filter } from 'mongodb'
import { InvalidRequestError } from '@atproto/xrpc-server'

const timeFields = [
  'earliestCreatedIndexedAt',
  'createdAt',
  'indexedAt',
] as const

export const postSort = {
  earliestCreatedIndexedAt: -1,
  createdAt: -1,
  indexedAt: -1,
  cid: -1,
} as const

export const makePostCursor = (post: Document): string =>
  [...timeFields.map((field) => post[field] ?? null), post.cid].join('::')

const parseTime = (value: string): number | null => {
  if (value === '' || value === 'null') return null
  if (value === 'NaN') return NaN
  const time = Number(value)
  if (Number.isNaN(time)) throw new InvalidRequestError('malformed cursor')
  return time
}

const sortsAfter = (value: number | null) => {
  if (value === null) return undefined
  if (Number.isNaN(value)) return { $eq: null }
  return { $not: { $gte: value } }
}

export const postsAfterCursor = (cursor: string): Filter<Document>[] => {
  const parts = cursor.split('::')
  const cid = parts.pop()
  if (!cid || parts.length !== timeFields.length) {
    throw new InvalidRequestError('malformed cursor')
  }
  const times = parts.map(parseTime)

  const matching: Filter<Document> = {}
  const branches: Filter<Document>[] = []

  timeFields.forEach((field, i) => {
    const after = sortsAfter(times[i])
    if (after) branches.push({ ...matching, [field]: after })
    matching[field] = times[i]
  })
  branches.push({ ...matching, cid: { $lt: cid } })

  const conditions: Filter<Document>[] = [{ $or: branches }]
  const newest = times[0]
  if (newest !== null && !Number.isNaN(newest)) {
    conditions.push({ earliestCreatedIndexedAt: { $not: { $gt: newest } } })
  }
  return conditions
}
