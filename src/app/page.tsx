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
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="medium"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "hero" },
              { name: "Company", id: "about" },
              { name: "Stats", id: "metrics" },
              { name: "Services", id: "features" },
              { name: "Contact", id: "contact" }
            ]}
            brandName="UTlogistics"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardCarousel
            title="UTlogistics Amazon Relay Fleet"
            description="Driving efficiency through precision Amazon Relay logistics. We specialize in operational scale and performance reliability."
            background={{ variant: "gradient-bars" }}
            mediaItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/transport-logistics-concept_23-2151541952.jpg", imageAlt: "logistics fleet" },
              { imageSrc: "http://img.b2bpic.net/free-photo/professional-truck-driver-with-smile-driving-truck-delivering-goods-time_342744-1322.jpg", imageAlt: "truck driver professional" },
              { imageSrc: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662977.jpg", imageAlt: "global logistics concept" }
            ]}
            tag="Your Prime Relay Partner"
            buttons={[{ text: "Explore Statistics", href: "#metrics" }, { text: "Inquire", href: "#contact" }]}
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            title="Scalable Logistics Growth"
            description="We deliver high-volume throughput for Amazon Relay lanes, maintaining elite standards in every delivery. Our focus is long-term growth and fleet optimization."
            metrics={[
              { value: "$5M+", title: "Annual Gross" },
              { value: "65%", title: "Growth Rate" },
              { value: "120+", title: "Active Lanes" }
            ]}
            useInvertedBackground={false}
            imageSrc="http://img.b2bpic.net/free-photo/executives-preparing-warehouse-delivery_482257-75324.jpg"
          />
        </div>

        <div id="metrics" data-section="metrics">
          <MetricCardEleven
            animationType="slide-up"
            title="Company Performance Analytics"
            description="Visualizing our relay lane expansion and consistent gross revenue growth."
            metrics={[
              { id: "g1", value: "$5M", title: "Gross Revenue", description: "Consistent yearly increase", imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg" },
              { id: "g2", value: "65%", title: "Yearly Growth", description: "Rapidly expanding capacity", imageSrc: "http://img.b2bpic.net/free-photo/back-view-male-driver-holding-wheel_23-2148321792.jpg" },
              { id: "g3", value: "100%", title: "Reliability Index", description: "Perfect Amazon relay score", imageSrc: "http://img.b2bpic.net/free-photo/express-delivery-financial-technology-with-forex-trading-graph-background_53876-104207.jpg" }
            ]}
            textboxLayout="split"
            useInvertedBackground={false}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardTwelve
            animationType="slide-up"
            title="Our Capabilities"
            description="Comprehensive Amazon Relay services tailored for reliability."
            textboxLayout="split"
            useInvertedBackground={false}
            features={[
              { id: "c1", label: "01", title: "Relay Lane Expertise", items: ["High volume throughput", "Optimal routing", "Compliance focus"] },
              { id: "c2", label: "02", title: "Data Driven Ops", items: ["Growth analytics", "Utilization tracking", "Performance optimization"] },
              { id: "c3", label: "03", title: "Fleet Integrity", items: ["Maintenance schedules", "Compliance auditing", "Reliability hardware"] }
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardTwo
            title="Partner Success"
            description="Insights from our relay ecosystem partners."
            textboxLayout="split"
            useInvertedBackground={false}
            animationType="slide-up"
            testimonials={[
              { id: "t1", name: "Alex R.", role: "Ops Lead", testimonial: "UTlogistics has been instrumental to our lane throughput.", imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1074.jpg" },
              { id: "t2", name: "Jamie T.", role: "Relay Specialist", testimonial: "Impressive metrics and consistent fleet growth.", imageSrc: "http://img.b2bpic.net/free-photo/man-warehouse-working_23-2148886868.jpg" }
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSplitMedia
            title="Logistics FAQs"
            description="Questions on our relay operations and scale."
            faqsAnimation="blur-reveal"
            faqs={[{ id: "q1", title: "What makes UTlogistics grow?", content: "Focusing on data-driven lane routing and high utilization."}, { id: "q2", title: "Are you Amazon compliant?", content: "We adhere to all current Relay safety and compliance standards." }]} 
            textboxLayout="split"
            useInvertedBackground={false}
            imageSrc="http://img.b2bpic.net/free-photo/call-center-worker-office-using-ai-chatbot-answer-customer-questions-man-doing-customer_482257-135649.jpg"
          />
        </div>

        <div id="socialProof" data-section="socialProof">
          <SocialProofOne 
            names={["Amazon Relay", "FreightOps", "LogiFlow", "PrimeTransit"]} 
            title="Partner Network" 
            description="Trusted by industry leaders." 
            textboxLayout="default" 
            useInvertedBackground={false} 
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactText
            background={{ variant: "gradient-bars" }}
            text="Partner with UTlogistics to scale your supply chain."
            useInvertedBackground={false}
            buttons={[{ text: "Get In Touch", href: "mailto:info@utlogistics.com" }]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterSimple
            columns={[
              { title: "Links", items: [{ label: "Stats", href: "#metrics" }, { label: "Services", href: "#features" }] },
              { title: "Policy", items: [{ label: "Compliance", href: "#" }] }
            ]}
            bottomLeftText="© 2025 UTlogistics"
            bottomRightText="Built for Scale"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
