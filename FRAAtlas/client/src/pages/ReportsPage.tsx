import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { 
  Search, 
  Download, 
  Filter, 
  Eye, 
  MapPin,
  FileText,
  Calendar,
  ArrowUpDown
} from 'lucide-react'
import { getFRAClaims } from '@/api/fra'
import { useToast } from '@/hooks/useToast'
import { useNavigate } from 'react-router-dom'

interface FRAClaim {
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

export function ReportsPage() {
  const [claims, setClaims] = useState<FRAClaim[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [sortField, setSortField] = useState('')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const { toast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    console.log('ReportsPage component mounted')
    loadClaims()
  }, [currentPage, selectedState, selectedDistrict, selectedStatus])

  const loadClaims = async () => {
    try {
      setLoading(true)
      console.log('Loading FRA claims data...')
      const filters = {
        state: selectedState,
        district: selectedDistrict,
        status: selectedStatus,
        page: currentPage,
        limit: 10
      }
      
      const data = await getFRAClaims(filters)
      setClaims((data as any).claims)
      setTotalPages((data as any).totalPages)
      console.log('Claims data loaded:', data)
    } catch (error) {
      console.error('Error loading claims:', error)
      toast({
        title: "Error",
        description: "Failed to load claims data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    console.log('Searching claims:', searchQuery)
    loadClaims()
  }

  const handleExportCSV = () => {
    console.log('Exporting claims to CSV')
    toast({
      title: "Export Started",
      description: "Your CSV file is being prepared for download",
    })
  }

  const handleExportAll = () => {
    console.log('Exporting all data')
    toast({
      title: "Export Started",
      description: "Complete dataset export initiated",
    })
  }

  const handleViewOnMap = (claim: FRAClaim) => {
    console.log('Viewing claim on map:', claim._id)
    navigate(`/map?village=${claim.villageName}&state=${claim.state}&district=${claim.district}`)
  }

  const handleDetailedReport = (claim: FRAClaim) => {
    console.log('Viewing detailed report:', claim._id)
    toast({
      title: "Detailed Report",
      description: `Loading detailed report for ${claim.villageName}`,
    })
  }

  const handleSort = (field: string) => {
    console.log('Sorting by field:', field)
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleApplyFilters = () => {
    console.log('Applying filters')
    setCurrentPage(1)
    loadClaims()
  }

  const handleClearFilters = () => {
    console.log('Clearing filters')
    setSelectedState('')
    setSelectedDistrict('')
    setSelectedStatus('')
    setSearchQuery('')
    setCurrentPage(1)
    loadClaims()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Data</h1>
          <p className="text-gray-600 mt-1">Comprehensive FRA claims data and analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleExportCSV} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button onClick={handleExportAll} className="bg-blue-600 hover:bg-blue-700">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="mr-2 h-5 w-5 text-blue-600" />
            Advanced Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search villages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                <SelectItem value="odisha">Odisha</SelectItem>
                <SelectItem value="jharkhand">Jharkhand</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
              <SelectTrigger>
                <SelectValue placeholder="Select District" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bastar">Bastar</SelectItem>
                <SelectItem value="dantewada">Dantewada</SelectItem>
                <SelectItem value="kanker">Kanker</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Claim Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button onClick={handleApplyFilters} className="flex-1">
                Apply
              </Button>
              <Button onClick={handleClearFilters} variant="outline" className="flex-1">
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <FileText className="mr-2 h-5 w-5 text-green-600" />
              FRA Claims Data
            </div>
            <Badge variant="secondary">
              {claims.length} records
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-50"
                      onClick={() => handleSort('villageName')}
                    >
                      <div className="flex items-center">
                        Village Name
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </div>
                    </TableHead>
                    <TableHead>State</TableHead>
                    <TableHead>District</TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-50"
                      onClick={() => handleSort('ifrClaimed')}
                    >
                      <div className="flex items-center">
                        IFR Claimed (ha)
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </div>
                    </TableHead>
                    <TableHead>IFR Granted (ha)</TableHead>
                    <TableHead>CR Count</TableHead>
                    <TableHead>CFR Count</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {claims.map((claim) => (
                    <TableRow key={claim._id} className="hover:bg-gray-50/50">
                      <TableCell className="font-medium">{claim.villageName}</TableCell>
                      <TableCell>{claim.state}</TableCell>
                      <TableCell>{claim.district}</TableCell>
                      <TableCell>{claim.ifrClaimed.toFixed(1)}</TableCell>
                      <TableCell>{claim.ifrGranted.toFixed(1)}</TableCell>
                      <TableCell>{claim.crCount}</TableCell>
                      <TableCell>{claim.cfrCount}</TableCell>
                      <TableCell>{getStatusBadge(claim.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="mr-1 h-3 w-3" />
                          {new Date(claim.lastUpdated).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewOnMap(claim)}
                            className="hover:bg-blue-100"
                          >
                            <MapPin className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDetailedReport(claim)}
                            className="hover:bg-green-100"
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
          )}

          {/* Pagination */}
          {!loading && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}