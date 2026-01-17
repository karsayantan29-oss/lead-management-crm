const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const faker = require('faker');
const Lead = require('./models/Lead');
const User = require('./models/User');

// Load environment variables
dotenv.config();

const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const sources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Trade Show', 'Partner'];
const statuses = ['Active', 'Inactive'];

const generateLeads = (count) => {
  const leads = [];
  
  for (let i = 0; i < count; i++) {
    const stage = faker.random.arrayElement(stages);
    const createdDate = faker.date.between('2023-01-01', new Date());
    
    leads.push({
      name: faker.name.findName(),
      email: faker.internet.email().toLowerCase(),
      phone: faker.phone.phoneNumber(),
      company: faker.company.companyName(),
      position: faker.name.jobTitle(),
      stage: stage,
      source: faker.random.arrayElement(sources),
      status: faker.random.arrayElement(statuses),
      value: stage === 'Won' 
        ? faker.datatype.number({ min: 5000, max: 100000 })
        : faker.datatype.number({ min: 1000, max: 50000 }),
      lastContactDate: faker.date.between(createdDate, new Date()),
      notes: faker.lorem.sentence(),
      createdAt: createdDate,
      updatedAt: faker.date.between(createdDate, new Date())
    });
  }
  
  return leads;
};

const seedDatabase = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Lead.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Existing data cleared');

    // Create default user
    console.log('👤 Creating default user...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin'
    });
    console.log('✅ Default user created (username: admin, password: admin123)');

    // Generate and insert leads
    console.log('📊 Generating leads...');
    const leadCount = 750; // Generate 750 leads
    const leads = generateLeads(leadCount);
    
    console.log(`💾 Inserting ${leadCount} leads into database...`);
    await Lead.insertMany(leads);
    console.log(`✅ ${leadCount} leads inserted successfully`);

    // Display statistics
    const totalLeads = await Lead.countDocuments();
    const wonLeads = await Lead.countDocuments({ stage: 'Won' });
    const activeLeads = await Lead.countDocuments({ status: 'Active' });
    
    console.log('\n📈 Database Statistics:');
    console.log(`   Total Leads: ${totalLeads}`);
    console.log(`   Won Leads: ${wonLeads}`);
    console.log(`   Active Leads: ${activeLeads}`);
    console.log('\n✨ Database seeded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
