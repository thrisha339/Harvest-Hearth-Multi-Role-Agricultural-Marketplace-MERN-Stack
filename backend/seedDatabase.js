const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { faker } = require('@faker-js/faker');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: String,
});
const produceSchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  quantity: Number,
  price: Number,
  description: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);
const Produce = mongoose.model('Produce', produceSchema);

mongoose.connect('mongodb://localhost:27017/farmtorestaurant', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

(async () => {
  try {
    await User.deleteMany({});
    await Produce.deleteMany({});

    // Create 10 farmers
    const farmers = [];
    for (let i = 0; i < 10; i++) {
      const farmer = new User({
        name: faker.name.fullName(),
        email: faker.internet.email(),
        password: await bcrypt.hash('password123', 10),
        role: 'farmer',
      });
      await farmer.save();
      farmers.push(farmer);
    }

    const produceNames = [
      'Carrots', 'Tomatoes', 'Green Beans', 'Lettuce', 'Potatoes',
      'Onions', 'Cucumbers', 'Bell Peppers', 'Strawberries', 'Apples'
    ];

    for (let i = 0; i < 100; i++) {
      const nameIndex = Math.floor(Math.random() * produceNames.length);
      const farmerIndex = Math.floor(Math.random() * farmers.length);
      const produce = new Produce({
        farmerId: farmers[farmerIndex]._id,
        name: produceNames[nameIndex],
        quantity: faker.datatype.number({ min: 10, max: 500 }),
        price: faker.datatype.number({ min: 1, max: 10, precision: 0.1 }),
        description: faker.lorem.sentence(),
        imageUrl:null,
      });
      await produce.save();
    }

    console.log('Seeded 10 farmers and 100 produce items');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
