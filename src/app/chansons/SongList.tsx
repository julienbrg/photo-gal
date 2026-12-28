'use client'

import { Box, Flex, Link, Stack, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { Song } from './songs'

export type SongItem = Pick<Song, 'id' | 'title' | 'tags' | 'recordings'>

const FILTERS = [
  { tag: null, label: 'Tout' },
  { tag: 'standard', label: 'Standards' },
  { tag: 'comptine', label: 'Comptines' },
]

const linkColor = { base: 'brand.primary', _dark: 'purple.300' }

const withTag = (songs: SongItem[], tag: string | null) =>
  tag ? songs.filter(s => s.tags?.includes(tag)) : songs

export function SongList({ songs, tag = null }: { songs: SongItem[]; tag?: string | null }) {
  const active = FILTERS.some(f => f.tag === tag) ? tag : null

  return (
    <>
      <Flex wrap="wrap" justify="center" gap={6} mb={8} as="nav" aria-label="Filtrer par genre">
        {FILTERS.map(({ tag, label }) => {
          const current = tag === active
          return (
            <Link
              key={label}
              asChild
              py={1}
              fontSize="sm"
              color={current ? 'fg' : 'fg.muted'}
              textDecoration={current ? 'underline' : 'none'}
              textDecorationColor="brand.accent"
              textDecorationThickness="2px"
              textUnderlineOffset="6px"
              _hover={{ color: 'fg' }}
            >
              <NextLink
                href={tag ? `/chansons?tag=${tag}` : '/chansons'}
                scroll={false}
                aria-current={current ? 'page' : undefined}
              >
                {label}
              </NextLink>
            </Link>
          )
        })}
      </Flex>
      <Box as="ul" listStyleType="none">
        {withTag(songs, active).map(song => {
          const recording = song.recordings?.[0]
          return (
            <Stack as="li" key={song.id} gap={1} py={4} borderBottomWidth="1px">
              <Link asChild fontWeight="600" fontSize="lg">
                <NextLink href={`/${song.id}`}>{song.title}</NextLink>
              </Link>
              {recording && (
                <Text fontSize="sm">
                  {recording.performer}
                  {recording.spotify && (
                    <>
                      {' · '}
                      <Link
                        href={recording.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        color={linkColor}
                        fontWeight="600"
                      >
                        Spotify
                      </Link>
                    </>
                  )}
                </Text>
              )}
            </Stack>
          )
        })}
      </Box>
    </>
  )
}

export function FilteredSongList({ songs }: { songs: SongItem[] }) {
  return <SongList songs={songs} tag={useSearchParams().get('tag')} />
}
