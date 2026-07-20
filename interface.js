"use strict";
// Interface
console.log(`----------------Function------------------`);
// This following not clean and reusable approach
function getEmployeeDetail(empdetail) {
    console.log(empdetail.firstname);
    console.log(empdetail.lastname);
    console.log(empdetail.ID);
}
getEmployeeDetail({
    firstname: `Kalpesh`,
    lastname: `Mevada`,
    ID: 1001
});
// Now making it clean and reusable approach we use interface, so we don't need to change all places
console.log(`----------------Interface------------------`);
function getEmployeeDetailInterface(empDetails) {
    console.log(empDetails.firstname);
    console.log(empDetails.lastname);
    console.log(empDetails.ID);
}
getEmployeeDetailInterface({
    firstname: `Type`,
    lastname: `Script`,
    ID: 1002
});
