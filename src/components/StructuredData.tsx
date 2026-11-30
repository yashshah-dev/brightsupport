interface BreadcrumbItem {
  name: string;
  item?: string;
}

interface StructuredDataProps {
  type: 'Organization' | 'LocalBusiness' | 'Service' | 'FAQPage' | 'WebSite' | 'WebPage' | 'BlogPosting' | 'BreadcrumbList';
  data?: Record<string, unknown> & { items?: BreadcrumbItem[] };
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseUrl = 'https://www.brightsupport.com.au';
    const sheppartonPlace = {
      '@type': 'City',
      '@id': `${baseUrl}/#place-shepparton`,
      name: 'Shepparton',
      containedInPlace: {
        '@type': 'State',
        name: 'Victoria',
        containedInPlace: {
          '@type': 'Country',
          name: 'Australia',
        },
      },
    };
    
    switch (type) {
      case 'Organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${baseUrl}/#organization`,
          name: 'Bright Support',
          alternateName: 'Bright Support Shepparton',
          legalName: 'Bright Support',
          url: `${baseUrl}/`,
          logo: `${baseUrl}/images/logo-new.jpg`,
          description: 'Bright Support is an NDIS registered disability support provider in Shepparton, Australia offering Supported Independent Living (SIL), Support Coordination, Community Nursing, Physiotherapy and daily living support services.',
          areaServed: [
            {
              '@type': 'Place',
              name: 'Shepparton, Goulburn Valley, Victoria, Australia',
            },
            { '@id': `${baseUrl}/#place-shepparton` },
            {
              '@type': 'Place',
              name: 'Mooroopna',
              containedInPlace: { '@id': `${baseUrl}/#place-shepparton` },
            },
          ],
          location: { '@id': `${baseUrl}/#place-shepparton` },
          knowsAbout: [
            'NDIS support services',
            'Supported Independent Living',
            'Community nursing and complex care',
            'Support coordination',
            'Disability support in Shepparton',
            'Physiotherapy services',
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: '279 Wyndham Street',
            addressLocality: 'Shepparton',
            addressRegion: 'VIC',
            postalCode: '3630',
            addressCountry: 'AU',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+61 1800 407 508',
            contactType: 'customer service',
            email: 'care@brightsupport.com.au',
            availableLanguage: ['English', 'Chinese', 'Arabic', 'Vietnamese'],
            areaServed: 'AU',
          },
          sameAs: [
            'https://www.facebook.com/brightsupportcare',
            'https://www.instagram.com/bright.support/',
            'https://www.linkedin.com/company/brightsupport',
            'https://maps.google.com/?cid=2822930396149587949',
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '5.0',
            reviewCount: '6',
            bestRating: '5',
            worstRating: '1',
          },
          mainEntityOfPage: `${baseUrl}/`,
          hasPOS: {
            '@type': 'Place',
            name: 'Bright Support Shepparton Office',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '279 Wyndham Street',
              addressLocality: 'Shepparton',
              addressRegion: 'VIC',
              postalCode: '3630',
              addressCountry: 'AU',
            },
          },
          subjectOf: sheppartonPlace,
          ...data,
        };

      case 'LocalBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': ['LocalBusiness', 'MedicalBusiness'],
          additionalType: 'https://schema.org/MedicalBusiness',
          '@id': `${baseUrl}/#business`,
          branchOf: { '@id': `${baseUrl}/#organization` },
          parentOrganization: { '@id': `${baseUrl}/#organization` },
          name: 'Bright Support',
          url: `${baseUrl}/`,
          logo: `${baseUrl}/images/logo-new.jpg`,
          image: `${baseUrl}/images/hero/hero-main-1024.avif`,
          description: 'Bright Support is an NDIS registered disability support provider in Shepparton, Australia offering Supported Independent Living (SIL), Support Coordination, Community Nursing, Physiotherapy and daily living support services.',
          telephone: '+61 1800 407 508',
          email: 'care@brightsupport.com.au',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '279 Wyndham Street',
            addressLocality: 'Shepparton',
            addressRegion: 'VIC',
            postalCode: '3630',
            addressCountry: 'AU',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: -36.3833,
            longitude: 145.4000,
          },
          hasMap: 'https://www.google.com/maps?cid=2822930396149587949',
          areaServed: {
            '@type': 'Place',
            name: 'Shepparton, Goulburn Valley, Victoria, Australia',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ],
              opens: '08:00',
              closes: '18:00',
            },
          ],
          priceRange: '$$',
          paymentAccepted: 'NDIS',
          currenciesAccepted: 'AUD',
          taxID: '32659000978',
          sameAs: [
            'https://www.facebook.com/brightsupportcare',
            'https://www.instagram.com/bright.support/',
            'https://www.linkedin.com/company/brightsupport',
            'https://maps.google.com/?cid=2822930396149587949',
          ],
          containedInPlace: { '@id': `${baseUrl}/#place-shepparton` },
          ...data,
        };

      case 'Service':
        {
          const serviceUrl = typeof data?.url === 'string' ? data.url : `${baseUrl}/`;
          return {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${serviceUrl}#service`,
            serviceType: data?.serviceType || 'Supported Independent Living (SIL)',
            provider: {
              '@type': 'LocalBusiness',
              '@id': `${baseUrl}/#organization`,
              name: 'Bright Support',
            },
            areaServed: data?.areaServed || 'Shepparton, Australia',
            description:
              data?.description ||
              'NDIS Supported Independent Living (SIL) services helping participants live independently with 24/7 support, personal care and daily living assistance.',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl,
              availableLanguage: ['English', 'Chinese', 'Arabic', 'Vietnamese'],
            },
            ...data,
          };
        }

      case 'FAQPage':
        {
          const rawQuestions = (data?.questions as Array<Record<string, unknown>>) || [];
          const formattedQuestions = rawQuestions.map((q) => {
            if (q['@type'] === 'Question') return q;
            return {
              '@type': 'Question',
              name: q.name || q.question || '',
              acceptedAnswer: {
                '@type': 'Answer',
                text: (q.acceptedAnswer as Record<string, string>)?.text || q.answer || '',
              },
            };
          });

          return {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: data?.mainEntity || formattedQuestions,
          };
        }

      case 'WebPage':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${baseUrl}/#webpage`,
          url: `${baseUrl}/`,
          name: 'NDIS Provider Shepparton | Disability Support Services | Bright Support',
          description:
            'Looking for trusted NDIS provider in Shepparton? Bright Support offers personalized disability support services, home care & support workers. Contact us today.',
          isPartOf: { '@id': `${baseUrl}/#website` },
          about: { '@id': `${baseUrl}/#organization` },
          inLanguage: 'en-AU',
          ...data,
        };

      case 'BlogPosting': {
        const pageUrl = typeof data?.url === 'string' ? data.url : `${baseUrl}/blog/`;
        const rawImage = typeof data?.image === 'string' ? data.image : '';
        const imageUrl = rawImage
          ? rawImage.startsWith('http')
            ? rawImage
            : `${baseUrl}${rawImage.startsWith('/') ? rawImage : `/${rawImage}`}`
          : undefined;
        const keywords = Array.isArray(data?.keywords)
          ? data.keywords.filter((keyword): keyword is string => typeof keyword === 'string').join(', ')
          : typeof data?.keywords === 'string'
            ? data.keywords
            : undefined;

        return {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${pageUrl}#article`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl,
          },
          headline: data?.headline,
          description: data?.description,
          ...(imageUrl ? { image: [imageUrl] } : {}),
          datePublished: data?.datePublished,
          dateModified: data?.dateModified,
          author: {
            '@type': 'Organization',
            '@id': `${baseUrl}/#organization`,
            name: typeof data?.authorName === 'string' ? data.authorName : 'Bright Support',
            url: `${baseUrl}/`,
          },
          publisher: {
            '@type': 'Organization',
            '@id': `${baseUrl}/#organization`,
            name: 'Bright Support',
            logo: {
              '@type': 'ImageObject',
              url: `${baseUrl}/images/logo-new-1400.webp`,
            },
          },
          ...(keywords ? { keywords } : {}),
          ...(typeof data?.articleSection === 'string' ? { articleSection: data.articleSection } : {}),
          inLanguage: 'en-AU',
        };
      }

      case 'WebSite':
        return {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: 'Bright Support',
          description: 'Bright Support is an NDIS registered disability support provider in Shepparton, Victoria',
          publisher: { '@id': `${baseUrl}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://www.brightsupport.com.au/?s={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
          inLanguage: 'en-AU',
        };

      case 'BreadcrumbList': {
        const items = data?.items ?? [];
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            ...(crumb.item ? { item: crumb.item } : {}),
          })),
        };
      }

      default:
        return null;
    }
  };

  const structuredData = getStructuredData();

  if (!structuredData) return null;

  // Escape & as \u0026 to prevent HTML parsers from corrupting the JSON
  // inside <script> tags (a well-known browser/HTML5 parser issue).
  const safeJson = JSON.stringify(structuredData).replace(/&/g, '\\u0026');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
