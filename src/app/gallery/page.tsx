"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Gallery",
          id: "/gallery",
        },
        {
          name: "Reserve",
          id: "/reservations",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Crunch Club"
    />
  </div>

  <div id="gallery-body" data-section="gallery-body">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Modern Interior",
          description: "Bright and airy dining room.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fresh-tuna-salad-white-bowl_1203-7388.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-fresh-sandwich_23-2148590162.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/green-smoothie-glass_114579-8751.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-bowl-with-salad_1220-193.jpg?_wi=3",
          imageAlt: "healthy bowl salad fresh",
        },
        {
          title: "Premium Ingredients",
          description: "Fresh produce sourcing.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/vegan-burgers-with-beans-vegetables_661915-283.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll-with-tuna-corn-salad_1339-6840.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/view-vegetables-arrangement_23-2149271092.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/copy-space-fresh-sandwich-table_23-2148454830.jpg?_wi=3",
          imageAlt: "healthy bowl salad fresh",
        },
      ]}
      title="Restaurant Atmosphere"
      description="A glimpse into our fresh space in Senayan."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      title="What Guests Say"
      description="Real feedback from our regular customers."
      testimonials={[
        {
          id: "t1",
          title: "Incredible!",
          quote: "The atmosphere here is unmatched. It feels fresh the moment you walk in.",
          name: "Dinda",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/ecstatic-caucasian-girl-sitting-cafe-eating-salad-blithesome-woman-enjoying-fresh-vegetables_197531-17191.jpg",
        },
        {
          id: "t2",
          title: "My go-to lunch spot",
          quote: "Consistency is key, and Crunch Club delivers every time.",
          name: "Budi",
          role: "Consultant",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-businessman-using-laptop-lunch-break_637285-8692.jpg",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Crunch Club"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Menu",
              href: "/menu",
            },
            {
              label: "Reservations",
              href: "/reservations",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "About",
              href: "/about",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
