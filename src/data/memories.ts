// Speaking engagements. Each memory is one event with its photos; the first photo is the cover.
// Photos live in src/assets/memories (resized to 1400px).
import alchemy1 from '../assets/memories/alchemy-1.jpg'
import alchemy2 from '../assets/memories/alchemy-2.jpg'
import alchemy3 from '../assets/memories/alchemy-3.jpg'
import arb1 from '../assets/memories/arbitrum-uniuyo-1.jpg'
import arb2 from '../assets/memories/arbitrum-uniuyo-2.jpg'
import arb3 from '../assets/memories/arbitrum-uniuyo-3.jpg'
import arb4 from '../assets/memories/arbitrum-uniuyo-4.jpg'
import doxazo from '../assets/memories/doxazo.jpg'
import heralds1 from '../assets/memories/heralds-1.jpg'
import heralds2 from '../assets/memories/heralds-2.jpg'
import heralds3 from '../assets/memories/heralds-3.jpg'
import heralds4 from '../assets/memories/heralds-4.jpg'
import heralds5 from '../assets/memories/heralds-5.jpg'
import heralds6 from '../assets/memories/heralds-6.jpg'
import heralds7 from '../assets/memories/heralds-7.jpg'
import heralds8 from '../assets/memories/heralds-8.jpg'
import heralds9 from '../assets/memories/heralds-9.jpg'
import heralds10 from '../assets/memories/heralds-10.jpg'
import heralds11 from '../assets/memories/heralds-11.jpg'
import heralds12 from '../assets/memories/heralds-12.jpg'
import heralds13 from '../assets/memories/heralds-13.jpg'
import heralds14 from '../assets/memories/heralds-14.jpg'
import heralds15 from '../assets/memories/heralds-15.jpg'
import heralds16 from '../assets/memories/heralds-16.jpg'
import keynote1 from '../assets/memories/keynote-1.jpg'
import keynote2 from '../assets/memories/keynote-2.jpg'
import mc1 from '../assets/memories/masterclass-1.jpg'
import mc2 from '../assets/memories/masterclass-2.jpg'
import mc3 from '../assets/memories/masterclass-3.jpg'
import mc4 from '../assets/memories/masterclass-4.jpg'
import booths from '../assets/memories/no-more-booths.jpg'
import pod1 from '../assets/memories/podcast-1.jpg'
import pod2 from '../assets/memories/podcast-2.jpg'
import radio1 from '../assets/memories/radio-1.jpg'
import radio2 from '../assets/memories/radio-2.jpg'
import radio3 from '../assets/memories/radio-3.jpg'
import shardeum from '../assets/memories/shardeum-abia.jpg'
import weavedb from '../assets/memories/weavedb.jpg'
import { photos } from './photos'

export type Memory = {
  id: string
  title: string
  /** Where and when, e.g. "Uyo, Nigeria" */
  place: string
  /** What kind of appearance */
  kind: 'Keynote' | 'Workshop' | 'Meetup' | 'Radio' | 'Podcast' | 'Talk' | 'Host' | 'Teaching'
  text: string
  photos: string[]
  /** Which part to keep when tall photos are cropped, as a CSS object-position */
  focus?: string
}

export const memories: Memory[] = [
  {
    id: 'growth-masterclass',
    title: 'Growth Masterclass',
    place: 'Uyo, Nigeria',
    kind: 'Keynote',
    text: 'Spoke to a packed, two-level hall on careers versus jobs and how technology is shrinking the world of work.',
    photos: [mc1, mc2, mc3, mc4],
  },
  {
    id: 'innovate-24',
    title: "Innovate'24",
    place: 'Vinpy Event Centre, Nigeria',
    kind: 'Host',
    text: "Hosted and spoke at FTLD's Innovate'24 conference, which drew more than 1,700 attendees. I hosted Innovate'25 the year after, with more than 5,000 attendees across three days.",
    photos: [photos.innovateSpeaking.src, photos.innovatePodium.src],
  },
  {
    id: 'arbitrum-uniuyo',
    title: 'Arbitrum Meetup, University of Uyo',
    place: 'Uyo, Nigeria',
    kind: 'Meetup',
    text: 'Introduced students and builders to Arbitrum and Arbitrum Nova at a campus meetup.',
    photos: [arb1, arb2, arb3, arb4],
  },
  {
    id: 'heralds',
    title: 'Faith teachings',
    place: 'Heralds International Christian Centre',
    kind: 'Teaching',
    text: 'Teaching, prayer and worship at church, in the year themed Airborne (John 3:8).',
    photos: [heralds1, heralds2, heralds3, heralds4, heralds5, heralds6, heralds7, heralds8, heralds9, heralds10, heralds11, heralds12, heralds13, heralds14, heralds15, heralds16],
    focus: '50% 28%',
  },
  {
    id: 'alchemy',
    title: 'Building with Alchemy',
    place: 'Nigeria',
    kind: 'Workshop',
    text: 'Ran an Alchemy session on Web3, crypto and blockchain basics, and why builders get rewarded more than users.',
    photos: [alchemy2, alchemy1, alchemy3],
  },
  {
    id: 'shardeum-abia',
    title: 'Shardeum Proof of Community',
    place: 'Rad5 Academy, Abia, Nigeria',
    kind: 'Workshop',
    text: 'Taught "Smart Contract Development: All You Need to Know" to developers for the Shardeum Proof of Community campaign.',
    photos: [shardeum],
  },
  {
    id: 'weavedb',
    title: 'WeaveDB & Persistence session',
    place: 'Nigeria',
    kind: 'Talk',
    text: 'Spoke to builders at a WeaveDB event, representing Persistence.',
    photos: [weavedb],
  },
  {
    id: 'doxazo',
    title: 'Doxazo 5.0',
    place: 'Heralds',
    kind: 'Teaching',
    text: 'Spoke in session five of Doxazo, an evening of worship and expressions.',
    photos: [doxazo],
  },
  {
    id: 'no-more-booths',
    title: 'No More Booths',
    place: 'Heralds',
    kind: 'Teaching',
    text: 'Spoke at the Feast of Tabernacles, themed No More Booths, to people in the room and on a video call.',
    photos: [booths],
  },
  {
    id: 'radio',
    title: 'On air: XL 106.9 FM',
    place: 'Radio studio',
    kind: 'Radio',
    text: "Talked Web3, tech careers and Innovate'24 on live radio.",
    photos: [radio3, radio1, radio2],
  },
  {
    id: 'podcast',
    title: 'Podcast guest',
    place: 'Studio',
    kind: 'Podcast',
    text: 'Joined a podcast conversation on tech, building and careers.',
    photos: [pod2, pod1],
  },
  {
    id: 'keynote-hall',
    title: 'Keynote talk',
    place: 'Nigeria',
    kind: 'Keynote',
    text: 'Delivered a keynote to a filmed audience.',
    photos: [keynote2, keynote1],
  },
]
