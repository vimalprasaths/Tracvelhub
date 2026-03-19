import { useNavigate, Link } from "react-router-dom";
import { Briefcase, Signpost, ArrowUpRight, Plus, Star, Quote } from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

import bg from '../assets/images/tourbg.png'
import bag from "../assets/images/homeleft1.jpg";
import circle1 from "../assets/images/circle1.jpg";
import circle2 from "../assets/images/circle2.jpg";
import circle3 from "../assets/images/circle3.jpg";
import about1 from '../assets/images/about1.jpg'
import about2 from '../assets/images/about2.jpg'
import about4 from '../assets/images/about4.jpg'
import about3 from '../assets/images/about3.jpg'
import about5 from '../assets/images/about5.jpg'
import about6 from '../assets/images/about6.jpg'
import about7 from '../assets/images/about7.jpg'
import about8 from '../assets/images/about8.jpg'
import about9 from '../assets/images/about9.jpg'
import about10 from '../assets/images/about10.jpg'
import about11 from '../assets/images/about11.jpg'
import about12 from '../assets/images/about12.jpg'
import down1 from '../assets/images/aboutdown1.jpg'
import down2 from '../assets/images/aboutdown2.jpg'
import down3 from '../assets/images/aboutdown3.jpg'
import down4 from '../assets/images/aboutdown4.jpg'
import circleb from '../assets/images/aboutcicle1.jpg'
import circleb2 from '../assets/images/aboutcicle2.jpg'
import circleb3 from '../assets/images/aboutcircle3.jpg'
import circleb4 from '../assets/images/aboutcircle4.jpg'
import last1 from '../assets/images/last1.jpg'
import last2 from '../assets/images/last2.jpg'
import last3 from '../assets/images/last3.jpg'
import last4 from '../assets/images/last4.jpg'
import last5 from '../assets/images/last5.jpg'

