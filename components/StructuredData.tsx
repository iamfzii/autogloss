import Script from 'next/script'

interface StructuredDataProps {
  type: 'organization' | 'localBusiness' | 'service' | 'breadcrumb' | 'faq' | 'product' | 'website'
  data?: any
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    switch (type) {
      case 'organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'AutoGloss',
          alternateName: 'AutoGloss Car Detailing Lahore',
          url: 'https://autogloss.pk',
          logo: 'https://autogloss.pk/logo.png',
          description: 'Premium car detailing and maintenance services in Lahore, Pakistan',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Mobile Doorstep Service',
            addressLocality: 'Lahore',
            addressRegion: 'Punjab',
            addressCountry: 'PK',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+92-321-1193183',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          sameAs: [
            'https://facebook.com/autogloss',
            'https://instagram.com/autogloss',
          ],
        }

      case 'localBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': ['LocalBusiness', 'AutomotiveBusiness', 'CarWash'],
          '@id': 'https://autogloss.pk/#business',
          name: 'AutoGloss Car Detailing',
          alternateName: ['AutoGloss', 'Auto Gloss Lahore', 'AutoGloss.pk'],
          description: 'Premium mobile car detailing service in Lahore offering 3-step car detailing, compound polish, interior cleaning, and paint correction. Serving DHA, Gulberg, Johar Town, and all major areas of Lahore with professional detailing services.',
          image: [
            'https://autogloss.pk/images/autogloss.pk.jpg',
            'https://autogloss.pk/images/exterior-paint.jpg'
          ],
          logo: 'https://autogloss.pk/images/logo-autogloss.pk.png',
          telephone: '+923211193183',
          email: 'info@autogloss.pk',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Mobile Doorstep Service - All Lahore',
            addressLocality: 'Lahore',
            addressRegion: 'Punjab',
            postalCode: '54000',
            addressCountry: 'PK',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 31.4697,
            longitude: 74.4084,
          },
          url: 'https://autogloss.pk',
          priceRange: 'Rs. 2,999 - Rs. 18,999',
          currenciesAccepted: 'PKR',
          paymentAccepted: ['Cash', 'Bank Transfer', 'JazzCash', 'EasyPaisa', 'Credit Card', 'Debit Card'],
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '20:00',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: 'Sunday',
              opens: '10:00',
              closes: '18:00',
            },
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '500',
            bestRating: '5',
            worstRating: '1',
          },
          areaServed: [
            {
              '@type': 'City',
              name: 'Lahore',
              containedInPlace: {
                '@type': 'State',
                name: 'Punjab'
              }
            }
          ],
          serviceArea: [
            { '@type': 'Place', name: 'DHA Phase 1-9, Lahore' },
            { '@type': 'Place', name: 'Gulberg, Lahore' },
            { '@type': 'Place', name: 'Johar Town, Lahore' },
            { '@type': 'Place', name: 'Model Town, Lahore' },
            { '@type': 'Place', name: 'Bahria Town, Lahore' },
            { '@type': 'Place', name: 'Cantt, Lahore' },
            { '@type': 'Place', name: 'Garden Town, Lahore' },
            { '@type': 'Place', name: 'Faisal Town, Lahore' },
            { '@type': 'Place', name: 'Wapda Town, Lahore' },
            { '@type': 'Place', name: 'Cavalry Ground, Lahore' }
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Car Detailing Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Basic Refresh',
                  description: 'Quick professional refresh including exterior wash + wax, interior vacuum + wipe, tire shine, and dashboard polish',
                  provider: {
                    '@type': 'LocalBusiness',
                    name: 'AutoGloss'
                  },
                  areaServed: 'Lahore, Pakistan',
                  availableChannel: {
                    '@type': 'ServiceChannel',
                    serviceLocation: {
                      '@type': 'Place',
                      name: 'Mobile Doorstep Service - We Come To You'
                    }
                  }
                },
                price: '2999',
                priceCurrency: 'PKR'
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Signature Detail',
                  description: 'Most booked package: Deep exterior wash, interior deep cleaning, engine bay cleaning, single-stage polish, and tire + trim restoration',
                  provider: {
                    '@type': 'LocalBusiness',
                    name: 'AutoGloss'
                  }
                },
                price: '5999',
                priceCurrency: 'PKR'
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Premium Detail',
                  description: 'Everything in Signature Detail plus 2-3 step compound polish, swirl removal, interior shampoo, and plastic restoration',
                  provider: {
                    '@type': 'LocalBusiness',
                    name: 'AutoGloss'
                  }
                },
                price: '8999',
                priceCurrency: 'PKR'
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Ceramic Protection Package',
                  description: 'Full premium detailing, paint correction, 1-year ceramic coating, glass coating, and hydrophobic finish with 1-year shine guarantee',
                  provider: {
                    '@type': 'LocalBusiness',
                    name: 'AutoGloss'
                  }
                },
                price: '14999',
                priceCurrency: 'PKR'
              }
            ],
          },
          sameAs: [
            'https://www.facebook.com/autogloss',
            'https://www.instagram.com/autogloss',
            'https://wa.me/923211193183'
          ],
          knowsAbout: ['Car Detailing', 'Paint Correction', 'Ceramic Coating', 'Interior Cleaning', 'Engine Bay Detailing', 'Headlight Restoration', 'Trim Restoration'],
          slogan: '#1 Car Detailing in Lahore - Transform Your Car Today'
        }

      case 'service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: data?.serviceType || 'Car Detailing',
          provider: {
            '@type': 'LocalBusiness',
            name: 'AutoGloss',
            telephone: '+92-321-1193183',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Lahore',
              addressCountry: 'PK',
            },
          },
          areaServed: {
            '@type': 'City',
            name: 'Lahore',
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Car Detailing Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Complete Car Detailing',
                  description: 'Comprehensive exterior and interior detailing service',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Interior Cleaning',
                  description: 'Deep cleaning and sanitization of vehicle interior',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Deep Wash',
                  description: 'Thorough exterior washing and detailing',
                },
              },
            ],
          },
        }

      case 'breadcrumb':
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: data?.items?.map((item: any, index: number) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
          })) || [],
        }

      case 'faq':
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is the best car detailing service in Lahore?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AutoGloss is the #1 rated car detailing service in Lahore with 4.9★ rating and 500+ satisfied customers. We offer professional mobile car detailing services including 3-step car detailing, compound polish, interior cleaning, and paint correction across DHA, Gulberg, Johar Town, and all major areas of Lahore.'
              }
            },
            {
              '@type': 'Question',
              name: 'How long does a full car detailing take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A complete car detailing typically takes 2-3 hours depending on the vehicle\'s condition and size. We never rush to ensure the best results. Our 3-step car detailing process includes thorough exterior wash & dry, interior deep clean, engine bay detailing, and paint correction.'
              }
            },
            {
              '@type': 'Question',
              name: 'Do you come to my location for car detailing in Lahore?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes! AutoGloss offers mobile car detailing services across all major areas of Lahore including DHA Phase 1-9, Gulberg, Johar Town, Model Town, Bahria Town, Cantt, Garden Town, Faisal Town, Wapda Town, and Cavalry Ground. We bring all professional equipment and products directly to your home or office.'
              }
            },
            {
              '@type': 'Question',
              name: 'How much does car detailing cost in Lahore?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AutoGloss offers transparent pricing with 4 packages: Basic Refresh (Rs. 2,999), Signature Detail (Rs. 5,999 - most booked), Premium Detail (Rs. 8,999), and Ceramic Protection (Rs. 14,999-18,999 with 1-year guarantee). We also offer add-on services like Headlight Restoration (Rs. 1,500), Seat Shampoo (Rs. 2,000), Engine Detailing (Rs. 1,500), Trim Restoration (Rs. 1,500), and Glass Coating (Rs. 2,000). Bundle deal: Any 2 add-ons for Rs. 2,500.'
              }
            },
            {
              '@type': 'Question',
              name: 'What payment methods do you accept?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AutoGloss accepts multiple payment methods for your convenience: Cash, Bank Transfer, JazzCash, EasyPaisa, and all major credit/debit cards. Payment is due after service completion when you\'re 100% satisfied.'
              }
            },
            {
              '@type': 'Question',
              name: 'Is the car detailing service guaranteed?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely! AutoGloss offers 100% satisfaction guarantee on all services. If you\'re not completely satisfied with our work, we\'ll make it right or refund your money. We stand behind our work with a money-back guarantee because your happiness is our success.'
              }
            },
            {
              '@type': 'Question',
              name: 'What products do you use for car detailing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We use only world-class detailing products from Soft99 (Japan), Meguiar\'s (USA), and Sonax (Germany). These are professional-grade brands used by detailing experts worldwide. No cheap alternatives that could damage your vehicle. Our products deliver superior results while being safe for your car\'s paint, interior, and the environment.'
              }
            },
            {
              '@type': 'Question',
              name: 'How do I book car detailing service in Lahore?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Booking with AutoGloss is easy! You can book via WhatsApp at +92-321-1193183, call us directly, or use our online booking form on our website. We provide instant confirmation and flexible scheduling to fit your routine.'
              }
            },
            {
              '@type': 'Question',
              name: 'What areas in Lahore do you serve?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AutoGloss provides mobile car detailing services across all major areas of Lahore including DHA Phase 1-9, Gulberg, Johar Town, Model Town, Bahria Town, Cantt, Garden Town, Faisal Town, Wapda Town, Cavalry Ground, and many more locations. Contact us to check if we serve your area.'
              }
            },
            {
              '@type': 'Question',
              name: 'What is included in 3-step car detailing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our 3-Step Car Detailing package includes: 1) Deep Cleaning - thorough wash, decontamination, and preparation; 2) Restoration - paint correction to remove swirls, scratches, and oxidation; 3) Protection - ceramic coating and sealant for long-lasting shine. It also includes interior deep clean and engine bay detailing for Rs. 5,000.'
              }
            }
          ]
        }

      case 'website':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': 'https://autogloss.pk/#website',
          url: 'https://autogloss.pk',
          name: 'AutoGloss - Car Detailing Lahore',
          description: 'Premium Mobile Car Detailing Service in Lahore',
          publisher: {
            '@id': 'https://autogloss.pk/#business'
          },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: 'https://autogloss.pk/search?q={search_term_string}'
            },
            'query-input': 'required name=search_term_string'
          },
          inLanguage: 'en-PK'
        }

      case 'product':
        return {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: data?.name || '3-Step Car Detailing Service',
          description: data?.description || 'Premium car detailing service that transforms your vehicle',
          brand: {
            '@type': 'Brand',
            name: 'AutoGloss'
          },
          offers: {
            '@type': 'Offer',
            url: 'https://autogloss.pk/services/car-detailing',
            priceCurrency: 'PKR',
            price: data?.price || '5000',
            priceValidUntil: '2026-12-31',
            availability: 'https://schema.org/InStock',
            seller: {
              '@type': 'Organization',
              name: 'AutoGloss'
            }
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '500'
          }
        }

      default:
        return {}
    }
  }

  const structuredData = getStructuredData()

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      strategy="beforeInteractive"
    />
  )
}
