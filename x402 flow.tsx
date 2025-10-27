import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ApiDocumentation = () => {
  return (
    <div className="space-y-6">
      <Card className="p-8 bg-card border-border">
        <h2 className="text-3xl font-bold mb-4">API Documentation</h2>
        <p className="text-muted-foreground mb-6">
          Complete guide to implementing x402 payment middleware in your API
        </p>

        <Tabs defaultValue="merchant" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="merchant">Merchant API</TabsTrigger>
            <TabsTrigger value="facilitator">Facilitator</TabsTrigger>
            <TabsTrigger value="client">Agent Client</TabsTrigger>
          </TabsList>

          <TabsContent value="merchant" className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3">Protected Endpoint</h3>
              <p className="text-muted-foreground mb-4">
                Any API endpoint wrapped with payment middleware will return HTTP 402 when accessed without valid payment proof.
              </p>
              
              <div className="code-block space-y-4">
                <div>
                  <Badge className="mb-2">POST</Badge>
                  <span className="ml-2 font-mono text-sm">/api/analyze</span>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Request:</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "query": "analyze this data",
  "options": { "depth": "detailed" }
}`}</pre>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Response (402):</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "amount": "0.01",
  "currency": "USDC",
  "payee": "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
  "reference": "ref_1735308123456",
  "facilitatorUrl": "https://facilitator.devnet.solana",
  "ttl": 120
}`}</pre>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground mb-2">Authenticated Request:</div>
                  <pre className="text-xs overflow-x-auto">{`Headers:
  X-Payment-Proof: <signed-receipt-from-facilitator>

Response (200):
{
  "result": "analysis complete",
  "data": { ... }
}`}</pre>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Middleware Implementation</h3>
              <div className="code-block">
                <pre className="text-xs overflow-x-auto">{`// Express middleware
import { x402Middleware } from '@x402/middleware';

app.post('/api/analyze',
  x402Middleware({
    amount: '0.01',
    currency: 'USDC',
    payee: process.env.WALLET_ADDRESS,
    facilitatorUrl: process.env.FACILITATOR_URL
  }),
  async (req, res) => {
    // Payment verified - execute protected logic
    const result = await analyzeData(req.body);
    res.json(result);
  }
);`}</pre>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="facilitator" className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3">Payment Facilitator</h3>
              <p className="text-muted-foreground mb-4">
                The facilitator handles payment processing and generates cryptographic proof for merchants.
              </p>
              
              <div className="code-block space-y-4">
                <div>
                  <Badge className="mb-2">POST</Badge>
                  <span className="ml-2 font-mono text-sm">/facilitator/pay</span>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Request:</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "amount": "0.01",
  "currency": "USDC",
  "payee": "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
  "reference": "ref_1735308123456",
  "payer": "0x8ba1f109551bD432803012645Ac136ddd64DBA72"
}`}</pre>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Response:</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "reference": "ref_1735308123456",
  "txId": "5KzVGJQRw8aSZW1JKQ9TzVGJQRw8aSZW1",
  "amount": "0.01",
  "currency": "USDC",
  "signature": "0x1234567890abcdef...",
  "timestamp": "2025-10-27T12:34:56Z",
  "proof": "signed-jwt-token"
}`}</pre>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Verification Endpoint</h3>
              <div className="code-block space-y-4">
                <div>
                  <Badge className="mb-2">POST</Badge>
                  <span className="ml-2 font-mono text-sm">/facilitator/verify</span>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Request:</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "proof": "signed-jwt-token",
  "reference": "ref_1735308123456"
}`}</pre>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Response:</div>
                  <pre className="text-xs overflow-x-auto">{`{
  "valid": true,
  "payment": {
    "amount": "0.01",
    "currency": "USDC",
    "payee": "0x742d...",
    "timestamp": "2025-10-27T12:34:56Z"
  }
}`}</pre>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="client" className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3">Agent Client Implementation</h3>
              <p className="text-muted-foreground mb-4">
                TypeScript client that automatically handles 402 responses and payment flow.
              </p>
              
              <div className="code-block">
                <pre className="text-xs overflow-x-auto">{`import { X402Client } from '@x402/client';

const client = new X402Client({
  facilitatorUrl: 'https://facilitator.devnet.solana',
  wallet: myWallet
});

// Automatic payment handling
const response = await client.request({
  url: 'https://api.example.com/analyze',
  method: 'POST',
  body: { query: 'analyze this' }
});

// Client automatically:
// 1. Detects 402 response
// 2. Calls facilitator to process payment
// 3. Retries request with proof
// 4. Returns final result

console.log(response.data);`}</pre>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Manual Flow</h3>
              <div className="code-block">
                <pre className="text-xs overflow-x-auto">{`async function callProtectedAPI(url: string, body: any) {
  // Initial request
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  // Handle 402
  if (response.status === 402) {
    const challenge = await response.json();
    
    // Pay via facilitator
    const payment = await fetch(challenge.facilitatorUrl + '/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...challenge,
        payer: myWalletAddress
      })
    });
    
    const proof = await payment.json();
    
    // Retry with proof
    const paidResponse = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'X-Payment-Proof': proof.proof
      },
      body: JSON.stringify(body)
    });
    
    return paidResponse.json();
  }
  
  return response.json();
}`}</pre>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Integration Guide */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-bold mb-4">Quick Start</h3>
        <div className="code-block">
          <pre className="text-xs overflow-x-auto">{`# Install
npm install @x402/middleware @x402/client

# Environment variables
WALLET_ADDRESS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
FACILITATOR_URL=https://facilitator.devnet.solana
PRIVATE_KEY=your-private-key

# Start your server
npm run dev`}</pre>
        </div>
      </Card>
    </div>
  );
};

export default ApiDocumentation;
