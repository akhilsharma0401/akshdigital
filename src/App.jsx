import heroVideo from './assets/coming-soon.mp4'
import './App.css'

function App() {
  return (
    <div className="video-container">

      <video
        className="bg-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

    </div>
  )
}

export default App