const testimonials = [
  {
    id: 1,
    image: last1,
    name: "Sarah Mitchell",
    location: "New York, USA",
    rating: 5,
    text: "An absolutely unforgettable experience. The team handled every detail flawlessly — from the moment we landed to our last sunset on the beach. I've traveled with many companies, but none come close to this level of care.",
  },
  {
    id: 2,
    image: last2,
    name: "James Thornton",
    location: "London, UK",
    rating: 5,
    text: "Our guide was knowledgeable, warm, and genuinely passionate about sharing the culture. We discovered hidden gems we never would have found on our own. Already planning our next trip!",
  },
  {
    id: 3,
    image: last3,
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "From booking to the final day, everything was seamless. The personalized itinerary felt tailor-made just for us. Truly a world-class travel experience that exceeded every expectation.",
  },
  {
    id: 4,
    image: last4,
    name: "Carlos Mendez",
    location: "Madrid, Spain",
    rating: 4,
    text: "Exceptional service and stunning destinations. The team went above and beyond to accommodate our family's needs. Every moment was thoughtfully curated — we couldn't have asked for more.",
  },
  {
    id: 5,
    image: last5,
    name: "Aiko Yamamoto",
    location: "Tokyo, Japan",
    rating: 5,
    text: "I was skeptical at first, but this trip changed everything. The local insights, comfortable accommodations, and expert guidance made this the most memorable vacation of my life. Worth every penny.",
  },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Banner */}
      <div>
        <div className="relative w-full h-40 mt-28 md:mt-45">
          <div className="absolute inset-0 flex flex-col items-center justify-center mt-10 md:mt-42">
            <h1 className="font-[Geologica] text-[32px] md:text-[48px] font-bold text-black">About US</h1>
            <p className="mt-2 font-[Roboto] font-semibold text-[16px] md:text-[20px] text-gray-400 text-sm">
              <Link to="/" className="hover:underline hover:decoration-emerald-200">Home</Link>{" "}
              /{" "}
              <Link to="/about" className="hover:underline hover:decoration-emerald-200">About</Link>
            </p>
          </div>
        </div>
        <img src={bg} alt="tour" className="w-full h-full" />
      </div>

      {/* Why Choose Us */}
      <div className="mt-16 md:mt-30 px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 md:px-10">
          
          {/* Image */}
          <div className="relative w-full max-w-[500px]">
            <svg className="absolute -top-6 -right-6 -z-10" width="520" height="520" viewBox="0 0 520 520" fill="none">
              <rect x="10" y="10" width="500" height="500" rx="60" stroke="#4fd1c5" strokeWidth="2" strokeDasharray="6 6" />
            </svg>
            <img src={bag} className="w-full rounded-2xl object-cover" alt="travel" />
            <div className="absolute bottom-6 right-6 translate-x-1/2 translate-y-1/2 w-28 h-28 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center shadow-lg">
              <div className="w-20 h-20 md:w-28 md:h-28 bg-[#1bbc9b] rounded-full flex items-center justify-center">
                <ArrowUpRight size={32} className="text-white" />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="w-full max-w-[540px] mt-10 md:mt-0">
            <p className="font-[Caveat] text-[#1bbc9b] text-[26px] md:text-[30px]">Why we are</p>
            <h2 className="font-[Geologica] text-[32px] md:text-[48px] font-bold">Why Choose Us</h2>
            <p className="font-[Roboto] text-gray-500 text-[16px] md:text-[20px] mt-4">
              Content of a page when looking at layout the point <br />
              of using lorem the is Ipsum less
            </p>

            <div className="flex flex-col mt-10 gap-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Briefcase size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-[Geologica] text-[20px] md:text-[24px] font-semibold">Personalized Trips</h3>
                  <p className="font-[Roboto] text-gray-500 text-[15px] md:text-[16px] mt-2">
                    Content of a page when looking at layout the point of using lorem Ipsum less normal
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Signpost size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="font-[Geologica] text-[20px] md:text-[24px] font-semibold">Trusted Travel Guide</h3>
                  <p className="font-[Roboto] text-gray-500 text-[15px] md:text-[16px] mt-2">
                    Content of a page when looking at layout the point of using lorem Ipsum less normal
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10 mt-6">
                <button
                  onClick={() => navigate("/contact")}
                  className="bg-[#1bbc9b] text-white px-10 h-14 rounded-full hover:bg-black transition duration-300"
                >
                  Start Booking
                </button>
                <div className="flex items-center">
                  <img src={circle1} alt="" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white -ml-2 md:-ml-4" />
                  <img src={circle2} alt="" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white -ml-2 md:-ml-4" />
                  <img src={circle3} alt="" className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white -ml-2 md:-ml-4" />
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gray-200 flex items-center justify-center -ml-2 md:-ml-4">
                    <Plus size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Gallery */}
      <div className="mt-20 md:mt-32 text-center px-4">
        <p className="font-[Caveat] text-[#1bbc9b] text-[26px] md:text-[30px]">Our beautiful moment</p>
        <h2 className="font-[Geologica] text-[32px] md:text-[40px] font-bold mt-2">Recent Gallery</h2>
        <p className="font-[Roboto] text-gray-500 text-[16px] md:text-[18px] mt-4">
          Content of a page when looking at layout the point <br />
          of using lorem the is Ipsum less
        </p>
      </div>

      {/* Gallery Grid — 2 cols on mobile, 5 cols on desktop */}
      <div className="flex justify-center mt-10 md:mt-20 px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-6 w-full max-w-[1000px] auto-rows-[140px] md:auto-rows-[180px]">
          <div className="col-start-1 row-start-1 row-span-2"><img src={about1} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="col-start-1 row-start-3"><img src={about2} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="col-start-1 row-start-4"><img src={about4} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="col-start-2 row-start-1"><img src={about3} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="col-start-2 row-start-2"><img src={about5} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="col-start-2 row-start-3 row-span-2"><img src={about6} className="w-full h-full object-cover rounded-2xl md:rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-3 md:row-start-1 md:row-span-2"><img src={about7} className="w-full h-full object-cover rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-3 md:row-start-3 md:row-span-2 md:col-span-2"><img src={about8} className="w-full h-full object-cover rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-4 md:row-start-1"><img src={about9} className="w-full h-full object-cover rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-4 md:row-start-2"><img src={about10} className="w-full h-full object-cover rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-5 md:row-start-1 md:row-span-2"><img src={about11} className="w-full h-full object-cover rounded-3xl" /></div>
          <div className="hidden md:block md:col-start-5 md:row-start-3 md:row-span-2"><img src={about12} className="w-full h-full object-cover rounded-3xl" /></div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#021713] w-full mt-20 relative py-16 md:h-150 overflow-hidden">
        {/* Desktop floating images — hidden on mobile */}
        <div className="hidden md:block">
          <div className="w-[384px] top-15 left-60 absolute h-[479px]">
            <img src={down1} className="object-cover rounded-full w-full h-full" />
          </div>
          <div className="absolute top-15 left-162 w-40 h-60">
            <img src={down3} className="object-cover rounded-full w-full h-full" />
            <img src={down4} className="object-cover rounded-full mt-5 w-full h-full" />
          </div>
          <div className="w-35 absolute top-20 left-130 h-35">
            <img src={down2} className="object-cover rounded-full w-full h-full" />
          </div>
        </div>

        {/* Stats grid — centered on mobile, positioned on desktop */}
        <div className="flex justify-center md:justify-end md:pr-24 items-center h-full">
          <div className="relative w-[90vw] max-w-[600px] rounded-3xl border border-dashed border-white/20 p-8 md:p-16">
            <div className="grid grid-cols-2 grid-rows-2 text-white relative">
              <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white/20 -translate-x-1/2"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 -translate-y-1/2"></div>
              <div className="p-4 md:p-8">
                <h1 className="text-3xl md:text-5xl font-bold">10k</h1>
                <p className="text-white/70 mt-2 md:mt-4 leading-6 text-sm md:text-base">Happy Customers <br /> around the world</p>
              </div>
              <div className="p-4 md:p-8">
                <h1 className="text-3xl md:text-5xl font-bold">178</h1>
                <p className="text-white/70 mt-2 md:mt-4 leading-6 text-sm md:text-base">Destinations <br /> explored globally</p>
              </div>
              <div className="p-4 md:p-8">
                <h1 className="text-3xl md:text-5xl font-bold">24M</h1>
                <p className="text-white/70 mt-2 md:mt-4 leading-6 text-sm md:text-base">Miles covered <br /> across all tours</p>
              </div>
              <div className="p-4 md:p-8">
                <h1 className="text-3xl md:text-5xl font-bold">125</h1>
                <p className="text-white/70 mt-2 md:mt-4 leading-6 text-sm md:text-base">Expert guides <br /> ready to assist</p>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-28 md:h-28 bg-teal-500 rounded-full flex items-center justify-center border-4 border-white/20">
              <span className="text-2xl md:text-4xl font-bold text-white">4.8</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tour Guides */}
      <div className="mt-16 md:mt-25 text-center px-4">
        <p className="font-[Caveat] text-[#1bbc9b] font-semibold text-[26px] md:text-[30px]">Meet With Our Guide</p>
        <h2 className="font-[Geologica] text-[32px] md:text-[40px] font-bold mt-2">Tour Guide</h2>
        <p className="font-[Roboto] text-gray-500 text-[16px] md:text-[18px] mt-4">
          Content of a page when looking at layout the point <br />
          of using lorem the is Ipsum less
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mt-20 md:mt-30 px-6 max-w-[1400px] mx-auto">
        {[
          { img: circleb, name: "Mike Hardson" },
          { img: circleb2, name: "Leslie Alexander" },
          { img: circleb3, name: "Annette Black" },
          { img: circleb4, name: "Guy Hawkins" },
        ].map(({ img, name }) => (
          <div key={name} className="relative bg-gray-100 rounded-3xl pt-20 pb-10 text-center">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <img src={img} className="object-cover border-white border-4 w-32 h-32 rounded-full" />
            </div>
            <h2 className="text-2xl font-semibold font-[Geologica] text-gray-800">{name}</h2>
            <p className="text-teal-500 font-[Roboto] mt-2">Tourist Guide</p>
            <div className="flex justify-center gap-4 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <div key={i} className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition cursor-pointer">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="w-full bg-gray-100 py-16 md:py-24 mt-20">
        <div className="text-center mb-12 md:mb-16 px-4">
          <p className="font-[Caveat] text-[#1bbc9b] font-semibold text-[26px] md:text-[30px]">
            What They Say
          </p>
          <h2 className="font-[Geologica] text-[32px] md:text-[40px] font-bold mt-2">
            Traveler Stories
          </h2>
          <p className="font-[Roboto] text-gray-500 text-[16px] md:text-[18px] mt-4">
            Real experiences from real travelers who explored the world with us
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 max-w-[1400px] mx-auto">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              className="relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-6 right-6 w-10 h-10 bg-[#1bbc9b]/10 rounded-full flex items-center justify-center">
                <Quote size={18} className="text-[#1bbc9b]" />
              </div>

              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < t.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}
                  />
                ))}
              </div>

              <p className="font-[Roboto] text-gray-600 text-[15px] leading-7 mb-8">
                "{t.text}"
              </p>

              <div className="w-full h-[1px] bg-gray-100 mb-6" />

              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#1bbc9b]/30"
                />
                <div>
                  <h4 className="font-[Geologica] font-semibold text-gray-800 text-[16px]">
                    {t.name}
                  </h4>
                  <p className="text-[#1bbc9b] font-[Roboto] text-[13px] mt-0.5">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Strip */}
        <div className="mt-16 md:mt-20 mx-4 md:mx-auto max-w-[1100px] bg-[#021713] rounded-3xl px-8 md:px-16 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-0">
          <div>
            <h3 className="font-[Geologica] text-white text-[26px] md:text-[32px] font-bold leading-tight">
              Ready to write your own <br />
              <span className="text-[#1bbc9b]">travel story?</span>
            </h3>
            <p className="font-[Roboto] text-white/60 mt-3 text-[15px] md:text-[16px]">
              Join thousands of happy travelers and start your adventure today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#1bbc9b] text-white px-10 h-14 rounded-full font-[Roboto] font-semibold hover:bg-teal-400 transition duration-300"
            >
              Start Booking
            </button>
            <button
              onClick={() => navigate("/tours")}
              className="border border-white/30 text-white px-10 h-14 rounded-full font-[Roboto] hover:bg-white/10 transition duration-300"
            >
              Explore Tours
            </button>
          </div>
        </div>
      </div>
    </>
  );
}