import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Users, Shield, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore, useAppStore } from '@/store';
import { UserRole } from '@/types';

const roles: { role: UserRole; label: string; icon: React.ReactNode; description: string }[] = [
  { role: 'guest', label: 'Guest', icon: <User className="w-4 h-4" />, description: 'Not logged in' },
  { role: 'attendee', label: 'Attendee', icon: <Users className="w-4 h-4" />, description: 'Can register for events' },
  { role: 'host', label: 'Host', icon: <Crown className="w-4 h-4" />, description: 'Can create and manage events' },
  { role: 'admin', label: 'Admin', icon: <Shield className="w-4 h-4" />, description: 'Full access' },
];

export function DevPanel() {
  const { devPanelOpen, toggleDevPanel } = useAppStore();
  const { user, isAuthenticated, switchRole, login, logout } = useAuthStore();
  
  // Keyboard shortcut: Ctrl+Shift+D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        toggleDevPanel();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleDevPanel]);
  
  const handleRoleSwitch = async (role: UserRole) => {
    if (role === 'guest') {
      logout();
    } else {
      if (!isAuthenticated) {
        await login(`dev-${role}@scholarx.com`, 'password');
      }
      switchRole(role);
    }
  };
  
  return (
    <AnimatePresence>
      {devPanelOpen && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className="fixed right-4 bottom-4 z-50 w-72 bg-card border rounded-xl shadow-elevated overflow-hidden"
        >
          <div className="flex items-center justify-between p-3 border-b bg-muted/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium">Dev Panel</span>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={toggleDevPanel}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-3 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Switch Role</p>
              <div className="space-y-1">
                {roles.map(({ role, label, icon, description }) => (
                  <button
                    key={role}
                    onClick={() => handleRoleSwitch(role)}
                    className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors ${
                      (role === 'guest' && !isAuthenticated) || 
                      (isAuthenticated && user?.role === role)
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    {icon}
                    <div>
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-xs opacity-70">{description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            
            {isAuthenticated && user && (
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-1">Current User</p>
                <p className="text-sm font-medium">{user.email}</p>
              </div>
            )}
            
            <p className="text-xs text-muted-foreground text-center pt-2 border-t">
              Press <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+Shift+D</kbd> to toggle
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
