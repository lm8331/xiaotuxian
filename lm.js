const tupian=document.getElementById('tupian');
const indicators = document.querySelectorAll('.indicator');
let currentindex=0;
const allimage=3;

function switchimage(index){
    tupian.style.transform='translateX(-${index * 100}%)';
}
indicators.forEach((ind, i) => {
        if (i === index) {
            ind.classList.add('active');
        } else {
            ind.classList.remove('active');
        }
    });
    currentindex=index;
    indicators.forEach(ind=>{
        ind.addEventListener('click',() =>{
            const index  =parseInt(ind.datset.index);
            switchimage(index);
        })
    }

    )