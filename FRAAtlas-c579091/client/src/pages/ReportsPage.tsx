import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/useToast";
import { getReportsData, getFilterOptions } from "@/api/fra";
import { 
  Search, 
  Download, 
  Eye, 
  FileText, 
  Filter,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin
} from "lucide-react";

interface ReportData {
  _id: string;
  villageName: string;
  state: string;
  district: string;
  ifrClaimed: number;
  ifrGranted: number;
  crCount: number;
  cfrCount: number;
  overallStatus: string;
  lastUpdated: string;
}

export function ReportsPage() {
  const { toast } = useToast();
  const [data, setData] = useState<ReportData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [filters, setFilters] = useState({
    state: '',
    district: '',
    status: '',
  });
  const [filterOptions, setFilterOptions] = useState({
    states: [],
    districts: [],
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Loading reports data...');
        const [reportsResponse, optionsResponse] = await Promise.all([
          getReportsData({
            page: currentPage,
            limit: pageSize,
            search,
            filters
          }),
          getFilterOptions()
        ]);
        
        const reports = reportsResponse as any;
        setData(reports.data);
        setTotalPages(reports.totalPages);
        setFilterOptions(optionsResponse as any);
        console.log('Reports data loaded successfully');
      } catch (error) {
        console.error('Error loading reports data:', error);
        toast({
          title: "Error",
          description: "Failed to load reports data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentPage, pageSize, search, filters, toast]);

  const handleSearch = (value: string) => {
    console.log('Search changed:', value);
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    console.log('Filter changed:', key, value);
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1);
  };

  const handleExportCSV = () => {
    console.log('Exporting CSV...');
    toast({
      title: "Export Started",
      description: "Your CSV file is being prepared for download",
    });
  };

  const handleViewOnMap = (village: ReportData) => {
    console.log('Viewing on map:', village.villageName);
    toast({
      title: "Opening Map",
      description: `Loading ${village.villageName} on map...`,
    });
  };

  const handleDetailedReport = (village: ReportData) => {
    console.log('Opening detailed report:', village.villageName);
    toast({
      title: "Detailed Report",
      description: `Loading detailed report for ${village.villageName}...`,
    });
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'Approved': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Rejected': 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <FileText className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">Reports & Data</h1>
            <p className="text-blue-100">Comprehensive FRA data analysis and reporting</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative min-w-[300px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search villages, states, districts..."
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 bg-white/80 border-white/30"
                />
              </div>
              
              <Select value={filters.state} onValueChange={(value) => handleFilterChange('state', value)}>
                <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="">All States</SelectItem>
                  {filterOptions.states.map((state) => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={filters.district} onValueChange={(value) => handleFilterChange('district', value)}>
                <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
                  <SelectValue placeholder="District" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="">All Districts</SelectItem>
                  {filterOptions.districts.map((district) => (
                    <SelectItem key={district} value={district}>{district}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="">All Status</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Export Button */}
            <Button
              onClick={handleExportCSV}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-blue-600" />
            FRA Data Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Village Name</TableHead>
                  <TableHead>State</TableHead>
                  <TableHead>District</TableHead>
                  <TableHead>IFR Claimed (ha)</TableHead>
                  <TableHead>IFR Granted (ha)</TableHead>
                  <TableHead>CR Count</TableHead>
                  <TableHead>CFR Count</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row) => (
                  <TableRow key={row._id} className="hover:bg-white/50">
                    <TableCell className="font-medium">{row.villageName}</TableCell>
                    <TableCell>{row.state}</TableCell>
                    <TableCell>{row.district}</TableCell>
                    <TableCell>{row.ifrClaimed.toFixed(1)}</TableCell>
                    <TableCell>{row.ifrGranted.toFixed(1)}</TableCell>
                    <TableCell>{row.crCount}</TableCell>
                    <TableCell>{row.cfrCount}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(row.overallStatus)}>
                        {row.overallStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="h-3 w-3" />
                        {formatDate(row.lastUpdated)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewOnMap(row)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <MapPin className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDetailedReport(row)}
                          className="text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <Select value={pageSize.toString()} onValueChange={(value) => setPageSize(Number(value))}>
                <SelectTrigger className="w-[80px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}