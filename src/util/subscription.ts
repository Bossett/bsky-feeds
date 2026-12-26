import { Database } from '../db'

import { Jetstream, CommitType } from '@skyware/jetstream'
import WebSocket from 'ws'

import { Semaphore } from 'async-mutex'

const semaphore = new Semaphore(128)

const includedRecords = new Set(['app.bsky.feed.post'])

export abstract class FirehoseSubscriptionBase {
  public jetstream: Jetstream

  constructor(public db: Database, public service: string) {}

  abstract handleEvent(evt: any): Promise<void>

  async run(subscriptionReconnectDelay: number) {
    let lastSuccessfulCursor = (await this.getCursor()).cursor
    const eventQueue: any[] = []

    this.jetstream = new Jetstream({
      wantedCollections: Array.from(includedRecords.values()),
      ws: WebSocket,
      cursor: lastSuccessfulCursor,
      endpoint: 'wss://jetstream2.us-west.bsky.network/subscribe',
    })

    this.jetstream.on('commit', (event) => {
      eventQueue.push(event)
      if (
        eventQueue.length > 100000 &&
        this.jetstream.ws?.readyState === WebSocket.OPEN
      ) {
        console.log('core: queue too large, closing jetstream...')
        this.jetstream.close()
      }
    })

    const processEvent = async (event: any) => {
      const posts = {
        cursor: event.time_us,
        creates: [] as {
          uri: string
          cid: string
          author: string
          record: any
        }[],
        deletes: [] as { uri: string }[],
      }

      if (event.commit.operation === CommitType.Create) {
        posts.creates.push({
          uri: `at://${event.did}/${event.commit.collection}/${event.commit.rkey}`,
          cid: event.commit.cid,
          author: event.did,
          record: event.commit.record,
        })
      }
      if (event.commit.operation === CommitType.Delete) {
        posts.deletes.push({
          uri: `at://${event.did}/${event.commit.collection}/${event.commit.rkey}`,
        })
      }

      return posts
    }

    const processQueue = async () => {
      let handledEvents = 0
      let lastSuccessfulCursor = (await this.getCursor()).cursor

      while (true) {
        if (eventQueue.length === 0) {
          if (
            this.jetstream.ws?.readyState !== WebSocket.OPEN &&
            this.jetstream.ws?.readyState !== WebSocket.CONNECTING
          ) {
            console.log('core: jetstream closed, starting...')
            this.jetstream.cursor = lastSuccessfulCursor
            this.jetstream.start()
          } else {
            await new Promise((resolve) => setTimeout(resolve, 1))
          }
        }

        while (eventQueue.length > 0) {
          const event = eventQueue.shift()
          if (!event) continue

          const posts = await processEvent(event)
          if (handledEvents >= 1000) {
            if (lastSuccessfulCursor) this.updateCursor(lastSuccessfulCursor)
            handledEvents = 0
          }

          await semaphore.acquire().then(async ([value, release]) => {
            this.handleEvent(posts)
              .then(() => {
                lastSuccessfulCursor = posts.cursor
                handledEvents++
              })
              .finally(() => {
                release()
              })
          })
        }
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 10 * 1000))
    await processQueue()
  }

  async updateCursor(cursor: number) {
    await this.db.updateSubStateCursor(this.service, cursor)
  }

  async getCursor(): Promise<{ cursor?: number }> {
    const res = await this.db.getSubStateCursor(this.service)
    return res ? { cursor: res.cursor } : {}
  }
}
