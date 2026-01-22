import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Briefcase, 
  Palette, 
  Heart, 
  Target, 
  Atom,
  ArrowRight
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Briefcase,
  Palette,
  Heart,
  Target,
  Atom,
};

const categories = [
  {
    id: 'cat-1',
    name: 'Technology',
    slug: 'technology',
    icon: 'Cpu',
    description: 'Software, AI, cloud, and more',
    color: '#6366f1',
    subcategories: ['Web Development', 'AI & Machine Learning', 'Cloud Computing', 'DevOps'],
  },
  {
    id: 'cat-2',
    name: 'Business',
    slug: 'business',
    icon: 'Briefcase',
    description: 'Entrepreneurship, marketing, finance',
    color: '#f59e0b',
    subcategories: ['Marketing', 'Sales', 'Finance', 'Entrepreneurship'],
  },
  {
    id: 'cat-3',
    name: 'Design',
    slug: 'design',
    icon: 'Palette',
    description: 'UI/UX, graphic design, creativity',
    color: '#ec4899',
    subcategories: ['UI/UX Design', 'Graphic Design', 'Product Design'],
  },
  {
    id: 'cat-4',
    name: 'Health & Wellness',
    slug: 'health-wellness',
    icon: 'Heart',
    description: 'Mental health, fitness, nutrition',
    color: '#10b981',
    subcategories: ['Mental Health', 'Fitness', 'Nutrition'],
  },
  {
    id: 'cat-5',
    name: 'Personal Development',
    slug: 'personal-development',
    icon: 'Target',
    description: 'Productivity, leadership skills',
    color: '#8b5cf6',
    subcategories: ['Productivity', 'Communication', 'Leadership'],
  },
  {
    id: 'cat-6',
    name: 'Science',
    slug: 'science',
    icon: 'Atom',
    description: 'Research and discoveries',
    color: '#06b6d4',
    subcategories: ['Physics', 'Biology', 'Research Methods'],
  },
];

interface CategoryMegaMenuProps {
  onClose: () => void;
}

export function CategoryMegaMenu({ onClose }: CategoryMegaMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50"
    >
      <div className="bg-card rounded-xl border shadow-elevated p-6 w-[700px]">
        <div className="grid grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Cpu;
            return (
              <Link
                key={category.id}
                to={`/categories/${category.slug}`}
                className="group p-3 rounded-lg hover:bg-muted transition-colors"
                onClick={onClose}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="p-2 rounded-lg shrink-0"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon 
                      className="w-5 h-5" 
                      style={{ color: category.color }} 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm group-hover:text-primary transition-colors">
                      {category.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        
        <div className="border-t mt-4 pt-4">
          <Link 
            to="/explore" 
            className="flex items-center justify-center gap-2 text-sm text-primary hover:underline"
            onClick={onClose}
          >
            Browse all categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
