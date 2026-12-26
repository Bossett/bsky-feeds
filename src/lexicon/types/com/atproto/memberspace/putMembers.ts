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
import type * as ComAtprotoMemberspaceDefs from './defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'com.atproto.memberspace.putMembers'

export type QueryParams = {}

export interface InputSchema {
  space: string
  members: ComAtprotoMemberspaceDefs.Member[]
}

export interface HandlerInput {
  encoding: 'application/json'
  body: InputSchema
}

export interface HandlerError {
  status: number
  message?: string
  error?: 'SpaceNotFound' | 'NotAuthorized' | 'PolicyMismatch'
}

export type HandlerOutput = HandlerError | void
