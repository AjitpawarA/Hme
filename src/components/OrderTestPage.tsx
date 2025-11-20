import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Loader2 } from 'lucide-react';
import { submitToSheet } from '../lib/googleSheets';
import { GOOGLE_APPS_SCRIPT_URL } from '../lib/constants';

export function OrderTestPage() {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState('');

  const runTest = async () => {
    setTesting(true);
    setTestResult('');
    
    try {
      // Test 1: Check configuration
      setTestResult(prev => prev + '🔄 Step 1: Checking configuration...\n');
      setTestResult(prev => prev + `   APPS_SCRIPT_URL: ${GOOGLE_APPS_SCRIPT_URL}\n\n`);

      // Test 2: Create a test order
      const testOrder = {
        orderId: `TEST-${Date.now()}`,
        customerId: 'TEST-CUSTOMER',
        customerName: 'Test Customer',
        customerMobile: '9999999999',
        deliveryAddress: 'Test Address, Test City - 123456',
        items: JSON.stringify([
          { id: '1', name: 'Test Product', quantity: 2, sellingPrice: 100 }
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

      // Test 4: Instructions
      if (result) {
        setTestResult(prev => prev + '✅ TEST COMPLETED!\n\n');
        setTestResult(prev => prev + '📋 VERIFICATION STEPS:\n');
        setTestResult(prev => prev + '1. Open your Google Sheet\n');
        setTestResult(prev => prev + '2. Go to "Orders" tab\n');
        setTestResult(prev => prev + '3. Refresh the sheet (F5)\n');
        setTestResult(prev => prev + `4. Look for Order ID: ${testOrder.orderId}\n\n`);
        setTestResult(prev => prev + '⚠️ NOTE: Using no-cors mode\n');
        setTestResult(prev => prev + '   Request was sent successfully!\n');
        setTestResult(prev => prev + '   Check Google Sheet to verify.\n\n');
        setTestResult(prev => prev + '🔍 ALTERNATIVE CHECK:\n');
        setTestResult(prev => prev + '1. Open Apps Script editor\n');
        setTestResult(prev => prev + '2. Click "Executions" (clock icon)\n');
        setTestResult(prev => prev + '3. Look for recent execution\n');
        setTestResult(prev => prev + '4. Check for success/error logs\n');
      } else {
        setTestResult(prev => prev + '❌ TEST FAILED!\n');
        setTestResult(prev => prev + '\n⚠️ Possible Issues:\n');
        setTestResult(prev => prev + '1. Apps Script URL is incorrect\n');
        setTestResult(prev => prev + '2. Apps Script not deployed as web app\n');
        setTestResult(prev => prev + '3. Apps Script permissions not granted\n');
        setTestResult(prev => prev + '4. Check browser console for errors\n');
      }

      // Test 5: Direct test with detailed logging
      setTestResult(prev => prev + '\n🔄 Step 4: Testing direct API call...\n');
      
      try {
        const directPayload = {
          action: 'add',
          sheetName: 'Orders',
          data: testOrder
        };

        console.log('📤 Sending direct request...');
        console.log('Payload:', directPayload);

        await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // Critical for Figma iframe
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(directPayload),
        });

        setTestResult(prev => prev + '   ✅ Direct request sent (no-cors mode)\n');
        setTestResult(prev => prev + '   ℹ️ Response cannot be read due to CORS\n');
        setTestResult(prev => prev + '   ℹ️ Check Google Sheet to verify!\n');
        
      } catch (e: any) {
        setTestResult(prev => prev + `   ❌ Error: ${e.message}\n`);
      }

      setTestResult(prev => prev + '\n=================================\n');
      setTestResult(prev => prev + '🎯 FINAL INSTRUCTIONS:\n');
      setTestResult(prev => prev + '=================================\n');
      setTestResult(prev => prev + '1. Open your Google Sheet in a new tab\n');
      setTestResult(prev => prev + '2. Go to the "Orders" tab\n');
      setTestResult(prev => prev + '3. Refresh (F5) and look for TEST order\n');
      setTestResult(prev => prev + '4. If you see it → ✅ Everything works!\n');
      setTestResult(prev => prev + '5. If not → Check Apps Script Executions\n');
      setTestResult(prev => prev + '\n📊 Apps Script Executions:\n');
      setTestResult(prev => prev + '1. Open Apps Script editor\n');
      setTestResult(prev => prev + '2. Click clock icon (Executions)\n');
      setTestResult(prev => prev + '3. Look for latest execution\n');
      setTestResult(prev => prev + '4. If success → Data is saved!\n');
      setTestResult(prev => prev + '5. If error → See error details\n');

    } catch (error: any) {
      setTestResult(prev => prev + `\n❌ UNEXPECTED ERROR:\n${error.message}\n`);
      setTestResult(prev => prev + `\nStack: ${error.stack}\n`);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🧪 Order Submission Test Tool</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">📋 What This Test Does:</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Verifies Google Apps Script URL configuration</li>
              <li>Creates a test order with sample data</li>
              <li>Submits order to Google Sheets</li>
              <li>Uses no-cors mode (required for Figma iframe)</li>
              <li>Provides verification instructions</li>
            </ul>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-900 mb-2">⚠️ Important Notes:</h3>
            <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
              <li><strong>no-cors mode:</strong> Request is sent but response cannot be read</li>
              <li>This is normal in Figma iframe environment</li>
              <li>Check Google Sheet to verify data was saved</li>
              <li>Or check Apps Script Executions tab for logs</li>
            </ul>
          </div>

          <Button
            onClick={runTest}
            disabled={testing}
            size="lg"
            className="w-full"
          >
            {testing && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {testing ? 'Running Test...' : '🚀 Run Order Submission Test'}
          </Button>

          {testResult && (
            <Card>
              <CardHeader>
                <CardTitle>Test Results</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap font-mono">
                  {testResult}
                </pre>
              </CardContent>
            </Card>
          )}

          <div className="bg-gray-50 border rounded-lg p-4">
            <h3 className="font-semibold mb-2">📚 Quick Reference:</h3>
            <div className="text-sm space-y-2">
              <div>
                <strong>Google Sheet:</strong>
                <a 
                  href={`https://docs.google.com/spreadsheets/d/1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg/edit`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline ml-2"
                >
                  Open in new tab →
                </a>
              </div>
              <div>
                <strong>Apps Script:</strong>
                <a 
                  href={`https://script.google.com/home`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline ml-2"
                >
                  Open Apps Script →
                </a>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
