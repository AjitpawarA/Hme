import { useState } from 'react';
import { Button } from './ui/button';
import { GOOGLE_APPS_SCRIPT_URL } from '../lib/constants';
import { submitToSheet } from '../lib/googleSheets';

export function DiagnosticPanel() {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    console.log(message);
  };

  const testGetRequest = async () => {
    addResult('🧪 Testing GET request...');
    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL);
      addResult(`✅ GET Status: ${response.status}`);
      const data = await response.json();
      addResult(`✅ GET Response: ${JSON.stringify(data)}`);
    } catch (error) {
      addResult(`❌ GET Error: ${error}`);
    }
  };

  const testPostRequest = async () => {
    addResult('🧪 Testing POST request with no-cors mode...');
    try {
      const payload = {
        action: 'getAll',
        sheetName: 'Orders'
      };
      
      addResult(`📤 Sending: ${JSON.stringify(payload)}`);
      
      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Figma iframe
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      addResult(`✅ POST request sent (no-cors mode)`);
      addResult(`ℹ️ Response cannot be read due to CORS restrictions`);
      addResult(`ℹ️ This is normal - check Google Sheet or Apps Script Executions`);
      
    } catch (error: any) {
      addResult(`❌ POST Error: ${error.message}`);
      addResult(`❌ Error Type: ${error.name}`);
      addResult(`❌ Full Error: ${JSON.stringify(error)}`);
    }
  };

  const testOrderSubmission = async () => {
    addResult('🧪 Testing order submission...');
    try {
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

      addResult(`📤 TEST ORDER SUBMISSION:`);
      addResult(`Order: ${JSON.stringify(testOrder, null, 2)}`);

      const success = await submitToSheet('Orders', testOrder);
      
      if (success) {
        addResult('✅ Order submitted successfully!');
      } else {
        addResult('❌ Order submission failed');
      }
    } catch (error: any) {
      addResult(`❌ Test Error: ${error.message}`);
    }
  };

  const testXMLHttpRequest = async () => {
    addResult('🧪 Testing with XMLHttpRequest (alternative method)...');
    
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', GOOGLE_APPS_SCRIPT_URL, true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      
      xhr.onload = function() {
        addResult(`✅ XMLHttpRequest Status: ${xhr.status}`);
        addResult(`✅ XMLHttpRequest Response: ${xhr.responseText.substring(0, 200)}...`);
        resolve(true);
      };
      
      xhr.onerror = function() {
        addResult(`❌ XMLHttpRequest Error: ${xhr.status} - ${xhr.statusText}`);
        resolve(false);
      };
      
      const payload = JSON.stringify({
        action: 'getAll',
        sheetName: 'Orders'
      });
      
      addResult(`📤 XMLHttpRequest Sending: ${payload}`);
      xhr.send(payload);
    });
  };

  const runAllTests = async () => {
    setIsLoading(true);
    setTestResults([]);
    
    addResult('🚀 Starting comprehensive diagnostics...');
    addResult(`📍 URL: ${GOOGLE_APPS_SCRIPT_URL}`);
    addResult('');
    
    await testGetRequest();
    addResult('');
    
    await testPostRequest();
    addResult('');
    
    await testXMLHttpRequest();
    addResult('');
    
    await testOrderSubmission();
    
    addResult('');
    addResult('✅ All tests completed!');
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white border-2 border-pink-500 rounded-lg shadow-xl p-4 max-w-2xl max-h-96 overflow-auto z-50">
      <h3 className="text-lg mb-2">🔧 Google Sheets Diagnostics</h3>
      
      <div className="flex gap-2 mb-4 flex-wrap">
        <Button onClick={runAllTests} disabled={isLoading} size="sm">
          {isLoading ? '⏳ Running...' : '🚀 Run All Tests'}
        </Button>
        <Button onClick={testGetRequest} disabled={isLoading} size="sm" variant="outline">
          Test GET
        </Button>
        <Button onClick={testPostRequest} disabled={isLoading} size="sm" variant="outline">
          Test POST
        </Button>
        <Button onClick={testXMLHttpRequest} disabled={isLoading} size="sm" variant="outline">
          Test XHR
        </Button>
        <Button onClick={testOrderSubmission} disabled={isLoading} size="sm" variant="outline">
          Test Order
        </Button>
        <Button onClick={() => setTestResults([])} size="sm" variant="outline">
          Clear
        </Button>
      </div>

      <div className="bg-gray-50 p-3 rounded text-xs font-mono max-h-64 overflow-auto">
        {testResults.length === 0 ? (
          <p className="text-gray-400">Click "Run All Tests" to start diagnostics...</p>
        ) : (
          testResults.map((result, i) => (
            <div key={i} className="mb-1">
              {result}
            </div>
          ))
        )}
      </div>
    </div>
  );
}