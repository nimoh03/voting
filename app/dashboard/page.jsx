"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/mycomponents/Header";
import Footer from "@/mycomponents/Footer";
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  Mail, 
  Award, 
  Calendar,
  Eye,
  Heart,
  DollarSign,
  User,
  MapPin,
  Clock,
  Star,
  Bell
} from "lucide-react";

// Mock nominee data (would come from authentication)
const mockNominee = {
  id: "1",
  name: "Adaora Okafor",
  email: "adaora.okafor@email.com",
  phone: "+234 803 123 4567",
  category: "Business & Entrepreneurship",
  location: "Lagos, Nigeria",
  bio: "CEO and founder of TechVenture Solutions, leading digital transformation across Africa with over 10 years of experience in technology and business development.",
  registrationDate: "2024-01-15",
  verificationStatus: "verified",
  totalVotes: 1250,
  votingRank: 3,
  totalVoters: 892,
};

// Mock voting data
const mockVotingData = [
  { id: "1", voterName: "John Smith", votes: 5, amount: 250, date: "2024-03-15", time: "14:30" },
  { id: "2", voterName: "Sarah Johnson", votes: 3, amount: 150, date: "2024-03-15", time: "11:20" },
  { id: "3", voterName: "Michael Brown", votes: 10, amount: 500, date: "2024-03-14", time: "16:45" },
  { id: "4", voterName: "Emily Davis", votes: 2, amount: 100, date: "2024-03-14", time: "09:15" },
  { id: "5", voterName: "David Wilson", votes: 7, amount: 350, date: "2024-03-13", time: "13:30" },
  { id: "6", voterName: "Lisa Anderson", votes: 4, amount: 200, date: "2024-03-13", time: "10:45" },
  { id: "7", voterName: "James Taylor", votes: 15, amount: 750, date: "2024-03-12", time: "15:20" },
  { id: "8", voterName: "Jennifer Martinez", votes: 1, amount: 50, date: "2024-03-12", time: "12:10" },
];

