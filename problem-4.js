/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
var specialFile = fileName[0];
var extension = fileName.split(".").pop();
if (specialFile === "#") {
  console.log("Store");
} 
else if (extension === "pdf" || extension === "docx") {
  console.log("Store");
} 
else {
  console.log("Delete");
}
