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
import type * as ComAtprotoRepoStrongRef from '../../../com/atproto/repo/strongRef.js'
import type * as ComAtprotoLabelDefs from '../../../com/atproto/label/defs.js'
import type * as AppBskyActorDefs from '../actor/defs.js'
import type * as AppBskyEmbedDefs from './defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.embed.external'

/** A representation of some externally linked content (eg, a URL and 'card'), embedded in a Bluesky record (eg, a post). */
export interface Main {
  $type?: 'app.bsky.embed.external'
  external: External
}

const hashMain = 'main'

export function isMain<V>(v: V) {
  return is$typed(v, id, hashMain)
}

export function validateMain<V>(v: V) {
  return validate<Main & V>(v, id, hashMain)
}

export interface External {
  $type?: 'app.bsky.embed.external#external'
  uri: string
  title: string
  description: string
  thumb?: BlobRef
  /** StrongRefs (uri+cid) of the Atmosphere records that backed this view. */
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
}

const hashExternal = 'external'

export function isExternal<V>(v: V) {
  return is$typed(v, id, hashExternal)
}

export function validateExternal<V>(v: V) {
  return validate<External & V>(v, id, hashExternal)
}

export interface View {
  $type?: 'app.bsky.embed.external#view'
  external: ViewExternal
  data?:
    | $Typed<ViewArticle>
    | $Typed<ViewArticlePublication>
    | $Typed<ViewGallery>
    | $Typed<ViewLivestream>
    | { $type: string }
}

const hashView = 'view'

export function isView<V>(v: V) {
  return is$typed(v, id, hashView)
}

export function validateView<V>(v: V) {
  return validate<View & V>(v, id, hashView)
}

export interface ViewExternal {
  $type?: 'app.bsky.embed.external#viewExternal'
  uri: string
  title: string
  description: string
  thumb?: string
  /** When the external content was created, if available. Example: a publication date, for an article. */
  createdAt?: string
  /** When the external content was updated, if available. */
  updatedAt?: string
  /** Estimated reading time in minutes, if applicable and available. */
  readingTime?: number
  labels?: ComAtprotoLabelDefs.Label[]
  source?: ViewExternalSource
  /** StrongRefs (uri+cid) of the Atmosphere records that backed this view. */
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  /** Profiles of the owners of the Atmosphere records that backed this view. */
  associatedProfiles?: AppBskyActorDefs.ProfileViewBasic[]
}

const hashViewExternal = 'viewExternal'

export function isViewExternal<V>(v: V) {
  return is$typed(v, id, hashViewExternal)
}

export function validateViewExternal<V>(v: V) {
  return validate<ViewExternal & V>(v, id, hashViewExternal)
}

/** The source of an external embed, such as a standard.site publication. */
export interface ViewExternalSource {
  $type?: 'app.bsky.embed.external#viewExternalSource'
  /** URI of the source, if available. Example: the https:// URL of a site.standard.publication record. */
  uri: string
  /** Fully-qualified URL where an icon representing the source can be fetched. For example, CDN location provided by the App View. */
  icon?: string
  title: string
  description?: string
  theme?: ViewExternalSourceTheme
}

const hashViewExternalSource = 'viewExternalSource'

export function isViewExternalSource<V>(v: V) {
  return is$typed(v, id, hashViewExternalSource)
}

export function validateViewExternalSource<V>(v: V) {
  return validate<ViewExternalSource & V>(v, id, hashViewExternalSource)
}

/** The theme colors of an external source, such as a site.standard.publication. These colors may be used when rendering an embed from that source. */
export interface ViewExternalSourceTheme {
  $type?: 'app.bsky.embed.external#viewExternalSourceTheme'
  backgroundRGB?: ColorRGB
  foregroundRGB?: ColorRGB
  accentRGB?: ColorRGB
  accentForegroundRGB?: ColorRGB
}

const hashViewExternalSourceTheme = 'viewExternalSourceTheme'

export function isViewExternalSourceTheme<V>(v: V) {
  return is$typed(v, id, hashViewExternalSourceTheme)
}

export function validateViewExternalSourceTheme<V>(v: V) {
  return validate<ViewExternalSourceTheme & V>(
    v,
    id,
    hashViewExternalSourceTheme,
  )
}

/** RGB color definition, inspired by site.standard.theme.color#rgb */
export interface ColorRGB {
  $type?: 'app.bsky.embed.external#colorRGB'
  r: number
  g: number
  b: number
}

const hashColorRGB = 'colorRGB'

export function isColorRGB<V>(v: V) {
  return is$typed(v, id, hashColorRGB)
}

export function validateColorRGB<V>(v: V) {
  return validate<ColorRGB & V>(v, id, hashColorRGB)
}

