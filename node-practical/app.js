function greetMe(name, callback){
    setTimeout(()=>{
        callback(null,"Good afternoon "+name)
    }, 3000);
}

greetMe("David", (error, message)=>{
    if(error){
        console.log(error)
    }
    console.log(message)
})

console.log("I am free to handle this before David")