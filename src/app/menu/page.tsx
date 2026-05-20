"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';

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

  <div id="menu-body" data-section="menu-body">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Grilled Chicken Salad",
          price: "IDR 85,000",
          imageSrc: "http://img.b2bpic.net/free-photo/salmon-salad-with-vegetables-plate_140725-380.jpg",
        },
        {
          id: "2",
          name: "Turkey Avocado Wrap",
          price: "IDR 75,000",
          imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll_1339-4107.jpg",
        },
        {
          id: "3",
          name: "Superfood Juice",
          price: "IDR 45,000",
          imageSrc: "http://img.b2bpic.net/free-photo/green-smoothie-glass_114579-8739.jpg",
        },
        {
          id: "4",
          name: "Quinoa Burger",
          price: "IDR 95,000",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-burger-composition_23-2148868215.jpg",
        },
        {
          id: "5",
          name: "Caesar Wrap",
          price: "IDR 70,000",
          imageSrc: "http://img.b2bpic.net/free-photo/burritos-wraps-with-chicken-vegetables-chicken-burrito-mexican-food_2829-6975.jpg",
        },
        {
          id: "6",
          name: "Fresh Berry Smoothie",
          price: "IDR 50,000",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-sandwiches-with-cucumber-greens_23-2148893626.jpg",
        },
      ]}
      title="Our Menu"
      description="Handcrafted, fresh, and delicious."
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Latest News"
      description="Stay updated with our seasonal menu additions and news."
      blogs={[
        {
          id: "b1",
          category: "Trends",
          title: "The Rise of Superfood Bowls",
          excerpt: "Exploring why nutrient-dense bowls are replacing standard fast food lunch options.",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-fresh-poke-bowl-with-avocado-quinoa-vegetables-top-view_1220-7004.jpg",
          authorName: "Chef Ana",
          authorAvatar: "http://img.b2bpic.net/free-photo/dreaming-woman-eating-healthy-food-sitting-beautiful-interior_231208-6345.jpg",
          date: "Oct 12, 2024",
        },
        {
          id: "b2",
          category: "Health",
          title: "Benefits of Juicing",
          excerpt: "Understanding how our cold-pressed green juices support daily energy levels.",
          imageSrc: "http://img.b2bpic.net/free-photo/green-smoothie_1098-19886.jpg",
          authorName: "Nutritionist Ben",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-smiling-man-posing-studio_613910-9590.jpg",
          date: "Oct 05, 2024",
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
