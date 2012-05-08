<!-- Form taken from http://trevordavis.net/blog/ajax-forms-with-jquery -->

<?php

// $mailTo = $_POST['emailTo'];
$emailTo = "info@proteusnyc.com";
$subject = "Contact from Proteus Website";
$emailFrom = $_POST['email'];
$comments = <<<MAIL
Name: {$_POST['name']}
E-mail: {$_POST['email']}
Telephone: {$_POST['telephone']}
Comments: 
{$_POST['comments']}

MAIL;

mail($emailTo, $subject, $comments, "From: ".$emailFrom);
?>