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
import type * as AppBskyFeedDefs from '../feed/defs.js'
import type * as AppBskyEmbedExternal from '../embed/external.js'
import type * as AppBskyActorDefs from '../actor/defs.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'app.bsky.unspecced.getAtmosphereExploreTab'

export type QueryParams = {
  /** Preferred languages for article and photo gallery recommendations when their algorithmic recommendations are enabled. Ignored otherwise. */
  langs?: string[]
}
export type InputSchema = undefined

export interface OutputSchema {
  announcementBanner?: AnnouncementBanner
  articles: ArticleList
  publications: PublicationList
  photos: GalleryList
  livestreams: LivestreamList
  apps: AppCard[]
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

export interface ArticleList {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#articleList'
  items: ArticleItem[]
  /** Snowflake for this list's recommendation, use when submitting recommendation events. Omitted when the list is not algorithmically recommended. */
  recIdStr?: string
}

const hashArticleList = 'articleList'

export function isArticleList<V>(v: V) {
  return is$typed(v, id, hashArticleList)
}

export function validateArticleList<V>(v: V) {
  return validate<ArticleList & V>(v, id, hashArticleList)
}

export interface PublicationList {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#publicationList'
  items: PublicationItem[]
  /** Snowflake for this list's recommendation, use when submitting recommendation events. Omitted when the list is not algorithmically recommended. */
  recIdStr?: string
}

const hashPublicationList = 'publicationList'

export function isPublicationList<V>(v: V) {
  return is$typed(v, id, hashPublicationList)
}

export function validatePublicationList<V>(v: V) {
  return validate<PublicationList & V>(v, id, hashPublicationList)
}

export interface GalleryList {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#galleryList'
  items: GalleryItem[]
  /** Snowflake for this list's recommendation, use when submitting recommendation events. Omitted when the list is not algorithmically recommended. */
  recIdStr?: string
}

const hashGalleryList = 'galleryList'

export function isGalleryList<V>(v: V) {
  return is$typed(v, id, hashGalleryList)
}

export function validateGalleryList<V>(v: V) {
  return validate<GalleryList & V>(v, id, hashGalleryList)
}

export interface LivestreamList {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#livestreamList'
  items: LivestreamItem[]
  /** Snowflake for this list's recommendation, use when submitting recommendation events. Omitted when the list is not algorithmically recommended. */
  recIdStr?: string
}

const hashLivestreamList = 'livestreamList'

export function isLivestreamList<V>(v: V) {
  return is$typed(v, id, hashLivestreamList)
}

export function validateLivestreamList<V>(v: V) {
  return validate<LivestreamList & V>(v, id, hashLivestreamList)
}

export interface ArticleItem {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#articleItem'
  /** Deprecated. Retained for compatibility; always false. */
  featured: boolean
  bskyPostRef?: ComAtprotoRepoStrongRef.Main
  viewBskyPost?: AppBskyFeedDefs.PostView
  view: AppBskyEmbedExternal.ViewArticle
}

const hashArticleItem = 'articleItem'

export function isArticleItem<V>(v: V) {
  return is$typed(v, id, hashArticleItem)
}

export function validateArticleItem<V>(v: V) {
  return validate<ArticleItem & V>(v, id, hashArticleItem)
}

export interface PublicationItem {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#publicationItem'
  /** Deprecated. Retained for compatibility; always false. */
  featured: boolean
  view: AppBskyEmbedExternal.ViewArticlePublication
}

const hashPublicationItem = 'publicationItem'

export function isPublicationItem<V>(v: V) {
  return is$typed(v, id, hashPublicationItem)
}

export function validatePublicationItem<V>(v: V) {
  return validate<PublicationItem & V>(v, id, hashPublicationItem)
}

export interface GalleryItem {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#galleryItem'
  /** Deprecated. Retained for compatibility; always false. */
  featured: boolean
  view: AppBskyEmbedExternal.ViewGallery
}

const hashGalleryItem = 'galleryItem'

export function isGalleryItem<V>(v: V) {
  return is$typed(v, id, hashGalleryItem)
}

export function validateGalleryItem<V>(v: V) {
  return validate<GalleryItem & V>(v, id, hashGalleryItem)
}

export interface LivestreamItem {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#livestreamItem'
  /** Deprecated. Retained for compatibility; always false. */
  featured: boolean
  bskyPostRef?: ComAtprotoRepoStrongRef.Main
  viewBskyPost?: AppBskyFeedDefs.PostView
  view: AppBskyEmbedExternal.ViewLivestream
}

const hashLivestreamItem = 'livestreamItem'

export function isLivestreamItem<V>(v: V) {
  return is$typed(v, id, hashLivestreamItem)
}

export function validateLivestreamItem<V>(v: V) {
  return validate<LivestreamItem & V>(v, id, hashLivestreamItem)
}

export interface AnnouncementBanner {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#announcementBanner'
  id?: string
  title?: string
  description?: string
  url?: string
  image?: string
  overlayColor?: string
  textColor?: string
}

const hashAnnouncementBanner = 'announcementBanner'

export function isAnnouncementBanner<V>(v: V) {
  return is$typed(v, id, hashAnnouncementBanner)
}

export function validateAnnouncementBanner<V>(v: V) {
  return validate<AnnouncementBanner & V>(v, id, hashAnnouncementBanner)
}

export interface AppCard {
  $type?: 'app.bsky.unspecced.getAtmosphereExploreTab#appCard'
  id?: string
  title?: string
  description?: string
  /** The profile avatar when available, otherwise the editorial logo. */
  logo?: string
  /** The profile banner when available, otherwise the editorial background image. */
  backgroundImage?: string
  /** Deprecated. Retained for compatibility. */
  overlayColor?: string
  /** Deprecated. Retained for compatibility. */
  textColor?: string
  url?: string
  category?: string
  profile?: AppBskyActorDefs.ProfileViewDetailed
}

const hashAppCard = 'appCard'

export function isAppCard<V>(v: V) {
  return is$typed(v, id, hashAppCard)
}

export function validateAppCard<V>(v: V) {
  return validate<AppCard & V>(v, id, hashAppCard)
}
