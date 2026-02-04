import React from 'react'

function AboutPage() {
  return (
    <div className="min-h-screen bg-base-200">
    {/* Hero Section */}
    <div className="hero bg-base-100 py-20">
      <div className="hero-content text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold">About Our Blog</h1>
          <p className="py-6 text-lg">
            Welcome to our corner of the internet where ideas meet inspiration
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
            <p className="text-base-content/80">
              Founded in 2024, our blog started as a passion project to share insights, 
              stories, and knowledge with the world. What began as a simple idea has grown 
              into a thriving community of readers and writers who share a love for 
              learning and discovery.
            </p>
            <p className="text-base-content/80">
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
            <p className="text-base-content/80">
              Our mission is to provide high-quality, engaging content that enriches the 
              lives of our readers. We strive to create a platform where diverse voices 
              can be heard and meaningful conversations can flourish.
            </p>
            <p className="text-base-content/80">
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
          <div className="card bg-primary text-primary-content">
            <div className="card-body items-center text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="card-title">Authenticity</h3>
              <p>We believe in honest, genuine content that reflects real experiences and insights.</p>
            </div>
          </div>

          <div className="card bg-secondary text-secondary-content">
            <div className="card-body items-center text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="card-title">Quality</h3>
              <p>Every piece of content is carefully researched, written, and reviewed for excellence.</p>
            </div>
          </div>

          <div className="card bg-accent text-accent-content">
            <div className="card-body items-center text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h3 className="card-title">Community</h3>
              <p>We foster a welcoming space for readers to engage, share, and grow together.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Meet the Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card bg-base-100 shadow-xl">
            <figure className="px-10 pt-10">
              <div className="avatar placeholder">
                <div className="bg-neutral text-neutral-content rounded-full w-24">
                  <span className="text-3xl">JS</span>
                </div>
              </div>
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">Jane Smith</h3>
              <p className="text-sm text-base-content/70">Editor-in-Chief</p>
              <p className="text-sm">Passionate about storytelling and creating meaningful content that resonates.</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <figure className="px-10 pt-10">
              <div className="avatar placeholder">
                <div className="bg-neutral text-neutral-content rounded-full w-24">
                  <span className="text-3xl">MD</span>
                </div>
              </div>
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">Mike Davis</h3>
              <p className="text-sm text-base-content/70">Lead Writer</p>
              <p className="text-sm">Exploring ideas at the intersection of technology, culture, and innovation.</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <figure className="px-10 pt-10">
              <div className="avatar placeholder">
                <div className="bg-neutral text-neutral-content rounded-full w-24">
                  <span className="text-3xl">SC</span>
                </div>
              </div>
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">Sarah Chen</h3>
              <p className="text-sm text-base-content/70">Content Strategist</p>
              <p className="text-sm">Crafting strategies that connect audiences with impactful stories.</p>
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