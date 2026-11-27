import express from 'express';
const app = express();
app.get('/',(req,res)=>res.send('Hello'));

app.get('/books',(req,res) => {
  res.status(200).json([{id: 1, title:'Clean code'}]);
});
app.get('/health',(req,res)=>{
  res.json([{status:'OK'}]);
});
app.use((req,res)=>{
  res.status(404).json({error:'Route not found'});
});

app.listen(3000,()=>console.log('Server running on port 3000'));
