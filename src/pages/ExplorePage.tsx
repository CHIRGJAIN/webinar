import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { EventCard } from "@/components/EventCard";
import { EventCardSkeletonGrid } from "@/components/Skeletons";
import { Seo } from "@/components/Seo";
import { listCategories, listEvents, listTags } from "@/lib/mockApi";
import { EventFilters, EventFormat, EventLevel, SortOption } from "@/types";
import { cn } from "@/lib/utils";
import { buildBreadcrumbSchema } from "@/lib/seo";

const formatOptions: { value: EventFormat; label: string }[] = [
  { value: "webinar", label: "Webinar" },
  { value: "workshop", label: "Workshop" },
  { value: "conference", label: "Conference" },
  { value: "meeting", label: "Meeting" },
  { value: "recording", label: "Recording" },
];

const levelOptions: { value: EventLevel; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "all", label: "All levels" },
];

const dateRangeOptions = [
  { value: "all", label: "Any time" },
  { value: "today", label: "Today" },
  { value: "this-week", label: "This week" },
  { value: "this-month", label: "This month" },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "soonest", label: "Soonest" },
  { value: "popular", label: "Most popular" },
  { value: "highest-rated", label: "Highest rated" },
  { value: "newest", label: "Newest" },
];

const parseList = (value: string | null) =>
  value ? value.split(",").map((item) => item.trim()).filter(Boolean) : [];

