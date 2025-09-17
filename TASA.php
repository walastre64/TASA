<?PHP
include("conexion/conexionsqlsrv.php");
include("validacion/validacion.php");
conectate();
$conn = conectate();
session_start();
session_destroy();
session_unset();
session_start();
$ano = date("Y");

$valor_dolar = "";
$valor_euro = "";

$valor_dolar = "";
if(isset($_POST['valor_dolar'])){
	$valor_dolar = $_POST['valor_dolar'];}

$valor_euro = "";
if(isset($_POST['valor_euro'])){
	$valor_euro = $_POST['valor_euro'];}
	
	

$qry = "SP_BUS_TASA ";
$rst = sqlsrv_query( $conn, $qry, array(), array("Scrollable"=>"buffered"));
if (! $rst) {  
   echo "Error en la ejecución de la instrucción ".$qry.".\n";
   die( print_r2( sqlsrv_errors(), true));  
   exit;
}


$qrym = "SP_BUS_HISTORICO_MONEDA ";
$rstm = sqlsrv_query( $conn, $qrym, array(), array("Scrollable"=>"buffered"));
if (! $rstm) {  
   echo "Error en la ejecución de la instrucción ".$qrym.".\n";
   die( print_r2( sqlsrv_errors(), true));  
   exit;
}else{
	while( $rowsu = sqlsrv_fetch_array($rstm)){
		
		$consulta_fecha = $rowsu[0];
		$consulta_dia 	= $rowsu[1];
	}
} 



while( $row = sqlsrv_fetch_array( $rst, SQLSRV_FETCH_NUMERIC) ) { 

		if($row[0] == 'EUR')   $valor_euro = $row[2];
		

		if($row[0] == 'USD')  $valor_dolar = $row[2];
}






?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<!-- saved from url=(0014)about:internet -->
<html xmlns="http://www.w3.org/1999/xhtml">
    <head>
        <link rel="shortcut icon" href="img/favicon.ico" type="image/x-ico"/>
        <title>TASA - Bahia Supermarket</title>
        <meta name="title" content="Bahia Supermarket - Todo lo qu� buscas en un solo lugar">
        <meta name="description" content="En Bahia Supermarket encontraras los productos de la mejor calidad al mejor precio. Compra f�cil en linea y en minutos y recibe en la puerta de tu casa! ">
        <meta name="keywords" content="supermercado la guaira, licoreria la guaira, panaderia la guaira, farmacia la guaira, supermercados vargas, supermercados la guaira, bahia supermercado, bahia supermarket, tienda bahia, bahia guaira, bahia la guaira, supermercados maiquetia, supermercado abierto cerca de mi, super cerca de mi ubicaci�n, super mas cercano, s�per mercado, supermercados cerca de m�, ">
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <!-- Cambiar Esta Descripcion -->
        <meta name="description" content="" />
        <!-- <meta name="theme-color" content="#180775" /> -->
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="refresh" content="28800">
        <!-- <link rel="shortcut icon" href="img/favicon.png" type="image/png"> -->
        <link rel="stylesheet" type="text/css" href="css/normalize.css">
        <link rel="stylesheet" type="text/css" href="css/wow-alert.css">

        <style type="text/css">
<!--
.TAMANO_LETRA {
	font-family: Arial, Helvetica, sans-serif;
	font-size: 50px;
}
.TAMANO_LETRA_FECHA {
/*	font-family: Arial, Helvetica, sans-serif;
	font-size: 26px;*/
	font-size: 35px;
	letter-spacing: 2px;
	color: #FFFFFF;
	font-weight: bold;
	
}

.claseImg {	
	height: 750px;
	word-wrap: break-word;
	background-image:  url(img/jpg/fondo_tasa.jpg);
	background-repeat: no-repeat;
	background-size: 100% 100%;	

	display:block;
	overflow:auto;
	
	
}
.LETRA_MONTOS {
	font-size: 50px;
	letter-spacing: 5px;
	color: #FFFFFF;
	font-weight: bold;
}
-->

#div_tabla{

  padding-left: 150px;
  padding-top:  90px;
 

}


.verticalText {
	margin:0px;
	padding:0px;
	writing-mode: vertical-lr;
	transform: rotate(360deg);
}

#t_tabla{
	margin-left: 150px;
	margin-top: 120px;
}

</style>
</head>	


<body bgcolor="#ffffff">

<div id="imagen_cetrar" align="left" class="claseImg"> 
  
  <div id="div_tabla">
	
		<table id="t_tabla" width="459" border="0" cellspacing="1" cellpadding="2">
			<tr>				
				<td><div align="center" class="TAMANO_LETRA_FECHA"><p class="verticalText"><?PHP echo $consulta_dia;?></p><p class="verticalText"><?PHP echo ','.$consulta_fecha;?></p></div></td>
				<td><div align="center" class="LETRA_MONTOS">	   <p class="verticalText">Bs/EUR&nbsp;&nbsp;		  </p><p class="verticalText"><?PHP echo ' '.$valor_euro;	 ?></p></div></td>
				<td><div align="center" class="LETRA_MONTOS">	   <p class="verticalText">Bs/USD&nbsp;&nbsp;		  </p><p class="verticalText"><?PHP echo ' '.$valor_dolar;	 ?></p></div></td>
			</tr>
			<tr>
			  <td>&nbsp;</td>
			  <td>&nbsp;</td>
			  <td>&nbsp;</td>
		  </tr>
	</table>
  </div>	
	
</div>	
</body>

</html>
