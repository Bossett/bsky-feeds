/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { type ValidationResult, BlobRef } from '@atproto/lexicon'
import { CID } from 'multiformats/cid'
import { validate as _validate } from '../../../../lexicons.js'
import {
  type $Typed,
  is$typed as _is$typed,
  type OmitKey,
} from '../../../../util.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.feed.searchTopics'

export type QueryParams = {
  /** Search query prefix. If omitted, returns active topics. */
  q?: string
  limit: number
}
export type InputSchema = undefined

export interface OutputSchema {
  topics: TopicView[]
}

export type HandlerInput = void

export interface HandlerSuccess {
  encoding: 'application/json'
  body: OutputSchema
  headers?: { [key: string]: string }
}

export interface HandlerError {
  status: number
  message?: string
}

export type HandlerOutput = HandlerError | HandlerSuccess

export interface TopicView {
  $type?: 'app.bsky.feed.searchTopics#topicView'
  /** The display value of the topic. */
  value: string
  /** The total number of indexed posts that declared this topic. */
  postCount: number
  /** The number of posts that declared this topic within the recent count window. */
  postCountWindow: number
}

const hashTopicView = 'topicView'

export function isTopicView<V>(v: V) {
  return is$typed(v, id, hashTopicView)
}

export function validateTopicView<V>(v: V) {
  return validate<TopicView & V>(v, id, hashTopicView)
}
