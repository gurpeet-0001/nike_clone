import mongoose from "mongoose"
const connectDB = async () => {

    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`CONNECTION CREATED AT ${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log(error);
        
    }
}
export default connectDB;