import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi, issuesApi } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Settings, MapPin, Award, Activity, LogOut, Clock } from "lucide-react";

interface Profile {
  name?: string;
  email?: string;
  profile_photo?: string;
  bio?: string;
  role?: string;
}

interface Stats {
  reportsSubmitted: number;
  rewardsEarned: number;
  issuesResolved: number;
}

interface SubmittedIssue {
  id: string;
  title: string;
  description: string | null;
  category: string;
  location: string;
  priority: string;
  status: string;
  authority_name: string;
  forwarding_status: "queued" | "forwarded" | "failed";
  forwarding_error: string | null;
  created_at: string;
}

const Account: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<Stats>({ reportsSubmitted: 0, rewardsEarned: 0, issuesResolved: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittedIssues, setSubmittedIssues] = useState<SubmittedIssue[]>([]);
  const navigate = useNavigate();

  const fetchProfileAndStats = async () => {
    try {
      const { data, error } = await authApi.me();

      if (error || !data?.user) {
        navigate("/login");
        return;
      }

      if (data.profile) {
        setProfile(data.profile);
      } else {
        // If no profile, use email from auth
        setProfile({
          name: data.user.email?.split('@')[0],
          email: data.user.email,
          role: "citizen"
        });
      }

      const issuesResult = await issuesApi.mine();
      if (issuesResult.error) {
        setError(issuesResult.error);
        return;
      }

      const userIssues = (issuesResult.data || []) as SubmittedIssue[];
      setSubmittedIssues(userIssues);
      setStats({
        reportsSubmitted: userIssues.length,
        rewardsEarned: 7,
        issuesResolved: userIssues.filter((issue) => issue.status === "resolved").length,
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError("Failed to load profile data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileAndStats();
  }, []);

  const handleManageProfile = () => {
    navigate("/settings");
  };

  const handleLogout = async () => {
    authApi.logout();
    window.location.href = "/";
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    fetchProfileAndStats();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-slate-100 via-gray-50 to-slate-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your account...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-100 via-gray-50 to-slate-200">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="type-h1 text-foreground">My Account</h1>
          <nav className="space-x-6">
            <Link
              to="/account"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Overview
            </Link>
            <Link
              to="/settings"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto p-8">
        {/* Profile Summary */}
        <Card className="mb-10">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-6">
              <Avatar className="w-20 h-20">
                {profile?.profile_photo ? (
                  <AvatarImage src={profile.profile_photo} alt={profile.name} />
                ) : (
                  <AvatarFallback className="text-2xl">
                    {(profile?.name || profile?.email?.split('@')[0] || "U")[0]}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="type-h2 text-foreground">
                    {profile?.name || profile?.email?.split('@')[0] || "User"}
                  </h2>
                  <Badge variant="secondary">Citizen</Badge>
                </div>
                <p className="text-gray-600 mb-4">
                  Welcome to Civic Report! Help make your community better by reporting issues.
                </p>
                <div className="flex space-x-4">
                  <Button onClick={handleManageProfile} variant="outline">
                    <User className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button onClick={handleLogout} variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="mb-10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Government Submission History
            </CardTitle>
            <CardDescription>
              Your issues, the department they were routed to, and the exact submission time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submittedIssues.length === 0 ? (
              <p className="text-sm text-gray-600">You have not submitted any issues yet.</p>
            ) : (
              <div className="space-y-4">
                {submittedIssues.map((issue) => {
                  const statusLabel = issue.forwarding_status === "forwarded"
                    ? "Forwarded to department"
                    : issue.forwarding_status === "failed"
                      ? "Forwarding failed"
                      : "Queued for department";
                  const statusClass = issue.forwarding_status === "forwarded"
                    ? "bg-green-100 text-green-700"
                    : issue.forwarding_status === "failed"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700";

                  return (
                    <div key={issue.id} className="rounded-xl border border-gray-200 p-4">
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="type-h4 text-foreground">{issue.title}</h3>
                          <p className="mt-1 text-sm text-gray-600">
                            {issue.description || "No description provided."}
                          </p>
                        </div>
                        <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${statusClass}`}>
                          {statusLabel}
                        </span>
                      </div>
                      <div className="mt-4 grid gap-2 text-sm text-gray-600 md:grid-cols-2">
                        <p><strong>Category:</strong> {issue.category}</p>
                        <p><strong>Government department:</strong> {issue.authority_name}</p>
                        <p><strong>Location:</strong> {issue.location}</p>
                        <p><strong>Submitted:</strong> {new Date(issue.created_at).toLocaleString()}</p>
                        <p><strong>Issue status:</strong> {issue.status.replace(/_/g, " ")}</p>
                        {issue.forwarding_error && (
                          <p className="text-red-600"><strong>Delivery note:</strong> {issue.forwarding_error}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <MapPin className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="type-h3 type-data text-foreground">{stats.reportsSubmitted}</p>
                  <p className="type-body-sm text-muted-foreground">Reports Submitted</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Award className="h-8 w-8 text-green-600" />
                <div>
                  <p className="type-h3 type-data text-foreground">{stats.rewardsEarned}</p>
                  <p className="type-body-sm text-muted-foreground">Rewards Earned</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <Activity className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="type-h3 type-data text-foreground">{stats.issuesResolved}</p>
                  <p className="type-body-sm text-muted-foreground">Issues Resolved</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Grid Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <Card className="hover:shadow-xl transition cursor-pointer" onClick={handleManageProfile}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Profile Details
              </CardTitle>
              <CardDescription>Update your name, email, and password.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="default" className="w-full">
                Manage Profile
              </Button>
            </CardContent>
          </Card>

          {/* Settings Card */}
          <Card className="hover:shadow-xl transition cursor-pointer" onClick={handleManageProfile}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </CardTitle>
              <CardDescription>Customize your theme, notifications, and privacy.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="default" className="w-full">
                Open Settings
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Account;
