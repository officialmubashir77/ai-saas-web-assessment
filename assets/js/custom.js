// ScrollTrigger Register
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  document.body.classList.add("gsap-ready");

// __________ Banner Section Animation Start __________
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

tl.from(".automate-ai-banner .animate-links", {
  y: -50,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8
});

tl.fromTo(
  ".automate-ai-banner .happy-clients",
  { y: 20, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.6,
    onComplete: () => {
      gsap.to(".automate-ai-banner .happy-clients", {
        y: -10,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }
  }
);

tl.from(".automate-ai-banner .banner-title", {
  y: 40,
  opacity: 0,
  duration: 0.8
})

.from(".automate-ai-banner .banner-desc", {
  y: 25,
  opacity: 0,
  duration: 0.6
})

.from(".automate-ai-banner .banner-btns", {
  y: 20,
  opacity: 0,
  stagger: 0.15,
  duration: 0.5
});

// Clients Stats Section Gsap Start
gsap.timeline({
  scrollTrigger: {
    trigger: ".automate-ai-banner .clients-stats",
    start: "top 85%",
    toggleActions: "play none none none",
  }
})
.from(".automate-ai-banner .clients-stats", {
  y: 30,
  opacity: 0,
  duration: 0.6
})

.from(".automate-ai-banner .stats-item", {
  y: 20,
  opacity: 0,
  stagger: 0.2,
  duration: 0.6,
  onStart: startCounter
});

// Counter Number Function 
function startCounter() {
  document.querySelectorAll(".stats-value").forEach((el) => {

    let text = el.innerText;
    let number = parseInt(text);
    let suffix = text.replace(number, "");

    let obj = { val: 0 };

    gsap.to(obj, {
      val: number,
      duration: 2,
      ease: "power1.out",
      onUpdate: function () {
        el.innerText = Math.floor(obj.val) + suffix;
      }
    });

  });
}
// __________ Banner Section Animation End __________



// __________ AI Features Section Animation Start __________
gsap.from(".ai-features-section .designers-animate", {
  scrollTrigger: {
    trigger: ".ai-features-section",
    start: "top 75%",
    end : "top -150%" ,
    scrub: 4,
  },
  y: 30,
  x: -20,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "none"
});

gsap.to(".ai-features-section .img-wrapper img", {
  rotation: 360,
  duration: 12,
  repeat: -1,
  ease: "none"
});
// __________ AI Features Section Animation End __________



// __________ Choose Plan Section Animation Start __________
gsap.from(".choose-plan-section .plan-animate", {
  scrollTrigger: {
    trigger: ".choose-plan-section",
    start: "top 75%",
    toggleActions: "play none none none",
  },
  y: 25,
  opacity: 0,
  duration: 0.7,
  stagger: 0.12,
  ease: "power3.out"
});

document.querySelectorAll('.choose-plan-section #planTabs button[data-bs-toggle="tab"]').forEach((btn) => {
  btn.addEventListener("shown.bs.tab", () => {
    gsap.from(".choose-plan-section .tab-pane.active .plan-animate", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out"
    });

  });
});
// __________ Choose Plan Section Animation Start __________



// __________ FAQ Section Animation Start __________
let faqTl = gsap.timeline({
  defaults: { ease: "power3.out" },
  scrollTrigger: {
    trigger: ".faq-section .faq-wrap",
    start: "top 80%",
    toggleActions: "restart none restart none",
  }
});

faqTl.from(".faq-section .faq-wrap .section-title", {
  y: 20,
  opacity: 0,
  duration: 0.5
})

.from(".faq-section .faq-wrap .section-content", {
  y: 14,
  opacity: 0,
  duration: 0.45
})

.from(".faq-section .faq-item", {
  y: 16,
  opacity: 0,
  duration: 0.45,
  stagger: 0.12
});

// FAQ Section CTA Animation Start
let ctaTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".faq-section .cta-section",
    start: "top 85%",
    end: "bottom 60%",
    toggleActions: "restart none restart none",
  }
});

ctaTl.from(".faq-section .cta-box", {
  scale: 1.06,
  opacity: 0,
  duration: 0.6,
  ease: "power3.out"
})
.from(".faq-section .cta-section .faq-animate", {
  y: 14,
  opacity: 0,
  duration: 0.5,
  stagger: 0.1,
  ease: "power3.out"
});
// FAQ Section CTA Animation Start

// FAQ Section Inner Shapes iamges Infininte Animation
gsap.to(".faq-section .faq-left-vertical-img", {
  y: -18,
  duration: 3.5,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});

gsap.to(".faq-section .faq-left-round-shape", {
  y: -20,
  duration: 3.2,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});

gsap.to(".faq-section .faq-right-shape-img", {
  y: -55,
  duration: 3.6,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});
// __________ FAQ Section Animation End __________


// __________ Footer Animation Start __________
gsap.from(".footer-animate", {
  scrollTrigger: {
    trigger: "footer",
    start: "top 90%",
    toggleActions: "restart none restart none",
  },
  y: 20,
  opacity: 0,
  duration: 0.6,
  stagger: 0.12,
  ease: "power3.out"
});
// __________ Footer Animation End __________

});