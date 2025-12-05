// Test script to verify frontend can fetch data from backend
async function testIntegration() {
    try {
        console.log('Testing frontend to backend integration...');
        
        // Test fetching services
        const servicesResponse = await fetch('http://localhost:8000/api/services/');
        if (!servicesResponse.ok) {
            throw new Error(`HTTP error! status: ${servicesResponse.status}`);
        }
        const services = await servicesResponse.json();
        console.log(`✓ Successfully fetched ${services.length} services from backend`);
        
        // Test fetching featured services
        const featuredResponse = await fetch('http://localhost:8000/api/services/featured/');
        if (!featuredResponse.ok) {
            throw new Error(`HTTP error! status: ${featuredResponse.status}`);
        }
        const featured = await featuredResponse.json();
        console.log(`✓ Successfully fetched ${featured.length} featured services from backend`);
        
        // Test fetching a specific service
        if (services.length > 0) {
            const serviceId = services[0].id;
            const serviceResponse = await fetch(`http://localhost:8000/api/services/${serviceId}/`);
            if (!serviceResponse.ok) {
                throw new Error(`HTTP error! status: ${serviceResponse.status}`);
            }
            const service = await serviceResponse.json();
            console.log(`✓ Successfully fetched service "${service.title}" from backend`);
        }
        
        console.log('✅ All integration tests passed!');
        return true;
    } catch (error) {
        console.error('❌ Integration test failed:', error);
        return false;
    }
}

// Run the test
testIntegration();