import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'
import useNotify from './useNotify'

export const useAnecdotes = () => {
    const queryClient = useQueryClient()
    const { setMessage } = useNotify()

    const result = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        retry: 1,
        refetchOnWindowFocus: false
    })

    const newAnecdoteMutation = useMutation({
        mutationFn: createAnecdote,
        onSuccess: (newAnecdote) => {
            const anecdotes = queryClient.getQueryData(['anecdotes'])
            queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
            setMessage(`anecdote '${newAnecdote.content}' created`)
            setTimeout(() => {
                setMessage('')
            }, 5000)
        },
        onError: () => {
            setMessage('too short anecdote, must have length 5 or more')
            setTimeout(() => {
                setMessage('')
            }, 5000)
        }
    })

    const updateAnecdoteMutation = useMutation({
        mutationFn: updateAnecdote,
        onSuccess: (updatedAnecdote) => {
            queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
            setMessage(`anecdote '${updatedAnecdote.content}' voted`)
            setTimeout(() => {
                setMessage('')
            }, 5000)
        }
    })

    return {
        anecdotes: result.data,
        isPending: result.isPending,
        error: result.error,
        addAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes: 0 }),
        updateAnecdote: (anecdote) => updateAnecdoteMutation.mutate({
            ...anecdote, votes: anecdote.votes + 1
        })
    }

}
