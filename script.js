/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navLinks.classList.toggle("open");

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );


    /* Close after selecting a page */

    navLinks
        .querySelectorAll("a")
        .forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    () => {

                        navLinks.classList.remove(
                            "open"
                        );

                        menuToggle.classList.remove(
                            "active"
                        );

                        menuToggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                );

            }
        );


    /* Close when clicking outside */

    document.addEventListener(
        "click",
        (event) => {

            if (
                !event.target.closest(".navbar")
            ) {

                navLinks.classList.remove(
                    "open"
                );

                menuToggle.classList.remove(
                    "active"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );

}


/* =====================================================
   RC CAR VIDEO
===================================================== */

const video =
    document.getElementById("rcVideo");

const videoOverlay =
    document.getElementById("videoOverlay");


if (video && videoOverlay) {

    videoOverlay.addEventListener(
        "click",
        () => {

            video.muted = false;

            video.play()
                .then(() => {

                    videoOverlay.classList.add(
                        "hidden"
                    );

                })
                .catch(() => {

                    video.play();

                });

        }
    );


    video.addEventListener(
        "play",
        () => {

            videoOverlay.classList.add(
                "hidden"
            );

        }
    );


    video.addEventListener(
        "ended",
        () => {

            videoOverlay.classList.remove(
                "hidden"
            );

        }
    );


    const projectSection =
        document.getElementById("project");


    if (projectSection) {

        const videoObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach(
                        (entry) => {

                            if (
                                !entry.isIntersecting
                            ) {

                                video.pause();

                                video.currentTime = 0;

                                video.muted = true;

                                videoOverlay.classList.remove(
                                    "hidden"
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.15
                }
            );


        videoObserver.observe(
            projectSection
        );

    }

}


/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navItems =
    document.querySelectorAll(
        ".nav-links a"
    );


const navObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        navItems.forEach(
                            (link) => {

                                link.classList.remove(
                                    "active"
                                );


                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    "#" +
                                    entry.target.id
                                ) {

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    }

                }
            );

        },
        {
            threshold: 0.4
        }
    );


sections.forEach(
    (section) => {

        navObserver.observe(
            section
        );

    }
);


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".section-heading," +
        ".about-text," +
        ".mini-card," +
        ".quote-box," +
        ".project-card," +
        ".keywords-inner," +
        ".youtube-card," +
        ".journey-layout," +
        ".next-box," +
        ".social-box"
    );


revealElements.forEach(
    (element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(25px)";

        element.style.transition =
            "opacity .7s ease, transform .7s ease";

    }
);


const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);


/* =====================================================
   SMOOTH NAVIGATION
===================================================== */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(
        (link) => {

            link.addEventListener(
                "click",
                (event) => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        }
    );


/* =====================================================
   FLOATING KEYWORDS
===================================================== */

const keywords =
    document.querySelectorAll(
        ".keywords span"
    );


keywords.forEach(
    (keyword, index) => {

        const direction =
            index % 2 === 0
                ? 1
                : -1;


        const amount =
            4 + (index % 3) * 2;


        keyword.animate(
            [
                {
                    transform:
                        `translateY(${direction * -amount}px)`
                },

                {
                    transform:
                        `translateY(${direction * amount}px)`
                },

                {
                    transform:
                        `translateY(${direction * -amount}px)`
                }

            ],
            {
                duration:
                    3500 + index * 180,

                iterations:
                    Infinity,

                easing:
                    "ease-in-out"
            }
        );

    }
);


/* =====================================================
   PROFILE FLOAT
===================================================== */

const profile =
    document.querySelector(
        ".profile-box"
    );


if (profile) {

    profile.animate(
        [
            {
                transform:
                    "translateY(-5px)"
            },

            {
                transform:
                    "translateY(5px)"
            },

            {
                transform:
                    "translateY(-5px)"
            }

        ],
        {
            duration: 4200,

            iterations: Infinity,

            easing: "ease-in-out"
        }
    );

}


/* =====================================================
   JOURNEY ANIMATION
===================================================== */

const journeyPoints =
    document.querySelectorAll(
        ".journey-point"
    );


if (journeyPoints.length) {

    let currentJourney = 0;


    function animateJourney() {

        journeyPoints.forEach(
            (point) => {

                point.classList.remove(
                    "active"
                );

            }
        );


        journeyPoints[
            currentJourney
        ].classList.add(
            "active"
        );


        currentJourney++;


        if (
            currentJourney >=
            journeyPoints.length
        ) {

            currentJourney = 0;

        }

    }


    animateJourney();


    setInterval(
        animateJourney,
        1100
    );

}


/* =====================================================
   INITIAL VIDEO STATE
===================================================== */

if (video) {

    video.pause();

    video.currentTime = 0;

    video.muted = true;

}