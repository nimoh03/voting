// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import {
//   ArrowRight,
//   CheckCircle,
//   Users,
//   Vote,
//   Award,
//   Star,
//   Calendar,
//   Trophy,
//   DollarSign,
// } from "lucide-react";


// export default function Home() {
//   const votingStats = [
//     {
//       title: "Registered Nominees",
//       value: 128,
//       icon: <Users />,
//     },
//     {
//       title: "Votes Cast",
//       value: 2435,
//       icon: <Vote />,
//     },
//     {
//       title: "Award Categories",
//       value: 12,
//       icon: <Award />,
//     },
//     {
//       title: "Award Year",
//       value: 2025,
//       icon: <Star />,
//     },
//   ];

//   const eventPhases = [
//     {
//       title: "Registration Phase",
//       date: "2025-08-10 - 2025-08-10",
//       description:
//         "Participants and nominees can register for the awards during this phase.",
//       icon: <Calendar />,
//     },
//     {
//       title: "Voting Phase",
//       date: "2025-08-20 - 025-08-20",
//       description:
//         "Audience and panelists cast their votes for the registered nominees.",
//       icon: <Vote />,
//     },
//     {
//       title: "Awards Ceremony",
//       date: "2025-09-01",
//       description:
//         "The grand event where winners are announced and awards are presented.",
//       icon: <Trophy />,
//     },
//   ];
//   const steps = [
//     {
//       title: "Register",
//       description: "Create your account and become part of the community.",
//       icon: 1,
//     },
//     {
//       title: "Verify",
//       description: "Confirm your identity to ensure fair participation.",
//       icon: 2,
//     },
//     {
//       title: "Vote",
//       description: "Cast your vote for your favorite nominee.",
//       icon: 3,
//     },
//     {
//       title: "Win",
//       description: "Top nominees with the highest votes emerge as winners.",
//       icon: "trophy",
//     },
//   ];
//   const features = [
//     {
//       title: "Secure Payments",
//       description: "All transactions are encrypted and protected end-to-end.",
//       icon: <CheckCircle />,
//     },
//     {
//       title: "Private Dashboards",
//       description:
//         "Your personal data and voting stats are kept private and secure.",
//       icon: <Users />,
//     },
//     {
//       title: "Instant Notifications",
//       description: "Get real-time updates on voting progress and results.",
//       icon: <DollarSign />,
//     },
//     {
//       title: "Transparent Process",
//       description:
//         "Every vote is counted and tracked openly for full accountability.",
//       icon: <Award />,
//     },
//   ];

//   return (
//     <div className="parent-div space-y-30">
//       <div className="hero-section min-h-screen bg-black"></div>

//       <div className="voting-stat grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 px-5">
//         {votingStats.map((item, index) => {
//           return (
//             <div
//               key={index}
//               className="border border-[hsl(var(--award-gold)/0.2)] flex flex-col items-center h-[250px] justify-center gap-y-3 rounded-lg transition-all duration-300 ease-in-out hover:shadow-xl"
//             >
//               <div
//                 style={{ background: "var(--gradient-gold)" }}
//                 className="w-16 h-16 rounded-full flex items-center justify-center mx-auto border"
//               >
//                 <span className="text-[30px] text-[hsl(var(--award-blue))]">
//                   {React.cloneElement(item.icon, { size: 30 })}
//                 </span>
//               </div>

//               <p className="text-[hsl(var(--award-blue))] font-[600] text-3xl">
//                 {item.value}
//               </p>
//               <p className="text-muted-foreground">{item.title}</p>
//             </div>
//           );
//         })}
//       </div>

