const express = require('express');
const app=express();

const ordersRouter=require('./routers/routes');
const usersRouter = require('./routers/users');
//integrated router
app.use('/orders',ordersRouter);
app.use('/Users',usersRouter);

const port=7000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})