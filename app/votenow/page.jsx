// import React from "react";
// import {
//   Vote,
//   Search,
//   Filter,
//   MapPin,
//   Award,
//   Heart,
//   User,
//   DollarSign,
//   Badge,
//   Star,
// } from "lucide-react";

// function page() {
//   const mockNominees = [
//     {
//       id: "1",
//       name: "Adaora Okafor",
//       category: "Business & Entrepreneurship",
//       location: "Lagos, Nigeria",
//       bio: "CEO and founder of TechVenture Solutions, leading digital transformation across Africa.",
//       votes: 1250,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//     {
//       id: "2",
//       name: "Emeka Onwuka",
//       category: "Technology & Innovation",
//       location: "Abuja, Nigeria",
//       bio: "Software engineer and AI researcher developing solutions for healthcare accessibility.",
//       votes: 980,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//     {
//       id: "3",
//       name: "Fatima Ahmed",
//       category: "Healthcare & Medicine",
//       location: "Kano, Nigeria",
//       bio: "Medical doctor and public health advocate working on maternal healthcare initiatives.",
//       votes: 1420,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//     {
//       id: "4",
//       name: "Chinedu Ikechukwu",
//       category: "Arts & Entertainment",
//       location: "Port Harcourt, Nigeria",
//       bio: "Award-winning filmmaker and director promoting Nigerian culture through cinema.",
//       votes: 760,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//     {
//       id: "5",
//       name: "Blessing Okoro",
//       category: "Education & Academia",
//       location: "Ibadan, Nigeria",
//       bio: "Education reformer and university lecturer championing digital literacy in rural communities.",
//       votes: 890,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//     {
//       id: "6",
//       name: "Ahmed Musa",
//       category: "Sports & Athletics",
//       location: "Kaduna, Nigeria",
//       bio: "Professional footballer and youth sports development advocate.",
//       votes: 1150,
//       photo: "/placeholder.svg",
//       verified: true,
//     },
//   ];
//   const stats = [
//     { id: 1, name: "Verified Nominees" },
//     { id: 2, name: "Total Votes Cast" },
//     { id: 3, name: "Per Vote" },
//   ];

//   const verifiedNominees = mockNominees.filter((nominee) => nominee.verified);
//   const totalVotes = verifiedNominees.reduce(
//     (sum, nominee) => sum + nominee.votes,
//     0
//   );

//   return (
//     <div className="px-4 space-y-30">
//       <div className="first-section text-center mb-12">
//         <div className="bg-[linear-gradient(135deg,_hsl(45_95%_58%),_hsl(42_85%_48%))] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-gold">
//           <Vote className="h-8 w-8 text-[hsl(220_85%_25%)]" />
//         </div>
//         <h1 className="text-4xl md:text-5xl font-bold text-[hsl(220_95%_15%)] mb-4">
//           Vote for Excellence
//         </h1>
//         <p className="text-xl text-[hsl(215.4_16.3%_46.9%)] max-w-2xl mx-auto">
//           Support your favorite nominees by casting your vote. Each vote costs
//           ₦50 and goes directly toward recognizing outstanding achievements.
//         </p>
//       </div>
//       <div className="second-section">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {stats.map((item) => {
//             let value;

//             if (item.name === "Verified Nominees") {
//               value = verifiedNominees.length;
//             } else if (item.name === "Total Votes Cast") {
//               value = totalVotes;
//             } else if (item.name === "Per Vote") {
//               value = "₦50";
//             }

