import { useEffect, useRef } from 'react'
import { mountRise } from '../home/motion'
import { Hero } from '../home/Hero'
import { RoleCards } from '../home/RoleCards'
import { Tools } from '../home/Tools'
import { GitHub } from '../home/GitHub'
import { MemoryStack } from '../home/MemoryStack'
import { Stage } from '../home/Stage'
import { Latest } from '../home/Latest'
import { Shelf } from '../home/Shelf'

/** The home page. Each part is one file in src/home. */
export function Overview() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => mountRise(root.current!), [])
  return (
    <div ref={root}>
      <Hero />
      <RoleCards />
      <Tools />
      <GitHub />
      <MemoryStack />
      <Stage />
      <Latest />
      <Shelf />
    </div>
  )
}
