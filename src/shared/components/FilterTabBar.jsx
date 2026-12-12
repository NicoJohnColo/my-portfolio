import React from 'react';
import ScrollableTabStrip from './ScrollableTabStrip';

/**
 * Reusable comic-styled scrollable filter tab bar used across Projects and GitHub.
 */
const FilterTabBar = ({ items, activeItem, ariaLabel, onSelect }) => (
  <ScrollableTabStrip
    items={items}
    activeKey={activeItem}
    ariaLabel={ariaLabel}
    listClassName="comic-filter-tabs"
    renderTab={(item, _, revealChild) => (
      <button
        key={item}
        type="button"
        role="tab"
        aria-selected={activeItem === item}
        className={`comic-filter-btn ${activeItem === item ? 'active' : ''}`}
        onClick={(e) => {
          onSelect(item);
          revealChild(e.currentTarget);
        }}
      >
        <span className="filter-star">★</span>
        <span className="filter-label">{item}</span>
      </button>
    )}
  />
);

export default React.memo(FilterTabBar);
