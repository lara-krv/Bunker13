'use client'
export default function ErrorScreen({ reset }: { reset: () => void }) {
  return (
    <div className="failure">
      <h1>Terminal unavailable</h1>
      <p>Check that the data folder is writable and the disk has space.</p>
      <button onClick={reset}>Retry</button>
    </div>
  )
}
