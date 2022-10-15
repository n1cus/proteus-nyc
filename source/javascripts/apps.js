headerHeight = function() {
  $('header#header').height('');
  $('header#header').height($(window).height());
  // $('header#header').addClass('scroll');
}
navExpands = function () {
  $('header#header').addClass('nav-is-open');
  $('button.lines-button.x').addClass('close');
  // $('section, footer').addClass('blur');
  $('body').addClass('no-scroll');
  headerHeight();
}
navCollapses = function () {
  $('header#header').removeClass('nav-is-open');
  $('button.lines-button.x').removeClass('close');
  $('body').removeClass('no-scroll');
  // $('section, footer').removeClass('blur');
  $('header#header').height('');
}

mobileClass = function () {
  var windowWidth = $(window).width();
  if ( windowWidth < 900 ) {
    $('body').addClass('mobile');
    $('button.lines-button.x').hasClass('close');
    if ($('nav .wrapper').hasClass('closed')) {
      navExpands();
    }
    
  } else {
    $('body').removeClass('mobile');
    if (!$('nav .wrapper').hasClass('closed')) {
      navCollapses();
    }

  }
}

function onScrollInit( items, trigger ) {
  items.each( function() {
    var osElement = $(this),
        osAnimationClass = osElement.attr('data-os-animation'),
        osAnimationDelay = osElement.attr('data-os-animation-delay');

    osElement.css({
        '-webkit-animation-delay':  osAnimationDelay,
        '-moz-animation-delay':     osAnimationDelay,
        'animation-delay':          osAnimationDelay
    });

    var osTrigger = ( trigger ) ? trigger : osElement;

    osTrigger.waypoint(function() {
        osElement.addClass('animated').addClass(osAnimationClass);
    },{
        // triggerOnce: true,
        offset: '98%'
    });
  });
}



$(document).ready(function(){

  var windowWidth = $(window).width();

  onScrollInit( $('.os-animation') );
  onScrollInit( $('.staggered-animation'), $('.staggered-animation-container') );

  // Animated Hamburger Icon  
  $('body').on('click', 'button.lines-button.x', function (){
    if ( !$('button.lines-button').hasClass('close') ) {
      navExpands();
  
    } else {
      navCollapses();
    }      
    return false;
  });

  $('ul.index').onePageNav({
    currentClass: 'active',
    scrollSpeed: 750,
    scrollThreshold: 0.2,
    easing: 'swing',
  });

  // Mobile Nav, close it when clicking on a nav item
  $('header nav a').click(function(){
    if ($('header').hasClass('nav-is-open')) {
      $('button.lines-button.x').click();
    }
  });

  $('.parallax').each(function(){
    $.stellar({
      horizontalScrolling: false,
    });
  });

  var rellax = new Rellax('.rellax', {
    speed: -2,
    center: false,
    wrapper: null,
    round: true,
    vertical: true,
    horizontal: false
  });

 



  $('a.scroll-to-anchor').on('click', function () { 
    var headerHeight = $('header#header').outerHeight();
    var target = this.hash;
    $target = $(target);
    $('html, body').stop().animate({
      'scrollTop': $target.offset().top - headerHeight
      }, 750, 'swing', function () {

    });
    return false;
  });



  $(window).scroll(function() {
    var windowWidth = $(window).width();
    if ( ($(window).scrollTop() > 70) && (windowWidth >= 768 )) {
      $('header#header').addClass('bkg');
    }
    else {
      $('header#header').removeClass('bkg');
    }  
  });

  // Form
  $('label').prev('input, textarea').blur(function(){
    if($(this).val().length == 0){
      $(this).removeClass('focus');
    } else {
      $(this).addClass('focus');
    }
  });

  $('select').change(function(){
    $(this).addClass('focus');
    if ($('option.other').is(':selected')) {
      $('.write-in').slideDown();
    } else {
      $('.write-in').slideUp();
      $('.write-in input').val('').removeClass('focus');
    }
  });
  
  // Datepicker
  // Single Datepicker
  $('input.singledatepicker').daterangepicker({
    // autoUpdateInput: false,
    singleDatePicker: true,
    showDropdowns: true,
    minYear: 2022,
    maxYear: parseInt(moment().format('YYYY'),10)
    }, function(start, end, label) {
  });

  $('.ajax-popup-link').magnificPopup({
    type: 'ajax'
  });
  $('.open-popup-link').magnificPopup({
    type:'inline',
    midClick: true,
    callbacks: {
      open: function () {
        $('#video video').trigger('play');
        $('video.logs').trigger('pause');
      },
      close: function () {
        $('#video video').trigger('pause');
        $('video.logs').trigger('play');
      }
    }
  });



});


$(window).resize(function() {
  mobileClass();
});

$(window).load(function() {
  // var windowWidth = $(window).width();
  // if ( windowWidth > 767 ) {
    $('video').each(function() {
      var sources = $(this).find('source');
      // Define the video object this source is contained inside
      var video = $(this);
      for(var i = 0; i<sources.length;i++) {
        sources[i].setAttribute('src', sources[i].getAttribute('data-src'));
      }
      // If for some reason we do want to load the video after, for desktop as opposed to mobile (I'd imagine), use videojs API to load
      video.load();
    });
  // }
});