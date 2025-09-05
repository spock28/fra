import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/useToast"
import { getFRAReports } from "@/api/fra"
import {
  FileText,
  Download,
  Search,
  Filter,
  Eye,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  TrendingUp,
  BarChart3,
  RefreshCw,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ReportData {
  _id: string
  villageName: string
  state: string
  district: string
  ifrClaimed: number
  ifrGranted: number
  crCount: number
  cfrCount: number
  status: string
  lastUpdated: string
}

interface ReportsResponse {
  data: ReportData[]
  total: number
  page: number
  totalPages: number
}

type SortField = keyof ReportData | 'grantPercentage'
type SortDirection = 'asc' | 'desc'

export function ReportsData() {
  const [reports, setReports] = useState<ReportData[]>([])
  const [filteredReports, setFilteredReports] = useState<ReportData[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalRecords, setTotalRecords] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState<SortField>('villageName')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [filters, setFilters] = useState({
    state: '',
    district: '',
    status: '',
    dateFrom: '',
    dateTo: ''
  })
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const { toast } = useToast()

  useEffect(() => {
    fetchReports()
  }, [])

  useEffect(() => {
    // Client-side filtering and sorting
    let filtered = reports.filter(report =>
      report.villageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.state.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Apply filters
    if (filters.state) {
      filtered = filtered.filter(report => 
        report.state.toLowerCase().includes(filters.state.toLowerCase())
      )
    }
    if (filters.district) {
      filtered = filtered.filter(report => 
        report.district.toLowerCase().includes(filters.district.toLowerCase())
      )
    }
    if (filters.status) {
      filtered = filtered.filter(report => 
        report.status.toLowerCase().includes(filters.status.toLowerCase())
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: any = a[sortField as keyof ReportData]
      let bValue: any = b[sortField as keyof ReportData]

      if (sortField === 'grantPercentage') {
        aValue = (a.ifrGranted / a.ifrClaimed) * 100
        bValue = (b.ifrGranted / b.ifrClaimed) * 100
      }

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredReports(filtered)
    setTotalRecords(filtered.length)
    setTotalPages(Math.ceil(filtered.length / rowsPerPage))
    setCurrentPage(1)
  }, [reports, searchTerm, filters, sortField, sortDirection, rowsPerPage])

  const fetchReports = async () => {
    try {
      console.log('Fetching reports data...')
      setLoading(true)
      const response = await getFRAReports(1, 100, {}) as ReportsResponse // Fetch more data for client-side operations
      setReports(response.data)
      console.log('Reports data loaded successfully')
    } catch (error) {
      console.error('Error fetching reports:', error)
      toast({
        title: "Error",
        description: "Failed to load reports data",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 opacity-50" />
    }
    return sortDirection === 'asc' ? 
      <ArrowUp className="h-3 w-3 text-emerald-600" /> : 
      <ArrowDown className="h-3 w-3 text-emerald-600" />
  }

  const handleExportCSV = () => {
    console.log('Exporting CSV with filters:', filters)
    toast({
      title: "Export Started",
      description: "Your CSV file will be downloaded shortly"
    })
    // Mock CSV export
    const csvContent = "data:text/csv;charset=utf-8," +
      "Village Name,State,District,IFR Claimed,IFR Granted,Grant %,CR Count,CFR Count,Status,Last Updated\n" +
      filteredReports.map(row =>
        `${row.villageName},${row.state},${row.district},${row.ifrClaimed},${row.ifrGranted},${Math.round((row.ifrGranted/row.ifrClaimed)*100)}%,${row.crCount},${row.cfrCount},${row.status},${row.lastUpdated}`
      ).join("\n")

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", "fra_reports.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const resetFilters = () => {
    setFilters({
      state: '',
      district: '',
      status: '',
      dateFrom: '',
      dateTo: ''
    })
    setSearchTerm("")
    setCurrentPage(1)
    toast({
      title: "Filters Reset",
      description: "All filters have been cleared"
    })
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'Approved': 'default',
      'Pending': 'secondary',
      'Under Review': 'outline',
      'Rejected': 'destructive'
    }
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>
  }

  // Pagination
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedReports = filteredReports.slice(startIndex, endIndex)

  return (
    <TooltipProvider>
      <div className="space-y-6 animate-in fade-in-0 duration-500">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            Reports & Data
          </h1>
          <p className="text-muted-foreground">
            Comprehensive FRA claims data with advanced filtering and export capabilities
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-emerald-200 dark:border-emerald-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Total Records
              </CardTitle>
              <FileText className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                  {totalRecords.toLocaleString()}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Avg Approval Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  {Math.round(reports.reduce((acc, r) => acc + (r.ifrGranted/r.ifrClaimed), 0) / reports.length * 100) || 0}%
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                States Covered
              </CardTitle>
              <MapPin className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {new Set(reports.map(r => r.state)).size}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
                Total Claims
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {reports.reduce((acc, r) => acc + r.ifrClaimed, 0).toLocaleString()}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Filters and Controls */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2 text-blue-600" />
              Filters & Export
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search and Filters Row */}
            <div className="grid gap-4 md:grid-cols-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search villages..."
                  className="pl-9 hover:border-emerald-300 focus:border-emerald-500 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Select value={filters.state} onValueChange={(value) => setFilters({...filters, state: value})}>
                <SelectTrigger className="hover:border-emerald-300 transition-colors">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
                  <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                  <SelectItem value="odisha">Odisha</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filters.district} onValueChange={(value) => setFilters({...filters, district: value})}>
                <SelectTrigger className="hover:border-emerald-300 transition-colors">
                  <SelectValue placeholder="District" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="khargone">Khargone</SelectItem>
                  <SelectItem value="dhar">Dhar</SelectItem>
                  <SelectItem value="jhabua">Jhabua</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
                <SelectTrigger className="hover:border-emerald-300 transition-colors">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                onClick={resetFilters}
                className="hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors"
              >
                Reset Filters
              </Button>

              <Button 
                onClick={handleExportCSV} 
                className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-200"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>

            {/* Rows per page */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Rows per page:</span>
                <Select value={rowsPerPage.toString()} onValueChange={(value) => setRowsPerPage(Number(value))}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={fetchReports} 
                    disabled={loading}
                    className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
                  >
                    <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
                    Refresh
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Refresh data</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedRows.length === paginatedReports.length && paginatedReports.length > 0}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedRows(paginatedReports.map(r => r._id))
                          } else {
                            setSelectedRows([])
                          }
                        }}
                        className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                      />
                    </TableHead>
                    <TableHead>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('villageName')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        Village Name {getSortIcon('villageName')}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('state')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        State {getSortIcon('state')}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('district')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        District {getSortIcon('district')}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('ifrClaimed')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        IFR Claimed {getSortIcon('ifrClaimed')}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('ifrGranted')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        IFR Granted {getSortIcon('ifrGranted')}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('grantPercentage')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        Grant % {getSortIcon('grantPercentage')}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('crCount')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        CR Count {getSortIcon('crCount')}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('cfrCount')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        CFR Count {getSortIcon('cfrCount')}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('status')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        Status {getSortIcon('status')}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleSort('lastUpdated')}
                        className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                      >
                        Last Updated {getSortIcon('lastUpdated')}
                      </Button>
                    </TableHead>
                    <TableHead className="w-12">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    [...Array(rowsPerPage)].map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-4 w-4" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                      </TableRow>
                    ))
                  ) : paginatedReports.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={12} className="text-center py-8">
                        <div className="space-y-2">
                          <FileText className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
                          <p className="text-muted-foreground">No data found</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedReports.map((report) => (
                      <TableRow 
                        key={report._id} 
                        className="hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all duration-200 hover:shadow-sm"
                      >
                        <TableCell>
                          <Checkbox
                            checked={selectedRows.includes(report._id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedRows([...selectedRows, report._id])
                              } else {
                                setSelectedRows(selectedRows.filter(id => id !== report._id))
                              }
                            }}
                            className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{report.villageName}</TableCell>
                        <TableCell>{report.state}</TableCell>
                        <TableCell>{report.district}</TableCell>
                        <TableCell className="text-right">{report.ifrClaimed}</TableCell>
                        <TableCell className="text-right">{report.ifrGranted}</TableCell>
                        <TableCell className="text-right">
                          <span className={cn(
                            "font-medium px-2 py-1 rounded-full text-xs",
                            (report.ifrGranted/report.ifrClaimed) > 0.7 ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" :
                            (report.ifrGranted/report.ifrClaimed) > 0.4 ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300" : 
                            "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          )}>
                            {Math.round((report.ifrGranted/report.ifrClaimed)*100)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">{report.crCount}</TableCell>
                        <TableCell className="text-right">{report.cfrCount}</TableCell>
                        <TableCell>{getStatusBadge(report.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(report.lastUpdated).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                                aria-label="View details"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>View details</p>
                            </TooltipContent>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-slate-700">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, totalRecords)} of {totalRecords} results
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center space-x-1">
                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className={cn(
                          "w-8 h-8 p-0 transition-colors",
                          currentPage === page 
                            ? "bg-emerald-600 hover:bg-emerald-700" 
                            : "hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300"
                        )}
                      >
                        {page}
                      </Button>
                    )
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300 transition-colors"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  )
}