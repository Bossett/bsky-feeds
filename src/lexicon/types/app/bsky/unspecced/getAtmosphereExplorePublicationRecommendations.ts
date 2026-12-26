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
const id = 'app.bsky.unspecced.getAtmosphereExplorePublicationRecommendations'

export type QueryParams = {
  /** DID of the account making the request. Omitted for unauthenticated requests. */
  viewer?: string
  limit: number
}
export type InputSchema = undefined

export interface OutputSchema {
  publications: Publication[]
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

export interface Publication {
  $type?: 'app.bsky.unspecced.getAtmosphereExplorePublicationRecommendations#publication'
  uri: string
  feedContext?: string
}

const hashPublication = 'publication'

export function isPublication<V>(v: V) {
  return is$typed(v, id, hashPublication)
}

export function validatePublication<V>(v: V) {
  return validate<Publication & V>(v, id, hashPublication)
}
