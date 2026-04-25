const mongoose = require('mongoose');
require('dotenv').config();

const Item = require('./models/Item');

async function checkDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 10,
      minPoolSize: 5,
    });
    console.log('✅ Connected to MongoDB');

    const items = await Item.find();
    console.log('\n📦 Items in "Lab test" database:');
    console.log('================================');
    
    if (items.length === 0) {
      console.log('No items found. Database is empty.');
    } else {
      console.log(`Total items: ${items.length}\n`);
      items.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name}`);
        console.log(`   Description: ${item.description}`);
        console.log(`   Price: $${item.price}`);
        console.log(`   Created: ${item.createdAt}`);
        console.log('---');
      });
    }

    await mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

checkDatabase();
