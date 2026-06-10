(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e({id:e,title:t,author:n,price:r,category:i,image:a}){return`
    <article class="course-card" data-id="${e}" data-category="${i.toLowerCase().split(` & `).join(`-`)}">
      <div class="course-card__image">
        <img
          src="${a}"
          alt="${t}"
          class="course-card__img"
        >
      </div>

      <div class="course-card__body">

        <div class="course-card__category course-card__category--${i.toLowerCase().split(` & `).join(`-`)}">
          ${i}
        </div>

        <p class="course-card__title">
          ${t}
        </p>

        <div class="course-card__footer">
          <div class="course-card__price">
            $${r}
          </div>
          <div class="course-card__divider"></div>
          <div class="course-card__author">
            by ${n}
          </div>
        </div>

      </div>

    </article>
  `}var t=[{id:1,category:`Marketing`,title:`The Ultimate Google Ads Training Course`,author:`Jerome Bell`,price:100,image:`src/assets/images/course-1.png`},{id:2,category:`Management`,title:`Product Management Fundamentals`,author:`Marvin McKinney`,price:480,image:`src/assets/images/course-2.png`},{id:3,category:`HR & Recruiting`,title:`HR&nbsp;Management and Analytics`,author:`Leslie Alexander Li`,price:200,image:`src/assets/images/course-3.png`},{id:4,category:`Marketing`,title:`Brand Management &amp;&nbsp;PR&nbsp;Communications`,author:`Kristin Watson`,price:530,image:`src/assets/images/course-4.png`},{id:5,category:`Design`,title:`Graphic Design Basic`,author:`Guy Hawkins`,price:500,image:`src/assets/images/course-6.png`},{id:6,category:`Management`,title:`Business Development Management`,author:`Dianne Russell`,price:400,image:`src/assets/images/course-5.png`},{id:7,category:`Development`,title:`Highload Software Architecture`,author:`Brooklyn Simmons`,price:600,image:`src/assets/images/course-8.png`},{id:8,category:`HR & Recruiting`,title:`Human Resources&nbsp;&mdash; Selection and Recruitment`,author:`Kathryn Murphy`,price:150,image:`src/assets/images/course-7.png`},{id:9,category:`Design`,title:`User Experience. Human-centered Design`,author:`Cody Fisher`,price:240,image:`src/assets/images/course-9.png`}],n=[{name:`All`,count:t.length},{name:`Marketing`,count:t.filter(e=>e.category.toLowerCase()===`marketing`).length},{name:`Management`,count:t.filter(e=>e.category.toLowerCase()===`management`).length},{name:`HR & Recruiting`,count:t.filter(e=>e.category.toLowerCase().split(` & `).join(`-`)===`hr-recruiting`).length},{name:`Design`,count:t.filter(e=>e.category.toLowerCase()===`design`).length},{name:`Development`,count:t.filter(e=>e.category.toLowerCase()===`development`).length}],r={courses:[],category:`all`,query:``};function i(t){let n=document.querySelector(`.courses__grid`);n.innerHTML=t.courses.filter(e=>{let n=t.category===`all`||e.category.toLowerCase()===t.category,r=[e.title,e.author,e.category].join(` `).toLowerCase().includes(t.query);return n&&r}).map(t=>e(t)).join(``)}var a=({name:e,count:t})=>`
    <button class="category" data-category="${e.toLowerCase()}">
      ${e}
      <p class="category__count">${t}</p>
    </button>
  `;(e=>{let t=document.querySelector(`.categories`);t.innerHTML=e.map(e=>a({name:e.name,count:e.count})).join(``)})(n),r.courses=t;function o(){i(r)}document.querySelector(`.categories`).addEventListener(`click`,e=>{let t=e.target.closest(`.category`);t&&(r.category=t.dataset.category,console.log(t.dataset.category,r.category),o())}),document.querySelector(`.search__input`).addEventListener(`input`,e=>{r.query=e.target.value.trim().toLowerCase(),o()}),o();