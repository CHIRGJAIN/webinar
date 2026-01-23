import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, BadgeCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Host } from '@/types';
import { cn, formatNumber, getInitials } from '@/lib/utils';

interface HostCardProps {
  host: Host;
  variant?: 'default' | 'compact';
  className?: string;
}

export function HostCard({ host, variant = 'default', className }: HostCardProps) {
  if (variant === 'compact') {
    return (
      <Link to={`/hosts/${host.username}`}>
        <motion.div 
          className={cn(
            "flex items-center gap-3 p-3 rounded-xl bg-card border hover:border-primary/20 transition-all",
            className
          )}
          whileHover={{ y: -2 }}
        >
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={host.avatar}
              alt={`${host.name} avatar`}
              loading="lazy"
              decoding="async"
            />
            <AvatarFallback>{getInitials(host.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-medium text-sm truncate">{host.name}</span>
              {host.verified && (
                <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
              )}
            </div>
            <p className="text-xs text-muted-foreground truncate">{host.title}</p>
          </div>
        </motion.div>
      </Link>
    );
  }
  
  return (
    <Link to={`/hosts/${host.username}`}>
      <motion.div 
        className={cn(
          "card-elevated p-5 text-center",
          className
        )}
        whileHover={{ y: -4 }}
      >
        <Avatar className="h-20 w-20 mx-auto mb-4">
          <AvatarImage
            src={host.avatar}
            alt={`${host.name} avatar`}
            loading="lazy"
            decoding="async"
          />
          <AvatarFallback className="text-xl">{getInitials(host.name)}</AvatarFallback>
        </Avatar>
        
        <div className="flex items-center justify-center gap-1 mb-1">
          <h3 className="font-semibold">{host.name}</h3>
          {host.verified && (
            <BadgeCheck className="w-4 h-4 text-primary" />
          )}
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">{host.title}</p>
        
        {host.badges.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1 mb-4">
            {host.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} variant="secondary" className="text-[10px]">
                {badge}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-warning text-warning" />
            <span>{host.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{formatNumber(host.followerCount)}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
