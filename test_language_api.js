// Simple test to check if the API service is sending the correct Accept-Language header
async function testLanguageHeader() {
  try {
    // Simulate setting language in localStorage
    localStorage.setItem('language', 'en');
    
    // Import and test the API service
    const { fetchServices } = await import('./services/api.ts');
    
    // Mock fetch to intercept the request
    const originalFetch = window.fetch;
    window.fetch = function(url, options) {
      console.log('API Request:', url);
      console.log('Request Headers:', options.headers);
      return originalFetch.call(this, url, options);
    };
    
    // Try to fetch services
    const services = await fetchServices();
    console.log('Services fetched:', services);
    
    // Restore original fetch
    window.fetch = originalFetch;
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the test
testLanguageHeader();