import SocialButton from "./social-button";
import Gallery from "./social-gallery";
import { BackgroundRippleEffect } from "./ui/background-ripple-effect";
import { ContainerScroll } from "./ui/container-scroll-animation";

import profilePic from "../assets/profile-pic.png";
import studycase1 from "../assets/studycase-1.png";
import studycase2 from "../assets/studycase-2.png";
import studycase3 from "../assets/studycase-3.png";

const scrollSections = [
  {
    reverse: false,
    images: [studycase1],
    button: {
      label: "View Case Study",
      href: "https://www.figma.com/proto/UVRrsGHdWXrGVO82p9NmA8/Udayana-Web-Design-Competition---Designbyets?page-id=1290%3A4752&node-id=1290-4753&node-type=canvas&viewport=450%2C617%2C0.11&t=JrFwbwAd4BVUBZWo-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1290%3A4753",
      icon: "pen-Line",
    },
  },
  {
    reverse: true,
    images: [studycase2],
    button: {
      label: "View Case Study",
      href: "https://www.figma.com/proto/bOwP6QoJ0eqA7JbLlExshD/Bitcoin_Reveal_Invfest-x-ISF-2023?page-id=527%3A2&node-id=1439-2035&node-type=frame&viewport=249%2C346%2C0.02&t=FwfoDvN3HwcPBVQk-1&scaling=contain&content-scaling=fixed&starting-point-node-id=1439%3A2035&show-proto-sidebar=1",
      icon: "penLine",
    },
  },
  {
    reverse: false,
    images: [studycase3],
    button: {
      label: "View Case Study",
      href: "https://medium.com/@fatihmzk07/how-i-designed-a-feature-for-that-helps-reduce-food-waste-problem-a-ui-ux-case-study-b7a811706656",
      icon: "penLine",
    },
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* RIPPLE BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <BackgroundRippleEffect />
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col gap-24">

          {/* PROFILE */}
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={profilePic}
                alt="avatar"
                className="w-14 h-14 rounded-full border border-gray-600"
              />
              <div>
                <h1 className="text-lg font-semibold">Fatih Muzakki</h1>
                <p className="text-sm text-gray-400">
                  fatihmzk07@gmail.com
                </p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed">
            Hi, I'm Fatih, hailing from Depok. Im a self-motivated design with 2 years of dedicated learning.
            Specializes in crafting seamless web and mobile experiences that blend stunning visuals with effortless functionality, empower users to achieve their goals efficiently and enjoyable
            </p>

            <div className="flex flex-wrap gap-3">
              <SocialButton label="Instagram" href="https://www.instagram.com/fatihmuzakkii/" icon="instagram" />
              <SocialButton label="LinkedIn" href="https://linkedin.com/in/fatihmuzakki" icon="linkedin" />
              <SocialButton label="Medium" href="https://medium.com/@fatihmzk07" icon="medium" />
              <SocialButton label="Dribbble" href="https://dribbble.com/Fatihmuzakkii" icon="dribbble" />
            </div>
          </div>

          {/* STATIC GALLERY */}
          <Gallery />

          {/* CONTAINER SCROLL SECTIONS */}
          <section className="space-y-8">
            {scrollSections.map((section, idx) => (
              <div key={idx} className="space-y-0">
                {/* SCROLL */}
                <ContainerScroll reverse={section.reverse}>
                  <div className="flex gap-8">
                    {section.images.map((img, i) => (
                      <div
                        key={i}
                        className="flex justify-center mt-1"
                      >
                        <img
                          src={img}
                          alt=""
                          className="max-w-full max-h-full object-contain rounded-2xl shadow-xl"
                        />
                      </div>
                    ))}
                  </div>
                </ContainerScroll>

                {/* BUTTON */}
                {section.button && (
                  <div className="flex justify-center -mt-24">
                    <SocialButton
                      label={section.button.label}
                      href={section.button.href}
                      icon={section.button.icon}
                    />
                  </div>
                )}
              </div>
            ))}
          </section>


        </div>
      </div>
    </section>
  );
}
