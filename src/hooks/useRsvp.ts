import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../lib/api'
import type { Guest, RsvpFormData } from '../types'

export function useRsvpList(eventId: string | undefined) {
  return useQuery<Guest[]>({
    queryKey: ['rsvps', eventId],
    queryFn: () => apiFetch<Guest[]>(`rsvp-list?eventId=${eventId}`),
    enabled: !!eventId,
  })
}

export function useSubmitRsvp() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: RsvpFormData }) =>
      apiFetch<Guest>('rsvp-submit', {
        method: 'POST',
        body: JSON.stringify({ slug, ...data }),
      }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['rsvps'] })
      queryClient.invalidateQueries({ queryKey: ['events', 'slug', variables.slug] })
    },
  })
}
