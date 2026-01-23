import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Atom, Briefcase, Cpu, Heart, Palette, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventCard } from "@/components/EventCard";
import { EventCardSkeletonGrid } from "@/components/Skeletons";
import { Seo } from "@/components/Seo";
import { getCategoryBySlug, getEventsByCategory, listCategories } from "@/lib/mockApi";
import { buildBreadcrumbSchema } from "@/lib/seo";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Briefcase,
  Palette,
  Heart,
  Target,
  Atom,
};

export default function CategoryPage() {
  const { slug } = useParams();

  const { data: category, isLoading } = useQuery({
    queryKey: ["category", slug],
    queryFn: () => (slug ? getCategoryBySlug(slug) : Promise.resolve(null)),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: listCategories,
  });

  const { data: categoryEvents } = useQuery({
    queryKey: ["category-events", category?.id],
    queryFn: () =>
      category ? getEventsByCategory(category.id, 12) : Promise.resolve([]),
    enabled: !!category?.id,
  });

  if (isLoading) {
    return (
      <div className="container py-12">
        <EventCardSkeletonGrid count={6} />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container py-16">
        <Seo
          title="Category not found"
          description="This category is unavailable. Explore live webinars and workshops on ScholarX."
          noIndex
          schema={[
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Explore", path: "/explore" },
              { name: "Category not found", path: "/explore" },
            ]),
          ]}
        />
        <div className="card-elevated p-10 text-center">
          <h1 className="text-2xl font-semibold mb-2">Category not found</h1>
          <p className="text-muted-foreground mb-6">
            The category you are looking for does not exist.
          </p>
          <Link to="/explore">
            <Button>Explore events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[category.icon] || Cpu;

  return (
    <div className="min-h-screen">
      <Seo
        title={`${category.name} Events and Workshops`}
        description={`Explore ${category.name.toLowerCase()} webinars and workshops for teams in San Francisco and remote locations. Find live sessions curated for this topic.`}
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Explore", path: "/explore" },
            { name: category.name, path: `/categories/${category.slug}` },
          ]),
        ]}
      />
      <section className="relative overflow-hidden border-b">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: `radial-gradient(circle at top, ${category.color}, transparent 60%)`,
          }}
        />
        <div className="container py-12 md:py-16 relative">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4">
              Category
            </Badge>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Explore", href: "/explore" },
                { label: category.name },
              ]}
              className="mb-4"
            />
            <div className="flex items-center gap-3 mb-4">
              <div
                className="p-3 rounded-xl"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <Icon className="w-6 h-6" style={{ color: category.color }} />
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold">
                {category.name}
              </h1>
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              {category.description}
            </p>
            <p className="text-sm text-muted-foreground">
              Popular with teams in the San Francisco Bay Area, New York, and remote offices.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span>{category.eventCount} events</span>
              <span>{category.subcategories.length} subcategories</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {category.subcategories.map((subcategory) => (
                <Badge key={subcategory.id} variant="secondary">
                  {subcategory.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold">Events in {category.name}</h2>
            <p className="text-sm text-muted-foreground">
              Curated sessions tailored to this category.
            </p>
          </div>
          <Link to="/explore">
            <Button variant="ghost" className="gap-2">
              Browse all
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {categoryEvents?.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="card-elevated p-10 text-center">
            <h3 className="text-lg font-semibold mb-2">No events yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Check back soon for new sessions in this category.
            </p>
            <Link to="/explore">
              <Button>Browse all events</Button>
            </Link>
          </div>
        )}
      </section>

      {categories && categories.length > 1 && (
        <section className="container pb-16">
          <div className="card-elevated p-6">
            <h3 className="text-lg font-semibold mb-4">Browse other categories</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories
                .filter((item) => item.id !== category.id)
                .slice(0, 6)
                .map((item) => {
                  const CategoryIcon = iconMap[item.icon] || Cpu;
                  return (
                    <Link
                      key={item.id}
                      to={`/categories/${item.slug}`}
                      className="flex items-start gap-3 p-4 rounded-lg border hover:border-primary/30 transition-colors"
                    >
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${item.color}20` }}
                      >
                        <CategoryIcon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.eventCount} events</p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
