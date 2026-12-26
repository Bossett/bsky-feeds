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
const id = 'com.atproto.space.createSpace'

export type QueryParams = {}

export interface InputSchema {
  spaceType: string
  /** Space key. Generated as a TID if not provided. */
  skey?: string
  policy:
    | $Typed<ComAtprotoPersonalspacePolicy.Main>
    | $Typed<ComAtprotoMemberspacePolicy.Main>
    | $Typed<ComAtprotoManagedspacePolicy.Main>
    | { $type: string }
}

export interface OutputSchema {
  space: string
}

export interface HandlerInput {
  encoding: 'application/json'
  body: InputSchema
}

export interface HandlerSuccess {
  encoding: 'application/json'
  body: OutputSchema
  headers?: { [key: string]: string }
}

export interface HandlerError {
  status: number
  message?: string
  error?: 'SpaceAlreadyExists' | 'UnsupportedPolicy'
}

export type HandlerOutput = HandlerError | HandlerSuccess
