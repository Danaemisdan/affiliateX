
// Simulate Geolocation for local development/demo
export function getGeoData(ip: string) {
    // In a real app, use MaxMind or request.geo (Vercel)
    // For demo/localhost, we return random realistic data to populate the charts

    const locations = [
        { country: "United States", countryCode: "US", region: "California", city: "Los Angeles" },
        { country: "United States", countryCode: "US", region: "New York", city: "New York" },
        { country: "United Kingdom", countryCode: "GB", region: "England", city: "London" },
        { country: "Canada", countryCode: "CA", region: "Ontario", city: "Toronto" },
        { country: "Germany", countryCode: "DE", region: "Berlin", city: "Berlin" },
        { country: "India", countryCode: "IN", region: "Maharashtra", city: "Mumbai" },
        { country: "Australia", countryCode: "AU", region: "New South Wales", city: "Sydney" },
    ];

    return locations[Math.floor(Math.random() * locations.length)];
}
