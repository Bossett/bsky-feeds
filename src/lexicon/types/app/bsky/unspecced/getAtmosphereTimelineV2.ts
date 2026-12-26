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
import type * as AppBskyActorDefs from '../actor/defs.js'
import type * as ComAtprotoRepoStrongRef from '../../../com/atproto/repo/strongRef.js'
import type * as AppBskyEmbedExternal from '../embed/external.js'
import type * as AppBskyFeedDefs from '../feed/defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.unspecced.getAtmosphereTimelineV2'

export type QueryParams = {
  cursor?: string
}
export type InputSchema = undefined

export interface OutputSchema {
  cursor?: string
  /** Activities and activity groups, sorted newest first by indexedAt. Groups and relatedActivity only contain activities from the same page of results. Activities by actors unavailable to the viewer are omitted before grouping. Clients should ignore entry types they do not recognize. */
  feed: (
    | $Typed<ActivityItem>
    | $Typed<ActivityActorGroup>
    | $Typed<ActivitySubjectGroup>
    | { $type: string }
  )[]
  /** Reusable views referenced by feed entries. Views shared across entries appear once to avoid duplication. Always includes the profile of the actor of every activityItem and activityActorGroup, plus the profiles of at most the newest 3 distinct actors in each activitySubjectGroup and in each collection of an activityItem's relatedActivity. Ex: for a subject group of 12 recommendations, only the profiles of the 3 newest recommenders are included; clients can fetch the rest with app.bsky.actor.getProfiles. */
  relatedViews: (
    $Typed<AppBskyActorDefs.ProfileViewBasic> | { $type: string }
  )[]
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

/** A single activity with its hydrated subject. An activity that creates content, such as publishing an article, is always a standalone item when other activities on the same page target that content; those activities are attached as relatedActivity. Activities whose subject is unavailable to the viewer are omitted from the timeline. */
export interface ActivityItem {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activityItem'
  ref: ComAtprotoRepoStrongRef.Main
  /** The collection of the activity record. Ex: site.standard.graph.recommend. */
  collection: string
  /** When the activity was indexed. Determines the item's position in the feed, even when relatedActivity contains newer activities. */
  indexedAt: string
  actor: string
  subject: ActivitySubject
  /** All available activities on the same page that target content created by this activity, newest first. Ex: recommendations of a newly published article. Only present on activities that create content. Activities targeting content created on an earlier page appear as their own feed entries instead. */
  relatedActivity?: ActivityItemRelatedActivity[]
}

const hashActivityItem = 'activityItem'

export function isActivityItem<V>(v: V) {
  return is$typed(v, id, hashActivityItem)
}

export function validateActivityItem<V>(v: V) {
  return validate<ActivityItem & V>(v, id, hashActivityItem)
}

export interface ActivityItemRelatedActivity {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activityItemRelatedActivity'
  ref: ComAtprotoRepoStrongRef.Main
  collection: string
  indexedAt: string
  actor: string
}

const hashActivityItemRelatedActivity = 'activityItemRelatedActivity'

export function isActivityItemRelatedActivity<V>(v: V) {
  return is$typed(v, id, hashActivityItemRelatedActivity)
}

export function validateActivityItemRelatedActivity<V>(v: V) {
  return validate<ActivityItemRelatedActivity & V>(
    v,
    id,
    hashActivityItemRelatedActivity,
  )
}

/** The hydrated content an activity targets. For activities that create content, such as publishing an article, the subject is the created record itself. */
export interface ActivitySubject {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activitySubject'
  ref: ComAtprotoRepoStrongRef.Main
  view:
    | $Typed<AppBskyEmbedExternal.ViewArticle>
    | $Typed<AppBskyEmbedExternal.ViewArticlePublication>
    | $Typed<AppBskyEmbedExternal.ViewGallery>
    | $Typed<AppBskyEmbedExternal.ViewLivestream>
    | { $type: string }
  bskyPostRef?: ComAtprotoRepoStrongRef.Main
  bskyPostView?: AppBskyFeedDefs.PostView
}

const hashActivitySubject = 'activitySubject'

export function isActivitySubject<V>(v: V) {
  return is$typed(v, id, hashActivitySubject)
}

export function validateActivitySubject<V>(v: V) {
  return validate<ActivitySubject & V>(v, id, hashActivitySubject)
}

/** Activities by one actor in one collection close together in time, such as several articles published by the same author. Activities that create content with relatedActivity are never grouped. Positioned in the feed at its newest activity. */
export interface ActivityActorGroup {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activityActorGroup'
  collection: string
  /** When the group's newest activity was indexed. */
  indexedAt: string
  actor: string
  /** Hydrated subjects of the group's activities, newest first. Currently only the newest subject is included; clients can hydrate the rest from the subject URIs in activities. */
  subjects: ActivitySubject[]
  /** All activities in the group, newest first. */
  activities: ActivityActorGroupItem[]
}

const hashActivityActorGroup = 'activityActorGroup'

export function isActivityActorGroup<V>(v: V) {
  return is$typed(v, id, hashActivityActorGroup)
}

export function validateActivityActorGroup<V>(v: V) {
  return validate<ActivityActorGroup & V>(v, id, hashActivityActorGroup)
}

export interface ActivityActorGroupItem {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activityActorGroupItem'
  ref: ComAtprotoRepoStrongRef.Main
  indexedAt: string
  /** The content the activity targets. Matches ref.uri for activities that create content. */
  subject: string
}

const hashActivityActorGroupItem = 'activityActorGroupItem'

export function isActivityActorGroupItem<V>(v: V) {
  return is$typed(v, id, hashActivityActorGroupItem)
}

export function validateActivityActorGroupItem<V>(v: V) {
  return validate<ActivityActorGroupItem & V>(v, id, hashActivityActorGroupItem)
}

/** Activities by at least two actors in one collection targeting the same subject, such as several recommendations of an article published on an earlier page. Positioned in the feed at its newest activity. */
export interface ActivitySubjectGroup {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activitySubjectGroup'
  collection: string
  /** When the group's newest activity was indexed. */
  indexedAt: string
  subject: ActivitySubject
  /** All activities in the group, newest first. */
  activities: ActivitySubjectGroupItem[]
}

const hashActivitySubjectGroup = 'activitySubjectGroup'

export function isActivitySubjectGroup<V>(v: V) {
  return is$typed(v, id, hashActivitySubjectGroup)
}

export function validateActivitySubjectGroup<V>(v: V) {
  return validate<ActivitySubjectGroup & V>(v, id, hashActivitySubjectGroup)
}

export interface ActivitySubjectGroupItem {
  $type?: 'app.bsky.unspecced.getAtmosphereTimelineV2#activitySubjectGroupItem'
  ref: ComAtprotoRepoStrongRef.Main
  indexedAt: string
  actor: string
}

const hashActivitySubjectGroupItem = 'activitySubjectGroupItem'

export function isActivitySubjectGroupItem<V>(v: V) {
  return is$typed(v, id, hashActivitySubjectGroupItem)
}

export function validateActivitySubjectGroupItem<V>(v: V) {
  return validate<ActivitySubjectGroupItem & V>(
    v,
    id,
    hashActivitySubjectGroupItem,
  )
}
