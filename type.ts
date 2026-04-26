let value:string|number
value=3231
value = "this is string"
function test(id:string|number){
    console.log("id is :",id)
}
test("Hello ts");
test(4567890)

//intersection - and
//intersection combines multiples type into one
//a value must satisfy all three types
type A ={name:string}
type B ={age:number}
type C = A&B
type Student = {name:string}
type Employee={role:string}
type EmpStu=Student&Employee
let emp : EmpStu={
    name:"test",
    role:"IT"
}
type user ={email:string}
type password={pass:string}
type secureUser=user&password


let name = "Himesh"
let age2 = 20/.,mnb