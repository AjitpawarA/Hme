import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { submitToSheet, fetchOrders } from '../lib/googleSheets';
import { GOOGLE_APPS_SCRIPT_URL, SHEET_ID } from '../lib/constants';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function OrderTestPage() {
  const [testResult, setTestResult] = useState<string>('');
  const [testing, setTesting] = useState(false);
  const navigate = useNavigate();

  const runFetchTest = async () => {
    setTesting(true);
    setTestResult('🔍 Testing Order Fetch from Google Apps Script...\n\n');

    try {
      // Test 1: Check configuration
      setTestResult(prev => prev + '✅ Step 1: Configuration\n');
      setTestResult(prev => prev + `   URL: ${GOOGLE_APPS_SCRIPT_URL}\n\n`);

      // Test 2: Test no-cors POST (fire and forget)
      setTestResult(prev => prev + '🔄 Step 2: Testing no-cors POST request...\n');
      setTestResult(prev => prev + '   Mode: no-cors (fire and forget)\n');
      
      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Figma iframe
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'getAll',
          sheetName: 'Orders'
        }),
      });

      setTestResult(prev => prev + '   ✅ Request sent (response cannot be read in no-cors mode)\n\n');

      // Test 3: Use fetchOrders function (uses CSV method)
      setTestResult(prev => prev + '🔄 Step 3: Testing fetchOrders() function...\n');
      setTestResult(prev => prev + '   This uses CSV export (no CORS issues)\n');
      const orders = await fetchOrders();
      setTestResult(prev => prev + `   ✅ Orders returned: ${orders.length}\n\n`);

      if (orders.length > 0) {
        setTestResult(prev => prev + '✅ SUCCESS! Orders are being fetched correctly!\n');
        setTestResult(prev => prev + '\n📋 Sample order:\n');
        setTestResult(prev => prev + `   Order ID: ${orders[0].orderId}\n`);
        setTestResult(prev => prev + `   Customer: ${orders[0].customerName}\n`);
        setTestResult(prev => prev + `   Total: ₹${orders[0].total}\n`);
        setTestResult(prev => prev + `   Status: ${orders[0].orderStatus}\n`);
      } else {
        setTestResult(prev => prev + '⚠️ fetchOrders() returned empty array\n');
      }

    } catch (error: any) {
      setTestResult(prev => prev + '\n❌ ERROR:\n');
      setTestResult(prev => prev + error.toString() + '\n');
      setTestResult(prev => prev + error.stack + '\n');
    }

    setTesting(false);
  };

  const runSubmissionTest = async () => {
    setTesting(true);
    setTestResult('🔍 Starting Order Submission Test...\n\n');

    try {
      // Test 1: Check constants
      setTestResult(prev => prev + '✅ Step 1: Checking configuration\n');
      setTestResult(prev => prev + `   SHEET_ID: ${SHEET_ID}\n`);
      setTestResult(prev => prev + `   APPS_SCRIPT_URL: ${GOOGLE_APPS_SCRIPT_URL}\n\n`);

      // Test 2: Create a test order
      const testOrder = {
        orderId: `TEST-${Date.now()}`,
        customerId: 'TEST-CUSTOMER',
        customerName: 'Test Customer',
        customerMobile: '9999999999',
        deliveryAddress: 'Test Address, Test City - 123456',
        items: JSON.stringify([
          { id: '1', name: 'Test Strawberry', quantity: 2, sellingPrice: 100 }
        ]),
        total: 300,
        paymentId: `COD-${Date.now()}`,
        paymentStatus: 'Cash on Delivery',
        orderStatus: 'Confirmed',
        deliveryPartnerId: '',
        deliveryPartnerName: '',
        deliveryPartnerMobile: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setTestResult(prev => prev + '✅ Step 2: Test order created\n');
      setTestResult(prev => prev + `   Order ID: ${testOrder.orderId}\n\n`);

      // Test 3: Submit to Google Sheets
      setTestResult(prev => prev + '🔄 Step 3: Submitting to Google Sheets...\n');
      
      console.log('📤 TEST ORDER SUBMISSION:');
      console.log('Order:', testOrder);
      
      const result = await submitToSheet('Orders', testOrder);
      
      setTestResult(prev => prev + `   Result: ${result ? '✅ SUCCESS' : '❌ FAILED'}\n\n`);

      if (result) {
        setTestResult(prev => prev + '✅ TEST PASSED!\n');
        setTestResult(prev => prev + '\n📋 Next Steps:\n');
        setTestResult(prev => prev + '1. Check your Google Sheet\n');
        setTestResult(prev => prev + '2. Look for "Orders" tab\n');
        setTestResult(prev => prev + `3. Find row with Order ID: ${testOrder.orderId}\n`);
        setTestResult(prev => prev + '4. If row exists, system is working!\n');
        setTestResult(prev => prev + '5. If not, check Apps Script Executions tab\n\n');
        setTestResult(prev => prev + '🔗 Open your Google Sheet now and check!\n');
      } else {
        setTestResult(prev => prev + '❌ TEST FAILED!\n');
        setTestResult(prev => prev + '\n⚠️ Possible Issues:\n');
        setTestResult(prev => prev + '1. Apps Script URL is incorrect\n');
        setTestResult(prev => prev + '2. Apps Script not deployed as web app\n');
        setTestResult(prev => prev + '3. Apps Script permissions not granted\n');
        setTestResult(prev => prev + '4. Network/CORS issue\n');
      }

    } catch (error: any) {
      setTestResult(prev => prev + `\n❌ ERROR: ${error.message}\n`);
      console.error('Test error:', error);
    }

    setTesting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍓</span>
              </div>
              <div>
                <h1 className="text-xl">HME's Berrysland</h1>
                <p className="text-xs text-muted-foreground">Order Diagnostic Tool</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate('/')}>
              ← Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-6 border-pink-200">
            <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
              <CardTitle className="flex items-center gap-2">
                🔧 Order System Diagnostic Tool
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm mb-2"><strong>🎯 Purpose:</strong></p>
                <p className="text-sm text-muted-foreground">
                  This tool helps diagnose why orders aren't showing up in your system.
                  It will test order submission and order fetching to find the exact problem.
                </p>
              </div>

              {/* Test Buttons */}
              <div className="flex gap-4">
                <Button 
                  onClick={runSubmissionTest} 
                  disabled={testing}
                  className="flex-1 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 flex items-center justify-center gap-2"
                  size="lg"
                >
                  {testing && <Loader2 className="h-4 w-4 animate-spin" />}
                  {testing ? 'Testing...' : '🚀 Test Order Submission'}
                </Button>

                <Button 
                  onClick={runFetchTest} 
                  disabled={testing}
                  variant="outline"
                  className="flex-1 border-purple-300 hover:bg-purple-50 flex items-center justify-center gap-2"
                  size="lg"
                >
                  {testing && <Loader2 className="h-4 w-4 animate-spin" />}
                  {testing ? 'Testing...' : '📥 Test Fetch Orders'}
                </Button>
              </div>

              {/* Results */}
              {testResult && (
                <Card className="bg-gray-50">
                  <CardContent className="p-4">
                    <pre className="text-xs whitespace-pre-wrap font-mono text-gray-800">
                      {testResult}
                    </pre>
                  </CardContent>
                </Card>
              )}

              {/* Instructions */}
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold mb-2">📋 How to Use:</p>
                  <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                    <li>Open Browser Console (Press F12)</li>
                    <li>Click "Test Order Submission" button</li>
                    <li>Watch console for detailed logs</li>
                    <li>Check your Google Sheet for test order</li>
                    <li>Click "Test Fetch Orders" to verify reading</li>
                  </ol>
                </div>

                <div>
                  <p className="font-semibold mb-2">🔍 What to Check:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>If submission succeeds, check Google Sheets for TEST-* order</li>
                    <li>If fetch succeeds, you should see your orders listed</li>
                    <li>Check console for error messages</li>
                    <li>Check Apps Script Executions tab in Google Sheets</li>
                  </ul>
                </div>

                <div className="bg-muted p-4 rounded">
                  <p className="font-semibold mb-2">⚙️ Current Configuration:</p>
                  <div className="space-y-1 font-mono text-xs">
                    <div className="break-all">
                      <span className="text-muted-foreground">SHEET_ID:</span>{' '}
                      <span className="text-primary">{SHEET_ID}</span>
                    </div>
                    <div className="break-all">
                      <span className="text-muted-foreground">APPS_SCRIPT_URL:</span>{' '}
                      <span className="text-primary">{GOOGLE_APPS_SCRIPT_URL}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/customer-portal')}
              className="w-full"
            >
              Customer Portal →
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/admin-portal')}
              className="w-full"
            >
              Admin Dashboard →
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`, '_blank')}
              className="w-full"
            >
              Open Google Sheet →
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}