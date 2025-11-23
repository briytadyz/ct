import { useCallback, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export function usePortfolioViewTracking() {
  const { user } = useAuth();
  const hasTrackedRef = useRef(false);
  const lastTrackTimeRef = useRef(0);

  const trackView = useCallback(async () => {
    if (!user) return;

    // Prevent duplicate tracks within 5 seconds
    const now = Date.now();
    if (now - lastTrackTimeRef.current < 5000) {
      return;
    }

    try {
      // Record the portfolio view in the database
      const { error: viewError } = await supabase
        .from('portfolio_views')
        .insert({
          portfolio_owner_id: user.id,
          viewed_at: new Date().toISOString(),
        });

      if (viewError && viewError.code !== 'PGRST116') {
        console.error('Error tracking portfolio view:', viewError);
        return;
      }

      lastTrackTimeRef.current = now;
    } catch (err) {
      console.error('Error in portfolio view tracking:', err);
    }
  }, [user]);

  return { trackView };
}
