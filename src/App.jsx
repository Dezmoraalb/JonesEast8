import React, { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Search, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    return (
        <div className="min-h-screen font-heading bg-background text-dark relative selection:bg-accent selection:text-white">
            <Navbar />
            <Hero />
            <Features />
            <Philosophy />
            <Protocol />
            <FeaturedServices />
            <Footer />
        </div>
    );
}

function Navbar() {
    const navRef = useRef(null);

    useGSAP(() => {
        ScrollTrigger.create({
            start: 'top -50',
            end: 99999,
            toggleClass: {
                className: 'bg-background/60 backdrop-blur-xl border-accent/20 text-primary shadow-lg scale-95 translate-y-2',
                targets: navRef.current
            },
        });
    });

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 lg:p-6 pointer-events-none">
            <div
                ref={navRef}
                className="pointer-events-auto flex items-center justify-between w-full max-w-5xl px-6 py-4 rounded-[2rem] border border-transparent transition-all duration-500 text-background bg-transparent"
            >
                <div className="font-drama italic text-2xl font-bold tracking-tight">Jones East 8</div>
                <div className="hidden md:flex gap-8 text-sm font-medium">
                    <a href="#properties" className="hover:-translate-y-[1px] transition-transform">Properties</a>
                    <a href="#services" className="hover:-translate-y-[1px] transition-transform">Services</a>
                    <a href="#about" className="hover:-translate-y-[1px] transition-transform">About</a>
                </div>
                <button className="relative overflow-hidden bg-accent text-primary px-6 py-2.5 rounded-full font-semibold text-sm transition-transform hover:scale-[1.03] group">
                    <span className="relative z-10 flex items-center gap-2">Contact <ArrowRight size={16} /></span>
                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                </button>
            </div>
        </nav>
    );
}

function Hero() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-element', {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.2
            });
        }, containerRef);
        return () => ctx.revert();
    });

    return (
        <section ref={containerRef} className="relative h-[100dvh] w-full flex items-end p-6 lg:p-12 overflow-hidden bg-primary">
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2669&auto=format&fit=crop"
                    alt="Historic Architecture"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
            </div>

            <div className="relative z-10 max-w-5xl w-full pb-12 lg:pb-24">
                <h1 className="flex flex-col gap-2">
                    <span className="hero-element font-heading font-bold text-2xl lg:text-4xl text-accent uppercase tracking-tight">
                        Exquisite living in the heart of
                    </span>
                    <span className="hero-element font-drama italic text-6xl lg:text-[120px] leading-[0.9] text-background tracking-tighter">
                        Kyiv Heritage.
                    </span>
                </h1>
                <div className="hero-element mt-10">
                    <button className="relative overflow-hidden bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg transition-transform hover:scale-[1.03] group">
                        <span className="relative z-10 flex items-center gap-2">
                            Seek a property <ArrowRight size={20} />
                        </span>
                        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                    </button>
                </div>
            </div>
        </section>
    );
}

function Features() {
    return (
        <section className="py-24 px-6 lg:px-12 bg-background min-h-screen flex items-center overflow-x-hidden">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
                <PropertyShuffler />
                <TelemetryTypewriter />
                <ViewingScheduler />
            </div>
        </section>
    );
}

