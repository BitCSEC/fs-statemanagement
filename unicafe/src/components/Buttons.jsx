import { useReviewControls } from '../stores/reviewStore'

const Buttons = () => {
    const { givePositiveReview, giveNeutralReview, giveNegativeReview } = useReviewControls()

    return (
        <div>
            <h2>give feedback</h2>
            <button onClick={givePositiveReview}>good</button>
            <button onClick={giveNeutralReview}>neutral</button>
            <button onClick={giveNegativeReview}>bad</button>
        </div>
    )
}

export default Buttons
