import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

const ProductGallery = () => {
  const images = [
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.41(2).jpeg",
      alt: "CUIDAR+ Box - Visão frontal com display digital e compartimentos",
      caption: "Visão Frontal Completa",
      featured: true
    },
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.41.jpeg",
      alt: "Display digital do CUIDAR+ Box",
      caption: "Display Digital"
    },
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.41(1).jpeg",
      alt: "Compartimentos iluminados do CUIDAR+ Box",
      caption: "Compartimentos LED"
    },
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.40.jpeg",
      alt: "Botões de controle do CUIDAR+ Box",
      caption: "Controles Intuitivos"
    },
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.40(1).jpeg",
      alt: "Detalhes dos compartimentos",
      caption: "Detalhes"
    },
    {
      src: "/src/assets/product_images/WhatsApp Image 2025-11-19 at 11.07.40(2).jpeg",
      alt: "CUIDAR+ Box em uso",
      caption: "Em Uso"
    }
  ]

  return (
    <section className="product-gallery-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Conheça o CUIDAR+ Box</h2>
          <p className="section-subtitle">
            Design pensado para simplicidade e acessibilidade
          </p>
        </div>

        <div className="gallery-carousel-container">
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
            className="product-swiper"
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="carousel-slide">
                  <img src={image.src} alt={image.alt} />
                  <div className="carousel-caption">
                    <span>{image.caption}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}

export default ProductGallery
