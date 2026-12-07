import { Header } from './components/Header'
import { Overview } from './components/Overview'
import { RolePage } from './components/RolePage'
import { WritingPage } from './components/Writing'
import { MemoriesPage } from './components/Memories'
import { BookPage } from './components/Book'
import { profile } from './data/content'
import { roles } from './data/roles'
import { useRoute } from './hooks/useRoute'
import { setCurrentPage } from './data/seo'

export default function App({ initialRoute }: { initialRoute?: string }) {
  const route = useRoute(initialRoute)
  setCurrentPage(route)
  const role = roles.find((r) => r.id === route)
  return (
    <>
      <Header route={route} />
      <main className="wrap" id="top">
        {role ? <RolePage key={role.id} role={role} /> : route === 'writing' ? <WritingPage /> : route === 'memories' ? <MemoriesPage /> : route === 'book' ? <BookPage /> : <Overview />}
      </main>
      <footer>
        <div className="wrap footer__inner">
          <span>
            © 2026 {profile.first} {profile.last}
          </span>
          <span>Built with React, TypeScript and Vite</span>
        </div>
      </footer>
    </>
  )
}
