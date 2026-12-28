'use client'

import { Box, Button, Flex, Link, Stack, Text } from '@chakra-ui/react'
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
      <Flex wrap="wrap" justify="center" gap={2} mb={6} as="nav" aria-label="Filtrer par genre">
        {FILTERS.map(({ tag, label }) => {
          const current = tag === active
          return (
            <Button
              key={label}
              asChild
              size="xs"
              px={3}
              gap={1.5}
              rounded="full"
              variant={current ? 'solid' : 'outline'}
              bg={current ? 'brand.primary' : undefined}
              borderColor={current ? 'brand.primary' : undefined}
              color={current ? 'white' : undefined}
              _hover={current ? { bg: 'brand.secondary' } : undefined}
            >
              <NextLink
                href={tag ? `/chansons?tag=${tag}` : '/chansons'}
                scroll={false}
                aria-current={current ? 'page' : undefined}
              >
                {label}
                <Text as="span" opacity={0.7} fontVariantNumeric="tabular-nums">
                  {withTag(songs, tag).length}
                </Text>
              </NextLink>
            </Button>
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
