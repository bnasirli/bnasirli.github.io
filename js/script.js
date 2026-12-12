var page=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a[href]').forEach(function(a){if(a.getAttribute('href')===page)a.classList.add('on')});

var gallery=document.querySelector('.photo-gallery');
if(gallery){
  var galleryTitle=gallery.querySelector('#gallery-title');
  var galleryImage=gallery.querySelector('[data-gallery-image]');
  var galleryCounter=gallery.querySelector('.gallery-counter');
  var closeButton=gallery.querySelector('.gallery-close');
  var previousButton=gallery.querySelector('.gallery-prev');
  var nextButton=gallery.querySelector('.gallery-next');
  var galleryPhotos=[];
  var photoIndex=0;
  var galleryOpener=null;

  function showPhoto(index){
    photoIndex=index;
    galleryImage.src=galleryPhotos[photoIndex];
    galleryImage.alt=galleryTitle.textContent+' photo '+(photoIndex+1);
    galleryCounter.textContent=(photoIndex+1)+' / '+galleryPhotos.length;
  }

  document.querySelectorAll('.gallery-open').forEach(function(button){
    button.addEventListener('click',function(){
      galleryOpener=button;
      galleryTitle.textContent=button.getAttribute('data-title');
      galleryPhotos=button.getAttribute('data-gallery').split(',').map(function(path){return path.trim()}).filter(Boolean);
      showPhoto(0);
      gallery.showModal();
      closeButton.focus();
    });
  });

  previousButton.addEventListener('click',function(){
    showPhoto((photoIndex-1+galleryPhotos.length)%galleryPhotos.length);
  });
  nextButton.addEventListener('click',function(){
    showPhoto((photoIndex+1)%galleryPhotos.length);
  });
  closeButton.addEventListener('click',function(){gallery.close()});
  gallery.addEventListener('click',function(event){
    if(event.target===gallery)gallery.close();
  });
  gallery.addEventListener('keydown',function(event){
    if(event.key==='ArrowLeft'){
      event.preventDefault();
      previousButton.click();
    }else if(event.key==='ArrowRight'){
      event.preventDefault();
      nextButton.click();
    }else if(event.key==='Escape'){
      event.preventDefault();
      gallery.close();
    }
  });
  gallery.addEventListener('close',function(){
    if(galleryOpener)galleryOpener.focus();
  });
}
