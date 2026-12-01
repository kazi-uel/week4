const mongoose = require('mongoose');
const MONGO_URI ='mongodb+srv://kaziaritro:1404@assessmentdb.vbrplyo.mongodb.net/';
// Define the schema
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number
});

// Create the model and collection reference
const Person = mongoose.model(
    "Person",
    PersonSchema,
    "personCollection"
);


// TASK 1: Insert one document
async function insertOne() {

    const doc1 = new Person({
        name: "NHQ",
        age: 32,
        gender: "Male",
        salary: 1234
    });

    const savedDoc = await doc1.save();

    console.log("One document inserted");
    console.log(savedDoc);
}


// TASK 2: Insert multiple documents
async function insertMany() {

    const manyPersons = [
        {
            name: "SimonNHQ",
            age: 42,
            gender: "Male",
            salary: 3456
        },
        {
            name: "NeeshaNN",
            age: 53,
            gender: "Female",
            salary: 1000
        },
        {
            name: "MaryNHQ",
            age: 27,
            gender: "Female",
            salary: 5402
        },
        {
            name: "MikeNJQ",
            age: 40,
            gender: "Male",
            salary: 4519
        }
    ];

    const result = await Person.insertMany(manyPersons);

    console.log("Many documents inserted");
    console.log(result);
}


// TASK 3: Display up to five documents
async function findAll() {

    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select("name salary age")
        .limit(5);

    console.log("Showing documents:");

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}


// TASK 4: Find females aged 30 or above
async function findFemalesOver30() {

    const givenAge = 30;

    const docs = await Person.find({
        gender: "Female",
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select("name salary age")
        .limit(10);

    console.log(`Females aged ${givenAge} or above:`);

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}


// TASK 5: Count all documents
async function countDocuments() {

    const count = await Person.countDocuments();

    console.log("Total Documents Count:", count);
}


// TASK 6: Delete documents where age is 45 or above
// The manual's example code uses $gte: 45,
// although its written description mentions a different threshold.
async function deleteManyPersons() {

    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });

    console.log("Deleted documents:", result);
}


// TASK 7: Update all female salaries to 5555
async function updateManyPersons() {

    const result = await Person.updateMany(
        { gender: "Female" },
        { $set: { salary: 5555 } }
    );

    console.log("Update successful");
    console.log(result);
}


// MAIN FUNCTION
async function main() {

    try {

        await mongoose.connect(MONGO_URI);

        console.log("Connected to MongoDB");

        await insertOne();

        await insertMany();

        await findAll();

        await findFemalesOver30();

        await countDocuments();

        await deleteManyPersons();

        await updateManyPersons();

    } catch (err) {

        console.error("Error:", err);

    } finally {

        await mongoose.connection.close();

        console.log("Connection closed");
    }
}

main();
