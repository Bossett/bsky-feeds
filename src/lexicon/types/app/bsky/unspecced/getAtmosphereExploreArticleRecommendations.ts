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
const id = 'app.bsky.unspecced.getAtmosphereExploreArticleRecommendations'

export type QueryParams = {
  /** DID of the account making the request (not included for public/unauthenticated queries). */
  viewer?: string
  limit: number
}
export type InputSchema = undefined

export interface OutputSchema {
  articles: Article[]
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

export interface Article {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreArticleRecommendations#article'
  uri: string
}

const hashArticle = 'article'

export function isArticle<V>(v: V) {
  return is$typed(v, id, hashArticle)
}

export function validateArticle<V>(v: V) {
  return validate<Article & V>(v, id, hashArticle)
}