//       <div className="award-timeline text-center bg-[hsl(210_40%_96.1%/_0.3)] py-30">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-[hsl(220,85%,25%)] mb-4">
//               Award Timeline
//             </h2>
//             <p className="text-xl text-[hsl(215.4,16.3%,46.9%)] max-w-2xl mx-auto">
//               Important dates and milestones for the 2024 Nigerian Excellence
//               Awards
//             </p>
//           </div>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 my-5 px-50">
//           {eventPhases.map((item, index) => {
//             return (
//               <div
//                 key={index}
//                 className="relative p-6 border border-[hsl(var(--award-blue)/0.2)] flex flex-col items-center justify-center gap-4 rounded-lg hover:shadow-xl transition-all duration-300 text-center h-[400px]"
//               >
//                 <div
//                   className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto border ${
//                     item.title === "Registration Phase"
//                       ? "bg-[hsl(220_85%_25%)]"
//                       : item.title === "Voting Phase"
//                       ? "bg-[hsl(142_72%_29%)]"
//                       : "bg-[linear-gradient(135deg,_hsl(45_95%_58%),_hsl(42_85%_48%))]"
//                   }`}
//                 >
//                   <span
//                     className={`text-[30px] ${
//                       item.title === "Registration Phase" ||
//                       item.title === "Voting Phase"
//                         ? "text-white"
//                         : "text-[hsl(var(--award-blue))]"
//                     }`}
//                   >
//                     {React.cloneElement(item.icon, { size: 30 })}
//                   </span>
//                 </div>

//                 <h3 className="text-xl font-bold">{item.title}</h3>
//                 <p className="text-muted-foreground">{item.date}</p>
//                 <p className="text-sm">{item.description}</p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       <div className="instructions px-5 text-center space-y-4 max-w-6xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-[hsl(220_85%_25%)] mb-4">
//             How It Works
//           </h2>
//           <p className="text-xl text-[hsl(215.4_16.3%_46.9%)] max-w-2xl mx-auto">
//             Simple steps to participate in the Nigerian Excellence Awards
//           </p>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {steps.map((item, index) => {
//             return (
//               <div key={index} className="text-center group">
//                 <div
//                   className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
//                   style={{
//                     background:
//                       item.icon === "trophy"
//                         ? "linear-gradient(135deg, hsl(45 95% 58%), hsl(42 85% 48%))"
//                         : "linear-gradient(135deg, hsl(220 85% 25%), hsl(220 95% 15%))",
//                   }}
//                 >
//                   {item.icon === "trophy" ? (
//                     <Trophy className="text-[hsl(220_95%_15%)]" size={24} />
//                   ) : (
//                     <span className="text-2xl font-bold text-white">
//                       {item.icon}
//                     </span>
//                   )}
//                 </div>

//                 <h3 className="text-xl font-bold mb-2">{item.title}</h3>
//                 <p className="text-sm">{item.description}</p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       <div className="platform-features mx-auto py-16 px-4bg-[hsl(210_40%_96.1%_/_0.3)]">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-[hsl(220_85%_25%)] mb-4">
//             Platform Features
//           </h2>
//           <p className="text-xl text-[hsl(215.4_16.3%_46.9%)] max-w-2xl mx-auto">
//             Everything you need for a transparent and secure voting experience
//           </p>
//         </div>
//         <div className="flex justify-center">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {features.map((item, index) => {
//               return (
//                 <div className="flex items-start space-x-4 group" key={index}>
//                   <div className="bg-[hsl(142_72%_29%)] w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
//                     <span className="text-white">
//                       {React.cloneElement(item.icon, {
//                         size: 24,
//                         className: "h-6 w-6",
//                       })}
//                     </span>
//                   </div>
//                   <div>
//                     <p>{item.title}</p>
//                     <p>{item.description}</p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//       <section className="py-20 bg-[linear-gradient(135deg,_hsl(220_85%_25%)_0%,_hsl(220_95%_15%)_50%,_hsl(42_85%_48%)_100%)]">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
//             Ready to Participate?
//           </h2>
//           <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
//             Join the celebration of Nigerian excellence. Register as a nominee
//             or support your favorites by voting.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//             <Link
//               href="/"
//               className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-lg bg-[linear-gradient(135deg,hsl(45_95%_58%),hsl(42_85%_48%))] text-[hsl(220_95%_15%)] hover:scale-105 shadow-[0_8px_32px_hsl(45_95%_58%_/_0.3)] font-semibold border border-[hsl(48_100%_78%)/0.2] transition-transform"
//             >
//               Register as Nominee
//               <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
//             </Link>

