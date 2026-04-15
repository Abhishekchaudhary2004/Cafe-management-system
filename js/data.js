const menuData = [
    {
        id: 1,
        name: "Caramel Macchiato",
        description: "Espresso, steamed milk, and vanilla syrup, topped with caramel drizzle.",
        price: 5.50,
        category: "hot-coffee",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Classic Espresso",
        description: "A rich, full-bodied shot of our signature roasted espresso.",
        price: 3.00,
        category: "hot-coffee",
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Iced Vanilla Latte",
        description: "Chilled espresso, milk, and vanilla syrup poured over ice.",
        price: 4.75,
        category: "cold-coffee",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Cold Brew",
        description: "Slow-steeped for 20 hours for a super smooth, rich flavor.",
        price: 4.50,
        category: "cold-coffee",
        image: "https://images.unsplash.com/photo-1515442261605-65987783cb6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Matcha Oat Latte",
        description: "Ceremonial grade matcha blended with creamy oat milk and honey.",
        price: 6.00,
        category: "tea",
        image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Chamomile Tea",
        description: "Soothing herbal tea with delicate floral notes.",
        price: 3.50,
        category: "tea",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Classic Croissant",
        description: "Flaky, buttery, and baked to a perfect golden brown.",
        price: 3.75,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1549996647-190b679b33d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Blueberry Muffin",
        description: "Moist muffin bursting with fresh blueberries and topped with streusel.",
        price: 4.00,
        category: "bakery",
        image: "images/blueberry_muffin.png"
    },
    {
        id: 9,
        name: "Mocha Frappuccino",
        description: "Blended iced espresso with rich chocolate syrup, topped with whipped cream.",
        price: 5.50,
        category: "cold-coffee",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75bb8ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Earl Grey Tea",
        description: "A classic black tea blend infused with the flavor of bergamot orange.",
        price: 3.50,
        category: "tea",
        image: "https://images.unsplash.com/photo-1594631252845-a9d18e803a67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Chocolate Chip Cookie",
        description: "Warm, gooey, and packed with dark chocolate chips.",
        price: 2.50,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Cinnamon Roll",
        description: "Soft, fluffy dough rolled with cinnamon sugar and topped with vanilla icing.",
        price: 4.50,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Iced Caramel Macchiato",
        description: "Chilled espresso, milk, and vanilla syrup with caramel drizzle over ice.",
        price: 5.75,
        category: "cold-coffee",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Peppermint Tea",
        description: "Refreshing herbal tea with a bright and clean minty finish.",
        price: 3.25,
        category: "tea",
        image: "https://images.unsplash.com/photo-1576092762791-dd9e2220cad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Double Chocolate Brownie",
        description: "Fudgy, dense chocolate brownie studded with chocolate chunks.",
        price: 4.25,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Flat White",
        description: "Smooth espresso blended with velvety steamed milk.",
        price: 4.50,
        category: "hot-coffee",
        image: "https://images.unsplash.com/photo-1585421514284-efb74c2b694b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Chai Tea Latte",
        description: "Black tea infused with cinnamon, clove and other warming spices.",
        price: 5.00,
        category: "tea",
        image: "https://images.unsplash.com/photo-1556679343-c7301c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Almond Croissant",
        description: "Twice-baked croissant filled with rich almond frangipane.",
        price: 4.50,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Cappuccino",
        description: "Dark, rich espresso lying in wait under a smoothed and stretched layer of thick milk foam.",
        price: 4.25,
        category: "hot-coffee",
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Iced Lemon Pound Cake",
        description: "Citrusy and sweet slice of pound cake topped with a zesty lemon icing.",
        price: 3.50,
        category: "bakery",
        image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];
