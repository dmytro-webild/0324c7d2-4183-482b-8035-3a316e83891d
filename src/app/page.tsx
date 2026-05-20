"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Sparkles, Users, Zap } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "plain",
      }}
      title="Freshness Without Compromise."
      description="Experience the premium, healthy taste of Crunch Club. Handcrafted sandwiches, artisanal burgers, and revitalizing juices, right in the heart of Senayan."
      buttons={[
        {
          text: "View Our Menu",
          href: "/menu",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-bowl-with-salad_1220-193.jpg?_wi=1",
          imageAlt: "Healthy Salad Bowl",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/copy-space-fresh-sandwich-table_23-2148454830.jpg?_wi=1",
          imageAlt: "Artisan Sandwich",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-organic-raspberry-smoothie-recipe_53876-105974.jpg",
          imageAlt: "Fresh Green Juice",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-burger-tasty-with-vegetables-meat-inside-round-plate_140725-11602.jpg",
          imageAlt: "Healthy Gourmet Burger",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll_1339-7763.jpg",
          imageAlt: "Healthy Fresh Wraps",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-fish-meal_23-2148494084.jpg",
          imageAlt: "Snack Platter",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Premium Ingredients",
          description: "Sourced daily from local farmers for peak freshness.",
          bentoComponent: "reveal-icon",
          icon: Sparkles,
          imageSrc: "http://img.b2bpic.net/free-photo/adult-enjoying-cocktail_52683-107593.jpg",
          imageAlt: "happy parent portrait dining",
        },
        {
          title: "Athletic Focus",
          description: "Perfect macronutrient balance for peak performance.",
          bentoComponent: "reveal-icon",
          icon: Zap,
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-bowl-with-salad_1220-193.jpg?_wi=2",
          imageAlt: "happy parent portrait dining",
        },
        {
          title: "Family Friendly",
          description: "Healthy options that the whole family will love.",
          bentoComponent: "reveal-icon",
          icon: Users,
          imageSrc: "http://img.b2bpic.net/free-photo/copy-space-fresh-sandwich-table_23-2148454830.jpg?_wi=2",
          imageAlt: "happy parent portrait dining",
        },
      ]}
      title="Why Crunch Club?"
      description="We are dedicated to fueling your active lifestyle with clean, whole foods."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The best healthy meal I've had in Jakarta! Energizing, fresh, and perfectly balanced."
      rating={5}
      author="Sarah Wijaya"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-woman-with-pear-grapefruit-hands-modern-kitchen-fruit-choice_169016-70075.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-sprinkles-sliced-veggies-into-colander-close-view-salad-detail_169016-71088.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-looking-bell-pepper-healthy-food-lifestyle-veggie-focus_169016-71068.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-pretty-smiling-woman-sporty-top-leggings-holding-apple-hand-dreamily-looking-camera-while-spending-time-outdoor-isolated_574295-886.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-man-posing-studio_613910-9590.jpg",
          alt: "Customer 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Trusted by Jakarta's Active Community"
      description="We are proud to serve healthy meals to thousands of local professionals and athletes."
      names={[
        "Healthy Living Daily",
        "Jakarta Fitness Council",
        "Senayan Business Hub",
        "Organic Food Alliance",
        "The Wellness Collective",
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      title="Frequently Asked Questions"
      description="Everything you need to know about dining at Crunch Club."
      imageSrc="http://img.b2bpic.net/free-photo/cookbook-kitchen_1101-150.jpg"
      mediaAnimation="slide-up"
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "f1",
          title: "Do you offer vegan options?",
          content: "Yes, we have a dedicated section on our menu for plant-based and vegan dishes.",
        },
        {
          id: "f2",
          title: "Is your restaurant family friendly?",
          content: "Absolutely! We provide high chairs and a kid-friendly menu featuring healthy snacks.",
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
