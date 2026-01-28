import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Database, Wrench, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(99,102,241,0.1),_transparent_50%)]" />
        <div className="text-center z-10">
          <div className="mb-6">
            <span className="text-indigo-400 font-mono text-sm tracking-wider">Hello, I&apos;m</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
            Bidyut Majhi
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-8">
            Web Developer | MERN Stack Enthusiast
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              <Mail className="mr-2 h-4 w-4" /> Contact Me
            </Button>
            <Button variant="outline" className="border-slate-700 hover:bg-slate-800">
              <Github className="mr-2 h-4 w-4" /> GitHub
            </Button>
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-indigo-400 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto" id="about">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          <span className="text-indigo-400">&lt;</span> About Me <span className="text-indigo-400">/&gt;</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <p className="text-slate-300 text-lg leading-relaxed">
              Passionate web developer with hands-on experience in HTML, CSS, JavaScript, and React. 
              I love turning ideas into interactive, responsive websites.
            </p>
            <p className="text-slate-400">
              Currently focused on MERN Stack development, I&apos;m eager to learn, grow, and contribute 
              to real-world development teams.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center text-slate-400">
                <Phone className="h-4 w-4 mr-2 text-indigo-400" />
                +91 8388062369
              </div>
              <div className="flex items-center text-slate-400">
                <MapPin className="h-4 w-4 mr-2 text-indigo-400" />
                Purulia, West Bengal
              </div>
              <div className="flex items-center text-slate-400">
                <Mail className="h-4 w-4 mr-2 text-indigo-400" />
                bidyutmajhi125@gmail.com
              </div>
            </div>
          </div>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Quick Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Education</span>
                <span className="text-white">MCA (MAKAUT)</span>
              </div>
              <Separator className="bg-slate-800" />
              <div className="flex justify-between">
                <span className="text-slate-400">MCA CGPA</span>
                <span className="text-indigo-400 font-semibold">7.83</span>
              </div>
              <Separator className="bg-slate-800" />
              <div className="flex justify-between">
                <span className="text-slate-400">BCA CGPA</span>
                <span className="text-indigo-400 font-semibold">9.15</span>
              </div>
              <Separator className="bg-slate-800" />
              <div className="flex justify-between">
                <span className="text-slate-400">Focus</span>
                <span className="text-white">MERN Stack</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 md:px-8 bg-slate-900/30" id="skills">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-indigo-400">&lt;</span> Skills <span className="text-indigo-400">/&gt;</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-colors">
              <CardHeader>
                <Code className="h-8 w-8 text-indigo-400 mb-2" />
                <CardTitle className="text-white">Languages</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">C</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Java</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">JavaScript</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-colors">
              <CardHeader>
                <Database className="h-8 w-8 text-indigo-400 mb-2" />
                <CardTitle className="text-white">MERN Stack</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">MongoDB</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Express.js</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">React</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Node.js</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-colors">
              <CardHeader>
                <Wrench className="h-8 w-8 text-indigo-400 mb-2" />
                <CardTitle className="text-white">Dev Tools</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">VS Code</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Git</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">GitHub</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Replit</Badge>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-colors">
              <CardHeader>
                <Sparkles className="h-8 w-8 text-indigo-400 mb-2" />
                <CardTitle className="text-white">Other Tools</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Canva</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Figma</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">ChatGPT</Badge>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300">Cursor</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto" id="projects">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          <span className="text-indigo-400">&lt;</span> Projects <span className="text-indigo-400">/&gt;</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-all hover:transform hover:scale-[1.02]">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                Home Tutoring System
                <ExternalLink className="h-4 w-4 text-indigo-400" />
              </CardTitle>
              <CardDescription className="text-slate-400">Full Stack Web Application</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">
                An online web application where students can find teachers of their desired subjects. 
                Creates connections between teachers and students in your locality.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">React</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">Node.js</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">MongoDB</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-all hover:transform hover:scale-[1.02]">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                Restaurant Website
                <ExternalLink className="h-4 w-4 text-indigo-400" />
              </CardTitle>
              <CardDescription className="text-slate-400">Frontend Web Application</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">
                A complete restaurant website with menu display and online ordering functionality 
                for home delivery. Beautiful UI with smooth user experience.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">HTML</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">CSS</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">JavaScript</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 hover:border-indigo-500/50 transition-all hover:transform hover:scale-[1.02] md:col-span-2">
            <CardHeader>
              <CardTitle className="text-white">Mini Projects</CardTitle>
              <CardDescription className="text-slate-400">Practice & Learning Projects</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">
                Various mini projects including a Calculator, Birthday Wish App, and clone websites 
                for practicing and improving development skills.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">JavaScript</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">React</Badge>
                <Badge className="bg-indigo-600/20 text-indigo-400 border-indigo-500/30">CSS</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-20 px-4 md:px-8 bg-slate-900/30" id="education">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-indigo-400">&lt;</span> Education & Certifications <span className="text-indigo-400">/&gt;</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-indigo-400 mb-4">Education</h3>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Master of Computer Applications</CardTitle>
                  <CardDescription className="text-slate-400">MAKAUT University | 2022-2024</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">CGPA:</span>
                    <Badge className="bg-indigo-600">7.83</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Bachelor of Computer Applications</CardTitle>
                  <CardDescription className="text-slate-400">BIST College | 2019-2022</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">CGPA:</span>
                    <Badge className="bg-indigo-600">9.15</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Certifications */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-indigo-400 mb-4">Certifications</h3>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Java Certification</CardTitle>
                  <CardDescription className="text-slate-400">Knowledgegate | 2025</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">MERN Stack Development</CardTitle>
                  <CardDescription className="text-slate-400">Apna College | 2025</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto" id="contact">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          <span className="text-indigo-400">&lt;</span> Get In Touch <span className="text-indigo-400">/&gt;</span>
        </h2>
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-slate-300 text-lg mb-8">
            I&apos;m currently looking for new opportunities. Whether you have a question 
            or just want to say hi, feel free to reach out!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-indigo-600 hover:bg-indigo-700" asChild>
              <a href="mailto:bidyutmajhi125@gmail.com">
                <Mail className="mr-2 h-4 w-4" /> Email Me
              </a>
            </Button>
            <Button variant="outline" className="border-slate-700 hover:bg-slate-800" asChild>
              <a href="https://github.com/bidyut420" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> GitHub
              </a>
            </Button>
            <Button variant="outline" className="border-slate-700 hover:bg-slate-800" asChild>
              <a href="tel:+918388062369">
                <Phone className="mr-2 h-4 w-4" /> Call Me
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Bidyut Majhi. Built with Next.js, Tailwind CSS & shadcn/ui</p>
        </div>
      </footer>
    </main>
  );
}
