import { useAnecdotes, useAnecdotesActions, useNotificationActions } from './store'

const AnecdoteList = () => {
    const anecdotes = useAnecdotes()

    const { voteAnecdote, remove } = useAnecdotesActions()

    const { flash } = useNotificationActions()

    const vote = ({ id, content }) => {
        voteAnecdote(id)
        flash(`you voted '${content}'`)
    }

    return (
        <div>
            {anecdotes.map(anecdote => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => vote(anecdote)}>vote</button>
                        {anecdote.votes === 0 && <button onClick={() => remove(anecdote.id)}>delete</button>}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList
