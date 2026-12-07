import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

const useReviewStore = create(set => ({
    good: 0,
    neutral: 0,
    bad: 0,
    all: 0,
    actions: {
        givePositiveReview: () => set(state => ({
            good: state.good + 1,
            all: state.all + 1
        })),
        giveNeutralReview: () => set(state => ({
            neutral: state.neutral + 1,
            all: state.all + 1
        })),
        giveNegativeReview: () => set(state => ({
            bad: state.bad + 1,
            all: state.all + 1
        })),
    }
}))

export const useReviewControls = () => useReviewStore(state => state.actions)
export const useValues = () => useReviewStore(
    useShallow((state) => ({
        good: state.good,
        neutral: state.neutral,
        bad: state.bad,
        all: state.all,
    }))
)
