
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory Data Store
let products = [
    { id: 1, name: 'Scientific Calculator fx-991EX', description: 'Barely used. Great for engineering students.', price: '₹50/week', category: 'Electronics', owner: 'Senior John', image: 'https://images.unsplash.com/photo-1574607383476-f517f260d30b?auto=format&fit=crop&q=80&w=500' },
    { id: 2, name: 'Engineering Drawing Board', description: 'Imperical size drawing board with drafter included.', price: '₹100/month', category: 'Stationery', owner: 'Alice M.', image: 'https://isomarsshop.in/cdn/shop/products/DBA-1.jpg?crop=center&height=1200&v=1645274595&width=1200' },
    { id: 3, name: 'Introduction to Algorithms', description: 'Third edition book by Thomas H. Cormen. Essential for data structures.', price: '₹150/semester', category: 'Books', owner: 'Rahul K.', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500' },
    { id: 4, name: 'Acoustic Guitar', description: 'Yamaha F310, great for beginners. Includes bag and picks.', price: '₹400/month', category: 'Other', owner: 'Music Club', image: 'https://yamahamusicstore.in/products-images/thumb-image/VJK5710.jpg?v=1773895283' },
    { id: 5, name: 'White Lab Coat (Medium)', description: 'Clean and washed cotton lab coat for chemistry practicals.', price: '₹150 (Sell)', category: 'Other', owner: 'Priya', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=500' },
    { id: 6, name: 'LED Study Lamp', description: 'Rechargeable LED desk lamp with 3 brightness levels.', price: '₹80/week', category: 'Electronics', owner: 'Hostel A', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=500' },
    { id: 7, name: 'Basketball (Size 7)', description: 'Spalding indoor/outdoor basketball. Good grip.', price: '₹50/week', category: 'Other', owner: 'Sports Team', image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=500' },
    { id: 8, name: 'MacBook Pro Charger', description: 'Type-C 61W Power Adapter. Original Apple.', price: '₹100/week', category: 'Electronics', owner: 'Arjun', image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=500' }
];

// API Routes
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/products', (req, res) => {
    const newProduct = {
        id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
        ...req.body
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Fallback route for SPA (if we had complex routing) or just home.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
