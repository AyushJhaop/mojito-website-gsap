import React from 'react';
import { navLinks } from '../../constants/index.js';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: ".navbar",
        start: "bottom top",
        end: "bottom bottom",
        scrub: true,
      }
    });

    navTween.fromTo(
      '.navbar',
      { backgroundColor: 'transparent', backdropFilter: 'blur(0px)' },
      {
        backgroundColor: '#00000050',
        backdropFilter: 'blur(10px)',
        duration: 1,
        ease: 'power1.inOut',
      }
    );
  }, []); // <- added dependency array

  return (
    <nav className="navbar">
      <div>
        <a href="#home" className="flex-center gap-2">
          <img src="/images/logo.png" alt="" />
          <p>Velvet</p>
        </a>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
