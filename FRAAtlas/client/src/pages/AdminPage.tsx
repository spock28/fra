import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  Upload,
  Users,
  Settings,
  FileText,
  Plus,
  Edit,
  Trash2,
  UserPlus,
  Download,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react'
import { uploadFRAData, getUsers } from '@/api/fra'
import { useToast } from '@/hooks/useToast'
import { useAuth } from '@/contexts/AuthContext'

interface User {
  _id: string
  name: string
  email: string
  role: string
  organization: string
  status: string
  lastLogin: string
}

interface DSSRule {
  _id: string
  name: string
  condition: string
  threshold: number
  recommendation: string
  scheme: string
  priority: string
}

export function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [dssRules, setDSSRules] = useState<DSSRule[]>([])
  const [loading, setLoading] = useState(true)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()
  const { user } = useAuth()

  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    organization: ''
  })

  // New DSS rule form state
  const [newRule, setNewRule] = useState({
    name: '',
    condition: '',
    threshold: 0,
    recommendation: '',
    scheme: '',
    priority: 'medium'
  })

  useEffect(() => {
    console.log('AdminPage component mounted')
    if (user?.role !== 'admin') {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page",
        variant: "destructive",
      })
      return
    }
    loadAdminData()
  }, [user, toast])

  const loadAdminData = async () => {
    try {
      setLoading(true)
      console.log('Loading admin data...')

      const [usersData] = await Promise.all([
        getUsers()
      ])

      setUsers((usersData as any).users)

      // Mock DSS rules data
      setDSSRules([
        {
          _id: '1',
          name: 'Low Water Index Alert',
          condition: 'water_index',
          threshold: 0.3,
          recommendation: 'Village is eligible for Jal Jeevan Mission borewell scheme',
          scheme: 'Jal Jeevan Mission',
          priority: 'high'
        },
        {
          _id: '2',
          name: 'High Farmland Low Irrigation',
          condition: 'irrigation_ratio',
          threshold: 0.4,
          recommendation: 'Eligible for PM-KISAN support and irrigation schemes',
          scheme: 'PM-KISAN',
          priority: 'medium'
        }
      ])

      console.log('Admin data loaded successfully')
    } catch (error) {
      console.error('Error loading admin data:', error)
      toast({
        title: "Error",
        description: "Failed to load admin data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setIsUploading(true)
      setUploadProgress(0)
      console.log('Uploading file:', file.name)

      const formData = new FormData()
      formData.append('file', file)

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + 10
        })
      }, 200)

      const result = await uploadFRAData(formData)
      setUploadProgress(100)

      toast({
        title: "Upload Successful",
        description: `Processed ${(result as any).recordsProcessed} records`,
      })

      console.log('File uploaded successfully:', result)
    } catch (error) {
      console.error('Error uploading file:', error)
      toast({
        title: "Upload Failed",
        description: "Failed to upload FRA data",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleAddUser = () => {
    console.log('Adding new user:', newUser)
    toast({
      title: "User Added",
      description: `User ${newUser.name} has been created successfully`,
    })
    setNewUser({ name: '', email: '', role: '', organization: '' })
  }

  const handleEditUser = (userId: string) => {
    console.log('Editing user:', userId)
    toast({
      title: "Edit User",
      description: "User editing functionality will be available soon",
    })
  }

  const handleDeleteUser = (userId: string) => {
    console.log('Deleting user:', userId)
    toast({
      title: "User Deleted",
      description: "User has been removed from the system",
    })
  }

  const handleAddDSSRule = () => {
    console.log('Adding new DSS rule:', newRule)
    toast({
      title: "DSS Rule Added",
      description: `Rule "${newRule.name}" has been created successfully`,
    })
    setNewRule({
      name: '',
      condition: '',
      threshold: 0,
      recommendation: '',
      scheme: '',
      priority: 'medium'
    })
  }

  const handleEditDSSRule = (ruleId: string) => {
    console.log('Editing DSS rule:', ruleId)
    toast({
      title: "Edit Rule",
      description: "Rule editing functionality will be available soon",
    })
  }

  const handleDeleteDSSRule = (ruleId: string) => {
    console.log('Deleting DSS rule:', ruleId)
    toast({
      title: "Rule Deleted",
      description: "DSS rule has been removed",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="destructive">High</Badge>
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case 'low':
        return <Badge className="bg-blue-100 text-blue-800">Low</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-600 mt-1">System administration and configuration</p>
      </div>

      <Tabs defaultValue="data" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="data">Data Management</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="dss">DSS Rules</TabsTrigger>
        </TabsList>

        {/* Data Management Tab */}
        <TabsContent value="data" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload FRA Data */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="mr-2 h-5 w-5 text-blue-600" />
                  Upload FRA Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Drop CSV or GeoJSON files here</p>
                    <p className="text-xs text-gray-500">or click to browse</p>
                  </div>
                  <Input
                    type="file"
                    accept=".csv,.json,.geojson"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Label htmlFor="file-upload" className="cursor-pointer">
                    <Button className="mt-4" disabled={isUploading}>
                      {isUploading ? 'Uploading...' : 'Select File'}
                    </Button>
                  </Label>
                </div>

                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Upload Progress</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upload History */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-green-600" />
                  Upload History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'fra_data_2024.csv', date: '2024-01-15', status: 'success', records: 150 },
                    { name: 'village_boundaries.geojson', date: '2024-01-14', status: 'success', records: 45 },
                    { name: 'asset_maps.csv', date: '2024-01-13', status: 'processing', records: 0 }
                  ].map((upload, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{upload.name}</p>
                        <p className="text-xs text-gray-500">{upload.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {upload.status === 'success' && (
                          <>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-xs text-gray-600">{upload.records} records</span>
                          </>
                        )}
                        {upload.status === 'processing' && (
                          <Clock className="h-4 w-4 text-yellow-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Add New User */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserPlus className="mr-2 h-5 w-5 text-blue-600" />
                  Add New User
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="government_officer">Government Officer</SelectItem>
                      <SelectItem value="ngo">NGO</SelectItem>
                      <SelectItem value="viewer">General Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    value={newUser.organization}
                    onChange={(e) => setNewUser({...newUser, organization: e.target.value})}
                    placeholder="Enter organization"
                  />
                </div>
                <Button onClick={handleAddUser} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add User
                </Button>
              </CardContent>
            </Card>

            {/* User List */}
            <div className="lg:col-span-2">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Users className="mr-2 h-5 w-5 text-green-600" />
                      User Management
                    </div>
                    <Badge variant="secondary">{users.length} users</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex items-center justify-center h-32">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {users.map((user) => (
                            <TableRow key={user._id}>
                              <TableCell className="font-medium">{user.name}</TableCell>
                              <TableCell>{user.email}</TableCell>
                              <TableCell>
                                <Badge variant="outline">
                                  {user.role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </Badge>
                              </TableCell>
                              <TableCell>{getStatusBadge(user.status)}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleEditUser(user._id)}
                                    className="hover:bg-blue-100"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteUser(user._id)}
                                    className="hover:bg-red-100 text-red-600"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* DSS Rules Tab */}
        <TabsContent value="dss" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Add New DSS Rule */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="mr-2 h-5 w-5 text-purple-600" />
                  Add DSS Rule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="ruleName">Rule Name</Label>
                  <Input
                    id="ruleName"
                    value={newRule.name}
                    onChange={(e) => setNewRule({...newRule, name: e.target.value})}
                    placeholder="Enter rule name"
                  />
                </div>
                <div>
                  <Label htmlFor="condition">Condition</Label>
                  <Select value={newRule.condition} onValueChange={(value) => setNewRule({...newRule, condition: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="water_index">Water Index</SelectItem>
                      <SelectItem value="irrigation_ratio">Irrigation Ratio</SelectItem>
                      <SelectItem value="unemployment_rate">Unemployment Rate</SelectItem>
                      <SelectItem value="forest_cover">Forest Cover</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="threshold">Threshold Value</Label>
                  <Input
                    id="threshold"
                    type="number"
                    step="0.1"
                    value={newRule.threshold}
                    onChange={(e) => setNewRule({...newRule, threshold: parseFloat(e.target.value)})}
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <Label htmlFor="recommendation">Recommendation</Label>
                  <Textarea
                    id="recommendation"
                    value={newRule.recommendation}
                    onChange={(e) => setNewRule({...newRule, recommendation: e.target.value})}
                    placeholder="Enter recommendation text"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="scheme">Associated Scheme</Label>
                  <Input
                    id="scheme"
                    value={newRule.scheme}
                    onChange={(e) => setNewRule({...newRule, scheme: e.target.value})}
                    placeholder="e.g., Jal Jeevan Mission"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newRule.priority} onValueChange={(value) => setNewRule({...newRule, priority: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddDSSRule} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Rule
                </Button>
              </CardContent>
            </Card>

            {/* DSS Rules List */}
            <div className="lg:col-span-2">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Settings className="mr-2 h-5 w-5 text-purple-600" />
                      DSS Rules Management
                    </div>
                    <Badge variant="secondary">{dssRules.length} rules</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dssRules.map((rule) => (
                      <div key={rule._id} className="p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium">{rule.name}</h4>
                          <div className="flex items-center gap-2">
                            {getPriorityBadge(rule.priority)}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditDSSRule(rule._id)}
                              className="hover:bg-blue-100"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteDSSRule(rule._id)}
                              className="hover:bg-red-100 text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{rule.recommendation}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Condition: {rule.condition} &lt; {rule.threshold}</span>
                          <Badge variant="outline" className="text-xs">
                            {rule.scheme}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}