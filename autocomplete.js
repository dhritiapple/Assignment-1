let availableKeywords = [
    "Green Bags",
    "Yellow Bags",
    "Pink Bags",
    "Pink Watches",
    "Digital Watches",
    "Manual Watches",
];

const productDatabase = {
    "Green Bags": [
        { id: 1, name: "Classic Green Tote Bag", price: 29.99, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop" },
        { id: 2, name: "Green Canvas Backpack", price: 45.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop" },
        { id: 3, name: "Eco Green Shopping Bag", price: 19.99, image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400&h=400&fit=crop" },
        { id: 4, name: "Green Leather Handbag", price: 89.99, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop" },
    ],
    "Yellow Bags": [
        { id: 5, name: "Sunny Yellow Tote", price: 32.99, image: "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=400&h=400&fit=crop" },
        { id: 6, name: "Yellow Canvas Backpack", price: 42.99, image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop" },
        { id: 7, name: "Bright Yellow Shoulder Bag", price: 55.99, image: "https://images.unsplash.com/photo-1590739225367-e4ab62f696d4?w=400&h=400&fit=crop" },
    ],
    "Pink Bags": [
        { id: 8, name: "Rose Pink Handbag", price: 65.99, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop" },
        { id: 9, name: "Pink Mini Backpack", price: 38.99, image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=400&h=400&fit=crop" },
        { id: 10, name: "Blush Pink Tote Bag", price: 48.99, image: "https://images.unsplash.com/photo-1564422167509-4f3a4f84d01f?w=400&h=400&fit=crop" },
    ],
    "Pink Watches": [
        { id: 19, name: "Rose Pink Digital Watch", price: 89.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" },
        { id: 20, name: "Pink Manual Watch", price: 129.99, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop" },
    ],
    "Digital Watches": [
        { id: 11, name: "Smart Digital Watch Pro", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" },
        { id: 12, name: "Sports Digital Watch", price: 79.99, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop" },
        { id: 13, name: "LED Digital Watch", price: 45.99, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop" },
        { id: 14, name: "Waterproof Digital Watch", price: 89.99, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop" },
    ],
    "Manual Watches": [
        { id: 15, name: "Classic Leather Watch", price: 149.99, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop" },
        { id: 16, name: "Vintage Manual Watch", price: 229.99, image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=400&h=400&fit=crop" },
        { id: 17, name: "Elegant Dress Watch", price: 179.99, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400&h=400&fit=crop" },
        { id: 18, name: "Minimalist Manual Watch", price: 99.99, image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=400&h=400&fit=crop" },
    ],
};

const resultsBox = document.querySelector(".result-box"); 
const inputBox = document.getElementById("input-box");
const searchBtn = document.getElementById("search-btn");
const productsContainer = document.getElementById("products-container");
const productsHeader = document.getElementById("products-header");
const productsGrid = document.getElementById("products-grid");

inputBox.onkeyup = function(){
    let result = [];
    let input = inputBox.value;
    if(input.length){
        result = availableKeywords.filter((keyword)=>{
            return keyword.toLowerCase().includes(input.toLowerCase()); //
        });
        console.log(result);
        
        // here i added inline autocomplete suggestion
        if(result.length > 0 && result[0].toLowerCase().startsWith(input.toLowerCase())) {
            showInlineAutoComplete(input, result[0]);
        } else {
            clearInlineAutoComplete();
        }
    } else {
        clearInlineAutoComplete();
    }
    display(result); 

}

function display(result){ //function to display the suggestions in results box tht match
    const content = result.map((list) =>{
        return "<li onclick=selectInput(this)>" + list + "</li>";
    });

    resultsBox.innerHTML = "<ul>" + content.join('') + "</ul>";
}

function selectInput(list){
    inputBox.value = list.innerHTML;
    resultsBox.innerHTML = '';
    clearInlineAutoComplete();
}

function showInlineAutoComplete(input, suggestion) {
    const shadowInput = document.getElementById("shadow-input");
    if(shadowInput) {
        shadowInput.value = suggestion;
    }
}


function clearInlineAutoComplete() {
    const shadowInput = document.getElementById("shadow-input");
    if(shadowInput) {
        shadowInput.value = '';
    }
}

// Handle Tab or Right Arrow key to accept suggestion
inputBox.addEventListener('keydown', function(e) {
    const shadowInput = document.getElementById("shadow-input");
    if((e.key === 'Tab' || e.key === 'ArrowRight') && shadowInput.value) {
        e.preventDefault();
        inputBox.value = shadowInput.value;
        shadowInput.value = '';
        resultsBox.innerHTML = '';
    }
});

// Search button click handler
searchBtn.addEventListener('click', function() {
    const searchQuery = inputBox.value.trim();
    if(searchQuery) {
        showProducts(searchQuery);
        resultsBox.innerHTML = ''; 
        clearInlineAutoComplete();
    }
});

function showProducts(query) {
    let products = [];
    let categoryName = '';
    
    // Check if query exactly matches a category
    for(let category in productDatabase) {
        if(category.toLowerCase() === query.toLowerCase()) {
            products = productDatabase[category];
            categoryName = category;
            break;
        }
    }
    
    // If no exact match, search for partial matches
    if(products.length === 0) {
        for(let category in productDatabase) {
            if(category.toLowerCase().includes(query.toLowerCase())) {
                products = products.concat(productDatabase[category]);
                categoryName = category;
            }
        }
    }
    
    // Display products
    if(products.length > 0) {
        productsHeader.textContent = `Showing results for "${categoryName || query}"`;
        
        const productCards = products.map(product => {
            return `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">₹${product.price.toFixed(2)}</div>
                    </div>
                </div>
            `;
        }).join('');
        
        productsGrid.innerHTML = productCards;
        productsContainer.classList.remove('hidden');
        
    } else {
        productsHeader.textContent = `No products found for "${query}"`;
        productsGrid.innerHTML = '<div class="no-products">Try searching for Bags or Watches</div>';
        productsContainer.classList.remove('hidden');
    }
}