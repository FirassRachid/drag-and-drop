let addText = document.querySelector('#inp');
let addBtn = document.querySelector('#but');
let addBox = document.querySelectorAll('.box');
let drag = null;
addBtn.onclick = function(){ 
  if(addText.value !=''){
  addBox[0].innerHTML+= `<p class="item" id="item2"draggable="true">${addText.value}</p>`
  addText.value ='';}
  dragItem();
}


function dragItem(){
  let items = document.querySelectorAll('.item');
  items.forEach(item =>{
    item.addEventListener('dragstart', function(){
      drag= item;
      item.style.opacity = '0.5'
    })

    item.addEventListener('dragend', function(){
      drag = null
      item.style.opacity = '1'
    })

    addBox.forEach(box=>{
      box.addEventListener('dragover',function(f){
        f.preventDefault()
        this.style.background = 'green'
        this.style.color = 'white'
      })

      box.addEventListener('dragleave',function(){
        this.style.background = 'white'
        this.style.color = 'black'
      })

      box.addEventListener('drop',function(){
        this.append(drag);
      })
    })
  })
}