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
import type * as AppBskyEmbedExternal from './external.js'
import type * as ComAtprotoRepoStrongRef from '../../../com/atproto/repo/strongRef.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.embed.getEmbedExternalView'

export type QueryParams = {
  /** The canonical web URL the embed represents (typically the URL the user pasted into the composer). Used as the returned view's `uri`, and validated against the resolved records. */
  url: string
  /** The canonical AT URI of the atproto record found on the webpage. When provided, takes precedence over `uris`, which is then ignored. */
  canonicalUri?: string
  /** Legacy input for Standard.site callers, ignored when `canonicalUri` is provided. A single record is selected from it: the first site.standard.document URI, otherwise the first site.standard.publication URI. Other entries are ignored; a document's publication is discovered from the document itself. */
  uris?: string[]
}
export type InputSchema = undefined

export interface OutputSchema {
  view?: AppBskyEmbedExternal.View
  data?:
    | $Typed<AppBskyEmbedExternal.ViewArticle>
    | $Typed<AppBskyEmbedExternal.ViewArticlePublication>
    | $Typed<AppBskyEmbedExternal.ViewGallery>
    | $Typed<AppBskyEmbedExternal.ViewLivestream>
    | { $type: string }
  /** StrongRefs (URI+CID) of the Atmosphere records selected for persistence in a post, suitable for embedding into its external.associatedRefs: the canonical record, plus only the additional records the service chooses to persist for its collection. This can be a subset of the records used to render `data`, which may also draw on other hydrated records such as recommendations, subscriptions, or favorites. Present only when validation passed. Index-aligned with `associatedRecords`. */
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedRecords?: { [_ in string]: unknown }[]
  /** StrongRefs (URI+CID) of the same persistence-selected Atmosphere records (the canonical record plus chosen additional records) when validation of the requested `url` failed. These must not be written to a post. Index-aligned with `unverifiedAssociatedRecords`. */
  unverifiedAssociatedRefs?: ComAtprotoRepoStrongRef.Main[]
  unverifiedAssociatedRecords?: { [_ in string]: unknown }[]
  /** Reasons the selected record could not be used for an enhanced external embed. These are enrichment validation failures, not XRPC request errors. An unchecked website association is not a compose-time validation error. */
  validationErrors?: ValidationError[]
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

export interface ValidationError {
  $type?: 'app.bsky.embed.getEmbedExternalView#validationError'
  /** Stable validation failure code. Additional codes may be introduced. */
  code:
    | 'UnsupportedRecordType'
    | 'RecordUnavailable'
    | 'UrlMismatch'
    | 'UntrustedDestination'
    | (string & {})
  /** Human-readable explanation of the validation failure. */
  message: string
}

const hashValidationError = 'validationError'

export function isValidationError<V>(v: V) {
  return is$typed(v, id, hashValidationError)
}

export function validateValidationError<V>(v: V) {
  return validate<ValidationError & V>(v, id, hashValidationError)
}
