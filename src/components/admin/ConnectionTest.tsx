import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { fetchAdmins, fetchCustomers, fetchProducts, fetchOrders, fetchDeliveryPartners, submitToSheet } from '../../lib/googleSheets';
import { SHEET_ID, GOOGLE_APPS_SCRIPT_URL } from '../../lib/constants';
import { CheckCircle, XCircle, Loader2, AlertCircle } from 'lucide-react';

export function ConnectionTest() {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<any>({});

  const runAllTests = async () => {
    setTesting(true);
    const testResults: any = {};

    // Test 1: Check Sheet ID
    testResults.sheetId = {
      value: SHEET_ID,
      status: SHEET_ID && SHEET_ID !== '' ? 'success' : 'error',
      message: SHEET_ID ? 'Sheet ID configured' : 'Sheet ID missing!'
    };

    // Test 2: Check Apps Script URL
    testResults.appsScriptUrl = {
      value: GOOGLE_APPS_SCRIPT_URL,
      status: GOOGLE_APPS_SCRIPT_URL && GOOGLE_APPS_SCRIPT_URL.includes('script.google.com') ? 'success' : 'error',
      message: GOOGLE_APPS_SCRIPT_URL.includes('script.google.com') ? 'Apps Script URL configured' : 'Invalid Apps Script URL!'
    };

    // Test 3: Test Apps Script Endpoint
    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL);
      const data = await response.json();
      testResults.appsScriptEndpoint = {
        status: data.success === true || data.status === 'success' ? 'success' : 'error',
        message: data.message || 'Connected',
        data: data
      };
    } catch (error: any) {
      testResults.appsScriptEndpoint = {
        status: 'error',
        message: 'Cannot reach Apps Script: ' + error.message,
        details: error.toString(),
        fix: 'Check /🔧_TROUBLESHOOTING_APPS_SCRIPT_CONNECTION.md for solutions'
      };
    }

    // Test 4: Test Fetch Admins
    try {
      const admins = await fetchAdmins();
      testResults.fetchAdmins = {
        status: admins.length > 0 ? 'success' : 'warning',
        message: `Found ${admins.length} admin(s)`,
        data: admins
      };
    } catch (error: any) {
      testResults.fetchAdmins = {
        status: 'error',
        message: 'Failed to fetch admins: ' + error.message
      };
    }

    // Test 5: Test Fetch Customers
    try {
      const customers = await fetchCustomers();
      testResults.fetchCustomers = {
        status: 'success',
        message: `Found ${customers.length} customer(s)`,
        count: customers.length
      };
    } catch (error: any) {
      testResults.fetchCustomers = {
        status: 'error',
        message: 'Failed to fetch customers: ' + error.message
      };
    }

    // Test 6: Test Fetch Products
    try {
      const products = await fetchProducts();
      testResults.fetchProducts = {
        status: 'success',
        message: `Found ${products.length} product(s)`,
        count: products.length
      };
    } catch (error: any) {
      testResults.fetchProducts = {
        status: 'error',
        message: 'Failed to fetch products: ' + error.message
      };
    }

    // Test 7: Test Fetch Orders
    try {
      const orders = await fetchOrders();
      testResults.fetchOrders = {
        status: 'success',
        message: `Found ${orders.length} order(s)`,
        count: orders.length
      };
    } catch (error: any) {
      testResults.fetchOrders = {
        status: 'error',
        message: 'Failed to fetch orders: ' + error.message
      };
    }

    // Test 8: Test Fetch Delivery Partners
    try {
      const partners = await fetchDeliveryPartners();
      testResults.fetchDeliveryPartners = {
        status: 'success',
        message: `Found ${partners.length} delivery partner(s)`,
        count: partners.length
      };
    } catch (error: any) {
      testResults.fetchDeliveryPartners = {
        status: 'error',
        message: 'Failed to fetch delivery partners: ' + error.message
      };
    }

    setResults(testResults);
    setTesting(false);
  };

  const testWrite = async () => {
    setTesting(true);
    try {
      const testAdmin = {
        id: `TEST-${Date.now()}`,
        name: 'Test Admin',
        username: 'testadmin',
        password: 'test123',
        mobile: '9999999999',
        email: 'test@test.com',
        createdAt: new Date().toISOString()
      };

      await submitToSheet('Admins', testAdmin);
      
      setResults({
        ...results,
        writeTest: {
          status: 'success',
          message: 'Successfully wrote test admin to Google Sheets! Check your Admins sheet.',
          data: testAdmin
        }
      });
    } catch (error: any) {
      setResults({
        ...results,
        writeTest: {
          status: 'error',
          message: 'Failed to write: ' + error.message
        }
      });
    }
    setTesting(false);
  };

  const testDelete = async () => {
    setTesting(true);
    try {
      // First, add a test product
      const testProduct = {
        id: `TEST-DELETE-${Date.now()}`,
        name: 'Test Delete Product',
        price: 99,
        unit: '100g',
        category: 'Test',
        image: 'https://example.com/test.jpg',
        stock: 10
      };

      // Add product via Apps Script
      const addResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'addProduct',
          ...testProduct
        }),
      });

      console.log('✅ Test product added:', testProduct.id);
      
      // Wait 2 seconds
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Try to delete it
      const deletePayload = {
        action: 'delete',
        sheetName: 'Products',
        id: testProduct.id,
      };
      
      console.log('🗑️ Attempting to delete:', deletePayload);
      
      const deleteResponse = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(deletePayload),
      });
      
      console.log('✅ Delete request sent');
      
      // Wait another 2 seconds
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Verify deletion by fetching products
      const products = await fetchProducts();
      const stillExists = products.some(p => p.id === testProduct.id);
      
      setResults({
        ...results,
        deleteTest: {
          status: stillExists ? 'error' : 'success',
          message: stillExists 
            ? `❌ DELETE FAILED! Test product still exists. Check Apps Script deployment.` 
            : `✅ DELETE WORKS! Test product was successfully deleted from Google Sheets.`,
          details: {
            testProductId: testProduct.id,
            stillExists: stillExists,
            totalProducts: products.length,
            instruction: stillExists 
              ? 'See /🚨_FIX_DELETE_NOT_WORKING.md for complete fix instructions'
              : 'Delete function is working correctly!'
          }
        }
      });
    } catch (error: any) {
      setResults({
        ...results,
        deleteTest: {
          status: 'error',
          message: 'Delete test failed: ' + error.message
        }
      });
    }
    setTesting(false);
  };

  const getStatusIcon = (status: string) => {
    if (status === 'success') return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (status === 'warning') return <AlertCircle className="h-5 w-5 text-yellow-600" />;
    return <XCircle className="h-5 w-5 text-red-600" />;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🔧 Google Sheets Connection Test</CardTitle>
          <CardDescription>
            Diagnose connection issues with your HME's Berrysland Database
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={runAllTests} disabled={testing}>
              {testing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                'Run All Tests'
              )}
            </Button>
            <Button onClick={testWrite} disabled={testing} variant="outline">
              Test Write (Add Test Admin)
            </Button>
            <Button onClick={testDelete} disabled={testing} variant="outline">
              Test Delete (Delete Test Product)
            </Button>
          </div>

          {Object.keys(results).length > 0 && (
            <div className="space-y-3 mt-6">
              <h4 className="font-semibold">Test Results:</h4>
              
              {results.sheetId && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.sheetId.status)}
                  <div className="flex-1">
                    <div className="font-medium">Sheet ID</div>
                    <div className="text-sm text-muted-foreground">{results.sheetId.message}</div>
                    <div className="text-xs text-gray-500 mt-1 font-mono break-all">{results.sheetId.value}</div>
                  </div>
                </div>
              )}

              {results.appsScriptUrl && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.appsScriptUrl.status)}
                  <div className="flex-1">
                    <div className="font-medium">Apps Script URL</div>
                    <div className="text-sm text-muted-foreground">{results.appsScriptUrl.message}</div>
                    <div className="text-xs text-gray-500 mt-1 font-mono break-all">{results.appsScriptUrl.value}</div>
                  </div>
                </div>
              )}

              {results.appsScriptEndpoint && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.appsScriptEndpoint.status)}
                  <div className="flex-1">
                    <div className="font-medium">Apps Script Endpoint</div>
                    <div className="text-sm text-muted-foreground">{results.appsScriptEndpoint.message}</div>
                    {results.appsScriptEndpoint.details && (
                      <div className="text-xs text-gray-500 mt-1 font-mono break-all">
                        {results.appsScriptEndpoint.details}
                      </div>
                    )}
                    {results.appsScriptEndpoint.fix && (
                      <div className="text-xs text-gray-500 mt-1 font-mono break-all">
                        {results.appsScriptEndpoint.fix}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {results.fetchAdmins && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.fetchAdmins.status)}
                  <div className="flex-1">
                    <div className="font-medium">Fetch Admins Sheet</div>
                    <div className="text-sm text-muted-foreground">{results.fetchAdmins.message}</div>
                    {results.fetchAdmins.data && results.fetchAdmins.data.length > 0 && (
                      <pre className="text-xs bg-white p-2 mt-2 rounded overflow-auto max-h-32">
                        {JSON.stringify(results.fetchAdmins.data, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              )}

              {results.fetchCustomers && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.fetchCustomers.status)}
                  <div className="flex-1">
                    <div className="font-medium">Fetch Customers Sheet</div>
                    <div className="text-sm text-muted-foreground">{results.fetchCustomers.message}</div>
                  </div>
                </div>
              )}

              {results.fetchProducts && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.fetchProducts.status)}
                  <div className="flex-1">
                    <div className="font-medium">Fetch Products Sheet</div>
                    <div className="text-sm text-muted-foreground">{results.fetchProducts.message}</div>
                  </div>
                </div>
              )}

              {results.fetchOrders && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.fetchOrders.status)}
                  <div className="flex-1">
                    <div className="font-medium">Fetch Orders Sheet</div>
                    <div className="text-sm text-muted-foreground">{results.fetchOrders.message}</div>
                  </div>
                </div>
              )}

              {results.fetchDeliveryPartners && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.fetchDeliveryPartners.status)}
                  <div className="flex-1">
                    <div className="font-medium">Fetch DeliveryPartners Sheet</div>
                    <div className="text-sm text-muted-foreground">{results.fetchDeliveryPartners.message}</div>
                  </div>
                </div>
              )}

              {results.writeTest && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.writeTest.status)}
                  <div className="flex-1">
                    <div className="font-medium">Write Test</div>
                    <div className="text-sm text-muted-foreground">{results.writeTest.message}</div>
                  </div>
                </div>
              )}

              {results.deleteTest && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded">
                  {getStatusIcon(results.deleteTest.status)}
                  <div className="flex-1">
                    <div className="font-medium">Delete Test</div>
                    <div className="text-sm text-muted-foreground">{results.deleteTest.message}</div>
                    {results.deleteTest.details && (
                      <div className="text-xs text-gray-500 mt-1 font-mono break-all">
                        {JSON.stringify(results.deleteTest.details, null, 2)}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Quick Fixes</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2 text-blue-800">
          <p><strong>If Admins fetch fails:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Check "Admins" sheet exists (exact spelling, capital A)</li>
            <li>Verify headers: ID, Name, Username, Password, Mobile, Email, Created At</li>
            <li>Add at least one admin row</li>
            <li>Make sure sheet is public (Anyone with link can view)</li>
          </ul>
          
          <p className="mt-4"><strong>If Apps Script fails:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Redeploy Apps Script as Web App</li>
            <li>Update URL in /lib/constants.ts</li>
            <li>Test URL directly in browser</li>
          </ul>

          <p className="mt-4"><strong>Direct Sheet URL:</strong></p>
          <a 
            href={`https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline break-all"
          >
            {`https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`}
          </a>
        </CardContent>
      </Card>

      <Card className="bg-red-50 border-red-200">
        <CardHeader>
          <CardTitle className="text-red-900">⚠️ "Failed to fetch" Error Solution</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-3 text-red-800">
          <p className="font-semibold">90% of connection issues are fixed by redeploying Apps Script:</p>
          
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>Open your Google Sheet</li>
            <li>Click <strong>Extensions → Apps Script</strong></li>
            <li>Click <strong>Deploy → Manage deployments</strong></li>
            <li>Click <strong>✏️ Edit</strong> on your active deployment</li>
            <li>Under "Version", select <strong>New version</strong></li>
            <li>Click <strong>Deploy</strong></li>
            <li>Click <strong>Done</strong></li>
            <li>Come back here and click "Run All Tests"</li>
          </ol>

          <div className="bg-white p-3 rounded mt-3 border border-red-200">
            <p className="font-semibold mb-2">Test Your Apps Script URL Directly:</p>
            <a 
              href={GOOGLE_APPS_SCRIPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline break-all text-xs"
            >
              {GOOGLE_APPS_SCRIPT_URL}
            </a>
            <p className="text-xs mt-2 text-gray-600">
              You should see: <code className="bg-gray-100 px-1 rounded">{"{"}"success":false,"error":"Invalid action"{"}"}</code>
              <br />
              This means the script is working!
            </p>
          </div>

          <p className="text-xs mt-3">
            📖 For detailed troubleshooting, see: <code className="bg-white px-2 py-1 rounded">/🔧_TROUBLESHOOTING_APPS_SCRIPT_CONNECTION.md</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}