const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// MiddleWare:
app.use(cors());
app.use(express.json())


const foods = [
  { id: 1, name: "Pizza", type: "Fast Food", origin: "Italy" },
  { id: 2, name: "Sushi", type: "Seafood", origin: "Japan" },
  { id: 3, name: "Biryani", type: "Rice Dish", origin: "Bangladesh" }
];




app.get("/", (req, res) => {
  res.send('Food Management Server')
})
app.get("/foods", (req, res) => {
  res.send(foods)
})

app.post('/foods', (req, res) => {
  console.log('after data')
  console.log(req.body)
  const newFood = req.body;
  newFood.id = foods.length + 1;
  foods.push(newFood)
  res.send(newFood);
})



app.listen(port, () => {
  console.log(`Food Management ${port}`)
})