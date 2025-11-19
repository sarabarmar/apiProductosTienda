import express, { Request, Response } from "express"

const app = express();
app.use(express.json());

let products = [
    { id: 1, name: "Laptop", price: 3500, category: "electronics" },
    { id: 2, name: "Keyboard", price: 150, category: "electronics" },
    { id: 3, name: "Shirt", price: 80, category: "clothing" },
    { id: 4, name: "Book", price: 40, category: "books" }
];

app.get("/products", (req: Request, res: Response) => {
    let result = products;
    const { category, minPrice, maxPrice } = req.query;

    if (category) result = result.filter(p => p.category === category);
    if (minPrice) result.filter(p => p.price >= Number(minPrice));
    if (maxPrice) result.filter(p => p.price <= Number(maxPrice));
    res.json(result)
})

app.get("/products/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const product = products.find(p => p.id === id)
    if (!product) return
    res.status(404).json({ error: "Not found" })
    res.json(product)
})

app.post("/products", (req: Request, res: Response) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price,
        category: req.body.category
    }
    products.push(newProduct)
    res.json(newProduct)
})

app.put("/products/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const product = products.find(p => p.id === id)

    if (!product) return

    res.status(404).json({ error: "Not found" })

    if (req.body.name) product.name = req.body.name

    if (req.body.price) product.price = req.body.price

    if (req.body.category) product.category = req.body.category

    res.json(product)
})

app.delete("/products/:id", (req: Request, res: Response) => {
const id  =Number (req.params.id)
products = products.filter(p => p.id ==id )
res.json ({message: "deleted }"})
app.listen(3000, ()=> {
    console.log("Server runnig on port 3000")
})
}) 