//Q1

// const transactions = [
//   { user: "A", amount: 100 },
//   { user: "B", amount: 200 },
//   { user: "A", amount: 50 }
// ];

// const result = transactions.reduce((acc, curr) => {
//   acc[curr.user] = (acc[curr.user] || 0) + curr.amount;
//   return acc;
// }, {});
// console.log(result);

//Q2
// const transactions =[
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" }
// ]

// const result = transactions.reduce((acc, curr) => {
// acc[curr.id] = curr.name;
// return acc;
// }, {});
// console.log(result);

//Q3
// const jsonObject ={ a: 0, b: null, c: "hello", d: undefined, e: 5 }
// const cleanedObj = Object.fromEntries(
//   Object.entries(jsonObject).filter(([key, value]) => Boolean(value))
// );
// console.log(cleanedObj);

// let obj = {a: 0, b: null, c: "hello", d: undefined, e: 5 }
// let res = {}
// for( let key in obj){
//     if(obj[key]) {
//         res[key]=obj[key];
//     }}
//     console.log(res)
