import { useState } from "react";
import { Upload, Play, CreditCard, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
const heroImage = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80";
const designUploadImage = "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80";

const RequestPage = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [requestStatus, setRequestStatus] = useState<"pending" | "approved" | "rejected">("pending");
  const { toast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateVideo = () => {
    toast({
      title: "Video Generation Requested",
      description: "Your AI video generation request has been submitted successfully.",
    });
    setRequestStatus("pending");
  };

  const handleSubmitForPublishing = () => {
    toast({
      title: "Publishing Request Submitted",
      description: "Your video has been submitted for supervisor approval.",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="status-pending">
            <Clock className="inline w-4 h-4 mr-1" />
            Pending
          </span>
        );
      case "approved":
        return (
          <span className="status-approved">
            <CheckCircle className="inline w-4 h-4 mr-1" />
            Approved
          </span>
        );
      case "rejected":
        return (
          <span className="status-rejected">
            <XCircle className="inline w-4 h-4 mr-1" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-fashion font-bold text-foreground mb-6 tracking-wide">
            Bring Your Fashion Design to Life
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload your fashion designs and watch AI transform them into stunning runway videos with professional models
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Upload and Preferences */}
          <div className="space-y-8">
            {/* Image Upload Section */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-2xl">Upload Your Design</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="upload-area">
                  <input
                    type="file"
                    id="design-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="design-upload" className="cursor-pointer">
                    {uploadedImage ? (
                      <img
                        src={uploadedImage}
                        alt="Uploaded design"
                        className="mx-auto max-h-48 rounded-lg shadow-soft"
                      />
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-16 w-16 mx-auto text-muted-foreground" />
                        <div>
                          <p className="text-lg font-medium text-foreground">
                            Drop your design here or click to browse
                          </p>
                          <p className="text-muted-foreground">
                            Supports JPG, PNG, SVG up to 10MB
                          </p>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Model Preferences */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-2xl">Model Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="gender" className="text-base font-medium">Model Gender</Label>
                  <Select>
                    <SelectTrigger className="fashion-input">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="non-binary">Non-Binary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="skin-tone" className="text-base font-medium">Skin Tone</Label>
                  <Select>
                    <SelectTrigger className="fashion-input">
                      <SelectValue placeholder="Select skin tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="olive">Olive</SelectItem>
                      <SelectItem value="tan">Tan</SelectItem>
                      <SelectItem value="deep">Deep</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="hairstyle" className="text-base font-medium">Hairstyle</Label>
                  <Select>
                    <SelectTrigger className="fashion-input">
                      <SelectValue placeholder="Select hairstyle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="long-straight">Long Straight</SelectItem>
                      <SelectItem value="long-wavy">Long Wavy</SelectItem>
                      <SelectItem value="medium-curly">Medium Curly</SelectItem>
                      <SelectItem value="short-bob">Short Bob</SelectItem>
                      <SelectItem value="pixie">Pixie Cut</SelectItem>
                      <SelectItem value="updo">Elegant Updo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="environment" className="text-base font-medium">Runway Environment</Label>
                  <Select>
                    <SelectTrigger className="fashion-input">
                      <SelectValue placeholder="Select environment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="futuristic-cityscape">Futuristic Cityscape</SelectItem>
                      <SelectItem value="classic-runway">Classic Runway</SelectItem>
                      <SelectItem value="natural-outdoor">Natural Outdoor</SelectItem>
                      <SelectItem value="industrial-loft">Industrial Loft</SelectItem>
                      <SelectItem value="luxury-palace">Luxury Palace</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Payment Section */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-2xl">Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="card-number" className="text-base font-medium">Card Number</Label>
                  <Input
                    id="card-number"
                    placeholder="1234 5678 9012 3456"
                    className="fashion-input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry" className="text-base font-medium">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      className="fashion-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-base font-medium">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      className="fashion-input"
                    />
                  </div>
                </div>
                <Button className="w-full elegant-button">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Pay $49.99 - Generate Video
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Preview and Actions */}
          <div className="space-y-8">
            {/* Video Preview */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-2xl">Video Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  <img
                    src={heroImage}
                    alt="Video preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-white/30"
                    >
                      <Play className="mr-2 h-6 w-6" />
                      Play Preview
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  {getStatusBadge(requestStatus)}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button
                onClick={handleGenerateVideo}
                className="w-full elegant-button"
                size="lg"
              >
                Generate Video Request
              </Button>
              <Button
                onClick={handleSubmitForPublishing}
                variant="outline"
                className="w-full border-accent text-accent hover:bg-accent/10"
                size="lg"
              >
                Submit Video Publishing Request
              </Button>
            </div>

            {/* Supervisor Section (Admin View) */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-2xl">Supervisor Review</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-medium">Fashion Design #001</p>
                      <p className="text-sm text-muted-foreground">Submitted 2 hours ago</p>
                    </div>
                    {getStatusBadge("pending")}
                  </div>
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Rejection reason (if applicable)"
                      className="fashion-input resize-none"
                      rows={3}
                    />
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 border-accent text-accent hover:bg-accent/10"
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 border-destructive text-destructive hover:bg-destructive/10"
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestPage;