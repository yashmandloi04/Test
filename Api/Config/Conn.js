require('mongoose')
.connect("mongodb+srv://mandloiyash04official1_db_user:5w1s3E2jQoHryDpv@cluster0.lvs716k.mongodb.net/")
.then(()=>{
  console.log("DB Connected");
})
.catch(()=>{
  console.log("DB Not Connected");
})