export interface ViewArticle {
  $type?: 'app.bsky.embed.external#viewArticle'
  /** Best-effort provider domain for cosmetic attribution, such as pckt.blog. Not verified provenance. */
  providerId?: string
  uri: string
  title: string
  description: string
  createdAt?: string
  updatedAt?: string
  labels?: ComAtprotoLabelDefs.Label[]
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedProfiles?: AppBskyActorDefs.ProfileViewBasic[]
  image?: string
  publisher?: ViewArticlePublication
  readingTime?: number
  viewer?: ViewArticleViewerState
  likeCount?: number
  /** Available profile previews. Selected deterministically by DID; not a ranking. Deprecated: use viewer.knownLikers instead. */
  likers?: AppBskyActorDefs.ProfileViewBasic[]
}

const hashViewArticle = 'viewArticle'

export function isViewArticle<V>(v: V) {
  return is$typed(v, id, hashViewArticle)
}

export function validateViewArticle<V>(v: V) {
  return validate<ViewArticle & V>(v, id, hashViewArticle)
}

/** Metadata about the requesting account's relationship with the subject article. Only has meaningful content for authed requests. */
export interface ViewArticleViewerState {
  $type?: 'app.bsky.embed.external#viewArticleViewerState'
  /** The requesting account's site.standard.graph.recommend record for this article, if recommended. */
  like?: string
  /** Up to 3 accounts the requesting account follows that recommended the subject, newest first. Never includes the requesting account. */
  knownLikers?: AppBskyActorDefs.ProfileViewBasic[]
  /** Total number of accounts the requesting account follows that recommended the subject, including those in knownLikers. */
  knownLikerCount?: number
}

const hashViewArticleViewerState = 'viewArticleViewerState'

export function isViewArticleViewerState<V>(v: V) {
  return is$typed(v, id, hashViewArticleViewerState)
}

export function validateViewArticleViewerState<V>(v: V) {
  return validate<ViewArticleViewerState & V>(v, id, hashViewArticleViewerState)
}

export interface ViewArticlePublication {
  $type?: 'app.bsky.embed.external#viewArticlePublication'
  /** Best-effort provider domain for cosmetic attribution, such as pckt.blog. Not verified provenance. */
  providerId?: string
  uri: string
  title: string
  description: string
  createdAt?: string
  updatedAt?: string
  labels?: ComAtprotoLabelDefs.Label[]
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedProfiles?: AppBskyActorDefs.ProfileViewBasic[]
  logo?: string
  image?: string
  theme?: ViewArticlePublicationTheme
  viewer?: ViewArticlePublicationViewerState
  subscriptionCount?: number
  /** Available profile previews. Selected deterministically by DID; not a ranking. */
  subscribers?: AppBskyActorDefs.ProfileViewBasic[]
}

const hashViewArticlePublication = 'viewArticlePublication'

export function isViewArticlePublication<V>(v: V) {
  return is$typed(v, id, hashViewArticlePublication)
}

export function validateViewArticlePublication<V>(v: V) {
  return validate<ViewArticlePublication & V>(v, id, hashViewArticlePublication)
}

/** Metadata about the requesting account's relationship with the subject publication. Only has meaningful content for authed requests. */
export interface ViewArticlePublicationViewerState {
  $type?: 'app.bsky.embed.external#viewArticlePublicationViewerState'
  /** The requesting account's site.standard.graph.subscription record for this publication, if subscribed. */
  subscription?: string
  /** Up to 3 accounts the requesting account follows that subscribed to the subject, newest first. Never includes the requesting account. */
  knownSubscribers?: AppBskyActorDefs.ProfileViewBasic[]
  /** Total number of accounts the requesting account follows that subscribed to the subject, including those in knownSubscribers. */
  knownSubscriberCount?: number
}

const hashViewArticlePublicationViewerState =
  'viewArticlePublicationViewerState'

export function isViewArticlePublicationViewerState<V>(v: V) {
  return is$typed(v, id, hashViewArticlePublicationViewerState)
}

export function validateViewArticlePublicationViewerState<V>(v: V) {
  return validate<ViewArticlePublicationViewerState & V>(
    v,
    id,
    hashViewArticlePublicationViewerState,
  )
}

export interface ViewArticlePublicationTheme {
  $type?: 'app.bsky.embed.external#viewArticlePublicationTheme'
  /** Hex color string, if available. Example: '#ffffff'. */
  background?: string
  /** Hex color string, if available. Example: '#ffffff'. */
  foreground?: string
  /** Hex color string, if available. Example: '#ffffff'. */
  accent?: string
  /** Hex color string, if available. Example: '#ffffff'. */
  accentForeground?: string
}

