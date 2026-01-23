import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { 
  ArrowRight, 
  Search, 
  Calendar,
  Play,
  Sparkles,
  Building,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { EventCard } from '@/components/EventCard';
import { HostCard } from '@/components/HostCard';
import { EventCardSkeleton, EventCardSkeletonGrid } from '@/components/Skeletons';
import { OptimizedImage } from '@/components/OptimizedImage';
import { Seo } from '@/components/Seo';
import { 
  getUpcomingEvents, 
  getFeaturedEvents, 
  getTopHosts, 
  getTrendingTags,
  getLiveEvents
} from '@/lib/mockApi';
import { 
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '@/lib/seo';
import type { Event } from '@/types';
import { useEffect, useRef, useState } from 'react';

const trustLogos = [
  'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta', 'Netflix'
];

const howItWorks = [
  {
    title: 'Discover your topic',
    description: 'Filter by category, level, or format to find the right session.',
    icon: Search,
  },
  {
    title: 'Reserve your seat',
    description: 'Register in seconds, sync your calendar, and get reminders.',
    icon: Calendar,
  },
  {
    title: 'Join live or replay',
    description: 'Attend live Q&A or watch the recording when it suits you.',
    icon: Play,
  },
];

const experienceHighlights = [
  'Live chat and moderated Q&A for every session',
  'Session replays, slides, and curated takeaways',
  'Verified hosts and community-first guidelines',
];

const homeFaqs = [
  {
    question: 'How do I find webinars near me?',
    answer:
      'Browse upcoming sessions and filter by topic or time zone to find live events that fit your schedule.',
    linkHref: '/explore',
    linkLabel: 'Browse live events',
  },
  {
    question: 'Do you offer training for San Francisco teams?',
    answer:
      'Yes. We support hybrid learning programs for teams across the San Francisco Bay Area and remote offices.',
    linkHref: '/for-organizations',
    linkLabel: 'Explore organization plans',
  },
  {
    question: 'Can I host a workshop for my community?',
    answer:
      'Absolutely. Create a free or ticketed event in minutes with built-in reminders and recording delivery.',
    linkHref: '/host/events/new',
    linkLabel: 'Host a workshop',
  },
  {
    question: 'How do I get help with setup?',
    answer:
      'Our help center includes guides for hosts, attendees, and organizers along with live support.',
    linkHref: '/help',
    linkLabel: 'Visit the help center',
  },
];

const localHighlights = [
  'Pacific Time scheduling optimized for San Francisco, Oakland, and San Jose teams',
  'Hybrid-ready formats with local meetups plus global streaming',
  'Trusted by Bay Area startups and distributed teams across the US',
];

const localTestimonials = [
  {
    quote:
      'ScholarX streamlined our quarterly training for teams in San Francisco and Austin.',
    name: 'Operations Lead',
    company: 'Bay Area SaaS Team',
  },
  {
    quote:
      'Our product workshops now reach customers near us and across the country.',
    name: 'Community Manager',
    company: 'Fintech Startup',
  },
];

const useCases = [
  {
    title: 'Onboarding and enablement',
    description:
      'Run structured onboarding cohorts, certification sessions, and internal trainings.',
    href: '/for-organizations',
    cta: 'Support team training',
  },
  {
    title: 'Community meetups and AMAs',
    description:
      'Host recurring events for local communities and remote members with easy replays.',
    href: '/explore?format=meeting',
    cta: 'Discover meetups',
  },
  {
    title: 'Product launches and demos',
    description:
      'Showcase new releases with live demos, moderated Q&A, and on-demand recordings.',
    href: '/explore?format=webinar',
    cta: 'See live demos',
  },
];

const heroSlides = [
  {
    id: 'slide-1',
    eyebrow: 'Live keynote',
    title: 'Future of AI Summit',
    subtitle: 'Researchers discuss the next wave of AI systems.',
    stats: ['2,400 attending', 'Starts in 2 hours', 'Free'],
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&h=600&fit=crop',
  },
  {
    id: 'slide-2',
    eyebrow: 'Workshop',
    title: 'Design Systems Sprint',
    subtitle: 'Build a scalable design system in 90 minutes.',
    stats: ['Hands-on labs', 'Includes templates', 'Intermediate'],
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=600&fit=crop',
  },
  {
    id: 'slide-3',
    eyebrow: 'Panel',
    title: 'Leadership Roundtable',
    subtitle: 'Scale your team culture with real playbooks.',
    stats: ['Live Q&A', 'Replay included', 'New'],
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&h=600&fit=crop',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 50 : -50,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -50 : 50,
    scale: 0.98,
  }),
};

const AUTO_SCROLL_INTERVAL = 30;
const AUTO_SCROLL_STEP = 0.8;
const MANUAL_SCROLL_STEP = 320;

type AutoScrollEventSectionProps = {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  events: Event[];
  isLoading?: boolean;
  className?: string;
};

const rotateEvents = (events: Event[], offset: number) => {
  if (events.length === 0) {
    return [];
  }

  const safeOffset = offset % events.length;
  return events.slice(safeOffset).concat(events.slice(0, safeOffset));
};

function AutoScrollEventSection({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = 'View all',
  events,
  isLoading,
  className,
}: AutoScrollEventSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isLoading || isPaused || events.length === 0) {
      return;
    }

    const scroller = scrollRef.current;
    if (!scroller) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const interval = window.setInterval(() => {
      const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
      if (maxScrollLeft <= 0) {
        return;
      }

      const nextScrollLeft = scroller.scrollLeft + AUTO_SCROLL_STEP;
      scroller.scrollLeft = nextScrollLeft >= maxScrollLeft ? 0 : nextScrollLeft;
    }, AUTO_SCROLL_INTERVAL);

    return () => window.clearInterval(interval);
  }, [events.length, isLoading, isPaused]);

  const handleScroll = (direction: 'left' | 'right') => {
    const scroller = scrollRef.current;
    if (!scroller) {
      return;
    }

    const delta = direction === 'right' ? MANUAL_SCROLL_STEP : -MANUAL_SCROLL_STEP;
    scroller.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const sectionClassName = className
    ? `py-16 md:py-20 ${className}`
    : 'py-16 md:py-20';

  return (
    <section className={sectionClassName}>
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              {title}
            </h2>
            {subtitle && (
              <p className="text-muted-foreground mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {viewAllHref && (
            <Link to={viewAllHref}>
              <Button variant="ghost" className="gap-2">
                {viewAllLabel}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="flex gap-6 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <EventCardSkeleton key={index} className="w-64 sm:w-72 shrink-0" />
            ))}
          </div>
        ) : (
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onTouchCancel={() => setIsPaused(false)}
          >
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 md:px-12"
              aria-label={`${title} events`}
            >
              {events.map((event) => (
                <EventCard key={event.id} event={event} className="w-64 sm:w-72 shrink-0" />
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll left"
              className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-1/2 h-10 w-10 rounded-full bg-background/90 shadow-lg backdrop-blur"
              onClick={() => handleScroll('left')}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Scroll right"
              className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 md:translate-x-1/2 h-10 w-10 rounded-full bg-background/90 shadow-lg backdrop-blur"
              onClick={() => handleScroll('right')}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const navigate = useNavigate();
  
  const { data: upcomingEvents, isLoading: loadingUpcoming } = useQuery({
    queryKey: ['upcomingEvents'],
    queryFn: () => getUpcomingEvents(8)
  });
  
  const { data: featuredEvents, isLoading: loadingFeatured } = useQuery({
    queryKey: ['featuredEvents'],
    queryFn: () => getFeaturedEvents(4)
  });
  
  const { data: topHosts } = useQuery({
    queryKey: ['topHosts'],
    queryFn: () => getTopHosts(6)
  });
  
  const { data: trendingTags } = useQuery({
    queryKey: ['trendingTags'],
    queryFn: () => getTrendingTags(12)
  });
  
  const { data: liveEvents } = useQuery({
    queryKey: ['liveEvents'],
    queryFn: getLiveEvents
  });
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(slideTimer);
  }, []);

  const handlePrevSlide = () => {
    setSlideDirection(-1);
    setActiveSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setSlideDirection(1);
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const upcomingEventLineup = upcomingEvents ?? [];
  const scrollSections = [
    {
      id: 'happening',
      title: 'Happening This Week',
      subtitle: "Don't miss these upcoming events",
      viewAllHref: '/explore?dateRange=this-week',
      events: rotateEvents(upcomingEventLineup, 0),
    },
    {
      id: 'workshops',
      title: 'Hands-On Workshops',
      subtitle: 'Build real skills with guided practice sessions',
      viewAllHref: '/explore?format=workshop',
      events: rotateEvents(upcomingEventLineup, 1),
    },
    {
      id: 'ai-demos',
      title: 'AI & ML Live Demos',
      subtitle: 'See the latest models and tools in action',
      viewAllHref: '/explore?tag=ai',
      events: rotateEvents(upcomingEventLineup, 2),
    },
    {
      id: 'leadership',
      title: 'Leadership Roundtables',
      subtitle: 'Strategy conversations with senior operators',
      viewAllHref: '/explore?tag=leadership',
      events: rotateEvents(upcomingEventLineup, 3),
    },
    {
      id: 'productivity',
      title: 'Productivity Sprints',
      subtitle: 'Short sessions to sharpen your workflow',
      viewAllHref: '/explore?tag=productivity',
      events: rotateEvents(upcomingEventLineup, 4),
    },
    {
      id: 'meetups',
      title: 'Community Meetups',
      subtitle: 'Meet peers, share playbooks, and network live',
      viewAllHref: '/explore?format=meeting',
      events: rotateEvents(upcomingEventLineup, 5),
    },
  ];

  const homeSchema = [
    buildOrganizationSchema(),
    buildLocalBusinessSchema(),
    buildWebsiteSchema(),
    buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
    buildFaqSchema(
      homeFaqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
      })),
    ),
  ];
  
  return (
    <div className="min-h-screen">
      <Seo
        title="Live Webinars, Workshops, and Conferences"
        description="Discover expert-led webinars, workshops, and community events. Learn live, join replays, and connect with teams near you on ScholarX."
        schema={homeSchema}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 bg-hero-pattern opacity-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        
        <div className="container relative py-20 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <motion.div 
              className="max-w-3xl text-center lg:text-left"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              {/* Live Now Badge */}
              {liveEvents && liveEvents.length > 0 && (
                <motion.div variants={fadeInUp} className="mb-6">
                  <Link to={`/events/${liveEvents[0].slug}`}>
                    <Badge variant="outline" className="px-4 py-2 gap-2 hover:bg-muted transition-colors">
                      <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                      <span className="text-sm">{liveEvents.length} event{liveEvents.length > 1 ? 's' : ''} live now</span>
                      <ChevronRight className="w-4 h-4" />
                    </Badge>
                  </Link>
                </motion.div>
              )}
              
              <motion.h1 
                variants={fadeInUp}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
              >
                Learn live. Share knowledge.{' '}
                <span className="text-gradient-primary">Build community.</span>
              </motion.h1>
              
              <motion.p 
                variants={fadeInUp}
                className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0"
              >
                Webinars, conferences, workshops, and recordings - hosted by experts worldwide. 
                Join thousands learning together.
              </motion.p>
              
              {/* Search Bar */}
              <motion.form 
                variants={fadeInUp}
                onSubmit={handleSearch}
                className="max-w-xl mx-auto lg:mx-0 mb-8"
              >
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search webinars, topics, or speakers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-32 h-14 text-lg rounded-full border-2 border-muted focus:border-primary"
                  />
                  <Button 
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-gradient-primary hover:opacity-90"
                  >
                    Search
                  </Button>
                </div>
              </motion.form>
              
              {/* CTA Buttons */}
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Link to="/explore">
                  <Button size="lg" className="gap-2 bg-gradient-primary hover:opacity-90">
                    <Play className="w-4 h-4" />
                    Explore Events
                  </Button>
                </Link>
                <Link to="/host/events/new">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Calendar className="w-4 h-4" />
                    Host an Event
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div className="card-elevated overflow-hidden bg-card/80 backdrop-blur-md">
                <AnimatePresence mode="wait" custom={slideDirection}>
                  <motion.div
                    key={heroSlides[activeSlide].id}
                    custom={slideDirection}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <OptimizedImage
                        src={heroSlides[activeSlide].image}
                        alt={`${heroSlides[activeSlide].title} hero`}
                        className="w-full h-full object-cover"
                        width={960}
                        height={600}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={activeSlide === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="bg-white/10 text-white border-white/20 mb-2">
                          {heroSlides[activeSlide].eyebrow}
                        </Badge>
                        <p className="text-xl font-semibold text-white">
                          {heroSlides[activeSlide].title}
                        </p>
                        <p className="text-sm text-white/80">
                          {heroSlides[activeSlide].subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {heroSlides[activeSlide].stats.map((stat) => (
                          <span key={stat} className="px-2 py-1 rounded-full bg-muted">
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 space-y-3">
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    key={heroSlides[activeSlide].id}
                    className="h-full bg-gradient-primary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6.5, ease: 'linear' }}
                    style={{ originX: 0 }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {heroSlides.map((slide, index) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          setSlideDirection(index > activeSlide ? 1 : -1);
                          setActiveSlide(index);
                        }}
                        className="h-2.5 w-2.5 rounded-full transition-colors"
                        aria-label={`Go to ${slide.title}`}
                        style={{
                          backgroundColor:
                            index === activeSlide ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9"
                      onClick={handlePrevSlide}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9"
                      onClick={handleNextSlide}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Trending Topics */}
      {trendingTags && trendingTags.length > 0 && (
        <section className="py-12 border-b bg-muted/30">
          <div className="container">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
              <span className="text-sm font-medium text-muted-foreground shrink-0">
                Trending:
              </span>
              {trendingTags.map((tag) => (
                <Link key={tag.id} to={`/explore?tag=${tag.slug}`}>
                  <Badge 
                    variant="secondary" 
                    className="shrink-0 hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    {tag.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="outline" className="mb-4">How it works</Badge>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              A simple flow for busy learners
            </h2>
            <p className="text-muted-foreground">
              Find your next session, lock in your seat, and learn live with real-time support.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {howItWorks.map((step) => (
              <div key={step.title} className="card-elevated p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {experienceHighlights.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Auto-scroll event sections */}
      {scrollSections.map((section) => (
        <AutoScrollEventSection
          key={section.id}
          title={section.title}
          subtitle={section.subtitle}
          viewAllHref={section.viewAllHref}
          events={section.events}
          isLoading={loadingUpcoming}
        />
      ))}

      {/* Local SEO highlight */}
      <section className="py-16 md:py-20 bg-muted/20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <div>
              <Badge variant="outline" className="mb-4">
                Serving the San Francisco Bay Area
              </Badge>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Why teams in San Francisco choose ScholarX
              </h2>
              <p className="text-muted-foreground mb-6">
                From San Francisco to Oakland and San Jose, ScholarX powers webinars,
                workshops, and community events near you with hybrid-ready delivery.
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {localHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link to="/for-organizations">
                  <Button className="bg-gradient-primary">For Bay Area teams</Button>
                </Link>
                <Link to="/explore">
                  <Button variant="outline">Explore live events</Button>
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Trusted by local teams</h3>
              <div className="space-y-4">
                {localTestimonials.map((testimonial) => (
                  <article key={testimonial.quote} className="card-elevated p-5">
                    <p className="text-sm text-muted-foreground mb-4">
                      "{testimonial.quote}"
                    </p>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.company}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Built for every learning program
              </h2>
              <p className="text-muted-foreground mt-1">
                Use ScholarX for onboarding, community events, and product education.
              </p>
            </div>
            <Link to="/pricing">
              <Button variant="ghost" className="gap-2">
                See pricing
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {useCases.map((useCase) => (
              <article key={useCase.title} className="card-elevated p-6">
                <h3 className="text-lg font-semibold mb-3">{useCase.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{useCase.description}</p>
                <Link to={useCase.href} className="text-sm font-medium text-primary hover:underline">
                  {useCase.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
              Frequently asked questions
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {homeFaqs.map((faq) => (
                <article key={faq.question} className="card-elevated p-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{faq.answer}</p>
                  <Link to={faq.linkHref} className="text-sm font-medium text-primary hover:underline">
                    {faq.linkLabel}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Conferences */}
      {featuredEvents && featuredEvents.length > 0 && (
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-accent">Featured</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">
                  Featured Conferences
                </h2>
              </div>
              <Link to="/explore?format=conference">
                <Button variant="ghost" className="gap-2">
                  View all
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            {loadingFeatured ? (
              <EventCardSkeletonGrid count={4} />
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {featuredEvents.slice(0, 4).map((event) => (
                  <EventCard key={event.id} event={event} variant="featured" />
                ))}
              </div>
            )}
          </div>
        </section>
      )}
      
      {/* Top Hosts */}
      {topHosts && topHosts.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">
                  Top Hosts
                </h2>
                <p className="text-muted-foreground mt-1">
                  Learn from industry experts
                </p>
              </div>
              <Link to="/explore">
                <Button variant="ghost" className="gap-2">
                  View all
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {topHosts.map((host) => (
                <HostCard key={host.id} host={host} />
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* For Organizations Banner */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="card-elevated p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Building className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-primary">For Organizations</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                    Host unlimited events for your team
                  </h2>
                  <ul className="space-y-3 mb-6">
                    {[
                      'Unlimited webinars and workshops',
                      'Custom branding and domains',
                      'Advanced analytics and reporting',
                      'Priority support'
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/for-organizations">
                    <Button className="gap-2 bg-gradient-primary hover:opacity-90">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
                
                <div className="relative">
                  <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center">
                      <Zap className="w-16 h-16 text-primary mx-auto mb-4" />
                      <p className="text-2xl font-bold">Enterprise Ready</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Trust Logos */}
      <section className="py-12 border-y bg-muted/20">
        <div className="container">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Trusted by teams at leading companies
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap opacity-50">
            {trustLogos.map((logo) => (
              <span key={logo} className="text-lg font-semibold text-muted-foreground">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
