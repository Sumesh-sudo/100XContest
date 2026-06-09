//Q1

// function SerSum(num){
//     let sum=0
//     for (let i = 0; i < num.length; i++) {
//         if(num[i]<1)
//             return 0;
//         sum=sum+ num[i];
//     }
//     return sum;
// }
// let arr=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]]
// let res= []

// console.log("array length is;"+arr.length)
// for(let i=0; i<arr.length;i++)
// {
//    res.push(SerSum(arr[i]))
// }
// console.log(res)

//Q2
// function Seclarg(num)
// {
//     let large=num[0];
//     let larg2 = num[0];
//     for(let i=1; i < num.length; i++ )
//     {
       
//         if(large<num[i])
//         {   larg2=large;
//             large=num[i];

//         }
//         else if(larg2<num[i])
//         {
//             larg2=num[i];
//         }
//     }
//     return larg2;
// }
// let num=[10, 25, 8, 99, 67];
// console.log(Seclarg(num));