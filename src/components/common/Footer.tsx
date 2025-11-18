import {Github, Linkedin, Mail, Twitter, Zap} from 'lucide-react'

export default function Footer() {
    return (
        <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-background/50 border-t border-border relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                                <Zap size={20}/>
                            </div>
                            <span className="text-xl font-bold">BanditGames</span>
                        </div>
                        <p className="text-foreground/60 text-sm">
                            Next-generation board gaming powered by AI and machine learning.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Games</a></li>
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Leaderboards</a>
                            </li>
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Tournaments</a>
                            </li>
                            <li><a href="#" className="text-foreground/60 hover:text-primary transition-colors">API</a>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Documentation</a>
                            </li>
                            <li><a href="#" className="text-foreground/60 hover:text-primary transition-colors">Blog</a>
                            </li>
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Community</a>
                            </li>
                            <li><a href="#"
                                   className="text-foreground/60 hover:text-primary transition-colors">Support</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-semibold mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                                <Github size={20}/>
                            </a>
                            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                                <Twitter size={20}/>
                            </a>
                            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                                <Linkedin size={20}/>
                            </a>
                            <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                                <Mail size={20}/>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-foreground/60">
                        © 2025 BanditGames. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm mt-4 md:mt-0">
                        <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Privacy
                            Policy</a>
                        <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Terms of
                            Service</a>
                        <a href="#" className="text-foreground/60 hover:text-primary transition-colors">Cookie
                            Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
