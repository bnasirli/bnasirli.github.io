var page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a[href]').forEach(function(a){if(a.getAttribute('href')===page)a.classList.add('on')});
