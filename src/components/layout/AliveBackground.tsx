export default function AliveBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#FAFAFC] dark:bg-[#0a0a0a]">
      {/* Moving Ambient Orb 1 - Mint/Emerald */}
      <div className="absolute top-[-10%] left-[20%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(157,219,44,0.15)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(157,219,44,0.25)_0%,transparent_70%)] blur-[80px] animate-float-slow" />
      
      {/* Moving Ambient Orb 2 - Soft Slate Blue (Counter-balance) */}
      <div className="absolute top-[20%] right-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.20)_0%,transparent_70%)] blur-[100px] animate-float-delayed" />

      {/* Subtle Premium Texture Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080801a_1px,transparent_1px),linear-gradient(to_bottom,#8080801a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
}
