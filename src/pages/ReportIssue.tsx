import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  MapPin,
  Car,
  Lightbulb,
  Trash2,
  Droplets,
  Trees,
  MoreHorizontal,
  Upload,
  MapPinned,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

type Step = 1 | 2 | 3 | 4;
type Category = "road" | "lighting" | "waste" | "water" | "parks" | "other" | null;

const ReportIssue = () => {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedCategory, setSelectedCategory] = useState<Category>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { id: "road" as const, label: "Road Issues", icon: Car },
    { id: "lighting" as const, label: "Street Lighting", icon: Lightbulb },
    { id: "waste" as const, label: "Waste Management", icon: Trash2 },
    { id: "water" as const, label: "Water Issues", icon: Droplets },
    { id: "parks" as const, label: "Parks & Recreation", icon: Trees },
    { id: "other" as const, label: "Other", icon: MoreHorizontal },
  ];

  const steps = [
    { num: 1, label: "Category" },
    { num: 2, label: "Details" },
    { num: 3, label: "Location" },
    { num: 4, label: "Submit" },
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as Step);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-secondary/30 p-4">
        <div className="animate-scale-in w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-lg">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">
            Report Submitted Successfully!
          </h2>
          <p className="mb-8 text-muted-foreground">
            Your report has been submitted and will be reviewed by our team.
          </p>
          <Link to="/">
            <Button size="lg" className="w-full">
              Close
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container mx-auto flex h-16 items-center gap-4 px-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="flex-1 text-center">
            <h1 className="text-lg font-semibold text-foreground">Report Civic Issue</h1>
          </div>
          <div className="w-16" />
        </div>
      </header>

      <div className="container mx-auto max-w-3xl px-4 py-8">
        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">
            Report a Civic Issue
          </h1>
          <p className="text-muted-foreground">
            Help improve your community by reporting issues that need attention
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.num} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                      currentStep >= step.num
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.num}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium ${
                      currentStep >= step.num ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-2 h-0.5 flex-1 ${
                      currentStep > step.num ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="rounded-2xl border bg-card p-6 shadow-lg md:p-8">
          {/* Step 1: Category */}
          {currentStep === 1 && (
            <div className="animate-fade-in">
              <h2 className="mb-6 text-xl font-semibold text-foreground">
                Select Issue Category
              </h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all ${
                      selectedCategory === category.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-accent"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <category.icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        selectedCategory === category.id
                          ? "text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {category.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {currentStep === 2 && (
            <div className="animate-fade-in space-y-6">
              <h2 className="text-xl font-semibold text-foreground">
                Describe the Issue
              </h2>
              <div className="space-y-2">
                <Label htmlFor="title">Issue Title</Label>
                <Input
                  id="title"
                  placeholder="Brief title for the issue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide more details about the issue..."
                  className="min-h-32"
                />
              </div>
              <div className="space-y-2">
                <Label>Upload Photos</Label>
                <div className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 transition-colors hover:border-primary/50 hover:bg-muted/50">
                  <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">
                    Click to upload photos or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="animate-fade-in space-y-6">
              <h2 className="text-xl font-semibold text-foreground">
                Location Information
              </h2>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="Street address" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="City" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" placeholder="ZIP Code" />
                </div>
              </div>
              <Button variant="outline" className="w-full gap-2">
                <MapPinned className="h-4 w-4" />
                Use current location
              </Button>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="animate-fade-in space-y-6">
              <h2 className="text-xl font-semibold text-foreground">
                Review & Submit
              </h2>
              <div className="rounded-xl border bg-secondary/30 p-6">
                <h3 className="mb-4 font-semibold text-foreground">Report Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium text-foreground">
                      {selectedCategory
                        ? categories.find((c) => c.id === selectedCategory)?.label
                        : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Priority:</span>
                    <span className="font-medium text-warning">Medium</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium text-foreground">Will be auto-filled</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Checkbox id="agree" className="mt-1" />
                <Label htmlFor="agree" className="text-sm font-normal leading-relaxed">
                  I agree to the{" "}
                  <a href="#" className="text-primary hover:underline">
                    terms and conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">
                    privacy policy
                  </a>
                </Label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between">
            {currentStep > 1 ? (
              <Button variant="outline" onClick={handleBack} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
            ) : (
              <div />
            )}
            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                disabled={currentStep === 1 && !selectedCategory}
                className="gap-2"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} variant="success" className="gap-2">
                <CheckCircle2 className="h-4 w-4" />
                Submit Report
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;
