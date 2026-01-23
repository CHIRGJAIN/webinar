import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  User, 
  LogOut, 
  Settings, 
  LayoutDashboard,
  Calendar,
  Moon,
  Sun,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore, useAppStore, useUiStore } from '@/store';
import { getInitials } from '@/lib/utils';
import { CategoryMegaMenu } from './CategoryMegaMenu';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { theme, toggleTheme } = useAppStore();
  const { openAuthDialog } = useUiStore();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/explore?search=${encodeURIComponent(searchQuery)}`;
    }
  };
  
  const isActive = (path: string) => location.pathname === path;

  const handleAuthOpen = (view: "login" | "signup") => {
    setMobileMenuOpen(false);
    openAuthDialog(view);
  };
  
  return (
    <>
      <header 
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled 
            ? 'glass shadow-sm' 
            : 'bg-background/95 backdrop-blur-sm'
        }`}
      >
        <div className="container">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-primary">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">ScholarX</span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
              <div
                className="relative"
                onMouseEnter={() => setCategoryMenuOpen(true)}
                onMouseLeave={() => setCategoryMenuOpen(false)}
              >
                <Button 
                  variant="ghost" 
                  className="gap-1"
                >
                  Categories
                  <ChevronDown className={`w-4 h-4 transition-transform ${categoryMenuOpen ? 'rotate-180' : ''}`} />
                </Button>
                <AnimatePresence>
                  {categoryMenuOpen && (
                    <CategoryMegaMenu onClose={() => setCategoryMenuOpen(false)} />
                  )}
                </AnimatePresence>
              </div>
              
              <Link to="/explore">
                <Button 
                  variant="ghost" 
                  className={isActive('/explore') ? 'bg-muted' : ''}
                >
                  Explore
                </Button>
              </Link>
              
              <Link to="/pricing">
                <Button 
                  variant="ghost"
                  className={isActive('/pricing') ? 'bg-muted' : ''}
                >
                  Pricing
                </Button>
              </Link>
            </nav>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search webinars, conferences, speakers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-muted/50 border-transparent focus:border-primary focus:bg-background"
                />
              </div>
            </form>
            
            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleTheme}
                className="hidden sm:flex"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>
              
              {/* Host CTA */}
              <Link to="/host/events/new" className="hidden lg:block">
                <Button variant="outline" className="gap-2">
                  <Calendar className="w-4 h-4" />
                  Host an Event
                </Button>
              </Link>
              
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span className="font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    {(user.role === 'host' || user.role === 'admin') && (
                      <DropdownMenuItem asChild>
                        <Link to="/host" className="cursor-pointer">
                          <Calendar className="mr-2 h-4 w-4" />
                          Host Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Button variant="ghost" onClick={() => handleAuthOpen("login")}>
                    Log in
                  </Button>
                  <Button
                    className="bg-gradient-primary hover:opacity-90"
                    onClick={() => handleAuthOpen("signup")}
                  >
                    Sign up
                  </Button>
                </div>
              )}
              
              {/* Mobile Menu Button */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-80">
                  <SheetHeader>
                    <SheetTitle className="text-left">Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-4 mt-6">
                    {/* Mobile Search */}
                    <form onSubmit={handleSearch}>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="search"
                          placeholder="Search events..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </form>
                    
                    {/* Mobile Nav Links */}
                    <nav className="flex flex-col gap-1" aria-label="Mobile">
                      <Link to="/explore">
                        <Button variant="ghost" className="w-full justify-start">
                          Explore Events
                        </Button>
                      </Link>
                      <Link to="/categories/technology">
                        <Button variant="ghost" className="w-full justify-start">
                          Technology
                        </Button>
                      </Link>
                      <Link to="/categories/business">
                        <Button variant="ghost" className="w-full justify-start">
                          Business
                        </Button>
                      </Link>
                      <Link to="/categories/design">
                        <Button variant="ghost" className="w-full justify-start">
                          Design
                        </Button>
                      </Link>
                      <Link to="/pricing">
                        <Button variant="ghost" className="w-full justify-start">
                          Pricing
                        </Button>
                      </Link>
                      <Link to="/host/events/new">
                        <Button variant="ghost" className="w-full justify-start">
                          Host an Event
                        </Button>
                      </Link>
                    </nav>
                    
                    <div className="border-t pt-4">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start gap-2"
                        onClick={toggleTheme}
                      >
                        {theme === 'light' ? (
                          <>
                            <Moon className="w-4 h-4" />
                            Dark Mode
                          </>
                        ) : (
                          <>
                            <Sun className="w-4 h-4" />
                            Light Mode
                          </>
                        )}
                      </Button>
                    </div>
                    
                    {!isAuthenticated && (
                      <div className="flex flex-col gap-2 mt-4">
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => handleAuthOpen("login")}
                        >
                          Log in
                        </Button>
                        <Button
                          className="w-full bg-gradient-primary"
                          onClick={() => handleAuthOpen("signup")}
                        >
                          Sign up
                        </Button>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
