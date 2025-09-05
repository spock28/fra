import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { getDashboardStats } from "@/api/fra";
import {
  Map,
  BarChart3,
  TrendingUp,
  Users,
  FileText,
  Globe,
  Eye,
  LogIn
} from "lucide-react";

interface PublicStats {
  totalClaims: number;
  approvedClaims: number;
  pendingClaims: number;
  totalAssets: number;
  activeVillages: number;
  approvalRate: number;
}

export function PublicAtlas() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPublicStats = async () => {
      try {
        console.log('Loading public statistics...');
        const response = await getDashboardStats();
        setStats(response as PublicStats);
        console.log('Public statistics loaded successfully');
      } catch (error) {
        console.error('Error loading public statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPublicStats();
  }, []);

  const handleLoginRedirect = () => {
    console.log('Redirecting to login...');
    navigate('/login');
  };

  const handleViewPublicMap = () => {
    console.log('Opening public map view...');
    // This would open a simplified public map
    navigate('/public-map');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FRA Atlas</h1>
                <p className="text-sm text-gray-600">Public Forest Rights Atlas</p>
              </div>
            </div>
            <Button
              onClick={handleLoginRedirect}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login for Full Access
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 space-y-12">
        {/* Welcome Section */}
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">
              Forest Rights Act Atlas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore comprehensive data on Forest Rights Act implementation across India. 
              View claims, asset mapping, and progress statistics in an interactive format.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleViewPublicMap}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
            >
              <Map className="h-5 w-5 mr-2" />
              View Public Atlas
            </Button>
            <Button
              onClick={handleLoginRedirect}
              variant="outline"
              size="lg"
              className="px-8 py-3 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <Eye className="h-5 w-5 mr-2" />
              Access Full Features
            </Button>
          </div>
        </div>

        {/* Public Statistics */}
        {stats && (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                FRA Implementation Overview
              </h3>
              <p className="text-gray-600">
                Key statistics on Forest Rights Act progress across India
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-600" />
                    Total Villages Covered
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{stats.activeVillages.toLocaleString()}</div>
                  <p className="text-sm text-gray-600 mt-1">Across multiple states</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-green-600" />
                    Total Area Under FRA
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{stats.totalAssets.toLocaleString()}</div>
                  <p className="text-sm text-gray-600 mt-1">Hectares mapped</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                    Implementation Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{stats.approvalRate}%</div>
                  <p className="text-sm text-gray-600 mt-1">Claims processed</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Users className="h-4 w-4 text-orange-600" />
                    Active Claims
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{stats.totalClaims.toLocaleString()}</div>
                  <p className="text-sm text-gray-600 mt-1">Total FRA claims</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Features Overview */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              What's Available in FRA Atlas
            </h3>
            <p className="text-gray-600">
              Comprehensive tools for Forest Rights Act data visualization and analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Map className="h-6 w-6 text-blue-600" />
                  Interactive Maps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Explore FRA claims, village boundaries, and asset mapping with interactive layers and filters.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary">Village Boundaries</Badge>
                  <Badge variant="secondary">IFR/CR/CFR Claims</Badge>
                  <Badge variant="secondary">Asset Mapping</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                  Data Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Comprehensive reports and analytics on FRA implementation progress and trends.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary">Progress Reports</Badge>
                  <Badge variant="secondary">Statistical Analysis</Badge>
                  <Badge variant="secondary">Export Capabilities</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                  Decision Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  AI-powered recommendations for policy decisions and scheme eligibility.
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary">Policy Recommendations</Badge>
                  <Badge variant="secondary">Scheme Eligibility</Badge>
                  <Badge variant="secondary">Impact Analysis</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Explore the Full Atlas?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Login to access advanced features including detailed analytics, data management tools, 
            and comprehensive decision support systems.
          </p>
          <Button
            onClick={handleLoginRedirect}
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3"
          >
            <LogIn className="h-5 w-5 mr-2" />
            Login to Get Started
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-white/20 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 FRA Atlas. Built for Forest Rights Act implementation and monitoring.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}