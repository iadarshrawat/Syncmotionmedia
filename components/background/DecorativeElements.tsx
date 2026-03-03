"use client";

export default function DecorativeElements() {
  return (
    <>
      {/* Floating Shapes */}
      <div className="fixed bottom-20 left-10 w-20 h-20 border border-purple-500/30 rounded-lg animate-float pointer-events-none" style={{ animationDelay: "0s" }}></div>
      <div className="fixed top-40 right-20 w-32 h-32 border border-blue-500/20 rounded-full animate-float-reverse pointer-events-none" style={{ animationDelay: "2s" }}></div>
      <div className="fixed bottom-1/3 right-1/4 w-16 h-16 border border-pink-500/30 rounded-lg rotate-45 animate-float pointer-events-none" style={{ animationDelay: "1s" }}></div>
      <div className="fixed top-1/4 left-1/4 w-24 h-24 border border-cyan-500/20 rounded-full animate-pulse-glow pointer-events-none" style={{ animationDelay: "3s" }}></div>
      
      {/* Animated Dots */}
      <div className="fixed top-20 right-1/3 w-2 h-2 bg-purple-400/60 rounded-full animate-float pointer-events-none" style={{ animationDelay: "1.5s" }}></div>
      <div className="fixed bottom-1/4 left-1/3 w-2 h-2 bg-blue-400/60 rounded-full animate-float-reverse pointer-events-none" style={{ animationDelay: "2.5s" }}></div>
      
      {/* Lines */}
      <div className="fixed inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-5" preserveAspectRatio="none">
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="20%" y1="0" x2="20%" y2="100%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="80%" y1="0" x2="80%" y2="100%" stroke="white" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </>
  );
}
