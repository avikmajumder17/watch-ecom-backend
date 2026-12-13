const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");

const cors = require("cors");

const app = express();

const homePageRouter = require(`${__dirname}/routes/homeRoutes`);
const aboutPageRouter = require(`${__dirname}/routes/aboutRoutes`);
const productRouter = require(`${__dirname}/routes/productRoutes.js`);
const productCategoryRouter = require(`${__dirname}/routes/productCategoryRoutes.js`);
const blogRouter = require(`${__dirname}/routes/blogRoutes.js`);
const blogTagRouter = require(`${__dirname}/routes/blogTagRoutes.js`);
const blogCategoryRouter = require(`${__dirname}/routes/blogCategoryRoutes.js`);
const userRouter = require(`${__dirname}/routes/userRoutes.js`);


app.use(express.json()); 

if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

app.use(cors({
    origin: "https://watch-ecom-react.netlify.app",
    // origin: "http://localhost:3000",
    credentials: true
}));

const DB = process.env.DATABASE.replace("<DATABASE_PASSWORD>", process.env.DATABASE_PASSWORD);

mongoose
    .connect(DB, {
        dbName: "watch-project"
    })
    .then(() => console.log("Database connection is successful"))
    .catch(err => console.log("Database connection error", err));


app.use("/api/v1/home_page", homePageRouter);
app.use("/api/v1/about_page", aboutPageRouter);

app.use("/api/v1/products", productRouter);
app.use("/api/v1/product_category", productCategoryRouter);
app.use("/api/v1/blogs", blogRouter);
app.use("/api/v1/blog_tags", blogTagRouter);
app.use("/api/v1/blog_categories", blogCategoryRouter);
app.use("/api/v1/users", userRouter);



module.exports = app;