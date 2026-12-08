// The video list (task 13). The status words are the course's UI contract.
import type { ReactNode } from 'react'

/**
 * useQuery({ queryKey: ['videos'], queryFn: listVideos, refetchInterval }), where
 * refetchInterval is a function of query: 2000 while a video in query.state.data is
 * 'uploaded' or 'processing', false when none is.
 * A <ul> with one <li> per video: its id and the status word (a colour too, never colour
 * alone); the error of a failed video; the two output names of a ready one.
 * TODO(task 13): write it, and show it from App.tsx.
 */
export function VideoList(): ReactNode {
  throw new Error('TODO(task 13): write the video list')
}
