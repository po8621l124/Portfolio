    const menu = document.querySelector('.menu')
    const close = document.querySelector('.close')
    const nav = document.querySelector('nav')

    menu.addEventListener('click',()=>{
          nav.classList.add('open-nav')
        })

        close.addEventListener('click',()=>{
          nav.classList.remove('open-nav')
        })

    // 手機版：點選單裡的連結後把選單收起來
    nav.querySelectorAll('a').forEach((link)=>{
          link.addEventListener('click',()=>{
            nav.classList.remove('open-nav')
          })
        })
