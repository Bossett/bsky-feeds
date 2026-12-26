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
const id = 'app.bsky.unspecced.getAtmosphereRecordViews'

export type QueryParams = {}

export interface InputSchema {
  /** Records to fetch. Results preserve this order, including duplicates. */
  records: RecordRef[]
}

export interface OutputSchema {
  /** Index-aligned with the input records. Missing or invisible roots produce empty objects. Visible roots without a supported view still return raw associations. Each result includes only its own dependencies. */
  views: RecordView[]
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
}

export type HandlerOutput = HandlerError | HandlerSuccess

export interface RecordRef {
  $type?: 'app.bsky.unspecced.getAtmosphereRecordViews#recordRef'
  /** Complete DID-based AT-URI of the record, including collection and record key. */
  uri: string
  /** Optional CID pinning the exact record version. Omit to fetch the latest version. Unavailable pins never fall back to latest. */
  cid?: string
}

const hashRecordRef = 'recordRef'

export function isRecordRef<V>(v: V) {
  return is$typed(v, id, hashRecordRef)
}

export function validateRecordRef<V>(v: V) {
  return validate<RecordRef & V>(v, id, hashRecordRef)
}

export interface RecordView {
  $type?: 'app.bsky.unspecced.getAtmosphereRecordViews#recordView'
  view?:
    | $Typed<AppBskyEmbedExternal.ViewArticle>
    | $Typed<AppBskyEmbedExternal.ViewArticlePublication>
    | $Typed<AppBskyEmbedExternal.ViewGallery>
    | $Typed<AppBskyEmbedExternal.ViewLivestream>
    | { $type: string }
  /** The selected root followed by its visible latest dependencies: a document's publication or a gallery's items and photos. Index-aligned with associatedRecords. */
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  /** Raw record data, index-aligned with associatedRefs. */
  associatedRecords?: { [_ in string]: unknown }[]
}

const hashRecordView = 'recordView'

export function isRecordView<V>(v: V) {
  return is$typed(v, id, hashRecordView)
}

export function validateRecordView<V>(v: V) {
  return validate<RecordView & V>(v, id, hashRecordView)
}
