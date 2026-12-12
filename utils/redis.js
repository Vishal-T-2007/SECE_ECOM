import { createClient } from 'redis';

const express = require('express')
const app = express()
app.use(express.json())
const port  = 3000


const client = createClient();
client.on('error', err => console.log('Redis Client Error', err));

app.post('/api/addtodo',async(req,res)=>
{
    await client.set('name',req.body.name)
    res.json("msg : 'Todo Created")
}
)

app.get('/api/gettodo',async(req,res)=>{
    let value  = await client.get('name')
    res.json(value)
})

app.listen(port,()=>
{
    console.log("Test Server is running")
})


async function useredis()
{
    await client.connect();

await client.set('bike:1', 'Process 134');
const value = await client.get('bike:1');
console.log(value);

}
useredis()
