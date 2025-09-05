import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/useToast";
import { getDashboardStats, getRecentActivity } from "@/api/fra";
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Users, 
  Map,
  TrendingUp,
  Activity
} from "lucide-react";

interface DashboardStats {
  totalClaims: number;
  approvedClaims: number;
  pendingClaims: number;
  totalAssets: number;
  activeVillages: number;
  approvalRate: number;
}

interface ActivityItem {
  id: string;
  name: string;
  createdAt: string;
  coverageArea: string;
  type: string;
}

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        console.log('Loading dashboard data...');
        const [statsResponse, activitiesResponse] = await Promise.all([
          getDashboardStats(),
          getRecentActivity()
        ]);
        
        setStats(statsResponse as DashboardStats);
        setActivities((activitiesResponse as any).activities);
        console.log('Dashboard data loaded successfully');
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [toast]);

  const handleOpenMap = () => {
    console.log('Opening FRA Atlas Map');
    navigate('/map');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-blue-100 text-lg">
              Role: <span className="font-semibold">{user?.role || 'General Viewer'}</span>
            </p>
            <p className="text-blue-100 mt-2">
              Manage and visualize Forest Rights Act data across India
            </p>
          </div>
          <div className="hidden md:block">
            <Activity className="h-24 w-24 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total FRA Claims"
            value={stats.totalClaims}
            icon={FileText}
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatsCard
            title="Approved vs Pending"
            value={`${stats.approvalRate}%`}
            subtitle={`${stats.approvedClaims} approved, ${stats.pendingClaims} pending`}
            icon={CheckCircle}
            trend={{ value: 3.2, isPositive: true }}
          />
          <StatsCard
            title="Total Assets Mapped"
            value={stats.totalAssets}
            icon={MapPin}
            trend={{ value: 8.1, isPositive: true }}
          />
          <StatsCard
            title="Active Villages"
            value={stats.activeVillages}
            icon={Users}
            trend={{ value: 5.7, isPositive: true }}
          />
        </div>
      )}

      {/* Quick Access Section */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8 border border-green-200/50 shadow-lg">
        <div className="text-center">
          <Map className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">FRA Atlas Map</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Explore interactive maps with FRA claims, asset boundaries, and decision support recommendations
          </p>
          <Button
            onClick={handleOpenMap}
            size="lg"
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Map className="h-5 w-5 mr-2" />
            Open FRA Atlas Map
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RecentActivity activities={activities} />
        </div>
        
        {/* Quick Stats Widget */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm border-white/20 shadow-lg rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">This Month</span>
                <span className="text-lg font-bold text-green-600">+245</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Processing Time</span>
                <span className="text-lg font-bold text-blue-600">18 days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Success Rate</span>
                <span className="text-lg font-bold text-purple-600">94.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}