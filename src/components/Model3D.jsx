import '@google/model-viewer';

const Model3D = ({ modelPath, altText }) => {
  return (
    <div className="w-full h-[400px] bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
      <model-viewer
        src={modelPath}
        alt={altText}
        auto-rotate
        camera-controls
        shadow-intensity="1"
        environment-image="neutral"
        exposure="1"
        style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
      >
      </model-viewer>
    </div>
  );
};

export default Model3D;