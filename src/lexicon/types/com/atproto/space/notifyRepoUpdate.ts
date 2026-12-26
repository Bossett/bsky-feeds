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
const id = 'com.atproto.space.notifyRepoUpdate'

export type QueryParams = {}

export interface InputSchema {
  space: string
  repo: string
  repoRev: string
  /** SHA-256 digest of the repo's LtHash state. */
  data: Uint8Array
}

export interface HandlerInput {
  encoding: 'application/json'
  body: InputSchema
}

export interface HandlerError {
  status: number
  message?: string
  error?: 'SpaceNotFound' | 'FutureRev'
}

export type HandlerOutput = HandlerError | void
