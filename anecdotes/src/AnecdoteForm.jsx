import { useAnecdotesActions, useNotificationActions } from './store'

const AnecdoteForm = () => {
    const { add } = useAnecdotesActions()
    
    const { flash } = useNotificationActions()

    const addAnecdote = (e) => {
        e.preventDefault()
        add(e.target.anecdote.value)
        flash(`You added '${e.target.anecdote.value}'`)
        e.target.reset()
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input name='anecdote' data-testid='new' />
                </div>
                <button>create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm
