import anecdoteService from './services/anecdotes'
import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({
    anecdotes: [],
    filter: '',
    actions: {
        voteAnecdote: id => set(
            state => ({
                anecdotes: state.anecdotes.map(anecdote =>
                    anecdote.id === id ? { ...anecdote, votes: anecdote.votes + 1 } : anecdote
                ).toSorted((a, b) => a.votes > b.votes ? -1 : a.votes < b.votes ? 1 : 0),
            })
        ),
       add: async (content) => {
            const newAnecdote = await anecdoteService.createNew(content) 
            set(state => ({
                anecdotes: state.anecdotes.concat(newAnecdote)
            }))
        }, 
        setFilter: value => set(() => ({ filter: value })),
        initialize: async () => {
            const anecdotes = await anecdoteService.getAll()
            set(() => ({ anecdotes }))
        }
    },
}))

export const useAnecdotes = () => {
    const anecdotes = useAnecdoteStore((state) => state.anecdotes)
    const filter = useAnecdoteStore((state) => state.filter)

    if (filter === '') return anecdotes

    return anecdotes.filter(anecdote => anecdote.content.includes(filter))
}

export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
