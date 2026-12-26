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
const id = 'com.atproto.space.listRepoOps'

export type QueryParams = {
  space: string
  repo: string
  since?: string
  limit: number
  cursor?: string
  excludeValues: boolean
}
export type InputSchema = undefined

export interface OutputSchema {
  ops: OpEntry[]
  commit: ComAtprotoSpaceDefs.Commit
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
  error?:
    | 'InvalidSpaceMac'
    | 'SpaceNotFound'
    | 'RepoNotFound'
    | 'RepoTakendown'
    | 'RepoSuspended'
    | 'RepoDeactivated'
    | 'InvalidCursor'
}

export type HandlerOutput = HandlerError | HandlerSuccess

/** Operations that share a rev were applied in the same commit. */
export interface OpEntry {
  $type?: 'com.atproto.space.listRepoOps#opEntry'
  rev: string
  collection: string
  rkey: string
  /** CID of the record after the operation. Null for deletes. */
  cid: string | null
  /** CID of the record before the operation. Null for creates. */
  prev: string | null
  /** Omitted for deletes, if excludeValues is set, or if the record has since changed. */
  value?: { [_ in string]: unknown }
}

const hashOpEntry = 'opEntry'

export function isOpEntry<V>(v: V) {
  return is$typed(v, id, hashOpEntry)
}

export function validateOpEntry<V>(v: V) {
  return validate<OpEntry & V>(v, id, hashOpEntry)
}
