import { useNotificationContent, useNotificationIsVisible } from '../store'

const Notification = () => {
    const content = useNotificationContent()
    const isVisible = useNotificationIsVisible()

    const style = {
        border: "solid",
        padding: 10,
        borderWidth: 1,
        marginBottom: 10,
    }

    console.log('Rendering Notification', {
        content,
        visible: isVisible
    })

    return (
        <div style={{ ...style, display: isVisible ? 'block' : 'none' }} data-testid="notification">
            {content}
        </div>
    )
}

export default Notification
