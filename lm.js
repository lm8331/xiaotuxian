//获取图片变量
const data = [
            { url: './uploads/banner1.png' },
            { url: './uploads/banner2.png' }, // 替换成你自己的图片路径
            { url: './uploads/banner3.png' },
            { url: './uploads/banner4.png' },
            { url: './uploads/banner5.png' },
            { url: './uploads/banner6.png' },
           
        ]
const img = document.querySelector('.boximg img')//获取图片
//获取右边按钮
const next = document.querySelector('.next')
let i=0//设置变量
//注册点击事件
next.addEventListener('click',function(){
    i++
    //如果大于6则复原为0
    if(i>5){
        i=0
    }
  toggle()
})

const prev =document.querySelector('.prev')
prev.addEventListener('click',function(){
    i--
    if(i<0){
        i=5
    }
    toggle()
})
const dots=document.querySelectorAll('.si li')
dots.forEach((dot, index) => {
    dot.addEventListener('click', function() {
        i = index 
        toggle() 
    })
})
//设定函数调用重复部分
function toggle(){
console.log(data[i])
    img.src=data[i].url
    document.querySelector('.si .active').classList.remove('active')
    document.querySelector(`.si li:nth-child(${i+1})`).classList.add('active')

}//设置自动轮播
let timer=setInterval(function(){
    next.click()
},2000)
//鼠标经过盒子轮播暂停
const banner=document.querySelector('.banner')
banner.addEventListener('mouseenter',function() {
    clearInterval(timer)
})
//鼠标离开盒子轮播开启
//因为上面已经注册过了就不用再注册
banner.addEventListener('mouseleave',function() {
    timer=setInterval(function(){
    next.click()
},2000)
})