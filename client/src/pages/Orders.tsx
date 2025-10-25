import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { type Order } from "@shared/schema";
import { format } from "date-fns";
import { Link } from "wouter";
import { ShoppingCart, Calendar, User, Package, Star, Filter, TrendingUp, Hash } from "lucide-react";
import { RatingModal } from "@/components/RatingModal";
import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Orders() {
  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [selectedOrderNumber, setSelectedOrderNumber] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "amount-high" | "amount-low" | "rating" | "order-number">("date");

  const openRatingModal = (orderId: string, orderNumber: string) => {
    setSelectedOrderId(orderId);
    setSelectedOrderNumber(orderNumber);
    setRatingModalOpen(true);
  };

  const stats = useMemo(() => {
    if (!orders || orders.length === 0) {
      return { totalOrders: 0, averageRating: 0, ratedOrders: 0 };
    }

    const totalOrders = orders.length;
    const ratedOrders = orders.filter(o => o.rating !== null).length;
    const totalRating = orders.reduce((sum, o) => sum + (parseFloat(o.rating || "0")), 0);
    const averageRating = ratedOrders > 0 ? totalRating / ratedOrders : 0;

    return { totalOrders, averageRating, ratedOrders };
  }, [orders]);

  const sortedOrders = useMemo(() => {
    if (!orders) return [];

    const sorted = [...orders];

    switch (sortBy) {
      case "amount-high":
        return sorted.sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
      case "amount-low":
        return sorted.sort((a, b) => parseFloat(a.amount) - parseFloat(b.amount));
      case "rating":
        return sorted.sort((a, b) => {
          const ratingA = parseFloat(a.rating || "0");
          const ratingB = parseFloat(b.rating || "0");
          return ratingB - ratingA;
        });
      case "order-number":
        return sorted.sort((a, b) => a.orderNumber.localeCompare(b.orderNumber));
      case "date":
      default:
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }, [orders, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <RatingModal
        orderId={selectedOrderId}
        orderNumber={selectedOrderNumber}
        isOpen={ratingModalOpen}
        onClose={() => setRatingModalOpen(false)}
      />
      
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold mb-2">
                Order <span className="text-primary">History</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                View and manage your orders
              </p>
            </div>
            <Link href="/custom-order">
              <Button size="lg" data-testid="button-new-order">
                <ShoppingCart className="mr-2 h-5 w-5" />
                New Order
              </Button>
            </Link>
          </div>

          {/* Statistics */}
          {orders && orders.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <Card className="p-6 hover-elevate transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-display font-bold" data-testid="text-total-orders">
                      {stats.totalOrders}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-yellow-500/10 rounded-lg">
                    <Star className="h-6 w-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Average Rating</p>
                    <p className="text-2xl font-display font-bold flex items-center gap-2" data-testid="text-average-rating">
                      {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : "N/A"}
                      {stats.averageRating > 0 && (
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      )}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Rated Orders</p>
                    <p className="text-2xl font-display font-bold" data-testid="text-rated-orders">
                      {stats.ratedOrders} / {stats.totalOrders}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Filter Controls */}
          {orders && orders.length > 0 && (
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Sort by:</span>
              </div>
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger className="w-52" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date (Newest First)</SelectItem>
                  <SelectItem value="amount-high">Amount (High to Low)</SelectItem>
                  <SelectItem value="amount-low">Amount (Low to High)</SelectItem>
                  <SelectItem value="rating">Rating (Highest First)</SelectItem>
                  <SelectItem value="order-number">Order Number</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-6 animate-pulse">
                  <div className="h-4 bg-muted rounded mb-4"></div>
                  <div className="h-3 bg-muted rounded mb-2 w-2/3"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </Card>
              ))}
            </div>
          ) : !orders || orders.length === 0 ? (
            <Card className="p-12 text-center">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-display font-semibold mb-2">
                No Orders Yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Start by creating your first custom order
              </p>
              <Link href="/custom-order">
                <Button data-testid="button-create-first-order">
                  Create Custom Order
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedOrders.map((order) => (
                <Card
                  key={order.id}
                  className="p-6 hover-elevate transition-all"
                  data-testid={`card-order-${order.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex flex-col gap-2">
                      <Badge variant="secondary" data-testid={`badge-payment-${order.id}`}>
                        {order.paymentMethod}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Hash className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground font-mono">
                          {order.orderNumber}
                        </span>
                      </div>
                    </div>
                    <span className="text-2xl font-display font-bold text-primary">
                      ${parseFloat(order.amount).toFixed(2)}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg mb-3 line-clamp-2">
                    {order.description}
                  </h3>

                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{order.customerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(order.createdAt), "MMM d, yyyy")}</span>
                    </div>
                  </div>

                  {/* Rating Display/Input */}
                  <div className="mb-4 pb-4 border-b">
                    {order.rating ? (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Your rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= parseFloat(order.rating || "0")
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium">
                          ({parseFloat(order.rating).toFixed(1)})
                        </span>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => openRatingModal(order.id, order.orderNumber)}
                        data-testid={`button-rate-${order.id}`}
                      >
                        <Star className="mr-2 h-4 w-4" />
                        Rate this order
                      </Button>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      data-testid={`button-reorder-${order.id}`}
                    >
                      Reorder
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
