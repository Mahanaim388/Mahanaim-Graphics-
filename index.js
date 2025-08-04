function MahanaimGraphicsUI() {
  return (
    <div className="flex flex-col items-center bg-[#E5EBF5] min-h-screen p-2">
      <div className="w-full bg-[#1A1333] text-white rounded-xl flex items-center justify-between px-4 py-2 shadow-md">
        <div className="flex items-center gap-2">
          <img src="https://via.placeholder.com/24" alt="MG Logo" className="w-6 h-6" />
          <button>+</button>
          <button>⇩</button>
          <button>UNDO</button>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-purple-500 text-xs px-2 py-1 rounded">SHARE</button>
          <span className="w-4 h-4 bg-white rounded-sm"></span>
          <span className="w-4 h-4 border border-white grid place-items-center text-xs">▦</span>
          <span className="w-4 h-4 border border-white text-center">⋮</span>
        </div>
      </div>
      <div className="flex-1 w-full bg-[#CBD6E6] my-2 rounded-xl shadow-inner h-64" />
      <div className="w-full grid grid-cols-5 gap-2 text-center text-xs text-[#1A1333] mb-2">
        <div>⭐</div>
        <div>🖼️</div>
        <div>🧱</div>
        <div>✒️</div>
        <div>M</div>
      </div>
      <div className="w-full grid grid-cols-5 gap-2 text-center text-xs text-[#1A1333] mb-2">
        <div>🎨</div>
        <div>A</div>
        <div>⬡</div>
        <div>▭</div>
        <div>🅰️</div>
      </div>
      <div className="w-full grid grid-cols-5 gap-2 text-center text-xs text-[#1A1333] mb-4">
        <div>⚪</div>
        <div>🖌️</div>
        <div><img src="https://via.placeholder.com/16" alt="gradient" className="mx-auto w-4 h-4" /></div>
        <div>△</div>
        <div>⛶</div>
      </div>
      <div className="flex justify-around items-center w-full px-8 py-2">
        <div className="w-4 h-4 bg-black rounded-sm" />
        <div className="w-4 h-4 border-2 border-black rounded-full" />
        <div className="w-4 h-4 border-t-8 border-transparent border-r-8 border-black" />
      </div>
    </div>
  );
}

ReactDOM.render(<MahanaimGraphicsUI />, document.getElementById('root'));
