$(document).ready(function(){

  $('#contact-form').submit(function( event ) {
    event.preventDefault();
    $("span.error").remove();
    $(".error").removeClass('error');    
    var hasError = false;
    var emailReg = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;

    var name = $("#name").val();
    var phone = $("#phone").val();
    var email = $("#email").val();
    var guests = $("#guests").val();
    var date = $("#date").val();
    var time = $("#time").val();
    var location = $("#location").val();
    var type = $("#type").val();
    var write_in = $("#write-in").val();
    var inclussions = $("#inclussions").val();
    
    
    // VALIDATIONS
    
    if(name == '') {
      $("#name").next().after('<span class="error">Please enter your name.</span>');
      $("#name").addClass('error');
      hasError = true;
    }

    if(email == '') {
      $("#email").next().after('<span class="error">Please enter you e-mail.</span>');
      $("#email").addClass('error');
      hasError = true;
    } else if(!emailReg.test(email)) {
      $("#email").next().after('<span class="error">Invalid e-mail address.</span>');
      $("#email").addClass('error');
      hasError = true;
    }

    
    if(hasError == false) {
      $('.contact-form input, .contact-form textarea, .contact-form select').attr("disabled", "disabled");
      $(".contact-form .btn").html('Sending...').addClass('sending');
      $.post("/sendemail.php",
        { 
          name: name,
          phone: phone,
          email: email,           
          guests: guests,
          date: date,
          time: time,
          location: location,
          type: type,
          write_in: write_in,
          inclussions: inclussions,
          guests: guests,
          guests: guests,
          guests: guests,
          guests: guests,
        },
          function(data){            
            $(".contact-form .btn").html('Sent ✓').removeClass('sending').addClass('sent').parents('form').addClass('sent');
            $(".contact-form .action").before("<p class='success'><strong>Thank you,</strong> <br/>we'll be in touch soon.</p>");
          }
       );
    }
  });
});