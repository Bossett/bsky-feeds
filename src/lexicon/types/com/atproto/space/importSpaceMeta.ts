/**
 * GENERATED CODE - DO NOT MODIFY
 */
import stream from 'node:stream'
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
const id = 'com.atproto.space.importSpaceMeta'

export type QueryParams = {}
export type InputSchema = string | Uint8Array | Blob

export interface HandlerInput {
  encoding: 'application/vnd.dasl.star'
  body: stream.Readable
}

export interface HandlerError {
  status: number
  message?: string
  error?: 'NotAuthorized' | 'UnsupportedPolicy' | 'InvalidSpaceMeta'
}

export type HandlerOutput = HandlerError | void
