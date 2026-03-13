import React, { useState, useEffect, useRef } from 'react';
import Hero from './components/ui/animated-shader-hero';
import { NavDots } from './components/ui/nav-dots';
import { 
  Card, CardHeader, CardTitle, CardDescription, CardContent, 
  Badge, Button, Alert, AlertTitle, AlertDescription 
} from './components/ui/primitives';
import { 
  Shield, Lock, Globe, AlertTriangle, Zap, EyeOff, 
  Database, UserCheck, ArrowRight, Info, CheckCircle2, Play, Pause, Volume2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollPosition = containerRef.current.scrollTop;
    const windowHeight = window.innerHeight;
    const index = Math.round(scrollPosition / windowHeight);
    setActiveSection(index);
  };

  const scrollToSection = (index: number) => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    });
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="bg-black text-white selection:bg-orange-500/30">
      <NavDots 
        total={8} 
        active={activeSection} 
        onSelect={scrollToSection} 
      />

      <div 
        ref={containerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {/* Slide 1: Landing Hero */}
        <section className="snap-start h-screen w-full relative">
          <Hero
            trustBadge={{
              text: "Privacy & Security in Social Media",
              icons: ["🛡️", "🔒"]
            }}
            headline={{
              line1: "The Invisible",
              line2: "Social Journey"
            }}
            subtitle="Explore how Tor Browser, strong security practices, and awareness about data-leaking APIs can protect your online social media presence."
            buttons={{
              primary: { text: "Start the Journey", onClick: () => scrollToSection(1) },
              secondary: { text: "Skip to Tor Browser", onClick: () => scrollToSection(1) }
            }}
          />
        </section>

        {/* Slide 2: What is Tor Browser? */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-gradient-to-b from-black to-zinc-900">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Badge variant="neon" className="px-4 py-1 text-sm">Introduction</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                What is <span className="text-orange-500">Tor Browser?</span>
              </h2>
              <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
                <div className="flex gap-4">
                  <div className="mt-1 bg-orange-500/20 p-2 rounded-lg h-fit">
                    <Globe className="w-6 h-6 text-orange-500" />
                  </div>
                  <p>Tor (The Onion Router) is a free, open-source software for enabling anonymous communication by directing internet traffic through a worldwide volunteer overlay network.</p>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-orange-500/20 p-2 rounded-lg h-fit">
                    <Lock className="w-6 h-6 text-orange-500" />
                  </div>
                  <p>It prevents anyone watching your internet connection from learning what sites you visit, and it prevents the sites you visit from learning your physical location.</p>
                </div>
                <div className="flex gap-3 flex-wrap pt-4">
                  <Badge variant="secondary">Anonymity</Badge>
                  <Badge variant="secondary">Onion Routing</Badge>
                  <Badge variant="secondary">End-to-End Encryption</Badge>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="overflow-hidden border-orange-500/20 group">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Cyber Security"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-sm font-mono text-orange-400 mb-2">SECURITY_PROTOCOL_ACTIVE</p>
                  <h3 className="text-xl font-bold">Multi-Layered Encryption</h3>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Slide 3: Video Insight (NEW) */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-zinc-950 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_70%)]" />
          </div>
          
          <div className="max-w-5xl w-full z-10 space-y-8">
            <div className="text-center space-y-4">
              <Badge variant="neon" className="bg-orange-500/10 text-orange-400 border-orange-400/20">Video Overview</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Visualizing <span className="text-orange-500">Privacy</span></h2>
            </div>
            
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <video 
                ref={videoRef}
                className="w-full h-full object-cover"
                loop
                muted
                playsInline
                crossOrigin="anonymous"
              >
                <source 
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" 
                  type="video/mp4" 
                />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={toggleVideo}
                  className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                >
                  {isPlaying ? <Pause className="w-8 h-8 text-black fill-black" /> : <Play className="w-8 h-8 text-black fill-black ml-1" />}
                </button>
              </div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <Volume2 className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-mono text-orange-100">NETWORK_VISUALIZATION_STREAM</span>
              </div>
            </div>
            
            <p className="text-center text-zinc-500 text-sm max-w-2xl mx-auto italic">
              "In the digital age, data is the new currency. Understanding the infrastructure of privacy is the first step toward reclaiming it."
            </p>
          </div>
        </section>

        {/* Slide 4: Advantages of Tor */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-zinc-900">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <Badge variant="neon">Benefits</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Advantages in <br/><span className="text-cyan-400">Social Media Use</span></h2>
              <ul className="space-y-4">
                {[
                  { icon: EyeOff, title: "Hides IP Address", desc: "Prevents platforms from tracking your precise physical location." },
                  { icon: Shield, title: "Bypasses Censorship", desc: "Access social media in regions where it might be restricted or blocked." },
                  { icon: Zap, title: "Anti-Fingerprinting", desc: "Makes your browser look identical to millions of other Tor users." },
                  { icon: Lock, title: "Protects Metadata", desc: "Strips away identifying information from your browsing packets." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <item.icon className="w-6 h-6 text-cyan-400 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white">{item.title}</h4>
                      <p className="text-sm text-zinc-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="flex flex-col justify-center gap-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-cyan-500/5 border-cyan-500/20 p-8 text-center relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800"
                    alt="Network Servers"
                    className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="relative z-10">
                    <div className="text-6xl font-bold text-cyan-400 mb-2">99%</div>
                    <p className="text-zinc-400 uppercase tracking-widest text-sm font-semibold">Reduced tracking probability</p>
                    <div className="mt-6 h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '99%' }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
              <Card className="p-6 border-white/5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-800 rounded-full">
                    <Info className="w-6 h-6 text-zinc-400" />
                  </div>
                  <p className="text-sm text-zinc-400 italic">"Tor doesn't just hide your identity; it makes you part of a crowd where everyone looks the same."</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Slide 5: Disadvantages and Limitations */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-black">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="order-2 lg:order-1"
            >
              <Card className="overflow-hidden border-red-500/20 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000" 
                  alt="Security Breach"
                  className="w-full h-[500px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <Badge variant="destructive" className="mb-4">SYSTEM_VULNERABILITY</Badge>
                  <h3 className="text-2xl font-bold">The Exit Node Vulnerability</h3>
                  <p className="text-zinc-400 text-sm mt-2">Unencrypted traffic can still be intercepted at the final point of the relay.</p>
                </div>
              </Card>
            </motion.div>

            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-4">
                <Badge variant="destructive" className="bg-red-500/10 text-red-400 border-red-500/20">Limitations</Badge>
                <h2 className="text-4xl md:text-5xl font-bold">The <span className="text-red-500">Trade-offs</span></h2>
                <p className="text-zinc-400">While powerful, Tor is not a silver bullet. Understanding its limitations is key to using it effectively.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: "Slower Speeds", desc: "Traffic bounces through three different nodes globally, causing significant latency." },
                  { title: "Site Blocking", desc: "Many major social platforms block known Tor exit nodes to prevent spam." },
                  { title: "Not a Shield", desc: "If you log into your real account, the platform still knows who you are." }
                ].map((item, i) => (
                  <Card key={i} className="p-6 border-red-500/10 hover:border-red-500/30 transition-all bg-red-500/5">
                    <h4 className="text-lg font-bold mb-1 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                      {item.title}
                    </h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                  </Card>
                ))}
              </div>

              <Alert variant="warning" className="border-orange-500/30 bg-orange-500/5">
                <AlertTriangle className="h-5 w-5" />
                <AlertTitle className="text-orange-400 font-bold">Critical Warning</AlertTitle>
                <AlertDescription>
                  Tor provides anonymity, not immunity. Illegal activities are still traceable through sophisticated traffic analysis.
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </section>

        {/* Slide 6: Data-Leaking APIs */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-zinc-900">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="neon" className="bg-purple-500/10 text-purple-400 border-purple-500/30">API Risks</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Data-Leaking <br/><span className="text-purple-500">Social APIs</span></h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Database className="w-6 h-6 text-purple-400 shrink-0" />
                  <p className="text-zinc-400"><span className="text-white font-bold">Aggregation:</span> Public APIs allow third parties to scrape and aggregate your profile data across multiple platforms.</p>
                </div>
                <div className="flex gap-4">
                  <Zap className="w-6 h-6 text-purple-400 shrink-0" />
                  <p className="text-zinc-400"><span className="text-white font-bold">Metadata Leaks:</span> Timestamps and location data hidden in API responses can reveal your daily routines.</p>
                </div>
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-purple-400 shrink-0" />
                  <p className="text-zinc-400"><span className="text-white font-bold">Permission Creep:</span> Third-party apps often request more data than they need, creating massive leak vectors.</p>
                </div>
              </div>
              
              <div className="pt-4">
                <img 
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800"
                  alt="Social Media Apps"
                  className="rounded-2xl border border-white/10 opacity-60 hover:opacity-100 transition-opacity duration-500 h-32 w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <Card className="bg-zinc-950 border-purple-500/20 p-6 font-mono text-xs md:text-sm overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.15)]">
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-zinc-500">GET /v1/user/profile</span>
              </div>
              <pre className="text-purple-300/80">
                {`{
  "user_id": `}<span className="bg-purple-500/30 text-white px-1">"8239-XJ-92"</span>{`,
  "display_name": "PrivacyAdvocate",
  "location": {
    "lat": `}<span className="bg-purple-500/30 text-white px-1">40.7128</span>{`,
    "lng": `}<span className="bg-purple-500/30 text-white px-1">-74.0060</span>{`
  },
  "metadata": {
    "last_active": `}<span className="bg-purple-500/30 text-white px-1">"2024-03-13T16:20Z"</span>{`,
    "device": "iPhone 15 Pro",
    "ip_history": ["192.168.1.1", "10.0.0.5"]
  },
  "followers_count": 1240,
  "is_verified": false
}`}
              </pre>
              <div className="mt-4 p-2 bg-purple-500/10 border border-purple-500/20 rounded text-purple-400 text-[10px] uppercase tracking-tighter">
                Warning: Sensitive metadata exposed in public endpoint
              </div>
            </Card>
          </div>
        </section>

        {/* Slide 7: Best Practices */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1920"
              alt="Code Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="max-w-4xl w-full space-y-12 z-10">
            <div className="text-center space-y-4">
              <Badge variant="neon">Action Plan</Badge>
              <h2 className="text-4xl md:text-5xl font-bold">Best Practices for <span className="text-emerald-500">Privacy</span></h2>
              <p className="text-zinc-400">Combine Tor with these habits for maximum protection.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "Strong Passwords & 2FA", desc: "Use a manager and hardware keys." },
                { title: "Limit Public Info", desc: "Don't post real names or locations." },
                { title: "Review Permissions", desc: "Audit third-party app access monthly." },
                { title: "Privacy Extensions", desc: "Use uBlock Origin and Privacy Badger." },
                { title: "Disable JavaScript", desc: "When possible, use Tor's 'Safest' setting." },
                { title: "Burner Accounts", desc: "Use separate identities for different platforms." }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-zinc-900/80 backdrop-blur-md border border-white/5 hover:border-emerald-500/30 transition-all group">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-zinc-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slide 8: Key Takeaways */}
        <section className="snap-start h-screen w-full flex items-center justify-center p-6 bg-gradient-to-t from-orange-950/20 to-black">
          <div className="max-w-4xl w-full text-center space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                The Journey <br/>Continues
              </h2>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                Privacy is not a destination, but a continuous practice. Tor is a powerful ally, but your awareness is your strongest shield.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 border-orange-500/20 bg-orange-500/5">
                <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                  <Shield className="text-orange-500" /> Tor's Role
                </h3>
                <p className="text-zinc-400">A powerful tool for anonymity and bypassing censorship, but requires careful usage and understanding of its speed/site trade-offs.</p>
              </Card>
              <Card className="p-8 border-cyan-500/20 bg-cyan-500/5">
                <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                  <Database className="text-cyan-500" /> API Risk
                </h3>
                <p className="text-zinc-400">Even "public" data can enable large-scale profiling. Always be mindful of what you share and who has permission to access it.</p>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button variant="neon" className="px-10 py-6 text-lg h-auto" onClick={() => window.open('https://www.torproject.org/', '_blank')}>
                Learn More About Tor <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="px-10 py-6 text-lg h-auto" onClick={() => scrollToSection(0)}>
                Restart Journey
              </Button>
            </div>

            <footer className="pt-12 text-zinc-600 text-sm">
              <p>© 2026 Privacy & Security Social Media Guide. Built for awareness.</p>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
