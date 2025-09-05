import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit, Trash2, Calendar, MapPin } from "lucide-react";
import { useToast } from "@/hooks/useToast";

interface Activity {
  id: string;
  name: string;
  createdAt: string;
  coverageArea: string;
  type: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const { toast } = useToast();

  const handleView = (activity: Activity) => {
    console.log('Viewing activity:', activity.id);
    toast({
      title: "Opening Map",
      description: `Loading ${activity.name}...`,
    });
  };

  const handleEdit = (activity: Activity) => {
    console.log('Editing activity:', activity.id);
    toast({
      title: "Edit Mode",
      description: `Editing metadata for ${activity.name}`,
    });
  };

  const handleDelete = (activity: Activity) => {
    console.log('Deleting activity:', activity.id);
    toast({
      title: "Deleted",
      description: `${activity.name} has been deleted`,
      variant: "destructive",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'Asset Mapping': 'bg-green-100 text-green-800',
      'IFR Claims': 'bg-blue-100 text-blue-800',
      'CFR Analysis': 'bg-purple-100 text-purple-800',
      'Boundary Mapping': 'bg-orange-100 text-orange-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-4 rounded-lg bg-white/50 border border-white/30 hover:bg-white/70 transition-all duration-200"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="font-medium text-gray-900">{activity.name}</h4>
                <Badge className={getTypeColor(activity.type)}>
                  {activity.type}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(activity.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {activity.coverageArea}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleView(activity)}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleEdit(activity)}
                className="text-gray-600 hover:text-gray-700 hover:bg-gray-50"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(activity)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}