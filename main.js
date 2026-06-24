function swapCase(str){
    let arr = str.split('');
    let newArr = [];
    for(let index = 0; index < arr.length; index++){
        if(arr[index] == arr[index].toUpperCase()){
            newArr.push(arr[index].toLowerCase())
        }else{
            newArr.push(arr[index].toUpperCase())
        }
    }
    return newArr.join('');
}

console.log(swapCase('Input'));
