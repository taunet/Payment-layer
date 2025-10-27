import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, TrendingUp } from "lucide-react";
const mockTransactions = [{
  id: "tx_1234567890",
  reference: "ref_1735308123456",
  amount: "0.01",
  currency: "USDC",
  endpoint: "/api/analyze",
  status: "completed",
  timestamp: new Date(Date.now() - 120000).toISOString(),
  txHash: "abc123def456"
}, {
  id: "tx_1234567891",
  reference: "ref_1735308234567",
  amount: "0.005",
  currency: "USDC",
  endpoint: "/api/generate",
  status: "completed",
  timestamp: new Date(Date.now() - 300000).toISOString(),
  txHash: "def789ghi012"
}, {
  id: "tx_1234567892",
  reference: "ref_1735308345678",
  amount: "0.02",
  currency: "USDC",
  endpoint: "/api/analyze",
  status: "completed",
  timestamp: new Date(Date.now() - 600000).toISOString(),
  txHash: "ghi345jkl678"
}, {
  id: "tx_1234567893",
  reference: "ref_1735308456789",
  amount: "0.01",
  currency: "USDC",
  endpoint: "/api/summarize",
  status: "pending",
  timestamp: new Date(Date.now() - 30000).toISOString(),
  txHash: null
}];
const TransactionDashboard = () => {
  const totalRevenue = mockTransactions.filter(tx => tx.status === "completed").reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
  const completedCount = mockTransactions.filter(tx => tx.status === "completed").length;
  return <div className="space-y-6">
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-3xl font-bold">${totalRevenue.toFixed(3)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Completed</p>
              <p className="text-3xl font-bold">{completedCount}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Payment</p>
              <p className="text-3xl font-bold">${(totalRevenue / completedCount).toFixed(3)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent" />
            </div>
          </div>
        </Card>
      </div>

      {/* Transaction Table */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-xl font-bold mb-6">Recent Transactions</h3>
        
        <div className="space-y-4">
          {mockTransactions.map(tx => <div key={tx.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm">{tx.reference}</span>
                  
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>{tx.endpoint}</span>
                  <span>•</span>
                  <span>{new Date(tx.timestamp).toLocaleString()}</span>
                </div>
                {tx.txHash && <div className="font-mono text-xs text-muted-foreground">
                    TX: {tx.txHash}
                  </div>}
              </div>
              
              <div className="mt-3 md:mt-0 text-right">
                <div className="text-lg font-bold">
                  {tx.amount} {tx.currency}
                </div>
                <div className="text-xs text-muted-foreground">
                  ≈ ${(parseFloat(tx.amount) * 1.0).toFixed(3)}
                </div>
              </div>
            </div>)}
        </div>
      </Card>
    </div>;
};
export default TransactionDashboard;