export default function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormats, setSelectedFormats] = useState<EventFormat[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<EventLevel[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceType, setPriceType] = useState<"all" | "free" | "paid">("all");
  const [selectedDateRange, setSelectedDateRange] = useState<
    "all" | "today" | "this-week" | "this-month"
  >("all");
  const [sort, setSort] = useState<SortOption>("relevance");

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: listCategories,
  });

  const { data: tags } = useQuery({
    queryKey: ["tags"],
    queryFn: listTags,
  });

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedFormats(parseList(searchParams.get("format")) as EventFormat[]);
    setSelectedLevels(parseList(searchParams.get("level")) as EventLevel[]);
    setSelectedTags(parseList(searchParams.get("tag")));
    setPriceType((searchParams.get("price") as "all" | "free" | "paid") || "all");
    setSelectedDateRange(
      (searchParams.get("dateRange") as "all" | "today" | "this-week" | "this-month") ||
        "all",
    );
    setSort((searchParams.get("sort") as SortOption) || "relevance");
  }, [searchParams]);

  useEffect(() => {
    setPage(1);
  }, [
    searchQuery,
    selectedCategory,
    selectedFormats,
    selectedLevels,
    selectedTags,
    priceType,
    selectedDateRange,
    sort,
  ]);

  const filters = useMemo<EventFilters>(() => {
    const tagNames = selectedTags
      .map((slug) => tags?.find((tag) => tag.slug === slug)?.name)
      .filter(Boolean) as string[];
    const categoryId =
      selectedCategory === "all"
        ? undefined
        : categories?.find((category) => category.slug === selectedCategory)?.id;

    return {
      search: searchQuery || undefined,
      category: categoryId,
      format: selectedFormats.length > 0 ? selectedFormats : undefined,
      priceType,
      level: selectedLevels.length > 0 ? selectedLevels : undefined,
      dateRange: selectedDateRange === "all" ? undefined : selectedDateRange,
      tags: tagNames.length > 0 ? tagNames : undefined,
    };
  }, [
    searchQuery,
    selectedCategory,
    selectedFormats,
    selectedLevels,
    selectedTags,
    priceType,
    selectedDateRange,
    categories,
    tags,
  ]);

  const limit = 12;
  const { data: eventsData, isLoading } = useQuery({
    queryKey: ["events", filters, sort, page],
    queryFn: () => listEvents(filters, sort, page, limit),
    keepPreviousData: true,
  });

  const toggleListValue = <T,>(current: T[], value: T) =>
    current.includes(value) ? current.filter((item) => item !== value) : [...current, value];

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedFormats([]);
    setSelectedLevels([]);
    setSelectedTags([]);
    setPriceType("all");
    setSelectedDateRange("all");
    setSort("relevance");
  };

  const activeFilters = useMemo(() => {
    const items: { key: string; label: string; onRemove: () => void }[] = [];

    if (searchQuery) {
      items.push({
        key: "search",
        label: `Search: ${searchQuery}`,
        onRemove: () => setSearchQuery(""),
      });
    }

    if (selectedCategory !== "all") {
      const categoryLabel =
        categories?.find((category) => category.slug === selectedCategory)?.name ||
        selectedCategory;
      items.push({
        key: "category",
        label: `Category: ${categoryLabel}`,
        onRemove: () => setSelectedCategory("all"),
      });
    }

    if (priceType !== "all") {
      items.push({
        key: "price",
        label: priceType === "free" ? "Free" : "Paid",
        onRemove: () => setPriceType("all"),
      });
    }

    if (selectedDateRange !== "all") {
      const label =
        dateRangeOptions.find((option) => option.value === selectedDateRange)?.label ||
        selectedDateRange;
      items.push({
        key: "dateRange",
        label,
        onRemove: () => setSelectedDateRange("all"),
      });
    }

    selectedFormats.forEach((format) => {
      const label = formatOptions.find((option) => option.value === format)?.label || format;
      items.push({
        key: `format-${format}`,
        label,
        onRemove: () =>
          setSelectedFormats((current) =>
            current.filter((currentFormat) => currentFormat !== format),
          ),
      });
    });

    selectedLevels.forEach((level) => {
      const label = levelOptions.find((option) => option.value === level)?.label || level;
      items.push({
        key: `level-${level}`,
        label,
        onRemove: () =>
          setSelectedLevels((current) => current.filter((currentLevel) => currentLevel !== level)),
      });
    });

    selectedTags.forEach((tagSlug) => {
      const label = tags?.find((tag) => tag.slug === tagSlug)?.name || tagSlug;
      items.push({
        key: `tag-${tagSlug}`,
        label,
        onRemove: () =>
          setSelectedTags((current) => current.filter((currentTag) => currentTag !== tagSlug)),
      });
    });

    return items;
  }, [
    searchQuery,
    selectedCategory,
    selectedFormats,
    selectedLevels,
    selectedTags,
    priceType,
    selectedDateRange,
    categories,
    tags,
  ]);

  const FiltersPanel = ({ className }: { className?: string }) => (
    <div className={cn("space-y-6", className)}>
      <div>
        <h3 className="text-sm font-semibold mb-3">Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search events, speakers, topics"
            className="pl-10"
          />
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-semibold mb-3">Category</h3>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories?.map((category) => (
              <SelectItem key={category.id} value={category.slug}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Format</h3>
        <div className="space-y-2">
          {formatOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={selectedFormats.includes(option.value)}
                onCheckedChange={() =>
                  setSelectedFormats((current) => toggleListValue(current, option.value))
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Price</h3>
        <Select value={priceType} onValueChange={(value) => setPriceType(value as "all" | "free" | "paid")}>
          <SelectTrigger>
            <SelectValue placeholder="All prices" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All prices</SelectItem>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Level</h3>
        <div className="space-y-2">
          {levelOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={selectedLevels.includes(option.value)}
                onCheckedChange={() =>
                  setSelectedLevels((current) => toggleListValue(current, option.value))
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Date</h3>
        <Select
          value={selectedDateRange}
          onValueChange={(value) =>
            setSelectedDateRange(value as "all" | "today" | "this-week" | "this-month")
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Any time" />
          </SelectTrigger>
          <SelectContent>
            {dateRangeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Trending tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags?.slice(0, 12).map((tag) => {
            const isActive = selectedTags.includes(tag.slug);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() =>
                  setSelectedTags((current) => toggleListValue(current, tag.slug))
                }
                className="focus-ring rounded-full"
              >
                <Badge
                  variant={isActive ? "default" : "secondary"}
                  className={cn("cursor-pointer", isActive && "bg-primary text-primary-foreground")}
                >
                  {tag.name}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      <Button variant="outline" onClick={handleClearFilters} className="w-full">
        Clear filters
      </Button>
    </div>
  );

  const totalEvents = eventsData?.total || 0;
  const totalPages = Math.max(1, Math.ceil(totalEvents / limit));

  return (
    <div className="min-h-screen">
      <Seo
        title="Explore Live Events and Workshops"
        description="Browse webinars, workshops, and conferences. Filter by topic, price, and date to find live sessions near you or online."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Explore", path: "/explore" },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12 md:py-16">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-4">
              Explore
            </Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Find your next learning experience
            </h1>
            <p className="text-muted-foreground text-lg">
              Browse live events, workshops, and recordings from verified hosts across every
              category.
            </p>
          </div>
        </div>
      </section>

      <section className="container py-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold">Browse events</h2>
            <p className="text-sm text-muted-foreground">
              {totalEvents} event{totalEvents === 1 ? "" : "s"} found
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full sm:w-96 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FiltersPanel />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <Select value={sort} onValueChange={(value) => setSort(value as SortOption)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeFilters.map((filter) => (
              <Badge key={filter.key} variant="secondary" className="gap-1">
                {filter.label}
                <button
                  type="button"
                  onClick={filter.onRemove}
                  className="ml-1 hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
            <Button variant="ghost" size="sm" onClick={handleClearFilters}>
              Clear all
            </Button>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <FiltersPanel className="sticky top-24 rounded-xl border bg-card p-6" />
          </aside>

          <div>
            {isLoading ? (
              <EventCardSkeletonGrid count={8} />
            ) : eventsData?.events.length ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {eventsData.events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="card-elevated p-10 text-center">
                <h3 className="text-lg font-semibold mb-2">No events found</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Try adjusting your filters or clearing the search.
                </p>
                <Button onClick={handleClearFilters}>Reset filters</Button>
              </div>
            )}

            <div className="mt-10 card-elevated p-6">
              <h3 className="text-lg font-semibold mb-2">
                Looking for events near San Francisco?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                We support hybrid sessions for teams in the San Francisco Bay Area, New York,
                and remote locations across the US. Use filters to find the right time zone.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setSelectedDateRange("this-week")}>
                  View this week
                </Button>
                <Button variant="ghost" onClick={handleClearFilters}>
                  Clear filters
                </Button>
              </div>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-10">
                <Button
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                >
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
