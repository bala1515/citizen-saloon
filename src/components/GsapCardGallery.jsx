import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import RevealHeading from './RevealHeading'
import { SectionLabel } from './EditorialSections'
import { priceMenu as defaultPriceMenu } from '../data/salonContent'

function getLowestPrice(sections) {
  const values = sections.flatMap(section =>
    section.items.map(item => Number(String(item.price).replace(/[^\d]/g, ''))),
  ).filter(n => !Number.isNaN(n) && n > 0)
  return values.length ? `₹${Math.min(...values)}` : ''
}

export default function GsapCardGallery({ menu = defaultPriceMenu, phoneUrl, phone }) {
  const reduced = useReducedMotion()
  const [openIds, setOpenIds] = useState(() => (menu[0] ? [menu[0].id] : []))

  const allExpanded = openIds.length === menu.length
  const totalServices = menu.reduce(
    (sum, group) => sum + group.sections.reduce((subSum, sec) => subSum + sec.items.length, 0),
    0,
  )

  const toggleGroup = id => {
    setOpenIds(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]))
  }

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : menu.map(group => group.id))
  }

  return (
    <section className="service-menu-section section" id="services" aria-labelledby="services-heading">
      <div className="section-heading">
        <div>
          <SectionLabel number="01">Price menu</SectionLabel>
          <RevealHeading id="services-heading">
            Citizen Hub.<br />
            <em>Price menu.</em>
          </RevealHeading>
        </div>
      </div>

      <div className="service-menu-toolbar">
        <p className="service-menu-count" role="status">
          {menu.length} categories · {totalServices} services · Prices in ₹
        </p>
        <button type="button" className="service-toggle-all" onClick={toggleAll}>
          {allExpanded ? 'Collapse all −' : 'Expand all +'}
        </button>
      </div>

      <div className="service-menu-list price-accordion-list">
        {menu.map((group, groupIndex) => {
          const isOpen = openIds.includes(group.id)
          const itemCount = group.sections.reduce((sum, sec) => sum + sec.items.length, 0)
          const startingPrice = getLowestPrice(group.sections)
          const headerId = `accordion-header-${group.id}`
          const panelId = `accordion-panel-${group.id}`

          return (
            <div className={`price-accordion-item${isOpen ? ' is-open' : ''}`} key={group.id}>
              <h3 className="price-accordion-heading">
                <button
                  type="button"
                  id={headerId}
                  className="price-accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="price-accordion-left">
                    <span className="price-accordion-index" aria-hidden="true">
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="price-accordion-title">{group.title}</span>
                  </span>
                  <span className="price-accordion-right">
                    <span className="price-accordion-meta">
                      {itemCount} {itemCount === 1 ? 'service' : 'services'}
                      {startingPrice ? ` · From ${startingPrice}` : ''}
                    </span>
                    <span className="price-accordion-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="price-accordion-collapse"
                    initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="price-accordion-panel">
                      {group.sections.map((section, secIndex) => (
                        <div className="price-subsection" key={section.title || secIndex}>
                          {section.title && (
                            <h4 className="price-subsection-title">{section.title}</h4>
                          )}
                          <ul className="price-items-list">
                            {section.items.map((item, itemIndex) => (
                              <li className="price-item-row" key={`${item.name}-${itemIndex}`}>
                                <div className="price-item-info">
                                  <span className="price-item-name">{item.name}</span>
                                  {item.details && (
                                    <span className="price-item-details">{item.details}</span>
                                  )}
                                </div>
                                <span className="price-item-dots" aria-hidden="true" />
                                <span className="price-item-value">{item.price}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div className="service-note">
        <p>Not sure where to begin? Let&apos;s talk about your next look.</p>
        <a href={phoneUrl}>
          Call {phone} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
