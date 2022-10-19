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
    var message = $("#message").val();
    
    
    // VALIDATIONS
    
    if(name == '') {
      $("#name").after('<span class="error">Please enter your name.</span>');
      $("#name").addClass('error');
      $("#name").prev().addClass('error');
      hasError = true;
    }

    if(email == '') {
      $("#email").after('<span class="error">Please enter you e-mail.</span>');
      $("#email").addClass('error');
      $("#email").prev().addClass('error');
      hasError = true;
    } else if(!emailReg.test(email)) {
      $("#email").after('<span class="error">Invalid e-mail address.</span>');
      $("#email").addClass('error');
      $("#email").prev().addClass('error');
      hasError = true;
    }

    
    if(hasError == false) {
      $('.contact-form input, .contact-form textarea').attr("disabled", "disabled");
      $('.contact-form label').addClass('sending');
      $(".contact-form .btn").html('Sending...').addClass('sending');
      $.post("/sendemail.php",
        { 
          name: name,
          phone: phone,
          email: email,           
          message: message,
        },
          function(data){            
            $(".contact-form .btn").html('Sent ✓').removeClass('sending').addClass('sent').parents('form').addClass('sent');
            $(".contact-form .action").before("<p class='success'><strong>Thank you,</strong> <br/>we'll be in touch soon.</p>");
          }
       );
    }
  });
});