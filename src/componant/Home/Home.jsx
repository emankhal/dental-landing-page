import React from 'react'
import img1 from '../../assets/imag3.png'
import img2 from '../../assets/imag1.png'
import img3 from '../../assets/imag2.png'
import img4 from '../../assets/image4.png'
import img6 from '../../assets/img-6.png'
import img7 from '../../assets/img-7.png'
import img8 from '../../assets/img-8.png'
import img9 from '../../assets/img-9.png'
import user1 from '../../assets/user1.png'
import user2 from '../../assets/user2.png'
import dental1 from '../../assets/dental.jpg'
import dental2 from '../../assets/dental2.jpg'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
import { LuChevronLeft, LuChevronRight, LuStethoscope } from "react-icons/lu";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { LuClock3, LuPhoneCall, LuUser, LuArrowUpRight } from "react-icons/lu";
import { FaFirstAid, FaTooth, FaUserMd } from 'react-icons/fa'
import { AiFillStar } from "react-icons/ai"; // أيقونة النجمة الممتلئة
import { Link } from 'react-router-dom'
export default function Home() {
    const servicesData = [
        {
            icon: <FaTooth className="w-6 h-6 text-blue-600" />,
            title: "General Dentistry",
            description: "Routine check-ups, cleanings, and fillings to maintain optimal oral health...",
            image: img6,
            hasBorder: true,
        },
        {
            icon: <FaFirstAid className="w-6 h-6 text-blue-600" />,
            title: "Emergency Dentistry",
            description: "Achieve straighter teeth with our custom orthodontic solutions...",
            image: img7,
            hasBorder: false,
        },
        {
            icon: <FaUserMd className="w-6 h-6 text-blue-600" />,
            title: "Cosmetic Dentistry",
            description: "Enhance your smile with our state-of-the-art cosmetic treatments...",
            image: img8,
            hasBorder: false,
        },
    ];
    const features = [
        "Patient-Centered Care",
        "Community Focus",
        "Excellence",
        "Education",
        "Integrity",
    ];

    const doctors = [
        {
            name: "Dr. James Patel",
            role: "Pediatric Dentist",
            description: "University of Southern California (USC), 10 years of experience specializing in braces.",
            image: user1,
        },
        {
            name: "Dr. Emily Turner",
            role: "Lead Dentist & Cosmetic Specialist",
            description: "Certified in Advanced Cosmetic Dentistry, Over 12 years of experience in cosmetic.",
            image: user2,
        },
        {
            name: "Dr. Michael Anderson",
            role: "Restorative & Implant Specialist",
            description: "Fellowship in Implant Dentistry (ICOI), 15 years of experience in dental implants.",
            image: user1,
        },
        {
            name: "Dr. Sarah Johnson",
            role: "Orthodontist",
            description: "Specialized in invisible aligners, 8 years of experience in orthodontic treatments.",
            image: user2,
        }
    ];
    const testimonialsData = [
        {
            name: "Maria L.",
            department: "Pediatric Dentistry",
            feedback: "My 6-year-old used to be scared of going to the dentist, but Dr. [Pediatric Dentist's Name] was so kind and patient. Now my daughter loves going for her check-ups. The whole experience was fantastic!",
            rating: 5,
            image: dental1,
        },
        {
            name: "John D.",
            department: "General Dentistry",
            feedback: "I've been coming here for years, and the care I receive is always top-notch. The team is professional and makes you feel comfortable.",
            rating: 5,
            image: dental2,
        },
        {
            name: "Emily R.",
            department: "Cosmetic Dentistry",
            feedback: "I had a smile makeover done here, and I couldn't be happier with the results. The staff was amazing, and the entire process was smooth and stress-free.",
            rating: 5,
            image: dental1,

        }

    ];
    return (
        <>
            {/* section 1 */}
            <section className='grid grid-cols-1 md:grid-cols-2 gap-8 p-5 mb-4 mt-20 md:px-16 lg:px-24'>


                <div className="r-section relative h-[300px] md:h-[450px] order-first md:order-last">
                    <div className="relative w-full h-full">

                        <img
                            src={img1}
                            alt="Dental Care Main"
                            className='w-full h-full object-cover rounded-[2rem] shadow-xl'
                        />


                        <div className="absolute inset-0 pointer-events-none">
                            <img
                                src={img2}
                                alt="Small 1"
                                className='absolute -top-4 -left-4 w-1/4 aspect-square object-cover rounded-2xl border-2 border-white shadow-lg hidden lg:block'
                            />
                            <img
                                src={img3}
                                alt="Small 2"
                                className='absolute -bottom-4 -right-4 w-1/4 aspect-square object-cover rounded-2xl border-2 border-white shadow-lg hidden lg:block'
                            />
                            <img
                                src={img4}
                                alt="Small 3"
                                className='absolute -top-4 -right-4 w-1/4 aspect-square object-cover rounded-2xl border-2 border-white shadow-lg hidden lg:block'
                            />
                        </div>
                    </div>
                </div>
                <div className="l-section flex flex-col justify-center items-center md:items-start text-center md:text-left gap-4">
                    <span className='px-4 py-1 text-[#1954B3] border-2 border-[#1954B3]/20 rounded-full w-fit text-sm font-semibold tracking-wide bg-[#1954B3]/5'>
                        KEEP SMILING
                    </span>
                    <h2 className='font-bold text-3xl lg:text-5xl leading-tight text-gray-900'>
                        Your Smile, <br className="hidden md:block" /> Our Top Priority!
                    </h2>
                    <p className='text-[#6B7280] text-base lg:text-lg max-w-md'>
                        Comprehensive Dental Care for All Ages in a Comfortable, Friendly Environment.
                    </p>
                    <div className="btns flex flex-col sm:flex-row gap-4 items-center mt-4 w-full sm:w-auto">
                        <button className='bg-[#1954B3] text-white px-8 py-3 rounded-full hover:bg-[#144491] transition-all w-full sm:w-auto shadow-lg shadow-blue-200'>
                            Book an Appointment
                        </button>
                        <button className='bg-transparent border-2 border-[#1954B3] text-[#1954B3] px-8 py-3 rounded-full hover:bg-[#1954B3] hover:text-white transition-all w-full sm:w-auto'>
                            Learn More
                        </button>
                    </div>
                </div>

            </section>
            {/* section 2 */}
            <section className='bg-[#F3F4F6] py-8 md:px-16 lg:px-24'>
                <div className="   p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">

                    {/* Open Hours */}
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <LuClock3 size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 text-lg">Open Hours</h4>
                            <p className="text-gray-500 text-sm mt-1">Mon to Fri</p>
                            <p className="text-gray-500 text-xs">(9:00 am to 9:00 pm)</p>
                        </div>
                    </div>

                    {/* Contact Us */}
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <LuPhoneCall size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 text-lg">Contact Us</h4>
                            <p className="text-gray-500 text-sm mt-1">+098438402964</p>
                            <p className="text-gray-500 text-xs">dentist@do.com</p>
                        </div>
                    </div>

                    {/* Doctor & Service Selects */}
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <LuUser size={24} />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                            <h4 className="font-bold text-gray-800 text-lg">Doctor, Service</h4>
                            <select className="bg-transparent border border-gray-200 rounded-md text-sm p-1 text-gray-400 outline-none focus:border-blue-400">
                                <option>Doctor</option>
                            </select>
                            <select className="bg-transparent border border-gray-200 rounded-md text-sm p-1 text-gray-400 outline-none focus:border-blue-400">
                                <option>Service</option>
                            </select>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center lg:justify-end">
                        <button className="bg-[#1954B3] text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-[#144491] transition-all font-medium whitespace-nowrap shadow-lg shadow-blue-100 active:scale-95">
                            Make An Appointment <LuArrowUpRight size={20} />
                        </button>
                    </div>

                </div>
            </section>
            {/* section 3 */}
            <section className="bg-white py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-gray-800">

                {/* 2. Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-950 mb-3">Services</h2>
                        <p className="text-gray-500 max-w-lg text-lg">
                            Explore Our Full Range of Dental Services
                        </p>
                    </div>
                    <button className="bg-[#1954B3] text-white px-7 py-3 rounded-full flex items-center gap-2.5 hover:bg-[#144491] transition-all font-semibold active:scale-95 shadow-md shadow-blue-100 self-start md:self-center">
                        Make An Appointment <LuArrowUpRight size={22} />
                    </button>
                </div>

                {/* 3. Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className={`bg-white p-7 rounded-3xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.05)] flex flex-col items-start gap-5 group hover:-translate-y-2 transition-all duration-300 ${service.hasBorder ? 'border-2 border-dashed border-blue-400' : 'border border-gray-100'
                                }`}
                        >

                            <div className="p-3.5 bg-blue-50 text-blue-600 rounded-xl">
                                {service.icon}
                            </div>

                            <h4 className="font-bold text-gray-950 text-2xl mt-1">
                                {service.title}
                            </h4>

                            <p className="text-gray-500 text-base leading-relaxed">
                                {service.description}
                                <span className="text-blue-600 font-medium cursor-pointer hover:underline">More</span>
                            </p>

                            {/* الصورة بحجم دقيق وحواف ناعمة */}
                            <div className="w-full h-[220px] rounded-2xl overflow-hidden mt-2 relative">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all"></div>
                            </div>

                            <Link to="#" className="flex items-center gap-2 text-[#1954B3] font-semibold text-base mt-auto pt-4 hover:gap-3 transition-all">
                                Make An Appointment <LuArrowUpRight size={18} className="font-bold" />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
            {/* section 4 */}
            <section className="bg-white py-20 px-6 md:px-16 lg:px-24 xl:px-32 text-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl shadow-gray-100 aspect-[10/9] md:aspect-auto">
                        <img
                            src={img9}
                            alt="Dental Team"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 w-full grid grid-cols-2 text-white divide-x divide-white/20">

                            <div className="bg-black/40 backdrop-blur-sm p-6 lg:p-8 flex flex-col items-center justify-center text-center">
                                <span className="text-4xl lg:text-4xl font-extrabold tracking-tight">30+</span>
                                <span className="text-xs lg:text-sm font-medium mt-2 text-white/90 uppercase tracking-wider">
                                    Expert Doctors
                                </span>
                            </div>

                            <div className="bg-black/40 backdrop-blur-sm p-6 lg:p-8 flex flex-col items-center justify-center text-center">
                                <span className="text-4xl lg:text-4xl font-extrabold tracking-tight">15+</span>
                                <span className="text-xs lg:text-sm font-medium mt-2 text-white/90 uppercase tracking-wider">
                                    Years of experience
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-start gap-6">
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-950 leading-tight">
                            About Us
                        </h2>

                        <p className="text-gray-500 text-base lg:text-lg leading-relaxed max-w-xl">
                            At Dentist, we're more than just a dental practice—we're a compassionate team committed to helping you achieve lifelong oral health and a smile you're proud of. With a focus on personalized, patient-centered care, we strive to make each visit a comfortable and positive experience.
                        </p>
                        <ul className="space-y-3.5 mt-2">
                            {features.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-gray-800 text-base lg:text-lg font-medium">
                                    <span className="w-1.5 h-1.5 bg-gray-950 rounded-full flex-shrink-0"></span>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="bg-[#1954B3] text-white px-8 py-3.5 rounded-full flex items-center gap-2.5 hover:bg-[#144491] transition-all font-semibold active:scale-95 shadow-lg shadow-blue-100 mt-6 group text-sm lg:text-base">
                            Learn More
                            <LuArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </button>
                    </div>

                </div>
            </section>
            {/* section 5 */}
            <section className="py-20 px-6 md:px-16 lg:px-24 xl:px-32 bg-[#F8FAFC]">
                <div className="flex items-center justify-between mb-16">
                    <div>
                        <h2 className="text-4xl font-bold text-[#1E293B]">Meet the Dentist</h2>
                        <p className="text-gray-400 mt-2">Our Trusted Dental Experts</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="prev-btn w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-blue-600 hover:text-blue-600 transition-all active:scale-90">
                            <LuChevronLeft size={24} />
                        </button>
                        <button className="next-btn w-12 h-12 rounded-full border border-blue-600 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all active:scale-90 shadow-lg shadow-blue-100">
                            <LuChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Swiper Slider */}
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    navigation={{
                        nextEl: '.next-btn',
                        prevEl: '.prev-btn',
                    }}
                    breakpoints={{
                        640: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-10"
                >
                    {doctors.map((doc, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative pt-16 mt-10">
                                {/* Card Container */}
                                <div className="bg-white rounded-[2rem] p-8 pt-20 text-center shadow-[0px_10px_30px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col items-center gap-4">

                                    {/* Doctor Image - Floating */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full border-8 border-[#F8FAFC] overflow-hidden shadow-md">
                                        <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#1E293B]">{doc.name}</h3>
                                    <p className="text-blue-600 font-medium text-sm">{doc.role}</p>
                                    <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
                                        {doc.description}
                                    </p>

                                    {/* Social Icons */}
                                    <div className="flex gap-4 mt-4">
                                        {[FaFacebookF, FaLinkedinIn, FaTwitter].map((Icon, i) => (
                                            <a key={i} href="#" className="w-9 h-9 rounded-lg border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                                                <Icon size={14} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>
            {/* section 6 */}
            <section className="bg-white py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-gray-800 overflow-hidden">
                <div className="flex items-center justify-between mb-16">
                    <div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                            What Our Patients Are Saying
                        </h2>
                        <p className="text-gray-400 max-w-lg text-base md:text-lg">
                            Read what our satisfied patients have to say about their experiences with us.
                        </p>
                    </div>


                    <div className="flex gap-4">
                        <button className="testi-prev-btn w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#1954B3] hover:text-[#1954B3] transition-all active:scale-90">
                            <LuChevronLeft size={24} />
                        </button>
                        <button className="testi-next-btn w-12 h-12 rounded-full border border-[#1954B3] flex items-center justify-center text-[#1954B3] hover:bg-[#1954B3] hover:text-white transition-all active:scale-90 shadow-lg shadow-blue-100">
                            <LuChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Swiper Slider */}
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={50}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    navigation={{
                        nextEl: '.testi-next-btn',
                        prevEl: '.testi-prev-btn',
                    }}

                >
                    {testimonialsData.map((testi, index) => (
                        <SwiperSlide key={index} className="flex flex-col lg:flex-row items-center">
                            <div className="flex flex-col lg:flex-row items-center w-full relative">

                                {/* Image Part */}
                                <div className="w-full lg:w-[65%] h-[300px] md:h-[450px] overflow-hidden rounded-[2.5rem] shadow-xl relative z-10">
                                    <img
                                        src={testi.image}
                                        alt={testi.name}
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                </div>

                                {/* Text Card Part */}
                                <div className="bg-[#F8FAFC] p-8 md:p-12 lg:p-14 rounded-[2.5rem] shadow-lg border border-white max-w-xl w-[90%] lg:w-full relative z-20 -mt-20 lg:mt-0 lg:-ml-32">
                                    <div className="space-y-4 flex flex-col items-start">
                                        <h3 className="text-2xl font-bold text-gray-900">
                                            {testi.name}
                                        </h3>
                                        <p className="text-[#1954B3] font-semibold text-sm">
                                            {testi.department}
                                        </p>
                                        <p className="text-gray-500 text-base md:text-lg italic leading-relaxed">
                                            "{testi.feedback}"
                                        </p>

                                        {/* Stars */}
                                        <div className="flex gap-1 mt-2">
                                            {[...Array(testi.rating)].map((_, i) => (
                                                <AiFillStar key={i} className="text-yellow-400 w-5 h-5" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>
            {/* footer */}
            <footer className="bg-[#020D1F] text-white pt-16 pb-8 px-6 md:px-16 lg:px-24 xl:px-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">

                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-2 text-2xl font-bold">
                            <div className="p-2 bg-blue-600/20 rounded-lg">
                                <LuStethoscope className="text-blue-500 w-6 h-6" />
                            </div>
                            <span className="tracking-tight">Dentist</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            We provide personalized dental solutions to meet all your needs—from preventive care to cosmetic enhancements.
                        </p>
                        <div className="flex gap-4">
                            {[FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-10 h-10 rounded-lg border border-gray-700 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-all"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-xl font-bold">Newsletter</h3>
                        <p className="text-gray-400">
                            Subscribe to our newsletter for the latest updates, dental tips.
                        </p>
                        <div className="relative flex items-center w-full max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-white/10 border border-white/10 py-4 px-6 rounded-full outline-none focus:border-blue-500 transition-all text-sm"
                            />
                            <button className="absolute right-1.5 bg-[#1954B3] hover:bg-blue-700 text-white px-6 py-2.5 rounded-full transition-all text-sm font-semibold">
                                Subscribe
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:items-end gap-6">
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold">About Us</h3>
                            <ul className="flex flex-col gap-3 text-gray-400">
                                {["Contact Us", "Services", "Team", "Blog", "Appointment", "FAQs"].map((link) => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-blue-500 transition-all cursor-pointer">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* السطر السفلي مع اسم الشركة الجديد */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© 2024 Smart Company. All rights reserved.</p>

                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
                        <div className="w-px h-4 bg-gray-700 hidden md:block"></div>
                        <a href="#" className="hover:text-white transition-all">Terms of Service</a>
                    </div>
                </div>
            </footer>




        </>
    )
}
