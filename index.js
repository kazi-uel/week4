// CN5006 Week 4
const mongoose = require('mongoose');
const MONGO_URI ='mongodb+srv://kaziaritro:1404@assessmentdb.vbrplyo.mongodb.net/';


const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    city: String
});

// Create Model using the existing collection
const Person = mongoose.model(
    "Person",
    PersonSchema,
    "personCollection"
);


async function addCityValues() {

    const cities = [
        {
            name: "NHQ",
            age: 32,
            gender: "Male",
            salary: 1234,
            city: "London"
        },
        {
            name: "SimonNHQ",
            age: 42,
            gender: "Male",
            salary: 3456,
            city: "Manchester"
        },
        {
            name: "MaryNHQ",
            age: 27,
            gender: "Female",
            salary: 5402,
            city: "Birmingham"
        }
    ];

    for (const person of cities) {

        await Person.updateOne(
            { name: person.name },
            {
                $set: { city: person.city },
                $setOnInsert: {
                    age: person.age,
                    gender: person.gender,
                    salary: person.salary
                }
            },
            { upsert: true }
        );

    }

    console.log("City values added successfully");
}


// 3. Create a query to find people from a specific city

async function findPeopleByCity() {

    const selectedCity = "London";

    const docs = await Person.find({
        city: selectedCity
    }).select("name age gender salary city");

    console.log("People from " + selectedCity + ":");

    docs.forEach(doc => {
        console.log(doc);
    });
}


// Main Function

async function main() {

    try {

        await mongoose.connect(MONGO_URI);

        console.log("Connected to MongoDB");

        await addCityValues();

        await findPeopleByCity();

    } catch (err) {

        console.error("Error:", err);

    } finally {

        await mongoose.connection.close();

        console.log("Connection closed");

    }
}

main();
