export default function Live() {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1 style={{ color: '#0077b6' }}>Live Stream</h1>
      <iframe
        width="800"
        height="450"
        src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <p style={{ marginTop: '10px' }}>Watch our latest live stream from Vancouver Island!</p>
    </div>
  );
}
