"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { BookOpen, Heart, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Support",
          id: "features",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="TeenWellness"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Empowering Every Teen's Mind"
      description="Navigate life's challenges with confidence. We provide professional tools and a supportive community to help you overcome anxiety and build resilience."
      imageSrc="http://img.b2bpic.net/free-photo/closeup-psychotherapist-her-patient-holding-hands-session_637285-9939.jpg"
      imageAlt="Serene teen wellness atmosphere"
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Making Real Progress"
      metrics={[
        {
          icon: Users,
          label: "Students Supported",
          value: "1,200+",
        },
        {
          icon: Heart,
          label: "Anxiety Reduction Rate",
          value: "85%",
        },
        {
          icon: BookOpen,
          label: "Skills Workshops",
          value: "50+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: 1,
          title: "Therapeutic Counseling",
          description: "One-on-one sessions with compassionate professionals who understand teen challenges.",
          imageSrc: "http://img.b2bpic.net/free-vector/green-leaves-logo_1025-507.jpg",
          imageAlt: "Therapy icon",
        },
        {
          id: 2,
          title: "Anxiety Management",
          description: "Proven evidence-based strategies to reduce stress and anxiety in daily life.",
          imageSrc: "http://img.b2bpic.net/free-vector/mental-health-logos-collection_23-2149049725.jpg",
          imageAlt: "Anxiety relief icon",
        },
        {
          id: 3,
          title: "Life Solutions",
          description: "Practical tools for conflict resolution, goal setting, and building self-confidence.",
          imageSrc: "http://img.b2bpic.net/free-vector/green-wavy-stripes_1409-8741.jpg",
          imageAlt: "Growth icon",
        },
      ]}
      title="Your Path to Wellness"
      description="Comprehensive programs tailored to help teens find their balance and thrive."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          role: "Student",
          testimonial: "This center completely changed how I deal with my anxiety. I feel heard and understood.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-holding-leaves-outdoors_23-2148647682.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Maya S.",
          role: "Student",
          testimonial: "The tools I learned here helped me manage my school stress and focus on what truly matters.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-lovely-woman-enjoying-her-day-off_1139-401.jpg",
        },
        {
          id: "3",
          name: "Jordan L.",
          role: "Student",
          testimonial: "Finding people who get what I'm going through made all the difference in my mental journey.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-teen-girl-smiling-nature_23-2148208863.jpg",
        },
        {
          id: "4",
          name: "Chloe T.",
          role: "Student",
          testimonial: "I'm more confident now than I've ever been. A truly life-saving program for my generation.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-outdoors_23-2148547562.jpg",
        },
        {
          id: "5",
          name: "Sam K.",
          role: "Student",
          testimonial: "I feel so much more in control of my emotions. The workshops are incredibly practical and fun.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-holding-leaves-outdoors_23-2148647682.jpg?_wi=2",
        },
      ]}
      title="Stories of Transformation"
      description="Hear from teens who have found their way to peace and clarity."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Is counseling confidential?",
          content: "Absolutely. Your privacy and safety are our highest priorities in every session.",
        },
        {
          id: "f2",
          title: "How do I get started?",
          content: "You can fill out the contact form below or call us to schedule an initial chat.",
        },
        {
          id: "f3",
          title: "Is there a cost for the program?",
          content: "We offer tiered support options, including sliding scale programs to ensure accessibility for every family.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about our support programs."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get In Touch"
      title="Ready to take the first step?"
      description="Reach out today to learn more about our upcoming programs or book a consultation."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-vector/pastel-gradient-blur-background_53876-117319.jpg"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Support Center",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="TeenWellness"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
