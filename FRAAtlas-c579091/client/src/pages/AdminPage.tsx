import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/useToast";
import { uploadFRAData, getUsers } from "@/api/fra";
import {
  Upload,
  Users,
  Settings,
  FileText,
  Database,
  UserPlus,
  Edit,
  ToggleLeft,
  ToggleRight,
  RefreshCw,
  Shield,
  Calendar,
  CheckCircle,
  XCircle
} from "lucide-react";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

export function AdminPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        console.log('Loading users...');
        const response = await getUsers();
        setUsers((response as any).users);
        console.log('Users loaded successfully');
      } catch (error) {
        console.error('Error loading users:', error);
        toast({
          title: "Error",
          description: "Failed to load users",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [toast]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log('Uploading file:', file.name, 'Type:', type);
    setUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      const response = await uploadFRAData(formData);

      clearInterval(progressInterval);
      setUploadProgress(100);

      toast({
        title: "Upload Successful",
        description: `${file.name} has been uploaded successfully`,
      });

      console.log('Upload response:', response);
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Upload Failed",
        description: "Failed to upload file. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
      // Reset file input
      event.target.value = '';
    }
  };

  const handleUserAction = (action: string, user: User) => {
    console.log('User action:', action, user.name);
    toast({
      title: "Action Completed",
      description: `${action} performed for ${user.name}`,
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status: string) => {
    return status === 'Active' ?
      <CheckCircle className="h-4 w-4 text-green-600" /> :
      <XCircle className="h-4 w-4 text-red-600" />;
  };

  const getRoleColor = (role: string) => {
    const colors = {
      'Admin': 'bg-red-100 text-red-800',
      'Government Officer': 'bg-blue-100 text-blue-800',
      'NGO': 'bg-green-100 text-green-800',
      'General Viewer': 'bg-gray-100 text-gray-800'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-purple-100">System administration and data management</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="data" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm">
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Data Management
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            User Management
          </TabsTrigger>
          <TabsTrigger value="dss" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            DSS Rules
          </TabsTrigger>
        </TabsList>

        {/* Data Management Tab */}
        <TabsContent value="data" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload FRA Data */}
            <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Upload FRA Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-4">
                    Drag and drop CSV/GeoJSON files or click to browse
                  </p>
                  <Input
                    type="file"
                    accept=".csv,.json,.geojson"
                    onChange={(e) => handleFileUpload(e, 'fra-data')}
                    className="hidden"
                    id="fra-upload"
                    disabled={uploading}
                  />
                  <Button
                    onClick={() => document.getElementById('fra-upload')?.click()}
                    disabled={uploading}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {uploading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Uploading... {uploadProgress}%
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4 mr-2" />
                        Select Files
                      </>
                    )}
                  </Button>
                </div>

                {uploading && (
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Upload History</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span>bastar_claims_2024.csv</span>
                      <Badge className="bg-green-100 text-green-800">Success</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                      <span>kondagaon_assets.geojson</span>
                      <Badge className="bg-green-100 text-green-800">Success</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upload Asset Maps */}
            <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Upload Asset Maps
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-4">
                    Upload AI-processed shapefiles and asset boundaries
                  </p>
                  <Input
                    type="file"
                    accept=".shp,.zip,.kml"
                    onChange={(e) => handleFileUpload(e, 'asset-maps')}
                    className="hidden"
                    id="asset-upload"
                    disabled={uploading}
                  />
                  <Button
                    onClick={() => document.getElementById('asset-upload')?.click()}
                    disabled={uploading}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Assets
                  </Button>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Batch Upload</h4>
                  <p className="text-xs text-gray-600">
                    Upload multiple files at once for batch processing
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Enable Batch Mode
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                User Management
              </CardTitle>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <UserPlus className="h-4 w-4 mr-2" />
                Add New User
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user._id} className="hover:bg-white/50">
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(user.status)}
                            <span className="text-sm">{user.status}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Calendar className="h-3 w-3" />
                            {formatDate(user.lastLogin)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleUserAction('Edit', user)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleUserAction('Toggle Status', user)}
                              className="text-gray-600 hover:text-gray-700 hover:bg-gray-50"
                            >
                              {user.status === 'Active' ? 
                                <ToggleRight className="h-4 w-4" /> : 
                                <ToggleLeft className="h-4 w-4" />
                              }
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DSS Rules Tab */}
        <TabsContent value="dss" className="space-y-6">
          <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                Decision Support System Rules
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-800">Current Rules</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-medium text-blue-900">Water Index Rule</h5>
                      <p className="text-sm text-blue-700 mt-1">
                        If water index &lt; 0.3 → Recommend Jal Jeevan Mission
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h5 className="font-medium text-green-900">Agriculture Support Rule</h5>
                      <p className="text-sm text-green-700 mt-1">
                        If farmland &gt; 50ha AND irrigation &lt; 30% → Recommend PM-KISAN
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h5 className="font-medium text-purple-900">Forest Conservation Rule</h5>
                      <p className="text-sm text-purple-700 mt-1">
                        If forest cover &gt; 70% → Eligible for DAJGUA funds
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-purple-100 text-purple-800">Active</Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    <Settings className="h-4 w-4 mr-2" />
                    Add New Rule
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-800">Rule Testing</h4>
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <h5 className="font-medium text-gray-900 mb-3">Test Village Data</h5>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Water Index</label>
                        <Input type="number" placeholder="0.0 - 1.0" step="0.1" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Farmland (hectares)</label>
                        <Input type="number" placeholder="Enter farmland area" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Forest Cover (%)</label>
                        <Input type="number" placeholder="0 - 100" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Irrigation Coverage (%)</label>
                        <Input type="number" placeholder="0 - 100" />
                      </div>
                    </div>

                    <Button className="w-full mt-4 bg-gray-600 hover:bg-gray-700 text-white">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Test Rules
                    </Button>

                    <div className="mt-4 p-3 bg-white rounded border">
                      <h6 className="text-sm font-medium text-gray-800 mb-2">Test Results:</h6>
                      <p className="text-xs text-gray-600">
                        Enter test data above to see which recommendations would be generated.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}