// Speaking engagements. Each memory is one event with its photos; the first photo is the cover.
// Photos live in src/assets/memories (resized to 1400px).
import alchemy1 from '../assets/memories/alchemy-1.jpg'
import alchemy2 from '../assets/memories/alchemy-2.jpg'
import alchemy3 from '../assets/memories/alchemy-3.jpg'
import arb1 from '../assets/memories/arbitrum-uniuyo-1.jpg'
import arb2 from '../assets/memories/arbitrum-uniuyo-2.jpg'
import arb3 from '../assets/memories/arbitrum-uniuyo-3.jpg'
import arb4 from '../assets/memories/arbitrum-uniuyo-4.jpg'
import keynote1 from '../assets/memories/keynote-1.jpg'
import keynote2 from '../assets/memories/keynote-2.jpg'
import mc1 from '../assets/memories/masterclass-1.jpg'
import mc2 from '../assets/memories/masterclass-2.jpg'
import mc3 from '../assets/memories/masterclass-3.jpg'
import mc4 from '../assets/memories/masterclass-4.jpg'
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
  kind: 'Keynote' | 'Workshop' | 'Meetup' | 'Radio' | 'Podcast' | 'Talk' | 'Host'
  text: string
  photos: string[]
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
