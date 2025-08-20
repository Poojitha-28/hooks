let name={
    firstname:"Akshay",
    lastname:"Poojitha"
}
let printfullname=function(hometown,state)
{
    // console.log(this.firstname);
}
let printMyName= printfullname.MyBind(name);

Function.prototype.MyBind = function(...args)
{
    let obj=this;
    return function()
    {
      obj.call(args[0]);
    }
}
//call
printfullname.call(name,"test");
//apply
printfullname.apply(name,["test"]);

let multiply=function(x,y)
{
    console.log(x*y);
}
let multiplyByTwo=multiply.bind(this,2);

let multiply1=function(x)
{
    return function(y)
    {
        console.log(x*y);
    }
}
//bind
