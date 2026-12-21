import { useEffect } from 'react'
import AnecdoteForm from './AnecdoteForm'
import AnecdoteList from './AnecdoteList'
import Filter from './Filter'
import { useAnecdotesActions } from './store'
import Notification from './components/Notification'

const App = () => {
    const { initialize } = useAnecdotesActions()

    useEffect(() => {
        initialize()
    }, [initialize])

    return (
        <div>
            <h2>Anecdotes</h2>
            <Notification />
            <Filter />
            <AnecdoteList />
            <AnecdoteForm />
        </div>
    )
}

export default App
