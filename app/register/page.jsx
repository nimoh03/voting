"use client"
import React from 'react'
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, User, Mail, Phone, MapPin, Award, FileText, Camera } from "lucide-react";
import Header from '@/mycomponents/Header';

const page = () => {
//   const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    category: "",
    bio: "",
    achievements: "",
   photo: null,

  });

  const categories = [
    "Business & Entrepreneurship",
    "Technology & Innovation",
    "Arts & Entertainment",
    "Sports & Athletics",
    "Education & Academia",
    "Healthcare & Medicine",
    "Public Service & Governance",
    "Social Impact & Humanitarian",
    "Agriculture & Environment",
    "Media & Journalism",
    "Youth Leadership",
    "Women in Leadership",
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        photo: e.target.files?.[0]

      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.category || !formData.bio) {
    //   toast({
    //     title: "Missing Information",
    //     description: "Please fill in all required fields.",
    //     variant: "destructive",
    //   });
      return;
    }

    // Mock submission
    // toast({
    //   title: "Registration Submitted!",
    //   description: "Your application has been submitted for review. You'll receive an email confirmation shortly.",
    // });

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      location: "",
      category: "",
      bio: "",
      achievements: "",
      photo: null,
    });
  };

  return (
  <div className="min-h-screen bg-white">
      {/* <Header /> */}
      
      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{
                background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
              }}
            >
              <Award className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              Register as Nominee
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join the celebration of Nigerian excellence. Submit your profile for consideration in the 2024 Awards.
            </p>
          </div>

          {/* Registration Form */}
          <div className="max-w-4xl mx-auto">
            <Card 
              className="shadow-xl"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 20px 60px -12px hsla(220, 95%, 15%, 0.25)'
              }}
            >
              <CardHeader 
                style={{
                  background: 'linear-gradient(to right, hsla(220, 85%, 25%, 0.05), hsla(45, 95%, 58%, 0.05))'
                }}
              >
                <CardTitle 
                  className="text-2xl flex items-center space-x-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  <User className="h-6 w-6" />
                  <span>Nominee Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Photo Upload */}
                  <div className="text-center">
                    <Label 
                      className="text-lg font-semibold"
                      style={{ color: 'hsl(220, 85%, 25%)' }}
                    >
                      Profile Photo
                    </Label>
                    <div className="mt-4">
                      <div className="relative inline-block">
                        <div 
                          className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden"
                          style={{ borderWidth: '4px', borderColor: 'hsla(45, 95%, 58%, 0.2)' }}
                        >
                          {formData.photo ? (
                            <img 
                              src={URL.createObjectURL(formData.photo)} 
                              alt="Profile" 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Camera className="h-12 w-12 text-gray-400" />
                          )}
                        </div>
                        <Label
                          htmlFor="photo-upload"
                          className="absolute bottom-0 right-0 p-2 rounded-full cursor-pointer hover:scale-110 transition-transform"
                          style={{ 
                            backgroundColor: 'hsl(45, 95%, 58%)',
                            color: 'hsl(220, 95%, 15%)'
                          }}
                        >
                          <Upload className="h-4 w-4" />
                        </Label>
                        <Input
                          id="photo-upload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Upload a professional headshot (max 5MB)
                      </p>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Full Name *</span>
                      </Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        className="transition-colors duration-200"
                        style={{ 
                          borderColor: 'hsla(220, 85%, 25%, 0.2)',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                        onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>Email Address *</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                        className="transition-colors duration-200"
                        style={{ 
                          borderColor: 'hsla(220, 85%, 25%, 0.2)',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                        onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>Phone Number *</span>
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+234 xxx xxx xxxx"
                        className="transition-colors duration-200"
                        style={{ 
                          borderColor: 'hsla(220, 85%, 25%, 0.2)',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                        onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>Location</span>
                      </Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="City, State"
                        className="transition-colors duration-200"
                        style={{ 
                          borderColor: 'hsla(220, 85%, 25%, 0.2)',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                        onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                      />
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div className="space-y-2">
                    <Label className="flex items-center space-x-2">
                      <Award className="h-4 w-4" />
                      <span>Award Category *</span>
                    </Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger 
                        className="transition-colors duration-200"
                        style={{ 
                          borderColor: 'hsla(220, 85%, 25%, 0.2)',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                      >
                        <SelectValue placeholder="Select your category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Bio */}
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="flex items-center space-x-2">
                      <FileText className="h-4 w-4" />
                      <span>Professional Bio *</span>
                    </Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => handleInputChange("bio", e.target.value)}
                      placeholder="Tell us about yourself, your background, and current role..."
                      rows={4}
                      className="transition-colors duration-200"
                      style={{ 
                        borderColor: 'hsla(220, 85%, 25%, 0.2)',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                      onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                    />
                    <p className="text-sm text-gray-600">
                      Minimum 100 characters. This will be displayed on your public profile.
                    </p>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-2">
                    <Label htmlFor="achievements" className="flex items-center space-x-2">
                      <Award className="h-4 w-4" />
                      <span>Key Achievements & Impact</span>
                    </Label>
                    <Textarea
                      id="achievements"
                      value={formData.achievements}
                      onChange={(e) => handleInputChange("achievements", e.target.value)}
                      placeholder="Describe your notable achievements, awards, contributions, and impact in your field..."
                      rows={6}
                      className="transition-colors duration-200"
                      style={{ 
                        borderColor: 'hsla(220, 85%, 25%, 0.2)',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                      onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                    />
                    <p className="text-sm text-gray-600">
                      Include specific examples, awards, recognitions, and measurable impact.
                    </p>
                  </div>

                  {/* Terms & Conditions */}
                  <div 
                    className="p-6 rounded-lg border"
                    style={{ 
                      backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)',
                      borderColor: 'hsla(45, 95%, 58%, 0.2)'
                    }}
                  >
                    <h3 
                      className="font-semibold mb-2"
                      style={{ color: 'hsl(220, 85%, 25%)' }}
                    >
                      Registration Terms
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• All information provided must be accurate and verifiable</li>
                      <li>• Your profile will be reviewed and verified before going live</li>
                      <li>• Voting opens only for verified nominees</li>
                      <li>• You'll receive email notifications about your voting progress</li>
                      <li>• Winners will be announced at the awards ceremony</li>
                    </ul>
                  </div>

                  {/* Submit Button */}
                  <div className="text-center pt-6">
                    <Button 
                      type="submit" 
                      size="lg"
                      className="min-w-[200px] px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105"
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
                      Submit Application
                    </Button>
                    <p className="text-sm text-gray-600 mt-4">
                      You'll receive a confirmation email within 24 hours
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default page;