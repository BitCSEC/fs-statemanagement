import anecdoteService from './services/anecdotes'
import { create } from 'zustand'

const useAnecdoteStore = create((set, get) => ({
    anecdotes: [],
    filter: '',
    actions: {
        // voteAnecdote: id => set(
        //     state => ({
        //         anecdotes: state.anecdotes.map(anecdote =>
        //             anecdote.id === id ? { ...anecdote, votes: anecdote.votes + 1 } : anecdote
        //         ).toSorted((a, b) => a.votes > b.votes ? -1 : a.votes < b.votes ? 1 : 0),
        //     })
        // ),
        voteAnecdote: async (id) => {
            const anecdote = get().anecdotes.find(a => a.id === id)
            const updated = await anecdoteService.update(
                id, { ...anecdote, votes: anecdote.votes + 1 }
            )
            set(state => ({
                anecdotes: state.anecdotes
                    .map(a => a.id === id ? updated : a)
                    .toSorted((a, b) =>
                        a.votes > b.votes ? -1 : a.votes < b.votes ? 1 : 0)
            }))
        },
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
        .toSorted((a, b) => a.votes > b.votes ? -1 : a.votes < b.votes ? 1 : 0)
    const filter = useAnecdoteStore((state) => state.filter)

    if (filter === '') return anecdotes

    return anecdotes.filter(anecdote => anecdote.content.includes(filter))
}

export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
