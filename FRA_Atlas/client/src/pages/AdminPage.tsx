import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/useToast"
import { uploadFRAData, getUsers, updateUser } from "@/api/fra"
import {
  Upload,
  Users,
  Settings,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  Shield,
  Database,
  Map,
  AlertTriangle,
  CloudUpload,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

interface User {
  _id: string
  name: string
  email: string
  role: string
  status: string
  lastLogin: string
}

export function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      console.log('Fetching users...')
      const response = await getUsers() as { users: User[] }
      setUsers(response.users)
      console.log('Users loaded successfully')
    } catch (error) {
      console.error('Error fetching users:', error)
      toast({
        title: "Error",
        description: "Failed to load users",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0])
    }
  }

  const handleFileUpload = async () => {
    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Please select a file to upload",
        variant: "destructive"
      })
      return
    }

    setUploading(true)
    setUploadProgress(0)

    try {
      console.log('Uploading file:', selectedFile.name)

      // Simulate upload progress with more realistic animation
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + Math.random() * 15 + 5 // More realistic progress increments
        })
      }, 300)

      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await uploadFRAData(formData) as { success: boolean; message: string; recordsProcessed: number }

      clearInterval(progressInterval)
      setUploadProgress(100)

      if (response.success) {
        toast({
          title: "Upload Successful",
          description: `${response.recordsProcessed} records processed successfully`
        })
        setSelectedFile(null)
      }

      console.log('File uploaded successfully')
    } catch (error) {
      console.error('Error uploading file:', error)
      toast({
        title: "Upload Failed",
        description: "Failed to upload file",
        variant: "destructive"
      })
    } finally {
      setUploading(false)
      setTimeout(() => setUploadProgress(0), 2000)
    }
  }

  const handleUserUpdate = async (userId: string, updates: { role?: string; status?: string }) => {
    try {
      console.log('Updating user:', userId, updates)
      await updateUser(userId, updates)

      // Update local state
      setUsers(users.map(user =>
        user._id === userId ? { ...user, ...updates } : user
      ))

      toast({
        title: "Success",
        description: "User updated successfully"
      })
      console.log('User updated successfully')
    } catch (error) {
      console.error('Error updating user:', error)
      toast({
        title: "Error",
        description: "Failed to update user",
        variant: "destructive"
      })
    }
  }

  const getUserStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'Active': 'default',
      'Pending': 'secondary',
      'Inactive': 'destructive'
    }
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>
  }

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      'Admin': 'text-red-600',
      'Government Officer': 'text-blue-600',
      'NGO': 'text-green-600',
      'General Viewer': 'text-purple-600',
      'Public User': 'text-gray-600'
    }
    return colors[role] || 'text-gray-600'
  }

  return (
    <TooltipProvider>
      <div className="space-y-6 animate-in fade-in-0 duration-500">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-muted-foreground">
            Manage system data, users, and DSS rules
          </p>
        </div>

        {/* Admin Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  {users.length}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
                Active Users
              </CardTitle>
              <UserCheck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                  {users.filter(u => u.status === 'Active').length}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
                Pending Approvals
              </CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                  {users.filter(u => u.status === 'Pending').length}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
                System Health
              </CardTitle>
              <Shield className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                98%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Admin Tabs */}
        <Tabs defaultValue="data-management" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm">
            <TabsTrigger value="data-management" className="flex items-center data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700 transition-all">
              <Database className="h-4 w-4 mr-2" />
              Data Management
            </TabsTrigger>
            <TabsTrigger value="user-management" className="flex items-center data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700 transition-all">
              <Users className="h-4 w-4 mr-2" />
              User Management
            </TabsTrigger>
            <TabsTrigger value="dss-rules" className="flex items-center data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700 transition-all">
              <Settings className="h-4 w-4 mr-2" />
              DSS Rules
            </TabsTrigger>
          </TabsList>

          {/* Data Management Tab */}
          <TabsContent value="data-management" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Upload FRA Data */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="h-5 w-5 mr-2 text-emerald-600" />
                    Upload FRA Data
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div 
                    className={cn(
                      "border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 cursor-pointer",
                      dragActive 
                        ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" 
                        : "border-slate-300 dark:border-slate-600 hover:border-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10"
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <CloudUpload className={cn(
                      "h-12 w-12 mx-auto mb-4 transition-colors",
                      dragActive ? "text-emerald-600" : "text-muted-foreground"
                    )} />
                    <div className="space-y-2">
                      <p className="text-sm font-medium">
                        {dragActive ? "Drop files here" : "Drop CSV/GeoJSON files here"}
                      </p>
                      <p className="text-xs text-muted-foreground">or click to browse</p>
                    </div>
                    <Input
                      type="file"
                      accept=".csv,.json,.geojson"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="mt-4 cursor-pointer"
                    />
                  </div>

                  {selectedFile && (
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800 animate-in slide-in-from-top-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-emerald-600" />
                          <div>
                            <p className="text-sm font-medium">{selectedFile.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedFile(null)}
                              className="h-8 w-8 hover:bg-red-100 hover:text-red-600 transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Remove file</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>
                  )}

                  {uploadProgress > 0 && (
                    <div className="space-y-2 animate-in slide-in-from-top-2">
                      <div className="flex justify-between text-sm">
                        <span>Upload Progress</span>
                        <span>{Math.round(uploadProgress)}%</span>
                      </div>
                      <Progress value={uploadProgress} className="w-full h-2" />
                      <p className="text-xs text-muted-foreground">
                        {uploadProgress < 100 ? "Processing file..." : "Upload complete!"}
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={handleFileUpload}
                    disabled={!selectedFile || uploading}
                    className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-200"
                  >
                    {uploading ? (
                      <>
                        <Upload className="h-4 w-4 mr-2 animate-pulse" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Data
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Upload Asset Maps */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Map className="h-5 w-5 mr-2 text-blue-600" />
                    Upload Asset Maps
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all duration-300 cursor-pointer">
                    <Map className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Drop Shapefile (ZIP) here</p>
                      <p className="text-xs text-muted-foreground">Supports .shp, .kml, .gpx formats</p>
                    </div>
                    <Input
                      type="file"
                      accept=".zip,.shp,.kml,.gpx"
                      className="mt-4 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="map-description">Description</Label>
                      <Textarea
                        id="map-description"
                        placeholder="Describe the asset map..."
                        className="mt-1 hover:border-blue-300 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <Label htmlFor="map-source">Data Source</Label>
                      <Input
                        id="map-source"
                        placeholder="e.g., Survey 2024, Satellite imagery"
                        className="mt-1 hover:border-blue-300 focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200">
                    <Map className="h-4 w-4 mr-2" />
                    Upload Asset Map
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="user-management" className="space-y-6">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Login</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        [...Array(4)].map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-8 w-32" /></TableCell>
                          </TableRow>
                        ))
                      ) : (
                        users.map((user) => (
                          <TableRow key={user._id} className="hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all duration-200">
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                              <span className={cn("font-medium", getRoleColor(user.role))}>
                                {user.role}
                              </span>
                            </TableCell>
                            <TableCell>{getUserStatusBadge(user.status)}</TableCell>
                            <TableCell className="text-muted-foreground">
                              {user.lastLogin === 'Never' ? 'Never' : new Date(user.lastLogin).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Select
                                  value={user.role}
                                  onValueChange={(value) => handleUserUpdate(user._id, { role: value })}
                                >
                                  <SelectTrigger className="w-32 h-8 hover:border-blue-300 transition-colors">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Admin">Admin</SelectItem>
                                    <SelectItem value="Government Officer">Gov Officer</SelectItem>
                                    <SelectItem value="NGO">NGO</SelectItem>
                                    <SelectItem value="General Viewer">Viewer</SelectItem>
                                    <SelectItem value="Public User">Public</SelectItem>
                                  </SelectContent>
                                </Select>

                                {user.status === 'Pending' ? (
                                  <div className="flex space-x-1">
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Button
                                          size="icon"
                                          variant="outline"
                                          className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-100 transition-colors"
                                          onClick={() => handleUserUpdate(user._id, { status: 'Active' })}
                                        >
                                          <CheckCircle className="h-4 w-4" />
                                        </Button>
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Approve user</p>
                                      </TooltipContent>
                                    </Tooltip>
                                    <Tooltip>
                                      <TooltipTrigger asChild>
                                        <Button
                                          size="icon"
                                          variant="outline"
                                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-100 transition-colors"
                                          onClick={() => handleUserUpdate(user._id, { status: 'Inactive' })}
                                        >
                                          <XCircle className="h-4 w-4" />
                                        </Button>
                                      </TooltipTrigger>
                                      <TooltipContent>
                                        <p>Reject user</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  </div>
                                ) : (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        size="icon"
                                        variant="outline"
                                        className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-100 transition-colors"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      <p>Delete user</p>
                                    </TooltipContent>
                                  </Tooltip>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DSS Rules Tab */}
          <TabsContent value="dss-rules" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Existing Rules */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2 text-purple-600" />
                    Existing DSS Rules
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'PM-KISAN Eligibility', conditions: 'IFR approved + Agricultural assets', active: true },
                    { name: 'MGNREGA Priority', conditions: 'High tribal population + Pending claims', active: true },
                    { name: 'Forest Conservation', conditions: 'CFR approved + Forest assets', active: false },
                  ].map((rule, index) => (
                    <div key={index} className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-200 hover:shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{rule.name}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant={rule.active ? "default" : "secondary"} className={rule.active ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" : ""}>
                            {rule.active ? "Active" : "Inactive"}
                          </Badge>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                                <Edit className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Edit rule</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500 hover:bg-red-100 hover:text-red-600 transition-colors">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Delete rule</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{rule.conditions}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Add New Rule */}
              <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2 text-green-600" />
                    Add New DSS Rule
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="scheme-name">Scheme Name</Label>
                    <Input
                      id="scheme-name"
                      placeholder="e.g., New Agricultural Scheme"
                      className="mt-1 hover:border-green-300 focus:border-green-500 transition-colors"
                    />
                  </div>

                  <div>
                    <Label htmlFor="scheme-description">Description</Label>
                    <Textarea
                      id="scheme-description"
                      placeholder="Brief description of the scheme..."
                      className="mt-1 hover:border-green-300 focus:border-green-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Eligibility Conditions</Label>

                    <Select>
                      <SelectTrigger className="hover:border-green-300 transition-colors">
                        <SelectValue placeholder="Select condition type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ifr-status">IFR Status</SelectItem>
                        <SelectItem value="cr-status">CR Status</SelectItem>
                        <SelectItem value="cfr-status">CFR Status</SelectItem>
                        <SelectItem value="asset-type">Asset Type</SelectItem>
                        <SelectItem value="tribal-population">Tribal Population</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger className="hover:border-green-300 transition-colors">
                        <SelectValue placeholder="Select operator" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="equals">Equals</SelectItem>
                        <SelectItem value="greater-than">Greater than</SelectItem>
                        <SelectItem value="less-than">Less than</SelectItem>
                        <SelectItem value="contains">Contains</SelectItem>
                      </SelectContent>
                    </Select>

                    <Input placeholder="Value" className="hover:border-green-300 focus:border-green-500 transition-colors" />
                  </div>

                  <div>
                    <Label htmlFor="threshold">Confidence Threshold (%)</Label>
                    <Input
                      id="threshold"
                      type="number"
                      min="0"
                      max="100"
                      placeholder="85"
                      className="mt-1 hover:border-green-300 focus:border-green-500 transition-colors"
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-200">
                    <Settings className="h-4 w-4 mr-2" />
                    Create DSS Rule
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  )
}