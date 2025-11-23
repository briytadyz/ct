import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '../lib/supabase';

export interface ContentItem {
  id: string;
  title: string;
  description?: string;
  category?: string;
  thumbnail_url: string;
  content_url: string;
  like_count: number;
  views_count: number;
  is_premium: boolean;
  status: string;
  type: string;
  duration?: string;
  created_at: string;
  publication_destination?: string;
  published_to?: string[];
  deleted_at?: string | null;
  auto_delete_at?: string | null;
  saved?: boolean;
  is_deleted_pending?: boolean;
}

export function useMyContent(userId: string | undefined) {
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const fetchUserContent = useCallback(async () => {
    if (!userId) return;

    try {
      const { data, error: fetchError } = await supabase
        .from('media_page_content')
        .select('*')
        .eq('user_id', userId)
        .neq('status', 'archived')
        .neq('status', 'permanently_deleted')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setContentItems(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching content:', err);
      setError('Failed to load your content');
    } finally {
      setLoading(false);
      hasLoadedRef.current = true;
    }
  }, [userId]);

  useEffect(() => {
    if (!hasLoadedRef.current && userId) {
      fetchUserContent();
    }
  }, [userId, fetchUserContent]);

  useEffect(() => {
    if (!userId) return;

    const contentChannel = supabase
      .channel('public:media_page_content')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'media_page_content',
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            const newItem = payload.new as ContentItem;
            if (newItem.status !== 'archived' && newItem.status !== 'permanently_deleted') {
              setContentItems((prev) => [newItem, ...prev]);
            }
          } else if (payload.eventType === 'UPDATE') {
            const updatedItem = payload.new as ContentItem;
            setContentItems((prev) => {
              const itemIndex = prev.findIndex((item) => item.id === updatedItem.id);
              if (itemIndex === -1) {
                if (updatedItem.status !== 'archived' && updatedItem.status !== 'permanently_deleted') {
                  return [updatedItem, ...prev];
                }
                return prev;
              }

              if (updatedItem.status === 'archived' || updatedItem.status === 'permanently_deleted') {
                return prev.filter((item) => item.id !== updatedItem.id);
              }

              return prev.map((item) =>
                item.id === updatedItem.id ? updatedItem : item
              );
            });
          } else if (payload.eventType === 'DELETE') {
            setContentItems((prev) => prev.filter((item) => item.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      contentChannel.unsubscribe();
    };
  }, [userId]);

  const updateContentItem = useCallback((id: string, updates: Partial<ContentItem>) => {
    setContentItems((prev) => {
      const itemIndex = prev.findIndex((item) => item.id === id);
      if (itemIndex === -1) {
        const newItem = { ...updates, id } as ContentItem;
        return [newItem, ...prev];
      }
      return prev.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      );
    });
  }, []);

  const removeContentItem = useCallback((id: string) => {
    setContentItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    contentItems,
    loading,
    error,
    updateContentItem,
    removeContentItem,
    refetch: fetchUserContent,
  };
}