function PropertyShuffler() {
    const [cards, setCards] = useState([
        { id: 1, title: 'Golden Gate Penthouse', price: 'High-End Exclusive' },
        { id: 2, title: 'Podil Historic Loft', price: 'Private Listing' },
        { id: 3, title: 'Lipki Ambassador Residence', price: 'Off-Market' }
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newCards = [...prev];
                const last = newCards.pop();
                newCards.unshift(last);
                return newCards;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-primary/5 h-[400px] flex flex-col relative overflow-hidden group">
            <div className="mb-8 relative z-10">
                <h3 className="font-heading font-bold text-xl text-primary">Curated Portfolio</h3>
                <p className="text-sm text-dark/60 mt-2">Exclusive access to off-market historic properties.</p>
            </div>

            <div className="relative flex-1 w-full pl-2">
                {cards.map((card, i) => {
                    return (
                        <div
                            key={card.id}
                            className="absolute inset-x-0 w-full transition-all duration-[800ms] rounded-[1.5rem] p-6 text-background flex flex-col justify-end h-[200px]"
                            style={{
                                backgroundColor: i === 0 ? '#1B3329' : i === 1 ? '#D4AF37' : '#1A1A1A',
                                top: `${i * 20}px`,
                                scale: 1 - i * 0.05,
                                zIndex: 3 - i,
                                opacity: 1 - i * 0.2,
                                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            <div className="font-drama italic text-2xl">{card.title}</div>
                            <div className="font-mono text-sm mt-2 opacity-80">{card.price}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function TelemetryTypewriter() {
    const [text, setText] = useState('');
    const fullText = "Analyzing international expat demands...\nMatching diplomatic housing requirements...\nActivating legal compliance protocols...\nReady for transaction.";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length + 20) {
                i = 0;
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-dark text-background rounded-[2rem] p-8 shadow-xl border border-primary/5 h-[400px] flex flex-col relative overflow-hidden group">
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h3 className="font-heading font-bold text-xl text-background">Brokerage Standards</h3>
                    <p className="text-sm text-background/60 mt-2 max-w-[200px]">Perfectly aligned with embassy protocols.</p>
                </div>
                <div className="flex items-center gap-2 bg-background/10 px-3 py-1 rounded-full border border-background/20 inline-flex mt-1">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="font-mono text-[10px] text-accent">Live Feed</span>
                </div>
            </div>

            <div className="flex-1 font-mono text-xs text-accent/80 p-4 bg-background/5 rounded-xl whitespace-pre-wrap flex flex-col gap-2 overflow-hidden relative">
                <div className="opacity-50 text-[10px]">&gt; SYSTEM INITIALIZED</div>
                <div>
                    &gt; {text}
                    <span className="inline-block w-2.5 h-3.5 bg-accent animate-pulse ml-1 shrink-0 align-sub" />
                </div>
            </div>
        </div>
    );
}

function ViewingScheduler() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            let tl = gsap.timeline({ repeat: -1 });

            // Starting from outside
            tl.set('.cursor-mock', { x: -20, y: -20, opacity: 0 });
            tl.set('.day-cell-14', { backgroundColor: 'transparent' });
            tl.set('.book-btn', { scale: 1, backgroundColor: '#F8F5F0' });

            // Enter and move to day 14
            tl.to('.cursor-mock', { opacity: 1, duration: 0.2 })
                .to('.cursor-mock', { x: 120, y: 80, duration: 1, ease: "power2.inOut" })
                .to('.cursor-mock', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // click
                .to('.day-cell-14', { backgroundColor: '#D4AF37', duration: 0.2 }) // highlight
                .to('.cursor-mock', { x: 180, y: 150, duration: 0.8, ease: "power2.inOut", delay: 0.2 }) // move to book
                .to('.cursor-mock', { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // click
                .to('.book-btn', { backgroundColor: '#D4AF37', scale: 0.95, duration: 0.1 })
                .to('.book-btn', { scale: 1, duration: 0.1 })
                .to('.cursor-mock', { opacity: 0, duration: 0.2, delay: 0.5 });

        }, containerRef);
        return () => ctx.revert();
    });

    return (
        <div ref={containerRef} className="bg-white rounded-[2rem] p-8 shadow-xl border border-primary/5 h-[400px] flex flex-col group relative overflow-hidden">
            <div className="mb-4">
                <h3 className="font-heading font-bold text-xl text-primary">Flawless Process</h3>
                <p className="text-sm text-dark/60 mt-2">Complete legal support for complex transactions.</p>
            </div>

            <div className="relative flex-1 mt-4 flex flex-col h-full z-10">
                <div className="grid grid-cols-7 gap-1.5 w-full">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(day => (
                        <div key={day} className="h-6 flex items-center justify-center font-mono text-[10px] text-dark/40 font-bold">{day}</div>
                    ))}
                    {Array.from({ length: 21 }).map((_, i) => (
                        <div key={i} className={`aspect-square rounded-lg border border-primary/5 flex items-center justify-center ${i === 14 ? 'day-cell-14' : 'bg-background hover:bg-accent/10 transition-colors'}`}>
                            <span className="text-[10px] font-mono text-dark/30">{i + 1}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-auto pt-4 flex justify-end">
                    <div className="book-btn px-4 py-1.5 rounded-full border border-primary/10 text-[10px] font-bold font-mono text-primary flex items-center gap-1 transition-colors">
                        SECURE DATE <ArrowUpRight size={12} />
                    </div>
                </div>

                {/* Animated Mouse Cursor */}
                <svg className="cursor-mock absolute top-0 left-0 w-6 h-6 z-50 text-dark drop-shadow-md pointer-events-none" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="1.5">
                    <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L5.5 3.21Z" />
                </svg>
            </div>
        </div>
    );
}

function Philosophy() {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.to('.philo-bg', {
            y: '20%',
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            }
        });

        gsap.from('.philo-text', {
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative py-32 px-6 lg:px-12 bg-dark text-background overflow-hidden flex items-center min-h-[80vh]">
            <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
                alt="Texture"
                className="philo-bg absolute inset-0 w-full h-[120%] object-cover opacity-10 pointer-events-none -top-[10%]"
            />

            <div className="relative z-10 max-w-5xl mx-auto w-full">
                <div className="uppercase tracking-widest font-mono text-accent text-sm mb-12 philo-text">The Manifesto</div>

                <p className="philo-text text-xl lg:text-3xl text-background/60 font-heading mb-12 max-w-3xl">
                    Most agencies focus on: rapidly closing generic transactions in new developments.
                </p>

                <h2 className="philo-text font-drama italic text-5xl lg:text-[100px] leading-[1.1] text-white">
                    We focus on: preserving <span className="text-accent">heritage</span> through absolute confidentiality.
                </h2>
            </div>
        </section>
    );
}

function Protocol() {
    const containerRef = useRef(null);

    useGSAP(() => {
        let cards = gsap.utils.toArray(".protocol-card");

        cards.forEach((card, i) => {
            if (i > 0) {
                gsap.fromTo(cards[i - 1],
                    { scale: 1, filter: "blur(0px)", opacity: 1 },
                    {
                        scale: 0.9,
                        filter: "blur(20px)",
                        opacity: 0.5,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom",
                            end: "top top",
                            scrub: true,
                        }
                    }
                );
            }

            ScrollTrigger.create({
                trigger: card,
                start: "top top",
                pin: true,
                pinSpacing: false,
                end: () => `+=${window.innerHeight}`,
            });
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="bg-background relative pb-[100vh]">
            <div className="protocol-card w-full h-screen flex items-center justify-center p-6 lg:p-12 sticky top-0 bg-background text-primary overflow-hidden">
                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="font-mono text-accent text-lg mb-6">01. Search</div>
                        <h2 className="text-4xl lg:text-6xl font-drama italic mb-6">Curating the Unseen</h2>
                        <p className="text-lg text-dark/60 max-w-md">Our private network unlocks heritage properties before they ever reach the open market. Perfect discretion assured.</p>
                    </div>
                    <div className="flex justify-center relative">
                        {/* Geometric Motif */}
                        <svg viewBox="0 0 200 200" className="w-[300px] h-[300px] text-accent animate-[spin_30s_linear_infinite]">
                            <rect x="50" y="50" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="2" />
                            <rect x="75" y="75" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" className="animate-[spin_15s_linear_infinite_reverse]" style={{ transformOrigin: 'center' }} />
                            <rect x="25" y="100" width="150" height="1" fill="currentColor" />
                            <rect x="100" y="25" width="1" height="150" fill="currentColor" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="protocol-card w-full h-screen flex items-center justify-center p-6 lg:p-12 sticky top-0 bg-primary text-background overflow-hidden border-t border-accent/20">
                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="lg:order-2">
                        <div className="font-mono text-accent text-lg mb-6">02. Viewing</div>
                        <h2 className="text-4xl lg:text-6xl font-drama italic mb-6">Structured Excellence</h2>
                        <p className="text-lg text-background/60 max-w-md">Every viewing is meticulously planned. We respect the time of top management and embassy officials.</p>
                    </div>
                    <div className="flex justify-center relative lg:order-1">
                        {/* Grid Laser */}
                        <div className="w-[300px] h-[300px] relative border border-background/20 rounded-2xl overflow-hidden bg-dark flex flex-wrap content-start">
                            {Array.from({ length: 100 }).map((_, i) => (
                                <div key={i} className="w-[10%] aspect-square border-r border-b border-background/10 bg-transparent relative" />
                            ))}
                            <div className="absolute top-0 bottom-0 w-[4px] bg-accent blur-[2px] animate-[ping_3s_infinite_alternate]" style={{ left: '0%', animation: 'scan 4s ease-in-out infinite alternate' }} />
                            <style>{`@keyframes scan { from { left: 0%; } to { left: 100%; } }`}</style>
                        </div>
                    </div>
                </div>
            </div>

            <div className="protocol-card w-full h-screen flex items-center justify-center p-6 lg:p-12 sticky top-0 bg-white text-primary overflow-hidden border-t border-primary/10 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] rounded-t-[3rem]">
                <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="font-mono text-accent text-lg mb-6">03. Deal</div>
                        <h2 className="text-4xl lg:text-6xl font-drama italic mb-6">Flawless Conclusion</h2>
                        <p className="text-lg text-dark/60 max-w-md">Our legal shielding safeguards every complex transaction. A handshake backed by 25 years of heritage brokerage.</p>
                    </div>
                    <div className="flex justify-center relative">
                        {/* Waveform */}
                        <div className="flex items-center gap-2 h-[150px]">
                            {Array.from({ length: 15 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-2 bg-primary rounded-full transition-all duration-300"
                                    style={{
                                        height: `${20 + Math.random() * 80}%`,
                                        animation: `pulseHeight ${1 + Math.random()}s ease-in-out infinite alternate`
                                    }}
                                />
                            ))}
                            <style>{`@keyframes pulseHeight { 0% { height: 20%; background: #1B3329; } 100% { height: 100%; background: #D4AF37; } }`}</style>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeaturedServices() {
    return (
        <section className="py-32 px-6 lg:px-12 bg-background relative z-10">
            <div className="max-w-7xl mx-auto">
                <h2 className="font-mono text-accent mb-12 text-center tracking-widest uppercase">Expertise</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-primary/5 transition-transform hover:-translate-y-2 relative overflow-hidden group">
                        <h3 className="text-2xl font-bold text-primary mb-4 font-heading group-hover:text-accent transition-colors">Sale</h3>
                        <p className="text-dark/60">Exclusive historic properties for purchase by discerning investors.</p>
                    </div>

                    <div className="bg-primary text-background rounded-[2.5rem] p-12 shadow-[0_20px_60px_rgba(27,51,41,0.2)] md:scale-110 z-10 flex flex-col justify-between">
                        <div>
                            <h3 className="text-4xl font-drama italic text-accent mb-4">Rent</h3>
                            <p className="text-background/80 mb-8 font-light tracking-wide leading-relaxed">Premium leasing tailored for top management, diplomats, and expat communities.</p>
                        </div>
                        <button className="bg-accent text-primary px-6 py-4 rounded-full font-bold w-full transition-transform hover:scale-[1.03] overflow-hidden relative group">
                            <span className="relative z-10">Delve deeper</span>
                            <span className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                        </button>
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-primary/5 transition-transform hover:-translate-y-2 flex justify-end flex-col group">
                        <h3 className="text-2xl font-bold text-primary mb-4 font-heading group-hover:text-accent transition-colors">Management</h3>
                        <p className="text-dark/60">Full-cycle property management and uncompromising legal shielding.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-dark text-background pt-32 pb-12 px-6 lg:px-12 rounded-t-[4rem] relative overflow-hidden z-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12 border-b border-background/10 pb-16">
                <div className="lg:col-span-2">
                    <div className="font-drama italic text-5xl mb-6 text-white text-shadow-sm">Jones East 8</div>
                    <p className="text-background/60 max-w-sm font-light text-lg">The digital premium instrument for Kyiv's finest real estate portfolio.</p>
                </div>
                <div>
                    <h4 className="font-mono text-sm text-accent mb-6 uppercase tracking-widest">Offices</h4>
                    <ul className="space-y-4 text-background/80 font-light">
                        <li className="hover:text-white transition-colors cursor-pointer">Sofiivska St, 14</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Khreschatyk, 25</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Kyiv, Ukraine</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-mono text-sm text-accent mb-6 uppercase tracking-widest">Contact</h4>
                    <ul className="space-y-4 text-background/80 font-light">
                        <li className="hover:text-accent transition-colors cursor-pointer">+380 44 200 11 22</li>
                        <li className="hover:text-accent transition-colors cursor-pointer">vip@joneseast8.com</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-background/40">
                <div>© 2026 Jones East 8. All rights reserved.</div>
                <div className="flex items-center gap-3 mt-8 md:mt-0 bg-background/5 px-4 py-2 rounded-full border border-background/10">
                    <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                    <span className="uppercase tracking-widest text-[10px]">Database Updated: Just now</span>
                </div>
            </div>
        </footer>
    );
}
