<?php
	// CONSTANTES
	define ('_CONST_PAGINADO_', "20");

	$host = $_SERVER["HTTP_HOST"];

	if ($host == "localhost" || $host == "192.168.100.16"):
	    $urlweb = "http://".$host."/amakela/";
	    $urladmin = "http://".$host."/amakela/admin/";
	else:
	    $urlweb = "https://".$host."/";
	    $urladmin = "https://".$host."/admin/";
	endif;

	define ('_CONST_DOMINIO_', $urlweb);
	define ('_CONST_BACKEND_', $urladmin);



?>
