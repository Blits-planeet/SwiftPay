import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCustomOrderSchema } from "@shared/schema";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, X, DollarSign, Info, CreditCard, Wallet, Bitcoin } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SiPaypal } from "react-icons/si";

const customOrderFormSchema = insertCustomOrderSchema.extend({
  customerEmail: z.string().email("Please enter a valid email address"),
  imageUrls: z.array(z.string()).optional(),
});

type CustomOrderFormData = z.infer<typeof customOrderFormSchema>;

const categories = [
  "Discord Bots",
  "Discord Servers",
  "Web Development",
  "Mobile Apps",
  "Design Services",
  "Database Setup",
  "API Integration",
  "Custom Solution",
];

const paymentMethods = [
  { id: "stripe", name: "Credit Card", icon: CreditCard, available: true },
  { id: "paypal", name: "PayPal", icon: SiPaypal, available: true },
  { id: "cashapp", name: "Cash App", icon: Wallet, available: true },
  { id: "crypto", name: "Crypto", icon: Bitcoin, available: true },
];

// AI-driven difficulty and time estimation
interface ProjectEstimate {
  price: number;
  difficulty: string;
  estimatedDays: string;
  difficultyLevel: number; // 1-5 scale
}

// AI-driven price estimation logic based on category and description complexity
function estimateProject(category: string, description: string): ProjectEstimate {
  // Return default if no category or description provided
  if (!category || !description.trim()) {
    return { price: 0, difficulty: "Not assessed", estimatedDays: "N/A", difficultyLevel: 0 };
  }

  const baseRates: Record<string, number> = {
    "Discord Bots": 75,
    "Discord Servers": 35,
    "Web Development": 150,
    "Mobile Apps": 250,
    "Design Services": 50,
    "Database Setup": 100,
    "API Integration": 125,
    "Custom Solution": 100,
  };

  const baseDays: Record<string, number> = {
    "Discord Bots": 3,
    "Discord Servers": 1,
    "Web Development": 7,
    "Mobile Apps": 14,
    "Design Services": 2,
    "Database Setup": 2,
    "API Integration": 4,
    "Custom Solution": 5,
  };

  let basePrice = baseRates[category] || 100;
  let baseDaysEstimate = baseDays[category] || 5;
  const descLower = description.toLowerCase();
  const wordCount = description.trim().split(/\s+/).length;
  
  // AI-like difficulty assessment
  let difficultyMultiplier = 1.0;
  
  // Length-based complexity (more detailed requirements = more complex)
  if (wordCount > 150) difficultyMultiplier *= 1.6;
  else if (wordCount > 100) difficultyMultiplier *= 1.4;
  else if (wordCount > 50) difficultyMultiplier *= 1.2;
  else if (wordCount < 5) difficultyMultiplier *= 0.5; // Extremely vague - single words or very short
  else if (wordCount < 20) difficultyMultiplier *= 0.7; // Simple/vague requirements
  
  // Technical complexity keywords
  const highComplexityKeywords = [
    "machine learning", "ai", "artificial intelligence", "neural network",
    "blockchain", "cryptocurrency", "scalable", "microservices",
    "real-time sync", "websocket", "video streaming", "live chat",
    "payment gateway", "stripe integration", "paypal integration",
    "oauth", "saml", "sso", "single sign-on", "multi-factor",
  ];
  const mediumComplexityKeywords = [
    "advanced", "complex", "integration", "api", "database",
    "authentication", "real-time", "dashboard", "admin panel",
    "user management", "notifications", "email", "automated",
    "responsive", "mobile-friendly", "cross-platform",
  ];
  const multipleKeywords = [
    "multiple", "various", "several", "many", "different",
    "integrate", "connect", "combine", "merge",
  ];
  
  // Count keyword matches
  const highComplexityCount = highComplexityKeywords.filter(kw => descLower.includes(kw)).length;
  const mediumComplexityCount = mediumComplexityKeywords.filter(kw => descLower.includes(kw)).length;
  const multipleCount = multipleKeywords.filter(kw => descLower.includes(kw)).length;
  
  // Apply complexity multipliers
  if (highComplexityCount > 0) difficultyMultiplier *= 1.3 + (highComplexityCount * 0.1);
  if (mediumComplexityCount > 2) difficultyMultiplier *= 1.15 + (mediumComplexityCount * 0.05);
  if (multipleCount > 1) difficultyMultiplier *= 1.1;
  
  // Feature count estimation (mentions of features/requirements)
  const featureIndicators = descLower.match(/\b(feature|function|need|want|require|should|must|include)\b/g);
  if (featureIndicators && featureIndicators.length > 5) {
    difficultyMultiplier *= 1.15;
  }
  
  // Timeline urgency (rush jobs cost more)
  const urgentKeywords = ["urgent", "asap", "quickly", "fast", "rush", "immediately", "soon"];
  const hasUrgency = urgentKeywords.some(kw => descLower.includes(kw));
  if (hasUrgency) difficultyMultiplier *= 1.25;
  
  // Custom/unique requirements
  const customKeywords = ["custom", "unique", "bespoke", "tailored", "specific"];
  const customCount = customKeywords.filter(kw => descLower.includes(kw)).length;
  if (customCount > 1) difficultyMultiplier *= 1.15;
  
  // Apply the difficulty multiplier to base price and days
  basePrice *= difficultyMultiplier;
  baseDaysEstimate = Math.ceil(baseDaysEstimate * difficultyMultiplier);
  
  // Ensure minimum viable price based on category (if description is too vague)
  const minPrices: Record<string, number> = {
    "Discord Bots": 50,
    "Discord Servers": 25,
    "Web Development": 100,
    "Mobile Apps": 200,
    "Design Services": 35,
    "Database Setup": 75,
    "API Integration": 100,
    "Custom Solution": 75,
  };
  
  const minPrice = minPrices[category] || 75;
  basePrice = Math.max(basePrice, minPrice);
  
  // Determine difficulty level (1-5 scale)
  let difficultyLevel = 1;
  let difficultyText = "Easy";
  
  if (difficultyMultiplier >= 2.5) {
    difficultyLevel = 5;
    difficultyText = "Very Hard";
  } else if (difficultyMultiplier >= 1.8) {
    difficultyLevel = 4;
    difficultyText = "Hard";
  } else if (difficultyMultiplier >= 1.3) {
    difficultyLevel = 3;
    difficultyText = "Medium";
  } else if (difficultyMultiplier >= 1.1) {
    difficultyLevel = 2;
    difficultyText = "Moderate";
  }
  
  // Format estimated days
  let estimatedDays = "";
  if (baseDaysEstimate < 1) {
    estimatedDays = "< 1 day";
  } else if (baseDaysEstimate === 1) {
    estimatedDays = "1 day";
  } else if (baseDaysEstimate < 7) {
    estimatedDays = `${baseDaysEstimate} days`;
  } else if (baseDaysEstimate < 14) {
    estimatedDays = `1-2 weeks`;
  } else if (baseDaysEstimate < 30) {
    estimatedDays = `${Math.ceil(baseDaysEstimate / 7)} weeks`;
  } else {
    estimatedDays = `${Math.ceil(baseDaysEstimate / 30)} months`;
  }
  
  return {
    price: Math.round(basePrice),
    difficulty: difficultyText,
    estimatedDays,
    difficultyLevel
  };
}

