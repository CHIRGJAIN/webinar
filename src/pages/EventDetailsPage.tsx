import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Heart,
  MapPin,
  Play,
  Share2,
  Star,
  Users,
  Video,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { EventCard } from "@/components/EventCard";
import { EventCardSkeletonGrid, TextSkeleton } from "@/components/Skeletons";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Seo } from "@/components/Seo";
import {
  addReview,
  getEventBySlug,
  getEventReviews,
  getRelatedEvents,
  listCategories,
  listHosts,
  purchaseTicket,
  registerForEvent,
} from "@/lib/mockApi";
import { absoluteUrl, buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";
import {
  cn,
  downloadICS,
  formatDuration,
  formatEventDate,
  formatEventDateRange,
  formatPrice,
  getInitials,
} from "@/lib/utils";
import { useAuthStore, useUiStore, useUserDataStore } from "@/store";
import { Review } from "@/types";
import { toast } from "sonner";

const statusConfig = {
  live: { label: "LIVE", className: "badge-live" },
  upcoming: { label: "Upcoming", className: "badge-upcoming" },
  ended: { label: "Ended", className: "badge-ended" },
  draft: { label: "Draft", className: "bg-muted text-muted-foreground" },
  cancelled: { label: "Cancelled", className: "bg-destructive/20 text-destructive" },
};

const formatLabels = {
  webinar: "Webinar",
  workshop: "Workshop",
  conference: "Conference",
  meeting: "Meeting",
  recording: "Recording",
};

const platformLabels: Record<string, string> = {
  zoom: "Zoom",
  "google-meet": "Google Meet",
  custom: "Custom",
  "in-person": "In person",
};

export default function EventDetailsPage() {
  const { slug } = useParams();
  const { user, isAuthenticated } = useAuthStore();
  const { openAuthDialog } = useUiStore();
  const {
    addRegistration,
    addPurchase,
    addRecentlyViewed,
    isRegistered,
    isInWishlist,
    toggleWishlist,
    purchases,
  } = useUserDataStore();

  const { data: event, isLoading } = useQuery({
    queryKey: ["event", slug],
    queryFn: () => (slug ? getEventBySlug(slug) : Promise.resolve(null)),
  });

  const { data: hosts } = useQuery({
    queryKey: ["hosts"],
    queryFn: listHosts,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: listCategories,
  });

  const { data: relatedEvents } = useQuery({
    queryKey: ["related-events", event?.id],
    queryFn: () => (event ? getRelatedEvents(event.id, 4) : Promise.resolve([])),
    enabled: !!event?.id,
  });

  const { data: reviews } = useQuery({
    queryKey: ["event-reviews", event?.id],
    queryFn: () => (event ? getEventReviews(event.id) : Promise.resolve([])),
    enabled: !!event?.id,
  });

  const [selectedTierId, setSelectedTierId] = useState<string | undefined>(undefined);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [submittingRegistration, setSubmittingRegistration] = useState(false);

  useEffect(() => {
    if (event?.id) {
      addRecentlyViewed(event.id);
    }
  }, [event?.id, addRecentlyViewed]);

  useEffect(() => {
    if (!selectedTierId && event?.pricing.tiers?.length) {
      setSelectedTierId(event.pricing.tiers[0].id);
    }
  }, [event?.pricing.tiers, selectedTierId]);

  const host = useMemo(
    () => hosts?.find((item) => item.id === event?.hostId),
    [hosts, event?.hostId],
  );

  const category = useMemo(
    () => categories?.find((item) => item.id === event?.categoryId),
    [categories, event?.categoryId],
  );

  const learningPoints = useMemo(() => {
    if (!event) return [];
    const primaryTag = event.tags[0] || "the topic";
    const hostOrg = host?.company || "leading teams";
    return [
      `Core ideas in ${primaryTag}`,
      `Frameworks used by ${hostOrg}`,
      "Live walkthroughs with real examples",
      "Actionable takeaways and resources",
    ];
  }, [event, host?.company]);

  const audiencePoints = useMemo(() => {
    if (!event) return [];
    const levelMap: Record<string, string> = {
      beginner: "New learners and career switchers",
      intermediate: "Practitioners with some experience",
      advanced: "Advanced builders and team leads",
      all: "Anyone looking to level up",
    };
    const categoryLabel = category?.name ? `People exploring ${category.name.toLowerCase()}` : "Teams building new skills";
    const formatLabel =
      event.format === "workshop"
        ? "Hands-on learners who want guided practice"
        : "Professionals looking for practical takeaways";
    return [levelMap[event.level] || levelMap.all, categoryLabel, formatLabel];
  }, [event, category?.name]);

  const accessPoints = useMemo(() => {
    if (!event) return [];
    const accessLine =
      event.platform.type === "in-person"
        ? "Location shared after registration"
        : "Join link shared after registration";
    return [
      accessLine,
      "Join 10 minutes early for a quick tech check",
      "Recording available after the session ends",
    ];
  }, [event]);

  const status = event ? statusConfig[event.status] : null;
  const inWishlist = event ? isInWishlist(event.id) : false;
  const alreadyRegistered = event ? isRegistered(event.id) : false;
  const alreadyPurchased = event ? purchases.some((purchase) => purchase.eventId === event.id) : false;

  const selectedTier = event?.pricing.tiers?.find((tier) => tier.id === selectedTierId);
  const showJoinLink = event?.status === "live" && event.platform.link;
  const showRecording = event?.status === "ended" && event.recordingUrl;
  const allReviews = [...(reviews || []), ...localReviews];
  const canonicalUrl = event ? absoluteUrl(`/events/${event.slug}`) : absoluteUrl("/explore");
  const breadcrumbItems = event
    ? [
        { label: "Home", href: "/" },
        { label: "Explore", href: "/explore" },
        { label: event.title },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Explore", href: "/explore" },
        { label: "Event" },
      ];

  const faqSchema =
    event?.faqs?.length
      ? buildFaqSchema(event.faqs.map((faq) => ({ question: faq.question, answer: faq.answer })))
      : null;

  const eventStatusMap: Record<string, string> = {
    upcoming: "EventScheduled",
    live: "EventScheduled",
    ended: "EventCompleted",
    cancelled: "EventCancelled",
    draft: "EventScheduled",
  };

  const eventSchema = event
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: event.title,
        description: event.description,
        startDate: event.startDate,
        endDate: event.endDate,
        eventStatus: `https://schema.org/${eventStatusMap[event.status] || "EventScheduled"}`,
        eventAttendanceMode:
          event.platform.type === "in-person"
            ? "https://schema.org/OfflineEventAttendanceMode"
            : "https://schema.org/OnlineEventAttendanceMode",
        location:
          event.platform.type === "in-person"
            ? {
                "@type": "Place",
                name: event.platform.address || "In-person venue",
                address: event.platform.address || "Location shared after registration",
              }
            : {
                "@type": "VirtualLocation",
                url: event.platform.link || canonicalUrl,
              },
        image: [event.thumbnail],
        organizer: {
          "@type": "Organization",
          name: host?.name || "ScholarX",
          url: host ? absoluteUrl(`/hosts/${host.username}`) : absoluteUrl("/"),
        },
        performer: event.speakers.map((speaker) => ({
          "@type": "Person",
          name: speaker.name,
          jobTitle: speaker.title,
        })),
        offers: {
          "@type": "Offer",
          price: event.pricing.type === "free" ? "0" : `${event.pricing.tiers?.[0]?.price || 0}`,
          priceCurrency: event.pricing.tiers?.[0]?.currency || "USD",
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
      }
    : null;

  const pageSchema = [
    buildBreadcrumbSchema(
      breadcrumbItems.map((item, index) => ({
        name: item.label,
        path:
          item.href ||
          (event && index === breadcrumbItems.length - 1
            ? `/events/${event.slug}`
            : "/explore"),
      })),
    ),
    ...(faqSchema ? [faqSchema] : []),
    ...(eventSchema ? [eventSchema] : []),
  ];

  const handleShare = () => {
    if (!event) return;
    navigator.clipboard.writeText(`${window.location.origin}/events/${event.slug}`);
    toast.success("Event link copied to clipboard");
  };

  const handleWishlist = () => {
    if (!event) return;
    const added = toggleWishlist(event.id);
    toast.success(added ? "Added to wishlist" : "Removed from wishlist");
  };

  const handleRegister = async () => {
    if (!event) return;
    if (!isAuthenticated || !user) {
      openAuthDialog("login");
      return;
    }

    try {
      setSubmittingRegistration(true);
      if (event.pricing.type === "free") {
        const registration = await registerForEvent(event.id, user.id);
        addRegistration(registration);
        toast.success("You are registered");
      } else if (selectedTier) {
        const purchase = await purchaseTicket(
          event.id,
          user.id,
          selectedTier.id,
          selectedTier.price,
          selectedTier.currency,
        );
        addPurchase(purchase);
        toast.success("Ticket purchased");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmittingRegistration(false);
    }
  };

  const handleReviewSubmit = async (eventSubmit: React.FormEvent) => {
    eventSubmit.preventDefault();
    if (!event) return;
    if (!isAuthenticated || !user) {
      openAuthDialog("login");
      return;
    }

    try {
      setSubmittingReview(true);
      const newReview = await addReview({
        eventId: event.id,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar || "",
        rating: Number(reviewRating),
        comment: reviewComment,
      });
      setLocalReviews((current) => [newReview, ...current]);
      setReviewComment("");
      setReviewRating("5");
      toast.success("Review submitted");
    } catch (error) {
      toast.error("Unable to submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-12">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <TextSkeleton lines={6} />
          <div className="h-72 shimmer rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!event || !status) {
    return (
      <div className="container py-16">
        <Seo
          title="Event not found"
          description="The event you are looking for is unavailable. Explore upcoming webinars and workshops on ScholarX."
          noIndex
          schema={[
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Explore", path: "/explore" },
              { name: "Event not found", path: "/explore" },
            ]),
          ]}
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Event not found</h1>
          <p className="text-muted-foreground mb-6">
            The event you are looking for might have been removed or moved.
          </p>
          <Link to="/explore">
            <Button>Explore events</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Seo
        title={event.title}
        description={`${event.subtitle} Join this ${formatLabels[event.format].toLowerCase()} on ${formatEventDate(event.startDate, false)}.`}
        image={event.thumbnail}
        type="article"
        canonical={canonicalUrl}
        schema={pageSchema}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-10 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] items-center">
            <div>
              <Breadcrumbs items={breadcrumbItems} className="mb-4" />
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className={cn("text-xs", status.className)}>{status.label}</Badge>
                <Badge variant="outline">{formatLabels[event.format]}</Badge>
                {event.isFeatured && <Badge className="bg-accent text-accent-foreground">Featured</Badge>}
                {category && <Badge variant="secondary">{category.name}</Badge>}
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">{event.title}</h1>
              <p className="text-muted-foreground text-lg mb-6">{event.subtitle}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {formatEventDateRange(event.startDate, event.endDate)}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {formatDuration(event.duration)}
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {event.language}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <Button variant="outline" onClick={() => downloadICS(event)}>
                  Add to calendar
                </Button>
                <Button variant="outline" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" onClick={handleWishlist}>
                  <Heart className={cn("w-4 h-4 mr-2", inWishlist && "fill-destructive text-destructive")} />
                  {inWishlist ? "Saved" : "Save"}
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border shadow-elevated">
                <OptimizedImage
                  src={event.thumbnail}
                  alt={`${event.title} event cover`}
                  className="w-full h-full object-cover"
                  width={960}
                  height={600}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-3">About this event</h2>
              <p className="text-muted-foreground leading-relaxed">{event.description}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6 text-sm">
                <div className="flex items-start gap-2">
                  <Users className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Capacity</p>
                    <p className="text-muted-foreground">{event.capacity} seats</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Globe className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Timezone</p>
                    <p className="text-muted-foreground">{event.timezone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">
                      {event.platform.type === "in-person"
                        ? event.platform.address || "Location shared after registration"
                        : platformLabels[event.platform.type] || event.platform.type}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-4">What to expect</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="font-semibold mb-3">What you will learn</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {learningPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Who should attend</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {audiencePoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Access details</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {accessPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-4">Agenda</h2>
              <div className="space-y-3">
                {event.agenda.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="text-sm text-muted-foreground w-20 shrink-0">
                      {item.time}
                    </div>
                    <div className="flex-1 border-l pl-4">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.duration} min</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-4">Speakers</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {event.speakers.map((speaker) => (
                  <div key={speaker.name} className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={speaker.avatar}
                        alt={`${speaker.name} avatar`}
                        loading="lazy"
                        decoding="async"
                      />
                      <AvatarFallback>{getInitials(speaker.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{speaker.name}</p>
                      <p className="text-sm text-muted-foreground">{speaker.title}</p>
                      <p className="text-sm text-muted-foreground mt-2">{speaker.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-4">FAQs</h2>
              <Accordion type="single" collapsible>
                {event.faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`faq-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-4">Reviews</h2>
              <div className="space-y-4">
                {allReviews.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No reviews yet. Be the first to share your thoughts.
                  </p>
                ) : (
                  allReviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={review.userAvatar}
                            alt={`${review.userName} avatar`}
                            loading="lazy"
                            decoding="async"
                          />
                          <AvatarFallback>{getInitials(review.userName)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{review.userName}</p>
                          <div className="flex items-center gap-1 text-warning">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Star
                                key={index}
                                className={cn(
                                  "w-3.5 h-3.5",
                                  index < review.rating
                                    ? "fill-warning text-warning"
                                    : "text-muted-foreground/40",
                                )}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground ml-auto">
                          {formatEventDate(review.createdAt, false)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-3">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleReviewSubmit} className="mt-6 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Select value={reviewRating} onValueChange={setReviewRating}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Rating" />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <SelectItem key={rating} value={rating.toString()}>
                          {rating} stars
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button type="submit" disabled={submittingReview || !reviewComment}>
                    Submit review
                  </Button>
                </div>
                <Textarea
                  value={reviewComment}
                  onChange={(eventChange) => setReviewComment(eventChange.target.value)}
                  placeholder="Share what you liked and what could be improved"
                  rows={4}
                />
              </form>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Related events</h2>
                <Link to="/explore">
                  <Button variant="ghost" size="sm">
                    View all
                  </Button>
                </Link>
              </div>
              {relatedEvents?.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {relatedEvents.map((related) => (
                    <EventCard key={related.id} event={related} variant="featured" />
                  ))}
                </div>
              ) : (
                <EventCardSkeletonGrid count={2} />
              )}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <Card>
              <CardHeader>
                <CardTitle>Registration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {event.pricing.type === "free" ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">Free to attend</p>
                    <Button
                      className="w-full bg-gradient-primary"
                      onClick={handleRegister}
                      disabled={submittingRegistration || alreadyRegistered}
                    >
                      {alreadyRegistered ? "Registered" : "Register for free"}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <RadioGroup value={selectedTierId} onValueChange={setSelectedTierId} className="space-y-3">
                      {event.pricing.tiers?.map((tier) => (
                        <label
                          key={tier.id}
                          className={cn(
                            "flex items-start gap-3 rounded-lg border p-3 cursor-pointer",
                            selectedTierId === tier.id && "border-primary",
                          )}
                        >
                          <RadioGroupItem value={tier.id} className="mt-1" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium">{tier.name}</p>
                              <span className="font-semibold">
                                {formatPrice(tier.price, tier.currency)}
                              </span>
                            </div>
                            <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                              {tier.benefits.map((benefit) => (
                                <li key={benefit}>- {benefit}</li>
                              ))}
                            </ul>
                          </div>
                        </label>
                      ))}
                    </RadioGroup>
                    <Button
                      className="w-full bg-gradient-primary"
                      onClick={handleRegister}
                      disabled={submittingRegistration || alreadyPurchased}
                    >
                      {alreadyPurchased ? "Ticket purchased" : "Purchase ticket"}
                    </Button>
                  </div>
                )}

                {showJoinLink && (
                  <Button asChild variant="outline" className="w-full">
                    <a href={event.platform.link} target="_blank" rel="noreferrer">
                      <Play className="w-4 h-4 mr-2" />
                      Join live session
                    </a>
                  </Button>
                )}

                {showRecording && (
                  <Button asChild variant="outline" className="w-full">
                    <a href={event.recordingUrl} target="_blank" rel="noreferrer">
                      <Video className="w-4 h-4 mr-2" />
                      Watch recording
                    </a>
                  </Button>
                )}

                <div className="text-xs text-muted-foreground">
                  Next session: {formatEventDate(event.startDate)}
                </div>
                <div className="text-xs text-muted-foreground">
                  By registering you agree to the{" "}
                  <Link to="/policies/terms" className="text-primary hover:underline">
                    terms of service
                  </Link>
                  .
                </div>
              </CardContent>
            </Card>

            {host && (
              <Card>
                <CardHeader>
                  <CardTitle>Host</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link to={`/hosts/${host.username}`} className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={host.avatar}
                        alt={`${host.name} avatar`}
                        loading="lazy"
                        decoding="async"
                      />
                      <AvatarFallback>{getInitials(host.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{host.name}</p>
                      <p className="text-sm text-muted-foreground">{host.title}</p>
                    </div>
                  </Link>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      {host.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {host.followerCount.toLocaleString()} followers
                    </div>
                  </div>
                  <Link to={`/hosts/${host.username}`}>
                    <Button variant="outline" className="w-full">
                      View host profile
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
