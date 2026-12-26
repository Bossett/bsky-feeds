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
import type * as AppBskyEmbedExternal from '../embed/external.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.unspecced.getAtmosphereRecommendations'

export type QueryParams = {
  /** Recommendation kind. Each kind has its own recommendation source and feedback destination. Unknown kinds are rejected. */
  kind: 'articles' | 'publications' | 'galleries' | (string & {})
  limit: number
  /** Preferred languages for recommendations. Overrides the Accept-Language header when nonempty. */
  langs?: string[]
}
export type InputSchema = undefined

export interface OutputSchema {
  items: Item[]
  /** Snowflake for this recommendation, use when submitting recommendation events. */
  recIdStr: string
  /** Feed URI to send interaction feedback for this recommendation batch to. */
  feedUri: string
  /** Service DID of the feed generator that receives interaction feedback for this recommendation batch. */
  feedDid: string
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
  $type?: 'app.bsky.unspecced.getAtmosphereRecommendations#item'
  view:
    | $Typed<AppBskyEmbedExternal.ViewArticle>
    | $Typed<AppBskyEmbedExternal.ViewArticlePublication>
    | $Typed<AppBskyEmbedExternal.ViewGallery>
    | { $type: string }
  feedContext?: string
}

const hashItem = 'item'

export function isItem<V>(v: V) {
  return is$typed(v, id, hashItem)
}

export function validateItem<V>(v: V) {
  return validate<Item & V>(v, id, hashItem)
}
