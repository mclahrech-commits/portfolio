/* ==========================================================================
   PORTFOLIO INTERACTIVITY — LAHRECH MOUSTAFA
   Pure Vanilla JavaScript (ES6+), Zero Dependencies

   QUICK CUSTOMIZATION README:
   1) CHANGE HERO IMAGES:
      Update the `src` attributes on `.hero__bottom` and `.hero__top` inside
      `index.html` (currently pointing to `./images/hero-bottom.jpg`
      and `./images/hero-top.jpg`). The canvas trail reveal reads `.hero__bottom`'s
      source automatically.
   2) ADD / EDIT PROJECTS:
      Edit the `PROJECTS` array directly below. Adding an entry automatically
      extends the winding SVG timeline, adds a bend node, and renders a card.
   3) ADD / EDIT TECHNOLOGIES:
      Edit `TECH_STACK_ROW_1` or `TECH_STACK_ROW_2` below. Provide a `name`,
      `brand` hex color (used for `--brand` hover glow), and either an SVG
      `path` (24x24 viewBox) or `badgeText` for text-logo badges.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA CONFIGURATION — EDIT PROJECTS & TECHNOLOGIES HERE
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      name: 'Pawlink',
      description: 'A web platform built around pet care and animal owners (team project).',
      tags: ['Web', 'Team Project', 'UI/UX'],
      link: 'https://github.com/mchaibi-tech/SMNPA-SBA',
      image: './assets/images/project-1.svg'
    },
    {
      name: 'Rura',
      description: 'A platform connecting shepherds, farmers and traders, digitizing the livestock and agricultural market.',
      tags: ['Web Platform', 'Agriculture', 'Marketplace'],
      link: 'https://github.com/mclahrech-commits/Rura',
      image: './assets/images/project-2.svg'
    },
    {
      name: 'RAG-based AI Chatbot',
      description: 'A retrieval-augmented generation (RAG) medical AI chatbot built to run directly in the terminal.',
      tags: ['Python', 'RAG', 'AI', 'CLI'],
      link: 'https://github.com/mclahrech-commits/RAG-based-AI-Chatbot',
      image: './assets/images/project-3.svg'
    }
  ];

  // Simple Icons-inspired 24x24 SVG paths
  const TECH_STACK_ROW_1 = [
    {
      name: 'HTML5',
      brand: '#E34F26',
      svg: '<path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>'
    },
    {
      name: 'CSS3',
      brand: '#1572B6',
      svg: '<path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>'
    },
    {
      name: 'JavaScript',
      brand: '#F7DF1E',
      svg: '<path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>'
    },
    {
      name: 'React',
      brand: '#61DAFB',
      svg: '<path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.294 1.003 1.946-.293.652-.63 1.306-1.003 1.946-.38.657-.777 1.278-1.183 1.86-.725.06-1.462.093-2.202.093-.74 0-1.477-.034-2.202-.093-.406-.582-.802-1.203-1.183-1.86-.372-.64-.71-1.294-1.003-1.946.293-.652.63-1.306 1.003-1.946.38-.657.777-1.278 1.183-1.86.725-.06 1.462-.093 2.202-.093zm-5.265.242c-.128.48-.232.97-.314 1.466-.783.226-1.503.49-2.14.79-.89-.406-1.644-.89-2.188-1.41-.493-.47-.737-.968-.737-1.448 0-.89 1.016-1.855 2.752-2.46.517-.18 1.073-.325 1.66-.438.308 1.16.712 2.345 1.196 3.5zm10.53 0c.484-1.155.888-2.34 1.196-3.5.587.113 1.143.258 1.66.438 1.736.605 2.752 1.57 2.752 2.46 0 .48-.244.978-.737 1.448-.544.52-1.298 1.004-2.188 1.41-.637-.3-1.357-.564-2.14-.79-.082-.496-.186-.986-.314-1.466zm-13.268 3.662c.635.333 1.352.633 2.137.89.092.54.212 1.077.358 1.606-.49.14-.968.302-1.425.483-.882-.39-1.63-.868-2.172-1.384-.49-.468-.734-.96-.734-1.434 0-.476.245-.972.738-1.443.344-.33.757-.638 1.23-.914-.048.4-.094.8-.132 1.196zm15.996 0c-.038-.396-.084-.796-.132-1.196.473.276.886.584 1.23.914.493.47.738.967.738 1.443 0 .474-.244.966-.734 1.434-.542.516-1.29.994-2.172 1.384-.457-.18-.935-.343-1.425-.483.146-.53.266-1.066.358-1.606.785-.257 1.502-.557 2.137-.89z"/>'
    },
    {
      name: 'Node.js',
      brand: '#339933',
      svg: '<path d="M11.998 0a1.34 1.34 0 0 0-.67.179L2.07 5.524A1.34 1.34 0 0 0 1.4 6.685v10.69a1.34 1.34 0 0 0 .67 1.161l9.258 5.346a1.34 1.34 0 0 0 1.34 0l9.258-5.346a1.34 1.34 0 0 0 .67-1.161V6.685a1.34 1.34 0 0 0-.67-1.161L12.668.179A1.34 1.34 0 0 0 11.998 0zm3.194 7.725c1.737 0 2.752.712 2.912 1.882a.245.245 0 0 1-.242.277h-1.12a.24.24 0 0 1-.23-.177c-.15-.535-.568-.836-1.32-.836-.88 0-1.414.37-1.414.956 0 .548.43.765 1.84.963 1.755.236 2.775.676 2.775 2.132 0 1.428-1.142 2.26-3.046 2.26-1.91 0-3.063-.775-3.222-2.063a.244.244 0 0 1 .242-.272h1.132c.12 0 .223.085.242.203.133.662.65.986 1.592.986 1.024 0 1.563-.374 1.563-1.01 0-.596-.46-.812-1.894-1.024-1.69-.244-2.707-.655-2.707-2.103 0-1.36 1.11-2.179 2.917-2.179zm-6.118.144h1.174c.134 0 .242.108.242.242v6.942c0 1.466-.784 2.216-2.185 2.216-.676 0-1.264-.163-1.716-.447a.243.243 0 0 1-.112-.205v-.97a.242.242 0 0 1 .359-.212c.362.198.76.306 1.242.306.663 0 .97-.322.97-1.06V8.111c0-.134.108-.242.242-.242z"/>'
    },
    {
      name: 'PHP',
      brand: '#777BB4',
      svg: '<path d="M12 5.25C5.373 5.25 0 8.272 0 12s5.373 6.75 12 6.75 12-3.022 12-6.75S18.627 5.25 12 5.25zm-4.736 8.334H5.97l-.456 2.34H4.205l1.246-6.386h2.337c1.21 0 1.842.633 1.635 1.703-.206 1.07-1.06 2.343-2.159 2.343zm5.236 0h-1.308l.464-2.376c.086-.442-.072-.628-.49-.628h-.933l-.585 3.004H8.342l1.247-6.386h1.307l-.34 1.745h1.075c1.087 0 1.62.573 1.425 1.568l-.556 2.845v.228zm5.35 0h-1.294l-.456 2.34h-1.31l1.247-6.386h2.336c1.21 0 1.842.633 1.635 1.703-.206 1.07-1.06 2.343-2.158 2.343zM7.152 10.67h-.604l-.357 1.829h.59c.58 0 .968-.317 1.066-.892.094-.545-.135-.937-.695-.937zm10.587 0h-.604l-.357 1.829h.59c.58 0 .968-.317 1.066-.892.094-.545-.135-.937-.695-.937z"/>'
    },
    {
      name: 'MySQL',
      brand: '#4479A1',
      svg: '<path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zm-2.343 8.152c-.987.022-1.751.148-2.393.34-.082.025-.204.041-.242.103-.046.077.043.168.096.22.148.146.302.275.477.382.226.138.49.257.768.338.129.038.268.046.37.136.026.023.038.06.046.096.017.078-.044.167-.096.215-.126.117-.314.198-.524.221-.33.037-.674-.047-.986-.148a5.043 5.043 0 0 1-1.396-.676c-.18-.12-.365-.245-.546-.37-.06-.042-.14-.094-.216-.084-.074.01-.128.084-.16.148-.216.428-.298.96-.244 1.44.036.327.14.664.354.916.166.197.392.346.634.43.374.132.78.158 1.174.115.654-.072 1.298-.29 1.856-.636.447-.277.848-.626 1.164-1.045.285-.38.474-.82.596-1.278.055-.208.094-.422.103-.638.007-.156-.02-.337-.154-.425a.444.444 0 0 0-.294-.062zm5.92-5.41c-.542-.683-1.26-1.21-2.062-1.564-.54-.238-1.123-.39-1.716-.444-.568-.05-1.158-.022-1.703.144-.294.09-.578.22-.842.373-.266.154-.516.335-.745.54-.45.405-.838.88-1.142 1.404-.353.606-.618 1.264-.784 1.946-.18.742-.23 1.514-.15 2.273.063.59.212 1.176.448 1.722.24.556.566 1.076.968 1.53.404.457.882.85 1.418 1.154.53.3 1.11.51 1.71.615.588.103 1.196.103 1.786-.002.583-.104 1.152-.31 1.664-.607.51-.296.966-.68 1.34-1.132.37-.448.66-.96.854-1.508.19-.54.286-1.115.28-1.69-.007-.6-.126-1.202-.348-1.76-.223-.56-.552-1.08-.968-1.525z"/>'
    }
  ];

  const TECH_STACK_ROW_2 = [
    {
      name: 'Python',
      brand: '#3776AB',
      svg: '<path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1zm3.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1z"/>'
    },
    {
      name: 'Framer',
      brand: '#0055FF',
      svg: '<path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/>'
    },
    {
      name: 'Figma',
      brand: '#F24E1E',
      svg: '<path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/>'
    },
    {
      name: 'Git',
      brand: '#F05032',
      svg: '<path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.605-.406-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/>'
    },
    {
      name: 'GitHub',
      brand: '#f5ece8',
      svg: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'
    },
    {
      name: 'AI (Learning)',
      brand: '#ad2831',
      svg: '<path d="M12 1.5l2.35 6.15L20.5 10l-6.15 2.35L12 18.5l-2.35-6.15L3.5 10l6.15-2.35L12 1.5zm7.5 14l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1 1.1-2.9z"/>'
    },
    {
      name: 'Unicorn Studio',
      brand: '#c084fc',
      badgeText: 'UNICORN'
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITIES & ENVIRONMENT FLAGS
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  const debounce = (fn, wait = 150) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  };

  /* ------------------------------------------------------------------------
     3. IMAGE FALLBACK HANDLER (PREVENT BROKEN IMAGE STATES)
     ------------------------------------------------------------------------ */
  function attachImageFallbacks(root = document) {
    const imgs = root.querySelectorAll('img');
    imgs.forEach((img) => {
      const markFallback = () => {
        img.classList.add('is-img-broken');
        if (img.classList.contains('hero__img')) {
          console.error(`Hero image failed to load: ${img.getAttribute('src')}`);
        }
        const host = img.closest('.hero__media, .project-card__preview');
        if (host) {
          const allBroken = Array.from(host.querySelectorAll('img')).every((el) =>
            el.classList.contains('is-img-broken')
          );
          if (allBroken) host.classList.add('is-img-fallback');
        }
      };

      img.addEventListener('error', markFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        markFallback();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. HEADER SCROLL BACKDROP & MOBILE MENU
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const hero = document.getElementById('hero');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const links = menu ? menu.querySelectorAll('.nav__link') : [];

    // Toggle header backdrop once user scrolls past hero threshold
    const updateHeader = () => {
      if (!header || !hero) return;
      const threshold = Math.max(80, hero.offsetHeight * 0.2);
      header.classList.toggle('is-scrolled', window.scrollY > threshold);
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    if (!toggle || !menu) return;

    const setMenuState = (open) => {
      toggle.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.contains('is-open');
      setMenuState(!isOpen);
    });

    links.forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenuState(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. SECTION 1 — HERO LOCAL CANVAS TRAIL REVEAL
     ------------------------------------------------------------------------ */
  function initHeroSpotlight() {
    const hero = document.getElementById('hero');
    const media = hero ? hero.querySelector('.hero__media') : null;
    const canvas = document.getElementById('hero-reveal-canvas');
    const bottomImg = hero ? hero.querySelector('.hero__bottom') : null;
    if (!hero || !media) return;

    // Touch / narrow screen fallback: tap toggles reveal between layers
    if (!isFinePointer || window.innerWidth < 768) {
      hero.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        if (hero.classList.contains('is-revealed')) {
          hero.classList.remove('is-revealed');
          hero.classList.add('is-hidden-reveal');
        } else {
          hero.classList.remove('is-hidden-reveal');
          hero.classList.add('is-revealed');
        }
      });
      return;
    }

    // Reduced motion: keep top image steady without trail animation
    if (prefersReducedMotion || !canvas || !bottomImg) {
      return;
    }

    const revealCtx = canvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');
    if (!revealCtx || !maskCtx) return;

    const BRUSH_RADIUS = 122;
    const LERP_FACTOR = 0.15;
    const BASE_FADE_ALPHA = 0.06;
    const INTERP_STEP = 12;

    let boxW = 0;
    let boxH = 0;
    let dpr = 1;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let prevX = 0;
    let prevY = 0;
    let hasPrev = false;
    let isInside = false;
    let trailEnergy = 0;
    let lastTime = 0;
    let rafId = null;

    const resizeCanvases = () => {
      boxW = media.clientWidth;
      boxH = media.clientHeight;
      if (!boxW || !boxH) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.round(boxW * dpr);
      const pixelH = Math.round(boxH * dpr);

      canvas.width = pixelW;
      canvas.height = pixelH;
      maskCanvas.width = pixelW;
      maskCanvas.height = pixelH;

      revealCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSoftCircle = (x, y) => {
      const grad = maskCtx.createRadialGradient(x, y, 0, x, y, BRUSH_RADIUS);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.72)');
      grad.addColorStop(0.78, 'rgba(255, 255, 255, 0.22)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      maskCtx.fillStyle = grad;
      maskCtx.beginPath();
      maskCtx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
      maskCtx.fill();
    };

    const drawCoverBottomImage = () => {
      const imgW = bottomImg.naturalWidth;
      const imgH = bottomImg.naturalHeight;
      if (!imgW || !imgH) return;

      const imgRatio = imgW / imgH;
      const boxRatio = boxW / boxH;
      let drawW;
      let drawH;

      if (boxRatio > imgRatio) {
        drawW = boxW;
        drawH = boxW / imgRatio;
      } else {
        drawH = boxH;
        drawW = boxH * imgRatio;
      }

      // Match CSS: object-fit: cover; object-position: center 18%
      const drawX = (boxW - drawW) * 0.5;
      const drawY = (boxH - drawH) * 0.18;
      revealCtx.drawImage(bottomImg, drawX, drawY, drawW, drawH);
    };

    const renderFrame = (now) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      // Normalize trail fade across 60Hz / 120Hz displays (~0.75s-0.9s fade)
      const fadeAlpha = 1 - Math.pow(1 - BASE_FADE_ALPHA, dt * 60);

      // 1) Fade previous trail spots gradually via destination-out
      maskCtx.globalCompositeOperation = 'destination-out';
      maskCtx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha.toFixed(4)})`;
      maskCtx.fillRect(0, 0, boxW, boxH);

      if (isInside) {
        // 2) Smooth cursor with LERP (~0.15 at 60fps)
        const lerpStep = 1 - Math.pow(1 - LERP_FACTOR, dt * 60);
        currentX += (targetX - currentX) * lerpStep;
        currentY += (targetY - currentY) * lerpStep;

        media.style.setProperty('--x', `${currentX.toFixed(1)}px`);
        media.style.setProperty('--y', `${currentY.toFixed(1)}px`);

        // 3) Draw continuous interpolated radial gradient trail
        maskCtx.globalCompositeOperation = 'source-over';
        if (!hasPrev) {
          drawSoftCircle(currentX, currentY);
          hasPrev = true;
        } else {
          const dx = currentX - prevX;
          const dy = currentY - prevY;
          const dist = Math.hypot(dx, dy);
          const steps = Math.min(Math.max(1, Math.ceil(dist / INTERP_STEP)), 24);

          for (let i = 1; i <= steps; i += 1) {
            const t = i / steps;
            drawSoftCircle(prevX + dx * t, prevY + dy * t);
          }
        }

        prevX = currentX;
        prevY = currentY;
        trailEnergy = 1;
      } else {
        trailEnergy *= (1 - fadeAlpha);
      }

      // 4) Composite masked bottom image onto visible reveal canvas
      revealCtx.clearRect(0, 0, boxW, boxH);
      if (trailEnergy > 0.002 && bottomImg.complete && bottomImg.naturalWidth > 0) {
        revealCtx.globalCompositeOperation = 'source-over';
        revealCtx.drawImage(maskCanvas, 0, 0, boxW, boxH);

        // Fill mask silhouette with hero's dark backdrop so PNG alpha hides top layer
        revealCtx.globalCompositeOperation = 'source-in';
        revealCtx.fillStyle = '#090202';
        revealCtx.fillRect(0, 0, boxW, boxH);

        // Draw bottom portrait inside that opaque feathered mask
        revealCtx.globalCompositeOperation = 'source-atop';
        drawCoverBottomImage();
      }

      // 5) Stop rAF loop once mouse is outside and trail has completely faded
      if (!isInside && trailEnergy <= 0.002) {
        maskCtx.clearRect(0, 0, boxW, boxH);
        revealCtx.clearRect(0, 0, boxW, boxH);
        hasPrev = false;
        lastTime = 0;
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const updateTargetFromEvent = (e) => {
      const rect = media.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    resizeCanvases();

    hero.addEventListener('mouseenter', (e) => {
      isInside = true;
      updateTargetFromEvent(e);
      if (trailEnergy <= 0.01) {
        currentX = targetX;
        currentY = targetY;
        prevX = targetX;
        prevY = targetY;
        hasPrev = false;
      }
      media.style.setProperty('--x', `${currentX.toFixed(1)}px`);
      media.style.setProperty('--y', `${currentY.toFixed(1)}px`);
      hero.classList.add('is-hovering');
      startLoop();
    });

    hero.addEventListener('mousemove', (e) => {
      if (!isInside) {
        isInside = true;
        hero.classList.add('is-hovering');
      }
      updateTargetFromEvent(e);
      startLoop();
    }, { passive: true });

    hero.addEventListener('mouseleave', () => {
      isInside = false;
      hasPrev = false;
      hero.classList.remove('is-hovering');
      // Loop continues fading trail until trailEnergy <= 0.002, then stops itself
    });

    window.addEventListener('resize', debounce(resizeCanvases, 150));
  }

  /* ------------------------------------------------------------------------
     6. SECTION 2 — PROJECTS TIMELINE (SCROLL-DRAWN WINDING SVG LINE)
     ------------------------------------------------------------------------ */
  function renderProjectCards(listEl) {
    const fragment = document.createDocumentFragment();

    PROJECTS.forEach((project, idx) => {
      const side = idx % 2 === 0 ? 'right' : 'left';
      const indexLabel = String(idx + 1).padStart(2, '0');

      const li = document.createElement('li');
      li.className = 'timeline__item';
      li.dataset.side = side;

      const tagsHtml = project.tags
        .map((tag) => `<li class="project-card__tag">${tag}</li>`)
        .join('');

      const previewHtml = project.image
        ? `
          <div class="project-card__preview">
            <img
              src="${project.image}"
              alt="${project.name} interface preview"
              class="project-card__img"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>`
        : '<div class="project-card__preview is-img-fallback" aria-hidden="true"></div>';

      const subtitleArHtml = project.subtitleAr
        ? `<p class="project-card__subtitle-ar" dir="rtl" lang="ar">${project.subtitleAr}</p>`
        : '';

      li.innerHTML = `
        <span class="timeline__node" aria-hidden="true"></span>
        <article class="project-card">
          <div class="project-card__top">
            <span class="project-card__index">${indexLabel}</span>
          </div>
          ${previewHtml}
          <h3 class="project-card__title">${project.name}</h3>
          ${subtitleArHtml}
          <p class="project-card__desc">${project.description}</p>
          <ul class="project-card__tags" aria-label="Technologies used">${tagsHtml}</ul>
          <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-card__link">
            <span>View on GitHub</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"/>
              <path d="M13 6l6 6-6 6"/>
            </svg>
          </a>
        </article>
      `;

      fragment.appendChild(li);
    });

    listEl.appendChild(fragment);
    attachImageFallbacks(listEl);
  }

  function initProjectsTimeline() {
    const timeline = document.getElementById('timeline');
    const svg = document.getElementById('timeline-svg');
    const trackPath = document.getElementById('timeline-track');
    const drawPath = document.getElementById('timeline-path');
    const tipDot = document.getElementById('timeline-tip');
    const tipHalo = document.getElementById('timeline-tip-halo');
    const endNode = document.getElementById('timeline-end-node');
    const listEl = document.getElementById('timeline-list');

    if (!timeline || !svg || !trackPath || !drawPath || !listEl) return;

    renderProjectCards(listEl);

    const items = Array.from(listEl.querySelectorAll('.timeline__item'));
    const nodes = items.map((item) => item.querySelector('.timeline__node'));

    let totalLength = 0;
    let nodeTriggers = []; // [{ item, progress }]
    let currentProgress = prefersReducedMotion ? 1 : 0;
    let targetProgress = 0;
    let rafId = null;

    // Binary search exact arc length on monotonic-Y SVG path for a given Y
    const findLengthAtY = (pathEl, targetY, maxLen) => {
      let low = 0;
      let high = maxLen;
      for (let step = 0; step < 22; step += 1) {
        const mid = (low + high) * 0.5;
        const pt = pathEl.getPointAtLength(mid);
        if (pt.y < targetY) {
          low = mid;
        } else {
          high = mid;
        }
      }
      return (low + high) * 0.5;
    };

    const buildTimelinePath = () => {
      const width = timeline.clientWidth;
      const height = timeline.clientHeight;
      if (!width || !height) return;

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));

      const isMobile = window.innerWidth < 768;
      const centerX = isMobile ? 22 : width * 0.5;
      const amplitude = isMobile ? 9 : Math.min(82, width * 0.085);

      // Build waypoints: start at top center -> each card's vertical midpoint -> bottom end node
      const points = [{ x: centerX, y: 12 }];

      items.forEach((item, idx) => {
        const bendY = item.offsetTop + item.offsetHeight * 0.5;
        const dir = isMobile ? (idx % 2 === 0 ? 1 : -0.6) : (idx % 2 === 0 ? 1 : -1);
        points.push({
          x: centerX + dir * amplitude,
          y: bendY
        });
      });

      const endY = Math.max(height - 16, points[points.length - 1].y + 70);
      points.push({ x: centerX, y: endY });

      // Connect waypoints with smooth vertical-tangent cubic Beziers (S-curves)
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 1; i < points.length; i += 1) {
        const prev = points[i - 1];
        const curr = points[i];
        const midY = (prev.y + curr.y) * 0.5;
        d += ` C ${prev.x.toFixed(1)} ${midY.toFixed(1)}, ${curr.x.toFixed(1)} ${midY.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      }

      trackPath.setAttribute('d', d);
      drawPath.setAttribute('d', d);

      totalLength = drawPath.getTotalLength();
      drawPath.style.strokeDasharray = `${totalLength}`;

      // Map each project bend to its exact point and trigger threshold on the SVG path
      nodeTriggers = items.map((item, idx) => {
        const bendPoint = points[idx + 1];
        const lenAtBend = findLengthAtY(drawPath, bendPoint.y, totalLength);
        const exactPt = drawPath.getPointAtLength(lenAtBend);

        if (nodes[idx]) {
          nodes[idx].style.left = `${exactPt.x.toFixed(1)}px`;
          nodes[idx].style.top = `${exactPt.y.toFixed(1)}px`;
        }

        return {
          item,
          trigger: totalLength > 0 ? lenAtBend / totalLength : 0
        };
      });

      // Position terminal end node
      if (endNode && totalLength > 0) {
        const endPt = drawPath.getPointAtLength(totalLength);
        endNode.setAttribute('cx', endPt.x.toFixed(1));
        endNode.setAttribute('cy', endPt.y.toFixed(1));
      }

      applyProgress(currentProgress);
    };

    const applyProgress = (progress) => {
      if (!totalLength) return;
      const p = clamp(progress, 0, 1);
      const drawnLen = totalLength * p;

      drawPath.style.strokeDashoffset = `${(totalLength - drawnLen).toFixed(2)}`;

      // Move glowing tip dot along the drawn tip
      if (tipDot && tipHalo) {
        const tipPt = drawPath.getPointAtLength(drawnLen);
        tipDot.setAttribute('cx', tipPt.x.toFixed(1));
        tipDot.setAttribute('cy', tipPt.y.toFixed(1));
        tipHalo.setAttribute('cx', tipPt.x.toFixed(1));
        tipHalo.setAttribute('cy', tipPt.y.toFixed(1));
      }

      timeline.classList.toggle('has-started', p > 0.005 && p < 0.992);

      // Reveal / hide project cards smoothly as the line crosses each node
      nodeTriggers.forEach(({ item, trigger }) => {
        item.classList.toggle('is-active', p >= trigger - 0.012);
      });

      if (endNode) {
        endNode.classList.toggle('is-active', p >= 0.985);
      }
    };

    const computeScrollTarget = () => {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const startOffset = vh * 0.7;
      const totalDistance = rect.height + vh * 0.2;
      return clamp((startOffset - rect.top) / totalDistance, 0, 1);
    };

    const tickTimeline = () => {
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = null;
        return;
      }

      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) < 0.0005) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = null;
        return;
      }

      currentProgress += delta * 0.14;
      applyProgress(currentProgress);
      rafId = requestAnimationFrame(tickTimeline);
    };

    const onScroll = () => {
      targetProgress = computeScrollTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(tickTimeline);
      }
    };

    buildTimelinePath();
    targetProgress = computeScrollTarget();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener(
      'resize',
      debounce(() => {
        buildTimelinePath();
        targetProgress = computeScrollTarget();
        applyProgress(targetProgress);
      }, 150)
    );

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildTimelinePath();
        onScroll();
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. SECTION 3 — TECH STACK INFINITE MARQUEE
     ------------------------------------------------------------------------ */
  function createTechCard(tech) {
    const card = document.createElement('div');
    card.className = 'tech-card';
    card.setAttribute('tabindex', '0');
    card.style.setProperty('--brand', tech.brand);

    const iconMarkup = tech.svg
      ? `<span class="tech-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${tech.svg}</svg></span>`
      : `<span class="tech-card__badge-text" aria-hidden="true">${tech.badgeText}</span>`;

    card.innerHTML = `
      ${iconMarkup}
      <span class="tech-card__name">${tech.name}</span>
    `;
    return card;
  }

  function populateMarqueeRow(trackEl, items) {
    if (!trackEl) return;

    const primaryGroup = document.createElement('div');
    primaryGroup.className = 'marquee__group';
    items.forEach((tech) => primaryGroup.appendChild(createTechCard(tech)));

    // Duplicate group for seamless -50% infinite loop (hidden from screen readers)
    const duplicateGroup = primaryGroup.cloneNode(true);
    duplicateGroup.setAttribute('aria-hidden', 'true');
    duplicateGroup.querySelectorAll('[tabindex]').forEach((el) => el.removeAttribute('tabindex'));

    trackEl.appendChild(primaryGroup);
    trackEl.appendChild(duplicateGroup);
  }

  function initTechStack() {
    populateMarqueeRow(document.getElementById('marquee-row-1'), TECH_STACK_ROW_1);
    populateMarqueeRow(document.getElementById('marquee-row-2'), TECH_STACK_ROW_2);
  }

  /* ------------------------------------------------------------------------
     8. SCROLL REVEAL OBSERVER & FOOTER YEAR
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const els = document.querySelectorAll('.reveal-on-scroll');
    if (!els.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => observer.observe(el));
  }

  function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    attachImageFallbacks();
    initNavigation();
    initHeroSpotlight();
    initProjectsTimeline();
    initTechStack();
    initScrollReveals();
    initFooterYear();
  });
})();