export default function CustomOrder() {
  const { toast } = useToast();
  const [projectEstimate, setProjectEstimate] = useState<ProjectEstimate>({
    price: 0,
    difficulty: "Not assessed",
    estimatedDays: "N/A",
    difficultyLevel: 0
  });
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  
  const form = useForm<CustomOrderFormData>({
    resolver: zodResolver(customOrderFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      category: "",
      description: "",
      estimatedPrice: "0",
      paymentMethod: "",
      imageUrls: [],
    },
  });

  const category = form.watch("category");
  const description = form.watch("description");

  useEffect(() => {
    if (category && description) {
      const estimate = estimateProject(category, description);
      setProjectEstimate(estimate);
      form.setValue("estimatedPrice", estimate.price.toString());
    } else {
      setProjectEstimate({
        price: 0,
        difficulty: "Not assessed",
        estimatedDays: "N/A",
        difficultyLevel: 0
      });
    }
  }, [category, description, form]);

  const submitMutation = useMutation({
    mutationFn: async (data: CustomOrderFormData) => {
      // In a real app, we'd upload images to cloud storage first
      // For now, we'll just pass the form data
      return apiRequest("POST", "/api/custom-orders", data);
    },
    onSuccess: () => {
      toast({
        title: "Custom Order Submitted!",
        description: "You'll receive a confirmation email at custom@driftV8.xyz",
      });
      form.reset();
      setImageFiles([]);
      setProjectEstimate({
        price: 0,
        difficulty: "Not assessed",
        estimatedDays: "N/A",
        difficultyLevel: 0
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to submit order. Please try again.",
      });
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImageFiles((prev) => [...prev, ...files].slice(0, 5));
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: CustomOrderFormData) => {
    submitMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
              Custom <span className="text-primary">Order</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us what you need, and we'll make it happen
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Form */}
            <Card className="lg:col-span-2 p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Customer Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-display font-semibold">Your Information</h3>
                    
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              {...field}
                              data-testid="input-customer-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your.email@example.com"
                              {...field}
                              data-testid="input-customer-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Project Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-display font-semibold">Project Details</h3>
                    
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-category">
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.map((cat) => (
                                <SelectItem
                                  key={cat}
                                  value={cat}
                                  data-testid={`option-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your project requirements, features, and any specific details..."
                              className="min-h-40 resize-none"
                              {...field}
                              data-testid="input-description"
                            />
                          </FormControl>
                          <FormDescription>
                            Be as detailed as possible to get an accurate price estimate
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Image Upload */}
                    <div>
                      <FormLabel>Reference Images (Optional)</FormLabel>
                      <div className="mt-2">
                        <label
                          htmlFor="image-upload"
                          className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover-elevate transition-all"
                          data-testid="label-image-upload"
                        >
                          <div className="text-center">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload images (max 5)
                            </p>
                          </div>
                          <input
                            id="image-upload"
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={handleImageUpload}
                            data-testid="input-image-upload"
                          />
                        </label>
                      </div>
                      
                      {imageFiles.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {imageFiles.map((file, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="pl-3 pr-1 py-2 gap-2"
                              data-testid={`badge-image-${index}`}
                            >
                              <span className="text-xs truncate max-w-32">
                                {file.name}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-4 w-4 p-0 hover:bg-transparent"
                                onClick={() => removeImage(index)}
                                data-testid={`button-remove-image-${index}`}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-display font-semibold">Payment Method</h3>
                    
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {paymentMethods.map((method) => {
                                const IconComponent = method.icon;
                                return (
                                  <button
                                    key={method.id}
                                    type="button"
                                    onClick={() =>
                                      method.available && field.onChange(method.id)
                                    }
                                    disabled={!method.available}
                                    className={`p-4 rounded-lg border-2 transition-all text-center flex flex-col items-center gap-2 ${
                                      field.value === method.id
                                        ? "border-primary bg-primary/5"
                                        : "border-border hover-elevate"
                                    } ${!method.available ? "opacity-50 cursor-not-allowed" : ""}`}
                                    data-testid={`button-payment-${method.id}`}
                                  >
                                    <IconComponent className="h-6 w-6" />
                                    <div className="font-display font-semibold text-sm">
                                      {method.name}
                                    </div>
                                    {!method.available && (
                                      <Badge variant="secondary" className="mt-1">
                                        Soon
                                      </Badge>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={submitMutation.isPending}
                    data-testid="button-submit-order"
                  >
                    {submitMutation.isPending ? "Submitting..." : "Submit Order"}
                  </Button>
                </form>
              </Form>
            </Card>

            {/* Price Estimate Sidebar */}
            <div>
              <Card className="p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-display font-semibold">
                    Price Estimate
                  </h3>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs text-sm">
                        Estimated based on project complexity and category. Final price may vary.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>

                <div className="mb-6">
                  <div className="text-4xl font-display font-bold text-primary mb-2">
                    ${projectEstimate.price}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Excluding VAT/BTW
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span className="font-medium">
                      {category || "Not selected"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Difficulty:</span>
                    <span className="font-medium">
                      {projectEstimate.difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Est. Time:</span>
                    <span className="font-medium">
                      {projectEstimate.estimatedDays}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <div className="bg-primary/5 rounded-lg p-4 mb-4">
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Info className="h-4 w-4 text-primary" />
                      AI Assessment
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {projectEstimate.difficultyLevel === 0 
                        ? "Add project details to get an AI-powered difficulty and time estimate."
                        : projectEstimate.difficultyLevel === 1
                        ? "This looks like a straightforward project! Should be quick to implement."
                        : projectEstimate.difficultyLevel === 2
                        ? "A moderate project with some complexity. Achievable with standard development."
                        : projectEstimate.difficultyLevel === 3
                        ? "A medium complexity project requiring careful planning and execution."
                        : projectEstimate.difficultyLevel === 4
                        ? "This is a challenging project with advanced requirements and integrations."
                        : "This is a very complex project requiring extensive development time and expertise."}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    This is an estimated price based on the information provided. 
                    You'll receive a detailed quote via email at custom@driftV8.xyz
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
