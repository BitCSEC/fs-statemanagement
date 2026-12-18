import { useEffect } from 'react'
import AnecdoteForm from './AnecdoteForm'
import AnecdoteList from './AnecdoteList'
import Filter from './Filter'
import { useAnecdotesActions } from './store'

const App = () => {
    const { initialize } = useAnecdotesActions()

    useEffect(() => {
        initialize()
    }, [initialize])

    return (
        <div>
            <Filter />
            <h2>Anecdotes</h2>
            <AnecdoteList />
            <AnecdoteForm />
        </div>
    )
}

export default App
