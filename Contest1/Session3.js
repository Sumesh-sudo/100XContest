//Q1
// import fs from 'fs'
// let email = " "
// fs.readFile("user.json", "utf-8", function (err, data) {
//     const jsonObj = JSON.parse(data);
//     for (let i = 0; i < jsonObj.length; i++) {
//         fs.appendFile("email.txt", jsonObj[i].email+'\n', (err) => {
//             console.log(err);
//         })
//            }
// });

//Q2
import fs from 'fs'
let email = " "
fs.readFile("marks.json", "utf-8", function (err, data) {
    const jsonObj = JSON.parse(data);
    let h=jsonObj[0].marks;
    let l=jsonObj[0].marks;
    let tot=0;
    for (let i = 0; i < jsonObj.length; i++) {
        if(h<jsonObj[i].marks)
            h=jsonObj[i].marks;
        if(l>jsonObj[i].marks)
            l=jsonObj[i].marks;
        tot=tot+jsonObj[i].marks;
       
           }
           tot=tot/jsonObj.length;
           console.log(h);
           console.log(l);
           console.log(tot);
        fs.appendFile("report.txt", h+'\n'+l+'\n'+tot, (err) => {
            console.log(err);
        })
});