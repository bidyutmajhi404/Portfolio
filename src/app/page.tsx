"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Database, Wrench, Sparkles, Gamepad2, Trophy, Zap, Target } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div 
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 transition-all duration-300 ease-out"
          style={{
            background: 'radial-gradient(circle, #00ffff, #ff00ff)',
            left: mousePos.x - 192,
            top: mousePos.y - 192,
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 relative z-10">
        <div className="text-center">
          {/* Glowing Level Badge */}
          <div className="mb-6 inline-block">
            <div className="px-4 py-2 border border-cyan-500 bg-cyan-500/10 rounded-full flex items-center gap-2 animate-pulse">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span className="text-cyan-400 font-mono text-sm">LEVEL 99 DEVELOPER</span>
            </div>
          </div>

          {/* 3D Text Effect */}
          <h1 className="text-6xl md:text-8xl font-black mb-4 relative">
            <span className="absolute inset-0 text-red-500 blur-sm transform translate-x-1 translate-y-1">BIDYUT</span>
            <span className="absolute inset-0 text-blue-500 blur-sm transform -translate-x-1 -translate-y-1">BIDYUT</span>
            <span className="relative bg-gradient-to-r from-cyan-400 via-white to-purple-400 bg-clip-text text-transparent">
              BIDYUT
            </span>
          </h1>
          <h2 className="text-4xl md:text-6xl font-black mb-6 relative">
            <span className="absolute inset-0 text-purple-500 blur-sm transform translate-x-1">MAJHI</span>
            <span className="relative bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              MAJHI
            </span>
          </h2>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="px-4 py-2 bg-gradient-to-r from-green-500/20 to-green-500/10 border border-green-500/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-green-400" />
                <span className="text-green-400 font-mono">HP: 100/100</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-blue-500/10 border border-blue-500/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-mono">XP: 9999</span>
              </div>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-purple-500/10 border border-purple-500/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 font-mono">CLASS: MERN MAGE</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold px-8 py-6 text-lg transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,255,255,0.5)]">
              <Mail className="mr-2 h-5 w-5" /> START QUEST
            </Button>
            <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/20 px-8 py-6 text-lg transform hover:scale-105 transition-all">
              <Github className="mr-2 h-5 w-5" /> VIEW INVENTORY
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2">
          <span className="text-cyan-400 font-mono text-sm animate-pulse">SCROLL TO CONTINUE</span>
          <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex justify-center p-2">
            <div className="w-1.5 h-3 bg-cyan-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Skills Section - Game Style */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="skills">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            <span className="text-cyan-400">&lt;</span> SKILL TREE <span className="text-cyan-400">/&gt;</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 font-mono">// Abilities unlocked through countless coding battles</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Skill Card 1 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <Card className="relative bg-gray-900/90 border-cyan-500/50 hover:border-cyan-400 transition-all transform hover:scale-105 hover:-translate-y-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-2">
                    <Code className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle className="text-white flex items-center gap-2">
                    Languages
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">MAX</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['C', 'Java', 'JavaScript'].map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" style={{width: '95%'}} />
                        </div>
                        <span className="text-xs text-gray-400 w-16">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skill Card 2 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <Card className="relative bg-gray-900/90 border-purple-500/50 hover:border-purple-400 transition-all transform hover:scale-105 hover:-translate-y-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-2">
                    <Database className="h-6 w-6 text-purple-400" />
                  </div>
                  <CardTitle className="text-white flex items-center gap-2">
                    MERN Stack
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50">EPIC</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['MongoDB', 'Express.js', 'React', 'Node.js'].map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" style={{width: '90%'}} />
                        </div>
                        <span className="text-xs text-gray-400 w-16">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skill Card 3 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <Card className="relative bg-gray-900/90 border-green-500/50 hover:border-green-400 transition-all transform hover:scale-105 hover:-translate-y-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-2">
                    <Wrench className="h-6 w-6 text-green-400" />
                  </div>
                  <CardTitle className="text-white flex items-center gap-2">
                    Dev Tools
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/50">RARE</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['VS Code', 'Git', 'GitHub', 'Replit'].map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" style={{width: '85%'}} />
                        </div>
                        <span className="text-xs text-gray-400 w-16">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Skill Card 4 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <Card className="relative bg-gray-900/90 border-orange-500/50 hover:border-orange-400 transition-all transform hover:scale-105 hover:-translate-y-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-2">
                    <Sparkles className="h-6 w-6 text-orange-400" />
                  </div>
                  <CardTitle className="text-white flex items-center gap-2">
                    AI Tools
                    <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">NEW</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {['Canva', 'Figma', 'ChatGPT', 'Cursor'].map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-orange-400 to-red-400 rounded-full" style={{width: '80%'}} />
                        </div>
                        <span className="text-xs text-gray-400 w-16">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Quest Board */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="projects">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            <span className="text-purple-400">&lt;</span> QUEST LOG <span className="text-purple-400">/&gt;</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 font-mono">// Legendary projects completed</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Quest 1 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl" />
              <div className="relative border-2 border-yellow-500/50 rounded-xl p-6 bg-gray-900/80 hover:border-yellow-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">LEGENDARY</Badge>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Home Tutoring System</h3>
                <p className="text-gray-400 mb-4">
                  An epic web application connecting students with teachers. Built with the power of the MERN stack.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-cyan-500/20 text-cyan-400">React</Badge>
                  <Badge className="bg-green-500/20 text-green-400">Node.js</Badge>
                  <Badge className="bg-purple-500/20 text-purple-400">MongoDB</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>+500 XP</span>
                  <span>⭐⭐⭐⭐⭐</span>
                </div>
              </div>
            </div>

            {/* Quest 2 */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl" />
              <div className="relative border-2 border-purple-500/50 rounded-xl p-6 bg-gray-900/80 hover:border-purple-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-6 h-6 text-purple-400" />
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50">EPIC</Badge>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Restaurant Website</h3>
                <p className="text-gray-400 mb-4">
                  A delicious frontend quest featuring menu displays and online ordering magic.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-orange-500/20 text-orange-400">HTML</Badge>
                  <Badge className="bg-blue-500/20 text-blue-400">CSS</Badge>
                  <Badge className="bg-yellow-500/20 text-yellow-400">JavaScript</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>+300 XP</span>
                  <span>⭐⭐⭐⭐</span>
                </div>
              </div>
            </div>

            {/* Quest 3 - Full Width */}
            <div className="md:col-span-2 group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl" />
              <div className="relative border-2 border-cyan-500/50 rounded-xl p-6 bg-gray-900/80 hover:border-cyan-400 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <Gamepad2 className="w-6 h-6 text-cyan-400" />
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">SIDE QUESTS</Badge>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Mini Projects Collection</h3>
                <p className="text-gray-400 mb-4">
                  A treasure trove of mini adventures: Calculator, Birthday Wish App, and various website clones. 
                  Each one a stepping stone in the path of mastery.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-pink-500/20 text-pink-400">JavaScript</Badge>
                  <Badge className="bg-cyan-500/20 text-cyan-400">React</Badge>
                  <Badge className="bg-purple-500/20 text-purple-400">CSS</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>+1000 XP Total</span>
                  <span>⭐⭐⭐</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Education Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="stats">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            <span className="text-green-400">&lt;</span> PLAYER STATS <span className="text-green-400">/&gt;</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 font-mono">// Achievement unlocks & certifications</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                <Trophy className="w-5 h-5" /> Education Achievements
              </h3>
              
              <div className="border border-cyan-500/30 rounded-lg p-4 bg-gray-900/50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-white">Master of Computer Applications</h4>
                    <p className="text-gray-400 text-sm">MAKAUT University | 2022-2024</p>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-400">CGPA: 7.83</Badge>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" style={{width: '78.3%'}} />
                </div>
              </div>

              <div className="border border-purple-500/30 rounded-lg p-4 bg-gray-900/50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-white">Bachelor of Computer Applications</h4>
                    <p className="text-gray-400 text-sm">BIST College | 2019-2022</p>
                  </div>
                  <Badge className="bg-purple-500/20 text-purple-400">CGPA: 9.15</Badge>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" style={{width: '91.5%'}} />
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                <Zap className="w-5 h-5" /> Skill Certifications
              </h3>
              
              <div className="border border-yellow-500/30 rounded-lg p-4 bg-gray-900/50 flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">☕</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">Java Certification</h4>
                  <p className="text-gray-400 text-sm">Knowledgegate | 2025</p>
                </div>
                <Badge className="ml-auto bg-yellow-500/20 text-yellow-400">UNLOCKED</Badge>
              </div>

              <div className="border border-green-500/30 rounded-lg p-4 bg-gray-900/50 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">MERN Stack Development</h4>
                  <p className="text-gray-400 text-sm">Apna College | 2025</p>
                </div>
                <Badge className="ml-auto bg-green-500/20 text-green-400">UNLOCKED</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-pink-400">&lt;</span> JOIN PARTY <span className="text-pink-400">/&gt;</span>
          </h2>
          <p className="text-gray-400 mb-8 font-mono text-lg">// Ready to team up? Send a message!</p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="mailto:bidyutmajhi125@gmail.com" className="group">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-bold px-8 py-6 text-lg transform hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,0,255,0.3)]">
                <Mail className="mr-2 h-5 w-5" /> SEND MESSAGE
              </Button>
            </a>
            <a href="https://github.com/bidyutmajhi404" target="_blank">
              <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 px-8 py-6 text-lg transform hover:scale-105 transition-all">
                <Github className="mr-2 h-5 w-5" /> GITHUB
              </Button>
            </a>
            <a href="tel:+918388062369">
              <Button variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/20 px-8 py-6 text-lg transform hover:scale-105 transition-all">
                <Phone className="mr-2 h-5 w-5" /> CALL
              </Button>
            </a>
          </div>

          {/* Contact Info Cards */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg flex items-center gap-2">
              <Phone className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">+91 8388062369</span>
            </div>
            <div className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg flex items-center gap-2">
              <Mail className="w-4 h-4 text-pink-400" />
              <span className="text-gray-300">bidyutmajhi125@gmail.com</span>
            </div>
            <div className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span className="text-gray-300">Purulia, West Bengal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 font-mono">
            © 2025 BIDYUT MAJHI | Built with Next.js + Tailwind + shadcn/ui
          </p>
          <p className="text-gray-600 text-sm mt-2">🎮 Game Over? Never. The grind continues...</p>
        </div>
      </footer>
    </main>
  );
}
