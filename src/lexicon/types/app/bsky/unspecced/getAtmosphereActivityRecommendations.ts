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
const id = 'app.bsky.unspecced.getAtmosphereActivityRecommendations'

export type QueryParams = {
  /** DID of the account making the request. Omitted for unauthenticated requests. */
  viewer?: string
  limit: number
}
export type InputSchema = undefined

export interface OutputSchema {
  items: Item[]
  /** Snowflake for this recommendation, use when submitting recommendation events. */
  recIdStr: string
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

export interface Item {
  $type?: 'app.bsky.unspecced.getAtmosphereActivityRecommendations#item'
  uri: string
  feedContext?: string
}

const hashItem = 'item'

export function isItem<V>(v: V) {
  return is$typed(v, id, hashItem)
}

export function validateItem<V>(v: V) {
  return validate<Item & V>(v, id, hashItem)
}
