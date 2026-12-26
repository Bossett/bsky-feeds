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
import type * as AppBskyEmbedExternal from '../embed/external.js'
import type * as ComAtprotoRepoStrongRef from '../../../com/atproto/repo/strongRef.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.unspecced.getAtmosphereRecordView'

export type QueryParams = {
  /** Complete DID-based AT-URI of the record, including collection and record key. */
  uri: string
  /** Optional CID pinning the exact record version at `uri`. */
  cid?: string
}
export type InputSchema = undefined

export interface OutputSchema {
  view?:
    | $Typed<AppBskyEmbedExternal.ViewArticle>
    | $Typed<AppBskyEmbedExternal.ViewArticlePublication>
    | $Typed<AppBskyEmbedExternal.ViewGallery>
    | $Typed<AppBskyEmbedExternal.ViewLivestream>
    | { $type: string }
  /** StrongRefs (URI+CID) of the record itself, followed by the dependency records selected for its collection (a document's publication; a gallery's items and photos). Index-aligned with `associatedRecords`. */
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedRecords?: { [_ in string]: unknown }[]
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
