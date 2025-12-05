function Page1Animation() {
  let tl = gsap.timeline();

  tl.from("nav h1, .part2 h4, .part2 button", {
    y: -20,
    duration: 1,
    delay: 0.6,
    opacity: 0,
    stagger: 0.11,
  });

  tl.from(".center-part1 h1, .center-part1 p, .center-part1 button", {
    x: -300,
    duration: 0.5,
    opacity: 0,
    stagger: 0.2,
  });
  tl.from(
    ".center-part2 img",
    {
      opacity: 0,
      duration: 1,
      scale:.9,
    },
    "-=.9"
  );

  gsap.from(".scrollingbar img", {
    y: 30,
    duration: 0.5,
    opacity: 0,
    stagger: 0.2,
    delay: 0.6,
  });
}
Page1Animation()

function Page2Animation() {
  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".service-sec",
      scroller: "body",
      scrub: 1.5,
    },
  });

  tl2.from(".service-sec", {
    x: -80,
    duration: 1,
    opacity: 0,
  });

  tl2.from(
    ".right-1",
    {
      x: -200,
      duration: 1,
    },
    "Step1"
  );

  tl2.from(
    ".left-2",
    {
      x: 200,
      duration: 1,
    },
    "Step1"
  );

  tl2.from(
    ".right-3",
    {
      x: -200,
      duration: 1,
    },
    "Step2"
  );

  tl2.from(
    ".left-4",
    {
      x: 200,
      duration: 1,
    },
    "Step2"
  );
}
Page2Animation()

