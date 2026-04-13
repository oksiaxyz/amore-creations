import { useState, useEffect } from 'react'
import { Heart, Mail, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    const sections = document.querySelectorAll('[id]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-primary-pink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Heart className="w-6 h-6 text-heart-red" />
              <span className="text-2xl font-heading font-bold text-deep-rose">
                Amore Creations
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'cards', label: 'Cards' },
                { id: 'apparel', label: 'Apparel' },
                { id: 'treats', label: 'Treats' },
                { id: 'gift-cards', label: 'Gift Cards' },
                { id: 'contact', label: 'Contact' }
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`font-medium transition-colors duration-200 ${
                    activeSection === id
                      ? 'text-deep-rose border-b-2 border-deep-rose'
                      : 'text-text-light hover:text-deep-rose'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/img-5.jpg)' }}
      >
        <div className="absolute inset-0 bg-white/40"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-deep-rose mb-6">
            Put a Little Love in Your Cart
          </h1>
          <p className="text-xl md:text-2xl text-text-dark mb-8 max-w-3xl mx-auto">
            Express yourself with our customizable everyday items and special occasion gifts
          </p>
          <button 
            onClick={() => scrollToSection('cards')}
            className="bg-deep-rose text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-deep-rose/90 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
          >
            Shop Now
          </button>
          
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-heart-red" />
              <span className="text-text-dark font-medium">Made with Love</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <span className="text-text-dark font-medium">One-of-a-Kind</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌟</span>
              <span className="text-text-dark font-medium">Quality Materials</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Cards Section */}
      <section id="cards" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-4">
              Celebrate with Custom Cards
            </h2>
            <p className="text-xl text-text-light max-w-3xl mx-auto">
              Whether it's a birthday, anniversary, or just because — our cards are designed with love and care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: '/images/img-3.jpg', title: 'Thank You Cards', desc: 'Handmade with floral elegance' },
              { img: '/images/img-6.jpg', title: 'Pet Sympathy Cards', desc: 'Comfort for pet loss' },
              { img: '/images/img-7.jpg', title: 'Mother\'s Day Cards', desc: 'Celebrate mom with love' }
            ].map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={card.img} 
                    alt={card.title}
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-deep-rose mb-2">
                    {card.title}
                  </h3>
                  <p className="text-text-light">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pet Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-6">
                Celebrate Your Beloved Companion
              </h2>
              <p className="text-xl text-text-light mb-8">
                Custom cards and accessories designed to capture the unique personalities of our animal companions
              </p>
              <button className="bg-primary-pink text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-pink/90 transition-colors duration-200">
                Shop Pet Collection
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.1)]"
            >
              <img 
                src="/images/img-1.jpg" 
                alt="Dog with custom bandana"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Apparel Section */}
      <section id="apparel" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-4">
              Love at First Wear
            </h2>
            <p className="text-xl text-text-light max-w-3xl mx-auto">
              Your clothing should reflect your unique style and personality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              { img: '/images/img-8.jpg', title: 'Kids Black History Tee', price: '$25' },
              { img: '/images/img-9.jpg', title: 'Men\'s Branded Tee', price: '$28' },
              { img: '/images/img-10.jpg', title: 'Women\'s Cruise Tank', price: '$26' },
              { img: '/images/img-11.jpg', title: 'Men\'s Branded Tank', price: '$25' },
              { img: '/images/img-12.jpg', title: 'Women\'s DIVAS Sweatshirt', price: '$42' },
              { img: '/images/img-13.jpg', title: 'Women\'s Long-Sleeve', price: '$32' },
              { img: '/images/img-14.jpg', title: 'Branded Hoodie', price: '$48' },
              { img: '/images/img-16.jpg', title: 'Branded Tote Bag', price: '$22' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-text-dark mb-1">{item.title}</h3>
                  <p className="text-primary-pink font-semibold">{item.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-4">
              Complete Your Look
            </h2>
            <p className="text-xl text-text-light">
              Accessories that add the perfect finishing touch
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: '/images/img-2.jpg', title: 'Cruise Tote Bag', desc: 'Perfect for vacation vibes' },
              { img: '/images/img-4.jpg', title: 'Drink Koozies', desc: 'Keep drinks cool in style' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-deep-rose mb-2">
                    {item.title}
                  </h3>
                  <p className="text-text-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Cards Section */}
      <section id="gift-cards" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-6">
                Give the Gift of Creation
              </h2>
              <p className="text-xl text-text-light mb-8">
                Not sure what to choose? A gift card lets your loved one pick the perfect present. Perfect for holidays, birthdays, or just because.
              </p>
              <button className="bg-rose-gold text-white px-6 py-3 rounded-full font-semibold hover:bg-rose-gold/90 transition-colors duration-200">
                Purchase Gift Card
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.1)]"
            >
              <img 
                src="/images/img-15.jpg" 
                alt="Gift card presentation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Treats Section */}
      <section id="treats" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.1)] lg:order-1"
            >
              <img 
                src="/images/img-17.jpg" 
                alt="Gourmet charcuterie platter"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:order-0"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-6">
                Sweet and Savory Treats
              </h2>
              <p className="text-xl text-text-light mb-6">
                Handmade charcuterie boards and chocolate covered strawberries — perfect for any special occasion. Make your next celebration memorable.
              </p>
              <p className="text-lg text-primary-pink font-semibold mb-8 flex items-center gap-2">
                <span>📍</span>
                Exclusive to Las Vegas area only
              </p>
              <button className="bg-heart-red text-white px-6 py-3 rounded-full font-semibold hover:bg-heart-red/90 transition-colors duration-200">
                Order Treats
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary-pink/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Heart key={i} className="w-6 h-6 text-heart-red fill-current" />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl font-heading font-medium text-text-dark mb-6 italic">
              "I recently ordered a custom baby onesie and it was beyond my expectations! The quality of the material and the printing were both fantastic."
            </blockquote>
            <cite className="text-lg text-text-light font-medium">
              — Sarah R., California
            </cite>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-6">
              Nothing Says Love Quite Like Amore
            </h2>
            <p className="text-xl text-text-light mb-12 max-w-3xl mx-auto">
              At Amore Creations, we believe every gift should be as unique as the person receiving it. 
              Our handcrafted items are made with love, attention to detail, and the highest quality materials 
              to create memories that last a lifetime.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Heart className="w-12 h-12 text-heart-red mb-4" />
                <h3 className="text-xl font-heading font-semibold text-deep-rose mb-2">
                  Made with Love
                </h3>
                <p className="text-text-light">Every item is crafted with care and attention to detail</p>
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-5xl mb-4">✨</span>
                <h3 className="text-xl font-heading font-semibold text-deep-rose mb-2">
                  One-of-a-Kind
                </h3>
                <p className="text-text-light">Personalized designs that reflect your unique style</p>
              </div>
              
              <div className="flex flex-col items-center">
                <span className="text-5xl mb-4">🌟</span>
                <h3 className="text-xl font-heading font-semibold text-deep-rose mb-2">
                  Quality Materials
                </h3>
                <p className="text-text-light">Only the finest materials for lasting beauty</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-deep-rose mb-4">
              Let's Create Something Special
            </h2>
            <p className="text-xl text-text-light">
              Ready to bring your vision to life? Get in touch with us today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.form
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              name="contact"
              method="POST"
              data-netlify="true"
              className="space-y-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-primary-pink/30 focus:border-primary-pink focus:ring-2 focus:ring-primary-pink/20 focus:outline-none transition-colors duration-200"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-primary-pink/30 focus:border-primary-pink focus:ring-2 focus:ring-primary-pink/20 focus:outline-none transition-colors duration-200"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-primary-pink/30 focus:border-primary-pink focus:ring-2 focus:ring-primary-pink/20 focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-deep-rose text-white py-3 px-6 rounded-full font-semibold hover:bg-deep-rose/90 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                Send Message
              </button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-heading font-semibold text-deep-rose mb-4">
                  Get in Touch
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary-pink" />
                    <span className="text-text-light">hello@amorecreations.love</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary-pink" />
                    <span className="text-text-light">(702) 555-LOVE</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-primary-pink text-lg">📍</span>
                    <span className="text-text-light">Henderson, Nevada</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-semibold text-deep-rose mb-4">
                  Follow Us
                </h3>
                <div className="flex items-center gap-4">
                  <button className="w-10 h-10 bg-primary-pink text-white rounded-full flex items-center justify-center hover:bg-primary-pink/90 transition-colors duration-200">
                    <span>📷</span>
                  </button>
                  <button className="w-10 h-10 bg-primary-pink text-white rounded-full flex items-center justify-center hover:bg-primary-pink/90 transition-colors duration-200">
                    <span>📘</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
                <h4 className="text-lg font-heading font-semibold text-deep-rose mb-2">
                  Business Hours
                </h4>
                <div className="space-y-1 text-text-light">
                  <p>Monday - Friday: 9am - 6pm</p>
                  <p>Saturday: 10am - 4pm</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-rose text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-8 h-8 text-heart-red" />
            <span className="text-3xl font-heading font-bold">Amore Creations</span>
            <Heart className="w-8 h-8 text-heart-red" />
          </div>
          
          <p className="text-xl mb-6 opacity-90">
            Bringing Love to Your Home and Style
          </p>
          
          <p className="opacity-75">
            © 2026 Amore Creations. Made with 💗 in Henderson, NV
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App