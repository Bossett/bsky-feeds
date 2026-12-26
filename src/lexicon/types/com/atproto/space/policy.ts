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
const id = 'com.atproto.space.policy'

export interface Main {
  $type: 'com.atproto.space.policy'
  policy:
    | $Typed<ComAtprotoPersonalspacePolicy.Main>
    | $Typed<ComAtprotoMemberspacePolicy.Main>
    | $Typed<ComAtprotoManagedspacePolicy.Main>
    | { $type: string }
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