//             return (
//               <div
//                 key={item.id}
//                 className="text-center p-6 border border-[hsla(45,95%,58%,0.2)] rounded-lg space-y-2 h-[250px] flex flex-col justify-center"
//               >
//                 <p
//                   className="text-3xl font-bold text-[hsl(220,85%,25%)]
// "
//                 >
//                   {value}
//                 </p>
//                 <div className="text-[hsl(215.4,16.3%,46.9%)]">{item.name}</div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//       {/* third section here */}
//       <div className="fourth-section py-16">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {mockNominees.map((item) => {
//             return (
//               <div
//                 key={item.id}
//                 className="rounded-lg group text-center p-6 hover:shadow-[0_20px_60px_-12px_hsl(220_95%_15%/_0.25)] transition-all duration-300 border border-[hsl(45_95%_58%)/0.2] hover:border-[hsl(45_95%_58%)/0.4] space-y-6"
//               >
//                 {/* Profile Photo & Verification */}
//                 <div className="relative">
//                   <div className="w-20 h-20 rounded-full bg-[hsl(210_40%_96.1%)] mx-auto flex items-center justify-center overflow-hidden border-4 border-[hsl(45_95%_58%)/0.2]">
//                     <User className="h-10 w-10 text-[hsl(215.4_16.3%_46.9%)]" />
//                   </div>
//                   {item.verified && (
//                     <div className="absolute -top-1 -right-1 bg-[hsl(142_72%_29%)] rounded-full p-1">
//                       <Award className="h-4 w-4 text-white" />
//                     </div>
//                   )}
//                 </div>

//                 {/* Nominee Info */}
//                 <div className="space-y-3">
//                   <h3 className="text-xl font-bold text-[hsl(220_85%_25%)] group-hover:text-[hsl(45_95%_58%)] transition-colors duration-300">
//                     {item.name}
//                   </h3>
//                   <p className="text-[12px] bg-[hsl(210_40%_96.1%)] hover:bg-[hsl(210_40%_96.1%/0.8)] w-fit mx-auto p-1 rounded-full text-[hsl(220_85%_25%)] border border-[hsl(220_85%_25%)/0.2]">
//                     {item.category}
//                   </p>

//                   <div className="flex items-center justify-center text-sm text-[hsl(215.4_16.3%_46.9%)]
// ">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     {item.location}
//                   </div>

//                   <p className="text-sm text-[hsl(215.4_16.3%_46.9%)]
//  line-clamp-3">
//                     {item.bio}
//                   </p>

//                   {/* Vote Count */}
//                   <div className="flex items-center justify-center space-x-2 pt-2">
//                     <Star className="h-4 w-4 text-[hsl(45_95%_58%)]
// " />
//                     <span className="font-semibold text-[hsl(220_85%_25%)]
// ">
//                       {item.votes.toLocaleString()} votes
//                     </span>
//                   </div>
//                 </div>

//                 {/* Vote Button */}
//                 <div className="mt-6 space-y-3">
//                   <button className="w-full group flex items-center justify-center bg-[hsl(142_72%_29%)] text-white hover:bg-[hsl(142_62%_49%)] hover:scale-105 shadow-lg font-semibold transition-all duration-300 px-4 py-2 rounded">
//                     <Heart className="h-4 w-4 mr-2 group-hover:animate-pulse" />
//                     Vote for {item.name.split(" ")[0]}
//                   </button>

//                   <p className="text-xs text-center text-muted-foreground">
//                     ₦50 per vote • Secure payment • Instant notification
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default page;
"use client"
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Header from "@/mycomponents/Header";
// import Footer from "@/components/Footer";
import { 
  Vote, 
  Search, 
  Filter, 
  MapPin, 
  Award, 
  Heart,
  User,
  DollarSign,
  Star
} from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// Mock nominees data
const mockNominees = [
  {
    id: "1",
    name: "Adaora Okafor",
    category: "Business & Entrepreneurship",
    location: "Lagos, Nigeria",
    bio: "CEO and founder of TechVenture Solutions, leading digital transformation across Africa.",
    votes: 1250,
    photo: "/placeholder.svg",
    verified: true,
  },
  {
    id: "2",
    name: "Emeka Onwuka",
    category: "Technology & Innovation",
    location: "Abuja, Nigeria",
    bio: "Software engineer and AI researcher developing solutions for healthcare accessibility.",
    votes: 980,
    photo: "/placeholder.svg",
    verified: true,
  },
  {
    id: "3",
    name: "Fatima Ahmed",
    category: "Healthcare & Medicine",
    location: "Kano, Nigeria",
    bio: "Medical doctor and public health advocate working on maternal healthcare initiatives.",
    votes: 1420,
    photo: "/placeholder.svg",
    verified: true,
  },
  {
    id: "4",
    name: "Chinedu Ikechukwu",
    category: "Arts & Entertainment",
    location: "Port Harcourt, Nigeria",
    bio: "Award-winning filmmaker and director promoting Nigerian culture through cinema.",
    votes: 760,
    photo: "/placeholder.svg",
    verified: true,
  },
  {
    id: "5",
    name: "Blessing Okoro",
    category: "Education & Academia",
    location: "Ibadan, Nigeria",
    bio: "Education reformer and university lecturer championing digital literacy in rural communities.",
    votes: 890,
    photo: "/placeholder.svg",
    verified: true,
  },
  {
    id: "6",
    name: "Ahmed Musa",
    category: "Sports & Athletics",
    location: "Kaduna, Nigeria",
    bio: "Professional footballer and youth sports development advocate.",
    votes: 1150,
    photo: "/placeholder.svg",
    verified: true,
  },
];

