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

// AI-powered price estimation using OpenAI API
async function estimateProject(category: string, description: string): Promise<ProjectEstimate> {
  // Return default if no category or description provided
  if (!category || !description.trim() || description.trim().length < 10) {
    return { price: 0, difficulty: "Not assessed", estimatedDays: "N/A", difficultyLevel: 0 };
  }

  try {
    const response = await fetch("/api/estimate-price", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, description }),
    });

    if (!response.ok) {
      throw new Error("Failed to get AI estimate");
    }

    const estimate = await response.json();
    return estimate;
  } catch (error) {
    console.error("Error getting AI estimate:", error);
    // Fallback to minimal price if AI fails
    return { price: 50, difficulty: "Unknown", estimatedDays: "TBD", difficultyLevel: 0 };
  }
}

export default function CustomOrder() {
  const { toast } = useToast();
  const [projectEstimate, setProjectEstimate] = useState<ProjectEstimate>({
    price: 0,
    difficulty: "Not assessed",
    estimatedDays: "N/A",
    difficultyLevel: 0
  });
  const [isEstimating, setIsEstimating] = useState(false);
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
    const getEstimate = async () => {
      if (category && description && description.trim().length >= 10) {
        setIsEstimating(true);
        const estimate = await estimateProject(category, description);
        setProjectEstimate(estimate);
        form.setValue("estimatedPrice", estimate.price.toString());
        setIsEstimating(false);
      } else {
        setProjectEstimate({
          price: 0,
          difficulty: "Not assessed",
          estimatedDays: "N/A",
          difficultyLevel: 0
        });
        form.setValue("estimatedPrice", "0");
        setIsEstimating(false);
      }
    };
    
    // Debounce the API call
    const timeoutId = setTimeout(getEstimate, 800);
    return () => clearTimeout(timeoutId);
  }, [category, description, form]);

  const submitMutation = useMutation({
    mutationFn: async (data: CustomOrderFormData) => {
      const paymentMethod = data.paymentMethod;
      
      // For Stripe payments (card, cashapp, crypto), redirect to Stripe Checkout
      if (paymentMethod === "stripe" || paymentMethod === "cashapp" || paymentMethod === "crypto") {
        const response = await apiRequest("POST", "/stripe/create-checkout-session", {
          amount: data.estimatedPrice,
          currency: "usd",
          description: `${data.category} - ${data.description.substring(0, 100)}`,
          customerEmail: data.customerEmail,
          customerName: data.customerName,
        });
        
        // Save the custom order before redirecting
        await apiRequest("POST", "/api/custom-orders", data);
        
        // Redirect to Stripe Checkout
        if (response.url) {
          window.location.href = response.url;
        }
        
        return response;
      }
      
      // For PayPal, we'll handle separately (existing PayPal integration)
      if (paymentMethod === "paypal") {
        // Save order first, then redirect to PayPal
        await apiRequest("POST", "/api/custom-orders", data);
        // PayPal integration would go here
        toast({
          title: "Redirecting to PayPal",
          description: "Please wait while we redirect you to PayPal checkout...",
        });
        return {};
      }
      
      // Fallback: just save the order
      return apiRequest("POST", "/api/custom-orders", data);
    },
    onSuccess: (_, variables) => {
      // Only show success message if not redirecting to Stripe/PayPal
      const paymentMethod = variables.paymentMethod;
      if (paymentMethod !== "stripe" && paymentMethod !== "cashapp" && paymentMethod !== "crypto" && paymentMethod !== "paypal") {
        toast({
          title: "Custom Order Submitted!",
          description: "You'll receive a confirmation email shortly.",
        });
        form.reset();
        setImageFiles([]);
        setProjectEstimate({
          price: 0,
          difficulty: "Not assessed",
          estimatedDays: "N/A",
          difficultyLevel: 0
        });
      }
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
                    {submitMutation.isPending ? "Processing..." : "Pay Now"}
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
                    {isEstimating ? (
                      <span className="animate-pulse">Analyzing...</span>
                    ) : (
                      `$${projectEstimate.price}`
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {isEstimating ? "AI is reviewing your project" : "Excluding VAT/BTW"}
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
