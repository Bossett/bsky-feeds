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
import type * as ComAtprotoLabelDefs from '../../../com/atproto/label/defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.actor.link'

export interface Main {
  $type: 'app.bsky.actor.link'
  /** The link destination, an https URL. */
  url: string
  /** Optional label for the link. Clients can fall back to the destination's domain. */
  title?: string
  /** The destination site's icon, uploaded when the link is saved. */
  icon?: BlobRef
  createdAt: string
  labels?: $Typed<ComAtprotoLabelDefs.SelfLabels> | { $type: string }
  [k: string]: unknown
}

const hashMain = 'main'

export function isMain<V>(v: V) {
  return is$typed(v, id, hashMain)
}

export function validateMain<V>(v: V) {
  return validate<Main & V>(v, id, hashMain, true)
}

export {
  type Main as Record,
  isMain as isRecord,
  validateMain as validateRecord,
}
