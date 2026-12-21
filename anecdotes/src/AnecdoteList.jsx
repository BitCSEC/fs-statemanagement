import { useAnecdotes, useAnecdotesActions, useNotificationActions } from './store'

const AnecdoteList = () => {
    const anecdotes = useAnecdotes()

    const { voteAnecdote } = useAnecdotesActions()

    const { flash } = useNotificationActions()

    const vote = ({ id, content }) => {
        voteAnecdote(id)
        flash(`You voted '${content}'`)
    }

    return (
        <div>
            {anecdotes.map(anecdote => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => vote(anecdote)}>vote</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList
