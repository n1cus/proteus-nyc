<!-- Form taken from http://trevordavis.net/blog/ajax-forms-with-jquery -->

<?php

$emailFrom = $_POST['email'];
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= 'Reply-To: <'.$emailFrom.'>' . "\r\n";
$emailTo = "info@proteusnyc.com";
$subject = "Contact from Proteus NYC's Website";

$mensaje = <<<MAIL

Name {$_POST['name']}
<br/>
<br/>
Phone: {$_POST['phone']}
<br/>
<br/>
E-mail: {$_POST['email']}
<br/>
<br/>
Message: {$_POST['message']}

MAIL;

mail($emailTo, $subject, $mensaje, $headers);
?>