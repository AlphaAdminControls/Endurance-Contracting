'use client';

export default function VideoCard({ src, label, id }) {
  const handleClick = (e) => {
    const container = e.currentTarget;
    const btn = container.querySelector('.vid-play');
    const vid = container.querySelector('video');
    if (vid && btn) {
      if (vid.paused) {
        vid.play();
        btn.style.display = 'none';
        vid.controls = true;
      } else {
        vid.pause();
        btn.style.display = 'flex';
        vid.controls = false;
      }
    }
  };

  return (
    <div className="vid-card rv" style={{ position: 'relative' }} onClick={handleClick}>
      <video
        src={src}
        preload="metadata"
        playsInline
        style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: '0' }}
        id={id}
      />
      <div className="vid-play" style={{ position: 'relative', zIndex: '2' }} />
      <div className="vid-label">{label}</div>
    </div>
  );
}
