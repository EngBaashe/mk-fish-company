'use client';

import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Shield,
  ShieldCheck,
  CheckCircle,
  Leaf,
  Heart,
  Users,
  Clock,
  Eye,
  Thermometer,
  TestTube,
  Truck,
  Globe,
  Star,
  FileCheck,
  Target,
  Lock,
  BarChart3,
  Microscope,
  Download,
  Phone,
  Mail
} from 'lucide-react';

export default function Quality() {
  const certifications = [
    {
      name: "Marine Stewardship Council (MSC)",
      description: "Certified for sustainable fishing practices",
      icon: <Globe className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "FDA Approved Facility",
      description: "FDA registered and inspected processing facility",
      icon: <Shield className="w-8 h-8" />,
      color: "from-emerald-500 to-teal-500"
    },
    {
      name: "HACCP Certified",
      description: "Hazard Analysis Critical Control Point certified",
      icon: <ShieldCheck className="w-8 h-8" />,
      color: "from-amber-500 to-orange-500"
    },
    {
      name: "ISO 22000:2018",
      description: "International food safety management system",
      icon: <Award className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Safe Quality Food (SQF)",
      description: "Highest level of food safety certification",
      icon: <CheckCircle className="w-8 h-8" />,
      color: "from-red-500 to-rose-500"
    },
    {
      name: "Organic Certified",
      description: "Certified organic processing methods",
      icon: <Leaf className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    },
  ];

  const qualityStages = [
    {
      stage: "Sourcing",
      description: "Sustainable partner selection",
      checks: ["Fishery audits", "Catch method verification", "Traceability"],
      icon: <Target className="w-6 h-6" />,
      color: "blue"
    },
    {
      stage: "Inspection",
      description: "Quality control at arrival",
      checks: ["Temperature checks", "Visual inspection", "Organoleptic testing"],
      icon: <Eye className="w-6 h-6" />,
      color: "emerald"
    },
    {
      stage: "Processing",
      description: "Sanitary processing",
      checks: ["HACCP protocols", "Equipment sanitation", "Time controls"],
      icon: <TestTube className="w-6 h-6" />,
      color: "amber"
    },
    {
      stage: "Packaging",
      description: "Safe packaging methods",
      checks: ["Vacuum sealing", "Temperature control", "Label accuracy"],
      icon: <FileCheck className="w-6 h-6" />,
      color: "purple"
    },
    {
      stage: "Storage",
      description: "Temperature-controlled storage",
      checks: ["-18°C storage", "Regular monitoring", "Stock rotation"],
      icon: <Thermometer className="w-6 h-6" />,
      color: "cyan"
    },
    {
      stage: "Delivery",
      description: "Controlled logistics",
      checks: ["GPS tracking", "Temperature monitoring", "Fast delivery"],
      icon: <Truck className="w-6 h-6" />,
      color: "indigo"
    },
  ];

  const testingMetrics = [
    { metric: "Shelf Life", value: "99.8%", description: "Products meeting freshness standards", icon: <Clock className="w-5 h-5" /> },
    { metric: "Quality Score", value: "9.7/10", description: "Average customer quality rating", icon: <Star className="w-5 h-5" /> },
    { metric: "Microbial Safety", value: "100%", description: "Passing microbial testing", icon: <Microscope className="w-5 h-5" /> },
    { metric: "Temperature Control", value: "99.9%", description: "Proper temperature maintenance", icon: <Thermometer className="w-5 h-5" /> },
  ];

  const sustainabilityPractices = [
    {
      practice: "Bycatch Reduction",
      description: "Using selective fishing gear to minimize bycatch",
      impact: "90% reduction in non-target species catch"
    },
    {
      practice: "Seasonal Harvesting",
      description: "Following natural breeding cycles for sustainable harvest",
      impact: "Supports population recovery and ecosystem balance"
    },
    {
      practice: "Energy Efficient Processing",
      description: "Using renewable energy and efficient systems",
      impact: "40% reduction in carbon footprint"
    },
    {
      practice: "Packaging Innovation",
      description: "Using biodegradable and recyclable packaging",
      impact: "75% reduction in plastic waste"
    },
  ];

  const qualityReports = [
    { title: "Quarterly Quality Report Q4 2024", date: "Jan 15, 2025", size: "2.4 MB", type: "PDF" },
    { title: "Annual Sustainability Report 2024", date: "Dec 20, 2024", size: "5.1 MB", type: "PDF" },
    { title: "FDA Inspection Results", date: "Nov 30, 2024", size: "1.8 MB", type: "PDF" },
    { title: "Traceability System Documentation", date: "Oct 15, 2024", size: "3.2 MB", type: "PDF" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Award className="w-5 h-5" />
                <span className="text-sm font-semibold">Our Commitment to Excellence</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Quality That
                <span className="block text-transparent bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text">
                  Never Compromises
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
                At MK Fish Company, quality isn&apos;t just a standard—it&apos;s our promise. 
                Every product undergoes 46 quality checks from ocean to table.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">46</div>
                  <div className="text-blue-200 text-sm">Quality Checks</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <div className="text-blue-200 text-sm">Traceability</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">0</div>
                  <div className="text-blue-200 text-sm">Quality Incidents</div>
                </div>
              </div>
            </div>

            {/* Quality Seal */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20 text-center">
                <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mx-auto mb-8">
                  <Shield className="w-16 h-16 text-white" />
                </div>
                <div className="text-white">
                  <div className="text-2xl font-bold mb-2">Certified Excellence</div>
                  <p className="text-blue-100">ISO 22000, HACCP, MSC Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Certifications</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-recognized certifications that validate our commitment to 
              quality, safety, and sustainability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${cert.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {cert.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{cert.name}</h3>
                <p className="text-gray-600 mb-6">{cert.description}</p>
                <div className="flex items-center text-sm text-blue-600 font-medium">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Certified Since 2018
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Quality Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A rigorous 6-stage quality assurance process ensures excellence at every step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityStages.map((stage, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`inline-flex p-3 rounded-lg bg-${stage.color}-100 text-${stage.color}-600 mb-6`}>
                    {stage.icon}
                  </div>
                  <div className="flex items-center mb-4">
                    <div className={`w-8 h-8 bg-${stage.color}-500 text-white rounded-full flex items-center justify-center font-bold mr-3`}>
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{stage.stage}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{stage.description}</p>
                  <ul className="space-y-3">
                    {stage.checks.map((check, checkIndex) => (
                      <li key={checkIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {index < qualityStages.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-gray-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testing & Metrics */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Quality <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Metrics</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent data-driven quality assurance backed by continuous testing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {testingMetrics.map((metric, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="inline-flex p-3 rounded-lg bg-blue-100 text-blue-600 mb-4">
                  {metric.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{metric.value}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{metric.metric}</div>
                <p className="text-gray-600 text-sm">{metric.description}</p>
              </div>
            ))}
          </div>

          {/* Lab Testing */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  Advanced Laboratory Testing
                </h3>
                <p className="text-gray-600 mb-8">
                  Our in-house laboratory conducts comprehensive testing including 
                  microbial analysis, heavy metal screening, and nutritional profiling 
                  to ensure every product meets our stringent standards.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Microscope className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="text-gray-700">Microbial Analysis</span>
                  </div>
                  <div className="flex items-center">
                    <TestTube className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="text-gray-700">Chemical Screening</span>
                  </div>
                  <div className="flex items-center">
                    <BarChart3 className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="text-gray-700">Nutritional Profiling</span>
                  </div>
                  <div className="flex items-center">
                    <Eye className="w-5 h-5 text-blue-500 mr-2" />
                    <span className="text-gray-700">Organoleptic Testing</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl blur-xl"></div>
                <div className="relative bg-white rounded-xl p-8 shadow-lg">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
                    <div className="text-lg font-semibold text-gray-900 mb-4">Quality Monitoring</div>
                    <p className="text-gray-600">Real-time temperature and quality monitoring throughout our supply chain.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 bg-gradient-to-b from-white to-emerald-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sustainable <span className="text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">Practices</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quality extends beyond our products to our commitment to environmental stewardship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {sustainabilityPractices.map((practice, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start mb-6">
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg mr-4">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{practice.practice}</h3>
                    <p className="text-gray-600">{practice.description}</p>
                  </div>
                </div>
                <div className="bg-emerald-50 rounded-lg p-4">
                  <div className="text-sm font-semibold text-emerald-700 mb-1">Impact</div>
                  <p className="text-emerald-800">{practice.impact}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">75%</div>
                <div className="text-emerald-100">Reduced Carbon Footprint</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-emerald-100">Traceable Supply Chain</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">90%</div>
                <div className="text-emerald-100">Less Plastic Waste</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation & Reports */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Quality <span className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">Documentation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent access to our quality reports and certifications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {qualityReports.map((report, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {report.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{report.date}</span>
                  <span>{report.size}</span>
                </div>
                <button className="w-full mt-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-colors flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            ))}
          </div>

          {/* Contact Quality Team */}
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-900 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Have Questions About Our Quality?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Our quality assurance team is available to answer any questions 
              about our standards, testing procedures, or certifications.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="mailto:quality@mkfishcompany.com"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-900 rounded-xl hover:from-amber-500 hover:to-orange-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <Mail className="mr-3" />
                Email Quality Team
                <CheckCircle className="ml-3 group-hover:translate-x-2 transition-transform" />
              </a>
              <a
                href="tel:+15551234567"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                <Phone className="mr-3" />
                Call Quality Manager
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}