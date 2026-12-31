'use strict';
/* Ideas page: arriving from search (ideas.html#idea-<id>) highlights the card. */
(function(){const m=location.hash.match(/^#idea-(.+)$/);if(!m)return;
 const card=document.querySelector('#allPlaces [data-place="'+CSS.escape(m[1])+'"]');
 if(card){card.classList.add('search-hit');card.scrollIntoView({block:'center',behavior:'smooth'});
  setTimeout(()=>card.classList.remove('search-hit'),2600)}})();
