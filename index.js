import express from 'express';
const app = express();
app.get('/',(req,res)=>res.send('Hello'));
app.get('/books',(req,res) => {
  res.json([{id: 1, title:'Clean code'}]);
});
app.get('/health',(req,res)=>{
  res.json([{status:'OK'}]);
})
app.listen(3000,()=>console.log('Server running on port 3000'));
