headerHeight = function() {
  $('header#header').height('');
  $('header#header').height($(window).height());
  // $('header#header').addClass('scroll');
}
// Close the forms dropdown and synchronize its accessibility state.
function closeFormsDropdown() {
  var dropdown = $('header#header .forms-dropdown');
  dropdown.removeClass('is-open');
  dropdown.find('.forms-toggle').attr('aria-expanded', 'false');
}

navExpands = function () {
  $('header#header').addClass('nav-is-open');
  $('button.lines-button.x').addClass('close').attr('aria-expanded', 'true');
  // $('section, footer').addClass('blur');
  $('body').addClass('no-scroll');
  headerHeight();
}
navCollapses = function () {
  $('header#header').removeClass('nav-is-open');
  $('button.lines-button.x').removeClass('close').attr('aria-expanded', 'false');
  closeFormsDropdown();
  $('body').removeClass('no-scroll');
  // $('section, footer').removeClass('blur');
  $('header#header').height('');
}

mobileClass = function () {
  var windowWidth = $(window).width();

  // Preserve the existing body class breakpoint.
  $('body').toggleClass('mobile', windowWidth < 900);

  // Match the breakpoint used by the header styles.
  if (windowWidth >= 768 && $('header#header').hasClass('nav-is-open')) {
    navCollapses();
  } else if (windowWidth < 768 && $('header#header').hasClass('nav-is-open')) {
    headerHeight();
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
    // Only section anchors belong to the one-page navigation.
    filter: 'a[href^="#"]',
    currentClass: 'active',
    scrollSpeed: 750,
    scrollThreshold: 0.2,
    easing: 'swing',
  });

  // Toggle the forms dropdown on desktop and mobile.
  $('header#header .forms-toggle').on('click', function() {
    var dropdown = $(this).closest('.forms-dropdown');
    var isOpen = dropdown.toggleClass('is-open').hasClass('is-open');
    $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close on outside clicks or Escape.
  $(document).on('click', function(event) {
    if (!$(event.target).closest('header#header .forms-dropdown').length) {
      closeFormsDropdown();
    }
  });

  $(document).on('keydown', function(event) {
    var dropdown = $('header#header .forms-dropdown.is-open');
    if ((event.key === 'Escape' || event.keyCode === 27) && dropdown.length) {
      closeFormsDropdown();
      dropdown.find('.forms-toggle').focus();
    }
  });

  // Close the mobile navigation only when following an actual link.
  $('header#header nav a').click(function(){
    if ($('header#header').hasClass('nav-is-open')) {
      navCollapses();
    } else {
      closeFormsDropdown();
    }
  });

  $('.parallax').each(function(){
    $.stellar({
      horizontalScrolling: false,
    });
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



  // Form
  $('label').prev('input, textarea').blur(function(){
    if($(this).val().length == 0){
      $(this).removeClass('focus');
    } else {
      $(this).addClass('focus');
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
