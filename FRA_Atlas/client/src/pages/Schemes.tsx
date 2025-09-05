import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/useToast"
import { getSchemes, type Scheme } from "@/api/schemes"
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  BookOpen,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Filter,
  Grid3X3,
  List,
  RefreshCw
} from "lucide-react"
import { cn } from "@/lib/utils"

type SortField = 'name' | 'budgetEstimate' | 'revisedEstimate' | 'category'
type SortOrder = 'asc' | 'desc'
type ViewMode = 'table' | 'cards'

export function Schemes() {
  const [schemes, setSchemes] = useState<Scheme[]>([])
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [viewMode, setViewMode] = useState<ViewMode>('table')
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    fetchSchemes()
  }, [])

  useEffect(() => {
    // Apply filters and sorting
    let filtered = schemes.filter(scheme =>
      scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (categoryFilter && categoryFilter !== "all") {
      filtered = filtered.filter(scheme => scheme.category === categoryFilter)
    }

    setFilteredSchemes(filtered)
  }, [schemes, searchTerm, categoryFilter])

  const fetchSchemes = async () => {
    try {
      console.log('Fetching schemes data...')
      setLoading(true)
      const response = await getSchemes({ sortBy: sortField, sortOrder }) as { schemes: Scheme[] }
      setSchemes(response.schemes)
      console.log('Schemes data loaded successfully')
    } catch (error) {
      console.error('Error fetching schemes:', error)
      toast({
        title: "Error",
        description: "Failed to load schemes data",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSort = (field: SortField) => {
    const newOrder = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc'
    setSortField(field)
    setSortOrder(newOrder)
    
    const sorted = [...filteredSchemes].sort((a, b) => {
      let aValue: any = a[field]
      let bValue: any = b[field]

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (newOrder === 'desc') {
        return aValue < bValue ? 1 : -1
      } else {
        return aValue > bValue ? 1 : -1
      }
    })
    
    setFilteredSchemes(sorted)
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 opacity-50" />
    }
    return sortOrder === 'asc' ?
      <ArrowUp className="h-3 w-3 text-emerald-600" /> :
      <ArrowDown className="h-3 w-3 text-emerald-600" />
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'Active': 'default',
      'Under Development': 'secondary',
      'Inactive': 'destructive'
    }
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Education': 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
      'Development': 'text-green-600 bg-green-50 dark:bg-green-900/20',
      'Administrative': 'text-purple-600 bg-purple-50 dark:bg-purple-900/20',
      'Aid': 'text-orange-600 bg-orange-50 dark:bg-orange-900/20',
      'Constitutional Grant': 'text-red-600 bg-red-50 dark:bg-red-900/20',
      'Monitoring': 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20',
      'Research': 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20',
      'Financial': 'text-pink-600 bg-pink-50 dark:bg-pink-900/20'
    }
    return colors[category] || 'text-gray-600 bg-gray-50 dark:bg-gray-900/20'
  }

  const formatCurrency = (amount: number) => {
    if (amount === 0) return '₹0.00'
    return `₹${amount.toFixed(3)} Cr`
  }

  const totalBE = schemes.reduce((sum, scheme) => sum + scheme.budgetEstimate, 0)
  const totalRE = schemes.reduce((sum, scheme) => sum + scheme.revisedEstimate, 0)
  const categories = [...new Set(schemes.map(s => s.category).filter(Boolean))]

  return (
    <TooltipProvider>
      <div className="space-y-6 animate-in fade-in-0 duration-500">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            Government Schemes
          </h1>
          <p className="text-muted-foreground">
            Comprehensive overview of government schemes for tribal welfare and development
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-emerald-200 dark:border-emerald-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Total Schemes
              </CardTitle>
              <BookOpen className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                  {schemes.length}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Total Budget (BE)
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  {formatCurrency(totalBE)}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                Total Revised (RE)
              </CardTitle>
              <TrendingDown className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {formatCurrency(totalRE)}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
                Categories
              </CardTitle>
              <Filter className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {categories.length}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Filters and Controls */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2 text-blue-600" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search schemes by name or description..."
                  className="pl-9 hover:border-emerald-300 focus:border-emerald-500 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-48 hover:border-emerald-300 transition-colors">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={viewMode === 'table' ? 'default' : 'outline'}
                      size="icon"
                      onClick={() => setViewMode('table')}
                      className="hover:bg-emerald-100 hover:text-emerald-600 transition-colors"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Table view</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={viewMode === 'cards' ? 'default' : 'outline'}
                      size="icon"
                      onClick={() => setViewMode('cards')}
                      className="hover:bg-emerald-100 hover:text-emerald-600 transition-colors"
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Card view</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={fetchSchemes}
                      disabled={loading}
                      className="hover:bg-blue-100 hover:text-blue-600 transition-colors"
                    >
                      <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Refresh data</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Display */}
        {viewMode === 'table' ? (
          <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                      <TableHead>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('name')}
                          className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                        >
                          Scheme Name {getSortIcon('name')}
                        </Button>
                      </TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('budgetEstimate')}
                          className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                        >
                          Budget Estimate {getSortIcon('budgetEstimate')}
                        </Button>
                      </TableHead>
                      <TableHead className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('revisedEstimate')}
                          className="h-auto p-0 font-semibold hover:text-emerald-600 transition-colors"
                        >
                          Revised Estimate {getSortIcon('revisedEstimate')}
                        </Button>
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-12">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      [...Array(10)].map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                          <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                        </TableRow>
                      ))
                    ) : filteredSchemes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8">
                          <div className="space-y-2">
                            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
                            <p className="text-muted-foreground">No schemes found</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredSchemes.map((scheme) => (
                        <TableRow
                          key={scheme._id}
                          className="hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all duration-200 hover:shadow-sm"
                        >
                          <TableCell className="font-medium max-w-xs">
                            <div className="truncate" title={scheme.name}>
                              {scheme.name}
                            </div>
                          </TableCell>
                          <TableCell>
                            {scheme.category && (
                              <Badge className={cn("text-xs", getCategoryColor(scheme.category))}>
                                {scheme.category}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {formatCurrency(scheme.budgetEstimate)}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {formatCurrency(scheme.revisedEstimate)}
                          </TableCell>
                          <TableCell>
                            {scheme.status && getStatusBadge(scheme.status)}
                          </TableCell>
                          <TableCell>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 hover:bg-blue-100 hover:text-blue-600 transition-colors"
                                  onClick={() => setSelectedScheme(scheme)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl bg-white dark:bg-slate-800">
                                <DialogHeader>
                                  <DialogTitle className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
                                    {scheme.name}
                                  </DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <label className="text-sm font-medium text-muted-foreground">Budget Estimate</label>
                                      <div className="text-2xl font-bold text-blue-600">
                                        {formatCurrency(scheme.budgetEstimate)}
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <label className="text-sm font-medium text-muted-foreground">Revised Estimate</label>
                                      <div className="text-2xl font-bold text-purple-600">
                                        {formatCurrency(scheme.revisedEstimate)}
                                      </div>
                                    </div>
                                  </div>
                                  {scheme.category && (
                                    <div className="space-y-2">
                                      <label className="text-sm font-medium text-muted-foreground">Category</label>
                                      <Badge className={cn("text-sm", getCategoryColor(scheme.category))}>
                                        {scheme.category}
                                      </Badge>
                                    </div>
                                  )}
                                  {scheme.description && (
                                    <div className="space-y-2">
                                      <label className="text-sm font-medium text-muted-foreground">Description</label>
                                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                        {scheme.description}
                                      </p>
                                    </div>
                                  )}
                                  {scheme.status && (
                                    <div className="space-y-2">
                                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                                      <div>{getStatusBadge(scheme.status)}</div>
                                    </div>
                                  )}
                                </div>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              [...Array(9)].map((_, i) => (
                <Card key={i} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Skeleton className="h-8 w-full" />
                      <Skeleton className="h-8 w-full" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))
            ) : filteredSchemes.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <BookOpen className="h-16 w-16 mx-auto text-muted-foreground opacity-50 mb-4" />
                <p className="text-muted-foreground text-lg">No schemes found</p>
              </div>
            ) : (
              filteredSchemes.map((scheme) => (
                <Card
                  key={scheme._id}
                  className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg leading-tight line-clamp-2" title={scheme.name}>
                      {scheme.name}
                    </CardTitle>
                    {scheme.category && (
                      <Badge className={cn("w-fit text-xs", getCategoryColor(scheme.category))}>
                        {scheme.category}
                      </Badge>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="text-sm text-muted-foreground">Budget Est.</div>
                        <div className="text-lg font-bold text-blue-600">
                          {formatCurrency(scheme.budgetEstimate)}
                        </div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="text-sm text-muted-foreground">Revised Est.</div>
                        <div className="text-lg font-bold text-purple-600">
                          {formatCurrency(scheme.revisedEstimate)}
                        </div>
                      </div>
                    </div>
                    {scheme.description && (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {scheme.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      {scheme.status && getStatusBadge(scheme.status)}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="hover:bg-emerald-100 hover:text-emerald-600 hover:border-emerald-300 transition-colors"
                            onClick={() => setSelectedScheme(scheme)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl bg-white dark:bg-slate-800">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
                              {scheme.name}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Budget Estimate</label>
                                <div className="text-2xl font-bold text-blue-600">
                                  {formatCurrency(scheme.budgetEstimate)}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Revised Estimate</label>
                                <div className="text-2xl font-bold text-purple-600">
                                  {formatCurrency(scheme.revisedEstimate)}
                                </div>
                              </div>
                            </div>
                            {scheme.category && (
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Category</label>
                                <Badge className={cn("text-sm", getCategoryColor(scheme.category))}>
                                  {scheme.category}
                                </Badge>
                              </div>
                            )}
                            {scheme.description && (
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Description</label>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                  {scheme.description}
                                </p>
                              </div>
                            )}
                            {scheme.status && (
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Status</label>
                                <div>{getStatusBadge(scheme.status)}</div>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}