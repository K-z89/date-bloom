'use strict';
/* Memories page: focus search when arriving with ?q= from global search. */
(function(){const q=new URLSearchParams(location.search).get('q');
 const input=document.querySelector('#memSearch');
 if(q&&input){input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}))}})();
