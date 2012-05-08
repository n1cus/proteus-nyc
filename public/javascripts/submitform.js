$(document).ready(function(){
	$("#submit").click(function(){					   				   
		$(".error").hide();
		var hasError = false;
		var emailReg = /^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/;
		
		var name = $("#name").val();
		var email = $("#email").val();
		var telephone = $("#telephone").val();
		var comments = $("#comments").val();
    
    // VALIDATIONS
				
		if(comments == '') {
			$("#comments").after('<span class="error">Please comment!</span>');
			hasError = true;
		}
		
		if(hasError == false) {
			$(this).hide();
			$("button#submit").append('<img src="/images/loading.gif" alt="Loading" id="loading" />');
			$.post("sendemail.php",
   				{ 
   					name: name,
   				  email: email,
   				  telephone: telephone,
   				  comments: comments,
   				  
   				},
   					function(data){
						$("#sendEmail").slideUp("normal", function() {				   
							$("#sendEmail").before('<div id="success"><h2>Thank you.</h2><p><span>✓ </span>We will get back to you <br/>shortly.</p></div>');											
						});
   					}
				 );
		}
		
		return false;
	});						   
});