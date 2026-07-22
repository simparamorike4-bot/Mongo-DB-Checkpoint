const mongoose = require("mongoose");
require("dotenv").config();

const Person = require("./models/person");


mongoose.connect(
  process.env.MONGO_URI,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => {
  console.log("MongoDB connected");
})
.catch(err => {
  console.log(err);
});


const createPerson = () => {

  let person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["pizza", "burger"]
  });


  person.save(function(err, data) {
    if(err) {
      console.log(err);
    } else {
      console.log(data);
    }
  });

};


const createManyPeople = () => {

  const arrayOfPeople = [
    {
      name: "Mary",
      age: 30,
      favoriteFoods: ["burritos", "salad"]
    },
    {
      name: "Alex",
      age: 22,
      favoriteFoods: ["pizza"]
    },
    {
      name: "John",
      age: 40,
      favoriteFoods: ["burritos"]
    }
  ];


  Person.create(arrayOfPeople, function(err, people){
    if(err){
      console.log(err);
    } else {
      console.log(people);
    }
  });

};



const findPeopleByName = (personName) => {

  Person.find(
    {name: personName},
    function(err, data){
      if(err){
        console.log(err);
      } else {
        console.log(data);
      }
    }
  );

};



const findOneByFood = (food) => {

  Person.findOne(
    {favoriteFoods: food},
    function(err, data){
      if(err){
        console.log(err);
      } else {
        console.log(data);
      }
    }
  );

};



const findById = (personId) => {

  Person.findById(
    personId,
    function(err, data){
      if(err){
        console.log(err);
      } else {
        console.log(data);
      }
    }
  );

};



const addFood = (personId) => {

  Person.findById(personId, function(err, person){

    if(err){
      console.log(err);
    }
    else {

      person.favoriteFoods.push("hamburger");

      person.save(function(err, updatedPerson){
        if(err){
          console.log(err);
        }
        else{
          console.log(updatedPerson);
        }
      });

    }

  });

};



const updateAge = (personName) => {

  Person.findOneAndUpdate(
    {name: personName},
    {age:20},
    {new:true},
    function(err, updatedPerson){

      if(err){
        console.log(err);
      }
      else{
        console.log(updatedPerson);
      }

    }
  );

};



const deletePerson = (personId) => {

  Person.findByIdAndRemove(
    personId,
    function(err, removedPerson){

      if(err){
        console.log(err);
      }
      else{
        console.log(removedPerson);
      }

    }
  );

};



const deleteManyPeople = () => {

  Person.remove(
    {name:"Mary"},
    function(err,result){

      if(err){
        console.log(err);
      }
      else{
        console.log(result);
      }

    }
  );

};



const queryChain = () => {

  Person.find({favoriteFoods:"burritos"})
    .sort({name:1})
    .limit(2)
    .select("-age")
    .exec(function(err,data){

      if(err){
        console.log(err);
      }
      else{
        console.log(data);
      }

    });

};



module.exports = {
  createPerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findById,
  addFood,
  updateAge,
  deletePerson,
  deleteManyPeople,
  queryChain
};