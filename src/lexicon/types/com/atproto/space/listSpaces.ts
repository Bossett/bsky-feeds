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
const id = 'com.atproto.space.listSpaces'

export type QueryParams = {
  /** Filter to spaces with this DID as their authority. */
  spaceDid?: string
  spaceType?: string
  limit: number
  cursor?: string
}
export type InputSchema = undefined

export interface OutputSchema {
  cursor?: string
  spaces: SpaceView[]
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
  error?: 'InvalidCursor'
}

export type HandlerOutput = HandlerError | HandlerSuccess

export interface SpaceView {
  $type?: 'com.atproto.space.listSpaces#spaceView'
  space: string
  /** The current revision of the account's repo in the space, if it has one. */
  repoRev?: string
  /** The current commit data of the account's repo in the space, if it has one. */
  data?: Uint8Array
  /** The current revision of the space. Only included if the account is the space's authority. */
  spaceRev?: string
}

const hashSpaceView = 'spaceView'

export function isSpaceView<V>(v: V) {
  return is$typed(v, id, hashSpaceView)
}

export function validateSpaceView<V>(v: V) {
  return validate<SpaceView & V>(v, id, hashSpaceView)
}
