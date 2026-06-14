const { MongoMemoryServer } = require('mongodb-memory-server');

async function startDB() {
  console.log('Starting local in-memory MongoDB Server...');
  try {
    const mongoServer = await MongoMemoryServer.create({
      instance: {
        port: 27017,
        dbName: 'maheswari',
        ip: '127.0.0.1'
      }
    });
    const uri = mongoServer.getUri();
    console.log(`✓ Local MongoDB Server started successfully!`);
    console.log(`Connection URI: ${uri}`);
    console.log('Keep this window open to maintain the local database server.');
  } catch (error) {
    console.error('Failed to start local MongoDB Server:', error);
    process.exit(1);
  }
}

startDB();