const mockNotifications = [
  { id: "1", message: "You received 5 new votes from John Smith", date: "2024-03-15", time: "14:30", type: "vote" },
  { id: "2", message: "You received 3 new votes from Sarah Johnson", date: "2024-03-15", time: "11:20", type: "vote" },
  { id: "3", message: "Your profile was viewed 25 times today", date: "2024-03-15", time: "08:00", type: "view" },
  { id: "4", message: "You received 10 new votes from Michael Brown", date: "2024-03-14", time: "16:45", type: "vote" },
];

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Welcome back, {mockNominee.name.split(' ')[0]}!
                </h1>
                <p className="text-gray-600">
                  Track your voting progress and manage your nominee profile
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge 
                  variant="secondary" 
                  className="text-sm px-3 py-1"
                  style={{
                    backgroundColor: mockNominee.verificationStatus === 'verified' 
                      ? 'hsla(142, 72%, 29%, 0.1)' 
                      : 'rgba(254, 240, 138, 0.5)',
                    color: mockNominee.verificationStatus === 'verified' 
                      ? 'hsl(142, 72%, 29%)' 
                      : '#92400e',
                    borderColor: mockNominee.verificationStatus === 'verified' 
                      ? 'hsla(142, 72%, 29%, 0.2)' 
                      : '#fcd34d'
                  }}
                >
                  <Award className="h-4 w-4 mr-1" />
                  {mockNominee.verificationStatus === 'verified' ? 'Verified Nominee' : 'Pending Verification'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card 
              className="transition-all duration-300 hover:scale-[1.02]"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px hsla(220, 85%, 25%, 0.1)';
              }}
            >
              <CardContent className="p-6 text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Heart className="h-6 w-6" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-2xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  {mockNominee.totalVotes.toLocaleString()}
                </h3>
                <p className="text-gray-600 text-sm">Total Votes</p>
              </CardContent>
            </Card>

            <Card 
              className="transition-all duration-300 hover:scale-[1.02]"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="p-6 text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'hsl(220, 85%, 25%)' }}
                >
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 
                  className="text-2xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  {mockNominee.totalVoters}
                </h3>
                <p className="text-gray-600 text-sm">Unique Voters</p>
              </CardContent>
            </Card>

            <Card 
              className="transition-all duration-300 hover:scale-[1.02]"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="p-6 text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
                >
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 
                  className="text-2xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  #{mockNominee.votingRank}
                </h3>
                <p className="text-gray-600 text-sm">Current Rank</p>
              </CardContent>
            </Card>

            <Card 
              className="transition-all duration-300 hover:scale-[1.02]"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="p-6 text-center">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{
                    background: 'linear-gradient(135deg, hsl(220, 85%, 25%), hsl(220, 95%, 15%))'
                  }}
                >
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <h3 
                  className="text-2xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  ₦{(mockNominee.totalVotes * 50).toLocaleString()}
                </h3>
                <p className="text-gray-600 text-sm">Total Value</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList 
              className="grid w-full grid-cols-4"
              style={{ backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)' }}
            >
              <TabsTrigger 
                value="overview" 
                className="data-[state=active]:text-white transition-all duration-200"
                style={{
                  '--active-bg': 'hsl(45, 95%, 58%)',
                  '--active-color': 'hsl(220, 95%, 15%)'
                }}
                onMouseEnter={(e) => {
                  if (activeTab === 'overview') {
                    e.target.style.backgroundColor = 'hsl(45, 95%, 58%)';
                    e.target.style.color = 'hsl(220, 95%, 15%)';
                  }
                }}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="votes" 
                className="data-[state=active]:text-white transition-all duration-200"
                style={{
                  '--active-bg': 'hsl(45, 95%, 58%)',
                  '--active-color': 'hsl(220, 95%, 15%)'
                }}
              >
                <Heart className="h-4 w-4 mr-2" />
                Vote History
              </TabsTrigger>
              <TabsTrigger 
                value="profile" 
                className="data-[state=active]:text-white transition-all duration-200"
                style={{
                  '--active-bg': 'hsl(45, 95%, 58%)',
                  '--active-color': 'hsl(220, 95%, 15%)'
                }}
              >
                <User className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger 
                value="notifications" 
                className="data-[state=active]:text-white transition-all duration-200"
                style={{
                  '--active-bg': 'hsl(45, 95%, 58%)',
                  '--active-color': 'hsl(220, 95%, 15%)'
                }}
              >
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}>
                  <CardHeader>
                    <CardTitle 
                      className="flex items-center space-x-2"
                      style={{ color: 'hsl(220, 85%, 25%)' }}
                    >
                      <TrendingUp className="h-5 w-5" />
                      <span>Recent Vote Activity</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockVotingData.slice(0, 5).map((vote) => (
                        <div 
                          key={vote.id} 
                          className="flex items-center justify-between p-3 rounded-lg"
                          style={{ backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)' }}
                        >
                          <div>
                            <p 
                              className="font-medium"
                              style={{ color: 'hsl(220, 85%, 25%)' }}
                            >
                              {vote.voterName}
                            </p>
                            <p className="text-sm text-gray-600">{vote.date} at {vote.time}</p>
                          </div>
                          <div className="text-right">
                            <p 
                              className="font-semibold"
                              style={{ color: 'hsl(142, 72%, 29%)' }}
                            >
                              {vote.votes} votes
                            </p>
                            <p className="text-sm text-gray-600">₦{vote.amount}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Profile Summary */}
                <Card style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}>
                  <CardHeader>
                    <CardTitle 
                      className="flex items-center space-x-2"
                      style={{ color: 'hsl(220, 85%, 25%)' }}
                    >
                      <User className="h-5 w-5" />
                      <span>Profile Summary</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                        }}
                      >
                        <User className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                      </div>
                      <div>
                        <h3 
                          className="font-semibold"
                          style={{ color: 'hsl(220, 85%, 25%)' }}
                        >
                          {mockNominee.name}
                        </h3>
                        <Badge 
                          variant="secondary" 
                          style={{
                            backgroundColor: 'hsla(220, 85%, 25%, 0.1)',
                            color: 'hsl(220, 85%, 25%)',
                            borderColor: 'hsla(220, 85%, 25%, 0.2)'
                          }}
                        >
                          {mockNominee.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {mockNominee.location}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        Registered: {new Date(mockNominee.registrationDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Mail className="h-4 w-4 mr-2" />
                        {mockNominee.email}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Vote History Tab */}
            <TabsContent value="votes" className="space-y-6">
              <Card style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}>
                <CardHeader>
                  <CardTitle 
                    className="flex items-center space-x-2"
                    style={{ color: 'hsl(220, 85%, 25%)' }}
                  >
                    <Heart className="h-5 w-5" />
                    <span>Complete Vote History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr style={{ borderBottom: '1px solid hsla(45, 95%, 58%, 0.2)' }}>
                          <th 
                            className="text-left py-3 font-semibold"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Voter
                          </th>
                          <th 
                            className="text-center py-3 font-semibold"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Votes
                          </th>
                          <th 
                            className="text-center py-3 font-semibold"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Amount
                          </th>
                          <th 
                            className="text-right py-3 font-semibold"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Date & Time
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockVotingData.map((vote) => (
                          <tr 
                            key={vote.id} 
                            className="border-b transition-colors hover:bg-gray-50"
                            style={{ borderColor: 'rgba(0,0,0,0.1)' }}
                          >
                            <td className="py-3">
                              <div 
                                className="font-medium"
                                style={{ color: 'hsl(220, 85%, 25%)' }}
                              >
                                {vote.voterName}
                              </div>
                            </td>
                            <td className="text-center py-3">
                              <Badge 
                                variant="secondary" 
                                style={{
                                  backgroundColor: 'hsla(142, 72%, 29%, 0.1)',
                                  color: 'hsl(142, 72%, 29%)',
                                  borderColor: 'hsla(142, 72%, 29%, 0.2)'
                                }}
                              >
                                {vote.votes} votes
                              </Badge>
                            </td>
                            <td 
                              className="text-center py-3 font-semibold"
                              style={{ color: 'hsl(220, 85%, 25%)' }}
                            >
                              ₦{vote.amount}
                            </td>
                            <td className="text-right py-3 text-gray-600 text-sm">
                              <div>{vote.date}</div>
                              <div>{vote.time}</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}>
                <CardHeader>
                  <CardTitle 
                    className="flex items-center space-x-2"
                    style={{ color: 'hsl(220, 85%, 25%)' }}
                  >
                    <User className="h-5 w-5" />
                    <span>Profile Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-8">
                    {/* Profile Photo */}
                    <div className="text-center">
                      <div 
                        className="w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4"
                        style={{
                          background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))',
                          border: '4px solid hsla(45, 95%, 58%, 0.2)'
                        }}
                      >
                        <User className="h-16 w-16" style={{ color: 'hsl(220, 95%, 15%)' }} />
                      </div>
                      <Button variant="outline" size="sm">
                        Update Photo
                      </Button>
                    </div>

                    {/* Profile Details */}
                    <div className="flex-1 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label 
                            className="text-sm font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Full Name
                          </label>
                          <p className="text-gray-600">{mockNominee.name}</p>
                        </div>
                        <div>
                          <label 
                            className="text-sm font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Category
                          </label>
                          <p className="text-gray-600">{mockNominee.category}</p>
                        </div>
                        <div>
                          <label 
                            className="text-sm font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Email
                          </label>
                          <p className="text-gray-600">{mockNominee.email}</p>
                        </div>
                        <div>
                          <label 
                            className="text-sm font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Phone
                          </label>
                          <p className="text-gray-600">{mockNominee.phone}</p>
                        </div>
                        <div className="md:col-span-2">
                          <label 
                            className="text-sm font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            Location
                          </label>
                          <p className="text-gray-600">{mockNominee.location}</p>
                        </div>
                      </div>
                      
                      <div>
                        <label 
                          className="text-sm font-medium"
                          style={{ color: 'hsl(220, 85%, 25%)' }}
                        >
                          Bio
                        </label>
                        <p className="text-gray-600 mt-1">{mockNominee.bio}</p>
                      </div>
                      
                      <Button 
                        className="mt-4 transition-all duration-200 hover:scale-105"
                        style={{
                          backgroundColor: 'hsl(45, 95%, 58%)',
                          color: 'hsl(220, 95%, 15%)',
                          border: 'none'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = 'hsl(42, 85%, 48%)';
                          e.target.style.boxShadow = '0 8px 32px hsla(45, 95%, 58%, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'hsl(45, 95%, 58%)';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        Edit Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}>
                <CardHeader>
                  <CardTitle 
                    className="flex items-center space-x-2"
                    style={{ color: 'hsl(220, 85%, 25%)' }}
                  >
                    <Bell className="h-5 w-5" />
                    <span>Recent Notifications</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockNotifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className="flex items-start space-x-3 p-4 rounded-lg"
                        style={{ backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)' }}
                      >
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: notification.type === 'vote' 
                              ? 'hsl(142, 72%, 29%)' 
                              : 'hsl(220, 85%, 25%)'
                          }}
                        >
                          {notification.type === 'vote' ? (
                            <Heart className="h-4 w-4 text-white" />
                          ) : (
                            <Eye className="h-4 w-4 text-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p 
                            className="font-medium"
                            style={{ color: 'hsl(220, 85%, 25%)' }}
                          >
                            {notification.message}
                          </p>
                          <div className="flex items-center text-sm text-gray-600 mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            {notification.date} at {notification.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button variant="outline">
                      View All Notifications
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardPage;