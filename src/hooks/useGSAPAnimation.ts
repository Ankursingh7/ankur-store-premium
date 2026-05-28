import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string;
  [key: string]: any;
}

export const useGSAPAnimation = (
  selector: string,
  animationConfig: AnimationConfig = {}
) => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const { duration = 0.6, delay = 0, ease = 'power2.out', ...rest } = animationConfig;

    gsap.to(selector, {
      duration,
      delay,
      ease,
      ...rest,
    });

    return () => {
      gsap.killTweensOf(selector);
    };
  }, [selector, animationConfig]);

  return elementRef;
};

export const useGSAPScrollAnimation = (
  selector: string,
  config: AnimationConfig = {}
) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const { duration = 0.6, ease = 'power2.out', ...rest } = config;

    gsap.utils.toArray<HTMLElement>(elements).forEach((element: HTMLElement) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        duration,
        ease,
        ...rest,
      });
    });

    return () => {
      gsap.killTweensOf(selector);
    };
  }, [selector, config]);
};

export const useGSAPHoverAnimation = (
  elementRef: React.RefObject<HTMLElement>,
  hoverConfig: AnimationConfig = {},
  normalConfig: AnimationConfig = {}
) => {
  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const hoverDuration = hoverConfig.duration || 0.3;
    const normalDuration = normalConfig.duration || 0.3;

    const handleMouseEnter = () => {
      gsap.to(element, { duration: hoverDuration, ...hoverConfig });
    };

    const handleMouseLeave = () => {
      gsap.to(element, { duration: normalDuration, ...normalConfig });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [elementRef, hoverConfig, normalConfig]);
};
