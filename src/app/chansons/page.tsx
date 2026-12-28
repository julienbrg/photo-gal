import { Container, Heading } from '@chakra-ui/react'
import { Suspense } from 'react'
import { FilteredSongList, SongList } from './SongList'
import { getSongs } from './songs'

export default async function ChansonsPage() {
  const songs = (await getSongs()).map(({ id, title, tags, recordings }) => ({
    id,
    title,
    tags,
    recordings,
  }))

  return (
    <Container maxW="3xl" py={20}>
      <Heading as="h1" size="2xl" textAlign="center" mb={10}>
        Chansons
      </Heading>
      <Suspense fallback={<SongList songs={songs} />}>
        <FilteredSongList songs={songs} />
      </Suspense>
    </Container>
  )
}
