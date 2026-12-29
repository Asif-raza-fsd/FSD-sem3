const fs= require('fs');
fs.writeFile('sample.txt','Welcome to Full Stack Development','utf8',(err)=>{
    if(err){
        console.log('Error creating file',err);
        return;
    }
    console.log('File created successfully');
}
)
fs.readFile('sample.txt','utf8',(err,data)=>{
    if(err){
        console.log('Error reading file',err);
        return;
    }
    console.log('File content:');
    console.log(data);
})
fs.appendFile('sample.txt','\nSemester: 3',(err)=>{
    if(err){
        console.log('Error updating file',err);
    }else{
        console.log('\n3. File updated successfully');
    }
})