<?php

include("conexion/conexionsqlsrv.php");
include("validacion/validacion.php");
conectate();
$conn = conectate();

$CODEUR = 'EUR';
$CODUSD = 'USD';

$ch = curl_init();
$arrContextOptions=array(
    "ssl"=>array(
       "verify_peer"=>false,
       "verify_peer_name"=>false,
    ),
); 

$pagina = file_get_contents("http://www.bcv.org.ve", false, stream_context_create($arrContextOptions));
$datos = htmlentities(strip_tags(urldecode($pagina)));

// valor del DOLAR
$valorNativo =  strstr($datos, 'USD');
$USD= str_replace(',','.',substr($valorNativo, 3,70) ) ;
$USD = floatval($USD) * 1;

////////////////////////////////////////////////////////////////////////////
// VALIDAR QUE NO SE EJECUTE SI YA SE EJECUTO EN LA FECHA DEL DIA
////////////////////////////////////////////////////////////////////////////





	//////////////////////////////////////
	//actualiza_TasaTabla
	//////////////////////////////////////	
	$qry = "SP_ACT_TABLA_MAESTRA ".number_format($USD,2,".","").",".$CODUSD;
	$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
	if (! $rst) {  
	   echo "Error en la ejecución de la instrucción ".$qry.".\n";
	   die( print_r2( sqlsrv_errors(), true));  
	   exit;
	}   
   
	//////////////////////////////////////
	//actualiza_HISTORICO_MONEDAS
	//////////////////////////////////////	
	$qry = "SP_ACT_MA_HISTORICO_MONEDAS ".number_format($USD,2,".","").",".$CODUSD;
	$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
	if (! $rst) {  
	   echo "Error en la ejecución de la instrucción ".$qry.".\n";
	   die( print_r2( sqlsrv_errors(), true));  
	   exit;
	}   

// valor del euro
// Actualiza valor del EURO 
 $valorNativo2 =  strstr($datos, 'EUR');
 $EUR= str_replace(',','.',substr($valorNativo2, 3,70) ) ;
 $EUR =  floatval($EUR) * 1;

	//////////////////////////////////////
	//actualiza_TasaTabla
	//////////////////////////////////////	
	$qry = "SP_ACT_TABLA_MAESTRA ".number_format($EUR,2,".","").",".$CODEUR;
	$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
	if (! $rst) {  
	   echo "Error en la ejecución de la instrucción ".$qry.".\n";
	   die( print_r2( sqlsrv_errors(), true));  
	   exit;
	}   
   
	//////////////////////////////////////
	//actualiza_HISTORICO_MONEDAS
	//////////////////////////////////////	
	$qry = "SP_ACT_MA_HISTORICO_MONEDAS ".number_format($EUR,2,".","").",".$CODEUR;
	$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
	if (! $rst) {  
	   echo "Error en la ejecución de la instrucción ".$qry.".\n";
	   die( print_r2( sqlsrv_errors(), true));  
	   exit;
	}  
	
	//////////////////////////////////////
	//actualiza_TR_PEND_MONEDAS
	//////////////////////////////////////
	$qry = "SP_ACT_TR_PEND_MONEDAS ".$CODUSD.$CODEUR;
	$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
	if (! $rst) {  
	   echo "Error en la ejecución de la instrucción ".$qry.".\n";
	   die( print_r2( sqlsrv_errors(), true));  
	   exit;
	}	
	
?>