<!-- Form taken from http://trevordavis.net/blog/ajax-forms-with-jquery -->

<?php

$emailFrom = $_POST['email'];
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= 'Reply-To: <'.$emailFrom.'>' . "\r\n";
$emailTo = "nico@szstudios.net";
$subject = "Contact from Izzy's Events Website";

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
Number of guests: {$_POST['guests']}
<br/>
<br/>
Date of the Event: {$_POST['date']}
<br/>
<br/>
Time of the Event: {$_POST['time']}
<br/>
<br/>
Location: {$_POST['location']}
<br/>
<br/>
Event Type: {$_POST['type']}
<br/>
<br/>
Other Event Type (write-in): {$_POST['write_in']}
<br/>
<br/>
Inclussions: {$_POST['inclussions']}

MAIL;

mail($emailTo, $subject, $mensaje, $headers);
?>