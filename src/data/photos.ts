// Photos of Godswill. Files live in src/assets/photos (resized to 1400px for the web).
import deskBuidl from '../assets/photos/desk-buidl.jpg'
import deskSmile from '../assets/photos/desk-smile.jpg'
import innovatePodium from '../assets/photos/innovate-podium.jpg'
import innovateSpeaking from '../assets/photos/innovate-speaking.jpg'
import laptopStickers from '../assets/photos/laptop-stickers.jpg'
import radio from '../assets/photos/radio.jpg'
import stageAudience from '../assets/photos/stage-audience.jpg'

export type Photo = { src: string; alt: string; caption?: string }

export const photos = {
  deskBuidl: { src: deskBuidl, alt: 'Godswill writing Solidity at his desk during a live call', caption: 'Writing Solidity on a live session' },
  deskSmile: { src: deskSmile, alt: 'Godswill smiling at his desk with a presentation on screen', caption: 'At the desk' },
  innovatePodium: { src: innovatePodium, alt: "Godswill on stage at Innovate'24", caption: "Hosting Innovate'24" },
  innovateSpeaking: { src: innovateSpeaking, alt: "Godswill speaking to the audience at Innovate'24", caption: "Speaking at Innovate'24" },
  laptopStickers: { src: laptopStickers, alt: 'Godswill working on a laptop covered in Web3 community stickers', caption: 'Planning the next release' },
  radio: { src: radio, alt: 'Godswill speaking on a radio show in a studio', caption: 'On air on XL 106.9 FM' },
  stageAudience: { src: stageAudience, alt: 'Godswill addressing a full hall from the stage', caption: 'Growth Masterclass, Uyo' },
} satisfies Record<string, Photo>
