const user = {
    id : 1,
    name : "Abdul Samad",
    salary : 55000,
    email : function(){
        document.write("Abdul Samad");
    }
}


user.email();

console.log(user);
document.write(user.id);
document.write(user.name);

user.email();
