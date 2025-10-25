import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { type Order } from "@shared/schema";
import { format } from "date-fns";
import { Link } from "wouter";
import { ShoppingCart, Calendar, CreditCard, User, Package } from "lucide-react";

export default function Orders() {
  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-12 gap-4">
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
              {orders.map((order) => (
                <Card
                  key={order.id}
                  className="p-6 hover-elevate transition-all"
                  data-testid={`card-order-${order.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="secondary" data-testid={`badge-payment-${order.id}`}>
                      {order.paymentMethod}
                    </Badge>
                    <span className="text-2xl font-display font-bold text-primary">
                      ${parseFloat(order.amount).toFixed(2)}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg mb-3 line-clamp-2">
                    {order.description}
                  </h3>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{order.customerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{format(new Date(order.createdAt), "MMM d, yyyy")}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      data-testid={`button-reorder-${order.id}`}
                    >
                      Reorder
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      data-testid={`button-edit-${order.id}`}
                    >
                      Edit & Order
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
