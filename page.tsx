"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import Image from "next/image";
import {
  Target,
  Lightbulb,
  Users,
  Award,
  ShieldCheck,
  Leaf,
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Integrity",
      desc: "Highest ethical standards in all consulting practices and data analysis.",
      icon: ShieldCheck,
    },
    {
      title: "Innovation",
      desc: "Leveraging cutting-edge technology like GIS and AI for environmental modeling.",
      icon: Lightbulb,
    },
    {
      title: "Sustainability",
      desc: "Committed to long-term ecological balance and economic viability.",
      icon: Leaf,
    },
    {
      title: "Client-Centric",
      desc: "Tailored solutions addressing specific industry challenges and goals.",
      icon: Users,
    },
    {
      title: "Excellence",
      desc: "Rigorous quality control and adherence to global standards.",
      icon: Award,
    },
    {
      title: "Impact",
      desc: "Measurable positive outcomes for the environment and society.",
      icon: Target,
    },
  ];

  return (
    <div className="pt-0 pb-10">
      {/* Page Header */}
      <section className="bg-corporate-blue py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-bhuveda-green via-transparent to-transparent"></div>

        <AnimatedSection className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Bhuveda Green Tech
          </h1>
          <p className="text-xl text-gray-300">
            Pioneering sustainable solutions for a resilient tomorrow.
          </p>
        </AnimatedSection>
      </section>

      {/* Intro & Story */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-corporate-blue mb-6">
              About Us
            </h2>

            <div className="space-y-4 text-lg text-gray-600 leading-relaxed text-justify">
              <p>
              Bhuveda Greentech Pvt. Ltd. is a multidisciplinary consultancy specializing in water resources, environmental management, geospatial technologies, and climate resilience. We deliver science-based, data-driven solutions integrating hydrogeology, environmental engineering, and GIS & remote sensing for sustainable planning and implementation.Our expertise includes groundwater systems, wastewater treatment and reuse, environmental assessment, watershed management, and nature-based solutions, supported by advanced tools such as numerical modelling, geophysical investigations, and spatial analytics.
              </p>

              <p>
                We also provide ESG advisory, carbon footprint assessment, and climate risk analysis, enabling clients to achieve regulatory compliance and transition toward sustainable, resource-efficient, and low-carbon systems.
              </p>

              <p>
                Committed to innovation and technical excellence, we deliver scalable, resilient, and water-positive solutions aligned with the best global practices.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Image
              src="/about.jpg"
              alt="About Us"
              width={600}
              height={400}
              className="rounded-2xl w-full object-cover"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <AnimatedSection className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-corporate-blue-light" />
              </div>

              <h3 className="text-2xl font-bold text-corporate-blue mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 text-lg leading-relaxed text-justify">
               To deliver integrated, science-driven solutions across water resources, environmental systems, geospatial technologies, and disaster risk management, enabling sustainable and resilient development. We aim to optimize natural resource management through advanced hydrogeology, environmental engineering, and GIS-based analytics, supported by data-driven modelling, monitoring, and risk assessment frameworks. Our mission is to implement resource-efficient, climate-resilient, and water-positive solutions that ensure regulatory compliance, enhance ecosystem services, and generate long-term environmental and socio-economic value in alignment with global best practices.
              </p>
            </AnimatedSection>

            <AnimatedSection
              delay={0.2}
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-bhuveda-green" />
              </div>

              <h3 className="text-2xl font-bold text-corporate-blue mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 text-lg leading-relaxed text-justify">
                To be a globally recognized leader in integrated water, environmental, and geospatial consultancy, delivering innovative, technology-driven, and sustainable solutions. We envision advancing a holistic approach to natural resource management that integrates water systems, ecosystems, and climate resilience through cutting-edge tools such as GIS, remote sensing, and data analytics. Our goal is to create future-ready, low-impact, and resource-efficient systems that support sustainable development, environmental security, and long-term socio-economic growth in alignment with global standards.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-corporate-blue mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The guiding principles that define our culture and drive our
              success.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1}>
              <div className="p-8 border border-gray-100 rounded-xl bg-white hover:shadow-lg transition-shadow">
                <val.icon className="w-10 h-10 text-bhuveda-green mb-6" />
                <h4 className="text-xl font-bold text-corporate-blue mb-3">
                  {val.title}
                </h4>
                <p className="text-gray-600">{val.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

 return (
  <div>

    {/* Previous Sections Above */}

    {/* Certificates Section */}
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
d
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-corporate-blue mb-6">
            Our Certifications
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Our certifications reflect our commitment to quality,
            sustainability, compliance, and environmental excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
            <img
  src="/certificates/iso-9001.jpg"
  alt="ISO 9001 Certificate"
  className="w-full h-auto rounded-xl shadow-md cursor-pointer hover:scale-105 transition duration-300"
/>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden">
            <img
  src="/certificates/iso-14001.jpg"
  alt="ISO 14001 Certificate"
  className="w-full h-auto rounded-xl shadow-md cursor-pointer hover:scale-105 transition duration-300"
/>
          </div>

        </div>
      </div>
    </section>

  </div>
)

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 p-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Award className="w-7 h-7 text-blue-700" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">
                    ISO 9001:2015
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Quality Management System certification for Technical
                    Consultancy, Environmental Consultancy, Sustainability,
                    Hydrogeology, and other consultancy services.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 p-8">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <Leaf className="w-7 h-7 text-emerald-700" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">
                    ISO 14001:2015
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Environmental Management System certification for Technical
                    Consultancy, Environmental Consultancy, Sustainability,
                    Hydrogeology, and other consultancy services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}
