"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Company",
          id: "about",
        },
        {
          name: "Metrics",
          id: "metrics",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="RelayPro Logistics"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Reliable Amazon Relay Logistics"
      description="Driving growth through precision logistics and operational excellence. We deliver performance at every mile."
      tag="Trusted Relay Partner"
      buttons={[
        {
          text: "View Our Growth",
          href: "#metrics",
        },
        {
          text: "Get In Touch",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/transport-logistics-concept_23-2151541952.jpg",
          imageAlt: "logistics fleet amazon relay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-photovoltaics-facility-supervisor-monitoring-system-performance-tablet_482257-125805.jpg",
          imageAlt: "logistics dashboard UI analytics",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-smiling-truck-driver-with-crossed-arms-transporting-cars-market_342744-1333.jpg",
          imageAlt: "trucking highway logistics travel",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-empty-agricultural-hydroponics-greenhouse-plantation-full-with-organic-fresh-salad-farming-production-ready-customer-delivery-concept-agricultural_482257-31321.jpg",
          imageAlt: "distribution warehouse terminal aerial",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/professional-truck-driver-with-smile-driving-truck-delivering-goods-time_342744-1322.jpg",
          imageAlt: "truck driver professional steering",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662977.jpg",
          imageAlt: "global logistics network concept",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Built on Operational Excellence"
      description="We specialize in Amazon Relay logistics, ensuring consistent delivery standards and high-volume throughput. Our focus is on maximizing efficiency while maintaining strict quality metrics."
      metrics={[
        {
          value: "99.8%",
          title: "On-Time Rate",
        },
        {
          value: "150+",
          title: "Loads Monthly",
        },
        {
          value: "24/7",
          title: "Operations",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/executives-preparing-warehouse-delivery_482257-75324.jpg"
      imageAlt="logistics office team professional"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "$1.2M",
          title: "Annual Gross Revenue",
          description: "Continuous growth across all relay lanes.",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg",
        },
        {
          id: "m2",
          value: "45%",
          title: "YOY Growth",
          description: "Scaling logistics capacity efficiently.",
          imageSrc: "http://img.b2bpic.net/free-photo/back-view-male-driver-holding-wheel_23-2148321792.jpg",
        },
        {
          id: "m3",
          value: "100%",
          title: "Fleet Utilization",
          description: "Maximizing hardware availability.",
          imageSrc: "http://img.b2bpic.net/free-photo/express-delivery-financial-technology-with-forex-trading-graph-background_53876-104207.jpg",
        },
      ]}
      title="Performance at Scale"
      description="Track our progress and commitment to excellence with real-time performance indicators."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "01",
          title: "Reliable Fleet Management",
          items: [
            "Modern vehicle inventory",
            "Predictive maintenance schedules",
            "Real-time tracking capabilities",
          ],
        },
        {
          id: "f2",
          label: "02",
          title: "High-Efficiency Routing",
          items: [
            "Optimized pathing for throughput",
            "Amazon integration compliance",
            "Fuel management optimization",
          ],
        },
        {
          id: "f3",
          label: "03",
          title: "Operational Compliance",
          items: [
            "Strict relay policy adherence",
            "Comprehensive safety audits",
            "Full insurance coverage",
          ],
        },
      ]}
      title="Logistics Capabilities"
      description="Comprehensive relay services designed to support Amazon's complex supply chain requirements."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          role: "Supply Chain Director",
          testimonial: "Exceptional reliability and consistent performance. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1074.jpg",
        },
        {
          id: "t2",
          name: "Sarah Miller",
          role: "Operations Manager",
          testimonial: "Their relay execution is unmatched in the industry.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-warehouse-working_23-2148886868.jpg",
        },
        {
          id: "t3",
          name: "Robert Smith",
          role: "Fleet Coordinator",
          testimonial: "Professional, punctual, and highly efficient partners.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-business-woman-grey-wall-looking-aside_171337-7334.jpg",
        },
        {
          id: "t4",
          name: "Emily Davis",
          role: "Logistics Specialist",
          testimonial: "They have become a cornerstone of our regional logistics.",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-smiling-camera_107420-95907.jpg",
        },
        {
          id: "t5",
          name: "Michael Brown",
          role: "Warehouse Lead",
          testimonial: "Smooth coordination and great communication throughout.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessmen-office_1098-240.jpg",
        },
      ]}
      title="Trusted by Partners"
      description="Hear from those who rely on our logistics performance daily."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What relay lanes do you cover?",
          content: "We cover all regional lanes within our operating territory with full Amazon relay certification.",
        },
        {
          id: "q2",
          title: "How do you handle equipment maintenance?",
          content: "We operate a strict, preventative maintenance schedule with internal and partner support to ensure 100% uptime.",
        },
        {
          id: "q3",
          title: "Are your drivers fully compliant?",
          content: "Yes, our drivers undergo extensive training and adhere strictly to Amazon's compliance standards.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/call-center-worker-office-using-ai-chatbot-answer-customer-questions-man-doing-customer_482257-135649.jpg"
      title="Frequently Asked Questions"
      description="Answers to common questions about our relay logistics services."
      faqsAnimation="blur-reveal"
      imageAlt="logistics help desk worker"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "RelayNet",
        "AmazonOps",
        "FreightWay",
        "LogiCo",
        "CargoSync",
        "PrimeTransit",
        "SupplyHub",
      ]}
      title="Trusted Logistics Network"
      description="Collaborating with industry-leading partners to ensure excellence."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to scale your logistics operations?"
      buttons={[
        {
          text: "Contact Our Team",
          href: "mailto:info@relaypro.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Company",
              href: "#about",
            },
            {
              label: "Metrics",
              href: "#metrics",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Compliance",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Safety Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 RelayPro Logistics"
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
