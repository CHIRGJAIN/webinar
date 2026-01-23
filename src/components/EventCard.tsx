import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Users, 
  Star, 
  Heart, 
  Share2,
  Play,
  Video
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { OptimizedImage } from '@/components/OptimizedImage';
import { Event, Host } from '@/types';
import { cn, formatEventDate, formatDuration, formatPrice, getInitials } from '@/lib/utils';
import { useUserDataStore } from '@/store';
import { toast } from 'sonner';

interface EventCardProps {
  event: Event;
  host?: Host;
  variant?: 'default' | 'compact' | 'featured';
  className?: string;
}

const statusConfig = {
  live: { label: 'LIVE', className: 'badge-live' },
  upcoming: { label: 'Upcoming', className: 'badge-upcoming' },
  ended: { label: 'Ended', className: 'badge-ended' },
  draft: { label: 'Draft', className: 'bg-muted text-muted-foreground' },
  cancelled: { label: 'Cancelled', className: 'bg-destructive/20 text-destructive' },
};

const formatBadge = {
  webinar: 'Webinar',
  workshop: 'Workshop',
  conference: 'Conference',
  meeting: 'Meeting',
  recording: 'Recording',
};

export function EventCard({ event, host, variant = 'default', className }: EventCardProps) {
  const { isInWishlist, toggleWishlist } = useUserDataStore();
  const inWishlist = isInWishlist(event.id);
  
  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(event.id);
    toast.success(added ? 'Added to wishlist' : 'Removed from wishlist');
  };
  
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/events/${event.slug}`);
    toast.success('Link copied to clipboard');
  };
  
  const status = statusConfig[event.status];
  
  if (variant === 'compact') {
    return (
      <Link to={`/events/${event.slug}`}>
        <motion.div 
          className={cn(
            "flex gap-4 p-3 rounded-xl bg-card border hover:border-primary/20 transition-all hover:shadow-card",
            className
          )}
          whileHover={{ y: -2 }}
        >
          <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0">
            <OptimizedImage
              src={event.thumbnail}
              alt={`${event.title} event cover`}
              className="w-full h-full object-cover"
              width={320}
              height={180}
              sizes="96px"
            />
            {event.status === 'live' && (
              <div className="absolute top-1 left-1">
                <Badge className="badge-live text-[10px] h-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-current mr-1 animate-pulse" />
                  LIVE
                </Badge>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm line-clamp-1">{event.title}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatEventDate(event.startDate)}
            </p>
            <div className="flex items-center gap-2 mt-1">
              {event.pricing.type === 'free' ? (
                <Badge variant="secondary" className="text-[10px] h-5">Free</Badge>
              ) : (
                <span className="text-xs font-medium text-primary">
                  {formatPrice(event.pricing.tiers?.[0]?.price || 0)}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }
  
  if (variant === 'featured') {
    return (
      <Link to={`/events/${event.slug}`}>
        <motion.div 
          className={cn(
            "group relative overflow-hidden rounded-2xl bg-card border",
            className
          )}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
        >
          {/* Image */}
          <div className="relative aspect-[16/9] overflow-hidden">
            <OptimizedImage
              src={event.thumbnail}
              alt={`${event.title} event cover`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              width={960}
              height={540}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Status Badge */}
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className={cn("text-xs", status.className)}>
                {event.status === 'live' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
                )}
                {status.label}
              </Badge>
              {event.isFeatured && (
                <Badge className="bg-accent text-accent-foreground">Featured</Badge>
              )}
            </div>
            
            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                size="icon" 
                variant="secondary" 
                className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={handleWishlist}
              >
                <Heart className={cn("w-4 h-4", inWishlist && "fill-destructive text-destructive")} />
              </Button>
              <Button 
                size="icon" 
                variant="secondary" 
                className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Bottom Info */}
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="font-display text-xl font-bold text-white line-clamp-2">
                {event.title}
              </h3>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={host?.avatar || event.speakers[0]?.avatar}
                  alt={host?.name || event.speakers[0]?.name || 'Host avatar'}
                  loading="lazy"
                  decoding="async"
                />
                <AvatarFallback>
                  {getInitials(host?.name || event.speakers[0]?.name || 'U')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium line-clamp-1">
                  {host?.name || event.speakers[0]?.name}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {host?.title || event.speakers[0]?.title}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatEventDate(event.startDate, false)}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDuration(event.duration)}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {event.rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-warning text-warning" />
                    <span className="text-sm font-medium">{event.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({event.reviewCount})
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{event.registeredCount}</span>
                </div>
              </div>
              
              {event.pricing.type === 'free' ? (
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  Free
                </Badge>
              ) : (
                <span className="font-semibold text-primary">
                  {formatPrice(event.pricing.tiers?.[0]?.price || 0)}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }
  
  // Default variant
  return (
    <Link to={`/events/${event.slug}`}>
      <motion.div 
        className={cn(
          "group card-elevated overflow-hidden",
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          <OptimizedImage
            src={event.thumbnail}
            alt={`${event.title} event cover`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            width={800}
            height={450}
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
          
          {/* Status Badge */}
          <div className="absolute top-2 left-2 flex gap-1.5">
            <Badge className={cn("text-[10px]", status.className)}>
              {event.status === 'live' && (
                <span className="w-1.5 h-1.5 rounded-full bg-current mr-1 animate-pulse" />
              )}
              {status.label}
            </Badge>
            <Badge variant="outline" className="text-[10px] bg-background/80 backdrop-blur-sm">
              {formatBadge[event.format]}
            </Badge>
          </div>
          
          {/* Recording indicator */}
          {event.status === 'ended' && event.recordingUrl && (
            <div className="absolute bottom-2 right-2">
              <Badge className="badge-recording text-[10px]">
                <Video className="w-3 h-3 mr-1" />
                Recording
              </Badge>
            </div>
          )}
          
          {/* Quick Actions */}
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-7 w-7 rounded-full bg-background/80 backdrop-blur-sm"
              onClick={handleWishlist}
            >
              <Heart className={cn("w-3.5 h-3.5", inWishlist && "fill-destructive text-destructive")} />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-7 w-7 rounded-full bg-background/80 backdrop-blur-sm"
              onClick={handleShare}
            >
              <Share2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          
          <div className="flex items-center gap-2 mt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage
                src={host?.avatar || event.speakers[0]?.avatar}
                alt={host?.name || event.speakers[0]?.name || 'Host avatar'}
                loading="lazy"
                decoding="async"
              />
              <AvatarFallback className="text-[10px]">
                {getInitials(host?.name || event.speakers[0]?.name || 'U')}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground line-clamp-1">
              {host?.name || event.speakers[0]?.name}
            </span>
          </div>
          
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatEventDate(event.startDate, false)}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(event.duration)}
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-3 border-t">
            <div className="flex items-center gap-2">
              {event.rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                  <span className="text-xs font-medium">{event.rating}</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span className="text-xs">{event.registeredCount}</span>
              </div>
            </div>
            
            {event.pricing.type === 'free' ? (
              <Badge variant="secondary" className="text-[10px] badge-free">
                Free
              </Badge>
            ) : (
              <span className="text-sm font-semibold">
                {formatPrice(event.pricing.tiers?.[0]?.price || 0)}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
