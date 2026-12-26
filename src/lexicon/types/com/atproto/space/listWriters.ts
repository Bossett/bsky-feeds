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
import type * as ComAtprotoSpaceDefs from './defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'com.atproto.space.listWriters'

export type QueryParams = {
  space: string
  limit: number
  /** Return repos updated after this space revision. Removed repos may be garbage collected after 72 hrs, so a syncer whose last seen space revision is older should list the whole writer set instead. */
  cursor?: string
}
export type InputSchema = undefined

export interface OutputSchema {
  /** The latest update to each repo, ordered by spaceRev, ascending. prevSpaceRev is not set. */
  repos: (
    | $Typed<ComAtprotoSpaceDefs.RepoWrite>
    | $Typed<ComAtprotoSpaceDefs.RepoRemoved>
    | { $type: string }
  )[]
  cursor?: string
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
  error?: 'SpaceNotFound' | 'RepoTakendown' | 'RepoDeactivated'
}

export type HandlerOutput = HandlerError | HandlerSuccess