const hashViewArticlePublicationTheme = 'viewArticlePublicationTheme'

export function isViewArticlePublicationTheme<V>(v: V) {
  return is$typed(v, id, hashViewArticlePublicationTheme)
}

export function validateViewArticlePublicationTheme<V>(v: V) {
  return validate<ViewArticlePublicationTheme & V>(
    v,
    id,
    hashViewArticlePublicationTheme,
  )
}

export interface ViewGallery {
  $type?: 'app.bsky.embed.external#viewGallery'
  /** Best-effort provider domain for cosmetic attribution, such as grain.social. Not verified provenance. */
  providerId?: string
  uri: string
  title: string
  description: string
  createdAt?: string
  updatedAt?: string
  labels?: ComAtprotoLabelDefs.Label[]
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedProfiles?: AppBskyActorDefs.ProfileViewBasic[]
  /** The media items in the gallery. Each item may be of a different type, but all types must be supported by the client. */
  items: ($Typed<ViewGalleryImage> | { $type: string })[]
  /** Total number of gallery item backlinks, independent of the items included in this view. */
  photoCount?: number
  viewer?: ViewGalleryViewerState
  likeCount?: number
  /** Available profile previews. Selected deterministically by DID; not a ranking. Deprecated: use viewer.knownLikers instead. */
  likers?: AppBskyActorDefs.ProfileViewBasic[]
}

const hashViewGallery = 'viewGallery'

export function isViewGallery<V>(v: V) {
  return is$typed(v, id, hashViewGallery)
}

export function validateViewGallery<V>(v: V) {
  return validate<ViewGallery & V>(v, id, hashViewGallery)
}

/** Metadata about the requesting account's relationship with the subject gallery. Only has meaningful content for authed requests. */
export interface ViewGalleryViewerState {
  $type?: 'app.bsky.embed.external#viewGalleryViewerState'
  /** The requesting account's social.grain.favorite record for this gallery, if favorited. */
  like?: string
  /** Up to 3 accounts the requesting account follows that favorited the subject, newest first. Never includes the requesting account. */
  knownLikers?: AppBskyActorDefs.ProfileViewBasic[]
  /** Total number of accounts the requesting account follows that favorited the subject, including those in knownLikers. */
  knownLikerCount?: number
}

const hashViewGalleryViewerState = 'viewGalleryViewerState'

export function isViewGalleryViewerState<V>(v: V) {
  return is$typed(v, id, hashViewGalleryViewerState)
}

export function validateViewGalleryViewerState<V>(v: V) {
  return validate<ViewGalleryViewerState & V>(v, id, hashViewGalleryViewerState)
}

export interface ViewGalleryImage {
  $type?: 'app.bsky.embed.external#viewGalleryImage'
  /** Fully-qualified URL where a thumbnail of the image can be fetched. For example, CDN location provided by the App View. */
  thumbnail: string
  /** Fully-qualified URL where a large version of the image can be fetched. May or may not be the exact original blob. For example, CDN location provided by the App View. */
  fullsize: string
  /** Alt text description of the image, for accessibility. */
  alt?: string
  aspectRatio?: AppBskyEmbedDefs.AspectRatio
}

const hashViewGalleryImage = 'viewGalleryImage'

export function isViewGalleryImage<V>(v: V) {
  return is$typed(v, id, hashViewGalleryImage)
}

export function validateViewGalleryImage<V>(v: V) {
  return validate<ViewGalleryImage & V>(v, id, hashViewGalleryImage)
}

export interface ViewLivestream {
  $type?: 'app.bsky.embed.external#viewLivestream'
  /** Best-effort provider domain for cosmetic attribution, such as stream.place. Not verified provenance. */
  providerId?: string
  uri: string
  title: string
  description: string
  createdAt?: string
  updatedAt?: string
  labels?: ComAtprotoLabelDefs.Label[]
  associatedRefs?: ComAtprotoRepoStrongRef.Main[]
  associatedProfiles?: AppBskyActorDefs.ProfileViewBasic[]
  image?: string
  /** True if the livestream is currently active at the time this view is served, false if it has ended. */
  active: boolean
  startedAt?: string
  endedAt?: string
  /** When the livestream last reported that it was live. A livestream without endedAt is considered active until two minutes after its last heartbeat; clients can apply the same window to tell whether a cached view is still live. */
  lastSeenAt?: string
}

const hashViewLivestream = 'viewLivestream'

export function isViewLivestream<V>(v: V) {
  return is$typed(v, id, hashViewLivestream)
}

export function validateViewLivestream<V>(v: V) {
  return validate<ViewLivestream & V>(v, id, hashViewLivestream)
}
