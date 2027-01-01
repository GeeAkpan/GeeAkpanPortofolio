// What people can book Godswill to do on stage. Used by the Speaking page (/speaking/).
import { ask } from './server'
import { stackCovers } from './home'
import { photos } from './photos'

export type Format = { id: string; name: string; text: string; role: 'growth' | 'product' | 'community' | 'devrel' | 'engineering'; photo: string; at: string }
export const formats: Format[] = [
  { id: 'keynote', name: 'Keynote', text: 'One talk to the whole room', role: 'engineering', photo: stackCovers['growth-masterclass'], at: '25% 60%' },
  { id: 'host', name: 'Host', text: 'I run the stage and introduce every session', role: 'community', photo: stackCovers['innovate-24'], at: '50% 22%' },
  { id: 'workshop', name: 'Workshop', text: 'A practical class for students, teams or developers', role: 'product', photo: stackCovers.alchemy, at: '40% 40%' },
  { id: 'panel', name: 'Panel', text: 'As a guest or the moderator', role: 'devrel', photo: stackCovers['arbitrum-uniuyo'], at: '50% 40%' },
  { id: 'podcast', name: 'Podcast or radio', text: 'In your studio or over a call', role: 'growth', photo: stackCovers.radio, at: '40% 60%' },
  { id: 'online', name: 'Online session', text: 'A talk or class over video', role: 'engineering', photo: photos.deskSmile.src, at: '50% 24%' },
]
export const topics = ['Product management', 'Growth marketing', 'Community building', 'Careers in tech', 'Developer relations', 'Web3 and blockchain', 'Faith events', 'Something else']
export const sizes = ['Under 50', '50 to 200', '200 to 1,000', 'Over 1,000']

export type Request = { formats: string[]; topics: string[]; event: string; date: string; place: string; size: string; budget: string; about: string; name: string; email: string; org: string }
export const sendRequest = (r: Request) => ask<{ ref: string; emailed: boolean }>('speaking', r)