//             <Link
//               href="/votenow"
//               className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-lg bg-[linear-gradient(135deg,hsl(220_85%_25%)_0%,hsl(220_95%_15%)_50%,hsl(42_85%_48%)_100%)] text-white hover:scale-105 shadow-[0_20px_60px_-12px_hsl(220_95%_15%_/_0.25)] font-bold relative overflow-hidden border-2 border-white/20 transition-transform"
//             >
//               Start Voting
//               <CheckCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/mycomponents/Header";
import Footer from "@/mycomponents/Footer";
// import heroImage from "@/assets/hero-award.jpg";
import { 
  Trophy, 
  Vote, 
  Users, 
  Award, 
  Calendar, 
  DollarSign, 
  CheckCircle,
  Star,
  ArrowRight
} from "lucide-react";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          // style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div 
            className="absolute inset-0 opacity-90"
            style={{
              background: 'linear-gradient(135deg, hsl(220, 85%, 25%) 0%, hsl(220, 95%, 15%) 50%, hsl(42, 85%, 48%) 100%)'
            }}
          />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <div 
            className="animate-bounce"
            style={{ animationDuration: '3s' }}
          >
            <Trophy 
              className="h-20 w-20 mx-auto mb-6 animate-pulse"
              style={{ 
                color: 'hsl(45, 95%, 58%)',
                filter: 'drop-shadow(0 0 20px hsla(45, 95%, 58%, 0.6))'
              }} 
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Nigerian
            <span 
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))',
                animation: 'shimmer 2s infinite'
              }}
            >
              Excellence Awards
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Celebrating outstanding achievements and recognizing excellence across various fields in Nigeria
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/register">
              <Button 
                size="lg"
                className="group px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105"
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
                Register as Nominee
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/voting">
              <Button 
                size="lg"
                className="group px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105 border-2"
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  borderColor: 'hsl(45, 95%, 58%)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'hsl(45, 95%, 58%)';
                  e.target.style.color = 'hsl(220, 95%, 15%)';
                  e.target.style.boxShadow = '0 8px 32px hsla(45, 95%, 58%, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = 'white';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Vote Now
                <Vote className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card 
              className="text-center p-6 transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px hsla(220, 85%, 25%, 0.1)';
              }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Users className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  500+
                </h3>
                <p className="text-gray-600">Registered Nominees</p>
              </CardContent>
            </Card>
            
            <Card 
              className="text-center p-6 transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Vote className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  10,000+
                </h3>
                <p className="text-gray-600">Votes Cast</p>
              </CardContent>
            </Card>
            
            <Card 
              className="text-center p-6 transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Award className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  25
                </h3>
                <p className="text-gray-600">Award Categories</p>
              </CardContent>
            </Card>
            
            <Card 
              className="text-center p-6 transition-all duration-300 hover:scale-105"
              style={{ 
                borderColor: 'hsla(45, 95%, 58%, 0.2)',
                boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
              }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Star className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  2024
                </h3>
                <p className="text-gray-600">Award Year</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section 
        className="py-16"
        style={{ backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)' }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              Award Timeline
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Important dates and milestones for the 2024 Nigerian Excellence Awards
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card 
                className="relative p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: 'hsla(220, 85%, 25%, 0.2)',
                  boxShadow: '0 20px 60px -12px hsla(220, 95%, 15%, 0.25)'
                }}
              >
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ backgroundColor: 'hsl(220, 85%, 25%)' }}
                  >
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 
                    className="text-xl font-bold"
                    style={{ color: 'hsl(220, 85%, 25%)' }}
                  >
                    Registration Phase
                  </h3>
                  <p className="text-gray-600">January 1 - March 31, 2024</p>
                  <p className="text-sm">Nominees can register and submit their profiles for verification</p>
                </CardContent>
              </Card>
              
              <Card 
                className="relative p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: 'hsla(142, 72%, 29%, 0.2)',
                  boxShadow: '0 20px 60px -12px hsla(220, 95%, 15%, 0.25)'
                }}
              >
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
                  >
                    <Vote className="h-8 w-8 text-white" />
                  </div>
                  <h3 
                    className="text-xl font-bold"
                    style={{ color: 'hsl(142, 72%, 29%)' }}
                  >
                    Voting Phase
                  </h3>
                  <p className="text-gray-600">April 1 - June 30, 2024</p>
                  <p className="text-sm">Public voting opens at ₦50 per vote for verified nominees</p>
                </CardContent>
              </Card>
              
              <Card 
                className="relative p-6 transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: 'hsla(45, 95%, 58%, 0.2)',
                  boxShadow: '0 20px 60px -12px hsla(220, 95%, 15%, 0.25)'
                }}
              >
                <CardContent className="text-center space-y-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{
                      background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                    }}
                  >
                    <Trophy className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
                  </div>
                  <h3 
                    className="text-xl font-bold"
                    style={{ color: 'hsl(45, 95%, 58%)' }}
                  >
                    Awards Ceremony
                  </h3>
                  <p className="text-gray-600">July 15, 2024</p>
                  <p className="text-sm">Grand ceremony to announce winners and celebrate excellence</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to participate in the Nigerian Excellence Awards
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Step 1 */}
              <div className="text-center group">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(220, 85%, 25%), hsl(220, 95%, 15%))'
                  }}
                >
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Register
                </h3>
                <p className="text-gray-600">Create your nominee profile with photo, bio, and category</p>
              </div>
              
              {/* Step 2 */}
              <div className="text-center group">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(220, 85%, 25%), hsl(220, 95%, 15%))'
                  }}
                >
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Verify
                </h3>
                <p className="text-gray-600">Wait for admin verification and approval of your profile</p>
              </div>
              
              {/* Step 3 */}
              <div className="text-center group">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(220, 85%, 25%), hsl(220, 95%, 15%))'
                  }}
                >
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Vote
                </h3>
                <p className="text-gray-600">Public votes for verified nominees at ₦50 per vote</p>
              </div>
              
              {/* Step 4 */}
              <div className="text-center group">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                  }}
                >
                  <Trophy className="h-10 w-10" style={{ color: 'hsl(220, 95%, 15%)' }} />
                </div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Win
                </h3>
                <p className="text-gray-600">Winners announced at the grand awards ceremony</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        className="py-16"
        style={{ backgroundColor: 'hsla(210, 40%, 96.1%, 0.3)' }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              Platform Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for a transparent and secure voting experience
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4 group">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
              >
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Secure Payments
                </h3>
                <p className="text-gray-600">All transactions processed securely with real-time vote counting</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 group">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
              >
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Private Dashboards
                </h3>
                <p className="text-gray-600">Nominees get exclusive access to their voting statistics and voter data</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 group">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
              >
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Instant Notifications
                </h3>
                <p className="text-gray-600">Nominees receive email alerts immediately after each vote</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 group">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
              >
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 
                  className="text-xl font-bold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  Transparent Process
                </h3>
                <p className="text-gray-600">Open and fair voting with full transparency in the selection process</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20"
        style={{
          background: 'linear-gradient(135deg, hsl(220, 85%, 25%) 0%, hsl(220, 95%, 15%) 50%, hsl(42, 85%, 48%) 100%)'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Participate?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Join the celebration of Nigerian excellence. Register as a nominee or support your favorites by voting.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/register">
              <Button 
                size="lg"
                className="group px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105"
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
                Register as Nominee
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/voting">
              <Button 
                size="lg"
                className="group px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105 border-2"
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                  e.target.style.boxShadow = '0 8px 32px rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Start Voting
                <Vote className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;