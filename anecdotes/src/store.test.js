import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
    default: {
        getAll: vi.fn(),
        createNew: vi.fn(),
        update: vi.fn((_, b) => b),
        remove: vi.fn()
    }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotesActions, useAnecdotes } from './store'

const mockAnecdotes = [
    {
        "content": "If it hurts, do it more often",
        "id": "47145",
        "votes": 1
    },
    {
        "content": "Adding manpower to a late software project makes it later!",
        "id": "21149",
        "votes": 5
    },
    {
        "content": "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
        "id": "69581",
        "votes": 2
    },
    {
        "content": "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
        "id": "36975",
        "votes": 3
    },
    {
        "content": "Premature optimization is the root of all evil.",
        "id": "25170",
        "votes": 0
    },
    {
        "content": "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
        "id": "98312",
        "votes": 4
    }
]

const mockSortedAnecdotes = mockAnecdotes.toSorted(
    (a, b) => a.votes < b.votes ? 1 : a.votes > b.votes ? -1 : 0
)

const filter = 'it'

const mockFilteredAnecdotes = mockSortedAnecdotes.filter(
    anecdote => anecdote.content.includes(filter)
)

beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: '' })
    vi.clearAllMocks()
})

describe('useAnecdoteStoreActions', () => {
    it('initialize loads anecdotes from backend', async () => {
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

        const { result } = renderHook(() => useAnecdotesActions())

        await act(async () => {
            await result.current.initialize()
        })

        expect(useAnecdoteStore.getState().anecdotes).toEqual(mockAnecdotes)
    })

    it('voteAnecdote increases in one the number of votes for an anecdote', async () => {
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes.slice(0, 1))
        const beforeVote = mockAnecdotes[0].votes

        const { result } = renderHook(() => useAnecdotesActions())

        await act(async () => {
            await result.current.initialize()
            await result.current.voteAnecdote(mockAnecdotes[0].id)
        })

        const afterVote = useAnecdoteStore.getState().anecdotes[0].votes
        expect(afterVote).toEqual(beforeVote + 1)
    })
})

describe('useAnecdotes', () => {
    beforeEach(async () => {
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

        const { result } = renderHook(() => useAnecdotesActions())

        await act(async () => {
            await result.current.initialize()
        })
    })

    it('returns anecdotes sorted by votes', async () => {
        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current).toEqual(mockSortedAnecdotes)
    })

    describe('filtering', () => {
        it('returns only the anecdotes that match the filter', async () => {
            const { result } = renderHook(() => useAnecdotesActions())

            result.current.setFilter(filter)

            const { result: filterResult } = renderHook(() => useAnecdotes())
            expect(filterResult.current).toEqual(mockFilteredAnecdotes)
        })
    })
})