const categories = [
  "All Categories",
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

const VotingPage = () => {
  // const { toast } = useToast();
  const [nominees, setNominees] = useState(mockNominees);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [sortBy, setSortBy] = useState("votes"); // votes, name, category
  const [filteredNominees, setFilteredNominees] = useState(mockNominees);

  useEffect(() => {
    let filtered = nominees.filter(nominee => {
      const matchesSearch = nominee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          nominee.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          nominee.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All Categories" || nominee.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "votes":
          return b.votes - a.votes;
        case "name":
          return a.name.localeCompare(b.name);
        case "category":
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    setFilteredNominees(filtered);
  }, [nominees, searchTerm, selectedCategory, sortBy]);

  const handleVote = (nomineeId, nomineeName) => {
    // Mock voting functionality
    // toast({
    //   title: "Vote Submitted!",
    //   description: `Your vote for ${nomineeName} has been recorded. Redirecting to payment...`,
    // });
    
    // Update vote count locally
    setNominees(prev => prev.map(nominee => 
      nominee.id === nomineeId 
        ? { ...nominee, votes: nominee.votes + 1 }
        : nominee
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{
                background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))',
                animation: 'pulse 2s infinite'
              }}
            >
              <Vote className="h-8 w-8" style={{ color: 'hsl(220, 95%, 15%)' }} />
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              Vote for Excellence
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Support your favorite nominees by casting your vote. Each vote costs ₦50 and goes directly toward recognizing outstanding achievements.
            </p>
          </div>

          {/* Voting Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card 
              className="text-center p-6"
              style={{ borderColor: 'hsla(45, 95%, 58%, 0.2)' }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  {filteredNominees.length}
                </div>
                <p className="text-gray-600">Verified Nominees</p>
              </CardContent>
            </Card>
            
            <Card 
              className="text-center p-6"
              style={{ borderColor: 'hsla(45, 95%, 58%, 0.2)' }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  {filteredNominees.reduce((sum, nominee) => sum + nominee.votes, 0).toLocaleString()}
                </div>
                <p className="text-gray-600">Total Votes Cast</p>
              </CardContent>
            </Card>
            
            <Card 
              className="text-center p-6"
              style={{ borderColor: 'hsla(45, 95%, 58%, 0.2)' }}
            >
              <CardContent className="space-y-2">
                <div 
                  className="text-3xl font-bold"
                  style={{ color: 'hsl(142, 72%, 29%)' }}
                >
                  ₦50
                </div>
                <p className="text-gray-600">Per Vote</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter Section */}
          <Card 
            className="mb-8"
            style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}
          >
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search nominees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 transition-colors duration-200"
                    style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}
                    onFocus={(e) => e.target.style.borderColor = 'hsl(45, 95%, 58%)'}
                    onBlur={(e) => e.target.style.borderColor = 'hsla(220, 85%, 25%, 0.2)'}
                  />
                </div>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger 
                    className="transition-colors duration-200"
                    style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger 
                    className="transition-colors duration-200"
                    style={{ borderColor: 'hsla(220, 85%, 25%, 0.2)' }}
                  >
                    <SelectValue placeholder="Sort by..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="votes">Most Votes</SelectItem>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex items-center justify-center text-sm text-gray-600">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span>₦50 per vote</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nominees Grid */}
          {filteredNominees.length === 0 ? (
            <Card className="p-12 text-center">
              <CardContent>
                <User className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <h3 
                  className="text-xl font-semibold mb-2"
                  style={{ color: 'hsl(220, 85%, 25%)' }}
                >
                  No nominees found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search or filter criteria to find nominees.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNominees.map((nominee) => (
                <Card 
                  key={nominee.id} 
                  className="group transition-all duration-300 hover:scale-[1.02]"
                  style={{ 
                    borderColor: 'hsla(45, 95%, 58%, 0.2)',
                    boxShadow: '0 4px 20px hsla(220, 85%, 25%, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'hsla(45, 95%, 58%, 0.4)';
                    e.currentTarget.style.boxShadow = '0 20px 60px -12px hsla(220, 95%, 15%, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'hsla(45, 95%, 58%, 0.2)';
                    e.currentTarget.style.boxShadow = '0 4px 20px hsla(220, 85%, 25%, 0.1)';
                  }}
                >
                  <CardContent className="p-6">
                    {/* Profile Photo & Verification */}
                    <div className="relative mb-4">
                      <div 
                        className="w-20 h-20 rounded-full bg-gray-100 mx-auto flex items-center justify-center overflow-hidden"
                        style={{ borderWidth: '4px', borderColor: 'hsla(45, 95%, 58%, 0.2)' }}
                      >
                        <User className="h-10 w-10 text-gray-400" />
                      </div>
                      {nominee.verified && (
                        <div 
                          className="absolute -top-1 -right-1 rounded-full p-1"
                          style={{ backgroundColor: 'hsl(142, 72%, 29%)' }}
                        >
                          <Award className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Nominee Info */}
                    <div className="text-center space-y-3">
                      <h3 
                        className="text-xl font-bold group-hover:opacity-80 transition-opacity"
                        style={{ color: 'hsl(220, 85%, 25%)' }}
                        onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                        onMouseLeave={(e) => e.target.style.color = 'hsl(220, 85%, 25%)'}
                      >
                        {nominee.name}
                      </h3>
                      
                      <Badge 
                        variant="secondary" 
                        className="border"
                        style={{ 
                          backgroundColor: 'hsla(220, 85%, 25%, 0.1)',
                          color: 'hsl(220, 85%, 25%)',
                          borderColor: 'hsla(220, 85%, 25%, 0.2)'
                        }}
                      >
                        {nominee.category}
                      </Badge>
                      
                      <div className="flex items-center justify-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        {nominee.location}
                      </div>
                      
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {nominee.bio}
                      </p>
                      
                      {/* Vote Count */}
                      <div className="flex items-center justify-center space-x-2 pt-2">
                        <Star className="h-4 w-4" style={{ color: 'hsl(45, 95%, 58%)' }} />
                        <span 
                          className="font-semibold"
                          style={{ color: 'hsl(220, 85%, 25%)' }}
                        >
                          {nominee.votes.toLocaleString()} votes
                        </span>
                      </div>
                    </div>

                    {/* Vote Button */}
                    <div className="mt-6 space-y-3">
                      <Button 
                        size="lg" 
                        className="w-full group transition-all duration-200 hover:scale-105"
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
                        onClick={() => handleVote(nominee.id, nominee.name)}
                      >
                        <Heart className="h-4 w-4 mr-2 group-hover:animate-pulse" />
                        Vote for {nominee.name.split(' ')[0]}
                      </Button>
                      
                      <p className="text-xs text-center text-gray-600">
                        ₦50 per vote • Secure payment • Instant notification
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div 
            className="mt-16 text-center rounded-xl p-8"
            style={{
              background: 'linear-gradient(to right, hsla(220, 85%, 25%, 0.05), hsla(45, 95%, 58%, 0.05))'
            }}
          >
            <h3 
              className="text-2xl font-bold mb-4"
              style={{ color: 'hsl(220, 85%, 25%)' }}
            >
              Know someone who deserves recognition?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Encourage them to register as a nominee for the Nigerian Excellence Awards. 
              Registration is open until March 31, 2024.
            </p>
            <Button 
              size="lg"
              className="transition-all duration-200 hover:scale-105"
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
              Refer a Nominee
            </Button>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default VotingPage;
