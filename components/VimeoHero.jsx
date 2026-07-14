'use client';

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function VimeoHero() {
    const titleRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const words = titleRef.current.querySelectorAll(".vimeo-hero__word");

            gsap.set(words, { opacity: 0, x: 120 });

            gsap.to(words, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "power3.out",
                stagger: 0.12,
                delay: 0.3,
            });
        }, titleRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="h-screen w-full overflow-hidden bg-[url('/images/truus.bg.png')] bg-cover bg-center lg:bg-[url('/images/hero-desktop.png')] flex items-center justify-center">
            <div className="home-header__title">
                <h1 className="vimeo-hero__title" ref={titleRef}>
                    <span className="vimeo-hero__word">we</span>

                    <span className="vimeo-hero__word is--relative">
                        <span>make</span>
                        <div className="home-header__smiley">
                            <img src="/assets/VimeoHero SVG/smiley-face.svg" className="home-header__smiley-svg" alt="" />
                        </div>
                    </span>

                    <div className="line-break brk-tablet brk-mobile" />

                    <span className="vimeo-hero__word"><em>advertising</em></span>

                    <div className="line-break brk-mobile" />

                    <span className="vimeo-hero__word">for</span>

                    <div className="line-break brk-desktop brk-tablet" />

                    <span className="vimeo-hero__word">the</span>

                    <div className="line-break brk-mobile" />

                    <span className="vimeo-hero__word">new</span>

                    <span className="vimeo-hero__word is--relative">
                        <div className="home-header__star">
                            <div className="home-header__star-inner">
                                <img
                                    src="/assets/VimeoHero SVG/pink-star.svg"
                                    alt=""
                                    className="home-header__star-svg"
                                />
                            </div>
                        </div>
                        <img
                            src="/assets/VimeoHero SVG/oval-underline.svg"
                            alt=""
                            className="home-header__title-line-svg"
                        />
                        <span>mainstream</span>
                    </span>
                </h1>
            </div>
        </div>
    );
}