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
import type * as ComAtprotoPersonalspacePolicy from '../personalspace/policy.js'
import type * as ComAtprotoMemberspacePolicy from '../memberspace/policy.js'
import type * as ComAtprotoManagedspacePolicy from '../managedspace/policy.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'com.atproto.space.getSpace'

export type QueryParams = {
  space: string
}
export type InputSchema = undefined

export interface OutputSchema {
  space: string
  policy:
    | $Typed<ComAtprotoPersonalspacePolicy.Main>
    | $Typed<ComAtprotoMemberspacePolicy.Main>
    | $Typed<ComAtprotoManagedspacePolicy.Main>
    | { $type: string }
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
  error?: 'SpaceNotFound' | 'NotAuthorized'
}

export type HandlerOutput = HandlerError | HandlerSuccess
