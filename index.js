const express = require("express");
const dbConfig = require("./database/db.config");
const elementsModel = require("./model(collection)/elements.model");
const app = express();
const port = 3000;


app.use(express.json());   // middleware to handle the req.body

// db connect
dbConfig();
//send data from frontend to backend (create/write) 

app.post("/createElements", async (req, res) => {
    // console.log(req.body); //req.body = frontend aka postman's body's data
    // res.send(req.body) // server's response in postman's server
    try {
        let { moleculeName, atomicNumber, groupType } = req.body;

        // here we can't change the names, the name we set at schema file, the same name we've to give here as well
        let createElements = new elementsModel({ // this is the model aka the collection
            moleculeName, atomicNumber, groupType
        })

        await createElements.save(); // we created the model, now we have to save the data as well so that our data can be stored in our database 

        return res.status(200).json({ status: true, message: "Element created successfully", data: createElements })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Issues" })

    }
})

// get data from backend to browser(Read)

app.get("/getelements", async (req, res) => {
    try {
        let allElemnets = await elementsModel.find({}) // can find specific items here as well by metioning their key-pairs
        return res.status(200).json({ detected: true, message: "all elements found", data: allElemnets })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message:error.message || "Internal Server Issues" })

    }
})

// update data
app.patch("/update/:id", async(req,res)=>{
    try {
        let {id} = req.params;
        let updateElement = await elementsModel.findOneAndUpdate({_id : id},
            req.body,     // can update anything and every field, that's why directly mentioned req.body, no need to destructuring
            {new : true}  // gives reference of the updated data   
        );
        return res.status(200).json({status : true, message : "Element updated" , data : updateElement})
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Issues" })
    }
})


//delete data 

app.delete("/delete/:id", async (req, res) => {    //dynamic route
    try {
        let { id } = req.params;   // here dynamic route's id is stored in req.params since it's a query,object destructuring 
        let deleteElement = await elementsModel.findOneAndDelete({ _id: id })
      return   res.status(200).json({message : "element deleted", data : deleteElement})
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Issues" })

    }
})




app.listen(port, () => {
    console.log(`server is running at port ${port}`);

})


