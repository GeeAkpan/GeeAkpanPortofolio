import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Overview } from './components/Overview'
import { RolePage } from './components/RolePage'
import { WritingPage } from './components/Writing'
import { MemoriesPage } from './components/Memories'
import { BookPage } from './components/Book'
import { SpeakingPage } from './components/Speaking'
import { GamesPage } from './components/Games'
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
      {route === 'overview' ? (
        <main className="home" key="home">
          <Overview />
        </main>
      ) : (
        <main className="wrap" key={route}>
          {role ? <RolePage role={role} /> : route === 'writing' ? <WritingPage /> : route === 'memories' ? <MemoriesPage /> : route === 'speaking' ? <SpeakingPage /> : route === 'games' ? <GamesPage /> : <BookPage />}
        </main>
      )}
      <Footer route={route} />
    </>
  )
}
