const mongoose = require('mongoose');
require('dotenv').config();

const Item = require('./models/Item');

async function createItemsCollection() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 10,
      minPoolSize: 5,
    });
    console.log('✅ Connected to MongoDB');

    // Sample items to insert
    const sampleItems = [
      {
        name: 'Laptop',
        description: 'High-performance gaming laptop',
        price: 1500
      },
      {
        name: 'Headphones',
        description: 'Wireless noise-cancelling headphones',
        price: 299
      },
      {
        name: 'Mouse',
        description: 'Ergonomic wireless mouse',
        price: 50
      }
    ];

    // Insert sample items
    const result = await Item.insertMany(sampleItems);
    console.log(`✅ Created ${result.length} items in "Lab test" database`);
    
    // Show all items
    const items = await Item.find();
    console.log('\n📦 Items in collection:');
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} - $${item.price}`);
    });

    await mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

createItemsCollection();
