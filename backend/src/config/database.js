import mongoose from 'mongoose';

const connectDB = async (uri, dbName) => {
  try {

    const connectionInstance = await mongoose.connect
    ('${process.env.MONGODB_URI}')
    console.log('\n Mongodb connected successfully to', connectionInstance.connection.host);


  
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};
export default connectDB;