declare module 'gsap-trial/SplitText' {
  export class SplitText {
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];
    constructor(
      targets: string | HTMLElement | HTMLElement[] | NodeListOf<HTMLElement> | string[],
      vars?: {
        type?: string;
        linesClass?: string;
      }
    );
    revert(): void;
  }
}

declare module 'gsap-trial/ScrollSmoother' {
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  
  export class ScrollSmoother {
    static create(vars?: {
      wrapper?: string;
      content?: string;
      smooth?: number;
      speed?: number;
      effects?: boolean;
      smoothTouch?: number;
      normalizeScroll?: boolean;
      ignoreMobileResize?: boolean;
      autoResize?: boolean;
    }): ScrollSmoother;
    static refresh(force?: boolean): void;
    paused(value?: boolean): boolean | ScrollSmoother;
    scrollTop(value?: number): number | ScrollSmoother;
    scrollTo(target: string | number, smooth?: boolean, position?: string): void;
    refresh(): void;
    kill(): void;
  }
}
