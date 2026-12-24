import styles from './NotFound.module.css'

function ServerError() {
  return (
    <div className={styles.errorPage}>
      <h2>500 | Internal Server Error</h2>
      <p>The server encountered an unexpected error and was unable to complete your request.</p>
      <p>Please go back and try again.</p>
    </div>
  )
}

export default ServerError
