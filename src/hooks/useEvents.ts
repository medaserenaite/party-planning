import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../lib/api'
import type { Event, EventFormData } from '../types'

export function useEvents() {
  return useQuery<Event[]>({
    queryKey: ['events'],
    queryFn: () => apiFetch<Event[]>('events-list'),
  })
}

export function useEvent(eventId: string | undefined) {
  return useQuery<Event>({
    queryKey: ['events', eventId],
    queryFn: () => apiFetch<Event>(`events-get?id=${eventId}`),
    enabled: !!eventId,
  })
}

export function useEventBySlug(slug: string | undefined) {
  return useQuery<Event>({
    queryKey: ['events', 'slug', slug],
    queryFn: () => apiFetch<Event>(`events-get?slug=${slug}`),
    enabled: !!slug,
  })
}

export function useCreateEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: EventFormData) =>
      apiFetch<Event>('events-create', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}

export function useUpdateEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EventFormData> }) =>
      apiFetch<Event>(`events-update?id=${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: (event) => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.setQueryData(['events', event.id], event)
    },
  })
}
