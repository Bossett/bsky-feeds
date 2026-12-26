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
import type * as AppBskyActorDefs from '../actor/defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.unspecced.getAtmosphereApps'

export type QueryParams = {
  /** Use 'featured' to return up to 10 featured apps in curated order. Other values match the app card's category exactly. Omit to return all apps. */
  category?: 'featured' | (string & {})
}
export type InputSchema = undefined

export interface OutputSchema {
  apps: AppCard[]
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

export interface AppCard {
  $type?: 'app.bsky.unspecced.getAtmosphereApps#appCard'
  id?: string
  title?: string
  description?: string
  /** The app's logo, using its account avatar when available. */
  logo?: string
  /** The app's banner, using its account banner when available. */
  banner?: string
  url?: string
  category?: string
  /** Hex color (#rrggbb) to show behind the app's avatar. */
  overlayColor?: string
  profile?: AppBskyActorDefs.ProfileViewDetailed
}

const hashAppCard = 'appCard'

export function isAppCard<V>(v: V) {
  return is$typed(v, id, hashAppCard)
}

export function validateAppCard<V>(v: V) {
  return validate<AppCard & V>(v, id, hashAppCard)
}
