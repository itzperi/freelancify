import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DollarSign,
  TrendingUp,
  Clock,
  CreditCard,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  FileText,
  ChevronRight,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatINR } from "@/lib/currency";
import { supabase } from "@/integrations/supabase/client";

const earningsData = [
  { month: "Jul", earnings: 2800 },
  { month: "Aug", earnings: 3200 },
  { month: "Sep", earnings: 2900 },
  { month: "Oct", earnings: 4100 },
  { month: "Nov", earnings: 3600 },
  { month: "Dec", earnings: 3890 },
];

interface Transaction {
  id: string;
  type: "earning" | "withdrawal" | "refund" | "fee";
  description: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "processing";
  project?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "earning",
    description: "Milestone Payment",
    amount: 1200,
    date: "Dec 28, 2024",
    status: "completed",
    project: "E-commerce Website",
  },
  {
    id: "2",
    type: "earning",
    description: "Project Completion",
    amount: 800,
    date: "Dec 25, 2024",
    status: "completed",
    project: "Logo Design",
  },
  {
    id: "3",
    type: "withdrawal",
    description: "Bank Transfer",
    amount: -1500,
    date: "Dec 20, 2024",
    status: "completed",
  },
  {
    id: "4",
    type: "fee",
    description: "Service Fee",
    amount: -120,
    date: "Dec 20, 2024",
    status: "completed",
  },
  {
    id: "5",
    type: "earning",
    description: "Milestone Payment",
    amount: 650,
    date: "Dec 18, 2024",
    status: "pending",
    project: "Mobile App UI",
  },
];

const topClients = [
  { name: "TechCorp Inc", earnings: 8500, projects: 5 },
  { name: "StartupXYZ", earnings: 4200, projects: 3 },
  { name: "DesignHub", earnings: 3100, projects: 4 },
];

const EarningsTab = () => {
  const [filterType, setFilterType] = useState("all");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({
    available: 0,
    pending: 0,
    thisMonth: 0,
    monthlyChange: 0,
    projected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data: transactionsData, error } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading transactions:", error);
    } else {
      const transformed = (transactionsData || []).map((t: any) => ({
        id: t.id,
        type: t.type,
        description: t.description,
        amount: parseFloat(t.amount.toString()),
        date: new Date(t.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        status: t.status,
        project: null,
      }));
      setTransactions(transformed);

      // Calculate stats
      const completed = transformed.filter((t) => t.status === "completed");
      const available = completed
        .filter((t) => t.type === "earning" || t.type === "payment")
        .reduce((sum, t) => sum + Math.abs(t.amount), 0) -
        completed
          .filter((t) => t.type === "withdrawal" || t.type === "fee")
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      const pending = transformed
        .filter((t) => t.status === "pending" || t.status === "processing")
        .filter((t) => t.type === "earning" || t.type === "payment")
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      const now = new Date();
      const thisMonth = completed
        .filter((t) => {
          const date = new Date(t.date);
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        })
        .filter((t) => t.type === "earning" || t.type === "payment")
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      setStats({
        available: Math.max(0, available),
        pending,
        thisMonth,
        monthlyChange: 0, // Would need previous month data
        projected: thisMonth * 12,
      });
    }

    setLoading(false);
  };

  const filteredTransactions = filterType === "all"
    ? transactions
    : transactions.filter(t => t.type === filterType);

  return (
    <div className="space-y-6">
      {/* Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5" />
            <span className="text-sm opacity-90">Available Balance</span>
          </div>
          <p className="text-3xl font-display font-bold mb-4">{formatINR(stats.available)}</p>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" className="flex-1">
              <Zap className="w-4 h-4 mr-1" />
              Instant (2%)
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Standard
            </Button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Pending Clearance</span>
          </div>
          <p className="text-3xl font-display font-bold text-foreground">{formatINR(stats.pending)}</p>
          <p className="text-sm text-muted-foreground mt-2">2 projects in escrow</p>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm">This Month</span>
          </div>
          <p className="text-3xl font-display font-bold text-foreground">{formatINR(stats.thisMonth)}</p>
          <p className="text-sm text-accent flex items-center gap-1 mt-2">
            <ArrowUpRight className="w-4 h-4" />
            +{stats.monthlyChange}% vs last month
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Earnings Chart */}
          <div className="p-6 rounded-2xl bg-card border border-border/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-foreground">Earnings Trend</h3>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Last 6 Months</Badge>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={earningsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [formatINR(value), "Earnings"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="earnings"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Transactions */}
          <div className="p-6 rounded-2xl bg-card border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">Transaction History</h3>
              <Button variant="ghost" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>

            <Tabs value={filterType} onValueChange={setFilterType} className="mb-4">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="earning">Earnings</TabsTrigger>
                <TabsTrigger value="withdrawal">Withdrawals</TabsTrigger>
                <TabsTrigger value="fee">Fees</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="space-y-3">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading transactions...</div>
              ) : filteredTransactions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No transactions yet</div>
              ) : (
                filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === "earning" 
                        ? "bg-accent/10 text-accent" 
                        : transaction.type === "withdrawal"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {transaction.type === "earning" ? (
                        <ArrowDownRight className="w-5 h-5" />
                      ) : transaction.type === "withdrawal" ? (
                        <ArrowUpRight className="w-5 h-5" />
                      ) : (
                        <DollarSign className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.project || transaction.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.amount > 0 ? "text-accent" : "text-foreground"
                    }`}>
                      {transaction.amount > 0 ? "+" : ""}{formatINR(Math.abs(transaction.amount))}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Withdrawal Options */}
          <div className="p-4 rounded-xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Withdrawal Options
            </h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">Instant</span>
                  <Badge className="bg-warning/10 text-warning border-warning/20">2% fee</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Funds in 1 hour</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">Standard</span>
                  <Badge className="bg-accent/10 text-accent border-accent/20">Free</Badge>
                </div>
                <p className="text-sm text-muted-foreground">2-3 business days</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">Scheduled</span>
                  <Badge className="bg-accent/10 text-accent border-accent/20">Free</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Auto-withdraw weekly</p>
              </div>
            </div>
          </div>

          {/* Top Clients */}
          <div className="p-4 rounded-xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4">Top Clients</h3>
            <div className="space-y-3">
              {topClients.map((client, index) => (
                <div key={client.name} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{client.name}</p>
                    <p className="text-xs text-muted-foreground">{client.projects} projects</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{formatINR(client.earnings)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tax Documents */}
          <div className="p-4 rounded-xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Tax Documents
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Generate tax documents for your freelance income.
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Generate 1099-K
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Projected Income */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <span className="text-sm text-muted-foreground">Projected Annual</span>
            </div>
            <p className="text-2xl font-display font-bold text-foreground">
              {formatINR(stats.projected)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Based on current trends</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsTab;
