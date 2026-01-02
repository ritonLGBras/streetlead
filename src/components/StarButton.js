import React, { useState, useEffect } from 'react';
import { StarOutlined, StarFilled } from '@ant-design/icons';
import { Button, message, Tooltip } from 'antd';
import { useApp } from '../context/AppContext';

/**
 * StarButton - Reusable component for flagging restaurants
 * Can be used in any view (detail, list, routing, etc.)
 * Works with localStorage (no backend needed)
 */
const StarButton = ({
  restaurant,
  onFlagChange,
  size = 'middle',
  type = 'default',
  showText = false,
  className = '',
}) => {
  const { isInWatchlist, toggleWatchlist, getWatchlistCount } = useApp();
  const [loading, setLoading] = useState(false);
  const [isFlagged, setIsFlagged] = useState(false);

  // Sync with watchlist state
  useEffect(() => {
    setIsFlagged(isInWatchlist(restaurant.id));
  }, [restaurant.id, isInWatchlist]);

  const handleToggleFlag = (e) => {
    // Stop propagation to prevent triggering parent click events
    e.stopPropagation();

    const newFlaggedState = !isFlagged;
    setLoading(true);

    // Simulate a small delay for UX (feel like real API call)
    setTimeout(() => {
      try {
        // Check watchlist limit (Basic tier = 20 slots)
        const WATCHLIST_LIMIT = 20;
        const currentCount = getWatchlistCount();

        if (newFlaggedState && currentCount >= WATCHLIST_LIMIT) {
          message.error({
            content: `You've reached your watchlist limit of ${WATCHLIST_LIMIT} prospects. Remove a prospect or upgrade your plan.`,
            duration: 4,
          });
          setLoading(false);
          return;
        }

        // Toggle the watchlist
        toggleWatchlist(restaurant.id, newFlaggedState);
        setIsFlagged(newFlaggedState);

        // Show success message
        if (newFlaggedState) {
          message.success({
            content: `${restaurant.name} added to watchlist`,
            duration: 2,
          });
        } else {
          message.info({
            content: `${restaurant.name} removed from watchlist`,
            duration: 2,
          });
        }

        // Callback to parent component
        if (onFlagChange) {
          onFlagChange(restaurant.id, newFlaggedState, {
            count: newFlaggedState ? currentCount + 1 : currentCount - 1,
            limit: WATCHLIST_LIMIT,
          });
        }
      } catch (error) {
        console.error('Error toggling flag:', error);
        message.error('Failed to update watchlist');
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  const icon = isFlagged ? (
    <StarFilled style={{ color: '#F59E0B', fontSize: size === 'small' ? '16px' : '20px' }} />
  ) : (
    <StarOutlined style={{ fontSize: size === 'small' ? '16px' : '20px' }} />
  );

  const tooltipText = isFlagged
    ? 'Remove from watchlist'
    : 'Add to watchlist - Get alerts when situation changes';

  if (!showText) {
    // Icon-only button
    return (
      <Tooltip title={tooltipText}>
        <Button
          type={type}
          icon={icon}
          size={size}
          loading={loading}
          onClick={handleToggleFlag}
          className={className}
          style={{
            border: isFlagged ? '1px solid #F59E0B' : undefined,
            backgroundColor: isFlagged ? '#FEF3C7' : undefined,
          }}
        />
      </Tooltip>
    );
  }

  // Button with text
  return (
    <Button
      type={type}
      icon={icon}
      size={size}
      loading={loading}
      onClick={handleToggleFlag}
      className={className}
      style={{
        border: isFlagged ? '1px solid #F59E0B' : undefined,
        backgroundColor: isFlagged ? '#FEF3C7' : undefined,
      }}
    >
      {isFlagged ? 'Flagged' : 'Flag as Great Potential'}
    </Button>
  );
};

export default StarButton;
