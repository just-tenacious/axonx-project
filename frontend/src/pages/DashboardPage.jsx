import { useAuthStore } from '../store/useAuthStore';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/Card';
import { Network, Activity, Calendar, FileText, FlaskConical, Users, Building2, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const role = user?.role || 'patient';
  const name = user?.name || 'User';

  const renderRoleSpecificContent = () => {
    switch (role) {
      case 'doctor':
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Pending Appointments</CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">12</div><p className="text-xs text-muted-foreground">4 tasks require urgent review</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">142</div><p className="text-xs text-muted-foreground">+3 assigned this week</p></CardContent>
            </Card>
          </>
        );
      case 'hospital':
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
                <Building2 className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">450</div><p className="text-xs text-muted-foreground">Doctors and nurses on duty</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Bed Availability</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">84%</div><p className="text-xs text-muted-foreground">14 ICU beds currently free</p></CardContent>
            </Card>
          </>
        );
      case 'student':
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Learning Modules</CardTitle>
                <BookOpen className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">5</div><p className="text-xs text-muted-foreground">Modules in progress</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Upcoming Exams</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">2</div><p className="text-xs text-muted-foreground">Next exam in 4 days</p></CardContent>
            </Card>
          </>
        );
      case 'researcher':
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Clinical Trials</CardTitle>
                <FlaskConical className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">3</div><p className="text-xs text-muted-foreground">1 phase awaiting approval</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Paper Citations</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">{user?.citationsCount || 1024}</div><p className="text-xs text-green-500">+42 this month</p></CardContent>
            </Card>
          </>
        );
      case 'admin':
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Platform Users</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">14,242</div><p className="text-xs text-muted-foreground">+312 this week</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">24</div><p className="text-xs text-muted-foreground">Hospitals pending verification</p></CardContent>
            </Card>
          </>
        );
      default: // patient
        return (
          <>
            <Card className="border-primary/20 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Upcoming Visits</CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">1</div><p className="text-xs text-muted-foreground">Dr. Verma - Cardiology</p></CardContent>
            </Card>
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Recent Lab Results</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent><div className="text-2xl font-bold">Clear</div><p className="text-xs text-muted-foreground">Blood test updated 2d ago</p></CardContent>
            </Card>
          </>
        );
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl space-y-8 animate-in fade-in duration-500">

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 bg-muted/30 rounded-2xl border">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hello, {name}! <span className="text-2xl ml-1">👋</span></h1>
          <p className="text-muted-foreground mt-2 font-medium">
            You are logged into the <span className="capitalize text-primary">{role}</span> portal.
          </p>
        </div>
        <div className="bg-background px-4 py-2 rounded-xl text-sm border shadow-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Network Status: Constellation Active
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {renderRoleSpecificContent()}

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Network Connections</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">2,400+</div><p className="text-xs text-muted-foreground">Global active nodes</p></CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">System Alert</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-lg font-bold text-green-600 dark:text-green-400">All Systems Go</div><p className="text-xs text-muted-foreground">Platform functioning nominally</p></CardContent>
        </Card>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="mt-6 border-dashed border-2 bg-transparent shadow-none p-12 flex flex-col items-center justify-center text-center">
          <Network className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold capitalize">Simulated {role} Area</h3>
          <p className="text-muted-foreground max-w-md mt-2 leading-relaxed">
            This dashboard data is fully generated in-memory. If there was a backend connected, standard {role} metrics, tables, and graphs would render securely here based on JWT tokens!
          </p>
        </Card>
      </motion.div>

    </div>
  );
}
