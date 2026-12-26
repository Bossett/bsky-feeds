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
const id = 'com.atproto.space.authorizeSpaceSync'

export type QueryParams = {}

export interface InputSchema {
  space: string
  /** P-256 did:key that the credential is bound to. */
  credentialKey: string
  /** Obtained from getDelegationToken. */
  delegationToken?: string
  clientAttestation?: string
  notify?: Notify
}

export interface OutputSchema {
  credential: string
  /** The space's current revision. Omitted before the space's first update. */
  spaceRev?: string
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
  error?:
    | 'SpaceNotFound'
    | 'SpaceDeleted'
    | 'AccountNotAuthorized'
    | 'AppNotAuthorized'
    | 'NotAuthorized'
    | 'InvalidDelegationToken'
    | 'InvalidClientAttestation'
    | 'RegistrationNotConfirmed'
    | 'RepoTakendown'
    | 'RepoDeactivated'
}

export type HandlerOutput = HandlerError | HandlerSuccess

export interface Notify {
  $type?: 'com.atproto.space.authorizeSpaceSync#notify'
  /** Base HTTPS URL that notification methods are called against. */
  endpoint: string
  /** Opaque secret, included in the body of each request to the endpoint. The endpoint and token together identify the registration, so the token should stay the same across authorizations. */
  token: string
}

const hashNotify = 'notify'

export function isNotify<V>(v: V) {
  return is$typed(v, id, hashNotify)
}

export function validateNotify<V>(v: V) {
  return validate<Notify & V>(v, id, hashNotify)
}
