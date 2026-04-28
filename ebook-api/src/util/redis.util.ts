import { createClient } from "redis";

const redisClient = createClient({
   url: process.env.REDIS_URL as string
})

redisClient.connect()

.then(()=>console.log("Redis connect"))
.catch((err)=>console.log("Redis connection failed-",err))

export default redisClient