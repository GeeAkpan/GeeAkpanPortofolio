import type { RoleId } from '../data/home'
import { shots, type ShotKey } from '../data/shots'
import growth from '../assets/home/growth.jpg'
import community from '../assets/home/community.jpg'
import devrel from '../assets/home/devrel.jpg'

const photos: Partial<Record<RoleId, { src: string; alt: string }>> = {
  growth: { src: growth, alt: 'Godswill running an Alchemy session' },
  community: { src: community, alt: "Godswill speaking to the audience at Innovate'24" },
  devrel: { src: devrel, alt: 'Godswill teaching a smart contract workshop in Abia' },
}
const fan: ShotKey[] = ['skillr', 'marty', 'mypluggg']
const wall: ShotKey[] = ['northline', 'ofanda', 'concave', 'deja', 'matara', 'sylvia', 'marstats', 'marty', 'skillr']

/** Each role's proof: a photo, a fan of products, or a wall of sites. Used on the role card and on the role page. */
export function RoleArt({ role }: { role: RoleId }) {
  const photo = photos[role]
  if (photo)
    return (
      <div className="art art--photo">
        <img src={photo.src} alt={photo.alt} decoding="async" />
      </div>
    )
  return (
    <div className={role === 'product' ? 'art art--fan' : 'art art--wall'}>
      {(role === 'product' ? fan : wall).map((k) => (
        <img key={k} src={shots[k]} alt="" decoding="async" />
      ))}
    </div>
  )
}
