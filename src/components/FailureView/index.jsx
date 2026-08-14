import './index.css'

const FailureView = ({onRetry}) => {
  return (
    <section className="failure-page">
      <img
        src="https://res.cloudinary.com/danbzhmg7/image/upload/v1785998924/failureIcon_touqxb.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </section>
  )
}
export default FailureView
