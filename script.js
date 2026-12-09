const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");

// Function to fetch restaurant details
async function loadRestaurants() {
    try {
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        const restaurants = await response.json();

        // Clear previous restaurant details
        restaurantList.innerHTML = "<h2>Restaurant Details</h2>";

        // Display each restaurant
        restaurants.forEach(function(restaurant) {
            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p><strong>Category:</strong> ${restaurant.category}</p>
                <p><strong>Location:</strong> ${restaurant.location}</p>
            `;

            restaurantList.appendChild(div);
        });

    } catch (error) {
        restaurantList.innerHTML =
            '<p class="error">Error: Unable to load restaurant details.</p>';

        console.log(error);
    }
}

// Load restaurants when button is clicked
loadBtn.addEventListener("click", loadRestaurants);
