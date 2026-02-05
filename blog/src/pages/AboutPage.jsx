import React from 'react'
import { SiAegisauthenticator } from "react-icons/si";
import { BsFillBookmarkCheckFill } from "react-icons/bs";
import { RiUserCommunityFill } from "react-icons/ri";
function AboutPage() {
  return (
    <div className="min-h-screen bg-base-200">
    {/* Hero Section */}
    <div className="hero bg-black text-white py-20">
      <div className="hero-content text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold">About Our Blog</h1>
          <p className="py-6 text-lg">
            Welcome to <i className='font-bold underline underline-offset-4'>Authentic.</i> where ideas meet inspiration
          </p>
        </div>
      </div>
    </div>

    {/* Main Content */}
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Our Story */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">Our Story</h2>
            <p className="text-base-content/80 text-justify">
              Founded in 2026, our blog started as a passion project to share insights, 
              stories, and knowledge with the world. What began as a simple idea has grown 
              into a thriving community of readers and writers who share a love for 
              learning and discovery.
            </p>
            <p className="text-base-content/80 text-justify">
              We believe in the power of words to inspire, educate, and connect people 
              across the globe. Every article we publish is crafted with care and 
              attention to detail.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">Our Mission</h2>
            <p className="text-base-content/80 text-justify">
              Our mission is to provide high-quality, engaging content that enriches the 
              lives of our readers. We strive to create a platform where diverse voices 
              can be heard and meaningful conversations can flourish.
            </p>
            <p className="text-base-content/80 text-justify">
              Through thoughtful writing and authentic storytelling, we aim to make 
              complex topics accessible and inspire our readers to explore new ideas 
              and perspectives.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card bg-primary text-white">
            <div className="card-body items-center text-center">
            <SiAegisauthenticator size={35}/>
              <h3 className="card-title">Authenticity</h3>
              <p>We believe in honest, genuine content that reflects real experiences and insights.</p>
            </div>
          </div>
          
          <div className="card bg-secondary text-white">
            <div className="card-body items-center text-center">
            <BsFillBookmarkCheckFill size={35}/>
              <h3 className="card-title">Quality</h3>
              <p>Every piece of content is carefully researched, written, and reviewed for excellence.</p>
            </div>
          </div>

          <div className="card bg-accent text-white">
            <div className="card-body items-center text-center">
            <RiUserCommunityFill size={35} />          
              <h3 className="card-title">Community</h3>
              <p>We foster a welcoming space for readers to engage, share, and grow together.</p>
            </div>
          </div>
        </div>
      </div>       

      {/* CTA Section */}
      <div className="mt-16 text-center">
        <div className="card bg-base-100 shadow-xl max-w-2xl mx-auto">
          <div className="card-body">
            <h2 className="card-title justify-center text-2xl">Join Our Journey</h2>
            <p className="text-base-content/80">
              Want to be part of our story? We're always looking for passionate writers 
              and engaged readers to join our community.
            </p>
            <div className="card-actions justify-center mt-4">
              <button className="btn btn-primary">Get in Touch</button>
              <button className="btn btn-outline">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default AboutPage