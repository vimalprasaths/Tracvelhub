import React from 'react'
import { MapPin, Phone, Star, Shield, Clock, Users, Globe, Heart } from 'lucide-react'

const highlights = [
  {
    icon: <Globe size={24} className="text-white" />,
    title: "Travel Guide",
    text: "Detailed guidance for planning destinations, stays, and local experiences.",
  },
  {
    icon: <Heart size={24} className="text-white" />,
    title: "Custom Packages",
    text: "Flexible itineraries for solo, family, and group travel with better control.",
  },
  {
    icon: <Phone size={24} className="text-white" />,
    title: "24/7 Support",
    text: "Quick travel assistance from booking time through your return journey.",
  },
]

const services = [
  {
    icon: <MapPin size={22} className="text-[#1bbc9b]" />,
    title: "Destination Planning",
    text: "We handpick the best destinations based on your interests, season, and budget — whether it's a coastal retreat or mountain adventure.",
  },
  {
    icon: <Shield size={22} className="text-[#1bbc9b]" />,
    title: "Travel Insurance",
    text: "Travel with confidence. Our insurance options cover cancellations, medical emergencies, and lost baggage so nothing slows you down.",
  },
  {
    icon: <Clock size={22} className="text-[#1bbc9b]" />,
    title: "Fast Booking",
    text: "Book flights, hotels, and experiences in minutes. Our streamlined process saves you time so you can focus on the adventure ahead.",
  },
  {
    icon: <Users size={22} className="text-[#1bbc9b]" />,
    title: "Group Travel",
    text: "Planning a trip with family or colleagues? We coordinate group logistics, accommodation, and activities to keep everyone happy.",
  },
  {
    icon: <Star size={22} className="text-[#1bbc9b]" />,
    title: "Luxury Experiences",
    text: "Upgrade your journey with curated luxury stays, private tours, fine dining reservations, and VIP transfers at top destinations.",
  },
  {
    icon: <Globe size={22} className="text-[#1bbc9b]" />,
    title: "Visa Assistance",
    text: "Navigating visa requirements can be stressful. Our team handles documentation, applications, and follow-ups on your behalf.",
  },
]

const faqs = [
  {
    q: "How do I book a tour package?",
    a: "Simply browse our tours, select your preferred destination and dates, fill in the booking form, and our team will confirm within 24 hours.",
  },
  {
    q: "Can I customize my itinerary?",
    a: "Absolutely. All our packages are fully customizable — you can adjust the duration, activities, accommodation level, and group size.",
  },
  {
    q: "What is your cancellation policy?",
    a: "We offer free cancellation up to 7 days before departure. Cancellations within 7 days may incur a partial fee depending on the package.",
  },
  {
    q: "Do you offer travel insurance?",
    a: "Yes. We partner with leading insurance providers to offer comprehensive travel protection for all our packages.",
  },
]

const stats = [
  { value: "10k+", label: "Happy Travelers" },
  { value: "178", label: "Destinations" },
  { value: "4.9", label: "Average Rating" },
  { value: "125", label: "Expert Guides" },
]

export default function Pages() {
  return (
    <>
      {/* Hero Strip */}
      <section className="bg-[#021713] py-16 sm:py-24 text-center px-4">
        <p className="font-['Caveat'] text-[#1bbc9b] text-[26px] sm:text-[32px] font-semibold">
          Everything You Need
        </p>
        <h1 className="font-['Geologica'] text-white text-[32px] sm:text-[52px] font-bold mt-2 leading-tight">
          Travel Services Built <br className="hidden sm:block" /> For Every Explorer
        </h1>
        <p className="text-white/60 mt-4 text-sm sm:text-lg max-w-2xl mx-auto">
          From planning your first trip to booking your hundredth — we have the tools,
          guides, and support to make every journey unforgettable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button className="bg-[#1bbc9b] text-white px-8 h-13 rounded-full font-['Roboto'] font-semibold hover:bg-teal-400 transition duration-300">
            Explore Tours
          </button>
          <button className="border border-white/30 text-white px-8 h-13 rounded-full font-['Roboto'] hover:bg-white/10 transition duration-300">
            Contact Us
          </button>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1bbc9b]">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-['Geologica'] text-white text-[32px] sm:text-[40px] font-bold">{s.value}</p>
              <p className="text-white/80 font-['Roboto'] text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-['Caveat'] text-[#1bbc9b] text-[26px] sm:text-[30px] font-semibold">What We Offer</p>
          <h2 className="font-['Geologica'] text-[28px] sm:text-[40px] font-bold mt-2">
            More Travel Services
          </h2>
          <p className="text-gray-500 mt-4 text-sm sm:text-[18px]">
            Explore flexible options designed to make every journey easy, clear, and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          {highlights.map((item) => (
            <article key={item.title} className="bg-[#021713] rounded-3xl p-8 text-center hover:shadow-xl transition duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-[#1bbc9b] rounded-2xl flex items-center justify-center mx-auto">
                {item.icon}
              </div>
              <h3 className="font-['Geologica'] text-white text-[20px] font-semibold mt-5">{item.title}</h3>
              <p className="text-white/60 font-['Roboto'] mt-3 leading-7 text-[15px]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* All Services Grid */}
      <section className="bg-gray-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="font-['Caveat'] text-[#1bbc9b] text-[26px] sm:text-[30px] font-semibold">All Services</p>
            <h2 className="font-['Geologica'] text-[28px] sm:text-[40px] font-bold mt-2">
              How We Help You Travel Better
            </h2>
            <p className="text-gray-500 mt-4 text-sm sm:text-[18px]">
              Every service is designed with one goal — to make your travel experience seamless from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <article key={s.title} className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-[#1bbc9b]/10 rounded-xl flex items-center justify-center">
                  {s.icon}
                </div>
                <h3 className="font-['Geologica'] text-[18px] font-semibold mt-5">{s.title}</h3>
                <p className="font-['Roboto'] text-gray-500 mt-3 leading-7 text-[15px]">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <p className="font-['Caveat'] text-[#1bbc9b] text-[26px] sm:text-[30px] font-semibold">Got Questions?</p>
          <h2 className="font-['Geologica'] text-[28px] sm:text-[40px] font-bold mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 mt-4 text-sm sm:text-[18px]">
            Everything you need to know before you pack your bags.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-gray-100 rounded-2xl p-6 sm:p-8">
              <h4 className="font-['Geologica'] text-[17px] sm:text-[19px] font-semibold text-gray-800">
                {faq.q}
              </h4>
              <p className="font-['Roboto'] text-gray-500 mt-3 leading-7 text-[14px] sm:text-[15px]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-4 sm:mx-auto max-w-[1100px] mb-16 bg-[#021713] rounded-3xl px-8 sm:px-16 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h3 className="font-['Geologica'] text-white text-[26px] sm:text-[32px] font-bold leading-tight">
            Ready to start your <br />
            <span className="text-[#1bbc9b]">next adventure?</span>
          </h3>
          <p className="font-['Roboto'] text-white/60 mt-3 text-[15px] sm:text-[16px]">
            Join thousands of happy travelers and book your dream trip today.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
          <button className="bg-[#1bbc9b] text-white px-10 h-14 rounded-full font-['Roboto'] font-semibold hover:bg-teal-400 transition duration-300">
            Start Booking
          </button>
          <button className="border border-white/30 text-white px-10 h-14 rounded-full font-['Roboto'] hover:bg-white/10 transition duration-300">
            Learn More
          </button>
        </div>
      </section>
    </>
  )
}